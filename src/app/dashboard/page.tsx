export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Barra Lateral */}
      <aside className="w-64 bg-gray-900 border-r border-yellow-600/20 min-h-screen p-5">
        <h2 className="text-xl font-bold text-yellow-500 mb-8">Império Vendedor</h2>
        
        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
            📊 Painel
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📦 Produtos
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            🛒 Pedidos
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            📈 Relatórios
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            ⚙️ Configurações
          </a>
        </nav>
        
        <div className="absolute bottom-5 w-52">
          <a href="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 rounded-lg transition-colors">
            🚪 Sair
          </a>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Bem-vindo de volta! 👋</h1>
            <p className="text-gray-400">Aqui está o resumo do seu negócio hoje</p>
          </div>
          <div className="text-right">
            <span className="text-yellow-500 font-semibold">Plano Pro</span>
          </div>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">Vendas Hoje</p>
            <h3 className="text-3xl font-bold text-yellow-500">R$ 0,00</h3>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">Produtos</p>
            <h3 className="text-3xl font-bold text-white">0</h3>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">Pedidos</p>
            <h3 className="text-3xl font-bold text-white">0</h3>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20">
            <p className="text-gray-400 text-sm mb-1">Clientes</p>
            <h3 className="text-3xl font-bold text-white">0</h3>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20 hover:border-yellow-500/50 transition-colors text-left">
              <span className="text-2xl mb-2 block">➕</span>
              <span className="font-semibold">Cadastrar Produto</span>
              <p className="text-gray-400 text-sm">Adicione um novo item à sua loja</p>
            </button>
            <button className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20 hover:border-yellow-500/50 transition-colors text-left">
              <span className="text-2xl mb-2 block">📋</span>
              <span className="font-semibold">Ver Pedidos</span>
              <p className="text-gray-400 text-sm">Acompanhe os pedidos recebidos</p>
            </button>
            <button className="bg-gray-900 p-5 rounded-xl border border-yellow-600/20 hover:border-yellow-500/50 transition-colors text-left">
              <span className="text-2xl mb-2 block">📊</span>
              <span className="font-semibold">Ver Relatórios</span>
              <p className="text-gray-400 text-sm">Análise completa do seu negócio</p>
            </button>
          </div>
        </div>

        {/* Últimas Atividades */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Atividades Recentes</h2>
          <div className="bg-gray-900 rounded-xl border border-yellow-600/20 p-6">
            <p className="text-gray-500 text-center py-8">Nenhuma atividade ainda. Comece cadastrando seu primeiro produto!</p>
          </div>
        </div>
      </main>
    </div>
  );
}
