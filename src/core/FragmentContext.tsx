import { createContext, useContext, useEffect } from 'react';

interface FragmentCtx {
  fragmentIndex: number;
  setTotalFragments: (n: number) => void;
}

export const FragmentContext = createContext<FragmentCtx>({
  fragmentIndex: 0,
  setTotalFragments: () => {},
});

/** Hook for slides to register fragment count and read current index */
export function useFragments(count: number) {
  const ctx = useContext(FragmentContext);
  useEffect(() => {
    ctx.setTotalFragments(count);
  }, [count]); // eslint-disable-line
  return ctx.fragmentIndex;
}
