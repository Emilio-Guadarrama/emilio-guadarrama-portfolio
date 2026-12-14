import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// A value only the browser knows. The server render and the hydration pass get
// `onServer`, so both produce the same markup; React then switches to `read()`.
export const useBrowserValue = (read, onServer) =>
  useSyncExternalStore(subscribe, read, () => onServer)
