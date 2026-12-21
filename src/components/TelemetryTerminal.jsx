import React, { useState, useRef, useEffect } from 'react';
import { Activity, X, ArrowRight } from 'lucide-react';

const INITIAL_LOGS = [
  { type: 'muted', text: 'Infinite Effect Public Status Monitor v4.11.0-prod' },
  { type: 'ok', text: '[OK] IE-Atlas 4 API Gateway .......... 99.996% Uptime (P50: 18 ms)' },
  { type: 'ok', text: '[OK] IE-Mesh Backbone Routing ........ Operational across 5 Regions' },
  { type: 'ok', text: '[OK] Clean Energy Microgrid .......... 100% Renewable Match (PUE 1.04)' },
  { type: 'muted', text: '输入 help 查看公开状态查询命令。' },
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
        { type: 'info', text: '可用查询命令：' },
        { type: 'muted', text: '  status   - 查看核心服务与 API 网关实时健康状态' },
        { type: 'muted', text: '  regions  - 查看全球五大绿色算力枢纽延迟与 PUE' },
        { type: 'muted', text: '  esg      - 查看 2026 年度清洁能源与碳中和摘要' },
        { type: 'muted', text: '  clear    - 清空屏幕输出' }
      );
    } else if (normalized === 'clear') {
      setLogs(INITIAL_LOGS);
      setCmd('');
      return;
    } else if (normalized === 'status') {
      next.push(
        { type: 'ok', text: 'API Inference Cluster  | HEALTHY | 99.996% (30d SLA)' },
        { type: 'ok', text: 'Developer Console      | HEALTHY | 99.999% (30d SLA)' },
        { type: 'ok', text: 'IE-Mesh Interconnect   | HEALTHY | 0 Packet Loss' },
        { type: 'ok', text: 'ESG Telemetry Feed     | HEALTHY | ISO 14001 Verified' }
      );
    } else if (normalized === 'regions') {
      next.push(
        { type: 'ok', text: 'NV-SOLAR-01  | 北美内陆光热园区   | PUE 1.05 | 100% 光热储能' },
        { type: 'ok', text: 'IS-GEO-02    | 冰岛雷克雅内斯枢纽 | PUE 1.02 | 100% 地热水电' },
        { type: 'ok', text: 'SG-EDGE-03   | 新加坡液冷示范中心 | PUE 1.08 | 跨境绿电直供' },
        { type: 'ok', text: 'NO-HYDRO-04  | 挪威峡湾水电超算站 | PUE 1.03 | 100% 水力发电' },
        { type: 'ok', text: 'ORB-TEST-05  | 近地轨道试验中继舱 | PUE N/A  | 星载高效光伏' }
      );
    } else if (normalized === 'esg' || normalized === 'energy') {
      next.push(
        { type: 'info', text: '2026 年度清洁能源与环保合规摘要：' },
        { type: 'ok', text: '  可再生能源供电覆盖率 : 100%（24/7 小时级绿电匹配）' },
        { type: 'ok', text: '  集群综合年均 PUE     : 1.04（全闭环相变液冷）' },
        { type: 'ok', text: '  数据中心淡水消耗 WUE : 0.00 L/kWh（零蒸发冷却）' },
        { type: 'ok', text: '  北欧社区余热回收率   : 86%（覆盖 9.4 万户冬季供暖）' }
      );
    } else if (normalized === 'fold-00') {
      next.push(
        { type: 'danger', text: '>>> AUTH OVERRIDE ACCEPTED: TIER-4 // PROTOCOL: TRANSIT <<<' },
        { type: 'danger', text: '正在切换至内部离线通道...' }
      );
      setLogs(next);
      setCmd('');
      setTimeout(() => {
        onUnlockTransit();
      }, 600);
      return;
    } else {
      next.push({
        type: 'muted',
        text: `未识别的命令 "${value}"。输入 help 查看支持的公开查询命令。`,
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
            <Activity size={15} />
            <span>Infinite Effect // 全球服务状态查询</span>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="关闭窗口">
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
          <span>快捷查询：</span>
          <button onClick={() => runCommand('status')}>status (服务状态)</button>
          <button onClick={() => runCommand('regions')}>regions (全球节点)</button>
          <button onClick={() => runCommand('esg')}>esg (能源与环保)</button>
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
            placeholder="输入命令（如 status、regions、esg）后回车..."
          />
          <button type="submit" className="term-submit">
            查询 <ArrowRight size={13} />
          </button>
        </form>
      </div>
    </div>
  );
}
