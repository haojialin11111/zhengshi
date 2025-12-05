
import React, { useState } from 'react';
import { ProxyConfig } from '../types';
import { Copy, Check, Terminal, Download } from 'lucide-react';

const ProxyGenerator: React.FC = () => {
  const [config, setConfig] = useState<ProxyConfig>({
    host: '110.44.175.254',
    port: 7778,
    username: 'm9q3H4Z2m9e7',
    password: 'L7S6x2H7y9Q5',
    type: 'SOCKS5',
    tag: 'Indo_Res_IP'
  });

  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const getShadowrocketUri = () => {
    const auth = config.username ? `${config.username}:${config.password}@` : '';
    // Basic SOCKS5 URI format: socks5://user:pass@host:port
    const base = `${config.type.toLowerCase()}://${auth}${config.host}:${config.port}`;
    const uri = `${base}#${encodeURIComponent(config.tag)}`;
    return uri;
  };

  const getClashYaml = () => {
    return `proxies:
  - name: "${config.tag}"
    type: ${config.type.toLowerCase()}
    server: ${config.host}
    port: ${config.port}
    ${config.username ? `username: ${config.username}` : ''}
    ${config.password ? `password: ${config.password}` : ''}
    udp: true`;
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getClashYaml()], {type: 'text/yaml'});
    element.href = URL.createObjectURL(file);
    element.download = `${config.tag}.yaml`;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto text-slate-200">
      <div className="mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <Terminal className="w-6 h-6" />
          Node Config Generator
        </h2>
        <p className="text-sm md:text-base text-slate-400 mt-2">
          Transform your raw residential IP credentials into importable configurations for Shadowrocket or Clash.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Input Form */}
        <div className="bg-slate-800/50 p-4 md:p-6 rounded-xl border border-slate-700">
          <h3 className="text-base md:text-lg font-semibold mb-4 text-white">Credentials (填写信息)</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs md:text-sm text-slate-400 mb-1">Host IP</label>
              <input 
                type="text" 
                value={config.host}
                onChange={(e) => setConfig({...config, host: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-xs md:text-sm text-slate-400 mb-1">Port</label>
              <input 
                type="number" 
                value={config.port}
                onChange={(e) => setConfig({...config, port: parseInt(e.target.value) || 0})}
                className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs md:text-sm text-slate-400 mb-1">Username</label>
                <input 
                  type="text" 
                  value={config.username}
                  onChange={(e) => setConfig({...config, username: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm text-slate-400 mb-1">Password</label>
                <input 
                  type="text" 
                  value={config.password}
                  onChange={(e) => setConfig({...config, password: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs md:text-sm text-slate-400 mb-1">Protocol</label>
                <select 
                  value={config.type}
                  onChange={(e) => setConfig({...config, type: e.target.value as 'SOCKS5' | 'HTTP'})}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="SOCKS5">SOCKS5</option>
                  <option value="HTTP">HTTP/HTTPS</option>
                </select>
              </div>
               <div>
                <label className="block text-xs md:text-sm text-slate-400 mb-1">Tag (Label)</label>
                <input 
                  type="text" 
                  value={config.tag}
                  onChange={(e) => setConfig({...config, tag: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output Area */}
        <div className="space-y-6">
          
          {/* Shadowrocket */}
          <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
            <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
              <span className="font-mono text-sm text-cyan-400">Shadowrocket URI</span>
              <button 
                onClick={() => handleCopy(getShadowrocketUri(), 'sr')}
                className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-xs transition-colors"
              >
                {copied === 'sr' ? <Check size={14} className="text-green-500"/> : <Copy size={14} className="text-slate-300"/>}
                <span>{copied === 'sr' ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
            <div className="p-4 bg-black/20">
              <div className="bg-slate-950 p-3 rounded border border-slate-800 overflow-x-auto">
                <code className="text-xs text-slate-300 font-mono whitespace-nowrap">
                  {getShadowrocketUri()}
                </code>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">
                Tip: Copy this link, then open Shadowrocket. It will detect the link automatically.
              </p>
            </div>
          </div>

          {/* Clash */}
          <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
             <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
              <span className="font-mono text-sm text-yellow-400">Clash YAML</span>
              <div className="flex gap-2">
                 <button 
                   onClick={handleDownload}
                   className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-xs transition-colors"
                >
                  <Download size={14} className="text-slate-300"/>
                  <span>Download</span>
                </button>
                <button 
                   onClick={() => handleCopy(getClashYaml(), 'clash')}
                   className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-xs transition-colors"
                >
                  {copied === 'clash' ? <Check size={14} className="text-green-500"/> : <Copy size={14} className="text-slate-300"/>}
                  <span>{copied === 'clash' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
            <div className="p-4 bg-black/20">
               <div className="bg-slate-950 p-3 rounded border border-slate-800 overflow-x-auto">
                <pre className="text-xs text-slate-300 font-mono">
                  {getClashYaml()}
                </pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProxyGenerator;
