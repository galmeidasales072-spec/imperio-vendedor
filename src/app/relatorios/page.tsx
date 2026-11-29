'use client';
import { useState } from 'react';

export default function Relatorios() {
  const [periodo, setPeriodo] = useState('mes');

  // Dados simulados de estatísticas
  const resumo = {
    vendasTotal: 2580.50,
    vendasQuantidade: 24,
    produtosCadastrados: 5,
    clientesAtivos: 12,
    ticketMedio: 107.52
  };

  const vendasMensais = [
    { mes: 'Jun', valor: 1200 },
    { mes: 'Jul', valor: 1800 },
    { mes: 'Ago', valor: 1500 },
    { mes: 'Set', valor: 2200 },
    { mes: 'Out', valor: 1900 },
    { mes: 'Nov', valor: 2580 }
  ];

  const produtosMaisVendidos = [
    { nome: 'Caneta Preta', vendas: 45, valorTotal: 450.00 },
    { nome: 'Camiseta Branca', vendas: 20, valorTotal: 900.00 },
    { nome: 'Caderno', vendas: 18, valorTotal: 360.00 },
    { nome: 'Mochila', vendas: 8, valorTotal: 800.00 },
    { nome: 'Caneca', vendas: 12, valorTotal: 240.00 }
  ];

  const porCategoria = [
    { nome: 'Acessórios', porcentagem: 40 },
    { nome: 'Roupas', porcentagem: 30 },
    { nome: 'Papelaria', porcentagem: 20 },
    { nome: 'Outros', porcentagem: 10 }
  ];

  const maiorValor = Math.max(...vendasMensais.map(m => m.valor));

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
          <a href="/relatorios" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Relatórios e Estatísticas 📈</h1>
            <p className="text-gray-400">Acompanhe o desempenho do seu negócio</p>
          </div>
          <div className="flex gap-2">
            {['semana', 'mes', 'ano'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriodo(p)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  periodo === p 
                    ? 'bg-yellow-500 text-black' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {p === 'semana' ? 'Esta Semana' : p === 'mes' ? 'Este Mês' : 'Este Ano'}
              </button>
            ))}
          </div>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">💰 Vendas Totais</p>
            <h3 className="text-xl font-bold text-yellow-400">
              R$ {resumo.vendasTotal.toFixed(2).replace('.', ',')}
            </h3>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">📦 Vendas</p>
            <h3 className="text-xl font-bold">{resumo.vendasQuantidade}</h3>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">🛍 Produtos</p>
            <h3 className="text-xl font-bold">{resumo.produtosCadastrados}</h3>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">👤 Clientes</p>
            <h3 className="text-xl font-bold">{resumo.clientesAtivos}</h3>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">💵 Ticket Médio</p>
            <h3 className="text-xl font-bold text-green-400">
              R$ {resumo.ticketMedio.toFixed(2).replace('.', ',')}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Vendas */}
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <h2 className="text-lg font-semibold mb-6">Vendas por Período</h2>
            <div className="space-y-4">
              {vendasMensais.map((item) => (
                <div key={item.mes} className="flex items-center gap-3">
                  <span className="text-gray-400 text-sm w-10">{item.mes}</span>
                  <div className="flex-1 bg-gray-800 h-7 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(item.valor / maiorValor) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-yellow-300 w-24 text-right">
                    R$ {item.valor.toFixed(0).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vendas por Categoria */}
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <h2 className="text-lg font-semibold mb-6">Vendas por Categoria</h2>
            <div className="space-y-5">
              {porCategoria.map((cat) => (
                <div key={cat.nome}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{cat.nome}</span>
                    <span className="text-yellow-400 font-medium">{cat.porcentagem}%</span>
                  </div>
                  <div className="w-full bg-gray-800 h-3 rounded-full">
                    <div 
                      className="bg-yellow-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${cat.porcentagem}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mais Vendidos */}
        <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
          <h2 className="text-lg font-semibold mb-6">🏆 Produtos Mais Vendidos</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-3 font-medium">#</th>
                  <th className="pb-3 font-medium">Produto</th>
                  <th className="pb-3 font-medium text-center">Unidades Vendidas</th>
                  <th className="pb-3 font-medium text-right">Valor Total</th>
                </tr>
              </thead>
              <tbody>
                {produtosMaisVendidos.map((produto, idx) => (
                  <tr key={idx} className="border-b border-gray-800/50">
                    <td className="py-3 text-yellow-400 font-bold">{idx + 1}</td>
                    <td className="py-3 font-medium">{produto.nome}</td>
                    <td className="py-3 text-center">{produto.vendas} unidades</td>
                    <td className="py-3 text-right text-yellow-400 font-semibold">
                      R$ {produto.valorTotal.toFixed(2).replace('.', ',')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
