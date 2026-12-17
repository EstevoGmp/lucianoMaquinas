/* Monta o cabeçalho, o rodapé e preenche dados de contato a partir de js/config.js */
(function(){
  var S=window.SITE;
  document.body.insertAdjacentHTML("afterbegin",'<svg width="0" height="0" style="position:absolute"><symbol id="lm" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="none" stroke="currentColor" stroke-width="4"/><path d="M15 38h30M18 38V24h24v14M24 24v-6h12v6M22 44v-6M38 44v-6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></symbol></svg>');
  var wa="https://wa.me/"+S.whatsappNumero;
  function logo(cls){
    var mark=S.logoImagem?'<img src="'+S.logoImagem+'" alt="">':'<svg><use href="#lm"/></svg>';
    return '<a class="logo '+cls+'" href="index.html" aria-label="'+S.nome+'">'+mark+'<span>'+S.logoLinha1+'<br>'+S.logoLinha2+'</span></a>';
  }
  var nav=S.menu.map(function(m){return '<a href="'+m.pagina+'" data-p="'+m.id+'">'+m.texto+'</a>'}).join("");
  var h=document.getElementById("site-header");
  if(h)h.outerHTML='<header><div class="w">'+logo("")+'<button class="mb" aria-label="Abrir menu" id="mb">☰</button><nav id="nav" aria-label="Principal">'+nav+'</nav></div></header>';
  var f=document.getElementById("site-footer");
  if(f)f.outerHTML='<footer><div class="w fg"><div><h4>Dados</h4><p>CNPJ: '+S.cnpj+'</p><h4>Endereço</h4><p>'+S.endereco.join("<br>")+'</p></div>'+logo("wt")+
   '<div class="r"><h4>Atendimento</h4><a class="g" href="'+wa+'" target="_blank" rel="noopener">WhatsApp</a><p><a href="tel:+'+S.whatsappNumero+'">'+S.whatsappTexto+'</a></p><a class="g" href="mailto:'+S.email+'">e-Mail</a><p>'+S.email+'</p></div></div></footer><div class="cr"><i>'+S.creditosSigla+'</i>'+S.creditos+'</div>';
  // botão flutuante de WhatsApp (em todas as páginas)
  document.body.insertAdjacentHTML("beforeend",'<a class="wa-float" data-wa="" aria-label="Falar no WhatsApp" title="Falar no WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path d="M17 14.5c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1a7 7 0 0 1-3.5-3c-.3-.4.3-.4.8-1.4a.6.6 0 0 0 0-.6c-.1-.1-.7-1.6-.9-2.2s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.4 3.4 14.7 14.7 0 0 0 5.6 4.9c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg></a>');
  // qualquer link com data-wa="mensagem" abre o WhatsApp com a mensagem pronta (vazio = mensagem padrão)
  document.querySelectorAll("[data-wa]").forEach(function(e){
    e.href=wa+"?text="+encodeURIComponent(e.dataset.wa||S.mensagemWhatsapp);e.target="_blank";e.rel="noopener";
  });
  // mapa do Google no Contato
  document.querySelectorAll("[data-map]").forEach(function(e){
    e.src="https://www.google.com/maps?q="+encodeURIComponent(S.mapaBusca||S.endereco.join(", "))+"&output=embed";
  });
  // sombra no menu ao rolar
  addEventListener("scroll",function(){var h=document.querySelector("header");if(h)h.classList.toggle("scrolled",scrollY>10)},{passive:true});
  // campos com data-site="whatsapp|email|endereco|cnpj"
  document.querySelectorAll("[data-site]").forEach(function(e){
    var k=e.dataset.site;
    if(k==="whatsapp"){e.textContent=S.whatsappTexto;e.href=wa}
    else if(k==="telefone"){e.textContent=S.whatsappTexto;e.href="tel:+"+S.whatsappNumero}
    else if(k==="email"){e.textContent=S.email;e.href="mailto:"+S.email}
    else if(k==="endereco"){e.innerHTML=S.endereco.join("<br>")}
    else if(k==="cnpj"){e.textContent=S.cnpj}
  });
})();
