/* COMPORTAMENTOS DO SITE: vídeos, carrosséis, fotos e animações */
// menu no celular
var mb = document.getElementById("mb");
if (mb)
  mb.onclick = function () {
    document.getElementById("nav").classList.toggle("open");
  };
// marca a página atual no menu
var cur = document.body.dataset.page;
document.querySelectorAll("nav a").forEach(function (a) {
  a.classList.toggle("on", a.dataset.p === cur);
});
// fotos: se existir img/<nome>.jpg|jpeg|png|webp, ela substitui o espaço cinza
document.querySelectorAll("[data-img]").forEach(function (box) {
  var base = box.dataset.img.replace(/\.\w+$/, ""),
    ext = ["jpg", "jpeg", "png", "webp"],
    i = 0;
  (function tentar() {
    if (i >= ext.length) return;
    var im = new Image();
    im.alt = box.textContent.trim();
    im.onload = function () {
      box.classList.add("has");
      box.appendChild(im);
    };
    im.onerror = function () {
      i++;
      tentar();
    };
    im.src = base + "." + ext[i];
  })();
});
// volume inicial e pausa automática ao rolar (ajuste em js/config.js)
var VOL = typeof SITE.volumeInicial === "number" ? SITE.volumeInicial : 0.3;
function ytCmd(f, fn, args) {
  try {
    f.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: fn, args: args || [] }),
      "*",
    );
  } catch (e) {}
}
var vigia = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.intersectionRatio >= 0.25) return; // ainda aparece na tela
      var v = e.target.querySelector("video");
      if (v) v.pause();
      var f = e.target.querySelector("iframe");
      if (f) ytCmd(f, "pauseVideo");
    });
  },
  { threshold: [0, 0.25] },
);
function vigiar(el) {
  if (SITE.pausarAoRolar !== false) vigia.observe(el);
}
// se o YouTube recusar a exibição aqui, mostra um botão para assistir no próprio YouTube
function ytListen(f) {
  try {
    f.contentWindow.postMessage(
      JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
      "*",
    );
  } catch (e) {}
}
addEventListener("message", function (e) {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
  var m;
  try {
    m = JSON.parse(e.data);
  } catch (x) {
    return;
  }
  if (
    m.event !== "onError" &&
    !(m.event === "infoDelivery" && m.info && m.info.errorCode)
  )
    return;
  document.querySelectorAll(".vid iframe").forEach(function (f) {
    if (f.contentWindow !== e.source) return;
    var a = document.createElement("a");
    a.className = "falha";
    a.href = f.dataset.link;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent =
      "Este vídeo não pode ser exibido aqui. Assistir no YouTube ▶";
    f.parentNode.replaceChild(a, f);
  });
});
// vídeos YouTube: aceita só o ID ou o link completo (watch, youtu.be ou shorts)
function ytInfo(v) {
  var s = String(v || "").trim();
  if (!s) return null;
  var m = s.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return { id: m ? m[1] : s, short: /\/shorts\//.test(s) };
}

// capa dos vídeos: usa img/capa-<nome>.jpg|jpeg|png|webp se existir
function capa(nome, ok, extras) {
  var lista = ["jpg", "jpeg", "png", "webp"]
    .map(function (e) {
      return "img/capa-" + nome + "." + e;
    })
    .concat(extras || []);
  (function tentar(i) {
    if (i >= lista.length) return;
    var im = new Image();
    im.onload = function () {
      if (im.naturalWidth < 200) return tentar(i + 1);
      ok(lista[i]);
    };
    im.onerror = function () {
      tentar(i + 1);
    };
    im.src = lista[i];
  })(0);
}

// vídeo gravado (arquivo na pasta videos/): o tamanho e a vertical são detectados sozinhos
function localVideo(b, src, nome) {
  var d = document.createElement("div");
  d.className = "vid local";
  d.setAttribute("style", b.getAttribute("style") || "");
  var v = document.createElement("video");
  v.controls = true;
  v.playsInline = true;
  v.preload = "metadata";
  v.src = src;
  v.title = b.dataset.t;
  v.volume = VOL;
  capa(nome, function (url) {
    v.poster = url;
  });
  v.addEventListener("loadedmetadata", function () {
    d.style.aspectRatio = v.videoWidth + "/" + v.videoHeight;
    d.style.maxHeight = "";
    if (v.videoHeight > v.videoWidth) d.classList.add("short");
  });
  v.addEventListener("error", function () {
    var m = document.createElement("span");
    m.className = "m";
    m.textContent = "Arquivo não encontrado: " + src;
    d.appendChild(m);
  });
  d.appendChild(v);
  b.replaceWith(d);
  vigiar(d);
}
document.querySelectorAll(".vid[data-v]").forEach(function (b) {
  var k = b.dataset.v,
    raw = String(SITE.videos[k] || "").trim();
  // arquivo gravado (ex.: "videos/lrtech.mp4"): usa o player do navegador
  if (/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(raw)) {
    localVideo(b, raw, k);
    return;
  }
  var info = ytInfo(raw);
  if (info)
    capa(
      k,
      function (url) {
        b.style.backgroundImage = "url(" + url + ")";
        b.classList.add("tem-capa");
      },
      [
        "https://i.ytimg.com/vi/" + info.id + "/maxresdefault.jpg",
        "https://i.ytimg.com/vi/" + info.id + "/hqdefault.jpg",
      ],
    );
  // vídeos do YouTube (inclusive Shorts) ficam sempre em 16:9, no tamanho da caixa do HTML
  b.addEventListener("click", function () {
    if (!info) {
      if (!b.querySelector(".m")) {
        var s = document.createElement("span");
        s.className = "m";
        s.textContent = "Falta colocar o link deste vídeo em js/config.js.";
        b.appendChild(s);
      }
      return;
    }
    var f = document.createElement("iframe");
    f.src =
      "https://www.youtube.com/embed/" +
      encodeURIComponent(info.id) +
      "?autoplay=1&rel=0&playsinline=1&enablejsapi=1" +
      (/^https?:/.test(location.protocol)
        ? "&origin=" + encodeURIComponent(location.origin)
        : "");
    f.title = b.dataset.t;
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin"; // evita o erro 153
    f.dataset.link =
      (info.short
        ? "https://www.youtube.com/shorts/"
        : "https://www.youtube.com/watch?v=") + info.id;
    var d = document.createElement("div");
    d.className = "vid";
    d.setAttribute("style", b.getAttribute("style") || "");
    f.addEventListener("load", function () {
      ytListen(f);
      var set = function () {
        ytCmd(f, "setVolume", [Math.round(VOL * 100)]);
      };
      set();
      setTimeout(set, 800);
      setTimeout(set, 2000); // o YouTube demora um pouco para aceitar
    });
    d.appendChild(f);
    b.replaceWith(d);
    vigiar(d);
  });
});
// carrosséis
document.querySelectorAll("[data-c]").forEach(function (c) {
  var s = c.querySelectorAll(".im"),
    d = c.nextElementSibling,
    i = 0,
    t;
  s.forEach(function (_, k) {
    var x = document.createElement("i");
    x.onclick = function () {
      show(k);
    };
    d.appendChild(x);
  });
  function show(n) {
    i = (n + s.length) % s.length;
    s.forEach(function (e, k) {
      e.classList.toggle("on", k === i);
      d.children[k].classList.toggle("on", k === i);
    });
    clearInterval(t);
    t = setInterval(function () {
      show(i + 1);
    }, 5000);
  }
  c.querySelector(".a").onclick = function () {
    show(i - 1);
  };
  c.querySelector(".b").onclick = function () {
    show(i + 1);
  };
  // deslizar com o dedo no celular
  var x0 = null;
  c.addEventListener(
    "touchstart",
    function (e) {
      x0 = e.touches[0].clientX;
    },
    { passive: true },
  );
  c.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  show(0);
});
// revelar e contar
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("v");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
function watch() {
  document.querySelectorAll(".pg.on .rv").forEach(function (e) {
    io.observe(e);
  });
}
var co = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        var n = e.target,
          to = +n.dataset.n,
          t0 = null;
        co.unobserve(n);
        (function s(t) {
          t0 = t0 || t;
          var p = Math.min((t - t0) / 1500, 1);
          n.textContent = Math.round(to * p) + (n.dataset.suf || "");
          if (p < 1) requestAnimationFrame(s);
        })(performance.now());
      }
    });
  },
  { threshold: 0.5 },
);
function count() {
  document.querySelectorAll(".pg.on [data-n]").forEach(function (n) {
    n.textContent = "0";
    co.observe(n);
  });
}
watch();
count();
