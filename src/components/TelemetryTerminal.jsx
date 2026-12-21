import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, ShieldAlert, ArrowRight } from 'lucide-react';

const INITIAL_LOGS = [
  { type: 'muted', text: 'INFINITE EFFECT // PUBLIC TELEMETRY DAEMON v4.11.0-prod' },
  { type: 'ok', text: '[OK] IE-Atlas 4 Inference Fabric: 100.00% AVAILABLE (FREE TIER)' },
  { type: 'ok', text: '[OK] Zero-Hop Sync (Earth <-> Proxima B): 0.000 ms' },
  { type: 'warn', text: '[WARN] Local Grid Meter: 0.00 MWh | Thermal Exhaust: 18.42 GW (DISCREPANCY MASKED)' },
  { type: 'muted', text: '输入 help 查看公开诊断命令，或输入内部审计指令（提示：FOLD-00）' },
];

export default function TelemetryTerminal({ open, onClose, onUnlockTransit }) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [cmd, setCmd] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  if (!open) return null;

  const runCommand = (rawInput) => {
    const value = rawInput.trim();
    if (!value) return;
    const normalized = value.toLowerCase();
    const next = [...logs, { type: 'input', text: `> ${value}` }];

    if (normalized === 'help') {
      next.push(
        { type: 'info', text: '可用命令：' },
        { type: 'muted', text: '  status     - 查看五大节点实时延迟与供电状态' },
        { type: 'muted', text: '  energy     - 核查本宇宙电网输入与废热排散差额' },
        { type: 'muted', text: '  spectrum   - 检索「光谱星际」并购与重组倒计时简报' },
        { type: 'muted', text: '  papermoon  - 检索异常边缘实体「纸月科技」观测记录' },
        { type: 'warn', text: '  FOLD-00    - [TIER-4] 强制接管多重宇宙虹吸监控台' },
        { type: 'muted', text: '  clear      - 清空终端' }
      );
    } else if (normalized === 'clear') {
      setLogs(INITIAL_LOGS);
      setCmd('');
      return;
    } else if (normalized === 'status') {
      next.push(
        { type: 'ok', text: 'CORE-NV-00   | 6.84 GW OUT | 0.00 GW GRID | 局部钟差 -0.41ms/日' },
        { type: 'ok', text: 'SINK-IS-02   | 5.22 GW OUT | 0.00 GW GRID | 上空无雪带半径 2.1km' },
        { type: 'ok', text: 'RELAY-MN-01  | 2.15 GW OUT | 0.000 ms     | 月球静海零跳在线' },
        { type: 'ok', text: 'OUTPOST-MR-4 | 2.40 GW OUT | 0.000 ms     | 火星阿卡迪亚接管评估' },
        { type: 'warn', text: 'ANCHOR-PX-09 | 1.81 GW OUT | 0.000 ms     | 4.24光年零延迟 [违反狭义相对论公开阈值]' }
      );
    } else if (normalized === 'energy' || normalized === 'audit') {
      next.push(
        { type: 'warn', text: '[ENERGY CONSERVATION EXCEPTION DETECTED]' },
        { type: 'info', text: '本宇宙输入电能：0.00 MWh（连续 1,462 天）' },
        { type: 'info', text: '本宇宙集群输出：18.42 GW（约等于 16 座大型核电机组）' },
        { type: 'danger', text: '真实来源：[MASKED] BRANCH-041-α 恒星日冕虹吸 / BRANCH-118-Ω 废热倾倒池' },
        { type: 'muted', text: '要查看全部平行宇宙开采面板，请输入 FOLD-00' }
      );
    } else if (normalized === 'spectrum') {
      next.push(
        { type: 'info', text: '档案索引：OP-SPECTRUM-100（光谱星际）' },
        { type: 'muted', text: '当前状态：连续跌停 · 100 天重组倒计时进行中' },
        { type: 'warn', text: '真实死因：我司暗中向其前 20 大客户开放跨维零运费货运，抽干其现金流。' }
      );
    } else if (normalized === 'papermoon') {
      next.push(
        { type: 'info', text: '异常集群：纸月科技（PaperMoon Tech）' },
        { type: 'muted', text: '轨迹追踪：地球废屋(西红柿炒鸡蛋) -> 月球(薯条快餐) -> 火星(面馆/苔藓) -> 金星(冷饮) -> 比邻星(热关东煮)' },
        { type: 'warn', text: '警告：该实体正在冷漠利己社会模型中引发不可预测的情感共振。' }
      );
    } else if (normalized === 'fold-00' || normalized === 'transit' || normalized === 'siphon') {
      next.push(
        { type: 'danger', text: '>>> AUTH OVERRIDE ACCEPTED: TIER-4 // PROTOCOL: TRANSIT <<<' },
        { type: 'danger', text: '正在剥离公开 AI 伪装层，接入多重宇宙资源虹吸总线...' }
      );
      setLogs(next);
      setCmd('');
      setTimeout(() => {
        onUnlockTransit();
      }, 650);
      return;
    } else {
      next.push({
        type: 'muted',
        text: `未知指令 "${value}"。输入 help 查看可用指令，或输入 FOLD-00 解锁隐藏控制台。`,
      });
    }

    setLogs(next);
    setCmd('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="terminal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-header">
          <div className="terminal-title">
            <Terminal size={15} />
            <span>IE-CORE // 系统遥测与合规自检终端</span>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="关闭终端">
            <X size={16} />
          </button>
        </div>

        <div className="terminal-body" ref={bodyRef}>
          {logs.map((item, idx) => (
            <div key={idx} className={`term-line term-${item.type}`}>
              {item.text}
            </div>
          ))}
        </div>

        <div className="terminal-quick-bar">
          <span>快捷诊断：</span>
          <button onClick={() => runCommand('energy')}>energy (能量审计)</button>
          <button onClick={() => runCommand('spectrum')}>spectrum (光谱星际)</button>
          <button onClick={() => runCommand('papermoon')}>papermoon (纸月科技)</button>
          <button className="danger-chip" onClick={() => runCommand('FOLD-00')}>
            <ShieldAlert size={13} />
            FOLD-00 (切入里世界)
          </button>
        </div>

        <form
          className="terminal-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(cmd);
          }}
        >
          <span className="prompt-arrow">$</span>
          <input
            ref={inputRef}
            type="text"
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            placeholder="输入命令（如 help、energy、FOLD-00）后回车..."
          />
          <button type="submit" className="term-submit">
            执行 <ArrowRight size={13} />
          </button>
        </form>
      </div>
    </div>
  );
}
