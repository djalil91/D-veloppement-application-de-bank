import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { CPALogo } from '../components/ui/CPALogo';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      toast({
        title: 'Connexion réussie',
        description: 'Bienvenue dans le tableau de bord.',
        type: 'success'
      });
      navigate('/');
    } else {
      setError('Identifiant ou mot de passe incorrect (Utilisez: admin / admin)');
      toast({
        title: 'Erreur',
        description: 'Identifiant ou mot de passe incorrect.',
        type: 'error'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <CPALogo className="h-16 mb-4" showText={false} />
          <h2 className="text-2xl font-bold text-center text-[#005A9C]">Crédit Populaire d'Algérie</h2>
          <p className="text-sm text-slate-500 mt-1">Plateforme Monétique Sécurisée</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
              {error}
            </div>
          )}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Nom d'utilisateur</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full bg-white border border-slate-300 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md px-3 py-2 text-sm text-slate-900 transition-all outline-none"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Mot de passe</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin"
              className="w-full bg-white border border-slate-300 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md px-3 py-2 text-sm text-slate-900 transition-all outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors mt-6"
          >
            Se connecter
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-slate-400">
          <p>Indice: utilisez <strong>admin</strong> comme identifiant et mot de passe.</p>
        </div>
      </div>
    </div>
  );
}
