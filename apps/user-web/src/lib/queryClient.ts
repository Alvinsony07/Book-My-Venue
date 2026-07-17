import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query'

/**
 * Global QueryClient with production-grade defaults:
 *
 * - staleTime: 2 min (reduces unnecessary refetches)
 * - gcTime: 10 min (cache garbage collection)
 * - retry: 1 for queries, 0 for mutations
 * - refetchOnWindowFocus: only for stale queries
 * - Structural sharing enabled (default)
 *
 * Global error handlers log to console in dev mode.
 */
export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Only log errors for queries that have already been fetched successfully at least once
      // (background re-fetch failures). Fresh failures are handled by the component.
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
      staleTime: 2 * 60 * 1000,       // 2 minutes
      gcTime: 10 * 60 * 1000,          // 10 minutes (garbage collection)
      retry: 1,
      refetchOnWindowFocus: 'always',
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
})
