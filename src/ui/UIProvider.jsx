import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <UIContext.Provider value={{ notify }}>
      {children}

      {/* TOAST */}
      {toast && (
        <div
          className="
            fixed bottom-6 left-1/2 z-50
            px-4 py-2
            text-white
            bg-white/5
            border border-white/10 rounded-xl
            backdrop-blur-xl shadow-lg animate-pulse
            -translate-x-1/2
          "
        >
          {toast}
        </div>
      )}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
