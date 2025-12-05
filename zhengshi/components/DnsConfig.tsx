
import React, { useState } from 'react';
import { Shield, Smartphone, Globe, Lock, AlertTriangle, ArrowRight, Copy, Check, ExternalLink, Network } from 'lucide-react';

const DnsConfig: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const srConfigSnippet = `[General]
# 核心：由印尼住宅IP发起DNS请求，而不是本地或中转节点
dns-server = 1.1.1.1, 8.8.8.8
ipv6 = false
prefer-ipv6 = false
# 开启总是远程解析，防止 DNS 抢答
always-remote-resolve = true

[Rule]
# TikTok 必须走代理，并强制远程解析 DNS
DOMAIN-SUFFIX,tiktok.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,tiktokv.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,byteoversea.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,ibytedtos.com,PROXY,force-remote-dns

# 兜底规则
FINAL,PROXY,dns-conf=https://dns.google/dns-query`;

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto text-slate-200 pb-20">
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <Shield className="w-6 h-6" />
          TikTok 专用防污染策略
        </h2>
        <p className="text-slate-400 mt-2 text-sm md:text-base">
          针对 <strong>中转节点 &rarr; 住宅 IP</strong> 架构，防止 DNS 在中转处被截获或污染。
        </p>
      </div>

      {/* Topology Explanation */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Network size={120} />
        </div>
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Smartphone className="text-pink-500" />
          TikTok 流量净化原理
        </h3>
        
        <div className="flex flex-col gap-4">
          
          {/* Bad Scenario */}
          <div className="flex items-center gap-4 text-xs md:text-sm text-slate-500 opacity-50 grayscale">
             <span className="font-bold w-16">普通模式:</span>
             <div className="flex-1 flex items-center gap-2 border-t border-dashed border-slate-600 pt-2">
                <span>手机</span>
                <ArrowRight size={14} />
                <span className="text-red-400 font-bold">中转机场 (DNS解析!)</span>
                <ArrowRight size={14} />
                <span>住宅IP</span>
                <ArrowRight size={14} />
                <span>TikTok</span>
             </div>
             <div className="text-red-500 font-bold text-[10px] md:text-xs">
                ❌ 被识别为代理/异常
             </div>
          </div>

          {/* Good Scenario */}
          <div className="flex items-center gap-4 text-xs md:text-sm">
             <span className="font-bold text-green-400 w-16">纯净模式:</span>
             <div className="flex-1 flex items-center gap-2 border-t border-cyan-500/50 pt-2">
                <span className="text-white">手机</span>
                <ArrowRight size={14} className="text-cyan-500" />
                <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">中转机场 (只传数据)</span>
                <ArrowRight size={14} className="text-cyan-500" />
                <span className="bg-indigo-600 px-2 py-1 rounded text-white shadow-lg shadow-indigo-500/50">住宅IP (DNS解析)</span>
                <ArrowRight size={14} className="text-cyan-500" />
                <span className="text-pink-500 font-bold">TikTok印尼</span>
             </div>
              <div className="text-green-400 font-bold text-[10px] md:text-xs">
                ✅ 纯净原生流量
             </div>
          </div>

        </div>

        <div className="mt-6 bg-slate-950/50 p-4 rounded-lg text-sm text-slate-300 leading-relaxed border border-slate-800">
          <strong className="text-cyan-400">核心逻辑：</strong>
          当我们开启 <code className="bg-slate-800 px-1 rounded">force-remote-dns</code> 后，Shadowrocket 会把 DNS 请求封装在加密隧道里，<strong>直接穿过中转节点</strong>。
          中转节点根本不知道你在访问 TikTok，它只负责搬运数据。
          最终，由你的 <strong>110.44.x.x 住宅 IP</strong> 向 Google DNS 发起查询，获取到的是 <strong>TikTok 印尼本地的 CDN 服务器 IP</strong>。
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Warning about Pollution */}
        <div className="bg-red-900/10 p-6 rounded-xl border border-red-500/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="font-bold text-white">DNS 污染的后果</h3>
          </div>
          <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
            <li>TikTok 判定你的 IP 和 DNS 地区不一致。</li>
            <li>视频发布后 0 播放量。</li>
            <li>账号被标记为“搬运”或“营销号”。</li>
            <li>无法刷到印尼本地的视频流。</li>
          </ul>
        </div>

        {/* The Solution */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <Lock className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="font-bold text-white">如何配置 Shadowrocket</h3>
          </div>
          <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
            <li>在通用设置中，将 DNS 设置为 1.1.1.1。</li>
            <li><strong>最重要：</strong> 确保对应节点的配置中，开启了 UDP 转发。</li>
            <li>使用下方提供的强制远程解析规则。</li>
          </ul>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-4">Shadowrocket 强效防污染配置</h3>
      <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden mb-8">
        <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
          <span className="font-mono text-sm text-yellow-400">conf (复制到底部)</span>
          <button 
            onClick={() => handleCopy(srConfigSnippet, 'sr-conf')}
            className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-xs transition-colors"
          >
            {copied === 'sr-conf' ? <Check size={14} className="text-green-500"/> : <Copy size={14} className="text-slate-300"/>}
            <span>{copied === 'sr-conf' ? '已复制' : '复制配置'}</span>
          </button>
        </div>
        <div className="p-4 bg-black/30 overflow-x-auto">
          <pre className="text-xs md:text-sm text-slate-300 font-mono whitespace-pre">{srConfigSnippet}</pre>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-4">检测手段</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a 
          href="https://browserleaks.com/dns" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors group"
        >
          <div>
            <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">BrowserLeaks DNS</div>
            <div className="text-xs text-slate-500">必须显示: 印尼国旗 (ID)</div>
          </div>
          <ExternalLink size={18} className="text-slate-500 group-hover:text-cyan-400" />
        </a>

        <a 
          href="https://whoer.net/" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors group"
        >
          <div>
            <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">Whoer 伪装度</div>
            <div className="text-xs text-slate-500">目标: 100% (DNS与IP一致)</div>
          </div>
          <ExternalLink size={18} className="text-slate-500 group-hover:text-cyan-400" />
        </a>
      </div>
    </div>
  );
};

export default DnsConfig;
