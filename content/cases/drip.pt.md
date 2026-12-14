---
title: Do formulário manual ao autoatendimento
subtitle: Redesenhei a inscrição no reinvestimento de dividendos da Questrade para funcionar online: de dois dias para 8 segundos.
company: Questrade
type: Fluxo de autoatendimento
domain: Fintech
year: 2025
role: Product Designer · Design lead
team: 3 PMs · 5 engenheiros
timeline: 3 meses
platform: Web
cover: /assets/drip/drip-page.png
---

![Página de reinvestimento de dividendos no portal web da Questrade, com o botão Enrol](/assets/drip/drip-page.png)
*Tela final de inscrição*

## 01 · Contexto e o que estava em jogo

O DRIP transforma os dividendos do cliente em novas ações, automaticamente. Na Questrade, para se inscrever era preciso preencher um PDF, escolher 1 entre 180 tipos de documento para enviá-lo e esperar até 2 dias úteis.

Por trás dessa espera, a operação revisava cada pedido à mão: cerca de 6 horas de trabalho por dia, mais 2 horas diárias dos agentes de atendimento. Apps de investimento concorrentes, como Wealthsimple e Robinhood, já permitiam a inscrição online em minutos.

O projeto atendia a dois OKRs da empresa: uma experiência melhor para o cliente e menos custo operacional. Desenhei a partir de dois critérios:

- O cliente se inscreve sozinho, em segundos, sem aprovação manual.
- Eliminar as horas diárias que o DRIP custava ao time: 6 em Brokerage Operations e 2 no atendimento.

## 02 · O problema, redefinido

A solução óbvia era colocar o PDF online e manter a fila de aprovação.

Mas, quando mapeei a jornada de ponta a ponta, das 7 etapas do cliente ao trabalho da operação por trás delas, a análise não era o gargalo. A espera vinha da fila de pedidos e do retrabalho manual em planilhas.

![A jornada antiga de inscrição no DRIP: 7 etapas do cliente, com espera de até 2 dias úteis enquanto a operação revisa cada formulário à mão, redigita as ações no Excel, consolida por conta e envia para o terceiro](/assets/drip/journey-PT.svg)
*A jornada antiga e para onde iam os 2 dias*

Com isso, a pergunta deixou de ser como acelerar a aprovação e passou a ser como eliminá-la. O DRIP ainda não tinha interface na plataforma, e nossa diretriz de design era partir da experiência ideal. Por isso, os requisitos da nova API saíram do fluxo que eu desenhei, não do processo antigo.

De um cliente no Reddit:

> "It does not make any sense for me to submit a form every time I buy a security in this account."
>
> *"Não faz sentido nenhum eu enviar um formulário toda vez que compro um ativo nesta conta."*

## 03 · Pesquisa e descoberta

No Reddit, clientes chamavam a inscrição de "arcaica", e alguns desistiam de incluir novos ativos por causa do esforço. Então fiz um teste de usabilidade não moderado com 20 investidores.

Como esperado, a maioria queria uma inscrição simples: 60% queriam tudo selecionado desde o início. Mas também queriam controle sobre o que viesse depois: 70% preferiam escolher quais novas ações entram no DRIP.

Isso transformou a inscrição em controle contínuo. E exigia uma fonte única de verdade por ativo e por usuário, que o sistema antigo não tinha.

![Teste de usabilidade com 20 investidores: 60% queriam tudo selecionado por padrão e 40% preferiam escolher; 30% queriam novas ações inscritas automaticamente e 70% preferiam escolher](/assets/drip/usability-test-PT.svg)
*Resultados do teste de usabilidade*

## 04 · A decisão-chave

![Inscrição com todos os ativos elegíveis selecionados por padrão](/assets/drip/reinvest-all.png)
*Padrão: reinvestir tudo*

![Customização dos ativos que ficam no DRIP em uma conta](/assets/drip/reinvest-some.png)
*Opção: escolher por ativo*

O teste e os dados de uso concordavam sobre o padrão: 60% dos participantes queriam tudo selecionado, e 84% dos clientes inscritos já reinvestiam tudo. Mas 70% queriam escolher quais novas ações entram.

Tornar a escolha por ativo o padrão acrescentaria uma decisão a cada inscrição, quando o objetivo era justamente simplificar o fluxo.

Defini "reinvestir tudo" como padrão, o que também permitiu migrar automaticamente as inscrições antigas, sem expor as falhas do sistema anterior. O cliente pode customizar ativo por ativo depois de se inscrever, e novas ações só entram automaticamente para quem manteve "tudo".

## 05 · A solução

![Página de reinvestimento de dividendos depois da inscrição](/assets/drip/drip-enrolled.png)
*Tela final de inscrição*

![Fluxo de inscrição: abrir a página, clicar em Enrol, aceitar os termos](/assets/drip/drip-enrollment-flow.png)
*Fluxo de inscrição*

Três passos: abrir a página, clicar em Enrol e aceitar os termos. Todo ativo elegível entra por padrão, sem PDF e sem aprovação. A página mostra só contas e ativos elegíveis, então o cliente nunca escolhe algo que não pode ser inscrito.

### Gerenciando a inscrição ao longo do tempo

A inscrição era um formulário feito uma única vez, e "todos os ativos" cobria só o que o cliente tinha naquele dia. Agora o cliente vê e altera a inscrição quando quiser, e novas ações entram automaticamente para quem escolheu reinvestir tudo.

Customizar continua opcional. O cliente escolhe a conta, clica em Customize, define quais ativos ficam ou saem e confirma.

![Gerenciamento da inscrição: escolher a conta, clicar em Customize, definir quais ativos ficam ou saem e confirmar](/assets/drip/drip-management-flow.png)
*Fluxo de gerenciamento da inscrição*

## 06 · Impacto

| Tempo de inscrição | Clientes elegíveis inscritos | Tempo liberado na operação |
| --- | --- | --- |
| 2d → 8s | 55% | ~6h/dia |

Medido nos 3 primeiros meses após o lançamento. A elegibilidade dependia do tipo de conta, e ao fim desses 3 meses toda a base podia se inscrever. O tempo de inscrição vai do clique em Enrol até a confirmação.

## 07 · Reflexão

### O que eu faria a seguir

Acompanhar os pedidos de suporte sobre o DRIP, para ver quanto das 2 horas diárias do atendimento o novo fluxo eliminou. Depois, levar a inscrição para o mobile. Já desenhei o concept seguindo as diretrizes do app: um fluxo mais limpo e direto para o uso em movimento, com um toggle por conta e a customização numa única lista.

![Concept mobile: telas de inscrição e customização no app](/assets/drip/drip-mobile-concept.png)
*Concept mobile, não lançado*

### O que eu manteria

Escrever os requisitos a partir da experiência, não do fluxo antigo. Essa escolha destravou tudo o que veio depois.
