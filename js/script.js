/* COMPORTAMENTOS DO SITE: menu, fotos, vídeos, carrosséis e animações */
(function () {
  var SITE = window.SITE || {};
  var YT_ORIGIN = "https://www.youtube-nocookie.com";
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safeMediaUrl(value) {
    var u = String(value == null ? "" : value).trim();
    if (!u) return "";
    if (/^https:\/\//i.test(u)) return u;
    if (/^[a-zA-Z0-9._/-]+$/.test(u) && u.indexOf("..") === -1) return u;
    return "";
  }

  // ===== MENU NO CELULAR (acessível por teclado e clique fora) =====
  var mb = document.getElementById("mb");
  var nav = document.getElementById("nav");
  var header = document.querySelector("header");

  function setMenuOpen(open) {
    if (!mb || !nav) return;
    nav.classList.toggle("open", open);
    mb.setAttribute("aria-expanded", String(open));
    mb.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mb.textContent = open ? "✕" : "☰";
  }

  if (mb && nav) {
    mb.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenuOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        mb.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (
        nav.classList.contains("open") &&
        header &&
        !header.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // ===== FOTOS: fallback gracioso para imagens nativas + suporte legado a data-img =====
  document.querySelectorAll(".im img").forEach(function (img) {
    function fallback() {
      var box = img.closest(".im");
      if (box) box.classList.remove("has");
      img.remove();
    }
    if (img.complete && img.naturalWidth === 0) {
      fallback();
    } else {
      img.addEventListener("error", fallback, { once: true });
    }
  });

  // Compatibilidade: se alguém adicionar <div class="im" data-img="img/foto.jpg"> sem <img>
  document.querySelectorAll("[data-img]").forEach(function (box) {
    if (box.querySelector("img")) return;
    var exact = safeMediaUrl(box.dataset.img);
    if (!exact) return;
    var base = exact.replace(/\.\w+$/, "");
    var tries = [exact];
    ["jpg", "jpeg", "png", "webp"].forEach(function (e) {
      var candidate = base + "." + e;
      if (tries.indexOf(candidate) === -1) tries.push(candidate);
    });
    var i = 0;
    (function tentar() {
      if (i >= tries.length) return;
      var im = new Image();
      im.alt = box.textContent.trim();
      im.decoding = "async";
      im.onload = function () {
        box.classList.add("has");
        box.appendChild(im);
      };
      im.onerror = function () {
        i++;
        tentar();
      };
      im.src = tries[i];
    })();
  });

  // ===== VÍDEOS: volume inicial, pausa ao sair da tela, YouTube Shorts e MP4 local =====
  var VOL = typeof SITE.volumeInicial === "number" ? SITE.volumeInicial : 0.3;

  function ytCmd(f, fn, args) {
    try {
      f.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: fn, args: args || [] }),
        YT_ORIGIN,
      );
    } catch (e) {}
  }

  var vigia = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) return;
        var v = e.target.querySelector("video");
        if (v && !v.paused) v.pause();
        var f = e.target.querySelector("iframe");
        if (f) ytCmd(f, "pauseVideo");
      });
    },
    { threshold: 0.05 },
  );

  function vigiar(el) {
    if (SITE.pausarAoRolar !== false) vigia.observe(el);
  }

  function ytListen(f) {
    try {
      f.contentWindow.postMessage(
        JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
        YT_ORIGIN,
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
    ) {
      return;
    }
    document.querySelectorAll(".vid iframe").forEach(function (f) {
      if (f.contentWindow !== e.source) return;
      var a = document.createElement("a");
      a.className = "falha";
      a.href = f.dataset.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent =
        "Este vídeo não pode ser exibido aqui. Assistir no YouTube ▶";
      f.parentNode.replaceChild(a, f);
    });
  });

  function ytInfo(v, nome) {
    var s = String(v || "").trim();
    if (!s) return null;
    var m = s.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/);
    var id = m ? m[1] : s;
    if (!/^[\w-]{11}$/.test(id)) return null;
    var inShorts =
      Array.isArray(SITE.shorts) && SITE.shorts.indexOf(nome) !== -1;
    return { id: id, short: /\/shorts\//.test(s) || inShorts };
  }

  // Carrega capa configurada em SITE.capas ou lista de fallbacks (sem gerar 404 desnecessário)
  function carregarCapa(nome, ok, extras) {
    var lista = [];
    if (SITE.capas && SITE.capas[nome]) {
      var custom = safeMediaUrl(SITE.capas[nome]);
      if (custom) lista.push(custom);
    }
    if (extras && extras.length) {
      extras.forEach(function (u) {
        var safe = safeMediaUrl(u);
        if (safe) lista.push(safe);
      });
    }
    if (!lista.length) return;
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

  function localVideo(b, src, nome) {
    var safeSrc = safeMediaUrl(src);
    if (!safeSrc) return;
    var d = document.createElement("div");
    d.className = b.className.replace(/\bvid\b/, "vid local");
    var v = document.createElement("video");
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.title = b.dataset.t || "";
    v.volume = VOL;
    var hasCustomPoster = Boolean(SITE.capas && SITE.capas[nome]);
    v.src = hasCustomPoster || /#/.test(safeSrc) ? safeSrc : safeSrc + "#t=0.001";
    carregarCapa(nome, function (url) {
      v.poster = url;
    });
    v.addEventListener("loadedmetadata", function () {
      if (v.videoWidth && v.videoHeight) {
        d.classList.remove("vid-4x3", "vid-wide", "vid-portrait");
        d.style.aspectRatio = v.videoWidth + "/" + v.videoHeight;
        d.style.maxHeight = "";
        if (v.videoHeight > v.videoWidth) d.classList.add("short");
      }
    });
    v.addEventListener("error", function () {
      var m = document.createElement("span");
      m.className = "m";
      m.textContent = "Não foi possível carregar o vídeo: " + safeSrc;
      d.appendChild(m);
    });
    d.appendChild(v);
    b.replaceWith(d);
    vigiar(d);
  }

  document.querySelectorAll(".vid[data-v]").forEach(function (b) {
    var k = b.dataset.v;
    var raw = String((SITE.videos && SITE.videos[k]) || "").trim();
    if (/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(raw)) {
      localVideo(b, raw, k);
      return;
    }
    var info = ytInfo(raw, k);
    if (info && info.short) {
      b.classList.add("short");
    }
    if (info) {
      carregarCapa(
        k,
        function (url) {
          b.style.backgroundImage =
            'url("' + url.replace(/["\\]/g, "\\$&") + '")';
          b.classList.add("tem-capa");
        },
        [
          "https://i.ytimg.com/vi/" +
            encodeURIComponent(info.id) +
            "/maxresdefault.jpg",
          "https://i.ytimg.com/vi/" +
            encodeURIComponent(info.id) +
            "/hqdefault.jpg",
        ],
      );
    }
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
      var encodedId = encodeURIComponent(info.id);
      var ytLink =
        (info.short
          ? "https://www.youtube.com/shorts/"
          : "https://www.youtube.com/watch?v=") + encodedId;

      var f = document.createElement("iframe");
      f.title = b.dataset.t || "Vídeo do YouTube";
      f.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.dataset.link = ytLink;
      var params = "autoplay=1&rel=0&playsinline=1&enablejsapi=1";
      if (/^https?:$/.test(location.protocol)) {
        params += "&origin=" + encodeURIComponent(location.origin);
      }
      f.src = YT_ORIGIN + "/embed/" + encodedId + "?" + params;

      var d = document.createElement("div");
      d.className = b.className.replace(/\btem-capa\b/g, "").trim();
      f.addEventListener("load", function () {
        ytListen(f);
        var set = function () {
          ytCmd(f, "setVolume", [Math.round(VOL * 100)]);
        };
        set();
        setTimeout(set, 800);
        setTimeout(set, 2000);
      });
      d.appendChild(f);
      b.replaceWith(d);
      vigiar(d);
    });
  });

  // ===== CARROSSÉIS ACESSÍVEIS (teclado, pause no hover/foco/fora da tela, swipe) =====
  document.querySelectorAll("[data-c]").forEach(function (c) {
    var slides = c.querySelectorAll(".im");
    var dots = c.nextElementSibling;
    if (!slides.length || !dots) return;
    var index = 0;
    var timer = null;
    var paused = false;
    var visible = true;

    slides.forEach(function (_, k) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", "Foto " + (k + 1) + " de " + slides.length);
      btn.setAttribute("aria-selected", k === 0 ? "true" : "false");
      btn.addEventListener("click", function () {
        show(k);
      });
      dots.appendChild(btn);
    });

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (reducedMotion || paused || !visible || slides.length < 2) return;
      timer = setInterval(function () {
        show(index + 1);
      }, 5000);
    }

    function show(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (el, k) {
        var active = k === index;
        el.classList.toggle("on", active);
        el.setAttribute("aria-hidden", String(!active));
        var dot = dots.children[k];
        if (dot) {
          dot.classList.toggle("on", active);
          dot.setAttribute("aria-selected", String(active));
        }
      });
      startTimer();
    }

    var prevBtn = c.querySelector(".a");
    var nextBtn = c.querySelector(".b");
    if (prevBtn) prevBtn.addEventListener("click", function () { show(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); });

    var card = c.closest(".cc") || c;
    card.addEventListener("mouseenter", function () {
      paused = true;
      stopTimer();
    });
    card.addEventListener("mouseleave", function () {
      paused = false;
      startTimer();
    });
    card.addEventListener("focusin", function () {
      paused = true;
      stopTimer();
    });
    card.addEventListener("focusout", function (e) {
      if (!card.contains(e.relatedTarget)) {
        paused = false;
        startTimer();
      }
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(index - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        show(index + 1);
      }
    });

    // pausa o carrossel quando sai da tela
    var carIo = new IntersectionObserver(
      function (es) {
        visible = es[0].isIntersecting;
        if (visible) startTimer();
        else stopTimer();
      },
      { threshold: 0.1 },
    );
    carIo.observe(c);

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
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    show(0);
  });

  // ===== REVELAR ELEMENTOS E CONTADORES =====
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

  document.querySelectorAll(".rv").forEach(function (e) {
    if (reducedMotion) e.classList.add("v");
    else io.observe(e);
  });

  if (!reducedMotion) {
    var co = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = e.target;
          var to = +n.dataset.n;
          var suf = n.dataset.suf || "";
          var t0 = null;
          co.unobserve(n);
          (function step(t) {
            t0 = t0 || t;
            var p = Math.min((t - t0) / 1400, 1);
            n.textContent = Math.round(to * p) + suf;
            if (p < 1) requestAnimationFrame(step);
          })(performance.now());
        });
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll("[data-n]").forEach(function (n) {
      n.textContent = "0";
      co.observe(n);
    });
  }
})();
