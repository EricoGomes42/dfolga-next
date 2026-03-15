import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "dfolga.com - Seu Tempo Livre!",
  description: "Portal de conteúdo sobre lazer, viagens, lifestyle e muito mais.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-white text-black`}>
        {/* Header simplificado - estilo dfolga.com */}
        <header className="w-full bg-[#e6761f] text-white">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="text-xl font-bold">dfolga.com</div>
              <div className="text-sm">Seu Tempo Livre!</div>
            </div>
          </div>
        </header>

        {/* Barra de navegação básica */}
        <nav className="w-full bg-gray-100 border-b">
          <div className="max-w-6xl mx-auto px-4 py-2">
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="hover:text-[#e6761f]">Reviews</a>
              <a href="#" className="hover:text-[#e6761f]">Tech & News</a>
              <a href="#" className="hover:text-[#e6761f]">Vida Verde</a>
              <a href="#" className="hover:text-[#e6761f]">Moda Mulher</a>
              <a href="#" className="hover:text-[#e6761f]">Pet</a>
              <a href="#" className="hover:text-[#e6761f]">Diversos</a>
              <a href="#" className="hover:text-[#e6761f]">Stories</a>
            </div>
          </div>
        </nav>

        {/* Conteúdo principal */}
        <main className="min-h-screen">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {children}
          </div>
        </main>

        {/* Footer básico */}
        <footer className="w-full bg-gray-900 text-white mt-12">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm">
            <p>© 2026 dfolga.com - Todos os direitos reservados.</p>
            <p className="mt-2 text-gray-400">Home em construção com Next.js</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
