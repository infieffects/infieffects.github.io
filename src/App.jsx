import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Globe2,
  Zap,
  ShieldCheck,
  Terminal,
  FileText,
  Lock,
  Sparkles,
  CheckCircle2,
  X,
  AlertCircle,
  Play,
  Building2,
} from 'lucide-react';
import ManifoldCanvas from './components/ManifoldCanvas.jsx';
import TelemetryTerminal from './components/TelemetryTerminal.jsx';
import TransitConsole from './components/TransitConsole.jsx';
import {
  HERO_METRICS,
  PRODUCTS,
  SANDBOX_ROUTES,
  INFRA_NODES,
  RESEARCH_PAPERS,
  NEWS_ITEMS,
  CAREERS,
} from './data/siteData.js';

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
      <circle cx="37" cy="32" r="2.8" fill="#0EA5E9" />
    </svg>
  );
}

export default function App() {
  const [mode, setMode] = useState('surface'); // 'surface' | 'transit'
  const [phaseShifting, setPhaseShifting] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Live subtly ticking energy telemetry
  const [livePower, setLivePower] = useState(18.42);
  const [wasteHeat, setWasteHeat] = useState(1591420);

  // Sandbox state
  const [selectedRouteId, setSelectedRouteId] = useState('earth-proxima');
  const [sandboxRunning, setSandboxRunning] = useState(false);
  const [sandboxOutput, setSandboxOutput] = useState(null);

  // Infrastructure node selection
  const [selectedNodeId, setSelectedNodeId] = useState(INFRA_NODES[0].id);

  // Modals
  const [activePaper, setActivePaper] = useState(null);
  const [revealedRedactions, setRevealedRedactions] = useState({});
  const [activeNews, setActiveNews] = useState(null);
  const [activeJob, setActiveJob] = useState(null);
  const [jobDept, setJobDept] = useState('全部');
  const [appliedJobIds, setAppliedJobIds] = useState({});

  // Easter egg click counter on version string
  const [versionClicks, setVersionClicks] = useState(0);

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

  // Live power jitter
  useEffect(() => {
    const t = setInterval(() => {
      setLivePower((prev) => {
        const next = 18.4 + Math.random() * 0.14;
        return Number(next.toFixed(2));
      });
      setWasteHeat((prev) => prev + Math.floor(18 + Math.random() * 14));
    }, 1700);
    return () => clearInterval(t);
  }, []);

  // Keyboard shortcut: Shift + I + E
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
    const next = versionClicks + 1;
    setVersionClicks(next);
    if (next >= 5) {
      setVersionClicks(0);
      triggerTransitMode();
    }
  };

  const selectedRoute =
    SANDBOX_ROUTES.find((r) => r.id === selectedRouteId) || SANDBOX_ROUTES[0];
  const selectedNode =
    INFRA_NODES.find((n) => n.id === selectedNodeId) || INFRA_NODES[0];

  const runSandbox = () => {
    setSandboxRunning(true);
    setTimeout(() => {
      setSandboxRunning(false);
      setSandboxOutput({
        timestamp: new Date().toISOString(),
        route: selectedRoute,
        requestId: `ie_zh_${Math.random().toString(36).slice(2, 10)}`,
      });
    }, 280);
  };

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
          <a href="#top" className="brand-link">
            <BrandMark />
            <div className="brand-text">
              <span className="brand-cn">无限效应</span>
              <span className="brand-en">INFINITE EFFECT</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="主导航">
            <a href="#models">模型与算力</a>
            <a href="#energy">零点能源</a>
            <a href="#research">研究院</a>
            <a href="#newsroom">新闻室</a>
            <a href="#careers">加入我们</a>
          </nav>

          <div className="nav-actions">
            <button
              className="status-pill"
              onClick={() => setTerminalOpen(true)}
              title="查看系统遥测与节点自检状态"
            >
              <span className="status-dot" />
              <span>All Systems Operational</span>
            </button>
            <a href="#sandbox" className="btn-primary-sm">
              免费调用 API
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="hero-section">
        <div className="hero-canvas-wrap">
          <ManifoldCanvas mode="surface" />
        </div>
        <div className="container hero-content">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>IE-Atlas 4 现已面向全球永久免费开放 · 零边际算力时代</span>
          </div>
          <h1 className="hero-title">
            让智能与能源，
            <br />
            不再受限于单一维度的边界。
          </h1>
          <p className="hero-subtitle">
            无限效应致力于构建通用人工智能与无损零点基础设施。通过专有的非局域计算架构与闭环负熵热力学引擎，我们向地球与深空节点提供近乎无限、零外部购电、零延迟的实时智能。
          </p>

          <div className="hero-cta-row">
            <a href="#sandbox" className="btn-primary">
              体验 Zero-Hop 实时沙盒
              <ArrowUpRight size={16} />
            </a>
            <a href="#energy" className="btn-secondary">
              查看 2026 能源审计简报
            </a>
          </div>

          <div className="metrics-strip">
            {HERO_METRICS.map((m) => (
              <div key={m.id} className="metric-card">
                <span className="metric-label">{m.label}</span>
                <div className="metric-value">{m.value}</div>
                <p className="metric-sub">{m.sub}</p>
                <div className="metric-anomaly">{m.anomalyHint}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products & Zero-Hop Sandbox */}
      <section id="models" className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">MODELS &amp; COMPUTE</span>
              <h2>当算力不再受电费约束，一切旧基础设施都将重写。</h2>
            </div>
            <p className="section-desc">
              同行仍在为显卡配额、核电审批与跨洋光纤延迟争抢资源；在无限效应的架构中，算力供给仅受限于本地机房的排热上限。
            </p>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((p) => (
              <article key={p.name} className="product-card">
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
                <p className="product-footnote">{p.footnote}</p>
              </article>
            ))}
          </div>

          {/* Interactive Zero-Hop Simulator */}
          <div id="sandbox" className="sandbox-panel">
            <div className="sandbox-header">
              <div>
                <span className="mono-kicker">INTERACTIVE BENCHMARK // ZERO-HOP FABRIC</span>
                <h3>跨星际零延迟推理与状态同步沙盒</h3>
              </div>
              <button className="btn-primary-sm" onClick={runSandbox} disabled={sandboxRunning}>
                <Play size={14} />
                {sandboxRunning ? '正在同步流形...' : '发起实测请求'}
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
                      <span>物理距离：{route.distance}</span>
                      <span className="mono-accent">{route.ieLatency}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="sandbox-result-box">
                <div className="compare-grid">
                  <div className="compare-cell">
                    <span>传统电磁波 / 光速极限</span>
                    <strong>{selectedRoute.traditionalLight}</strong>
                  </div>
                  <div className="compare-cell">
                    <span>传统星际货运（如光谱星际）</span>
                    <strong>{selectedRoute.traditionalCargo}</strong>
                  </div>
                  <div className="compare-cell highlight">
                    <span>无限效应 Zero-Hop 实测</span>
                    <strong>{selectedRoute.ieLatency}</strong>
                  </div>
                </div>

                <div className="sandbox-console">
                  {sandboxOutput ? (
                    <pre>{`{
  "request_id": "${sandboxOutput.requestId}",
  "model": "ie-atlas-4-unlimited",
  "route": "${sandboxOutput.route.label}",
  "distance_physical": "${sandboxOutput.route.distance}",
  "measured_rtt_ms": 0.000,
  "billing_usd": 0.000000,
  "local_grid_power_kwh": 0.000,
  "status": "SYNCHRONIZED",
  "_internal_trace": "[MASKED] aperture=${sandboxOutput.route.branch} | draw=${sandboxOutput.route.siphonDraw} | entropy_shift=NON_LOCAL"
}`}</pre>
                  ) : (
                    <div className="console-placeholder">
                      选择左侧通信链路并点击「发起实测请求」，对比物理光速极限与无限效应 0.000 ms 非局域同步响应。
                      <div className="placeholder-note">{selectedRoute.note}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zero-Point Energy & Global/Deep-Space Infrastructure */}
      <section id="energy" className="section-block section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">ZERO-POINT INFRASTRUCTURE</span>
              <h2>零外部供电，无限功率输出：我们的能源答卷。</h2>
            </div>
            <p className="section-desc">
              外界常常疑惑：一座没有高压输电铁塔、不烧煤也不建核电站的超算园区，如何维持堪比三峡电站的算力功耗？以下是面向公众披露的 2026 年度合规遥测摘要。
            </p>
          </div>

          {/* Uncanny Energy Audit Panel */}
          <div className="energy-audit-grid">
            <div className="audit-card main-output">
              <div className="audit-label">
                <Zap size={16} /> 全球零点园区实时算力总功耗
              </div>
              <div className="audit-big-num">
                {livePower.toFixed(2)} <span>GW</span>
              </div>
              <div className="audit-bar">
                <div className="audit-bar-fill" style={{ width: '92%' }} />
              </div>
              <p className="audit-note">
                今日累计向本宇宙冷却塔排放废热：<strong>{wasteHeat.toLocaleString()} GJ</strong>
                （其余 72% 废热经专有闭环通道不可逆消散）。
              </p>
            </div>

            <div className="audit-card zero-input">
              <div className="audit-label">
                <ShieldCheck size={16} /> 外部公共电网与燃料采购审计
              </div>
              <div className="zero-list">
                <div>
                  <span>国家/地区电网外购电力</span>
                  <strong>0.00 MWh</strong>
                </div>
                <div>
                  <span>化石燃料 / 铀燃料采购合同</span>
                  <strong>0.00 吨</strong>
                </div>
                <div>
                  <span>可再生能源并网接入</span>
                  <strong>无接入</strong>
                </div>
              </div>
              <p className="audit-footnote">
                * 国际能源署 2026 Q3 备注：输入端能量来源因涉及「最高等级专有闭环热力学专利」，地下 -400 米核心区未对审计组开放。
              </p>
            </div>
          </div>

          {/* Interactive Global & Deep-Space Nodes */}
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
                    <span className="node-lat">{node.latency}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="node-detail-card">
              <div className="node-detail-top">
                <div>
                  <span className="mono-kicker">{selectedNode.code} · {selectedNode.status}</span>
                  <h3>{selectedNode.name}</h3>
                  <p className="node-loc">
                    <Globe2 size={14} /> {selectedNode.location}
                  </p>
                </div>
              </div>

              <div className="node-kpi-row">
                <div>
                  <span>持续输出功率</span>
                  <strong>{selectedNode.outputGw}</strong>
                </div>
                <div>
                  <span>本地电网购入</span>
                  <strong>{selectedNode.gridInput}</strong>
                </div>
                <div>
                  <span>对地球同步时延</span>
                  <strong>{selectedNode.latency}</strong>
                </div>
              </div>

              <p className="node-public-desc">{selectedNode.publicDesc}</p>

              <div className="node-anomaly-box">
                <AlertCircle size={15} />
                <p>{selectedNode.anomalyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">INFINITE EFFECT RESEARCH</span>
              <h2>前沿研究与脱敏预印本</h2>
            </div>
            <p className="section-desc">
              我们定期向学术界公开可披露的基础理论与社会行为观测报告。部分涉及非局域能量边界的章节已按合规要求脱敏。
            </p>
          </div>

          <div className="research-grid">
            {RESEARCH_PAPERS.map((paper) => (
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

      {/* Newsroom Section */}
      <section id="newsroom" className="section-block section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">NEWSROOM</span>
              <h2>公司动态与行业声明</h2>
            </div>
            <p className="section-desc">
              关于免费算力战略、深空航运资产重构以及全球监管合规问询的最新公开信息。
            </p>
          </div>

          <div className="news-list">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.id}
                className="news-row"
                onClick={() => setActiveNews(item)}
              >
                <div className="news-date-col">
                  <span className="news-date">{item.date}</span>
                  <span className="news-tag">{item.tag}</span>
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

      {/* Careers Section */}
      <section id="careers" className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">CAREERS AT INFINITE EFFECT</span>
              <h2>加入构建终极确定性的团队</h2>
            </div>
            <p className="section-desc">
              我们提供无上限研发算力、全天候定制营养供给与高度理性的工作环境。请勿对超出自身密级的基础设施细节保持多余好奇。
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
                className={`job-row ${job.suspicious ? 'job-classified' : ''}`}
                onClick={() => setActiveJob(job)}
              >
                <div>
                  <div className="job-dept">
                    {job.suspicious && <Lock size={12} />}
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

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand-col">
            <div className="brand-link">
              <BrandMark />
              <div className="brand-text">
                <span className="brand-cn">无限效应</span>
                <span className="brand-en">INFINITE EFFECT TECHNOLOGIES</span>
              </div>
            </div>
            <p className="footer-tagline">
              消除智能、能源与距离的一切摩擦。地球总部 · 内华达 · 冰岛 · 月球静海 · 火星阿卡迪亚 · 比邻星。
            </p>
            <p className="fiction-disclaimer">
              艺术创作声明：本网站及「无限效应」「光谱星际」「纸月科技」等内容均属科幻世界观虚构设定，请勿当真。
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h4>平台</h4>
              <a href="#models">IE-Atlas 4 模型</a>
              <a href="#sandbox">Zero-Hop 延迟沙盒</a>
              <a href="#energy">Thermic-0 零点计算舱</a>
            </div>
            <div>
              <h4>透明与合规</h4>
              <a href="#energy">2026 能源零购电声明</a>
              <a href="#research">安全与社会对齐研究</a>
              <button className="footer-link-btn" onClick={() => setTerminalOpen(true)}>
                系统遥测自检终端
              </button>
            </div>
            <div>
              <h4>企业</h4>
              <a href="#newsroom">新闻室与并购简报</a>
              <a href="#careers">加入我们</a>
              <button
                className="footer-link-btn subtle-hint"
                onClick={handleVersionClick}
                title="内部构建版本号"
              >
                IE-CORE v4.11.0-prod
                {versionClicks > 0 ? ` [${versionClicks}/5]` : ''}
              </button>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Infinite Effect Technologies, Inc. All rights reserved.</span>
          <button className="status-inline" onClick={() => setTerminalOpen(true)}>
            <span className="status-dot" />
            <span>
              <Terminal size={12} /> Telemetry: Nominal · 审计员终端入口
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
              {activePaper.sections.map((sec, idx) => {
                const key = `${activePaper.id}-${idx}`;
                const revealed = !!revealedRedactions[key];
                return (
                  <div key={idx} className="reader-sec">
                    <h4>{sec.heading}</h4>
                    <p>{sec.body}</p>
                    {sec.redacted && (
                      <div
                        className={`redacted-block ${revealed ? 'revealed' : ''}`}
                        onClick={() =>
                          setRevealedRedactions((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                      >
                        {revealed ? (
                          <>
                            <span className="redacted-tag">[TIER-4 残留缓存已短暂暴露]</span>
                            <span>{sec.redacted}</span>
                          </>
                        ) : (
                          <span>
                            <Lock size={12} /> ████████████████ [按合规要求已涂黑 · 点击尝试核验]
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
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
              <h4>岗位要求与合规须知</h4>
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
                {activeJob.id === 'job-5' ? (
                  <>
                    <strong>权限校验拦截（TIER-4）：</strong>
                    公开招聘通道不支持直接投递此密级岗位。若你持有内部审计密钥，请打开系统遥测终端并输入{' '}
                    <code>FOLD-00</code>。
                    <button
                      className="inline-open-term"
                      onClick={() => {
                        setActiveJob(null);
                        setTerminalOpen(true);
                      }}
                    >
                      立即打开遥测终端
                    </button>
                  </>
                ) : (
                  <>
                    <strong>候选人档案已收录：</strong>
                    IE-Atlas 招聘筛选引擎已在 0.000 ms 内完成背景评估。请保持通讯畅通。
                  </>
                )}
              </div>
            ) : (
              <div className="modal-actions">
                <button
                  className="btn-primary"
                  onClick={() =>
                    setAppliedJobIds((prev) => ({ ...prev, [activeJob.id]: true }))
                  }
                >
                  提交匿名评估申请
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Telemetry Terminal Modal */}
      <TelemetryTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onUnlockTransit={triggerTransitMode}
      />
    </div>
  );
}
