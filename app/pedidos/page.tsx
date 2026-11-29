'use client';
import { useState } from 'react';

interface ItemPedido {
  nome: string;
  quantidade: number;
  preco: number;
}

interface Pedido {
  id: number;
  cliente: string;
  data: string;
  itens: ItemPedido[];
  status: 'pendente' | 'pago' | 'enviado' | 'entregue' | 'cancelado';
  observacoes?: string;
}

export default function Pedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [modoNovoPedido, setModoNovoPedido] = useState(false);
  const [novoPedido, setNovoPedido] = useState({
    cliente: '',
    observacoes: '',
    produtoNome: '',
    quantidade: '',
    precoUnitario: ''
  });

  const adicionarPedido = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoPedido.cliente || !novoPedido.produtoNome) return;

    const pedido: Pedido = {
      id: Date.now(),
      cliente: novoPedido.cliente,
      data: new Date().toLocaleDateString('pt-BR'),
      status: 'pendente',
      observacoes: novoPedido.observacoes || undefined,
      itens: [
        {
          nome: novoPedido.produtoNome,
          quantidade: parseInt(novoPedido.quantidade) || 1,
          preco: parseFloat(novoPedido.precoUnitario) || 0
        }
      ]
    };

    setPedidos([pedido, ...pedidos]);
    setNovoPedido({ cliente: '', observacoes: '', produtoNome: '', quantidade: '', precoUnitario: '' });
    setModoNovoPedido(false);
  };

  const atualizarStatus = (id: number, novoStatus: Pedido['status']) => {
    setPedidos(pedidos.map(p => 
      p.id === id ? { ...p, status: novoStatus } : p
    ));
  };

  const excluirPedido = (id: number) => {
    setPedidos(pedidos.filter(p => p.id !== id));
  };

  const calcularTotal = (itens: ItemPedido[]) => {
    return itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  };

  const statusCores = {
    pendente: 'bg-yellow-500/20 text-yellow-400',
    pago: 'bg-blue-500/20 text-blue-400',
    enviado: 'bg-purple-500/20 text-purple-400',
    entregue: 'bg-green-500/20 text-green-400',
    cancelado: 'bg-red-500/20 text-red-400'
  };

  const statusTexto = {
    pendente: '⏳ Pendente',
    pago: '💵 Pago',
    enviado: '🚚 Enviado',
    entregue: '✅ Entregue',
    cancelado: '❌ Cancelado'
  };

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
          <a href="/pedidos" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
            🛒 Pedidos
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📈 Relatórios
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Pedidos Recebidos 🛒</h1>
            <p className="text-gray-400">Acompanhe e gerencie seus pedidos</p>
          </div>
          <button 
            onClick={() => setModoNovoPedido(!modoNovoPedido)}
            className="bg-yellow-500 text-black font-bold px-5 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
          >
            {modoNovoPedido ? '✖ Cancelar' : '➕ Novo Pedido'}
          </button>
        </div>

        {/* Formulário de Novo Pedido */}
        {modoNovoPedido && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 mb-8">
            <h2 className="text-lg font-semibold mb-4">Registrar Novo Pedido</h2>
            <form onSubmit={adicionarPedido} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Nome do Cliente *</label>
                <input
                  type="text"
                  value={novoPedido.cliente}
                  onChange={(e) => setNovoPedido({...novoPedido, cliente: e.target.value})}
                  placeholder="Nome do cliente"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Produto *</label>
                <input
                  type="text"
                  value={novoPedido.produtoNome}
                  onChange={(e) => setNovoPedido({...novoPedido, produtoNome: e.target.value})}
                  placeholder="Nome do produto"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Quantidade</label>
                <input
                  type="number"
                  value={novoPedido.quantidade}
                  onChange={(e) => setNovoPedido({...novoPedido, quantidade: e.target.value})}
                  placeholder="1"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Preço Unitário (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  value={novoPedido.precoUnitario}
                  onChange={(e) => setNovoPedido({...novoPedido, precoUnitario: e.target.value})}
                  placeholder="0,00"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-300 mb-2 text-sm">Observações</label>
                <textarea
                  value={novoPedido.observacoes}
                  onChange={(e) => setNovoPedido({...novoPedido, observacoes: e.target.value})}
                  placeholder="Informações adicionais, endereço de entrega, etc."
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                  rows={2}
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  ✅ Registrar Pedido
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Pedidos */}
        {pedidos.length === 0 ? (
          <div className="bg-gray-900 rounded-xl border border-yellow-600/20 p-12 text-center">
            <span className="text-5xl mb-4 block">🛒</span>
            <h3 className="text-xl font-semibold mb-2">Nenhum pedido ainda</h3>
            <p className="text-gray-400 mb-6">Quando receber um pedido, registre aqui clicando em "Novo Pedido"!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pedidos.map((pedido) => (
              <div key={pedido.id} className="bg-gray-900 rounded-xl border border-yellow-600/20 p-6">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Pedido de {pedido.cliente}</h3>
                    <p className="text-gray-400 text-sm">📅 {pedido.data} • #{String(pedido.id).slice(-6)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusCores[pedido.status]}`}>
                      {statusTexto[pedido.status]}
                    </span>
                    <button
                      onClick={() => excluirPedido(pedido.id)}
                      className="text-red-400 hover:text-red-300 text-sm px-2"
                    >
                      🗑
                    </button>
                  </div>
                </div>

                {/* Itens do Pedido */}
                <div className="border-t border-gray-800 pt-4 mb-4">
                  {pedido.itens.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2">
                      <span>{item.nome} × {item.quantidade}</span>
                      <span className="text-yellow-400 font-semibold">
                        R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 border-t border-gray-800 font-bold text-lg">
                    <span>Total</span>
                    <span className="text-yellow-300">
                      R$ {calcularTotal(pedido.itens).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                {pedido.observacoes && (
                  <p className="text-gray-400 text-sm mb-4 italic">📝 {pedido.observacoes}</p>
                )}

                {/* Botões de Ação */}
                <div className="flex flex-wrap gap-2">
                  {pedido.status !== 'pago' && pedido.status !== 'enviado' && pedido.status !== 'entregue' && pedido.status !== 'cancelado' && (
                    <button
                      onClick={() => atualizarStatus(pedido.id, 'pago')}
                      className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded text-sm hover:bg-blue-500/30 transition-colors"
                    >
                      💵 Marcar como Pago
                    </button>
                  )}
                  {pedido.status === 'pago' && (
                    <button
                      onClick={() => atualizarStatus(pedido.id, 'enviado')}
                      className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded text-sm hover:bg-purple-500/30 transition-colors"
                    >
                      🚚 Marcar como Enviado
                    </button>
                  )}
                  {pedido.status === 'enviado' && (
                    <button
                      onClick={() => atualizarStatus(pedido.id, 'entregue')}
                      className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-sm hover:bg-green-500/30 transition-colors"
                    >
                      ✅ Marcar como Entregue
                    </button>
                  )}
                  {pedido.status !== 'cancelado' && pedido.status !== 'entregue' && (
                    <button
                      onClick={() => atualizarStatus(pedido.id, 'cancelado')}
                      className="bg-red-500/20 text-red-400 px-3 py-1 rounded text-sm hover:bg-red-500/30 transition-colors"
                    >
                      ❌ Cancelar
                    </button>
                  )}
                </div>
              </div>
            ))}
            <p className="text-gray-400 text-sm">Total: {pedidos.length} pedido(s) recebido(s)</p>
          </div>
        )}
      </main>
    </div>
  );
}
