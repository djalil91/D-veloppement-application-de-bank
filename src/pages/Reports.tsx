import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { FileText, Download, Calendar, BarChart2, FileSpreadsheet, Loader2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function Reports() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const pastReports = [
    { title: 'Synthèse Mensuelle - Mars 2026', date: '01/04/2026', type: 'PDF' },
    { title: 'Extraction Transactions TPE', date: '28/03/2026', type: 'Excel' },
    { title: 'Bilan Trimestriel Q1 2026', date: '25/03/2026', type: 'PDF' },
    { title: 'Analyse Fraudes & Incidents', date: '15/03/2026', type: 'Excel' },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: 'Exportation réussie',
        description: 'Le rapport a été généré et téléchargé avec succès.',
        type: 'success'
      });
    }, 2000);
  };

  const handleDownload = (title: string) => {
    toast({
      title: 'Téléchargement',
      description: `Début du téléchargement pour "${title}"...`,
      type: 'info'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Rapports & Éditions Statistiques</h2>
          <p className="text-sm text-slate-500">Générez des rapports détaillés pour le bilan interne ou la Banque Centrale.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Générateur de Rapports</CardTitle>
            <CardDescription>Critères de génération pour les données monétiques</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Type de rapport</label>
              <select className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
                <option>État d'activité du GAB/DAB</option>
                <option>Flux des transactions TPE</option>
                <option>Inventaire des cartes (Actives/Inactives)</option>
                <option>Bilan comptable interbancaire</option>
                <option>Rapport des alertes de fraude</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Date de début</label>
                <div className="relative">
                  <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                  <input type="date" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md pl-9 pr-3 py-2 text-sm outline-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Date de fin</label>
                <div className="relative">
                  <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                  <input type="date" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md pl-9 pr-3 py-2 text-sm outline-none" />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Format d'exportation</label>
              <div className="flex items-center space-x-4 pt-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="format" value="pdf" className="text-blue-600 focus:ring-blue-500 h-4 w-4" defaultChecked />
                  <span className="text-sm text-slate-700 flex items-center"><FileText className="h-4 w-4 mr-1 text-red-500"/> Document PDF</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="format" value="excel" className="text-blue-600 focus:ring-blue-500 h-4 w-4" />
                  <span className="text-sm text-slate-700 flex items-center"><FileSpreadsheet className="h-4 w-4 mr-1 text-emerald-600"/> Tableur CSV/Excel</span>
                </label>
              </div>
            </div>

            <div className="pt-4 flex space-x-3">
              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <BarChart2 className="w-4 h-4 mr-2" />} 
                {isGenerating ? 'Génération en cours...' : 'Générer'}
              </button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Derniers rapports générés</CardTitle>
            <CardDescription>Historique de vos dernières exportations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pastReports.map((report, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded flex-shrink-0 ${report.type === 'PDF' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                      {report.type === 'PDF' ? <FileText className="h-5 w-5" /> : <FileSpreadsheet className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{report.title}</p>
                      <p className="text-xs text-slate-500">{report.date} • Automatique</p>
                    </div>
                  </div>
                  <button onClick={() => handleDownload(report.title)} className="text-slate-400 hover:text-blue-600 transition-colors">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
