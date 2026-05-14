import React, {
  createContext,
  useContext,
  useState,
} from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface DrawerContextType {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const DrawerContext = createContext<DrawerContextType>({
  isOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function DrawerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DrawerContext.Provider
      value={{
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
      }}
    >
      {children}
    </DrawerContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useDrawer = () => useContext(DrawerContext);
