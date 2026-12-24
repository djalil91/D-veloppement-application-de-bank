import { CreditCard, LayoutDashboard, FileText, Settings, Activity, ShieldAlert, Users, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useToast } from '../../hooks/use-toast';
import { useAuth } from '../../context/AuthContext';
import { CPALogo } from '../ui/CPALogo';

const navigation = [
  { name: 'Tableau de Bord', href: '/', icon: LayoutDashboard },
  { name: 'Transactions', href: '/transactions', icon: Activity },
  { name: 'Cartes Bancaires', href: '/cards', icon: CreditCard },
  { name: 'Fraude & Alertes', href: '/fraud', icon: ShieldAlert },
  { name: 'Rapports & Stats', href: '/reports', icon: FileText },
  { name: 'Utilisateurs', href: '/users', icon: Users },
  { name: 'Paramètres', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const { toast } = useToast();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast({
      title: 'Déconnexion',
      description: 'Vous avez été déconnecté avec succès.',
      type: 'success'
    });
  };

  return (
    <div className="flex h-full w-64 flex-col border-r border-slate-200 bg-slate-50 shrink-0">
      <div className="flex h-20 items-center border-b border-slate-200 px-4 bg-white shrink-0">
        <CPALogo className="h-10" />
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                isActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-200 hover:text-slate-900'
              )
            }
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-200 shrink-0">
        <button onClick={handleLogout} className="flex w-full items-center px-3 py-2 text-sm font-medium text-slate-700 rounded-md hover:bg-slate-200 hover:text-slate-900 transition-colors">
          <LogOut className="mr-3 h-5 w-5" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
