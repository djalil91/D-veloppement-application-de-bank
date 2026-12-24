import React from 'react';
import { Search, Bell } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

export function Header() {
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Recherche lancée',
      description: 'Analyse des données en cours...',
      type: 'info'
    });
  };

  const handleNotifications = () => {
    toast({
      title: 'Notifications',
      description: 'Vous avez 3 nouvelles alertes de sécurité.',
      type: 'info'
    });
  };

  const handleProfile = () => {
    toast({
      title: 'Profil Utilisateur',
      description: 'Accès aux paramètres du profil AD.',
      type: 'info'
    });
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shrink-0">
      <div className="flex items-center flex-1">
        <form className="w-full max-w-md relative" onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="search"
              placeholder="Rechercher une transaction, carte..."
              className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md pl-9 pr-4 py-2 text-sm text-slate-900 transition-all outline-none"
            />
          </div>
        </form>
      </div>
      
      <div className="flex items-center space-x-4">
        <button onClick={handleNotifications} className="relative text-slate-500 hover:text-slate-700 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        <button onClick={handleProfile} className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm hover:ring-2 ring-blue-200 transition-all">
          AD
        </button>
      </div>
    </header>
  );
}
