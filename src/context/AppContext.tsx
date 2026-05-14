import React, { createContext, useContext, useState, ReactNode } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

interface PromptItem {
  id: string;
  text: string;
  createdAt: string;
}

interface AppContextProps {
  promptList: PromptItem[];
  addPrompt: (text: string) => void;
  removePrompt: (id: string) => void;
  clearPrompts: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [promptList, setPromptList] = useState<PromptItem[]>([
    { id: '1', text: 'Generate a creative blog post about AI', createdAt: new Date().toISOString() },
    { id: '2', text: 'Explain quantum computing in simple terms', createdAt: new Date().toISOString() },
  ]);

  const addPrompt = (text: string) => {
    const newPrompt: PromptItem = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      createdAt: new Date().toISOString(),
    };
    setPromptList((prev) => [newPrompt, ...prev]);
  };

  const removePrompt = (id: string) => {
    setPromptList((prev) => prev.filter((p) => p.id !== id));
  };

  const clearPrompts = () => {
    setPromptList([]);
  };

  return (
    <AppContext.Provider value={{ promptList, addPrompt, removePrompt, clearPrompts }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
