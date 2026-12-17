# Site Luciano Máquinas

## Como abrir e editar no VS Code
1. Abra a pasta no VS Code (Arquivo > Abrir Pasta).
2. Instale as extensões sugeridas (aparece um aviso) e clique em **Go Live** no canto inferior direito. O site abre no navegador e atualiza ao salvar.

## O que editar e onde
| Quero mudar | Arquivo |
|---|---|
| Telefone, e-mail, CNPJ, endereço, menu, créditos | `js/config.js` |
| Links dos vídeos do YouTube | `js/config.js` (campo `videos`) |
| Cores (roxo, coral, verde, fundo) | `css/variables.css` |
| Textos de cada página | `index.html`, `sobre.html`, `linha-usada.html`, `servicos.html`, `contato.html`, `evento.html` |
| Tamanhos, espaços, animações | `css/style.css` |
| Fotos | pasta `img/` (veja `img/LEIA-ME.txt`) |

O cabeçalho e o rodapé vêm do `js/config.js`: mudou lá, mudou em todas as páginas.

## Vídeos e Shorts
Em `js/config.js`, cole o link do YouTube (ou só o ID) em cada vídeo. Links `youtube.com/shorts/...` são detectados e abrem na vertical. Se colar só o ID de um Short, coloque o nome dele na lista `shorts`.

## Botão de WhatsApp
O botão verde flutuante e o botão "Tenho interesse" abrem o WhatsApp com mensagem pronta. Para mudar a mensagem padrão, edite `mensagemWhatsapp` em `js/config.js`. Em qualquer link do HTML, use `data-wa="sua mensagem"`.

## Compartilhamento e ícone da aba
Coloque `img/compartilhamento.jpg` (1200x630) para a prévia ao compartilhar o link. Depois de publicar, troque o `og:image` de cada página pelo endereço completo da imagem.

## Volume e pausa dos vídeos
Em `js/config.js`: `volumeInicial: 0.3` (de 0 a 1) define o volume em que o vídeo começa, e `pausarAoRolar: true` pausa o vídeo quando ele sai da tela. No iPhone o volume é controlado pelo aparelho, então só a pausa funciona.

## Vídeo gravado (arquivo .mp4)
Salve o arquivo em `videos/` e, em `js/config.js`, escreva o caminho, por exemplo `lrtech: "videos/lrtech.mp4"`. O player do navegador é usado e o formato vertical é detectado sozinho. Veja `videos/LEIA-ME.txt`.

## Fotos
Salve a foto em `img/` com o nome indicado em `img/LEIA-ME.txt`. Ela entra sozinha no lugar do espaço cinza.

## Adicionar máquina à venda
Em `linha-usada.html`, copie um bloco `<div class="cc ...">` inteiro e troque o título. Cada foto do carrossel é um `<div class="im">`.

## Nova página
Copie `servicos.html`, troque `data-page`, o título e o conteúdo, e adicione uma linha em `menu` no `js/config.js`.

## Publicar
Envie a pasta inteira para a hospedagem, mantendo `css/`, `js/` e `img/`.
