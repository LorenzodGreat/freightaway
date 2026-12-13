import { createContext, useContext } from 'react';

/**
 * `ready` turns true once the page-change loader has lifted, so pages can hold their
 * entrance animations until they are actually visible.
 */
export const TransitionContext = createContext({ ready: true });

export function usePageReady() {
  return useContext(TransitionContext).ready;
}
