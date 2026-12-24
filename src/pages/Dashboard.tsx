import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { CreditCard, Activity, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { useToast } from '../hooks/use-toast';

// ... (keep constants the same)
const transactionData = [
  { name: 'Jan', volume: 4000, value: 2400 },
  { name: 'Fév', volume: 3000, value: 1398 },
  { name: 'Mar', volume: 2000, value: 9800 },
  { name: 'Avr', volume: 2780, value: 3908 },
  { name: 'Mai', volume: 1890, value: 4800 },
  { name: 'Juin', volume: 2390, value: 3800 },
  { name: 'Juil', volume: 3490, value: 4300 },
];

const cardsStatusData = [
  { name: 'Actives', value: 450000, color: '#3b82f6' }, // blue-500
  { name: 'Inactives', value: 35000, color: '#94a3b8' }, // slate-400
  { name: 'Bloquées', value: 12000, color: '#ef4444' }, // red-500
];

const StatCard = ({ title, value, change, isPositive, icon: Icon, description }: any) => (
  // ... (keep same)
  <Card>
    <CardContent className="p-6">
      <div className="flex items-center justify-between space-y-0 pb-2">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <span className="h-4 w-4 text-slate-400">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <p className="text-xs flex items-center mt-1">
          <span className={`inline-flex items-center ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {isPositive ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
            {change}
          </span>
          <span className="text-slate-500 ml-1">{description}</span>
        </p>
      </div>
    </CardContent>
  </Card>
);

export function Dashboard() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: 'Rapport généré',
        description: 'Le rapport consolidé a été téléchargé avec succès.',
        type: 'success'
      });
    }, 1500);
  };

  const handleTimeRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    toast({
      title: 'Période modifiée',
      description: `Affichage des données pour : ${e.target.value}`,
      type: 'info'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Tableau de Bord Monétique</h2>
          <p className="text-sm text-slate-500">Aperçu général de l'activité monétique CPA.</p>
        </div>
        <div className="flex space-x-2">
          <select 
            onChange={handleTimeRangeChange}
            className="bg-white border border-slate-300 text-slate-700 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none"
          >
            <option>Aujourd'hui</option>
            <option>7 derniers jours</option>
            <option>30 derniers jours</option>
            <option>Cette année</option>
          </select>
          <button 
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="flex items-center justify-center min-w-[140px] bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            {isGenerating ? 'Génération...' : 'Générer Rapport'}
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Nouvelles Commandes" 
          value="1,245" 
          change="+12.5%" 
          isPositive={true} 
          icon={CreditCard} 
          description="vs mois dernier" 
        />
        <StatCard 
          title="Résiliations Cartes" 
          value="89" 
          change="-2.1%" 
          isPositive={true} 
          icon={AlertTriangle} 
          description="vs mois dernier" 
        />
        <StatCard 
          title="Nombre de Cartes Actives" 
          value="450,000" 
          change="+1.1%" 
          isPositive={true} 
          icon={Activity} 
          description="vs mois dernier" 
        />
        <StatCard 
          title="Volume Transactions" 
          value="1.2M" 
          change="+8.2%" 
          isPositive={true} 
          icon={TrendingUp} 
          description="vs mois dernier" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg text-slate-800">Évolution des Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={transactionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg text-slate-800">Statut des Cartes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex flex-col justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cardsStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {cardsStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => new Intl.NumberFormat('fr-DZ').format(value)}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Récents incidents ou tableaux rapides */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Dernières Transactions Suspectes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-y border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-medium">ID Transaction</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Carte</th>
                  <th className="px-4 py-3 font-medium">Montant</th>
                  <th className="px-4 py-3 font-medium">Terminal/TPE</th>
                  <th className="px-4 py-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'TX-98234', date: '16/04/2026 14:23', card: '**** **** **** 4590', amount: '125,000 DZD', pos: 'TPE-ALGER-01', status: 'Bloquée', statusColor: 'bg-red-100 text-red-800' },
                  { id: 'TX-98235', date: '16/04/2026 13:45', card: '**** **** **** 8821', amount: '45,000 DZD', pos: 'DAB-ORAN-12', status: 'À vérifier', statusColor: 'bg-amber-100 text-amber-800' },
                  { id: 'TX-98236', date: '16/04/2026 11:10', card: '**** **** **** 3341', amount: '210,000 DZD', pos: 'E-COMMERCE', status: 'À vérifier', statusColor: 'bg-amber-100 text-amber-800' },
                  { id: 'TX-98237', date: '16/04/2026 09:30', card: '**** **** **** 1198', amount: '12,500 DZD', pos: 'TPE-ANNABA-04', status: 'Bloquée', statusColor: 'bg-red-100 text-red-800' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{row.id}</td>
                    <td className="px-4 py-3 text-slate-500">{row.date}</td>
                    <td className="px-4 py-3 text-slate-600">{row.card}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.amount}</td>
                    <td className="px-4 py-3 text-slate-500">{row.pos}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${row.statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
