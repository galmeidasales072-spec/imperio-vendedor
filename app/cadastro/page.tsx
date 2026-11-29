export default function Cadastro() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-yellow-500 text-center mb-2">Criar Conta</h1>
        <p className="text-gray-400 text-center mb-8">Comece a crescer hoje mesmo</p>
        
        <div className="bg-gray-900 p-8 rounded-xl border border-yellow-600/20">
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Seu nome</label>
            <input 
              type="text" 
              placeholder="Seu nome completo"
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none transition-colors"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 font-medium">E-mail</label>
            <input 
              type="email" 
              placeholder="seu@email.com"
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none transition-colors"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Senha</label>
            <input 
              type="password" 
              placeholder="Mínimo 8 caracteres"
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none transition-colors"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-300 mb-2 font-medium">Confirmar senha</label>
            <input 
              type="password" 
              placeholder="Digite novamente"
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-yellow-500 outline-none transition-colors"
            />
          </div>
          
          <button className="w-full bg-yellow-500 text-black font-bold py-3 rounded-lg hover:bg-yellow-400 transition-colors mb-4">
            Criar minha conta
          </button>
          
          <p className="text-center text-gray-400 text-sm">
            Já tem conta? <a href="/login" className="text-yellow-400 hover:underline">Entrar</a>
          </p>
        </div>
        
        <p className="text-center text-gray-500 text-xs mt-6">
          <a href="/" className="hover:text-yellow-400">← Voltar para a página inicial</a>
        </p>
      </div>
    </main>
  );
}
