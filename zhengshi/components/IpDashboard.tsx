import React, { useEffect, useState } from 'react';
import { Globe, MapPin, Activity, Wifi, RefreshCw, AlertTriangle } from 'lucide-react';

interface IpData {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  org: string;
}

const IpDashboard: React.FC = () => {
  const [data, setData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sourceUsed, setSourceUsed] = useState<string>('');

  const fetchIp = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    // List of API endpoints to try in order
    const sources = [
      { url: 'https://ipapi.co/json/', type: 'ipapi' },
      { url: 'https://ipwho.is/', type: 'ipwhois' },
      { url: 'https://api.db-ip.com/v2/free/self', type: 'db-ip' }
    ];

    for (const source of sources) {
      try {
        console.log(`Trying IP source: ${source.url}`);
        const res = await fetch(source.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        
        const json = await res.json();
        
        // Normalize data based on source
        let newData: IpData | null = null;

        if (source.type === 'ipapi') {
          if (json.error) throw new Error(json.reason);
          newData = {
            ip: json.ip,
            city: json.city,
            region: json.region,
            country_name: json.country_name,
            org: json.org
          };
        } else if (source.type === 'ipwhois') {
          if (!json.success) throw new Error(json.message);
          newData = {
            ip: json.ip,
            city: json.city,
            region: json.region,
            country_name: json.country,
            org: json.connection?.isp || json.connection?.org || 'Unknown'
          };
        } else if (source.type === 'db-ip') {
          newData = {
            ip: json.ipAddress,
            city: json.city,
            region: json.region, // Often abbreviated
            country_name: json.countryName,
            org: 'Unknown (DB-IP)'
          };
        }

        if (newData) {
          setData(newData);
          setSourceUsed(source.type);
          setLoading(false);
          return; // Success, exit loop
        }

      } catch (e) {
        console.warn(`Source ${source.url} failed:`, e);
        // Continue to next source
      }
    }

    // If loop finishes without returning
    setError("Failed to fetch IP details. Please check your internet connection or disable AdBlock.");
    setLoading(false);
  };

  useEffect(() => {
    fetchIp();
  }, []);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 gap-4">
        <div>
           <h2 className="text-xl md:text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <Activity className="w-6 h-6" />
            Connection Status
          </h2>
          <p className="text-slate-400 mt-1 text-sm">Verifying your current exit node visibility.</p>
        </div>
        <button 
          onClick={fetchIp}
          className="flex items-center justify-center gap-2 text-sm bg-slate-800 hover:bg-slate-700 text-cyan-400 px-4 py-2 rounded-lg border border-slate-700 transition-colors w-full md:w-auto"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh Status
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Main IP Card */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group min-h-[200px]">
          <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Globe className={`w-12 h-12 md:w-16 md:h-16 mb-4 ${loading ? 'text-slate-600 animate-pulse' : 'text-cyan-400'}`} />
          <h3 className="text-slate-400 text-xs md:text-sm font-mono mb-2 uppercase tracking-widest">Public IP Address</h3>
          
          <div className="text-2xl md:text-3xl font-bold text-white font-mono break-all px-2">
            {loading ? "Scanning..." : error ? "Error" : data?.ip || "Unavailable"}
          </div>
          
          {data?.org && (
            <div className="mt-2 text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
              {data.org}
            </div>
          )}
           {error && (
            <div className="mt-4 text-xs text-red-400 bg-red-950/30 px-3 py-2 rounded border border-red-500/20 flex items-center gap-2">
              <AlertTriangle size={12} />
              {error}
            </div>
          )}
        </div>

        {/* Location Info */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 flex items-start gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-lg shrink-0">
              <MapPin className="text-indigo-400 w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h4 className="text-slate-300 font-semibold mb-1 text-sm md:text-base">Detected Location</h4>
              {loading ? (
                <div className="h-6 w-32 bg-slate-700 rounded animate-pulse" />
              ) : error ? (
                <p className="text-slate-500 italic text-sm">Unknown</p>
              ) : (
                <p className="text-lg md:text-xl text-white font-medium">
                  {data?.city || 'Unknown City'}, {data?.country_name || 'Unknown Country'}
                </p>
              )}
              {!error && !loading && data && <p className="text-xs text-slate-500 mt-1">Region: {data.region || 'N/A'}</p>}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 flex items-start gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-lg shrink-0">
              <Wifi className="text-emerald-400 w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h4 className="text-slate-300 font-semibold mb-1 text-sm md:text-base">Network Analysis</h4>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                {loading ? "Analyzing routing..." : error ? "Unable to analyze connection." : (
                  data?.country_name === 'Indonesia' 
                  ? "✅ Great! You appear to be in Indonesia. Your chain proxy is working correctly." 
                  : "⚠️ Warning: You are NOT appearing as Indonesia. Check your Shadowrocket settings or verify the node status."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {!loading && !error && (
         <div className="mt-4 text-center">
            <span className="text-[10px] text-slate-600">Verified via {sourceUsed}</span>
         </div>
      )}
    </div>
  );
};

export default IpDashboard;