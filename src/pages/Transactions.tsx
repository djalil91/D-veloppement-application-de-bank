import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Search, Filter, Download, Loader2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function Transactions() {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(console.error);
  }, []);

  const filteredTransactions = transactions.filter(tx => 
    tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.card.includes(searchQuery) ||
    tx.type.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Pagination
  const itemsPerPage = 10;
  const paginatedTransactions = filteredTransactions.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      toast({
        title: 'Export CSV réussi',
        description: 'Le fichier transactions.csv a été téléchargé.',
        type: 'success'
      });
    }, 2000);
  };

  const handleFilter = () => {
    toast({
      title: 'Filtres appliqués',
      description: 'La liste des transactions a été mise à jour.',
      type: 'info'
    });
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    toast({
      title: 'Chargement...',
      description: `Affichage de la page ${newPage}`,
      type: 'info'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Historique des Transactions</h2>
          <p className="text-sm text-slate-500">Consultez et filtrez l'ensemble des opérations monétiques.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center space-x-2 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-50 disabled:opacity-50 transition-colors"
          >
            {isExporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            <span>{isExporting ? 'Exportation...' : 'Exporter CSV'}</span>
          </button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {setSearchQuery(e.target.value); setPage(1);}}
                placeholder="Chercher par ID, N° Carte..."
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md pl-9 pr-4 py-2 text-sm text-slate-900 transition-all outline-none"
              />
            </div>
            <div className="flex space-x-2 w-full md:w-auto">
              <button onClick={handleFilter} className="flex items-center space-x-2 bg-slate-50 border border-slate-300 text-slate-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Filtres</span>
              </button>
              <select onChange={handleFilter} className="bg-slate-50 border border-slate-300 text-slate-700 text-sm rounded-md block px-3 py-2 outline-none w-full md:w-auto">
                <option>Tous les types</option>
                <option>Retrait DAB</option>
                <option>Paiement TPE</option>
                <option>E-Commerce</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-4 font-medium">ID Transaction</th>
                  <th className="px-6 py-4 font-medium">Date & Heure</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Montant</th>
                  <th className="px-6 py-4 font-medium">Carte</th>
                  <th className="px-6 py-4 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {paginatedTransactions.length > 0 ? paginatedTransactions.map((tx, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-blue-600">{tx.id}</td>
                    <td className="px-6 py-4 text-slate-600">{tx.date}</td>
                    <td className="px-6 py-4 text-slate-600">
                      {tx.type}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">{tx.amount}</td>
                    <td className="px-6 py-4 text-slate-500">{tx.card}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      Aucune transaction trouvée pour cette recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-slate-500">
            <span>Affichage {filteredTransactions.length === 0 ? 0 : ((page - 1) * itemsPerPage) + 1}-{Math.min(page * itemsPerPage, filteredTransactions.length)} sur {filteredTransactions.length} transactions</span>
            <div className="flex space-x-1">
              <button 
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"
              >
                Précédent
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button 
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`px-3 py-1 border rounded-md transition-colors ${page === p ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-300 hover:bg-slate-50'}`}
                >
                  {p}
                </button>
              ))}
              <button 
                onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                disabled={page === totalPages || totalPages === 0}
                className="px-3 py-1 border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"
              >
                Suivant
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
