import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query'

/**
 * Admin panel QueryClient with production-grade defaults.
 * Mirrors user-web and owner-portal configuration for consistency.
 */
export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.state.data !== undefined) {
        console.error(`[QueryCache] Background re-fetch failed for [${query.queryKey}]:`, error.message)
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      if (import.meta.env.DEV) {
        console.error('[MutationCache] Mutation failed:', error.message)
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 2 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: 'always',
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
})
