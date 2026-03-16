import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section className="watercolor-bg relative min-h-[600px] flex items-center px-6 lg:px-20 py-16 overflow-hidden">
        <div className="mx-auto max-w-[1200px] w-full grid md:grid-cols-2 items-center gap-12">

          <div className="relative z-10">
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">
              Regalos con Alma
            </span>

            <h2 className="text-5xl lg:text-7xl font-bold leading-tight text-deep-plum mb-6">
              Sorprende con detalles que{" "}
              <span className="italic underline decoration-primary/30">
                nunca olvidarán
              </span>
            </h2>

            <p className="text-xl text-deep-plum/70 mb-10 max-w-lg leading-relaxed">
              Creamos experiencias personalizadas a través de anchetas y
              detalles diseñados con el corazón.
            </p>

            <button className="rounded-full bg-lilac px-10 py-4 text-white font-bold text-lg shadow-xl shadow-lilac/30 hover:scale-105 transition-transform">
              Haz tu pedido ahora
            </button>
          </div>

          <div className="relative">

            <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl"></div>

            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjamyxLFqmG7kXap-LrXpM-OgXrD2RY8CBSRaG2q2KFcrjPY7wHI114q0Ym8-zYPicfJsXaaoygICRiolgGkYB94PFVlOIQ38k4ZwFzIYPFBN3es4vjJewVvpO_Cw9ufCY9YxAvq4XW-jYfPDsXNYt1vaLZPcSG4Y3dStu842mBi0lfKskLCtUCp3v4_bLqncYZcb4fAXgVDj8CIuZDhhBEJ2ZjLfDHhJt_zkeYrqvjcv4b-6neWbSmiG7ETPNu0UiY9FqRnwxRQk"
              alt="Romantic personalized gift basket"
              width={500}
              height={600}
              className="relative rounded-2xl shadow-2xl object-cover aspect-[4/5] w-full max-w-md mx-auto border-8 border-white"
            />

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg hidden lg:block">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined">favorite</span>
                <span className="font-bold">100% Hecho a mano</span>
              </div>
            </div>
          </div>

        </div>

        <div className="absolute -right-20 bottom-0 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[400px] text-primary">
            spa
          </span>
        </div>
      </section>


      {/* OCASIONES */}
      <section className="py-24 px-6 lg:px-20">
        <div className="mx-auto max-w-[1200px]">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-deep-plum mb-4">
              Encuentra el detalle perfecto
            </h2>
            <p className="text-deep-plum/60">
              Cada ocasión merece una celebración única y especial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* CARD */}
            <div className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] cursor-pointer">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU3q6bRVLdPA3t0I7gb0cNBAZhAOKZCx-h2QSu8P4PyTgMGTLKI-0fuS0PpH3XRKJuKBif64RFrqCklucj72V5FlY8SOI_eWZ4u8q7Ys9eaUO3U7upZSFU7FuqHY0wraAUjW0C3JVatDtBGMs8pkh0xu6Po1WidnvA26Z_PL-xYiSMzi60LFx6Mup9zLnLLqiymHkqfxmpFDtxAC0dwj1FPkSvIeyee-BXNW_MucE3FKPSA9aPvy6-cBfA55LK4nENUF4HN8useTw"
                alt="Cumpleaños"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px] opacity-40 group-hover:opacity-60 transition-opacity"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-3xl font-bold text-white tracking-wide">
                  Cumpleaños
                </h3>
              </div>
            </div>

            {/* CARD */}
            <div className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] cursor-pointer">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUFQAprbdaFDL9JeCK78L5oNPFa9uLIiapvuTteRW1DdQeiBWNwMMC-Fv1Z_pFwl9TTGI4lB4yV1oNKsX91IsGR1Li0aPDdN4ULMqQygNPMVaQg-K0uNdS0iiijUzdYR5etI4YY6n9H-7WhvgxdvRUwu1bOQOjOGkahfa7YtWaWYuDWYBYcQuDH_PCyPlegZ-YjKqfiq282oyOizhewI1RJjtXvvKGqEAGU1UZYqLD_uvBdusMPpc-7b-PGSeT79yFc7VZaT4IPYo"
                alt="Aniversarios"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-deep-plum/40 backdrop-blur-[2px] opacity-40 group-hover:opacity-60 transition-opacity"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-3xl font-bold text-white tracking-wide">
                  Aniversarios
                </h3>
              </div>
            </div>

            {/* CARD */}
            <div className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] cursor-pointer">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPfYmEAIHtfuM-qe4VxrHS8L1Jw_pR__143b5GM7GeIyuQubpzIDH7WjXbkyX9S88wB8Wc37el1LecoDvmN02cIPB7L6ikpGy4ARJ1zjx-C6H61Lzyoe5VfmiQ_f3uAia7HgpRnrqebTGMADWFUnF2hk4nJSgaXMv-8TtQA1yNGlstPeYTtunto_gg5PcXhCguS9-qceqftEjpuHD-8j7ij376ovNkfQAJeu6N0aEGPTOa-_GK_cSEV4aaQ4QEMaQ_bevKW9o_E4g"
                alt="Sorpresas Románticas"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-lilac/40 backdrop-blur-[2px] opacity-40 group-hover:opacity-60 transition-opacity"></div>

              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <h3 className="text-3xl font-bold text-white tracking-wide">
                  Sorpresas Románticas
                </h3>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}