---
title: Tinta
file: tinta.exe
summary: Um editor de Markdown para Windows, leve e offline, que mostra ao vivo o que outros programas mudaram no arquivo aberto.
icon: tinta
featured: true
order: 1
stack: [Rust, Tauri, JavaScript, CodeMirror]
cover: { webm: 'projects/tinta/demo.webm', mp4: 'projects/tinta/demo.mp4', poster: 'projects/tinta/poster.jpg', width: 1920, height: 1032, alt: 'Gravação do Tinta: abas, live preview e um trecho mudado por outro programa acendendo em verde.' }
# Download: quando o instalador for publicado, apague a linha "links: []" e tire o # das duas linhas abaixo.
# links:
#   - { label: 'Baixar para Windows', href: '<link do instalador>' }
links: []
---

## O problema

Cada vez mais, os meus arquivos de texto são escritos por outros programas enquanto eu leio: um script que atualiza um checklist, uma ferramenta que gera um relatório, um assistente que reescreve um plano. Nos editores que eu usava, o arquivo aberto ou ficava desatualizado sem aviso, ou recarregava inteiro e levava junto o cursor, a rolagem e o que eu tinha acabado de digitar.

O Tinta é um editor de Markdown para Windows, leve e offline, feito em torno dessa situação: o arquivo pode mudar a qualquer momento, e o editor mostra o que mudou sem atrapalhar quem está lendo.

## O que ele faz

- Fixa pastas na barra lateral mostrando só os arquivos `.md`, e abre cada arquivo numa aba.
- Mostra o texto formatado e devolve a sintaxe só na linha do cursor.
- Quando outro programa grava o arquivo, troca só os trechos que mudaram e acende eles em verde por alguns segundos.
- Junta edições feitas ao mesmo tempo sem perder texto. Se as duas mexeram no mesmo trecho, uma faixa pergunta qual versão fica.
- Permite comentar trechos, com Feito e Dispensar.
- Salva sozinho e lembra pastas, abas, cursor, rolagem e janela entre uma sessão e outra.

## Decisões técnicas

**Rust, com Tauri, para tudo que toca o disco.** O backend lista as pastas, lê e grava os arquivos e observa mudanças no disco com o crate `notify`. Um plugin de instância única faz o arquivo aberto pelo Windows entrar como aba na janela que já está aberta. A interface é HTML, CSS e JavaScript, desenhada pelo WebView que já vem no Windows, então o app não carrega um navegador próprio.

**CodeMirror 6 como editor.** O live preview é uma extensão que percorre a árvore de sintaxe do Markdown e esconde as marcas fora das linhas com cursor, trocando marcadores de lista, caixas de seleção e linhas horizontais por widgets. Cada aba tem o próprio estado do editor, então o Ctrl+Z também é separado por aba.

**Junção por trecho, a partir da última versão gravada.** O Tinta guarda o texto que gravou por último. Quando o arquivo muda no disco, ele calcula, a partir dessa versão, o que você mudou e o que o outro programa mudou, com o `presentableDiff` do `@codemirror/merge`. Se os trechos não se encostam, as mudanças de fora entram por cima das suas como uma transação que fica fora do Ctrl+Z, e o resultado é gravado em seguida. Se cruzam, encostam ou inserem no mesmo ponto, nada é gravado até você escolher. Escolher a versão do disco entra no histórico, então o Ctrl+Z traz o seu texto de volta. Antes de cada gravação o Tinta também relê o arquivo, para não apagar uma mudança que chegou no meio do caminho.

**Gravação atômica.** O texto vai primeiro para um arquivo temporário na mesma pasta, é forçado para o disco e só então troca de nome com o original. Se faltar energia no meio, sobra o arquivo antigo inteiro, nunca um pela metade. O fim de linha do arquivo, CRLF ou LF, é mantido como estava.

**Comentários dentro do próprio arquivo.** Um comentário é um par de comentários HTML em volta do trecho, como `<!-- comentário #1: conferir essa data -->` e `<!-- /comentário #1 -->`. Outros programas não mostram essas marcações, então o arquivo continua sendo Markdown comum e o comentário vai junto para onde o arquivo for. No Tinta as marcações somem, o trecho ganha destaque e o comentário aparece num cartão na margem. Marcar como feito acrescenta um ✓, e dispensar apaga as marcações e deixa o texto.

## O que vem depois

- Coleções, para agrupar livremente arquivos de pastas diferentes, com arrastar e soltar.
- Seguir o arquivo quando ele é renomeado ou movido no Windows.
- Mostrar imagens e tabelas formatadas.
- Reordenar abas arrastando.
- Busca de arquivos com Ctrl+P.
- Publicar o instalador para Windows aqui nesta página.
