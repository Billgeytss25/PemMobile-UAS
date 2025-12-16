import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadHistory, saveHistory } from '../storage/historyStorage';

const ScanHistoryContext = createContext(null);

export function ScanHistoryProvider({ children }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    (async () => {
      const stored = await loadHistory();
      setHistory(Array.isArray(stored) ? stored : []);
    })();
  }, []);

  const addRecord = async (record) => {
    const newHistory = [record, ...history];
    setHistory(newHistory);
    await saveHistory(newHistory);
  };

  const clearHistory = async () => {
    setHistory([]);
    await saveHistory([]);
  };

  return (
    <ScanHistoryContext.Provider value={{ history, addRecord, clearHistory }}>
      {children}
    </ScanHistoryContext.Provider>
  );
}

export function useScanHistory() {
  const ctx = useContext(ScanHistoryContext);
  if (!ctx) throw new Error('useScanHistory harus dibungkus ScanHistoryProvider');
  return ctx;
}
