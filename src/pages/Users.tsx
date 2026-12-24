import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Users as UsersIcon, UserPlus, Search, Shield, MoreVertical } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Modal } from '../components/ui/modal';

export function Users() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(console.error);
  }, []);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const roleValue = formData.get('role') as string;

    const roleMap: Record<string, string> = {
      'admin': 'Administrateur',
      'analyst': 'Analyste Fraude',
      'manager': 'Superviseur',
      'viewer': 'Consultation'
    };

    const updatedUser = {
      ...editingUser,
      name: `${firstName} ${lastName}`,
      role: roleMap[roleValue] || 'Consultation'
    };

    fetch(`/api/users/${editingUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: updatedUser.name, role: updatedUser.role })
    }).then(() => {
      setUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
      setIsEditModalOpen(false);
      toast({
        title: 'Utilisateur mis à jour',
        description: `Les informations de ${updatedUser.name} ont été enregistrées en base locale SQLite.`,
        type: 'success'
      });
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const roleValue = formData.get('role') as string;

    const roleMap: Record<string, string> = {
      'admin': 'Administrateur',
      'analyst': 'Analyste Fraude',
      'manager': 'Superviseur',
      'viewer': 'Consultation'
    };

    const newUser = {
      id: Math.random().toString(),
      name: `${firstName} ${lastName}`,
      email: email,
      role: roleMap[roleValue] || 'Consultation',
      lastLogin: 'Jamais',
      status: 'En attente',
      color: 'bg-amber-100 text-amber-800'
    };

    fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    }).then(() => {
      setUsers([newUser, ...users]);
      setIsModalOpen(false);
      toast({
        title: 'Utilisateur ajouté',
        description: 'Le nouvel utilisateur a été inséré dans la base SQLite.',
        type: 'success'
      });
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Utilisateurs & Accès</h2>
          <p className="text-sm text-slate-500">Gestion des habilitations de l'application monétique.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          <UserPlus className="h-4 w-4" />
          <span>Ajouter un utilisateur</span>
        </button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Rechercher par nom, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md pl-9 pr-4 py-2 text-sm text-slate-900 transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-4 font-medium">Affectation</th>
                  <th className="px-6 py-4 font-medium">Contact</th>
                  <th className="px-6 py-4 font-medium">Rôle Système</th>
                  <th className="px-6 py-4 font-medium">Dernier accès</th>
                  <th className="px-6 py-4 font-medium">Statut</th>
                  <th className="px-6 py-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredUsers.length > 0 ? filteredUsers.map((user, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-xs mr-3">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="font-medium text-slate-900">{user.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{user.email}</td>
                    <td className="px-6 py-4 text-slate-700">
                      <div className="flex items-center space-x-1.5">
                        <Shield className="h-4 w-4 text-slate-400" />
                        <span>{user.role}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{user.lastLogin}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${user.color}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleEdit(user)} className="text-blue-600 hover:text-blue-800 font-medium p-1 rounded-md hover:bg-blue-50 transition-colors">
                        Modifier
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      Aucun utilisateur trouvé pour cette recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter un utilisateur">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Prénom</label>
              <input name="firstName" required type="text" placeholder="Ex: Karim" className="w-full bg-white border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Nom</label>
              <input name="lastName" required type="text" placeholder="Ex: Benali" className="w-full bg-white border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Email professionnel CPA</label>
            <input name="email" required type="email" placeholder="k.benali@cpa-bank.dz" className="w-full bg-white border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Rôle d'accès</label>
            <select required name="role" className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
              <option value="">Sélectionner un rôle</option>
              <option value="admin">Administrateur</option>
              <option value="analyst">Analyste Fraude</option>
              <option value="manager">Superviseur des Agences</option>
              <option value="viewer">Agent de Consultation</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">Détermine le niveau d'accès aux rapports et données clients.</p>
          </div>
          
          <div className="pt-4 flex justify-end space-x-2 border-t border-slate-200 mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
              Annuler
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              Envoyer l'invitation
            </button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Modifier un utilisateur">
        {editingUser && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Prénom</label>
                <input name="firstName" required type="text" defaultValue={editingUser.name.split(' ')[0]} className="w-full bg-white border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Nom</label>
                <input name="lastName" required type="text" defaultValue={editingUser.name.split(' ').slice(1).join(' ')} className="w-full bg-white border border-slate-300 focus:ring-blue-500 focus:border-blue-500 rounded-md px-3 py-2 text-sm outline-none" />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Email professionnel CPA</label>
              <input name="email" required type="email" defaultValue={editingUser.email} disabled className="w-full bg-slate-100 border border-slate-300 text-slate-500 rounded-md px-3 py-2 text-sm outline-none cursor-not-allowed" />
              <p className="text-xs text-slate-500 mt-1">L'email ne peut pas être modifié.</p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Rôle d'accès</label>
              <select name="role" required defaultValue={
                editingUser.role === 'Administrateur' ? 'admin' :
                editingUser.role === 'Analyste Fraude' ? 'analyst' :
                editingUser.role === 'Superviseur' ? 'manager' : 'viewer'
              } className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none">
                <option value="admin">Administrateur</option>
                <option value="analyst">Analyste Fraude</option>
                <option value="manager">Superviseur des Agences</option>
                <option value="viewer">Agent de Consultation</option>
              </select>
            </div>
            
            <div className="pt-4 flex justify-end space-x-2 border-t border-slate-200 mt-6">
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                Annuler
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                Enregistrer les modifications
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
