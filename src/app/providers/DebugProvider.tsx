import React, { createContext, useContext, useState, useEffect } from 'react';

export interface DebugContextType {
  isDebug: boolean;
  setIsDebug: (value: boolean) => void;
  toggleDebug: () => void;
}

const DebugContext = createContext<DebugContextType>({
  isDebug: false,
  setIsDebug: () => {},
  toggleDebug: () => {},
});

export interface DebugProviderProps {
  children: React.ReactNode;
}

export const DebugProvider: React.FC<DebugProviderProps> = ({ children }) => {
  const [isDebug, setIsDebug] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('debug') === '1' || params.get('debug') === 'true';
    }
    return false;
  });

  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      setIsDebug(params.get('debug') === '1' || params.get('debug') === 'true');
    };
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const toggleDebug = () => {
    const next = !isDebug;
    setIsDebug(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (next) {
        url.searchParams.set('debug', '1');
      } else {
        url.searchParams.delete('debug');
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <DebugContext.Provider value={{ isDebug, setIsDebug, toggleDebug }}>
      {children}
    </DebugContext.Provider>
  );
};

export const useDebugMode = (): DebugContextType => useContext(DebugContext);
