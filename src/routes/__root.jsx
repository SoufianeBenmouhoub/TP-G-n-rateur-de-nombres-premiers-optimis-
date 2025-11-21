import { createRootRoute, Link, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="min-h-screen w-full bg-white">
        <nav className="bg-black shadow-md mb-8">
          <div className="w-full px-4 sm:px- lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center space-x-8">
                <Link
                  to="/"
                  className="text-white hover:text-gray-300 transition-colors font-semibold"
                  activeProps={{ className: "text-white" }}
                >
                  Accueil
                </Link>
                <Link
                  to="/primes"
                  className="text-white hover:text-gray-300 transition-colors font-semibold"
                  activeProps={{ className: "text-white" }}
                >
                  Nombres Premiers
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="w-full min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
      <TanStackRouterDevtools />
    </>
  ),
})

