
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell 
} from 'recharts';

const rawMaterialData = [
  { name: 'Graphene Polymer', level: 85, status: 'Healthy' },
  { name: 'Conductive Ink', level: 42, status: 'Warning' },
  { name: 'Silica Substrate', level: 12, status: 'Critical' },
  { name: 'Cobalt Essence', level: 65, status: 'Healthy' },
  { name: 'Titanium Shells', level: 30, status: 'Warning' },
];

const profitData = [
  { month: 'Jan', profit: 12400 },
  { month: 'Feb', profit: 15800 },
  { month: 'Mar', profit: 14200 },
  { month: 'Apr', profit: 19000 },
  { month: 'May', profit: 24000 },
  { month: 'Jun', profit: 22000 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fadeIn">
      {/* Top row metrics */}
      <div className="md:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Current Profit Margin" value="+24.8%" trend="up" color="emerald" />
        <MetricCard title="Supply Health Score" value="82/100" trend="up" color="sky" />
        <MetricCard title="Active Shipments" value="14" trend="neutral" color="amber" />
        <MetricCard title="Avg Lead Time" value="3.2 Days" trend="down" color="blue" />
      </div>

      {/* Raw Materials Chart */}
      <div className="md:col-span-7 glass-morphism rounded-2xl p-6 border border-sky-900/30">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-orbitron text-sky-100 flex items-center">
            <i className="fas fa-boxes-stacked mr-3 text-sky-400"></i>
            Raw Material Availability (%)
          </h2>
          <span className="text-xs text-sky-400/60">Live Inventory Update</span>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rawMaterialData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={120} 
                stroke="#64748b" 
                fontSize={12} 
                tick={{ fill: '#94a3b8' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                itemStyle={{ color: '#38bdf8' }}
              />
              <Bar dataKey="level" radius={[0, 4, 4, 0]}>
                {rawMaterialData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.level < 20 ? '#ef4444' : entry.level < 50 ? '#f59e0b' : '#38bdf8'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Profit Trend */}
      <div className="md:col-span-5 glass-morphism rounded-2xl p-6 border border-sky-900/30">
        <h2 className="text-lg font-orbitron text-sky-100 mb-6 flex items-center">
          <i className="fas fa-chart-line mr-3 text-emerald-400"></i>
          Net Revenue Pulse
        </h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={profitData}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
              />
              <Area 
                type="monotone" 
                dataKey="profit" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorProfit)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Shipping Schedule */}
      <div className="md:col-span-12 glass-morphism rounded-2xl p-6 border border-sky-900/30">
        <h2 className="text-lg font-orbitron text-sky-100 mb-6 flex items-center">
          <i className="fas fa-truck-fast mr-3 text-sky-400"></i>
          Upcoming Logistics Queue
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-sky-400/50 text-xs uppercase tracking-widest border-b border-sky-900/50">
                <th className="pb-3 px-4">Shipment ID</th>
                <th className="pb-3 px-4">Payload</th>
                <th className="pb-3 px-4">Origin</th>
                <th className="pb-3 px-4">ETA</th>
                <th className="pb-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <ShipmentRow id="PG-8821" load="Graphene Catalyst" from="Singapore" eta="In 14 Hours" status="In Transit" />
              <ShipmentRow id="PG-8940" load="Lithium Ion Packs" from="Berlin" eta="In 2 Days" status="Processing" />
              <ShipmentRow id="PG-9011" load="Rare Earth Magnets" from="Shenzhen" eta="In 5 Days" status="Queued" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string; value: string; trend: string; color: string }> = ({ title, value, trend, color }) => (
  <div className="glass-morphism rounded-xl p-4 border border-sky-900/30 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-16 h-16 bg-${color}-500/10 blur-2xl group-hover:bg-${color}-500/20 transition-all duration-500`}></div>
    <p className="text-xs text-sky-400/60 uppercase tracking-wide font-medium">{title}</p>
    <div className="mt-2 flex items-end justify-between">
      <h3 className="text-2xl font-orbitron font-bold text-sky-100">{value}</h3>
      <span className={`text-xs ${trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-sky-400'} flex items-center`}>
        {trend === 'up' ? <i className="fas fa-arrow-trend-up mr-1"></i> : trend === 'down' ? <i className="fas fa-arrow-trend-down mr-1"></i> : <i className="fas fa-minus mr-1"></i>}
        {trend !== 'neutral' && '12%'}
      </span>
    </div>
  </div>
);

const ShipmentRow: React.FC<{ id: string; load: string; from: string; eta: string; status: string }> = ({ id, load, from, eta, status }) => (
  <tr className="border-b border-sky-900/20 hover:bg-sky-500/5 transition-colors group">
    <td className="py-4 px-4 font-mono text-sky-400">{id}</td>
    <td className="py-4 px-4 text-sky-100 font-medium">{load}</td>
    <td className="py-4 px-4 text-slate-400">{from}</td>
    <td className="py-4 px-4 text-sky-300 font-bold">{eta}</td>
    <td className="py-4 px-4">
      <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-tighter ${
        status === 'In Transit' ? 'bg-sky-500/20 text-sky-400' : status === 'Processing' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700/50 text-slate-400'
      }`}>
        {status}
      </span>
    </td>
  </tr>
);

export default Dashboard;
