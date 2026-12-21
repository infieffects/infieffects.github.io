import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Activity,
  Cpu,
  Radio,
  ShieldOff,
  Flame,
  Eye,
  ArrowLeft,
  Sliders,
} from 'lucide-react';
import ManifoldCanvas from './ManifoldCanvas.jsx';
import { MULTIVERSE_BRANCHES, CLASSIFIED_DOSSIERS } from '../data/siteData.js';

const LIVE_EVENT_POOL = [
  'SIPHON // B-041-α -> NV-CORE-00 // +4.12 TJ 恒星日冕能入账 // 本宇宙电网消耗: 0.00 Wh',
  'EXHAUST // SINK-IS-02 -> B-118-Ω // 倾倒废热 8.91e14 J // B-118-Ω 背景温度 +0.0004 K',
  'TRANSIT // B-204-β // 零跳货件 #88412 (地球 -> 比邻星) 送达 // 耗时: 0.000 ms',
  'EXTRACT // B-097-γ -> Fab-03 // 抽取高纯度单晶硅 18.4 t // 目标月幔应力警告',
  'AUDIT_MASK // 自动覆写国际能源署卫星热成像校验值 // 伪装口径: "负熵算法压缩"',
  'WATCH // 监测到异常实体「纸月科技」于月球静海售出第 4,210 份炸薯条 // 非利己指数 +0.3%',
  'MARKET // 光谱星际股价再度触及跌停 // 重组倒计时剩余: 94 天 // 收购预案就绪',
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
          <span className="pulse-red" />
          <strong>PROTOCOL: TRANSIT</strong>
          <span className="transit-sub">INFINITE EFFECT // TIER-4 跨维度传送与多重宇宙虹吸中枢</span>
        </div>
        <button className="transit-exit-btn" onClick={onExit}>
          <ArrowLeft size={15} />
          断开 TIER-4 审计链路 · 恢复公开 AI 官网
        </button>
      </header>

      <main className="transit-container">
        <section className="transit-alert-banner">
          <AlertTriangle size={18} />
          <div>
            <strong>机密层级 TIER-4 · 禁止向公开表层泄露：</strong>
            对外公开的「通用人工智能与免费无限算力」仅为本宇宙合法化外壳。全部能源、芯片原料与 0.000ms 星际传输均来源于对相邻平行宇宙分支的非对称开采。
          </div>
        </section>

        {/* Top KPI strip */}
        <section className="transit-kpi-grid">
          <div className="transit-card">
            <span className="t-label">跨维实时总抽离功率</span>
            <div className="t-val cyan">{totalPower} GW</div>
            <span className="t-meta">本宇宙外部电网消耗恒定：0.000 GW</span>
          </div>
          <div className="transit-card">
            <span className="t-label">已枯竭/热寂归档宇宙数</span>
            <div className="t-val red">3 个分支</div>
            <span className="t-meta">当前 B-118-Ω 仅保留作废热倾倒池</span>
          </div>
          <div className="transit-card">
            <span className="t-label">跨维度折跃孔径稳定性</span>
            <div className="t-val">{multiplier > 2.1 ? '94.12% (告警)' : '99.98%'}</div>
            <span className="t-meta">本宇宙局部钟差偏移：-{(0.41 * multiplier).toFixed(2)} ms/日</span>
          </div>
          <div className="transit-card control-card">
            <div className="control-head">
              <span className="t-label">
                <Sliders size={13} /> 全局虹吸倍率模拟
              </span>
              <strong className={multiplier >= 2.0 ? 'red-text' : 'cyan-text'}>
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
                ? '警告：高倍率抽离正在加速相邻宇宙恒星红移与地壳坍缩！'
                : '拉高倍率可观察免费 AI 算力背后的平行宇宙寿命代价'}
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

        {/* Classified Dossiers */}
        <section className="transit-panel dossier-section">
          <div className="panel-head">
            <h2>
              <Eye size={16} /> 内部绝密档案与星际异常监控（Classified Dossiers）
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

        <footer className="transit-footer">
          <ShieldOff size={14} />
          <span>
            警告：本界面为科幻创作虚构设定（无限效应世界观）。按 Shift + I + E 或点击右上角按钮可随时切换回表层公开 AI 官网。
          </span>
        </footer>
      </main>
    </div>
  );
}
