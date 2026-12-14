# Conteúdo dos cases

Os cases do site são lidos direto desta pasta. Salvou o arquivo, a página atualiza
(em desenvolvimento, é só recarregar; no site publicado, a partir do próximo deploy).

## Nome dos arquivos

`<slug>.<idioma>.md`, por exemplo `drip.en.md` e `drip.pt.md`.

- O slug vira o endereço da página: `drip` → `/work/drip` e `/en/work/drip`.
- Ao salvar uma versão nova, **substitua o arquivo**. Nada de `drip-v2.md` ou `drip-final.md`.
- Enquanto um case não tiver .md, o site usa o conteúdo antigo dele.

## Formato

Veja `_modelo.md`. Resumo:

**Topo (entre `---`)**

| Campo | O que é |
| --- | --- |
| `title` | Título do case |
| `subtitle` | Frase abaixo do título |
| `domain` | Categoria, na linha de tags (ex.: Fintech) |
| `year` | Ano, na linha de tags |
| `role`, `team`, `timeline`, `platform` | Ficha do projeto |
| `cover` | Imagem de destaque, se não houver uma imagem antes da primeira seção |

**Corpo**

- **Imagem de destaque**: a imagem antes do primeiro `##`.
- **`## 01 · Título`**: abre uma seção. O número pode ficar; o site numera sozinho.
- **Texto**: parágrafos separados por linha em branco. `- ` vira lista.
  `**negrito**`, `*itálico*` e `[link](https://...)` funcionam.
- **`### Subtítulo`**: subtítulo dentro da seção; o texto logo abaixo vai junto.
- **Imagem com legenda**: `![texto alternativo](/assets/slug/arquivo.png)` e, na linha
  de baixo, a legenda em itálico: `*Legenda*`.
- **Imagens lado a lado**: escreva as imagens (com legendas) **sem linha em branco entre elas**.
  Com linha em branco, ficam uma embaixo da outra.
- **Destaque grande**: uma linha curta terminada em `:` e, depois, a frase com `>`:

  ```md
  The main takeaway:

  > The approval wasn't slow. The queue was.
  ```

  Funciona com qualquer rótulo (ex.: `From a client on Reddit:`). Se a citação tiver um segundo
  parágrafo (separado por uma linha só com `>`), ele aparece menor, embaixo; serve para a tradução.
- **Métricas**: uma tabela; o cabeçalho são os rótulos e a linha de baixo, os valores.
- **Vídeo**: `![Legenda](/assets/slug/fluxo.mp4)`. Se existirem `fluxo.webm` e
  `fluxo-poster.jpg` na mesma pasta, são usados também.

## Imagens e vídeos

Salve em `next-app/public/assets/`, numa pasta por case e idioma, por exemplo
`public/assets/v2/drip.en/` e `public/assets/v2/drip.pt/`. No .md, o caminho começa em
`/assets`: `![...](/assets/v2/drip.en/drip-page.png)`.

- **Imagens** aparecem exatamente como foram exportadas, na proporção do arquivo, sem cortes.
  Exporte a camada do Figma com a moldura dela (borda, sombra, cantos), em **2x**
  para ficar nítida em telas retina (ex.: uma imagem de 1040px de largura → 2080px).
- **Vídeos** (`.mp4`) ganham a moldura do template: borda branca, sombra e 16:9.
  `.mov` funciona no Chrome e no Safari, mas `.mp4` funciona em todos os navegadores;
  no Mac, converta com `avconvert -s video.mov -p Preset1920x1080 -o video.mp4`.
  Se existir `video-poster.jpg` na mesma pasta, ele aparece enquanto o vídeo carrega.
- **O site acha o arquivo pelo nome.** Se o caminho do .md não existir, ele procura um arquivo
  com o mesmo nome (em qualquer formato) em `assets/v2/<slug>.<idioma>/`, `assets/<slug>.<idioma>/`,
  `assets/v2/<slug>/` e `assets/<slug>/`. Então `/assets/drip/drip-enrollment-flow.png` no .md
  encontra `assets/v2/drip.en/drip-enrollment-flow.mp4`. O que precisa bater é o **nome**:
  use no .md o mesmo nome da camada no Figma (ex.: `research-results-EN`).
- Imagem que ainda não existe na pasta aparece como espaço cinza (como no Figma).

Formatos aceitos: `.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.mp4`, `.webm` e `.mov`.
