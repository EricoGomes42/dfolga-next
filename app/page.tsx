export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Seção hero Seu Dia de Compras */}
      <section className="mt-8 mb-12 rounded-3xl border border-[#27c2ce] bg-gradient-to-b from-neutral-900 to-black/90 px-6 py-6 md:px-10 md:py-8 shadow-2xl">
        {/* Cabeçalho da seção */}
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="inline-block bg-[#f29c37] px-4 py-2 text-lg md:text-xl font-semibold rounded-tr-xl rounded-bl-xl shadow-md">
              Seu Dia de Compras
            </h2>
            <p className="mt-3 text-sm text-zinc-300 max-w-xl">
              Destaques selecionados com carinho para inspirar o seu próximo
              dia de folga, com produtos e experiências que fazem sentido para
              o seu estilo de vida.
            </p>
          </div>
          {/* Navegação do carrossel (ainda só visual) */}
          <div className="hidden md:flex items-center gap-2 text-sm text-zinc-400">
            <button className="h-8 w-8 rounded-full border border-zinc-600 hover:bg-zinc-800 flex items-center justify-center">
              ‹
            </button>
            <button className="h-8 w-8 rounded-full border border-zinc-600 hover:bg-zinc-800 flex items-center justify-center">
              ›
            </button>
          </div>
        </header>

        {/* Grid de cards (por enquanto estático) */}
        <div className="grid gap-4 md:grid-cols-4">
          {/* Card 1 */}
          <article className="flex flex-col rounded-2xl bg-neutral-900/80 border border-neutral-800 overflow-hidden hover:border-[#27c2ce] transition">
            <div className="h-40 bg-[url('/samsung-lava-exemplo.jpg')] bg-cover bg-center" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold leading-snug">
                  Samsung Lava e Seca Digital Inverter Eco Bubble
                </h3>
                <p className="mt-2 text-xs text-zinc-400 line-clamp-3">
                  Eficiência, economia de energia e cuidado com as roupas em um
                  único equipamento compacto.
                </p>
              </div>
              <button className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f29c37] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ffb553]">
                Leia mais
              </button>
            </div>
          </article>

          {/* Card 2 */}
          <article className="flex flex-col rounded-2xl bg-neutral-900/80 border border-neutral-800 overflow-hidden hover:border-[#27c2ce] transition">
            <div className="h-40 bg-[url('/pc-gamer-exemplo.jpg')] bg-cover bg-center" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold leading-snug">
                  PC Gamer Hertz Ryzen 7: Potência e Performance
                </h3>
                <p className="mt-2 text-xs text-zinc-400 line-clamp-3">
                  Setup pronto para rodar jogos e produtividade pesada com
                  estabilidade e rapidez.
                </p>
              </div>
              <button className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f29c37] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ffb553]">
                Leia mais
              </button>
            </div>
          </article>

          {/* Card 3 */}
          <article className="flex flex-col rounded-2xl bg-neutral-900/80 border border-neutral-800 overflow-hidden hover:border-[#27c2ce] transition">
            <div className="h-40 bg-[url('/iphone16-exemplo.jpg')] bg-cover bg-center" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold leading-snug">
                  iPhone 16 Pro Max: Potência, Câmera Pro e Bateria
                </h3>
                <p className="mt-2 text-xs text-zinc-400 line-clamp-3">
                  Um top de linha para quem usa o smartphone como principal
                  ferramenta de trabalho e lazer.
                </p>
              </div>
              <button className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f29c37] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ffb553]">
                Leia mais
              </button>
            </div>
          </article>

          {/* Card 4 */}
          <article className="flex flex-col rounded-2xl bg-neutral-900/80 border border-neutral-800 overflow-hidden hover:border-[#27c2ce] transition">
            <div className="h-40 bg-[url('/asus-vivobook-exemplo.jpg')] bg-cover bg-center" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold leading-snug">
                  Notebook ASUS Vivobook 15: Estilo e Desempenho
                </h3>
                <p className="mt-2 text-xs text-zinc-400 line-clamp-3">
                  Tela ampla, teclado confortável e desempenho para estudo,
                  home office e entretenimento.
                </p>
              </div>
              <button className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f29c37] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ffb553]">
                Leia mais
              </button>
            </div>
          </article>
        </div>

        {/* Pontinhos do carrossel (apenas visual) */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-zinc-500" />
          <span className="h-2 w-2 rounded-full bg-zinc-500" />
        </div>
      </section>

      {/* Aqui, depois, entraremos com as outras seções (Reviews, Vida Verde etc.) */}
    </main>
  );
}
