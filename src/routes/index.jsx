import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="w-full p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">
          Générateur de Nombres Premiers
        </h1>
        
        <div className="space-y-6 text-gray-700">
          <section className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
               Bienvenue !
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Cette application vous permet de générer et vérifier des nombres premiers de manière optimisée.
            </p>
          </section>

          <section className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
               Fonctionnalités
            </h2>
            <ul className="list-none space-y-2 text-lg text-gray-600 inline-block text-left">
              <li>Génération aléatoire de Nombres</li>
              <li>Vérification si un Nombre est Premier</li>

            </ul>
          </section>
              
          <section className="pt-4">
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
              <p className="text-center text-lg text-white">
                Naviguez vers <span className="font-semibold text-white">Nombres Premiers</span> pour commencer !
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

