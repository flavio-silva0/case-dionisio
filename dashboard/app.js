/* =====================================================
   DIONÍSIO CS HUB — Dashboard Application Logic
   ===================================================== */

// ==================== MOCK DATA ====================

const TEAM_MEMBERS = [
    { id: 'ana', name: 'Ana Paula', initials: 'AP', color: '#8b2252' },
    { id: 'carlos', name: 'Carlos Mendes', initials: 'CM', color: '#7c3aed' },
    { id: 'julia', name: 'Júlia Santos', initials: 'JS', color: '#3b82f6' },
    { id: 'rafael', name: 'Rafael Lima', initials: 'RL', color: '#f59e0b' },
];

const QUEUE_DATA = [
    {
        id: 1, name: 'Restaurante Olímpico', status: 'critical', time: 222,
        preview: 'O cardápio digital não está carregando, já tentamos reiniciar...',
        owner: 'ana', tag: 'platinum', urgency: ['problema', 'erro']
    },
    {
        id: 2, name: 'Hamburgueria Prime', status: 'critical', time: 195,
        preview: 'Precisamos URGENTE de ajuda com o sistema de pedidos...',
        owner: 'carlos', tag: null, urgency: ['urgente']
    },
    {
        id: 3, name: 'Cantina Bella Napoli', status: 'critical', time: 156,
        preview: 'Desde ontem o app tá com erro na hora de fechar conta...',
        owner: 'ana', tag: 'platinum', urgency: ['erro']
    },
    {
        id: 4, name: 'Sushi Nara', status: 'alert', time: 134,
        preview: 'Quando vai sair a atualização do módulo de delivery?',
        owner: 'julia', tag: null, urgency: []
    },
    {
        id: 5, name: 'Bar do Zé', status: 'alert', time: 98,
        preview: 'Não consigo cadastrar o novo garçom no sistema...',
        owner: 'rafael', tag: 'onboarding', urgency: []
    },
    {
        id: 6, name: 'Pizzaria Forno & Lenha', status: 'alert', time: 87,
        preview: 'A integração com iFood parou de funcionar...',
        owner: 'carlos', tag: null, urgency: ['problema']
    },
    {
        id: 7, name: 'Padaria Pão Quente', status: 'pending', time: 45,
        preview: 'Boa tarde, gostaria de saber sobre o relatório mensal...',
        owner: 'julia', tag: null, urgency: []
    },
    {
        id: 8, name: 'Bistrô La Maison', status: 'pending', time: 38,
        preview: 'Vocês teriam um modelo de cardápio digital bonito?',
        owner: 'ana', tag: 'platinum', urgency: []
    },
    {
        id: 9, name: 'Espetaria Gaúcha', status: 'pending', time: 22,
        preview: 'Obrigado pela ajuda ontem! Uma dúvida rápida...',
        owner: 'rafael', tag: null, urgency: []
    },
    {
        id: 10, name: 'Café Aroma', status: 'pending', time: 15,
        preview: 'Oi pessoal, como faço pra mudar o horário de funcionamento?',
        owner: 'julia', tag: 'onboarding', urgency: []
    },
    {
        id: 11, name: 'Churrascaria Brasa Viva', status: 'pending', time: 8,
        preview: 'Quando tem o próximo treinamento da plataforma?',
        owner: 'carlos', tag: null, urgency: []
    },
    {
        id: 12, name: 'Taco Loco Mexican', status: 'pending', time: 3,
        preview: 'Bom dia! Conseguiram resolver aquele chamado?',
        owner: 'ana', tag: null, urgency: []
    },
];

const TIMELINE_DATA = [
    { type: 'incoming', text: '<strong>Taco Loco Mexican</strong> enviou mensagem', time: 'agora' },
    { type: 'outgoing', text: '<strong>Carlos</strong> respondeu <strong>Steakhouse Premium</strong>', time: '2 min' },
    { type: 'alert', text: '<strong>Cantina Bella Napoli</strong> atingiu nível CRÍTICO', time: '5 min' },
    { type: 'incoming', text: '<strong>Churrascaria Brasa Viva</strong> enviou mensagem', time: '8 min' },
    { type: 'outgoing', text: '<strong>Ana Paula</strong> respondeu <strong>Doceria Sweet</strong>', time: '12 min' },
    { type: 'incoming', text: '<strong>Café Aroma</strong> enviou 2 mensagens', time: '15 min' },
    { type: 'alert', text: '<strong>Hamburgueria Prime</strong> escalado para nível 3', time: '18 min' },
    { type: 'outgoing', text: '<strong>Júlia</strong> respondeu <strong>Veggie Garden</strong>', time: '22 min' },
];

const HEALTH_DATA = [
    { name: 'Restaurante Olímpico', score: 28, reason: 'Sem resposta há 3h42 · 3 escalações esta semana', level: 'low' },
    { name: 'Hamburgueria Prime', score: 35, reason: 'Sentimento negativo · Volume de msgs caindo', level: 'low' },
    { name: 'Cantina Bella Napoli', score: 42, reason: 'Erro recorrente · 2 escalações esta semana', level: 'low' },
    { name: 'Villa Lobos Restô', score: 55, reason: 'Silêncio incomum · 5 dias sem mensagem', level: 'medium' },
    { name: 'Osteria Nonna', score: 58, reason: 'Redução de 60% no engajamento', level: 'medium' },
];

const TEAM_PERFORMANCE = [
    { member: TEAM_MEMBERS[0], groups: 58, avgTime: '35min', sla: '88%', vacuos: 1, score: 'excellent' },
    { member: TEAM_MEMBERS[1], groups: 62, avgTime: '42min', sla: '82%', vacuos: 3, score: 'good' },
    { member: TEAM_MEMBERS[2], groups: 55, avgTime: '51min', sla: '76%', vacuos: 4, score: 'warning' },
    { member: TEAM_MEMBERS[3], groups: 55, avgTime: '48min', sla: '79%', vacuos: 4, score: 'good' },
];

const CHURN_RISK = [
    { name: 'Restaurante Olímpico', detail: 'Health Score 28 · Platinum · 3 escalações/semana', revenue: 'R$ 8.500', rank: 1 },
    { name: 'Hamburgueria Prime', detail: 'Health Score 35 · Sentimento declinante', revenue: 'R$ 6.200', rank: 2 },
    { name: 'Cantina Bella Napoli', detail: 'Health Score 42 · Platinum · Erro recorrente', revenue: 'R$ 9.800', rank: 1 },
    { name: 'Villa Lobos Restô', detail: 'Health Score 55 · Silêncio incomum (5 dias)', revenue: 'R$ 4.200', rank: 3 },
    { name: 'Osteria Nonna', detail: 'Health Score 58 · Engajamento -60%', revenue: 'R$ 3.800', rank: 3 },
];

const NOTIFICATIONS = [
    { title: '🚨 VÁCUO CRÍTICO', body: 'Restaurante Olímpico sem resposta há 3h42min. Última msg: "O cardápio digital não está carregando"', time: '5 min', unread: true },
    { title: '🚨 VÁCUO CRÍTICO', body: 'Hamburgueria Prime sem resposta há 3h15min. Contém palavra-chave: URGENTE', time: '18 min', unread: true },
    { title: '⚠️ Escalação Nível 3', body: 'Cantina Bella Napoli atingiu nível crítico. Analista: Ana Paula', time: '22 min', unread: true },
    { title: '✅ Resolvido', body: 'Steakhouse Premium — respondido por Carlos (tempo: 45min)', time: '35 min', unread: false },
    { title: '📊 Resumo 14h', body: 'SLA atual: 78% | No vácuo: 12 | Tempo médio: 47min', time: '1h', unread: false },
    { title: '✅ Resolvido', body: 'Veggie Garden — respondido por Júlia (tempo: 28min)', time: '1h15', unread: false },
];

// ==================== MY QUEUE SIDEBAR DATA ====================

const MY_QUEUE_DATA = [
    { name: 'Rest. Olímpico', status: 'critical', time: '3h42' },
    { name: 'Cantina Bella', status: 'critical', time: '2h36' },
    { name: 'Bistrô La Maison', status: 'pending', time: '38m' },
    { name: 'Taco Loco', status: 'pending', time: '3m' },
    { name: 'Açaí Tropical', status: 'ok', time: '—' },
    { name: 'Doceria Sweet', status: 'ok', time: '—' },
    { name: 'Pasta & Basta', status: 'ok', time: '—' },
];

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderQueue();
    renderTimeline();
    renderHealthScores();
    renderMyQueue();
    renderTeamPerformance();
    renderHeatmap();
    renderTrendChart();
    renderExecChart();
    renderChurnList();
    renderNotifications();
    startClock();
    startLiveUpdates();
});

// ==================== NAVIGATION ====================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = {
        'operational': { title: 'Painel Operacional', subtitle: 'Monitoramento em tempo real' },
        'management': { title: 'Painel Gerencial', subtitle: 'Performance e tendências' },
        'executive': { title: 'Painel Executivo', subtitle: 'Visão estratégica semanal' },
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = item.dataset.view;

            // Update nav active state
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Switch view
            document.querySelectorAll('.view-content').forEach(v => v.classList.remove('active'));
            document.getElementById(`view-${viewId}`).classList.add('active');

            // Update header
            document.getElementById('view-title').textContent = views[viewId].title;
            document.getElementById('view-subtitle').textContent = views[viewId].subtitle;
        });
    });

    // Notification panel toggle
    document.getElementById('notification-btn').addEventListener('click', () => {
        document.getElementById('notification-panel').classList.toggle('hidden');
    });
    document.getElementById('notif-close').addEventListener('click', () => {
        document.getElementById('notification-panel').classList.add('hidden');
    });
}

// ==================== RENDER QUEUE ====================

function renderQueue() {
    const container = document.getElementById('queue-list');
    container.innerHTML = QUEUE_DATA.map(item => {
        const member = TEAM_MEMBERS.find(m => m.id === item.owner);
        const timeStr = formatTime(item.time);
        const tagHTML = item.tag ? `<span class="queue-tag ${item.tag}">${item.tag === 'platinum' ? '⭐ Platinum' : '🆕 Onboarding'}</span>` : '';

        return `
            <div class="queue-item status-${item.status}" data-id="${item.id}">
                <div class="queue-status-dot ${item.status}"></div>
                <div class="queue-info">
                    <div class="queue-name">${item.name} ${tagHTML}</div>
                    <div class="queue-preview">"${item.preview}"</div>
                </div>
                <div class="queue-time">
                    <div class="queue-time-value ${item.status}">${timeStr}</div>
                    <div class="queue-time-label">sem resposta</div>
                </div>
                <div class="queue-owner">
                    <div class="queue-owner-avatar" style="background: ${member.color}">${member.initials}</div>
                </div>
            </div>
        `;
    }).join('');

    // Setup filters
    document.getElementById('filter-status').addEventListener('change', filterQueue);
    document.getElementById('filter-sort').addEventListener('change', filterQueue);
}

function filterQueue() {
    const statusFilter = document.getElementById('filter-status').value;
    const sortFilter = document.getElementById('filter-sort').value;
    const items = document.querySelectorAll('.queue-item');

    items.forEach(item => {
        const id = parseInt(item.dataset.id);
        const data = QUEUE_DATA.find(d => d.id === id);

        if (statusFilter === 'all' || data.status === statusFilter) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// ==================== RENDER TIMELINE ====================

function renderTimeline() {
    const container = document.getElementById('timeline');
    container.innerHTML = TIMELINE_DATA.map(item => `
        <div class="timeline-item">
            <div class="timeline-dot ${item.type}"></div>
            <div class="timeline-content">
                <div class="timeline-text">${item.text}</div>
                <div class="timeline-time">${item.time}</div>
            </div>
        </div>
    `).join('');
}

// ==================== RENDER HEALTH SCORES ====================

function renderHealthScores() {
    const container = document.getElementById('health-list');
    container.innerHTML = HEALTH_DATA.map(item => `
        <div class="health-item">
            <div class="health-score-ring ${item.level}">${item.score}</div>
            <div class="health-info">
                <div class="health-name">${item.name}</div>
                <div class="health-reason">${item.reason}</div>
            </div>
            <button class="health-action">Contatar</button>
        </div>
    `).join('');
}

// ==================== RENDER MY QUEUE (SIDEBAR) ====================

function renderMyQueue() {
    const container = document.getElementById('my-queue');
    container.innerHTML = MY_QUEUE_DATA.map(item => `
        <div class="queue-mini-item">
            <div class="queue-mini-dot ${item.status}"></div>
            <span class="queue-mini-name">${item.name}</span>
            <span class="queue-mini-time">${item.time}</span>
        </div>
    `).join('');
}

// ==================== RENDER TEAM PERFORMANCE ====================

function renderTeamPerformance() {
    const tbody = document.getElementById('team-table-body');
    tbody.innerHTML = TEAM_PERFORMANCE.map(item => `
        <tr>
            <td>
                <div class="team-member">
                    <div class="team-avatar" style="background: ${item.member.color}">${item.member.initials}</div>
                    <span>${item.member.name}</span>
                </div>
            </td>
            <td>${item.groups}</td>
            <td>${item.avgTime}</td>
            <td>${item.sla}</td>
            <td>${item.vacuos}</td>
            <td><span class="score-badge ${item.score}">${item.score === 'excellent' ? '⭐ A+' : item.score === 'good' ? '👍 B+' : '⚠️ C'}</span></td>
        </tr>
    `).join('');
}

// ==================== RENDER HEATMAP ====================

function renderHeatmap() {
    const container = document.getElementById('heatmap');
    const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const hours = ['8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h'];

    // Generate heatmap data (realistic pattern: peaks at lunch and dinner)
    const heatmapData = hours.map((hour, hi) => {
        return days.map((day, di) => {
            let base = 1;
            // Lunch peak (11h-13h)
            if (hi >= 3 && hi <= 5) base = 3;
            // Afternoon moderate
            if (hi >= 6 && hi <= 8) base = 2;
            // Weekend lower
            if (di >= 5) base = Math.max(0, base - 1);
            // Add randomness
            return Math.min(5, Math.max(0, base + Math.floor(Math.random() * 2)));
        });
    });

    let html = '<div class="heatmap-grid">';

    // Header row
    html += '<div></div>';
    days.forEach(d => { html += `<div class="heatmap-day-label">${d}</div>`; });

    // Data rows
    hours.forEach((hour, hi) => {
        html += `<div class="heatmap-label">${hour}</div>`;
        days.forEach((day, di) => {
            const level = heatmapData[hi][di];
            html += `<div class="heatmap-cell" data-level="${level}" title="${hour} ${day}: nível ${level}"></div>`;
        });
    });

    html += '</div>';
    container.innerHTML = html;
}

// ==================== RENDER TREND CHART ====================

function renderTrendChart() {
    const container = document.getElementById('trend-chart');
    const width = 400;
    const height = 160;
    const padding = { top: 10, right: 20, bottom: 30, left: 40 };

    // Generate 30 days of data (trending down = improvement)
    const data = [];
    let val = 65;
    for (let i = 0; i < 30; i++) {
        val = Math.max(25, Math.min(80, val + (Math.random() - 0.55) * 8));
        data.push(Math.round(val));
    }

    const xScale = (i) => padding.left + (i / (data.length - 1)) * (width - padding.left - padding.right);
    const yScale = (v) => padding.top + (1 - (v - 20) / 70) * (height - padding.top - padding.bottom);

    // Build path
    let pathD = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i).toFixed(1)} ${yScale(v).toFixed(1)}`).join(' ');

    // Build area
    let areaD = pathD + ` L ${xScale(data.length - 1).toFixed(1)} ${height - padding.bottom} L ${xScale(0).toFixed(1)} ${height - padding.bottom} Z`;

    // Y-axis labels
    const yLabels = [20, 40, 60, 80].map(v => `
        <text x="${padding.left - 8}" y="${yScale(v) + 4}" text-anchor="end" fill="#6b7280" font-size="10">${v}min</text>
        <line x1="${padding.left}" y1="${yScale(v)}" x2="${width - padding.right}" y2="${yScale(v)}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3,3"/>
    `).join('');

    // X-axis labels
    const xLabels = [0, 7, 14, 21, 29].map(i => `
        <text x="${xScale(i)}" y="${height - 8}" text-anchor="middle" fill="#6b7280" font-size="10">${30 - i}d</text>
    `).join('');

    // SLA target line
    const targetY = yScale(45);
    const targetLine = `
        <line x1="${padding.left}" y1="${targetY}" x2="${width - padding.right}" y2="${targetY}" stroke="#22c55e" stroke-dasharray="6,4" opacity="0.5"/>
        <text x="${width - padding.right + 4}" y="${targetY + 4}" fill="#22c55e" font-size="9" opacity="0.7">Meta 45min</text>
    `;

    container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
            <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#8b2252"/>
                    <stop offset="100%" stop-color="#7c3aed"/>
                </linearGradient>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(139,34,82,0.3)"/>
                    <stop offset="100%" stop-color="rgba(139,34,82,0)"/>
                </linearGradient>
            </defs>
            ${yLabels}
            ${xLabels}
            ${targetLine}
            <path d="${areaD}" fill="url(#areaGradient)"/>
            <path d="${pathD}" fill="none" stroke="url(#lineGradient)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="${xScale(data.length - 1).toFixed(1)}" cy="${yScale(data[data.length - 1]).toFixed(1)}" r="4" fill="#a78bfa" stroke="#1a1a25" stroke-width="2"/>
        </svg>
    `;
}

// ==================== RENDER EXECUTIVE CHART ====================

function renderExecChart() {
    const container = document.getElementById('exec-chart');
    const width = 500;
    const height = 180;
    const padding = { top: 20, right: 30, bottom: 35, left: 45 };

    // Weekly data - 8 weeks
    const weeks = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'];
    const slaData = [68, 72, 70, 75, 78, 80, 78, 82];
    const target = 90;

    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;
    const barW = chartW / weeks.length * 0.6;
    const gap = chartW / weeks.length;

    // Build bars
    const bars = weeks.map((w, i) => {
        const x = padding.left + i * gap + (gap - barW) / 2;
        const barH = (slaData[i] / 100) * chartH;
        const y = padding.top + chartH - barH;
        const fill = slaData[i] >= 85 ? '#22c55e' : slaData[i] >= 75 ? '#f59e0b' : '#ef4444';

        return `
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="${fill}" opacity="0.8">
                <animate attributeName="height" from="0" to="${barH}" dur="0.6s" fill="freeze"/>
                <animate attributeName="y" from="${padding.top + chartH}" to="${y}" dur="0.6s" fill="freeze"/>
            </rect>
            <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" fill="#f1f1f4" font-size="10" font-weight="600">${slaData[i]}%</text>
            <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" fill="#6b7280" font-size="10">${w}</text>
        `;
    }).join('');

    // Target line
    const targetY = padding.top + chartH - (target / 100) * chartH;
    const targetLine = `
        <line x1="${padding.left}" y1="${targetY}" x2="${width - padding.right}" y2="${targetY}" stroke="#22c55e" stroke-dasharray="6,4" opacity="0.6"/>
        <text x="${width - padding.right + 4}" y="${targetY + 4}" fill="#22c55e" font-size="9">Meta 90%</text>
    `;

    // Y-axis
    const yAxis = [0, 25, 50, 75, 100].map(v => {
        const y = padding.top + chartH - (v / 100) * chartH;
        return `
            <text x="${padding.left - 8}" y="${y + 4}" text-anchor="end" fill="#6b7280" font-size="9">${v}%</text>
            <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255,255,255,0.04)"/>
        `;
    }).join('');

    container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
            ${yAxis}
            ${targetLine}
            ${bars}
        </svg>
    `;
}

// ==================== RENDER CHURN LIST ====================

function renderChurnList() {
    const container = document.getElementById('churn-list');
    container.innerHTML = CHURN_RISK.map(item => `
        <div class="churn-item">
            <div class="churn-rank r${item.rank}">${item.rank === 1 ? '🔴' : item.rank === 2 ? '🟠' : '🟡'}</div>
            <div class="churn-info">
                <div class="churn-name">${item.name}</div>
                <div class="churn-detail">${item.detail}</div>
            </div>
            <div class="churn-revenue">
                <div class="churn-revenue-value">${item.revenue}</div>
                <div class="churn-revenue-label">/mês em risco</div>
            </div>
        </div>
    `).join('');
}

// ==================== RENDER NOTIFICATIONS ====================

function renderNotifications() {
    const container = document.getElementById('notif-list');
    container.innerHTML = NOTIFICATIONS.map(item => `
        <div class="notif-item ${item.unread ? 'unread' : ''}">
            <div class="notif-item-header">
                <span class="notif-item-title">${item.title}</span>
                <span class="notif-item-time">${item.time}</span>
            </div>
            <div class="notif-item-body">${item.body}</div>
        </div>
    `).join('');
}

// ==================== UTILITIES ====================

function formatTime(minutes) {
    if (minutes >= 60) {
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h${m.toString().padStart(2, '0')}`;
    }
    return `${minutes}min`;
}

function startClock() {
    const el = document.getElementById('header-time');
    const update = () => {
        const now = new Date();
        el.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    };
    update();
    setInterval(update, 1000);
}

// ==================== LIVE UPDATES (SIMULATION) ====================

function startLiveUpdates() {
    // Simulate KPI counter animation on load
    animateValue('kpi-vacuo-value', 0, 12, 1200);
    animateValue('kpi-tempo-value', 0, 47, 1000, 'min');
    animateValue('kpi-sla-value', 0, 78, 1100, '%');
    animateValue('kpi-msgs-value', 0, 342, 1400);

    // Simulate a new message arriving every 15-30 seconds
    setInterval(() => {
        simulateNewMessage();
    }, 20000);

    // Simulate timer incrementing on queue items
    setInterval(() => {
        incrementTimers();
    }, 60000);
}

function animateValue(elementId, start, end, duration, suffix = '') {
    const el = document.getElementById(elementId);
    if (!el) return;

    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);

        el.innerHTML = current + (suffix ? `<span class="kpi-unit">${suffix}</span>` : '');

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function simulateNewMessage() {
    const restaurants = [
        'Aquário Sushi Bar', 'Trattoria Roma', 'Burger Lab',
        'Chá da Tarde Café', 'Parrilla Argentina', 'Wok Express'
    ];
    const messages = [
        'enviou uma mensagem',
        'enviou 2 mensagens',
        'compartilhou uma imagem',
        'enviou áudio'
    ];

    const restaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
    const message = messages[Math.floor(Math.random() * messages.length)];

    // Add to timeline
    const timeline = document.getElementById('timeline');
    const newItem = document.createElement('div');
    newItem.className = 'timeline-item';
    newItem.innerHTML = `
        <div class="timeline-dot incoming"></div>
        <div class="timeline-content">
            <div class="timeline-text"><strong>${restaurant}</strong> ${message}</div>
            <div class="timeline-time">agora</div>
        </div>
    `;

    timeline.insertBefore(newItem, timeline.firstChild);

    // Remove last item if too many
    if (timeline.children.length > 10) {
        timeline.removeChild(timeline.lastChild);
    }

    // Update message count
    const msgsEl = document.getElementById('kpi-msgs-value');
    if (msgsEl) {
        const current = parseInt(msgsEl.textContent) || 342;
        msgsEl.textContent = current + 1;
    }
}

function incrementTimers() {
    QUEUE_DATA.forEach(item => {
        if (item.status !== 'ok') {
            item.time += 1;
        }
    });
}
