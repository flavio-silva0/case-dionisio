# 🍷 Case Técnico — Revenue Operations
## Desafio: Ninguém Pode Ficar no Vácuo

**Candidato:** [Seu Nome]  
**Data:** Abril 2026  
**Para:** Dionísio IA — Concierge IA Soluções Ltda

---

# 1. Diagnóstico

## 1.1 O Problema Real

O problema da Dionísio **não é de atendimento — é de visibilidade operacional**. O time de CS provavelmente responde bem quando vê a mensagem. O problema é que, com 230 grupos simultâneos, **ver a mensagem virou o gargalo**.

O WhatsApp não foi desenhado para ser uma ferramenta de atendimento B2B em escala. Ele foi pensado para conversas pessoais. Quando você força um modelo de suporte multicliente dentro dele, você herda todas as limitações:

- **Não existe fila** — mensagens se empilham sem priorização
- **Não existe status de atendimento** — ninguém sabe se aquela mensagem já foi tratada ou não
- **Não existe alerta de SLA** — se um cliente ficou 6 horas sem resposta, ninguém é notificado
- **Não existe métricas** — ninguém sabe o tempo médio de resposta ou quais clientes estão em risco
- **Memória humana é o processo** — se o analista esqueceu, o cliente ficou no vácuo

O que está em jogo é direto: **churn**. Cliente que fica no vácuo não reclama — ele cancela.

## 1.2 Os 3 Principais Riscos Para o Negócio

### 🔴 Risco 1: Churn Silencioso
Clientes que não recebem atenção adequada não costumam reclamar formalmente — eles simplesmente não renovam. Em SaaS B2B, o custo de aquisição de um novo cliente é tipicamente 5-7x maior que reter um existente. Cada cliente perdido por vácuo no atendimento é receita que nunca volta.

**Impacto estimado:** Se apenas 5% dos 300 clientes cancelarem por vácuo no atendimento (15 clientes), e o ticket médio for R$ 500/mês, são **R$ 90.000/ano de receita recorrente perdida**.

### 🟡 Risco 2: Degradação do NPS e Boca-a-Boca Negativo
Restaurantes são um mercado de community. Donos de restaurante conversam entre si. Um cliente que teve experiência ruim no suporte não só cancela — ele conta para outros potenciais clientes. O custo de reputação é multiplicado.

### 🟠 Risco 3: Burnout e Turnover do Time de CS
Monitorar 230 grupos simultaneamente é humanamente impossível com qualidade. O time de CS opera em modo "apagar incêndio" constante, o que gera estresse, erros, e eventualmente turnover. Cada rotação de funcionário leva know-how embora e gera período de adaptação onde os vácuos pioram.

## 1.3 O Que Contribui Além do Óbvio

Além da escala (230 grupos, time pequeno), existem fatores estruturais invisíveis:

1. **Ausência de ownership por grupo**: Se todos monitoram tudo, ninguém é dono de nada. A responsabilidade difusa cria o efeito "achei que o outro ia responder".

2. **Mensagens sem categorização**: Uma dúvida técnica urgente ("meu cardápio sumiu") entra no mesmo fluxo que uma pergunta casual ("vocês têm cases de sucesso?"). Sem triagem, tudo é tratado com a mesma (falta de) prioridade.

3. **Horários de pico do restaurante ≠ horários do CS**: Restaurantes operam forte no almoço e jantar. Gerentes mandam mensagens no fim da noite ou cedo de manhã — exatamente quando CS não está olhando. As mensagens acumulam e são soterradas.

4. **Ausência de handoff estruturado**: Quando um analista de CS sai de férias, fica doente, ou termina o plantão, não existe passagem de bastão. Conversas em andamento ficam abandonadas.

5. **O WhatsApp notifica, mas não escala**: O grupo com 50 mensagens novas e o grupo com 1 mensagem urgente aparecem iguais na lista. A informação crítica se perde no ruído.

---

# 2. Arquitetura Proposta

## 2.1 Opções Técnicas de Captura de Mensagens

| Opção | Viabilidade | Custo | Fricção para Cliente | Recomendação |
|-------|-------------|-------|---------------------|--------------|
| **WhatsApp Business API (Cloud API)** | Alta | ~$0.05/conversa | Média (migração gradual) | ✅ Médio prazo |
| **Integrações de terceiros (ex: Baileys/Evolution API)** | Média | Baixo | Zero (grupos existentes) | ✅ Quick Win |
| **Número comercial centralizado (WABA)** | Alta | Médio | Alta (novo formato) | ⏳ Longo prazo |
| **Webhook com Z-API / WPPConnect** | Alta | ~R$100/mês | Zero | ✅ Quick Win |

### Recomendação: Abordagem em 2 Fases

**Fase 1 (Quick Win — Semanas 1-2):** Usar uma solução como **Evolution API** ou **Z-API** para conectar o número do CS que já está nos grupos. Isso permite capturar todas as mensagens em tempo real sem que o cliente perceba qualquer mudança. O número continua nos grupos, as conversas continuam normais — mas agora todas as mensagens são espelhadas para um banco de dados central.

**Fase 2 (Estrutural — Meses 1-3):** Migrar gradualmente para a **WhatsApp Business API oficial (Cloud API via Meta)** para os grupos mais críticos, garantindo conformidade, estabilidade de longo prazo e funcionalidades avançadas como templates de mensagem e catálogos.

## 2.2 Como Identificar Mensagem Não Respondida

A lógica de detecção segue este fluxo:

1. **Toda mensagem que entra é classificada por remetente:**
   - Se é de um **número interno (CS)** → marca como "resposta do time"
   - Se é de um **número externo (cliente)** → marca como "demanda do cliente"

2. **Para cada grupo, mantemos um estado:**
   - `IDLE` — sem pendências, última mensagem foi do CS ou já respondida
   - `AGUARDANDO_RESPOSTA` — cliente mandou mensagem, CS ainda não respondeu
   - `ALERTA` — cliente sem resposta por mais de X minutos (ver regra de negócio)
   - `CRÍTICO` — cliente sem resposta por mais de Y horas

3. **Reset do estado:** Qualquer mensagem enviada por um número do CS no grupo reseta o timer e volta o estado para `IDLE`.

4. **Tratamento de falsos positivos:**
   - Mensagens de mídia sem texto (stickers, figurinhas) → não contam como demanda
   - Mensagens do tipo "ok", "👍", "obrigado" → análise de sentimento simples para classificar como fechamento, não como nova demanda
   - Mensagens entre clientes no grupo (ex: gerente e garçom conversando) → detectar e ignorar

## 2.3 Regras de Negócio para Alertas

```
┌─────────────────────────────────────────────────────────┐
│                  REGRAS DE ALERTA (SLA)                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ⏱️  NÍVEL 1 — ATENÇÃO (amarelo)                       │
│  Condição: Mensagem sem resposta há >30 minutos         │
│  Ação: Aparece no dashboard como "pendente"             │
│  Horário: Apenas em horário comercial (8h-18h, seg-sex) │
│                                                         │
│  ⚠️  NÍVEL 2 — ALERTA (laranja)                        │
│  Condição: Mensagem sem resposta há >2 horas            │
│  Ação: Notificação no Slack + dashboard pisca           │
│  Horário: Horário comercial                             │
│                                                         │
│  🔴 NÍVEL 3 — CRÍTICO (vermelho)                       │
│  Condição: Mensagem sem resposta há >4 horas            │
│  Ação: Alerta no Slack com @channel + email p/ líder CS │
│  Horário: Qualquer horário                              │
│                                                         │
│  🚨 NÍVEL 4 — ESCALAÇÃO                                │
│  Condição: Mensagem sem resposta há >8 horas            │
│  Ação: Notifica head de CS + fundadores                 │
│  Exceção: Se fora do horário comercial, timer pausa     │
│           e retoma às 8h do próximo dia útil            │
│                                                         │
│  📊 MODIFICADORES DE PRIORIDADE                         │
│  • Cliente Platinum (top 20% em receita): SLA ÷ 2       │
│  • Cliente em risco (sinalizou insatisfação): SLA ÷ 2   │
│  • Primeiro mês de contrato (onboarding): SLA ÷ 2      │
│  • Mensagem contém palavras-chave de urgência           │
│    (cancelar, problema, erro, bug, urgente): +1 nível   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Horário Comercial
- **Dentro do horário (8h-18h, seg-sex):** Timer roda normalmente
- **Fora do horário:** Timer pausa e retoma no próximo horário comercial
- **Exceção:** Mensagens com palavras-chave de urgência disparam alerta mesmo fora do horário

## 2.4 Canais de Notificação do Time de CS

| Canal | Quando | Para Quem |
|-------|--------|-----------|
| **Dashboard (web)** | Sempre visível | Todo o time de CS |
| **Slack (canal #alertas-cs)** | Níveis 2+ | Todo o time de CS |
| **Slack (DM)** | Nível 3+ | Analista owner do grupo |
| **E-mail** | Nível 4 (escalação) | Head de CS + fundadores |
| **WhatsApp (grupo interno CS)** | Nível 3+ | Time de CS |

O Slack é o hub principal porque:
- Permite threading (não vira bagunça como WhatsApp)
- Integra com webhooks facilmente
- Permite mentions (@aqui, @pessoa)
- Histórico buscável
- Não cria fadiga de notificação no mesmo app do trabalho de atendimento

## 2.5 Diagrama de Arquitetura

```
┌──────────────────────────────────────────────────────────────────────┐
│                        ARQUITETURA GERAL                             │
└──────────────────────────────────────────────────────────────────────┘

  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
  │  Grupo WA   │     │  Grupo WA   │     │  Grupo WA   │
  │  Cliente A  │     │  Cliente B  │     │  Cliente N  │
  └──────┬──────┘     └──────┬──────┘     └──────┬──────┘
         │                   │                   │
         └───────────────────┼───────────────────┘
                             │
                    ┌────────▼────────┐
                    │   Evolution API  │
                    │  / Z-API Bridge │
                    │  (Multi-device)  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │    Webhook /     │
                    │   Message Bus    │
                    │  (n8n / Make)    │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
     │  Classificador │ │    DB     │ │   Motor    │
     │  de Mensagens  │ │ Supabase  │ │  de Alertas│
     │  (NLP/Regex)   │ │ Postgres  │ │  (Cron)    │
     └────────┬───────┘ └────┬──────┘ └─────┬──────┘
              │              │              │
              └──────────────┼──────────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
     │   Dashboard   │ │   Slack   │ │   E-mail   │
     │   (React)     │ │  Webhook  │ │ (SendGrid) │
     └───────────────┘ └───────────┘ └────────────┘
```

### Fluxo Detalhado:

```
  Mensagem chega no grupo WhatsApp
            │
            ▼
  Evolution API captura via WebSocket
            │
            ▼
  Webhook envia payload para n8n/Make
            │
            ├──► Salva mensagem no banco (Supabase)
            │       → timestamp, grupo_id, remetente, conteúdo, tipo
            │
            ├──► Classifica remetente (CS interno vs. cliente)
            │       → lookup: remetente IN numeros_cs_internos?
            │
            ├──► Se remetente = cliente:
            │       → Atualiza estado do grupo para AGUARDANDO_RESPOSTA
            │       → Inicia timer de SLA
            │       → Analisa conteúdo para palavras-chave de urgência
            │
            └──► Se remetente = CS:
                    → Reset timer do grupo
                    → Calcula tempo de resposta
                    → Atualiza métricas
                    → Estado volta para IDLE

  ┌─────────────────────────────────────────────┐
  │           CRON JOB (a cada 1 minuto)        │
  │                                             │
  │  1. Consulta grupos com estado ≠ IDLE       │
  │  2. Calcula tempo sem resposta              │
  │  3. Aplica regras de SLA + modificadores    │
  │  4. Dispara alertas conforme nível          │
  │  5. Atualiza dashboard em tempo real        │
  └─────────────────────────────────────────────┘
```

---

# 3. Dashboard

## 3.1 Métricas Principais (Top 10)

| # | Métrica | Descrição | Frequência |
|---|---------|-----------|------------|
| 1 | **🔴 Clientes no Vácuo Agora** | Quantidade de grupos sem resposta neste momento | Tempo real |
| 2 | **⏱️ Tempo Médio de Primeira Resposta** | Média de tempo entre mensagem do cliente e resposta do CS | Diário/Semanal |
| 3 | **📊 SLA Compliance Rate** | % de mensagens respondidas dentro do SLA definido | Diário |
| 4 | **🔥 Top 5 Clientes Críticos** | Clientes com mais tempo no vácuo agora | Tempo real |
| 5 | **📈 Volume de Mensagens/Dia** | Total de mensagens recebidas e enviadas por dia | Diário |
| 6 | **👤 Performance por Analista** | Tempo médio de resposta e volume por analista de CS | Semanal |
| 7 | **📉 Tendência de Tempo de Resposta** | Evolução do tempo médio ao longo das semanas | Semanal |
| 8 | **🏷️ Distribuição por Tipo de Demanda** | Categorização automática: bug, dúvida, sugestão, urgência | Semanal |
| 9 | **⚡ Pico de Demanda** | Horários com maior volume de mensagens (heatmap) | Mensal |
| 10 | **💀 Clientes Silenciosos** | Clientes que não mandam mensagem há >7 dias (possível desengajamento) | Semanal |

## 3.2 Layout do Dashboard

O dashboard possui 3 visões:

### Visão 1: Painel Operacional (CS Analistas — aberto o dia todo)
```
┌──────────────────────────────────────────────────────────────┐
│  DIONÍSIO · Central de Atendimento             [🔔 3 alertas]│
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ 🔴 12    │  │ ⏱️ 47min │  │ 📊 78%   │  │ 📨 342   │    │
│  │ No Vácuo │  │ Tempo Méd│  │ SLA OK   │  │ Msgs Hoje│    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  CLIENTES AGUARDANDO RESPOSTA    [ordenar por tempo] │    │
│  ├──────────────────────────────────────────────────────┤    │
│  │ 🔴 Restaurante Olímpico   │ 3h42min │ "cardápio..." │    │
│  │ 🟠 Bar do Zé              │ 1h15min │ "não consig." │    │
│  │ 🟡 Cantina Bella          │ 0h38min │ "boa tarde,.."│    │
│  │ 🟢 Sushi Nara             │ 0h12min │ "quando sai.."│    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌─────────────────────┐  ┌─────────────────────────────┐    │
│  │ MENSAGENS RECENTES  │  │  MINHA FILA (Ana - 23 grupos)│   │
│  │ Timeline em tempo   │  │  ✅ 18 ok  ⚠️ 3 pend  🔴 2 │   │
│  │ real de todas msgs  │  │  [ver detalhes]              │   │
│  └─────────────────────┘  └─────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

### Visão 2: Painel Gerencial (Líder de CS — conferido 2-3x/dia)
- Gráfico de tendência do tempo médio de resposta (últimos 30 dias)
- Performance comparativa entre analistas
- Heatmap de horários de pico
- Clientes com maior risco de churn (score composto)

### Visão 3: Painel Executivo (Fundadores — conferido semanalmente)
- SLA compliance rate semanal
- NPS estimado baseado em tempo de resposta
- Custo estimado de churn por vácuo
- Benchmark vs. metas

## 3.3 Quem Olha, Quando

| Persona | Dashboard | Frequência | Objetivo |
|---------|-----------|------------|----------|
| Analista de CS | Operacional | Aberto o dia todo | Saber quem responder agora |
| Líder de CS | Gerencial | 2-3x por dia | Redistribuir carga, escalar |
| Fundadores | Executivo | 1x por semana | Visão de saúde da operação |

## 3.4 Protótipo Funcional

> **Um protótipo interativo do dashboard está incluído nesta entrega.**  
> Abra o arquivo `dashboard/index.html` para visualizar.

---

# 4. Quick Win — Os Primeiros 7 Dias

## O Plano da Primeira Semana

O objetivo da primeira semana **não é construir a solução perfeita** — é **estancar o sangramento**. A solução completa pode levar semanas. O quick win precisa funcionar em dias.

### Dia 1-2: Setup da Infraestrutura Mínima

**O que fazer:**
1. Instalar e configurar a **Evolution API** em um servidor simples (pode ser uma VPS de R$50/mês na Hetzner ou mesmo local)
2. Conectar o número principal de CS via QR Code
3. Configurar um webhook para receber todas as mensagens de todos os grupos

**Resultado:** Todas as mensagens de todos os 230 grupos são capturadas em um endpoint central.

### Dia 3-4: Sheet + Automação

**O que fazer:**
1. Criar uma **Google Sheet** com as colunas:
   - Grupo | Última msg cliente | Última msg CS | Tempo sem resposta | Status
2. Configurar uma automação (n8n ou Make) que:
   - Recebe o webhook de cada mensagem
   - Identifica se é cliente ou CS (por número)
   - Atualiza a sheet automaticamente
3. Adicionar **formatação condicional** na sheet:
   - 🟢 Verde: respondido (< 30 min)
   - 🟡 Amarelo: pendente (30 min - 2h)
   - 🔴 Vermelho: no vácuo (> 2h)

**Resultado:** O time de CS abre UMA planilha e vê todos os 230 grupos com status de cor. Em 5 segundos sabe quem precisa de atenção.

### Dia 5-6: Alertas Automáticos

**O que fazer:**
1. Configurar um **bot no Slack** (ou grupo interno de WhatsApp) que envia alerta quando:
   - Qualquer grupo está há mais de 2 horas sem resposta
   - Mensagem contém palavras-chave de urgência
2. Formato do alerta:
   ```
   🚨 VÁCUO DETECTADO
   📍 Grupo: Restaurante Olímpico
   ⏱️ Sem resposta há: 2h15min
   💬 Última msg: "O cardápio digital não está carregando"
   👤 Analista responsável: @ana
   🔗 [Abrir grupo no WhatsApp]
   ```

**Resultado:** O time é notificado ativamente. Ninguém precisa ficar olhando a planilha.

### Dia 7: Retrospectiva e Ajustes

- Revisar os primeiros dados coletados
- Ajustar thresholds de SLA baseado na realidade observada
- Definir ownership de grupos por analista
- Apresentar os primeiros números para a liderança

### Custo do Quick Win

| Item | Custo |
|------|-------|
| VPS para Evolution API | ~R$ 50/mês |
| Google Sheets | Grátis |
| n8n (self-hosted) | Grátis |
| Slack (free tier) | Grátis |
| **Total** | **~R$ 50/mês** |

> ⚡ **Protótipo do Quick Win:** Um fluxo demonstrativo de automação com n8n está descrito na seção de bônus ao final deste documento.

---

# 5. Criatividade — Carta Branca

## 💡 Ideia 1: Health Score Preditivo com IA — "O Cliente Vai Cancelar Antes de Contar Pra Você"

A maioria das empresas detecta risco de churn **depois** que o cliente reclama. A minha proposta é detectar **antes**, usando análise de padrões comportamentais.

### Como funciona:

Com os dados de mensagens que estaremos capturando, criamos um **Customer Health Score** composto por:

```
Health Score = f(
  frequência_mensagens,        // Cliente que parou de falar → 🔴
  sentimento_das_mensagens,    // Tom mudando de positivo p/ neutro/negativo → 🔴
  tempo_medio_resposta_CS,     // CS demorando muito com esse cliente → 🔴
  taxa_resolução_primeiro_contato,  // Cliente precisa repetir a pergunta → 🔴
  uso_da_plataforma,           // Acessos ao produto diminuindo → 🔴
  dias_desde_ultima_interação  // Silêncio total → 🔴
)
```

**O insight mais valioso:** O cliente mais perigoso não é o que reclama — é o que **para de falar**. Se um restaurante que mandava 10 mensagens por semana de repente manda 2, isso é um sinal de desengajamento que precisa ser tratado proativamente.

### Implementação prática:
- Usar a API do **GPT/Gemini** para análise de sentimento do histórico de mensagens
- Score de 0-100, atualizado diariamente
- Dashboard mostra clientes ordenados por health score
- Alerta automático quando score cai abaixo de 60

---

## 💡 Ideia 2: "Concierge de Atendimento" — IA que Compra Tempo

Quando um cliente manda mensagem e o CS não pode responder imediatamente, uma IA responde no grupo com uma mensagem humanizada como:

> "Oi, [Nome]! Vi sua mensagem. O [Ana/Carlos] está finalizando outro atendimento e já te retorna em breve. Enquanto isso, consigo te ajudar com algo rápido?"

**Por que isso é poderoso:**
- O cliente sabe que foi visto → reduz ansiedade
- Compra tempo para o CS → reduz pressão
- A IA pode resolver dúvidas simples (FAQ) → reduz volume do CS
- Usa o mesmo tom da Dionísio → sem fricção

**Implementação:** Usando a própria stack que a Dionísio já tem (concierge de IA), treinar um modelo específico para FAQ de suporte com base no histórico de perguntas e respostas mais frequentes.

---

## 💡 Ideia 3: Métrica que Ninguém Mede — "Índice de Silêncio"

Criar uma métrica nova chamada **Índice de Silêncio**: ao invés de medir apenas clientes que mandaram mensagem e não receberam resposta, medir **clientes que pararam de mandar mensagem**.

```
Índice de Silêncio = Dias desde última mensagem do cliente / Média histórica de frequência
```

Um restaurante que falava com vocês todo dia e ficou 5 dias em silêncio tem um Índice de Silêncio de 5.0 — isso é muito mais alarmante do que um restaurante que fala uma vez por mês e ficou 5 dias sem falar (Índice de 0.17).

**Ação:** Quando o Índice de Silêncio de um cliente passa de 3.0, o CS **proativamente** entra em contato: "Oi, tudo bem por aí? Faz uns dias que não nos falamos, queria saber se está tudo rodando bem!"

Essa inversão do modelo — de **reativo** (esperar o cliente falar) para **proativo** (detectar ausência e ir atrás) — é o que separa atendimento bom de atendimento excepcional.

---

## 💡 Ideia 4: Gamificação do CS — "CS Leaderboard"

Criar um ranking semanal do time de CS baseado em:
- Menor tempo médio de resposta
- Maior taxa de SLA compliance
- Maior número de interações positivas (sentimento)
- Zero vácuos na semana

O top performer da semana ganha reconhecimento público no canal do Slack. Isso sem ser pressão — é motivação. Funciona especialmente bem em times pequenos.

---

# Bônus: Fluxo n8n do Quick Win

## Fluxo de Automação (Pseudocódigo para n8n)

```
TRIGGER: Webhook recebe mensagem da Evolution API
    │
    ├─► PARSE: Extrair campos (grupo_id, remetente, conteúdo, timestamp)
    │
    ├─► LOOKUP: Verificar se remetente está na lista de números CS
    │     │
    │     ├─ SIM → Atualizar sheet: "Última resposta CS" = agora
    │     │         Calcular tempo_resposta = agora - ultima_msg_cliente
    │     │         Status = "✅ Respondido"
    │     │
    │     └─ NÃO → Atualizar sheet: "Última msg cliente" = agora
    │               Status = "⏳ Aguardando"
    │               Iniciar timer
    │
    └─► CRON (a cada 5 min):
          Para cada linha da sheet:
            Se status = "⏳ Aguardando" E tempo > 2 horas:
              Enviar alerta no Slack:
                "🚨 [Grupo X] sem resposta há [Y] horas"
              Atualizar status = "🔴 No Vácuo"
```

### Configuração da Evolution API

```yaml
# docker-compose.yml (exemplo simplificado)
version: '3'
services:
  evolution-api:
    image: atendai/evolution-api:latest
    ports:
      - "8080:8080"
    environment:
      - AUTHENTICATION_API_KEY=sua-chave-aqui
      - WEBHOOK_GLOBAL_URL=https://seu-n8n.com/webhook/whatsapp
```

---

# Resumo Executivo

| Aspecto | Proposta |
|---------|----------|
| **Problema** | Falta de visibilidade operacional nos 230 grupos de WhatsApp |
| **Quick Win** | Evolution API + Google Sheet + alertas Slack (7 dias, ~R$50/mês) |
| **Solução Completa** | Dashboard centralizado + motor de alertas + health score preditivo |
| **Stack** | Evolution API → n8n → Supabase → React Dashboard → Slack |
| **Diferencial** | Health Score preditivo, Índice de Silêncio, Concierge IA |
| **Prazo estimado** | Quick win: 1 semana | MVP Dashboard: 4 semanas | Completo: 8 semanas |

---

> *"A melhor resposta para 'ninguém pode ficar no vácuo' não é contratar mais olhos — é dar aos olhos que já existem a visibilidade que precisam para agir."*

---

**Obrigado pela oportunidade. Estou à disposição para discutir qualquer aspecto desta proposta.**
