---
title: Portfólio Bbrenu
file: bbrenu-art.html
summary: Site de portfólio para um pixel artist e dev de jogos indie, com galeria por categoria e visual de terminal retrô.
icon: web
featured: true
order: 3
stack: [Astro, TypeScript, CSS, GitHub Pages]
cover: { webm: 'projects/bbrenu-art/site.webm', mp4: 'projects/bbrenu-art/site.mp4', poster: 'projects/bbrenu-art/poster.jpg', width: 1920, height: 1080, alt: 'Gravação do portfólio Bbrenu rolando da abertura até o contato, passando pelas galerias.' }
links:
  - { label: 'Ver o site', href: 'https://bbrenu-art.github.io/' }
---

## O cliente

Bbrenu é pixel artist e dev de jogos indie. O trabalho vai de retratos e telas de interface a construções isométricas, criaturas, animações e arte ASCII.

## O pedido

Um lugar próprio para mostrar esse trabalho a estúdios e clientes, sem depender de rede social. O site precisava organizar as peças por tipo de trabalho, deixar a arte em primeiro plano, funcionar bem no celular e não ter custo de hospedagem.

## Decisões de design

- **Estética de terminal retrô.** Fundo quase preto, uma fonte pixelada nos títulos e uma monoespaçada no texto, títulos como `// SELECTED WORKS` e um cursor piscando ao lado do nome. A moldura fica discreta e combina com a pixel art em vez de competir com ela.
- **Cada peça numa janela.** As obras aparecem em pequenas janelas com o nome do arquivo na barra, como `portrait_01.png`, como se fossem abertas num sistema antigo.
- **Galeria por categoria, com setas.** São sete linhas: retratos, interfaces, arquitetura, animação, monstros, necro e ASCII. Retratos, interfaces e arquitetura abrem a galeria, e a arte ASCII fecha. As setas só aparecem quando a categoria tem mais peças do que cabem na linha. A arte ASCII, que precisa de espaço para ser lida, mostra uma peça por vez.
- **Visualizador.** Clicar numa peça abre ela maior, numa janela com o nome do arquivo. Fecha no X, clicando fora ou com Esc.
- **Uma abertura que dá lugar às obras.** O nome ocupa a tela inteira e, conforme a página rola, se apaga, cresce um pouco e desfoca enquanto a galeria sobe por cima.
- **Celular.** Cada categoria mostra uma peça por vez. A arte ASCII vira uma coluna sem setas, e a lista de contatos mostra só o nome de cada rede.

## Decisões técnicas

- **Astro, gerado estático.** O site é uma página só, montada no build. Nenhum framework roda no navegador: o JavaScript da página cuida só da rolagem da abertura, das setas, do visualizador e do contato.
- **A galeria se monta a partir dos nomes dos arquivos.** No build, o site lê a pasta de imagens e agrupa cada arquivo pelo nome: `monster_02.png` vai para a categoria "monster", na posição 2. Uma peça nova entra só com o envio do arquivo com o nome certo, e uma categoria nova surge do mesmo jeito.
- **Animações leves.** A abertura reage à rolagem dentro de `requestAnimationFrame`, com um ouvinte passivo. As peças aparecem quando chegam na tela, por um `IntersectionObserver`, cada uma com um pequeno atraso em relação à anterior.
- **Contato direto.** Os links levam ao e-mail, ao Instagram e ao LinkedIn do artista. Clicar no e-mail também copia o endereço e mostra um aviso na hora.
- **Publicação automática.** Um workflow do GitHub Actions gera o site e publica no GitHub Pages a cada envio para a branch principal.

## Resultado

O portfólio está no ar em bbrenu-art.github.io, com 21 peças em sete categorias. Atualizar o site não exige mexer em código: basta enviar as imagens com o nome certo, o que dá para fazer pelo próprio site do GitHub. A hospedagem não custa nada.
