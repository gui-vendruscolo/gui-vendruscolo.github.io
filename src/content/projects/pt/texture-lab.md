---
title: Procedural Texture Lab
file: texture-lab.aseprite-extension
summary: Uma extensão do Aseprite que gera texturas de pixel art sem emenda e pinta ferrugem, musgo ou rachaduras sobre uma arte existente.
icon: texture
featured: true
order: 2
stack: [Lua, API do Aseprite]
# Add the itch.io link here once the page is up, e.g. { label: 'itch.io', href: 'https://<user>.itch.io/procedural-texture-lab' }
links: []
---

## O que faz

Você escolhe um material, um preset e uma seed, e a extensão pinta uma textura que se repete sem emenda, pronta para virar parede ou chão num jogo. São dez materiais: concreto, tijolo, madeira, pedra, metal, tecido, terra, areia, grama e vidro. Seis detalhes vão sobre uma arte que já existe: rachaduras, riscos, ferrugem, sujeira, musgo e desgaste. O resultado entra numa camada nova, então um único desfazer volta tudo.

A mesma seed sempre gera a mesma imagem, então uma textura pode ser refeita depois ou compartilhada como um punhado de ajustes. As cores vêm de uma rampa de 1 a 8 cores-chave, e materiais com mais de uma parte, como tijolo e argamassa, recebem cores separadas para cada uma.

## Como funciona

Cada material tem um algoritmo próprio, escrito do zero em Lua e sem bibliotecas externas, e a extensão funciona offline dentro do Aseprite. O ruído e as formas são calculados num domínio periódico, em que a borda direita continua na esquerda, e é por isso que os tiles se repetem sem emenda.

O tamanho da textura acompanha a densidade de pixels do destino, e não a resolução. Um tile maior de madeira mantém o mesmo número de anéis e ganha detalhe fino, em vez de virar dezenas de listras finas que cintilam quando o jogo reduz a imagem.

Saber se uma textura parece natural é difícil de automatizar, então criei métricas para isso, como o quanto um motivo se repete no tile, e calibrei com revisões às cegas de amostras embaralhadas. Quando reescrevi o gerador de metal, as amostras reprovadas nessas verificações calibradas caíram de 43 para 2, de 45. Uma suíte de 111 testes roda dentro do Aseprite, e todas as amostras desta página foram exportadas pela própria extensão.

## O que eu faria a seguir

Salvar os ajustes como receitas para reaproveitar em todos os assets de um cenário, incluir tinta descascada e manchas de umidade nos detalhes e acelerar as texturas grandes de pedra, que levam cerca de cinco segundos em 512×512.
