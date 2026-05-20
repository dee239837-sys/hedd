// 主模块 - 渲染所有页面内容和交互逻辑

document.addEventListener('DOMContentLoaded', () => {
    // 初始化所有板块
    renderTechSummary();
    renderAiMap();
    renderMultiAgent();
    renderFrontier();
    renderScenarios();
    renderDailyRankings();
    
    // 设置导航栏高亮
    setupNavigation();
    
    // 设置滚动动画
    setupScrollAnimation();
    
    // 设置移动端菜单
    setupMobileMenu();
    
    // 设置日期显示
    updateRankingDate();
});

// 渲染 AI 技术汇总
function renderTechSummary() {
    const container = document.getElementById('techCards');
    if (!container) return;
    
    container.innerHTML = techSummaryData.map(item => `
        <div class="card fade-in">
            <div class="card-header">
                <span class="card-tag">${item.tag}</span>
                <span class="card-date">${formatDate(item.date)}</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.desc}</p>
            <div class="card-footer">
                <div class="card-stats">
                    <span>${formatNumber(item.views)} 浏览</span>
                    <span>${item.discussions} 讨论</span>
                </div>
                <a href="#" class="card-link">阅读全文 →</a>
            </div>
        </div>
    `).join('');
}

// 渲染 AI 图谱
function renderAiMap() {
    const container = document.getElementById('aiMapVisual');
    if (!container) return;
    
    let html = '';
    
    // Level 1 - 基础层
    html += '<div class="map-section"><h4 class="map-section-title">基础层</h4>';
    html += aiMapData.level1.map(item => 
        `<span class="map-node level-1">${item}</span>`
    ).join('');
    html += '</div>';
    
    // Level 2 - 模型层
    html += '<div class="map-section"><h4 class="map-section-title">模型层</h4>';
    html += aiMapData.level2.map(item => 
        `<span class="map-node level-2">${item}</span>`
    ).join('');
    html += '</div>';
    
    // Level 3 - 应用层
    html += '<div class="map-section"><h4 class="map-section-title">应用层</h4>';
    html += aiMapData.level3.map(item => 
        `<span class="map-node level-3">${item}</span>`
    ).join('');
    html += '</div>';
    
    // Level 4 - 场景层
    html += '<div class="map-section"><h4 class="map-section-title">场景层</h4>';
    html += aiMapData.level4.map(item => 
        `<span class="map-node level-4">${item}</span>`
    ).join('');
    html += '</div>';
    
    container.innerHTML = html;
}

// 渲染多智能体编排
function renderMultiAgent() {
    const container = document.getElementById('agentGrid');
    if (!container) return;
    
    container.innerHTML = multiAgentData.map(item => `
        <div class="agent-card fade-in">
            <div class="agent-icon">${item.icon}</div>
            <h3 class="agent-name">${item.name}</h3>
            <p class="agent-role">${item.role}</p>
            <span class="agent-status">${item.status}</span>
        </div>
    `).join('');
}

// 渲染前沿发展时间线
function renderFrontier() {
    const container = document.getElementById('frontierTimeline');
    if (!container) return;
    
    container.innerHTML = frontierData.map(item => `
        <div class="timeline-item fade-in">
            <div class="timeline-content">
                <div class="timeline-date">${formatDate(item.date)}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-desc">${item.desc}</p>
            </div>
            <div class="timeline-dot"></div>
        </div>
    `).join('');
}

// 渲染落地业务场景
function renderScenarios() {
    const container = document.getElementById('scenarioGrid');
    if (!container) return;
    
    container.innerHTML = scenarioData.map(item => `
        <div class="scenario-card fade-in">
            <div class="scenario-image">${item.icon}</div>
            <div class="scenario-body">
                <span class="scenario-tag">${item.tag}</span>
                <h3 class="scenario-title">${item.title}</h3>
                <p class="scenario-desc">${item.desc}</p>
                <div class="scenario-metrics">
                    <div class="metric">
                        <div class="metric-value">${item.efficiency}</div>
                        <div class="metric-label">效率提升</div>
                    </div>
                    <div class="metric">
                        <div class="metric-value">${item.coverage}</div>
                        <div class="metric-label">覆盖规模</div>
                    </div>
                    <div class="metric">
                        <div class="metric-value">${item.roi}</div>
                        <div class="metric-label">投资回报</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染每日排名
function renderDailyRankings() {
    const container = document.getElementById('rankingList');
    if (!container) return;
    
    const rankings = generateDailyRankings();
    
    container.innerHTML = rankings.map(item => {
        const topClass = item.rank <= 3 ? `top-${item.rank}` : '';
        return `
            <div class="ranking-item ${topClass} fade-in">
                <div class="ranking-rank">${item.rank}</div>
                <div class="ranking-content">
                    <h3 class="ranking-title">${item.title}</h3>
                    <p class="ranking-desc">${item.desc}</p>
                </div>
                <div class="ranking-metrics">
                    <div class="ranking-metric">
                        <div class="ranking-metric-value">${formatNumber(item.heat)}</div>
                        <div class="ranking-metric-label">热度</div>
                    </div>
                    <div class="ranking-metric">
                        <div class="ranking-metric-value">${formatNumber(item.discussions)}</div>
                        <div class="ranking-metric-label">讨论</div>
                    </div>
                    <div class="ranking-metric">
                        <div class="ranking-metric-value">${formatNumber(item.influence)}</div>
                        <div class="ranking-metric-label">影响力</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // 重新触发动画
    setupScrollAnimation();
}

// 更新排名日期
function updateRankingDate() {
    const dateEl = document.getElementById('rankingDate');
    if (dateEl) {
        const today = new Date();
        dateEl.textContent = `更新日期：${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    }
}

// 设置导航栏高亮
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// 设置滚动动画
function setupScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// 设置移动端菜单
function setupMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.querySelector('.nav-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
        
        // 点击菜单项后关闭菜单
        menu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
            });
        });
    }
}

// 刷新排名按钮
document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refreshRankings');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            renderDailyRankings();
            updateRankingDate();
        });
    }
});

// 工具函数：格式化日期
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
}

// 工具函数：格式化数字
function formatNumber(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + 'w';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}
