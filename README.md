# Case Técnico — Revenue Operations | Dionísio IA

Entrega de case técnico para a vaga de Revenue Operations na Dionísio IA.

O desafio: propor uma solução para o problema de "vácuo no atendimento" — clientes que ficam sem resposta nos grupos de WhatsApp da plataforma.

---

## O que tem aqui

```
case-dionisio/
├── README.md           # Este arquivo
├── CASE_TECNICO.md     # A proposta completa (entrega principal)
└── dashboard/          # Protótipo funcional do dashboard
    ├── index.html
    ├── style.css
    └── app.js
```

### CASE_TECNICO.md

A proposta cobre:
- Diagnóstico do problema (por que o WhatsApp quebra em escala)
- Os 3 principais riscos para o negócio se nada mudar
- O que está alimentando o problema além do óbvio
- Arquitetura da solução (captura de mensagens, detecção de vácuo, escalas de alerta)
- Dashboard: métricas que importam e quem usa o quê
- Plano de quick win para os primeiros 7 dias (~R$ 50/mês)
- Ideias além do óbvio: alerta de sumiço, IA que compra tempo e health score preditivo

### dashboard/

Protótipo interativo com três visões:
- **Operacional** — fila de clientes aguardando, timeline ao vivo, minha fila
- **Gerencial** — performance do time, heatmap de horários, clientes em risco de churn
- **Executivo** — SLA semanal e tendências

---

## Como rodar o dashboard localmente

O dashboard é HTML/CSS/JS puro, sem dependências. Qualquer um desses funciona:

```bash
# Python (já vem instalado na maioria das máquinas)
python -m http.server 3000 --directory dashboard

# Node.js
npx -y serve ./dashboard
```

Depois acesse: [http://localhost:3000](http://localhost:3000)

Ou simplesmente abra o arquivo `dashboard/index.html` direto no navegador.

---

**Candidato:** [Seu Nome]  
**Vaga:** Revenue Operations  
**Data:** Abril 2026
