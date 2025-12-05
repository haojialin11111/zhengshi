import React, { useState, Component, ErrorInfo, ReactNode } from 'react';
import Sidebar from './components/Sidebar';
import IpDashboard from './components/IpDashboard';
import ProxyGenerator from './components/ProxyGenerator';
import DnsConfig from './components/DnsConfig';
import AiAssistant from './components/AiAssistant';
import DeployGuide from './components/DeployGuide';
import { View } from './types';
import { Menu, Smartphone, X, AlertTriangle } from 'lucide-react';

// Error Boundary Component
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
          <div className="bg-red-950/30 border border-red-500/50 p-6 rounded-xl max-w-md w-full">
            <div className="flex items-center gap-3 text-red-500 mb-4">
              <AlertTriangle size={32} />
              <h1 className="text-xl font-bold">Application Error</h1>
            </div>
            <p className="text-slate-300 mb-4">Something went wrong in the application UI.</p>
            <div className="bg-black/50 p-3 rounded text-xs font-mono text-red-300 overflow-auto max-h-40">
              {this.state.error?.toString()}
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <IpDashboard />;
      case View.PROXY_GEN:
        return <ProxyGenerator />;
      case View.DNS_CONFIG:
        return <DnsConfig />;
      case View.DEPLOY_GUIDE:
        return <DeployGuide />;
      case View.AI_ASSISTANT:
        return (
          <div className="h-[calc(100vh-5rem)] md:h-[calc(100vh-4rem)] p-2 md:p-4">
            <AiAssistant />
          </div>
        );
      default:
        return <IpDashboard />;
    }
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    setIsSidebarOpen(false); // Close sidebar on mobile when item clicked
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Responsive */}
      <div className={`
        fixed top-0 left-0 z-50 h-full w-72 transition-transform duration-300 ease-in-out transform
        md:translate-x-0 md:w-64
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar currentView={currentView} setView={handleViewChange} onClose={() => setIsSidebarOpen(false)} />
      </div>
      
      {/* Main Content */}
      <main className="md:ml-64 min-h-screen flex flex-col transition-all duration-300">
        <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-sm font-semibold text-slate-400 uppercase tracking-wider hidden sm:block">
              {currentView.replace(/_/g, ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-3">
             <button 
              onClick={() => setShowHelp(true)}
              className="flex items-center gap-2 text-xs md:text-sm bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 px-3 py-1.5 rounded border border-cyan-500/20 transition-colors"
            >
              <Smartphone size={16} />
              <span className="hidden sm:inline">如何下载/使用</span>
              <span className="sm:hidden">帮助</span>
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] md:text-xs text-green-500 font-mono">ONLINE</span>
            </div>
          </div>
        </header>

        <div className="container mx-auto max-w-6xl">
          {renderContent()}
        </div>
      </main>

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowHelp(false)} />
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 relative shadow-2xl z-10">
            <button 
              onClick={() => setShowHelp(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Smartphone className="text-cyan-400" />
              手机端使用指南
            </h3>
            
            <div className="space-y-4 text-sm text-slate-300">
              <div className="bg-slate-800 p-4 rounded-xl">
                <h4 className="font-bold text-white mb-2">1. 这是一个网页工具</h4>
                <p>本工具无需下载 APK。它是一个配置生成器。您只需要在手机浏览器中访问此页面即可。</p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <h4 className="font-bold text-white mb-2">2. 如何"安装"到桌面</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  <li><strong>Safari (iPhone):</strong> 点击底部中间的分享按钮 → 选择"添加到主屏幕"。</li>
                  <li><strong>Chrome (Android):</strong> 点击右上角菜单 → 选择"添加到主屏幕"或"安装应用"。</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <h4 className="font-bold text-white mb-2">3. 如何使用配置</h4>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>在侧边栏选择 <strong>Proxy Config</strong>。</li>
                  <li>复制生成的 Shadowrocket 链接。</li>
                  <li>打开 Shadowrocket APP，它会自动检测剪贴板并添加节点。</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
};

export default App;