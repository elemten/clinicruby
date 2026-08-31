import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const MotionReadyContext = createContext(false);

export function MotionReadyProvider({children}: {children: ReactNode}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motionReady = 'true';
    setReady(true);

    return () => {
      delete document.documentElement.dataset.motionReady;
    };
  }, []);

  return <MotionReadyContext.Provider value={ready}>{children}</MotionReadyContext.Provider>;
}

export function useMotionReady() {
  return useContext(MotionReadyContext);
}
