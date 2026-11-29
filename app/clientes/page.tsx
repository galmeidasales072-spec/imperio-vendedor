'use client';
import { useState } from 'react';

interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  ultimaCompra: string;
  totalGasto: number;
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [modoFormulario, setModoFormulario] = useState(false);
  const [novoCliente, setNovoCliente] = useState({
    nome: '',
    email: '',
    telefone: '',
    endereco: ''
  });
  const [busca, setBusca] = useState('');

  const adicionarCliente = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoCliente.nome) return;

    const cliente: Cliente = {
      id: Date.now(),
      nome: novoCliente.nome,
      email: novoCliente.email || '-',
      telefone: novoCliente.telefone || '-',
      endereco: novoCliente.endereco || '-',
      ultimaCompra: 'Nenhuma ainda',
      totalGasto: 0
    };

    setClientes([cliente, ...clientes]);
    setNovoCliente({ nome: '', email: '', telefone: '', endereco: '' });
    setModoFormulario(false);
  };

  const excluirCliente = (id: number) => {
    setClientes(clientes.filter(c => c.id !== id));
  };

  const clientesFiltrados = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(busca.toLowerCase()) ||
    cliente.email.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Barra Lateral */}
      <aside className="w-64 bg-gray-900 border-r border-yellow-600/20 min-h-screen p-5">
        <h2 className="text-xl font-bold text-yellow-500 mb-8">Império Vendedor</h2>
        
        <nav className="space-y-2">
          <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📊 Painel
          </a>
          <a href="/produtos" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📦 Produtos
          </a>
          <a href="/pedidos" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            🛒 Pedidos
          </a>
          <a href="/relatorios" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📈 Relatórios
          </a>
          <a href="/clientes" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
            👤 Clientes
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            ⚙️ Configurações
          </a>
        </nav>
        
        <div className="mt-12">
          <a href="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 rounded-lg transition-colors">
            🚪 Sair
          </a>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Meus Clientes 👥</h1>
            <p className="text-gray-400">Gerencie sua carteira de clientes</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="🔍 Buscar cliente..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="flex-1 md:w-64 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
            />
            <button
              onClick={() => setModoFormulario(!modoFormulario)}
              className="bg-yellow-500 text-black font-bold px-5 py-2 rounded-lg hover:bg-yellow-400 transition-colors whitespace-nowrap"
            >
              {modoFormulario ? '✖' : '➕ Novo'}
            </button>
          </div>
        </div>

        {/* Formulário de Cadastro */}
        {modoFormulario && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 mb-8">
            <h2 className="text-lg font-semibold mb-4">Cadastrar Novo Cliente</h2>
            <form onSubmit={adicionarCliente} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Nome Completo *</label>
                <input
                  type="text"
                  value={novoCliente.nome}
                  onChange={(e) => setNovoCliente({...novoCliente, nome: e.target.value})}
                  placeholder="Digite o nome"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">E-mail</label>
                <input
                  type="email"
                  value={novoCliente.email}
                  onChange={(e) => setNovoCliente({...novoCliente, email: e.target.value})}
                  placeholder="email@exemplo.com"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Telefone / WhatsApp</label>
                <input
                  type="tel"
                  value={novoCliente.telefone}
                  onChange={(e) => setNovoCliente({...novoCliente, telefone: e.target.value})}
                  placeholder="(00) 00000-0000"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Endereço</label>
                <input
                  type="text"
                  value={novoCliente.endereco}
                  onChange={(e) => setNovoCliente({...novoCliente, endereco: e.target.value})}
                  placeholder="Rua, Bairro, Cidade - UF"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  ✅ Salvar Cliente
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Clientes */}
        {clientesFiltrados.length === 0 ? (
          <div className="bg-gray-900 rounded-xl border border-yellow-600/20 p-12 text-center">
            <span className="text-5xl mb-4 block">👤</span>
            <h3 className="text-xl font-semibold mb-2">
              {busca ? 'Nenhum cliente encontrado' : 'Nenhum cliente cadastrado'}
            </h3>
            <p className="text-gray-400 mb-6">
              {busca ? 'Tente buscar por outro nome ou e-mail' : 'Comece cadastrando seu primeiro cliente!'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-3 font-medium">Cliente</th>
                  <th className="pb-3 font-medium">Contato</th>
                  <th className="pb-3 font-medium hidden md:table-cell">Endereço</th>
                  <th className="pb-3 font-medium text-right">Última Compra</th>
                  <th className="pb-3 font-medium text-right">Gasto Total</th>
                  <th className="pb-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {clientesFiltrados.map((cliente) => (
                  <tr key={cliente.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                    <td className="py-4">
                      <div className="font-semibold">{cliente.nome}</div>
                      <div className="text-sm text-gray-400">{cliente.email}</div>
                    </td>
                    <td className="py-4 text-sm">{cliente.telefone}</td>
                    <td className="py-4 text-sm text-gray-400 hidden md:table-cell">
                      {cliente.endereco}
                    </td>
                    <td className="py-4 text-right text-sm text-gray-300">
                      {cliente.ultimaCompra}
                    </td>
                    <td className="py-4 text-right text-yellow-400 font-semibold">
                      R$ {cliente.totalGasto.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => excluirCliente(cliente.id)}
                        className="text-red-400 hover:text-red-300 text-sm px-2"
                      >
                        🗑 Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-gray-400 text-sm mt-4">
              Total: {clientesFiltrados.length} cliente(s) encontrado(s)
              {busca && ` de ${clientes.length} cadastrados`}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
