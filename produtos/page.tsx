'use client';
import { useState, useEffect } from 'react';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
  categoria: string;
}

const CHAVE_SALVAMENTO = 'meu_catalogo_produtos';

export default function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    estoque: '',
    categoria: ''
  });

  // ✅ PASSO 1: Carregar os dados QUANDO A PÁGINA ABRIR
  useEffect(() => {
    const dadosSalvos = localStorage.getItem(CHAVE_SALVAMENTO);
    if (dadosSalvos) {
      setProdutos(JSON.parse(dadosSalvos));
    }
  }, []); // ← só executa UMA vez quando abre a página

  // ✅ PASSO 2: Salvar os dados SEMPRE que a lista mudar
  useEffect(() => {
    localStorage.setItem(CHAVE_SALVAMENTO, JSON.stringify(produtos));
  }, [produtos]); // ← executa toda vez que produtos mudar

  const adicionarProduto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoProduto.nome || !novoProduto.preco) return;

    const produtoNovo: Produto = {
      id: Date.now(),
      nome: novoProduto.nome,
      preco: parseFloat(novoProduto.preco),
      estoque: parseInt(novoProduto.estoque) || 0,
      categoria: novoProduto.categoria || 'Sem categoria'
    };

    // ✅ Adiciona o produto na lista
    setProdutos(listaAntiga => [...listaAntiga, produtoNovo]);
    
    // ✅ Limpa o formulário
    setNovoProduto({ nome: '', preco: '', estoque: '', categoria: '' });
  };

  const excluirProduto = (id: number) => {
    setProdutos(produtos.filter(p => p.id !== id));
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
          <a href="/produtos" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
            📦 Produtos
          </a>
          <a href="/pedidos" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            🛒 Pedidos
          </a>
          <a href="/relatorios" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📈 Relatórios
          </a>
          <a href="/clientes" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            👤 Clientes
          </a>
          <a href="/configuracoes" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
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
            <h1 className="text-2xl font-bold">Produtos 📦</h1>
            <p className="text-gray-400">Gerencie o catálogo de seus produtos</p>
          </div>
        </div>

        {/* Formulário */}
        <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 mb-8">
          <h2 className="text-lg font-semibold mb-4">Novo Produto</h2>
          <form onSubmit={adicionarProduto} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-gray-300 mb-1 text-sm">Nome</label>
              <input
                type="text"
                value={novoProduto.nome}
                onChange={(e) => setNovoProduto({...novoProduto, nome: e.target.value})}
                placeholder="Nome do produto"
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1 text-sm">Preço (R$)</label>
              <input
                type="number"
                step="0.01"
                value={novoProduto.preco}
                onChange={(e) => setNovoProduto({...novoProduto, preco: e.target.value})}
                placeholder="0,00"
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1 text-sm">Estoque</label>
              <input
                type="number"
                value={novoProduto.estoque}
                onChange={(e) => setNovoProduto({...novoProduto, estoque: e.target.value})}
                placeholder="0"
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1 text-sm">Categoria</label>
              <input
                type="text"
                value={novoProduto.categoria}
                onChange={(e) => setNovoProduto({...novoProduto, categoria: e.target.value})}
                placeholder="Ex: Roupas"
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-yellow-500 text-black font-bold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                ➕ Adicionar
              </button>
            </div>
          </form>
        </div>

        {/* Lista de Produtos */}
        {produtos.length === 0 ? (
          <div className="bg-gray-900 rounded-xl border border-yellow-600/20 p-12 text-center">
            <span className="text-5xl mb-4 block">📦</span>
            <h3 className="text-xl font-semibold mb-2">Nenhum produto cadastrado</h3>
            <p className="text-gray-400 mb-6">Clique em "Novo Produto" para começar a construir seu catálogo!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-3 font-medium">Produto</th>
                  <th className="pb-3 font-medium">Preço</th>
                  <th className="pb-3 font-medium">Estoque</th>
                  <th className="pb-3 font-medium">Categoria</th>
                  <th className="pb-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((produto) => (
                  <tr key={produto.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                    <td className="py-4 font-medium">{produto.nome}</td>
                    <td className="py-4 text-yellow-400 font-semibold">
                      R$ {produto.preco.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        produto.estoque === 0 
                          ? 'bg-red-500/20 text-red-400' 
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {produto.estoque} unidades
                      </span>
                    </td>
                    <td className="py-4 text-gray-400">{produto.categoria}</td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => excluirProduto(produto.id)}
                        className="text-red-400 hover:text-red-300 px-3 py-1"
                      >
                        🗑 Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-gray-400 text-sm mt-4">Total: {produtos.length} produto(s) cadastrado(s)</p>
          </div>
        )}
      </main>
    </div>
  );
}
