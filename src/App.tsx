/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
  });
  const [fieldErrors, setFieldErrors] = useState({
    name: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modal States
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3333/users');
      
      if (!response.ok) throw new Error('Erro ao buscar usuários');
      const data = await response.json();

      // Ensure data is an array
      setUsers(Array.isArray(data.users) ? data.users : []);
      setError(null);
    } catch (err) {
      console.error(err);
      toast.error('Falha ao carregar usuários. Verifique se a API está rodando.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validação em tempo real
    if (name === 'name') {
      const nameExists = users.some(user => user.name.toLowerCase() === value.toLowerCase());
      setFieldErrors(prev => ({
        ...prev,
        name: nameExists ? `O nome "${value}" já está em uso.` : ''
      }));
    }

    if (name === 'email') {
      const emailExists = users.some(user => user.email.toLowerCase() === value.toLowerCase());
      setFieldErrors(prev => ({
        ...prev,
        email: emailExists ? 'Este e-mail já está cadastrado.' : ''
      }));
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.warning('O campo Nome é obrigatório.');
      return false;
    }
    if (!formData.email.trim()) {
      toast.warning('O campo Email é obrigatório.');
      return false;
    }
    if (!formData.age) {
      toast.warning('O campo Idade é obrigatório.');
      return false;
    }
    if (fieldErrors.name || fieldErrors.email) {
      toast.error('Corrija os erros de validação antes de prosseguir.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:3333/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          age: Number(formData.age),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        console.log(data);
        const errorMessage =
          data?.errors?.name._errors[0] ||
          data?.error ||
          "Erro ao criar usuário";
        throw new Error(errorMessage);
      }

      toast.success("Usuário cadastrado com sucesso!");
      setFormData({ name: "", email: "", age: "" });
      setFieldErrors({ name: "", email: "" });
      fetchUsers(); // Refresh list
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Erro ao cadastrar usuário");
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      // Sempre busca todos os usuários para garantir dados atualizados
      const response = await fetch("http://localhost:3333/users");
      if (!response.ok) throw new Error("Erro ao buscar usuários");

      const data = await response.json();
      const allUsers = Array.isArray(data.users) ? data.users : [];

      if (!searchTerm) {
        setUsers(allUsers);
        setError(null);
        return;
      }

      // Filtra localmente pelo nome
      const filtered = allUsers.filter((user: User) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      if (filtered.length === 0) {
        setError("Nenhum usuário encontrado com esse nome.");
      } else {
        setError(null);
      }

      setUsers(filtered);
    } catch (err) {
      console.error(err);
      setError("Erro na busca.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Edit Logic
  const handleEditClick = (user: User) => {
    setEditingUser(user);
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      const response = await fetch(
        `http://localhost:3333/users/${editingUser.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: editingUser.name,
            email: editingUser.email,
            age: Number(editingUser.age),
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.errors?.map((err: any) => err.msg).join(", ") ||
            data?.error ||
            "Erro ao atualizar usuário"
        );
      }

      toast.success("Usuário atualizado com sucesso!");
      setEditingUser(null);
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Erro ao atualizar usuário");
    }
  };

  // Delete Logic
  const handleDeleteClick = (user: User) => {
    setDeletingUser(user);
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;

    try {
      const response = await fetch(
        `http://localhost:3333/users/${deletingUser.id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data?.errors?.map((err: any) => err.msg).join(", ") ||
            data?.error ||
            "Erro ao excluir usuário"
        );
      }

      toast.success("Usuário excluído com sucesso!");
      setDeletingUser(null);
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Erro ao excluir usuário");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans">
      <Toaster richColors position="top-right" />
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="text-center py-4">
          <h1 className="text-3xl font-bold text-gray-800">Gerenciamento de Usuários</h1>
        </header>

        {/* Form Section */}
        <section className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Novo Usuário</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    fieldErrors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Digite o nome"
                />
                {fieldErrors.name && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    fieldErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Digite o email"
                />
                {fieldErrors.email && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Idade</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Idade"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
              >
                Cadastrar
              </button>
            </div>
          </form>
        </section>

        {/* Table Section */}
        <section className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
            <h2 className="text-xl font-semibold text-gray-700">Lista de Usuários</h2>
            <div className="w-full md:w-auto flex gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome..."
                className="flex-1 md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors"
              >
                Buscar
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md border border-red-200">
              {error}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-3 text-sm font-semibold text-gray-600">ID</th>
                  <th className="p-3 text-sm font-semibold text-gray-600">Nome</th>
                  <th className="p-3 text-sm font-semibold text-gray-600">Email</th>
                  <th className="p-3 text-sm font-semibold text-gray-600">Idade</th>
                  <th className="p-3 text-sm font-semibold text-gray-600 text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-gray-500">Carregando...</td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-gray-500">Nenhum usuário encontrado.</td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 text-sm text-gray-700">{user.id}</td>
                      <td className="p-3 text-sm text-gray-700">{user.name}</td>
                      <td className="p-3 text-sm text-gray-700">{user.email}</td>
                      <td className="p-3 text-sm text-gray-700">{user.age}</td>
                      <td className="p-3 text-sm text-gray-700 text-center space-x-2">
                        <button
                          onClick={() => handleEditClick(user)}
                          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors text-xs"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteClick(user)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-xs"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4">Editar Usuário</h3>
            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Idade</label>
                <input
                  type="number"
                  value={editingUser.age}
                  onChange={(e) => setEditingUser({ ...editingUser, age: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-2 text-red-600">Confirmar Exclusão</h3>
            <p className="text-gray-600 mb-6">
              Tem certeza que deseja excluir o usuário <strong>{deletingUser.name}</strong>? Esta ação não pode ser desfeita.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeletingUser(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteUser}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
