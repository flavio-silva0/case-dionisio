# 1. Diagnóstico: O que eu enxerguei

O time de CS da Dionísio não tem um problema de competência. Tenho quase certeza de que quando alguém vê a mensagem do cliente, responde rápido e bem. O problema é outro: com 230 grupos no WhatsApp, "ver a mensagem" já virou sorte.

É tipo procurar uma agulha num palheiro, só que o palheiro cresce a cada minuto.

O WhatsApp funciona muito bem pra conversa pessoal, mas quando você usa ele como ferramenta de suporte B2B com centenas de clientes, ele quebra. Não tem fila, não tem prioridade, não tem SLA, não tem nada. As mensagens vão se empilhando e a única coisa que decide quem vai ser respondido é a memória (e a boa vontade) de quem tá olhando. E quando essa memória falha, e ela vai falhar, o cliente fica no vácuo. E cliente no vácuo não liga pra reclamar. Ele simplesmente cancela.

Isso é churn silencioso, e é o tipo mais perigoso porque quando você percebe, já era.

## Os 3 riscos que mais me preocupam

Churn silencioso. Cliente que fica no vácuo raramente faz escândalo. Ele só não renova. Some. E no B2B, trazer alguém novo custa 5 a 7 vezes mais do que manter quem já tá dentro. Fiz uma conta rápida: se a gente perder 5% da base por causa disso — uns 15 clientes de 300, com ticket médio de R$ 500/mês — são R$ 90 mil por ano de receita recorrente que evapora. E é o tipo de perda que você só percebe no trimestre seguinte, quando o número já machucou.

Reputação. Restaurante é um mercado de comunidade: dono conversa com dono, gerente indica gerente. Se a experiência de suporte da Dionísio for ruim, a notícia corre. E ao contrário de um contrato perdido, reputação arranhada demora muito pra reconstruir. É o tipo de dano que não aparece em planilha, mas que trava o pipeline de vendas sem ninguém entender o porquê.

Burnout do próprio time. Monitorar 230 grupos no WhatsApp, na raça, sem ferramenta, é humanamente impossível com qualidade. O pessoal de CS acaba vivendo em modo "apagar incêndio" o dia inteiro, e isso cobra um preço. As pessoas cansam, começam a errar nos detalhes, e eventualmente pedem pra sair. E quando alguém sai, leva na cabeça todo o histórico e contexto dos clientes — conhecimento que não tá escrito em lugar nenhum.

## O que tá alimentando o problema por baixo dos panos

É fácil olhar pra situação e dizer "ah, são muitos grupos pro tamanho do time". Mas fora a escala em si, tem umas coisas estruturais que pioram tudo e que ninguém para pra pensar:

A primeira é a falta de dono. Quando todo mundo monitora tudo, ninguém se sente responsável por nada. É o clássico "achei que o fulano ia responder".

Outra é que não existe triagem nenhuma. Uma mensagem "meu cardápio sumiu e tenho evento amanhã" entra exatamente no mesmo saco que um "bom dia, tudo bem". Sem categorização, o urgente se perde no barulho do trivial.

Tem o descasamento de horários. Restaurante vive no almoço e no jantar — gerente manda mensagem 22h, 23h, 6h da manhã. Quando o CS abre o computador no dia seguinte, essas mensagens já tão enterradas embaixo de dezenas de outras que chegaram depois. A mais urgente pode ser a mais antiga, mas ninguém vai saber disso rolando a tela.

E por fim, não existe passagem de bastão. Se um analista sai de férias, adoece, ou simplesmente termina o turno, as conversas que ele tava tocando ficam abandonadas. Não tem registro, não tem handoff, não tem nada. O próximo que entra começa do zero, e o cliente sente.


# 2. A solução que eu montaria

## Captura de mensagens

Olhei as opções que existem hoje e cheguei numa abordagem em duas fases:

Pra começar agora (semanas 1-2), eu usaria a Evolution API ou Z-API. O legal dessas ferramentas é que o cliente nem percebe — a gente conecta o número que já está nos grupos e passa a "espelhar" todas as mensagens pra um banco de dados central. Sem migração, sem atrito, sem dor de cabeça.

Depois, com calma (meses 1-3), a gente migra os clientes mais importantes pra API oficial da Meta. Aí ganha conformidade, estabilidade, templates de mensagem — o pacote completo.

## Como detectar o vácuo

A lógica é simples: toda mensagem que chega, o sistema olha quem mandou. Se foi o cliente, começa a contar o tempo. Se foi alguém do CS, zera o relógio. Ponto.

Claro que tem nuance — figurinha não conta como pedido de ajuda, "obrigado" não é uma nova demanda, e papo entre funcionários do restaurante é ignorado. Mas a essência é essa: cliente falou e ninguém respondeu? O timer começa a rodar.

## Escalas de alerta

Não adianta fazer o sistema gritar por qualquer coisa, senão vira ruído e ninguém presta atenção. Pensei em quatro níveis:

Passou de 30 minutos sem resposta — fica amarelo no dashboard, só um lembrete visual. Chegou em 2 horas — manda alerta no Slack, alguém precisa pegar. 4 horas — escala pro líder de CS, isso já tá crítico. 8 horas — avisa os fundadores, porque a essa altura o cliente provavelmente já tá pensando em cancelar.

Detalhe importante: fora do horário comercial (8h-18h), o timer pausa. A não ser que a mensagem tenha "urgente", "cancelar", "erro" — aí o alerta vai na hora, independente do horário.


# 3. Dashboard

## As métricas que eu acompanharia

Não adianta ter 50 gráficos que ninguém olha. Separei 10 números que realmente contam a história:

Quantos clientes estão no vácuo agora. Qual o tempo médio de resposta. Se a gente tá dentro do SLA ou não. Quem são os 5 clientes mais em risco. Quantas mensagens rolaram no dia. Como cada analista tá performando. Se a tendência da semana é de melhora ou piora. O que os clientes mais pedem (bug? dúvida? financeiro?). Em que horários o volume explode. E — talvez a mais importante — quais clientes pararam de falar (porque silêncio de quem sempre falava é o maior sinal de churn).

## Quem usa o quê

O analista de CS fica com o painel operacional aberto o dia todo — é a lista de "quem responder agora". O líder dá uma olhada no gerencial umas duas vezes por dia pra redistribuir carga e escalar o que precisar. Os fundadores veem um resumo estratégico uma vez por semana pra entender a saúde geral da base.


# 4. Primeiros 7 dias — o quick win

Não curto projeto de 6 meses que não entrega nada nas primeiras semanas. A ideia aqui é parar a sangria em 7 dias:

Nos dois primeiros dias, conecto a Evolution API e começo a capturar tudo. Dia 3 e 4, jogo esses dados numa Google Sheet com formatação condicional — verde, amarelo, vermelho. O time abre uma planilha e em 5 segundos sabe quem precisa de atenção. Dia 5 e 6, configuro um bot no Slack que avisa quando qualquer grupo fica vermelho. Dia 7, sento com o time, olho os primeiros números, e ajusto as regras.

Custo disso tudo? Uns R$ 50 por mês de servidor. O resto é ferramenta gratuita.


# 5. Ideias que vão além do óbvio

Três coisas que eu gostaria de explorar se tiver espaço:

O alerta de sumiço. A gente costuma prestar atenção em quem reclama, mas o cliente mais perigoso é o que para de falar. Se um restaurante que mandava 10 mensagens por semana de repente some, isso é um sinal gigante. Eu quero que o sistema detecte isso e avise o CS pra ligar proativamente.

IA que compra tempo. Quando o time tá atolado e não consegue responder na hora, uma IA pode entrar no grupo e mandar algo tipo: "Oi Carlos, vi sua mensagem! A Ana tá finalizando outro atendimento e já te retorna. Enquanto isso, posso adiantar algo?" — parece simples, mas reduz muito a ansiedade do cliente.

Health Score preditivo. Juntar tempo de resposta, tom das mensagens e uso do produto numa nota de 0 a 100 pra cada cliente. Caiu de 80? Entra na lista de risco. Isso muda o jogo de reativo ("o cliente reclamou") pra proativo ("o cliente vai reclamar").


# Fechando

Eu vejo esse projeto como a base pra Dionísio ir de 300 pra 3000 clientes sem perder a essência do atendimento próximo. Visibilidade primeiro, automação depois, inteligência preditiva pra fechar.

> *Resolver o vácuo não é sobre contratar mais gente pra olhar WhatsApp e sim sobre dar ao time que já existe a informação certa na hora certa.*

Qualquer ponto desses eu aprofundo se fizer sentido. É isso!
