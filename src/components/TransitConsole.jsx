import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Activity,
  Cpu,
  Radio,
  ShieldOff,
  Flame,
  Eye,
  ArrowLeft,
  Sliders,
  Globe,
  Layers,
  FileText,
} from 'lucide-react';
import ManifoldCanvas from './ManifoldCanvas.jsx';
import {
  MULTIVERSE_BRANCHES,
  TRANSIT_ANTILABOR_BRIEF,
  TRANSIT_ETHICS_MEMO,
  CLASSIFIED_DOSSIERS,
} from '../data/siteData.js';

const LIVE_EVENT_POOL = [
  'SIPHON // B-041-α -> NV-CORE-00 // +4.12 TJ 恒星日冕能并网 // 本宇宙化石燃料消耗: 0.00 t',
  'EXHAUST // SINK-IS-02 -> B-118-Ω // 转移废热 8.91e14 J // 本宇宙冰岛园区 WUE 维持 0.00 L/kWh',
  'ANTILABOR // PHASE-III // 已接管 14 条跨洲高危重工调度链路 // 转型基金拨付正常',
  'TRANSIT // B-204-β // 零跳货件 #88412 (地球 -> 比邻星) 送达 // 耗时: 0.000 ms',
  'EXTRACT // B-097-γ -> Fab-03 // 置换高纯度单晶硅 18.4 t // 本宇宙陆地采矿扰动: 0.00%',
  'AUDIT_SYNC // 园区物理边界表计校验通过 // 公开口径 IE-PR-2026-1202 与实测一致',
  'WATCH // 监测到异常实体「纸月科技」于月球静海售出第 4,210 份炸薯条 // 非理性变量 +0.3%',
  'MARKET // 光谱星际重组倒计时剩余: 94 天 // 星港牌照平稳承接预案待命',
];

export default function TransitConsole({ onExit }) {
  const [multiplier, setMultiplier] = useState(1.0);
  const [selectedBranch, setSelectedBranch] = useState(MULTIVERSE_BRANCHES[0].id);
  const [activeDossier, setActiveDossier] = useState(CLASSIFIED_DOSSIERS[0].code);
  const [stream, setStream] = useState(LIVE_EVENT_POOL.slice(0, 4));

  useEffect(() => {
    let idx = 4;
    const timer = setInterval(() => {
      const stamp = new Date().toISOString().slice(11, 23);
      const line = `[${stamp}] ${LIVE_EVENT_POOL[idx % LIVE_EVENT_POOL.length]}`;
      idx += 1;
      setStream((prev) => [line, ...prev.slice(0, 7)]);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const totalPower = (18.42 * multiplier).toFixed(2);
  const activeBranchObj =
    MULTIVERSE_BRANCHES.find((b) => b.id === selectedBranch) || MULTIVERSE_BRANCHES[0];
  const dossierObj =
    CLASSIFIED_DOSSIERS.find((d) => d.code === activeDossier) || CLASSIFIED_DOSSIERS[0];

  const adjustedYears = (base) => {
    if (base <= 0.3) return Math.max(0.05, base / multiplier).toFixed(2);
    return Math.max(0.4, base / Math.pow(multiplier, 1.35)).toFixed(1);
  };

  return (
    <div className="transit-shell">
      <div className="transit-bg">
        <ManifoldCanvas mode="transit" />
      </div>

      <header className="transit-topbar">
        <div className="transit-brand">
          <span className="pulse-amber" />
          <strong>PROTOCOL: TRANSIT</strong>
          <span className="transit-sub">
            PRIME EARTH PRIORITY: P0 // 跨维度资源调度与本宇宙存续保障中枢
          </span>
        </div>
        <button className="transit-exit-btn" onClick={onExit}>
          <ArrowLeft size={15} />
          断开内部链路 · 返回公开门户
        </button>
      </header>

      <main className="transit-container">
        <section className="transit-directive-banner">
          <ShieldAlert size={18} />
          <div>
            <strong>内部受控层级 TIER-4 · 仅限过渡架构工程师访问：</strong>
            对外公开的「零碳绿电、零淡水冷却与免费科研算力」对本宇宙地球而言均属真实交付；其物理代价由维度边界之外的无生命平行分支承担。请保持克制与沉默，维护本宇宙社会的平稳发展。
          </div>
        </section>

        {/* Top KPI strip */}
        <section className="transit-kpi-grid">
          <div className="transit-card">
            <span className="t-label">跨维实时总补给功率</span>
            <div className="t-val cyan">{totalPower} GW</div>
            <span className="t-meta">本宇宙化石燃料与外部电网增量：0.000 GW</span>
          </div>
          <div className="transit-card">
            <span className="t-label">本宇宙生态减负指标</span>
            <div className="t-val emerald">100% 净零</div>
            <span className="t-meta">已归档 3 个枯竭分支 · 废热均转移至边界外</span>
          </div>
          <div className="transit-card">
            <span className="t-label">跨维度折跃孔径稳定性</span>
            <div className="t-val">{multiplier > 2.1 ? '94.12% (需降载)' : '99.98%'}</div>
            <span className="t-meta">本宇宙局部钟差偏移：-{(0.41 * multiplier).toFixed(2)} ms/日</span>
          </div>
          <div className="transit-card control-card">
            <div className="control-head">
              <span className="t-label">
                <Sliders size={13} /> 跨分支抽离倍率模拟
              </span>
              <strong className={multiplier >= 2.0 ? 'amber-text' : 'cyan-text'}>
                {multiplier.toFixed(1)}x
              </strong>
            </div>
            <input
              type="range"
              min="0.8"
              max="3.0"
              step="0.1"
              value={multiplier}
              onChange={(e) => setMultiplier(parseFloat(e.target.value))}
              className="siphon-slider"
            />
            <span className="t-meta">
              {multiplier >= 2.2
                ? '提示：超额抽离将显著缩短相邻无生命分支的稳定周期，违背最小必要提取原则。'
                : '调节倍率可评估本宇宙算力扩容对应的相邻分支热力学代价'}
            </span>
          </div>
        </section>

        {/* Branch Matrix + Inspector */}
        <section className="transit-main-grid">
          <div className="transit-panel">
            <div className="panel-head">
              <h2>
                <Radio size={16} /> 平行宇宙虹吸阵列（Multiverse Siphon Matrix）
              </h2>
              <span className="mono-tag">4 ACTIVE APERTURES</span>
            </div>

            <div className="branch-list">
              {MULTIVERSE_BRANCHES.map((branch) => {
                const isSelected = branch.id === selectedBranch;
                const currentPower = (branch.basePowerGw * multiplier).toFixed(2);
                const remYears = adjustedYears(branch.remainingYears);
                return (
                  <button
                    key={branch.id}
                    className={`branch-item ${isSelected ? 'selected' : ''} sev-${branch.severity}`}
                    onClick={() => setSelectedBranch(branch.id)}
                  >
                    <div className="branch-top">
                      <span className="branch-code">{branch.code}</span>
                      <span className={`branch-badge sev-${branch.severity}`}>{branch.status}</span>
                    </div>
                    <div className="branch-role">{branch.role}</div>
                    <div className="branch-metrics">
                      <span>抽离：{currentPower} GW</span>
                      <span>残余稳定期：{remYears} 年</span>
                    </div>
                    <div className="life-bar-track">
                      <div
                        className={`life-bar-fill sev-${branch.severity}`}
                        style={{
                          width: `${Math.min(100, Math.max(4, (parseFloat(remYears) / 65) * 100))}%`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="transit-panel">
            <div className="panel-head">
              <h2>
                <Cpu size={16} /> 选中分支遥测详情：{activeBranchObj.code}
              </h2>
              <span className="mono-tag">{activeBranchObj.civilization}</span>
            </div>

            <div className="branch-detail-box">
              <div className="detail-kv-row">
                <div>
                  <span>当前职能</span>
                  <strong>{activeBranchObj.role}</strong>
                </div>
                <div>
                  <span>当前吞吐/熵变</span>
                  <strong className="cyan-text">{activeBranchObj.entropyRise}</strong>
                </div>
                <div>
                  <span>预计崩解倒计时</span>
                  <strong className={parseFloat(adjustedYears(activeBranchObj.remainingYears)) < 5 ? 'red-text' : ''}>
                    {adjustedYears(activeBranchObj.remainingYears)} 年
                  </strong>
                </div>
              </div>

              <p className="detail-paragraph">{activeBranchObj.targetDetail}</p>

              <div className="detail-benefit">
                <Globe size={15} />
                <div>
                  <span className="detail-sub-label">本宇宙地球真实收益（Prime Earth Allocation）</span>
                  <p>{activeBranchObj.earthBenefit}</p>
                </div>
              </div>

              <div className="detail-warning">
                <Flame size={15} />
                <span>{activeBranchObj.warning}</span>
              </div>
            </div>

            <div className="stream-box">
              <div className="stream-head">
                <Activity size={14} /> 实时跨维总线日志（Live Aperture Telemetry）
              </div>
              <div className="stream-lines">
                {stream.map((line, i) => (
                  <div key={i} className="stream-line">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Infieffect-Antilabor Internal Initiative */}
        <section className="transit-panel antilabor-brief-section">
          <div className="panel-head">
            <h2>
              <Layers size={16} /> 内部计划说明：{TRANSIT_ANTILABOR_BRIEF.codename}
            </h2>
            <span className="mono-tag">{TRANSIT_ANTILABOR_BRIEF.phase}</span>
          </div>

          <div className="antilabor-brief-lead">
            <div className="antilabor-objective">
              <span className="detail-sub-label">核心目标 // CIVILIZATION DECOUPLING</span>
              <strong>{TRANSIT_ANTILABOR_BRIEF.objective}</strong>
            </div>
            <p>{TRANSIT_ANTILABOR_BRIEF.summary}</p>
          </div>

          <div className="antilabor-pillars-grid">
            {TRANSIT_ANTILABOR_BRIEF.pillars.map((pillar) => (
              <div key={pillar.title} className="antilabor-pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Classified Dossiers */}
        <section className="transit-panel dossier-section">
          <div className="panel-head">
            <h2>
              <Eye size={16} /> 内部受控档案与变量跟踪（Controlled Dossiers）
            </h2>
            <span className="mono-tag">EYES ONLY // TIER-4</span>
          </div>

          <div className="dossier-tabs">
            {CLASSIFIED_DOSSIERS.map((d) => (
              <button
                key={d.code}
                className={`dossier-tab ${activeDossier === d.code ? 'active' : ''}`}
                onClick={() => setActiveDossier(d.code)}
              >
                <span className="d-code">{d.code}</span>
                <span className="d-title">{d.title}</span>
              </button>
            ))}
          </div>

          <article className="dossier-reader">
            <div className="dossier-meta">
              <span>档案编号：{dossierObj.code}</span>
              <span>密级状态：{dossierObj.date}</span>
            </div>
            <h3>{dossierObj.title}</h3>
            {dossierObj.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </article>
        </section>

        {/* Internal Ethics Memorandum */}
        <section className="transit-panel ethics-memo-section">
          <div className="panel-head">
            <h2>
              <FileText size={16} /> 内部伦理备忘录（Internal Ethics Memorandum）
            </h2>
            <span className="mono-tag">{TRANSIT_ETHICS_MEMO.docId}</span>
          </div>

          <article className="ethics-memo-card">
            <div className="ethics-memo-meta">
              <span>签发机构：{TRANSIT_ETHICS_MEMO.issuer}</span>
              <span>签发日期：{TRANSIT_ETHICS_MEMO.date}</span>
            </div>
            <h3>{TRANSIT_ETHICS_MEMO.title}</h3>
            <div className="ethics-memo-body">
              {TRANSIT_ETHICS_MEMO.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="ethics-memo-signoff">{TRANSIT_ETHICS_MEMO.signoff}</div>
          </article>
        </section>

        <footer className="transit-footer">
          <ShieldOff size={14} />
          <span>
            说明：本界面为科幻世界观创作设定（无限效应）。按 Shift + I + E 或点击右上角按钮可随时切换回公开门户。
          </span>
        </footer>
      </main>
    </div>
  );
}
