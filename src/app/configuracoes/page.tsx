'use client';
import { useState } from 'react';

export default function Configuracoes() {
  const [abaAtiva, setAbaAtiva] = useState('conta');
  const [salvo, setSalvo] = useState(false);
  
  const [dadosLoja, setDadosLoja] = useState({
    nome: 'Império Vendedor',
    descricao: 'Sua loja de confiança',
    telefone: '',
    email: '',
    endereco: '',
    cnpj: ''
  });

  const [dadosConta, setDadosConta] = useState({
    nome: '',
    email: '',
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: ''
  });

  const [preferencias, setPreferencias] = useState({
    notificacoesEmail: true,
    notificacoesPedido: true,
    temaEscuro: true,
    mostrarEstoque: true
  });

  const salvar = () => {
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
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
          <a href="/clientes" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
            👤 Clientes
          </a>
          <a href="/configuracoes" className="flex items-center gap-3 px-4 py-3 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
            ⚙️ Configurações
          </a>
        </nav>
        
        <div className="mt-12">
          <a href="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 rounded-lg transition-colors">
            🚪 Sair
          </a>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Configurações ⚙️</h1>
          <p className="text-gray-400">Gerencie sua conta e as configurações do sistema</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-800 pb-1">
          {[
            { id: 'conta', icone: '👤', nome: 'Minha Conta' },
            { id: 'loja', icone: '🏪', nome: 'Dados da Loja' },
            { id: 'preferencias', icone: '🔧', nome: 'Preferências' },
            { id: 'seguranca', icone: '🔒', nome: 'Segurança' }
          ].map((aba) => (
            <button
              key={aba.id}
              onClick={() => setAbaAtiva(aba.id)}
              className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                abaAtiva === aba.id
                  ? 'bg-yellow-500/10 text-yellow-400 border-b-2 border-yellow-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {aba.icone} {aba.nome}
            </button>
          ))}
        </div>

        {salvo && (
          <div className="bg-green-500/20 text-green-400 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            ✅ Alterações salvas com sucesso!
          </div>
        )}

        {abaAtiva === 'conta' && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 max-w-lg">
            <h2 className="text-lg font-semibold mb-6">Informações Pessoais</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Seu Nome</label>
                <input
                  type="text"
                  value={dadosConta.nome}
                  onChange={(e) => setDadosConta({...dadosConta, nome: e.target.value})}
                  placeholder="Digite seu nome completo"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">E-mail</label>
                <input
                  type="email"
                  value={dadosConta.email}
                  onChange={(e) => setDadosConta({...dadosConta, email: e.target.value})}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <button
                onClick={salvar}
                className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                💾 Salvar Alterações
              </button>
            </div>
          </div>
        )}

        {abaAtiva === 'loja' && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 max-w-lg">
            <h2 className="text-lg font-semibold mb-6">Dados do Seu Negócio</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Nome da Loja</label>
                <input
                  type="text"
                  value={dadosLoja.nome}
                  onChange={(e) => setDadosLoja({...dadosLoja, nome: e.target.value})}
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Descrição / Slogan</label>
                <input
                  type="text"
                  value={dadosLoja.descricao}
                  onChange={(e) => setDadosLoja({...dadosLoja, descricao: e.target.value})}
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Telefone</label>
                <input
                  type="tel"
                  value={dadosLoja.telefone}
                  onChange={(e) => setDadosLoja({...dadosLoja, telefone: e.target.value})}
                  placeholder="(00) 00000-0000"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">E-mail da Loja</label>
                <input
                  type="email"
                  value={dadosLoja.email}
                  onChange={(e) => setDadosLoja({...dadosLoja, email: e.target.value})}
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Endereço</label>
                <input
                  type="text"
                  value={dadosLoja.endereco}
                  onChange={(e) => setDadosLoja({...dadosLoja, endereco: e.target.value})}
                  placeholder="Rua, Número, Bairro, Cidade - UF"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">CNPJ (opcional)</label>
                <input
                  type="text"
                  value={dadosLoja.cnpj}
                  onChange={(e) => setDadosLoja({...dadosLoja, cnpj: e.target.value})}
                  placeholder="00.000.000/0000-00"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <button
                onClick={salvar}
                className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                💾 Salvar Dados da Loja
              </button>
            </div>
          </div>
        )}

        {abaAtiva === 'preferencias' && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 max-w-lg">
            <h2 className="text-lg font-semibold mb-6">Preferências do Sistema</h2>
            <div className="space-y-5">
              {[
                { key: 'notificacoesEmail', label: '📧 Notificações por e-mail', desc: 'Receba atualizações sobre pedidos e novidades' },
                { key: 'notificacoesPedido', label: '🔔 Alertas de novos pedidos', desc: 'Avise-me quando chegar um novo pedido' },
                { key: 'mostrarEstoque', label: '📦 Exibir estoque nos produtos', desc: 'Mostrar quantidade disponível na lista de produtos' }
              ].map((pref) => (
                <div key={pref.key} className="flex items-center justify-between p-3 bg-black rounded-lg">
                  <div>
                    <p className="font-medium">{pref.label}</p>
                    <p className="text-sm text-gray-400">{pref.desc}</p>
                  </div>
                  <button
                    onClick={() => setPreferencias({
                      ...preferencias,
                      [pref.key]: !preferencias[pref.key as keyof typeof preferencias]
                    })}
                    className={`relative w-14 h-7 rounded-full transition-colors ${
                      preferencias[pref.key as keyof typeof preferencias]
                        ? 'bg-yellow-500'
                        : 'bg-gray-700'
                    }`}
                  >
                    <span className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                      preferencias[pref.key as keyof typeof preferencias]
                        ? 'right-1'
                        : 'left-1'
                    }`}></span>
                  </button>
                </div>
              ))}
              <button
                onClick={salvar}
                className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors mt-4"
              >
                💾 Salvar Preferências
              </button>
            </div>
          </div>
        )}

        {abaAtiva === 'seguranca' && (
          <div className="bg-gray-900 p-6 rounded-xl border border-yellow-600/20 max-w-lg">
            <h2 className="text-lg font-semibold mb-6">Alterar Senha 🔒</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Senha Atual</label>
                <input
                  type="password"
                  value={dadosConta.senhaAtual}
                  onChange={(e) => setDadosConta({...dadosConta, senhaAtual: e.target.value})}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Nova Senha</label>
                <input
                  type="password"
                  value={dadosConta.novaSenha}
                  onChange={(e) => setDadosConta({...dadosConta, novaSenha: e.target.value})}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Confirmar Nova Senha</label>
                <input
                  type="password"
                  value={dadosConta.confirmarSenha}
                  onChange={(e) => setDadosConta({...dadosConta, confirmarSenha: e.target.value})}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none"
                />
              </div>
              <button
                onClick={salvar}
                className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                🔄 Atualizar Senha
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
