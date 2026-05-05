import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { FavoritesPage } from '@/pages/favorites'
import { HomePage } from '@/pages/home'
import { MovieDetailsPage } from '@/pages/movie-details'
import { ROUTES } from '@/shared/config/routes'
import { AppLayout } from '@/shared/ui/AppLayout'

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.movieDetails,
        element: <MovieDetailsPage />,
      },
      {
        path: ROUTES.favorites,
        element: <FavoritesPage />,
      },
      {
        path: '*',
        element: (
          <Navigate
            replace
            to={ROUTES.home}
          />
        ),
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
