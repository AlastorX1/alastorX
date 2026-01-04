
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { GeminiService } from '../services/geminiService';

const data = [
  { name: 'Lun', sales: 4000, profit: 2400 },
  { name: 'Mar', sales: 3000, profit: 1398 },
  { name: 'Mer', sales: 2000, profit: 9800 },
  { name: 'Jeu', sales: 2780, profit: 3908 },
  { name: 'Ven', sales: 1890, profit: 4800 },
  { name: 'Sam', sales: 2390, profit: 3800 },
  { name: 'Dim', sales: 3490, profit: 4300 },
];

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>("Analyse en cours...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      const result = await GeminiService.getStrategicInsights(data);
      setInsight(result);
      setLoading(false);
    };
    fetchInsight();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analyses de la Boutique</h1>
        <div className="flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            ↑ 12% ce mois-ci
          </span>
        </div>
      </div>

      {/* IA INSIGHTS BLOCK */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex items-start gap-4">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest opacity-80 mb-1">Conseils Stratégiques IA</h3>
            <p className="text-lg font-medium leading-relaxed">
              {loading ? "Génération des conseils en temps réel..." : insight}
            </p>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
          <svg className="w-40 h-40" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="currentColor"/></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Chiffre d'Affaires</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">$24,560</p>
          <div className="mt-4 h-2 w-full bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-indigo-600 w-3/4"></div></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Commandes Totales</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">1,204</p>
          <div className="mt-4 h-2 w-full bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 w-1/2"></div></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Profit Net</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">$8,230</p>
          <div className="mt-4 h-2 w-full bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-1/3"></div></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6">Croissance des Revenus</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="sales" stroke="#4f46e5" fill="#818cf8" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6">Profit Journalier</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
