import "./globals.css";
import Image from "next/image";

export const metadata = {
  title: "DfolgaShop - Novo",
  description: "Guia de compras do dfolga.com em versão rápida e moderna.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-neutral-950 text-white">
        {/* Faixa superior fina */}
        <div className="w-full bg-[#e6761f] text-xs md:text-sm text-white">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-1">
            <span>quinta-feira, 5 de março de 2026</span>
            <span className="hidden md:inline">
              Dicas de compras • Reviews • Tech &amp; News • Vida Verde
            </span>
          </div>
        </div>

        {/* Header principal com logo e banner */}
        <header className="w-full bg-white">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-4 gap-4">
            {/* Logo DfolgaShop */}
            <div className="flex items-center gap-3">
              <div className="relative h-12 md:h-16 w-auto">
                <Image
                  src="/dfolgashop_logo.webp"
                  alt="Logo DfolgaShop"
                  className="h-full w-auto object-contain"
                  width={320}
                  height={80}
                  priority
                />
              </div>
            </div>

            {/* Espaço para banner topo */}
            <div className="w-full md:w-1/2 h-16 md:h-20 bg-neutral-200 rounded-xl flex items-center justify-center text-neutral-500 text-xs md:text-sm">
              Área de banner / anúncio (topo)
            </div>
          </div>
        </header>

        {/* Barra de navegação fixa ao rolar */}
        <nav className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#f29c37] to-[#f7b98a] shadow-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <button className="h-10 w-10 flex items-center justify-center text-[#27c2ce] bg-white/10 hover:bg-white/20 rounded-b-lg border-b-2 border-[#27c2ce]">
                🏠
              </button>
              <ul className="flex flex-wrap gap-2 text-xs md:text-sm font-medium">
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Reviews
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Tech &amp; News
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Vida Verde
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Moda Mulher
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Pet
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Diversos
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Stories
                </li>
                <li className="px-3 py-2 text-white hover:bg-white/10 rounded-t-md cursor-pointer">
                  Dfolga.com
                </li>
              </ul>
            </div>

            {/* Ícone de busca */}
            <button className="hidden md:flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30">
              🔍
            </button>
          </div>
        </nav>

        {/* Conteúdo da página */}
        <div className="max-w-6xl mx-auto px-4 py-10">{children}</div>
      </body>
    </html>
  );
}
