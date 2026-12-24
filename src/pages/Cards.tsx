import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { CreditCard, Search, Filter, Plus, MoreVertical } from 'lucide-react';
import { Modal } from '../components/ui/modal';
import { useToast } from '../hooks/use-toast';

export function Cards() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/cards')
      .then(res => res.json())
      .then(data => setCards(data))
      .catch(console.error);
  }, []);

  const filteredCards = cards.filter(card => 
    card.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.number.includes(searchQuery)
  );

  const handleCardOptions = () => {
    toast({
      title: 'Options de la carte',
      description: 'Ouverture du menu contextuel (Bloquer, Renouveler, etc.)',
      type: 'info'
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const type = formData.get('type') as string;
    const client = formData.get('client') as string;

    const newCard = {
      id: `NEW-${Math.floor(Math.random() * 9000 + 1000)}`,
      type: type === 'visa-business' ? 'Visa Business' : type === 'cib-gold' ? 'CIB Gold' : type === 'mastercard' ? 'Mastercard' : 'CIB Classique',
      number: `**** **** **** ${Math.floor(Math.random() * 9000 + 1000)}`,
      client: client,
      issueDate: new Date().toLocaleDateString('fr-FR'),
      status: 'En fabrication',
      expiry: '12/29',
      limits: '250,000 DZD / mois'
    };

    fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCard)
    }).then(() => {
      setCards([newCard, ...cards]);
      setIsModalOpen(false);
      toast({
        title: 'Commande validée',
        description: 'La nouvelle carte a été enregistrée en base SQLite.',
        type: 'success'
      });
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Gestion des Cartes</h2>
          <p className="text-sm text-slate-500">Gérez le parc de cartes bancaires (CIB, Visa, Mastercard).</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Nouvelle Carte</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Cartes Actives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">450,000</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Cartes Bloquées/Opposition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 text-red-600">12,024</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">En Cours de Fabrication</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 text-blue-600">1,245</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="N° Carte, Client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md pl-9 pr-4 py-2 text-sm text-slate-900 transition-all outline-none"
              />
            </div>
            <div className="flex space-x-2 w-full md:w-auto">
              <button onClick={() => toast({title: 'Filtres', description: 'Application des filtres...', type: 'info'})} className="flex items-center space-x-2 bg-slate-50 border border-slate-300 text-slate-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Tous les filtres</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-4 font-medium">Référence</th>
                  <th className="px-6 py-4 font-medium">Numéro</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Date d'expiration</th>
                  <th className="px-6 py-4 font-medium">Statut</th>
                  <th className="px-6 py-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCards.length > 0 ? filteredCards.map((card, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{card.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{card.number}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center space-x-2">
                        <CreditCard className="h-4 w-4 text-slate-400" />
                        <span>{card.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{card.client}</td>
                    <td className="px-6 py-4 text-slate-500">{card.expiry}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        card.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 
                        card.status === 'Bloquée' ? 'bg-red-100 text-red-800' :
                        card.status === 'En fabrication' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {card.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={handleCardOptions} className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                      Aucune carte trouvée pour cette recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Commander une nouvelle carte">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Type de carte</label>
            <select name="type" required className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
              <option value="">Sélectionner un type</option>
              <option value="cib-classique">CIB Classique</option>
              <option value="cib-gold">CIB Gold</option>
              <option value="visa-business">Visa Business</option>
              <option value="mastercard">Mastercard</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Identifiant du client / N° Compte</label>
            <input required name="accountId" type="text" placeholder="Ex: 00400123456" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Nom complet ou Raison Sociale</label>
            <input required name="client" type="text" placeholder="Ex: EURL Tech Solutions" className="w-full bg-slate-50 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Agence de rattachement</label>
            <select required className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
              <option value="">Sélectionnez l'agence</option>
              <option value="120">Agence Alger Centre (120)</option>
              <option value="121">Agence Oran (121)</option>
              <option value="122">Agence Constantine (122)</option>
            </select>
          </div>
          
          <div className="pt-4 flex justify-end space-x-2">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
              Annuler
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              Valider la commande
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
