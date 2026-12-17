---
title: Ajudando equipes a monitorar seu território
subtitle: Liderei o design do Meu MapBiomas, que bateu a meta do ano: 100 organizações na lista de espera em 5 dias.
company: MapBiomas
type: Fluxo de configuração
domain: Monitoramento ambiental
year: 2026
role: Product Designer · Design lead
team: 2 PMs · 7 engenheiros · 3 especialistas em geoprocessamento
timeline: 3 meses
platform: Web
cover: /assets/mapbiomas/dashboard.png
---

![Um painel de monitoramento no Meu MapBiomas](/assets/mapbiomas/dashboard.png)
*Um painel de monitoramento no Meu MapBiomas*

## 01 · Contexto e o que estava em jogo

O MapBiomas mapeia o uso da terra em todo o Brasil desde 1985, e os dados são públicos. Mas usá-los para um território específico, como uma área protegida ou um município, exigia um especialista em geoprocessamento para recortar o território, cruzar indicadores e montar a análise.

Conforme a plataforma cresceu, os pedidos cresceram junto. Solicitações parecidas chegavam por e-mail, de especialistas, jornalistas, estudantes e outros. Cada uma era registrada numa planilha e esperava um especialista responder.

A meta do ano era ter 100 organizações na lista de espera. Desenhei com base em dois critérios:

- Uma equipe sem perfil técnico monta o primeiro painel sem precisar de um especialista.
- A organização revisa o painel e os dados antes de publicar, para confiar no que compartilha.

## 02 · O problema, reformulado

Os especialistas estavam sobrecarregados de pedidos, e a maioria era variação das mesmas perguntas. Cada organização queria o mesmo tipo de análise, recortada para o seu território, seus indicadores e seu período. Cada recorte dependia de um especialista trabalhando sobre os 7 petabytes de dados do MapBiomas.

Responder mais rápido encurtaria a fila, mas toda análise continuaria passando por um especialista. A fila também mostrou uma demanda reprimida: organizações que queriam gerar as próprias análises, acompanhar o território ao longo do tempo e reportar sobre ele com regularidade, sem abrir um novo pedido a cada vez.

Então reformulamos o problema em torno da autonomia: colocar a análise na mão de quem a usa para tomar decisões, o que também podia escalar o impacto do MapBiomas.

![O fluxo antigo: pedidos chegavam por e-mail, eram registrados numa planilha e esperavam um especialista recortar o território e montar a análise; perguntas parecidas recomeçavam o ciclo](/assets/mapbiomas/old-flow-PT.svg)
*Como funcionava uma análise sob demanda antes do Meu MapBiomas*

## 03 · Pesquisa e descoberta

Conduzi uma série de oficinas com os especialistas do MapBiomas para mapear as dores deles e as ideias para atender melhor as organizações. Os POs acrescentaram requisitos a partir de formulários de feedback de usuários.

A necessidade da plataforma estava clara desde o início, então as oficinas focaram nos detalhes: o que os especialistas gostariam que as organizações fizessem sem eles, e onde quem mandava pedidos costumava travar.

Ou seja, a configuração precisava esconder o geoprocessamento atrás de poucas decisões simples.

![Duas fontes, oficinas com especialistas e formulários de feedback de usuários, definiram o que o fluxo de configuração precisava permitir](/assets/mapbiomas/research-PT.svg)
*O que definiu os requisitos*

## 04 · A decisão principal

<video autoplay loop muted playsinline poster="/assets/mapbiomas/create-territory-poster.jpg" aria-label="Criando um painel: escolha de territórios do MapBiomas e upload de um arquivo de território no fluxo de configuração"><source src="/assets/mapbiomas/create-territory.webm" type="video/webm"><source src="/assets/mapbiomas/create-territory.mp4" type="video/mp4"></video>

*Criando um painel: a etapa de território*

<video autoplay loop muted playsinline poster="/assets/mapbiomas/edit-territory-poster.jpg" aria-label="Editando os territórios de um painel existente no mesmo fluxo de configuração"><source src="/assets/mapbiomas/edit-territory.webm" type="video/webm"><source src="/assets/mapbiomas/edit-territory.mp4" type="video/mp4"></video>

*Editando depois, no mesmo fluxo*

Criar e editar um painel poderiam ter, cada um, a sua própria interface. Mas tínhamos três meses do zero à produção, e o time de desenvolvimento não tinha capacidade para construir duas interfaces completamente diferentes.

Fluxos separados dobrariam o trabalho de interface e colocariam em risco o lançamento em três meses.

Desenhei um fluxo único para as duas coisas, abrindo mão de um fluxo feito só para edição. Ele virou a solução definitiva: um só modelo mental para os usuários, um só fluxo para manter.

## 05 · A solução

<video autoplay loop muted playsinline poster="/assets/mapbiomas/setup-flow-poster.jpg" aria-label="O fluxo de configuração: dados do projeto, identidade visual, upload do território, temas e layers de dados agrupados e adicionados à legenda"><source src="/assets/mapbiomas/setup-flow.webm" type="video/webm"><source src="/assets/mapbiomas/setup-flow.mp4" type="video/mp4"></video>

*Fluxo de configuração, uma decisão por etapa*

Dividi a configuração em uma decisão por etapa: os dados básicos do projeto, a identidade visual, o território, os temas e os layers de dados com a legenda. Etapas opcionais podem ser puladas, e dá para voltar a qualquer momento. Ordenei as etapas da mais simples para a mais difícil, e o preview em tempo real mostra cada escolha na hora, para o usuário ajustar e corrigir conforme avança.

### Preview em tempo real

Cada escolha de território, layer ou período aparece na tela na hora, com dados reais do MapBiomas. O usuário vê o que está montando, e confia nos números, antes de salvar.

Para manter a velocidade, a engenharia e os especialistas em geoprocessamento pré-processaram os dados do Google Earth Engine.

<video autoplay loop muted playsinline poster="/assets/mapbiomas/live-preview-poster.jpg" aria-label="Conforme opções de cicatrizes de fogo e layers de dados são adicionados no formulário, eles aparecem no mapa e na legenda"><source src="/assets/mapbiomas/live-preview.webm" type="video/webm"><source src="/assets/mapbiomas/live-preview.mp4" type="video/mp4"></video>

*Preview em tempo real: o mapa responde a cada escolha no formulário*

### Acesso por convite

No lançamento, o acesso era por convite. Desenhei o painel admin em que a equipe do MapBiomas revisa a lista de espera e libera convites seguindo critérios definidos pela coordenação do projeto. Foi assim que as organizações saíram da lista de espera e entraram no produto, aos poucos.

A jornada do convite ao primeiro projeto passa por três pontos de contato e dois usuários: o admin do MapBiomas, no painel admin, e depois o representante da organização, primeiro por e-mail e em seguida no onboarding.

![A jornada do convite: no painel admin, o admin do MapBiomas revisa a lista de espera, seleciona um grupo para convidar e envia o convite com o link de acesso; por e-mail, fora do MapBiomas, o representante recebe o convite e cria uma conta; no onboarding, insere as informações da organização e segue para a configuração do projeto](/assets/mapbiomas/invite-journey-PT.svg)
*Do convite ao primeiro projeto*

## 06 · Impacto

| Meta do ano atingida em | Lista de espera no primeiro mês | Encontrado na demo de lançamento |
| --- | --- | --- |
| 5 dias | 200+ | 60 mil ha |

Os admins liberaram o acesso da lista de espera aos poucos. Entre as organizações que adotaram a plataforma estão SOS Mata Atlântica, Ministério do Meio Ambiente, IPAM e OTCA. Numa demonstração ao vivo no lançamento, o Onçafari e o MapBiomas sobrepuseram a área de vida de uma onça monitorada aos dados de uso da terra e encontraram cerca de 60 mil hectares convertidos em soja desde 2018.

> “O acesso ao Meu MapBiomas amplia as possibilidades de análise dos dados produzidos em campo pelo Onçafari.”
> — Onçafari

## 07 · Reflexão

### O que eu faria a seguir

Se eu voltasse ao projeto, começaria pelos dados: quantas organizações da lista de espera montaram um painel, e onde travaram. Também conversaria diretamente com os usuários. Durante o projeto, o feedback deles só chegava a mim pelos formulários e pelos POs.

### O que eu manteria

Desenhar um único fluxo para criar e editar, por causa do prazo, acabou simplificando o produto.
