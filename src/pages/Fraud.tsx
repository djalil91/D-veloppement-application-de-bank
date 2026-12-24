import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ShieldAlert, AlertTriangle, CheckCircle, Search, Filter } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function Fraud() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/alerts')
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(console.error);
  }, []);

  const filteredAlerts = alerts.filter(alert => 
    alert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.card.includes(searchQuery) ||
    alert.rule.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAnalyze = (id: string) => {
    toast({
      title: 'Analyse en cours',
      description: `Ouverture du dossier d'investigation pour l'alerte ${id}`,
      type: 'info'
    });
  };

  const handleFilter = () => {
    toast({
      title: 'Filtre appliqué',
      description: `Mise à jour de la liste selon le niveau de risque.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Vigilance & Anti-Fraude</h2>
          <p className="text-sm text-slate-500">Supervision des alertes de sécurité et opérations suspectes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-red-100 p-3 rounded-full">
                <ShieldAlert className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Alertes Critiques</p>
                <div className="text-2xl font-bold text-slate-900">24</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">À vérifier</p>
                <div className="text-2xl font-bold text-slate-900">89</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-emerald-100 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Résolues (24h)</p>
                <div className="text-2xl font-bold text-slate-900">156</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Registre des Alertes de Sécurité</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4 border-b border-t border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50/50">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="ID Alerte, N° Carte..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 rounded-md pl-9 pr-4 py-2 text-sm text-slate-900 transition-all outline-none"
              />
            </div>
            <div className="flex space-x-2 w-full md:w-auto">
              <button onClick={handleFilter} className="flex items-center space-x-2 bg-white border border-slate-300 text-slate-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Niveau de Risque</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-medium">ID Alerte</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Règle violée</th>
                  <th className="px-6 py-4 font-medium">Carte</th>
                  <th className="px-6 py-4 font-medium">Lieu/Terminal</th>
                  <th className="px-6 py-4 font-medium">Montant</th>
                  <th className="px-6 py-4 font-medium">Risque</th>
                  <th className="px-6 py-4 font-medium">Statut interne</th>
                  <th className="px-6 py-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAlerts.length > 0 ? filteredAlerts.map((alert, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{alert.id}</td>
                    <td className="px-6 py-4 text-slate-500">{alert.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{alert.rule}</td>
                    <td className="px-6 py-4 text-slate-600">{alert.card}</td>
                    <td className="px-6 py-4 text-slate-500">{alert.location}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{alert.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${alert.riskColor}`}>
                        {alert.risk}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{alert.status}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleAnalyze(alert.id)} className="text-blue-600 hover:underline font-medium">Analyser</button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={9} className="px-6 py-8 text-center text-slate-500">
                      Aucune alerte trouvée pour cette recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
