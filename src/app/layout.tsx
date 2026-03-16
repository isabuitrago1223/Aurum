import "./globals.css";

export const metadata = {
  title: "Aurum Decoraciones",
  description: "Regalos sorpresa, anchetas y detalles personalizados",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>

        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
          rel="stylesheet"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800"
          rel="stylesheet"
        />

      </head>

      <body>

        <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md px-6 lg:px-20 py-4">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between">

            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-4xl text-primary">
                local_florist
              </span>

              <h1 className="text-2xl font-bold tracking-tight text-deep-plum">
                Aurum <span className="text-primary italic">Decoraciones</span>
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-deep-plum/80 font-medium">
              <a href="#">Inicio</a>
              <a href="#">Ocasiones</a>
              <a href="#">Catálogo</a>
              <a href="#">Contacto</a>
            </nav>

            <button className="rounded-full bg-lilac px-6 py-2 text-white font-semibold shadow-md hover:bg-lilac/90">
              Haz tu pedido
            </button>

          </div>
        </header>

        {children}

      </body>
    </html>
  );
}