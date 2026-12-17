# Site Luciano Máquinas

## Como abrir e editar no VS Code
1. Abra a pasta no VS Code (Arquivo > Abrir Pasta).
2. Instale as extensões sugeridas (aparece um aviso) e clique em **Go Live** no canto inferior direito. O site abre no navegador e atualiza ao salvar.

## O que editar e onde
| Quero mudar | Arquivo |
|---|---|
| Telefone, e-mail, CNPJ, endereço, logos, menu, créditos | `js/config.js` |
| Links dos vídeos do YouTube ou arquivos `.mp4` | `js/config.js` (campos `videos`, `capas`, `shorts`) |
| Cores (roxo, coral, verde, fundo e modo escuro) | `css/variables.css` |
| Textos de cada página | `index.html`, `sobre.html`, `linha-usada.html`, `servicos.html`, `contato.html`, `evento.html` |
| Tamanhos, espaços, animações | `css/style.css` |
| Fotos | pasta `img/` (veja `img/LEIA-ME.txt`) |

O cabeçalho e o rodapé vêm do `js/config.js`: mudou lá, mudou em todas as páginas.

## Vídeos e Shorts
Em `js/config.js`, cole o link do YouTube (ou só o ID) em cada vídeo. Links `youtube.com/shorts/...` são detectados e abrem na vertical (`9:16`). Se colar só o ID de um Short, coloque o nome dele na lista `shorts`. Para definir uma capa personalizada para qualquer vídeo, adicione a entrada no campo `capas`.

## Botão de WhatsApp
O botão verde flutuante e o botão "Tenho interesse" abrem o WhatsApp com mensagem pronta. Para mudar a mensagem padrão, edite `mensagemWhatsapp` em `js/config.js`. Em qualquer link do HTML, use `data-wa="sua mensagem"`.

## Compartilhamento e SEO
A imagem `img/compartilhamento.jpg` (1200x630) já está configurada para a prévia ao compartilhar o link. Depois de publicar no domínio final, troque o `og:image` de cada página e as URLs em `robots.txt` e `sitemap.xml` caso o domínio seja diferente de `https://lucianomaquinas.com.br`.

## Volume e pausa dos vídeos
Em `js/config.js`: `volumeInicial: 0.3` (de 0 a 1) define o volume em que o vídeo começa, e `pausarAoRolar: true` pausa o vídeo quando ele sai da tela. No iPhone o volume é controlado pelo aparelho, então só a pausa funciona.

## Vídeo gravado (arquivo .mp4)
Salve o arquivo em `videos/` e, em `js/config.js`, escreva o caminho, por exemplo `lrtech: "videos/MostragemLrtech.mp4"`. O player do navegador é usado e o formato vertical é detectado sozinho. Veja `videos/LEIA-ME.txt`.

## Fotos
As fotos são carregadas diretamente pelas tags `<img>` em cada HTML (com nomes listados em `img/LEIA-ME.txt`). Se uma imagem não existir, o espaço estilizado com a legenda aparece automaticamente.

## Adicionar máquina à venda
Em `linha-usada.html`, copie um bloco `<article class="cc">...</article>` inteiro dentro de `.cards` e troque o título, as fotos e a mensagem de WhatsApp.

## Nova página
Copie `servicos.html`, troque `data-page`, o título e o conteúdo, adicione uma linha em `menu` no `js/config.js` e inclua a URL em `sitemap.xml`.

## Publicar
Envie a pasta inteira para a hospedagem, mantendo `css/`, `js/`, `img/`, `videos/`, `robots.txt` e `sitemap.xml`.
