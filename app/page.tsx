import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-5xl font-bold text-yellow-500 mb-4">Império Vendedor</h1>
      <p className="text-xl text-gray-400 mb-10">Sistema de Gerenciamento de Vendas</p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <Link href="/login" className="bg-yellow-500 text-black font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition">
          Entrar
        </Link>
        <Link href="/cadastro" className="border border-yellow-500 text-yellow-500 font-bold px-8 py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition">
          Criar Conta
        </Link>
      </div>
      
      <footer className="text-gray-600 text-sm">
        © 2026 Império Vendedor — Todos os direitos reservados
      </footer>
    </main>
  )
}
