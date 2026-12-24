import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Save, Bell, Shield, Database, Server, Loader2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function Settings() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: 'Modifications enregistrées',
        description: 'Les paramètres système ont été mis à jour avec succès.',
        type: 'success'
      });
    }, 1000);
  };

  const handleMenuClick = (menu: string) => {
    toast({
      title: 'Navigation',
      description: `Ouverture de la section: ${menu}`,
      type: 'info'
    });
  };

  const toggleCache = () => {
    toast({
      title: 'Paramètre mis à jour',
      description: 'Modification de l\'état du cache appliquée.',
      type: 'success'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Paramètres du Système</h2>
          <p className="text-sm text-slate-500">Configuration générale de l'application monétique CPA.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full flex items-center space-x-3 bg-white hover:bg-slate-50 border border-transparent shadow-sm p-3 rounded-lg text-left text-slate-900 font-medium transition-all shadow-[0_0_0_2px_#3b82f6] border-slate-200">
            <Database className="h-5 w-5 text-blue-600" />
            <span>Base de données Centrale</span>
          </button>
          <button onClick={() => handleMenuClick('Alertes & Notifications')} className="w-full flex items-center space-x-3 hover:bg-slate-50 border border-transparent hover:border-slate-200 p-3 rounded-lg text-left text-slate-600 font-medium transition-all">
            <Bell className="h-5 w-5 text-slate-400" />
            <span>Alertes & Notifications</span>
          </button>
          <button onClick={() => handleMenuClick('Règles de Sécurité')} className="w-full flex items-center space-x-3 hover:bg-slate-50 border border-transparent hover:border-slate-200 p-3 rounded-lg text-left text-slate-600 font-medium transition-all">
            <Shield className="h-5 w-5 text-slate-400" />
            <span>Règles de Sécurité</span>
          </button>
          <button onClick={() => handleMenuClick('Connectivité SATIM')} className="w-full flex items-center space-x-3 hover:bg-slate-50 border border-transparent hover:border-slate-200 p-3 rounded-lg text-left text-slate-600 font-medium transition-all">
            <Server className="h-5 w-5 text-slate-400" />
            <span>Connectivité SATIM</span>
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Configuration de la Base de Données</CardTitle>
              <CardDescription>Paramètres de synchronisation avec Oracle 19 C.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Hôte de la Base de Données</label>
                  <input type="text" defaultValue="oracle-cpa.interne.dz" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none font-mono" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Port</label>
                  <input type="text" defaultValue="1521" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none font-mono" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Service Name / SID</label>
                <input type="text" defaultValue="CPAMONPROD" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none font-mono" />
              </div>
              <hr className="border-slate-200 my-4" />
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Intervalle de Synchronisation (Cron)</label>
                <select className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
                  <option>Temps Réel (WebSockets & Queues)</option>
                  <option>Toutes les 5 minutes</option>
                  <option>Toutes les heures</option>
                  <option>Traitement par Lots (Fin de journée)</option>
                </select>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Statistiques en Cache</CardTitle>
              <CardDescription>Optimisation de la génération des tableaux de bord.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-900">Activer le Cache Redis</h4>
                  <p className="text-sm text-slate-500">Mettre en cache les requêtes lourdes d'agrégation historique.</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input onChange={toggleCache} type="checkbox" defaultChecked name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-blue-600 transition-transform duration-200 ease-in-out translate-x-4" />
                  <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-blue-600 cursor-pointer"></label>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-blue-800 text-sm">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <p>La connexion avec l'infrastructure monétique SATIM est actuellement stable avec un temps de réponse moyen de 124ms.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
