export const ROUTES = {
  home: '/',
  movieDetails: '/movie/:id',
  favorites: '/favorites',
} as const

export function getMovieDetailsRoute(id: string) {
  return `/movie/${id}`
}
