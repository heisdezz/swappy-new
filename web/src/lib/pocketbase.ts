import PocketBase from 'pocketbase'

export const POCKETBASE_URL =
  import.meta.env.VITE_PB_URL || 'http://127.0.0.1:8090'

/**
 * Creates a fresh PocketBase client instance.
 * Prefer calling this per-request on the server (SSR / server functions)
 * so auth state never leaks across users.
 */
export function createPocketBase(url: string = POCKETBASE_URL): PocketBase {
  return new PocketBase(url)
}

let browserClient: PocketBase | undefined

/**
 * Shared PocketBase client for browser usage.
 * On the server, returns a fresh instance per call.
 */
export function getPocketBase(): PocketBase {
  if (typeof window === 'undefined') {
    return createPocketBase()
  }

  if (!browserClient) {
    browserClient = createPocketBase()
  }

  return browserClient
}

export const pb = getPocketBase()
