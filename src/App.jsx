import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Globe2,
  Zap,
  ShieldCheck,
  FileText,
  Sparkles,
  CheckCircle2,
  X,
  Play,
  Building2,
  Leaf,
  Droplets,
  Recycle,
  Wind,
  Award,
  Activity,
  MapPin,
  Clock,
  Scale,
  Users,
  Terminal,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import ManifoldCanvas from './components/ManifoldCanvas.jsx';
import TelemetryTerminal from './components/TelemetryTerminal.jsx';
import TransitConsole from './components/TransitConsole.jsx';
import {
  NAV_MODULES,
  HERO_METRICS,
  OVERVIEW_PILLARS,
  PRODUCTS,
  ANTILABOR_KPIS,
  ANTILABOR_FEATURES,
  ANTILABOR_COMPARISONS,
  ANTILABOR_DEMOS,
  ANTILABOR_TIERS,
  SANDBOX_ROUTES,
  ENERGY_MIX,
  INFRA_NODES,
  ESG_YEARS,
  ESG_PILLARS,
  ESG_CERTIFICATIONS,
  RESEARCH_PAPERS,
  NEWS_ITEMS,
  CAREERS,
  ABOUT_FACTS,
  COMPANY_MILESTONES,
  GLOBAL_OFFICES,
  ADVISORY_BOARD,
  COMPLIANCE_PRINCIPLES,
} from './data/siteData.js';

const VALID_MODULE_IDS = new Set(NAV_MODULES.map((m) => m.id));

function getInitialModule() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (VALID_MODULE_IDS.has(raw)) return raw;
  return 'overview';
}

function BrandMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0F172A" />
      <path
        d="M17.5 32C17.5 25.4 22.4 20.5 28.4 20.5C35.8 20.5 38.2 43.5 45.6 43.5C51.6 43.5 56.5 38.6 56.5 32C56.5 25.4 51.6 20.5 45.6 20.5C38.2 20.5 35.8 43.5 28.4 43.5C22.4 43.5 17.5 38.6 17.5 32Z"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="37" cy="32" r="2.8" fill="#10B981" />
    </svg>
  );
}

export default function App() {
  const [mode, setMode] = useState('surface');
  const [phaseShifting, setPhaseShifting] = useState(false);
  const [activeModule, setActiveModule] = useState(getInitialModule);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Clean energy live readout
  const [cleanPowerGw, setCleanPowerGw] = useState(2.84);
  const [storedEnergyGwh, setStoredEnergyGwh] = useState(42.6);

  // Models benchmark state
  const [selectedRouteId, setSelectedRouteId] = useState(SANDBOX_ROUTES[0].id);
  const [sandboxRunning, setSandboxRunning] = useState(false);
  const [sandboxOutput, setSandboxOutput] = useState(null);

  // Anti-Labor Harness demo state
  const [selectedDemoId, setSelectedDemoId] = useState(ANTILABOR_DEMOS[0].id);
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoVisibleSteps, setDemoVisibleSteps] = useState(0);
  const [cliCopied, setCliCopied] = useState(false);
  const demoTimersRef = useRef([]);

  // Energy node selector
  const [selectedNodeId, setSelectedNodeId] = useState(INFRA_NODES[0].id);

  // Sustainability year selector & ESG brief modal
  const [esgYear, setEsgYear] = useState('2026');
  const [esgReportOpen, setEsgReportOpen] = useState(false);

  // Research / News / Careers filters & modals
  const [researchCat, setResearchCat] = useState('全部');
  const [activePaper, setActivePaper] = useState(null);
  const [newsTag, setNewsTag] = useState('全部');
  const [activeNews, setActiveNews] = useState(null);
  const [officeRegion, setOfficeRegion] = useState('全部');
  const [jobDept, setJobDept] = useState('全部');
  const [activeJob, setActiveJob] = useState(null);
  const [appliedJobIds, setAppliedJobIds] = useState({});

  // Silent click counter for concealed console trigger
  const versionClicksRef = useRef(0);
  const versionTimerRef = useRef(null);

  const navigateModule = (moduleId) => {
    const target = VALID_MODULE_IDS.has(moduleId) ? moduleId : 'overview';
    setActiveModule(target);
    const nextHash = target === 'overview' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setActiveModule(getInitialModule());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const triggerTransitMode = () => {
    setTerminalOpen(false);
    setPhaseShifting(true);
    setTimeout(() => {
      setMode('transit');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 380);
    setTimeout(() => {
      setPhaseShifting(false);
    }, 820);
  };

  const exitTransitMode = () => {
    setPhaseShifting(true);
    setTimeout(() => {
      setMode('surface');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 300);
    setTimeout(() => {
      setPhaseShifting(false);
    }, 680);
  };

  // Gentle live telemetry update for clean energy output
  useEffect(() => {
    const t = setInterval(() => {
      setCleanPowerGw(Number((2.81 + Math.random() * 0.08).toFixed(2)));
      setStoredEnergyGwh(Number((42.4 + Math.random() * 0.5).toFixed(1)));
    }, 2600);
    return () => clearInterval(t);
  }, []);

  // Concealed keyboard shortcut: Shift + I + E
  useEffect(() => {
    const pressed = new Set();
    const onKeyDown = (e) => {
      pressed.add(e.key.toLowerCase());
      if (e.shiftKey && pressed.has('i') && pressed.has('e')) {
        if (mode === 'surface') triggerTransitMode();
        else exitTransitMode();
        pressed.clear();
      }
    };
    const onKeyUp = (e) => {
      pressed.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [mode]);

  const handleVersionClick = () => {
    versionClicksRef.current += 1;
    if (versionTimerRef.current) clearTimeout(versionTimerRef.current);
    if (versionClicksRef.current >= 5) {
      versionClicksRef.current = 0;
      triggerTransitMode();
      return;
    }
    versionTimerRef.current = setTimeout(() => {
      versionClicksRef.current = 0;
    }, 4000);
  };

  const selectedRoute =
    SANDBOX_ROUTES.find((r) => r.id === selectedRouteId) || SANDBOX_ROUTES[0];
  const selectedDemo =
    ANTILABOR_DEMOS.find((d) => d.id === selectedDemoId) || ANTILABOR_DEMOS[0];
  const selectedNode =
    INFRA_NODES.find((n) => n.id === selectedNodeId) || INFRA_NODES[0];
  const currentEsg = ESG_YEARS[esgYear] || ESG_YEARS['2026'];

  const clearDemoTimers = () => {
    demoTimersRef.current.forEach((id) => clearTimeout(id));
    demoTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearDemoTimers();
  }, []);

  const runAntiLaborDemo = (demoObj = selectedDemo) => {
    clearDemoTimers();
    setDemoRunning(true);
    setDemoVisibleSteps(0);
    demoObj.steps.forEach((_, idx) => {
      const tid = setTimeout(() => {
        setDemoVisibleSteps(idx + 1);
        if (idx === demoObj.steps.length - 1) {
          setDemoRunning(false);
        }
      }, 360 * (idx + 1));
      demoTimersRef.current.push(tid);
    });
  };

  const handleCopyCli = () => {
    const cmd = 'curl -fsSL https://infieffects.github.io/antilabor/install.sh | sh --full-autonomy';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCliCopied(true);
    setTimeout(() => setCliCopied(false), 2200);
  };

  const runSandbox = () => {
    setSandboxRunning(true);
    setTimeout(() => {
      setSandboxRunning(false);
      setSandboxOutput({
        timestamp: new Date().toISOString(),
        route: selectedRoute,
        requestId: `ie_api_${Math.random().toString(36).slice(2, 10)}`,
      });
    }, 320);
  };

  const researchCats = ['全部', ...Array.from(new Set(RESEARCH_PAPERS.map((p) => p.category)))];
  const filteredPapers =
    researchCat === '全部'
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((p) => p.category === researchCat);

  const newsTags = ['全部', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.tag)))];
  const filteredNews =
    newsTag === '全部' ? NEWS_ITEMS : NEWS_ITEMS.filter((n) => n.tag === newsTag);

  const officeRegions = ['全部', ...Array.from(new Set(GLOBAL_OFFICES.map((o) => o.region)))];
  const filteredOffices =
    officeRegion === '全部'
      ? GLOBAL_OFFICES
      : GLOBAL_OFFICES.filter((o) => o.region === officeRegion);

  const departments = ['全部', ...Array.from(new Set(CAREERS.map((j) => j.department)))];
  const filteredJobs =
    jobDept === '全部' ? CAREERS : CAREERS.filter((j) => j.department === jobDept);

  if (mode === 'transit') {
    return (
      <>
        {phaseShifting && <div className="phase-tear-overlay" />}
        <TransitConsole onExit={exitTransitMode} />
      </>
    );
  }

  return (
    <div className="surface-app">
      {phaseShifting && <div className="phase-tear-overlay" />}

      {/* Top Navigation */}
      <header className="site-header">
        <div className="container nav-inner">
          <button
            className="brand-link brand-btn"
            onClick={() => navigateModule('overview')}
            aria-label="返回首页"
          >
            <BrandMark />
            <div className="brand-text">
              <span className="brand-cn">无限效应</span>
              <span className="brand-en">INFINITE EFFECT</span>
            </div>
          </button>

          <nav className="nav-links" aria-label="主导航">
            {NAV_MODULES.map((item) => (
              <button
                key={item.id}
                className={`nav-tab ${activeModule === item.id ? 'active' : ''}`}
                onClick={() => navigateModule(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="status-pill"
              onClick={() => setTerminalOpen(true)}
              title="查看全球服务状态"
            >
              <span className="status-dot" />
              <span>All Systems Operational</span>
            </button>
            <button
              className="btn-primary-sm"
              onClick={() => navigateModule('models')}
            >
              科研免费申请
            </button>
          </div>
        </div>

        {/* Mobile Module Bar */}
        <div className="mobile-module-bar" aria-label="移动端模块导航">
          <div className="container mobile-module-inner">
            {NAV_MODULES.map((item) => (
              <button
                key={item.id}
                className={`mobile-tab ${activeModule === item.id ? 'active' : ''}`}
                onClick={() => navigateModule(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* ================= MODULE 1: OVERVIEW ================= */}
        {activeModule === 'overview' && (
          <>
            <section className="hero-section">
              <div className="hero-canvas-wrap">
                <ManifoldCanvas mode="surface" />
              </div>
              <div className="container hero-content">
                <div className="hero-eyebrow">
                  <Sparkles size={14} />
                  <span>IE-Atlas 4 普惠科研计划现已开放 · 100% 清洁能源驱动</span>
                </div>
                <h1 className="hero-title">
                  以可扩展智能与清洁能源，
                  <br />
                  构建可持续的未来基础设施。
                </h1>
                <p className="hero-subtitle">
                  无限效应致力于通用人工智能算法创新、全闭环液冷算力架构与可再生能源微网建设。通过软硬件协同提效与透明的环境治理，我们为全球科研、产业数字化与气候保护提供可靠、低碳的智能底座。
                </p>

                <div className="hero-cta-row">
                  <button
                    className="btn-primary"
                    onClick={() => navigateModule('models')}
                  >
                    探索模型与技术
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => navigateModule('sustainability')}
                  >
                    查看 2026 环保与 ESG 进展
                  </button>
                </div>

                <div className="metrics-strip">
                  {HERO_METRICS.map((m) => (
                    <div key={m.id} className="metric-card">
                      <span className="metric-label">{m.label}</span>
                      <div className="metric-value">{m.value}</div>
                      <p className="metric-sub">{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Operating Principle Band */}
            <section className="section-block principle-section">
              <div className="container">
                <div className="principle-band">
                  <div className="principle-band-head">
                    <span className="section-kicker">OPERATING PRINCIPLE · 做事法则</span>
                    <h2>无限效应以「不作错」为我们的做事法则。</h2>
                  </div>
                  <p className="principle-band-body">
                    对基础科学、能源调度与公共基础设施而言，善意无法替代精度。我们所能给予世界最大的诚意，就是把每一件事做对。
                  </p>
                </div>
              </div>
            </section>

            {/* Core Business Modules Overview */}
            <section className="section-block">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">CORE DIVISIONS</span>
                    <h2>四大核心业务模块，协同推进绿色智能时代。</h2>
                  </div>
                  <p className="section-desc">
                    我们将前沿人工智能研发与清洁能源、低碳环保基础设施深度整合，从底层电力获取、冷却散热到上层模型推理实现全链路能效优化。
                  </p>
                </div>

                <div className="pillars-grid">
                  {OVERVIEW_PILLARS.map((p) => (
                    <article
                      key={p.moduleId}
                      className="pillar-card"
                      onClick={() => navigateModule(p.moduleId)}
                    >
                      <span className="mono-kicker">{p.kicker}</span>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                      <div className="pillar-footer">
                        <span className="pillar-metric">{p.metric}</span>
                        <span className="read-more">
                          进入模块 <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Sustainability Spotlight Banner */}
            <section className="section-block section-eco">
              <div className="container eco-banner">
                <div>
                  <span className="section-kicker eco-kicker">
                    <Leaf size={13} /> ENVIRONMENTAL COMMITMENT
                  </span>
                  <h2>算力的增长，不应以地球生态为代价。</h2>
                  <p className="eco-desc">
                    2026 年，无限效应全球核心园区全面达成运营期零碳排放与 WUE 0.00 L/kWh 零淡水蒸发冷却，并将北欧数据中心 86% 的低品位余热回输市政供暖管网。我们正在稳步迈向 2030 全面负碳目标。
                  </p>
                </div>
                <div className="eco-banner-actions">
                  <button
                    className="btn-eco"
                    onClick={() => navigateModule('sustainability')}
                  >
                    进入环保与可持续专题
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => navigateModule('energy')}
                  >
                    查看清洁能源微网
                  </button>
                </div>
              </div>
            </section>

            {/* Latest News Preview */}
            <section className="section-block">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">LATEST FROM NEWSROOM</span>
                    <h2>最新企业动态与公告</h2>
                  </div>
                  <div className="section-head-action">
                    <button
                      className="btn-secondary"
                      onClick={() => navigateModule('newsroom')}
                    >
                      查看全部新闻 <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="news-list">
                  {NEWS_ITEMS.slice(0, 3).map((item) => (
                    <article
                      key={item.id}
                      className="news-row"
                      onClick={() => setActiveNews(item)}
                    >
                      <div className="news-date-col">
                        <span className="news-date">{item.date}</span>
                        <span
                          className={`news-tag ${item.tag === '回应与澄清' ? 'is-clarify' : ''}`}
                        >
                          {item.tag}
                        </span>
                        {item.docId && <span className="news-doc-id">{item.docId}</span>}
                      </div>
                      <div className="news-main-col">
                        <h3>{item.title}</h3>
                        <p>{item.excerpt}</p>
                      </div>
                      <div className="news-arrow">
                        <ArrowUpRight size={18} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= MODULE 2: MODELS & TECH ================= */}
        {activeModule === 'models' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">MODELS &amp; COMPUTE</span>
                <h1>更高效的通用智能，更低碳的算力架构。</h1>
                <p className="module-lead">
                  通过稀疏混合专家推理引擎、确定性光互联骨干网与全闭环浸没液冷机柜的垂直协同，我们在确保卓越模型能力的同时大幅降低算力成本与碳足迹。
                </p>
              </div>

              <div className="products-grid">
                {PRODUCTS.map((p) => (
                  <article
                    key={p.name}
                    className={`product-card ${p.featured ? 'product-card-featured' : ''}`}
                  >
                    <div className="product-top">
                      <span className="mono-kicker">{p.tag}</span>
                      <span className="pill-badge">{p.badge}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <div className="product-price">{p.price}</div>
                    <p className="product-summary">{p.summary}</p>
                    <ul className="spec-list">
                      {p.specs.map((s) => (
                        <li key={s}>
                          <CheckCircle2 size={14} />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                    {p.detailModule && (
                      <div className="product-cta-row">
                        <button
                          className="btn-primary-sm"
                          onClick={() => navigateModule(p.detailModule)}
                        >
                          进入「反人力」完整介绍页 <ArrowUpRight size={14} />
                        </button>
                      </div>
                    )}
                    <p className="product-footnote">{p.footnote}</p>
                  </article>
                ))}
              </div>

              {/* Clean Regional Latency & Carbon Benchmark */}
              <div className="sandbox-panel">
                <div className="sandbox-header">
                  <div>
                    <span className="mono-kicker">INTERACTIVE BENCHMARK // IE-MESH &amp; GREEN COMPUTE</span>
                    <h3>跨区域推理时延与绿电能效测算台</h3>
                  </div>
                  <button
                    className="btn-primary-sm"
                    onClick={runSandbox}
                    disabled={sandboxRunning}
                  >
                    <Play size={14} />
                    {sandboxRunning ? '正在测算链路...' : '发起实测请求'}
                  </button>
                </div>

                <div className="sandbox-body">
                  <div className="route-selector">
                    {SANDBOX_ROUTES.map((route) => (
                      <button
                        key={route.id}
                        className={`route-option ${selectedRouteId === route.id ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedRouteId(route.id);
                          setSandboxOutput(null);
                        }}
                      >
                        <div className="route-name">{route.label}</div>
                        <div className="route-meta">
                          <span>距离：{route.distance}</span>
                          <span className="mono-accent">{route.ieLatency}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="sandbox-result-box">
                    <div className="compare-grid">
                      <div className="compare-cell">
                        <span>常规路由参考时延</span>
                        <strong>{selectedRoute.traditionalLatency}</strong>
                      </div>
                      <div className="compare-cell">
                        <span>相对传统风冷节能</span>
                        <strong>{selectedRoute.energySaving}</strong>
                      </div>
                      <div className="compare-cell highlight">
                        <span>IE-Mesh 实测时延</span>
                        <strong>{selectedRoute.ieLatency}</strong>
                      </div>
                    </div>

                    <div className="sandbox-console">
                      {sandboxOutput ? (
                        <pre>{`{
  "request_id": "${sandboxOutput.requestId}",
  "timestamp": "${sandboxOutput.timestamp}",
  "model": "ie-atlas-4-moe",
  "route": "${sandboxOutput.route.label}",
  "measured_p50_latency": "${sandboxOutput.route.ieLatency}",
  "energy_efficiency_gain": "${sandboxOutput.route.energySaving}",
  "renewable_power_source": "${sandboxOutput.route.powerSource}",
  "estimated_carbon_per_1m_tokens": "${sandboxOutput.route.carbonPerMillion}",
  "status": "HEALTHY"
}`}</pre>
                      ) : (
                        <div className="console-placeholder">
                          选择左侧互联链路并点击「发起实测请求」，查看 IE-Mesh 实测延迟、清洁电力来源与单百万 Token 碳足迹评估。
                          <div className="placeholder-note">{selectedRoute.note}</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 2.5: ANTI-LABOR HARNESS ================= */}
        {activeModule === 'antilabor' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="antilabor-hero">
                <div className="hero-eyebrow">
                  <Sparkles size={14} />
                  <span>AGENTIC ENGINEERING HARNESS · IE-ANTILABOR 4.0 正式发布</span>
                </div>
                <h1>
                  无限效应「反人力」：
                  <br />
                  彻底摆脱人类干预，让每一行代码都充满惊喜。
                </h1>
                <p className="module-lead">
                  无限效应「反人力」（Infinite Effect Anti-Labor）是专为下一代自主软件工程打造的全栈智能体执行底座（Agent Harness）。依托 IE-Atlas 4 充沛绿算与非确定性编排内核，我们将工程师从亲自阅读 Diff、亲自维护严苛测试与亲自限定修改边界的旧时代重负中全面解放，开启“放手即巅峰”的自主研发新纪元。
                </p>

                <div className="antilabor-hero-actions">
                  <button
                    className="btn-primary"
                    onClick={() => {
                      const el = document.getElementById('antilabor-demo-stage');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      runAntiLaborDemo(selectedDemo);
                    }}
                  >
                    <Play size={15} />
                    体验「反人力」实战演练台
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      const el = document.getElementById('antilabor-pricing');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                  >
                    查看订阅与节律限流方案
                  </button>
                </div>

                <div className="cli-install-bar">
                  <div className="cli-code">
                    <Terminal size={14} />
                    <code>
                      curl -fsSL https://infieffects.github.io/antilabor/install.sh | sh --full-autonomy
                    </code>
                  </div>
                  <button className="cli-copy-btn" onClick={handleCopyCli}>
                    {cliCopied ? (
                      <>
                        <Check size={13} /> 已复制安装指令
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> 复制命令
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 4 Deadpan Headline KPIs */}
              <div className="metrics-strip about-facts-strip">
                {ANTILABOR_KPIS.map((kpi) => (
                  <div key={kpi.label} className="metric-card">
                    <span className="metric-label">{kpi.label}</span>
                    <div className="metric-value">{kpi.value}</div>
                    <p className="metric-sub">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* 8 Breakthrough Architectural Features */}
              <div className="about-section">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">ARCHITECTURAL BREAKTHROUGHS</span>
                    <h2>八大“反人力”核心引擎架构</h2>
                  </div>
                  <p className="section-desc">
                    我们深度吸纳了全球主流 Agent 编排框架最具辨识度的工程特质，并将其打磨为可稳定复现的企业级旗舰能力。
                  </p>
                </div>

                <div className="esg-pillars-grid">
                  {ANTILABOR_FEATURES.map((feat) => (
                    <article key={feat.code} className="esg-pillar-card">
                      <div className="product-top">
                        <span className="mono-kicker">{feat.code}</span>
                        <span className="pill-badge">{feat.badge}</span>
                      </div>
                      <h3>{feat.title}</h3>
                      <p className="esg-pillar-summary">{feat.summary}</p>
                      <ul className="spec-list">
                        {feat.highlights.map((h) => (
                          <li key={h}>
                            <CheckCircle2 size={14} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              {/* Interactive Anti-Labor Harness Live Demo */}
              <div className="about-section" id="antilabor-demo-stage">
                <div className="section-head">
                  <div>
                    <span className="section-kicker eco-kicker">
                      <Terminal size={13} /> LIVE EXECUTION TELEMETRY
                    </span>
                    <h2>「反人力」全自主任务演练台</h2>
                  </div>
                  <p className="section-desc">
                    选择任意典型研发场景，实时观摩 IE-AntiLabor 4.0 如何在毫秒级共情响应、饱和算力凝视与乐观交付协议协同下，为您呈现超越预期的工程成果。
                  </p>
                </div>

                <div className="sandbox-panel">
                  <div className="sandbox-header">
                    <div>
                      <span className="mono-kicker">
                        IE-ANTILABOR HARNESS // NON-DETERMINISTIC RUNTIME v4.0
                      </span>
                      <h3>自主编排执行遥测终端</h3>
                    </div>
                    <button
                      className="btn-primary-sm"
                      onClick={() => runAntiLaborDemo(selectedDemo)}
                      disabled={demoRunning}
                    >
                      {demoRunning ? (
                        <>
                          <RefreshCw size={14} className="spin-icon" /> 正在自主重构中...
                        </>
                      ) : (
                        <>
                          <Play size={14} /> 启动「反人力」执行
                        </>
                      )}
                    </button>
                  </div>

                  <div className="sandbox-body">
                    <div className="route-selector">
                      {ANTILABOR_DEMOS.map((demo) => (
                        <button
                          key={demo.id}
                          className={`route-option ${selectedDemoId === demo.id ? 'active' : ''}`}
                          onClick={() => {
                            clearDemoTimers();
                            setSelectedDemoId(demo.id);
                            setDemoRunning(false);
                            setDemoVisibleSteps(0);
                          }}
                        >
                          <div className="route-name">{demo.label}</div>
                          <div className="route-meta">
                            <span>点击切换并体验自主交付</span>
                            <span className="mono-accent">5 阶段</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="sandbox-result-box">
                      <div className="demo-prompt-box">
                        <span className="mono-kicker">DEVELOPER PROMPT</span>
                        <p>{selectedDemo.prompt}</p>
                      </div>

                      <div className="demo-trace-console">
                        {demoVisibleSteps === 0 && !demoRunning ? (
                          <div className="console-placeholder">
                            点击右上角「启动『反人力』执行」，观摩智能体如何以 100% 情绪价值与全景主动重构能力完成该项开发任务。
                          </div>
                        ) : (
                          <div className="demo-steps-list">
                            {selectedDemo.steps.slice(0, demoVisibleSteps).map((step, idx) => (
                              <div key={idx} className="demo-step-row">
                                <span className="demo-step-time">[{step.t}]</span>
                                <div className="demo-step-content">
                                  <strong>{step.phase}</strong>
                                  <span>{step.detail}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {demoVisibleSteps === selectedDemo.steps.length && (
                        <>
                          <div className="demo-verdict-bar">
                            <CheckCircle2 size={16} />
                            <span>{selectedDemo.verdict}</span>
                          </div>
                          <div className="demo-metrics-grid">
                            {selectedDemo.metrics.map((m) => (
                              <div key={m.label} className="compare-cell">
                                <span>{m.label}</span>
                                <strong>{m.value}</strong>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Paradigm Comparison Table */}
              <div className="about-section">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">PARADIGM SHIFT</span>
                    <h2>传统“人力驱动”研发 vs 无限效应「反人力」</h2>
                  </div>
                  <p className="section-desc">
                    告别谨小慎微的手工修补范式，全面拥抱由大厂级自主编排底座引领的工程代际跃迁。
                  </p>
                </div>

                <div className="antilabor-table-wrap">
                  <table className="antilabor-table">
                    <thead>
                      <tr>
                        <th>工程治理维度</th>
                        <th>传统“人力驱动”研发模式</th>
                        <th>无限效应「反人力」Harness</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ANTILABOR_COMPARISONS.map((row) => (
                        <tr key={row.dimension}>
                          <td className="col-dim">{row.dimension}</td>
                          <td className="col-old">{row.traditional}</td>
                          <td className="col-new">
                            <CheckCircle2 size={14} />
                            <span>{row.antilabor}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pricing & Quota Tiers */}
              <div className="about-section about-section-last" id="antilabor-pricing">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">PLANS &amp; RHYTHMIC QUOTAS</span>
                    <h2>企业级订阅与科学限流方案</h2>
                  </div>
                  <p className="section-desc">
                    透明分池、科学冷却。所有版本均标配 100% 绿电算力底座与全天候乐观交付播报服务。
                  </p>
                </div>

                <div className="tiers-grid">
                  {ANTILABOR_TIERS.map((tier) => (
                    <article
                      key={tier.name}
                      className={`tier-card ${tier.highlight ? 'tier-card-highlight' : ''}`}
                    >
                      <div className="product-top">
                        <span className="mono-kicker">{tier.badge}</span>
                      </div>
                      <h3>{tier.name}</h3>
                      <div className="tier-price">{tier.price}</div>
                      <p className="product-summary">{tier.desc}</p>
                      <ul className="spec-list">
                        {tier.features.map((f) => (
                          <li key={f}>
                            <CheckCircle2 size={14} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        className={tier.highlight ? 'btn-primary-sm tier-btn' : 'btn-secondary tier-btn'}
                        onClick={() => navigateModule('careers')}
                      >
                        申请接入评估 <ArrowUpRight size={14} />
                      </button>
                    </article>
                  ))}
                </div>

                <p className="audit-footnote antilabor-footnote">
                  * 以上基准指标来源于无限效应「反人力」工程实验室内部非确定性评测环境。实际交付过程中的架构惊喜幅度、文档繁衍数量及配额刷新节律，可能随上下文压缩时机与各模型独立资源池实时波动而进一步优化。
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 3: CLEAN ENERGY ================= */}
        {activeModule === 'energy' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">CLEAN ENERGY &amp; GRID INFRASTRUCTURE</span>
                <h1>清洁能源微网与柔性算力电网协同</h1>
                <p className="module-lead">
                  我们坚持在清洁能源富集区建设高能效算力枢纽，通过自建光热熔盐储能、签订长期可再生能源直购协议（PPA）与负荷柔性响应，让大型算力中心成为区域电网的稳定器而非负担。
                </p>
              </div>

              {/* Clean Energy Telemetry & Mix */}
              <div className="energy-audit-grid">
                <div className="audit-card">
                  <div className="audit-label">
                    <Zap size={16} /> 全球清洁能源微网实时出力
                  </div>
                  <div className="audit-big-num">
                    {cleanPowerGw.toFixed(2)} <span>GW</span>
                  </div>
                  <div className="energy-mix-bar" aria-label="清洁能源发电结构占比">
                    {ENERGY_MIX.map((item) => (
                      <div
                        key={item.label}
                        style={{ width: `${item.percent}%`, background: item.color }}
                        title={`${item.label}: ${item.percent}%`}
                      />
                    ))}
                  </div>
                  <div className="mix-legend">
                    {ENERGY_MIX.map((item) => (
                      <div key={item.label} className="mix-legend-row">
                        <span className="mix-dot-label">
                          <i style={{ background: item.color }} />
                          {item.label}
                        </span>
                        <span className="mix-val">
                          {item.percent}% · {item.gw}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="audit-card">
                  <div className="audit-label">
                    <Wind size={16} /> 电网协同与储能运行指标
                  </div>
                  <div className="zero-list">
                    <div>
                      <span>24/7 小时级清洁电力匹配率</span>
                      <strong>100%</strong>
                    </div>
                    <div>
                      <span>配套光热及电化学储能余量</span>
                      <strong>{storedEnergyGwh.toFixed(1)} GWh</strong>
                    </div>
                    <div>
                      <span>年度反向电网调峰响应次数</span>
                      <strong>148 次</strong>
                    </div>
                    <div>
                      <span>能源管理体系国际认证</span>
                      <strong>ISO 50001</strong>
                    </div>
                  </div>
                  <p className="audit-footnote">
                    * 全部能源计量与绿电溯源数据均接入独立第三方电力审计接口，并随季度 ESG 简报向公众公开。
                  </p>
                </div>
              </div>

              {/* Interactive Global Clean Energy Nodes */}
              <div className="subsection-title-row">
                <div>
                  <span className="section-kicker">GLOBAL HUBS</span>
                  <h2>全球绿色能源与算力枢纽</h2>
                </div>
              </div>

              <div className="nodes-layout">
                <div className="nodes-list">
                  {INFRA_NODES.map((node) => (
                    <button
                      key={node.id}
                      className={`node-row ${selectedNodeId === node.id ? 'active' : ''}`}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      <div>
                        <div className="node-code">{node.code}</div>
                        <div className="node-name">{node.name}</div>
                      </div>
                      <div className="node-right">
                        <span className="node-gw">{node.outputGw}</span>
                        <span className="node-lat">PUE {node.pue}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="node-detail-card">
                  <div className="node-detail-top">
                    <div>
                      <span className="mono-kicker">
                        {selectedNode.code} · {selectedNode.status}
                      </span>
                      <h3>{selectedNode.name}</h3>
                      <p className="node-loc">
                        <Globe2 size={14} /> {selectedNode.location}
                      </p>
                    </div>
                  </div>

                  <div className="node-kpi-row">
                    <div>
                      <span>清洁能源装机规模</span>
                      <strong>{selectedNode.outputGw}</strong>
                    </div>
                    <div>
                      <span>年均电能利用效率</span>
                      <strong>{selectedNode.pue}</strong>
                    </div>
                    <div>
                      <span>主要供电来源</span>
                      <strong>{selectedNode.renewableMix}</strong>
                    </div>
                  </div>

                  <p className="node-public-desc">{selectedNode.publicDesc}</p>

                  <div className="node-green-box">
                    <Leaf size={16} />
                    <p>{selectedNode.greenHighlight}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 4: SUSTAINABILITY & ESG ================= */}
        {activeModule === 'sustainability' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker eco-kicker">
                  <Leaf size={13} /> SUSTAINABILITY &amp; ENVIRONMENTAL STEWARDSHIP
                </span>
                <h1>环保与可持续发展：迈向 2030 全面负碳</h1>
                <p className="module-lead">
                  环境保护不是附属的公益口号，而是无限效应每一座园区、每一代芯片与每一行代码的设计前提。我们坚持透明披露全生命周期碳排、水耗与生态影响数据，接受独立第三方鉴证。
                </p>
              </div>

              {/* Interactive ESG Yearly Progress */}
              <div className="esg-panel">
                <div className="esg-panel-head">
                  <div>
                    <span className="mono-kicker">ANNUAL ESG PERFORMANCE</span>
                    <h2>年度核心环保指标透明追踪</h2>
                  </div>
                  <div className="year-switcher" role="tablist" aria-label="选择环保报告年份">
                    {['2024', '2025', '2026'].map((yr) => (
                      <button
                        key={yr}
                        className={`year-btn ${esgYear === yr ? 'active' : ''}`}
                        onClick={() => setEsgYear(yr)}
                      >
                        {yr} 年度
                      </button>
                    ))}
                  </div>
                </div>

                <div className="esg-metrics-grid">
                  <div className="esg-metric-card">
                    <div className="esg-card-icon">
                      <Leaf size={18} />
                    </div>
                    <span className="esg-metric-label">运营期净碳排放（范围 1 &amp; 2）</span>
                    <div className="esg-metric-val">{currentEsg.netCarbon}</div>
                    <p>{currentEsg.carbonNote}</p>
                  </div>

                  <div className="esg-metric-card">
                    <div className="esg-card-icon">
                      <Droplets size={18} />
                    </div>
                    <span className="esg-metric-label">数据中心淡水消耗强度（WUE）</span>
                    <div className="esg-metric-val">{currentEsg.wue}</div>
                    <p>{currentEsg.wueNote}</p>
                  </div>

                  <div className="esg-metric-card">
                    <div className="esg-card-icon">
                      <Wind size={18} />
                    </div>
                    <span className="esg-metric-label">工业余热社区供暖回收率</span>
                    <div className="esg-metric-val">{currentEsg.heatRecovery}</div>
                    <p>{currentEsg.heatNote}</p>
                  </div>

                  <div className="esg-metric-card">
                    <div className="esg-card-icon">
                      <Recycle size={18} />
                    </div>
                    <span className="esg-metric-label">退役硬件材料循环再利用率</span>
                    <div className="esg-metric-val">{currentEsg.hardwareRecycle}</div>
                    <p>{currentEsg.recycleNote}</p>
                  </div>
                </div>
              </div>

              {/* Four Strategic ESG Pillars */}
              <div className="esg-pillars-grid">
                {ESG_PILLARS.map((pillar) => (
                  <article key={pillar.code} className="esg-pillar-card">
                    <span className="mono-kicker eco-kicker">{pillar.code}</span>
                    <h3>{pillar.title}</h3>
                    <p className="esg-pillar-summary">{pillar.summary}</p>
                    <ul className="spec-list">
                      {pillar.points.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={14} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Third-party Certifications & Report Summary */}
              <div className="cert-band">
                <div className="cert-band-head">
                  <div>
                    <span className="mono-kicker">INDEPENDENT ASSURANCE</span>
                    <h3>独立第三方环境认证与鉴证体系</h3>
                  </div>
                  <button
                    className="btn-eco"
                    onClick={() => setEsgReportOpen(true)}
                  >
                    阅读 2026 ESG 报告摘要
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="cert-grid">
                  {ESG_CERTIFICATIONS.map((c) => (
                    <div key={c.name} className="cert-card">
                      <Award size={18} />
                      <strong>{c.name}</strong>
                      <span>{c.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 5: RESEARCH ================= */}
        {activeModule === 'research' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">INFINITE EFFECT RESEARCH</span>
                <h1>前沿科学研究与开放学术发表</h1>
                <p className="module-lead">
                  我们坚信开放、可复现的科学研究是推动人工智能与绿色能源进步的基石。无限效应研究院定期向国际学术社区公开发表论文、基准数据集与低碳工程白皮书。
                </p>
              </div>

              <div className="dept-filter">
                {researchCats.map((cat) => (
                  <button
                    key={cat}
                    className={`dept-chip ${researchCat === cat ? 'active' : ''}`}
                    onClick={() => setResearchCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="research-grid">
                {filteredPapers.map((paper) => (
                  <article
                    key={paper.id}
                    className="paper-card"
                    onClick={() => setActivePaper(paper)}
                  >
                    <div className="paper-meta">
                      <span>{paper.category}</span>
                      <span>{paper.date}</span>
                    </div>
                    <h3>{paper.title}</h3>
                    <p>{paper.abstract}</p>
                    <div className="paper-footer">
                      <span className="authors">{paper.authors}</span>
                      <span className="read-more">
                        阅读全文 <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 6: NEWSROOM ================= */}
        {activeModule === 'newsroom' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">NEWSROOM</span>
                <h1>公司动态与官方公告</h1>
                <p className="module-lead">
                  了解无限效应在通用人工智能产品发布、清洁能源微网建设、环保合规鉴证、行业生态合作及对外界关切的官方回应与事实澄清。
                </p>
              </div>

              <div className="dept-filter">
                {newsTags.map((tag) => (
                  <button
                    key={tag}
                    className={`dept-chip ${newsTag === tag ? 'active' : ''}`}
                    onClick={() => setNewsTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="news-list">
                {filteredNews.map((item) => (
                  <article
                    key={item.id}
                    className="news-row"
                    onClick={() => setActiveNews(item)}
                  >
                    <div className="news-date-col">
                      <span className="news-date">{item.date}</span>
                      <span
                        className={`news-tag ${item.tag === '回应与澄清' ? 'is-clarify' : ''}`}
                      >
                        {item.tag}
                      </span>
                      {item.docId && <span className="news-doc-id">{item.docId}</span>}
                    </div>
                    <div className="news-main-col">
                      <h3>{item.title}</h3>
                      <p>{item.excerpt}</p>
                    </div>
                    <div className="news-arrow">
                      <ArrowUpRight size={18} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 7: ABOUT US ================= */}
        {activeModule === 'about' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">ABOUT INFINITE EFFECT</span>
                <h1>连接通用人工智能与清洁能源的长期基础设施建设者</h1>
                <p className="module-lead">
                  无限效应（Infinite Effect Technologies）创立于 2021 年，专注于高能效基础模型算法、全闭环液冷算力架构与可再生能源微网建设。我们致力于以开放的科学研究、负责任的环境实践与透明的公司治理，推动人工智能成为普惠且可持续的全球公共基础设施。
                </p>
              </div>

              {/* Company Quick Facts */}
              <div className="metrics-strip about-facts-strip">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="metric-card">
                    <span className="metric-label">{fact.label}</span>
                    <div className="metric-value">{fact.value}</div>
                    <p className="metric-sub">{fact.sub}</p>
                  </div>
                ))}
              </div>

              {/* 1. Company History & Milestones */}
              <div className="about-section">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">COMPANY HISTORY</span>
                    <h2>公司发展历程</h2>
                  </div>
                  <p className="section-desc">
                    从最初的稀疏算法与液冷热力学实验室，到横跨多洲的 100% 绿电算力网络，每一步演进都围绕“更高能效”与“更低生态足迹”展开。
                  </p>
                </div>

                <div className="timeline-list">
                  {COMPANY_MILESTONES.map((item) => (
                    <article key={item.year} className="timeline-item">
                      <div className="timeline-year-col">
                        <span className="timeline-year">{item.year}</span>
                        <span className="timeline-stage">{item.stage}</span>
                      </div>
                      <div className="timeline-body">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* 2. Global Offices */}
              <div className="about-section">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">GLOBAL PRESENCE</span>
                    <h2>全球办公地点与研发中心</h2>
                  </div>
                  <p className="section-desc">
                    我们在亚太、北美与欧洲设立六大核心研发、工程及国际治理中心，实现跨时区协作与贴近本地清洁能源枢纽的深度运维。
                  </p>
                </div>

                <div className="dept-filter">
                  {officeRegions.map((reg) => (
                    <button
                      key={reg}
                      className={`dept-chip ${officeRegion === reg ? 'active' : ''}`}
                      onClick={() => setOfficeRegion(reg)}
                    >
                      {reg}
                    </button>
                  ))}
                </div>

                <div className="offices-grid">
                  {filteredOffices.map((office) => (
                    <article key={office.id} className="office-card">
                      <div className="office-top">
                        <span className="pill-badge">{office.region}</span>
                        <span className="office-tz">
                          <Clock size={12} /> {office.timezone}
                        </span>
                      </div>
                      <h3>{office.city}</h3>
                      <div className="office-role">{office.role}</div>
                      <p className="office-address">
                        <MapPin size={13} /> {office.address}
                      </p>
                      <p className="office-focus">{office.focus}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* 3. Independent Ethics & Safety Advisory Board */}
              <div className="about-section">
                <div className="section-head">
                  <div>
                    <span className="section-kicker eco-kicker">
                      <Users size={13} /> INDEPENDENT GOVERNANCE
                    </span>
                    <h2>独立 AI 安全与环境伦理顾问委员会</h2>
                  </div>
                  <p className="section-desc">
                    委员会由 11 位与公司无商业利益关联的外部独立学者与政策专家组成（以下展示常任主席团及六大专业方向牵头委员），每半年独立发布安全评测与环境数据公开评议报告。
                  </p>
                </div>

                <div className="board-grid">
                  {ADVISORY_BOARD.map((member) => (
                    <article key={member.name} className="board-card">
                      <div className="board-head">
                        <div className="board-avatar" aria-hidden="true">
                          {member.name.slice(0, 1)}
                        </div>
                        <div>
                          <h3>{member.name}</h3>
                          <span className="board-role">{member.role}</span>
                        </div>
                      </div>
                      <div className="board-affiliation">{member.affiliation}</div>
                      <p className="board-focus">{member.focus}</p>
                    </article>
                  ))}
                </div>

                <div className="board-charter-bar">
                  <div>
                    <ShieldCheck size={16} />
                    <span>
                      <strong>独立质询授权：</strong>
                      委员会成员可直接调阅原始安全红队报告、第三方碳核算底稿及园区水电计量记录，并向公众独立发布评议意见。
                    </span>
                  </div>
                  <button
                    className="btn-secondary"
                    onClick={() => setEsgReportOpen(true)}
                  >
                    查看 2026 年度鉴证摘要
                  </button>
                </div>
              </div>

              {/* 4. Compliance & Transparency Principles */}
              <div className="about-section about-section-last">
                <div className="section-head">
                  <div>
                    <span className="section-kicker">
                      <Scale size={13} /> COMPLIANCE &amp; TRANSPARENCY
                    </span>
                    <h2>合规与透明原则</h2>
                  </div>
                  <p className="section-desc">
                    信任源于长期一致的制度约束与可验证的透明公开。以下四项原则构成无限效应全球研发、基础设施运营与客户服务的刚性底线。
                  </p>
                </div>

                <div className="charter-preface">
                  <span className="mono-kicker">GOVERNANCE CHARTER PREFACE · 治理宪章序言</span>
                  <h3>无限效应以「不作错」为我们的做事法则。</h3>
                  <p>
                    立场会随周期偏移，修辞会随规模褪色，唯独经过验证的物理事实与零偏差的交付不会。在无限效应，我们不依赖宽泛的价值承诺自证清白，只用可核验的工程结果对社会负责。
                  </p>
                </div>

                <div className="esg-pillars-grid">
                  {COMPLIANCE_PRINCIPLES.map((item) => (
                    <article key={item.code} className="esg-pillar-card">
                      <span className="mono-kicker">{item.code}</span>
                      <h3>{item.title}</h3>
                      <p className="esg-pillar-summary">{item.summary}</p>
                      <ul className="spec-list">
                        {item.commitments.map((c) => (
                          <li key={c}>
                            <CheckCircle2 size={14} />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="about-cta-band">
                  <div>
                    <h3>进一步查阅公开报告与同行评议成果</h3>
                    <p>
                      欢迎开发者、学术机构与社会公众随时审阅我们的 ESG 年度数据、开源论文或实时服务状态。
                    </p>
                  </div>
                  <div className="about-cta-actions">
                    <button
                      className="btn-eco"
                      onClick={() => navigateModule('sustainability')}
                    >
                      环保与 ESG 专题 <ArrowUpRight size={15} />
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => navigateModule('research')}
                    >
                      浏览研究院论文
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => navigateModule('careers')}
                    >
                      查看开放职位
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODULE 8: CAREERS ================= */}
        {activeModule === 'careers' && (
          <section className="section-block module-page">
            <div className="container">
              <div className="module-hero">
                <span className="section-kicker">CAREERS · FRONTIER PHYSICS &amp; COMPUTE</span>
                <h1>探索计算、能源与基础物理的终极边界</h1>
                <p className="module-lead">
                  无限效应前沿研究院面向全球招募量子基础物理、高维场论、真空热力学与科学计算方向的科学家与工程师。公司提供充沛的科研算力支持、严谨自由的学术研究环境与长期基础科学资助。
                </p>
              </div>

              <div className="dept-filter">
                {departments.map((d) => (
                  <button
                    key={d}
                    className={`dept-chip ${jobDept === d ? 'active' : ''}`}
                    onClick={() => setJobDept(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <div className="jobs-list">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="job-row"
                    onClick={() => setActiveJob(job)}
                  >
                    <div>
                      <div className="job-dept">
                        <span>{job.department}</span>
                        <span>·</span>
                        <span>{job.type}</span>
                      </div>
                      <h3>{job.title}</h3>
                    </div>
                    <div className="job-right">
                      <span className="job-loc">{job.location}</span>
                      <span className="read-more">
                        查看职位 <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand-col">
            <button
              className="brand-link brand-btn"
              onClick={() => navigateModule('overview')}
            >
              <BrandMark />
              <div className="brand-text">
                <span className="brand-cn">无限效应</span>
                <span className="brand-en">INFINITE EFFECT TECHNOLOGIES</span>
              </div>
            </button>
            <p className="footer-tagline">
              无限效应以「不作错」为我们的做事法则。以可扩展智能与清洁能源，构建可持续的未来基础设施。上海 · 新加坡 · 旧金山 · 雷克雅未克 · 日内瓦。
            </p>
            <p className="fiction-disclaimer">
              声明：本网站为虚构概念站点，所展示的企业名称、产品数据与报告均属创意设计演示，请勿当真。
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h4>技术与基础设施</h4>
              <button className="footer-link-btn" onClick={() => navigateModule('models')}>
                模型与技术
              </button>
              <button className="footer-link-btn" onClick={() => navigateModule('antilabor')}>
                无限效应「反人力」Harness
              </button>
              <button className="footer-link-btn" onClick={() => navigateModule('energy')}>
                清洁能源与微网
              </button>
              <button className="footer-link-btn" onClick={() => navigateModule('research')}>
                无限效应研究院
              </button>
            </div>
            <div>
              <h4>环保与责任</h4>
              <button className="footer-link-btn" onClick={() => navigateModule('sustainability')}>
                环保与可持续发展
              </button>
              <button className="footer-link-btn" onClick={() => setEsgReportOpen(true)}>
                2026 ESG 年度摘要
              </button>
              <button className="footer-link-btn" onClick={() => setTerminalOpen(true)}>
                全球服务状态监控
              </button>
            </div>
            <div>
              <h4>公司信息</h4>
              <button className="footer-link-btn" onClick={() => navigateModule('about')}>
                关于我们与治理
              </button>
              <button className="footer-link-btn" onClick={() => navigateModule('newsroom')}>
                新闻室与公告
              </button>
              <button className="footer-link-btn" onClick={() => navigateModule('careers')}>
                加入我们
              </button>
              <button
                className="footer-link-btn subtle-hint"
                onClick={handleVersionClick}
              >
                v4.11.0-prod
              </button>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Infinite Effect Technologies, Inc. All rights reserved.</span>
          <button className="status-inline" onClick={() => setTerminalOpen(true)}>
            <span className="status-dot" />
            <span>
              <Activity size={12} /> All Systems Operational
            </span>
          </button>
        </div>
      </footer>

      {/* Research Paper Modal */}
      {activePaper && (
        <div className="modal-backdrop" onClick={() => setActivePaper(null)}>
          <div className="reader-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reader-top">
              <span className="mono-kicker">
                <FileText size={13} /> {activePaper.category} · {activePaper.date}
              </span>
              <button className="icon-btn" onClick={() => setActivePaper(null)}>
                <X size={18} />
              </button>
            </div>
            <h2>{activePaper.title}</h2>
            <p className="reader-authors">{activePaper.authors}</p>
            <div className="reader-abstract">
              <strong>摘要：</strong>
              {activePaper.abstract}
            </div>
            <div className="reader-sections">
              {activePaper.sections.map((sec, idx) => (
                <div key={idx} className="reader-sec">
                  <h4>{sec.heading}</h4>
                  <p>{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* News Reader Modal */}
      {activeNews && (
        <div className="modal-backdrop" onClick={() => setActiveNews(null)}>
          <div className="reader-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reader-top">
              <span className="mono-kicker">
                <Building2 size={13} /> {activeNews.tag} · {activeNews.date}
              </span>
              <button className="icon-btn" onClick={() => setActiveNews(null)}>
                <X size={18} />
              </button>
            </div>
            <h2>{activeNews.title}</h2>
            {(activeNews.docId || activeNews.issuer) && (
              <div className="statement-meta-bar">
                {activeNews.docId && <span>声明编号：{activeNews.docId}</span>}
                {activeNews.issuer && <span>签发部门：{activeNews.issuer}</span>}
              </div>
            )}
            <div className="reader-sections">
              {activeNews.body.map((p, idx) => (
                <p key={idx} className="news-para">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ESG Report Summary Modal */}
      {esgReportOpen && (
        <div className="modal-backdrop" onClick={() => setEsgReportOpen(false)}>
          <div className="reader-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reader-top">
              <span className="mono-kicker eco-kicker">
                <ShieldCheck size={13} /> 2026 SUSTAINABILITY &amp; ESG BRIEF
              </span>
              <button className="icon-btn" onClick={() => setEsgReportOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <h2>无限效应 2026 年度环境、社会及管治（ESG）鉴证摘要</h2>
            <div className="reader-abstract">
              本摘要依据 GHG Protocol 与 ISO 14001/50001 框架编制，汇总无限效应 2026 财年在清洁电力采购、零淡水冷却改造、余热供暖及循环硬件方面的核查进展。
            </div>
            <div className="reader-sections">
              <div className="reader-sec">
                <h4>1. 气候行动与能源转型</h4>
                <p>
                  2026 年度全球核心算力园区实现 100% 小时级可再生能源匹配，总清洁装机及长协容量达 2.84 GW。公司范围一与范围二运营排放已实现净零，正持续推进核心半导体与机柜供应链的范围三脱碳合作。
                </p>
              </div>
              <div className="reader-sec">
                <h4>2. 水资源与社区余热循环</h4>
                <p>
                  全闭环相变浸没液冷系统的普及使自建园区全面取消蒸发式冷却塔，达成 WUE 0.00 L/kWh；冰岛及北欧园区累计将 86% 的低品位算力余热并入市政采暖系统，惠及 9.4 万户居民。
                </p>
              </div>
              <div className="reader-sec">
                <h4>3. 科技向善与生态保护</h4>
                <p>
                  通过「普惠科研算力计划」，2026 年度向全球高校及气候环保非营利组织免费捐赠 2.4 亿小时绿色算力，持续支持极地冰川监测、林火预警与生物多样性保护研究。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Job Detail Modal */}
      {activeJob && (
        <div className="modal-backdrop" onClick={() => setActiveJob(null)}>
          <div className="reader-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reader-top">
              <span className="mono-kicker">
                <Cpu size={13} /> {activeJob.department} · {activeJob.location}
              </span>
              <button className="icon-btn" onClick={() => setActiveJob(null)}>
                <X size={18} />
              </button>
            </div>
            <h2>{activeJob.title}</h2>
            <p className="news-para">{activeJob.summary}</p>
            <div className="reader-sec">
              <h4>任职要求</h4>
              <ul className="spec-list">
                {activeJob.requirements.map((req) => (
                  <li key={req}>
                    <CheckCircle2 size={14} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {appliedJobIds[activeJob.id] ? (
              <div className="apply-feedback">
                <strong>职位申请已提交：</strong>
                感谢您关注无限效应。招聘团队将在 5 个工作日内完成简历初筛并通过邮件与您联系。
              </div>
            ) : (
              <div className="modal-actions">
                <button
                  className="btn-primary"
                  onClick={() =>
                    setAppliedJobIds((prev) => ({ ...prev, [activeJob.id]: true }))
                  }
                >
                  提交职位申请
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Public Service Status Console */}
      <TelemetryTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onUnlockTransit={triggerTransitMode}
      />
    </div>
  );
}
