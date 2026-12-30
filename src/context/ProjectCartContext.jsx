import React, { createContext, useContext, useState } from 'react';

const ProjectCartContext = createContext(null);

export function ProjectCartProvider({ children }) {
  const [compareSlugs, setCompareSlugs] = useState([]);
  const [builderSelections, setBuilderSelections] = useState([
    { id: 'website_business', quantity: 1 },
  ]);
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'info') => {
    setToast({ message, tone, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3600);
  };

  const toggleCompare = (slug) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 4) {
        showToast('You can compare up to 4 packages at a time.', 'warning');
        return prev;
      }
      showToast('Added package to comparison bar.', 'success');
      return [...prev, slug];
    });
  };

  const clearCompare = () => setCompareSlugs([]);

  const addBuilderItem = (id, qty = 1) => {
    setBuilderSelections((prev) => {
      const existing = prev.find((p) => p.id === id);
      if (existing) {
        return prev.map((p) => (p.id === id ? { ...p, quantity: Math.min(50, p.quantity + qty) } : p));
      }
      return [...prev, { id, quantity: qty }];
    });
    showToast('Added to custom package builder.', 'success');
  };

  const updateBuilderQty = (id, quantity) => {
    if (quantity <= 0) {
      setBuilderSelections((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    setBuilderSelections((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: Math.min(50, quantity) } : p))
    );
  };

  const removeBuilderItem = (id) => {
    setBuilderSelections((prev) => prev.filter((p) => p.id !== id));
  };

  const clearBuilder = () => setBuilderSelections([]);

  return (
    <ProjectCartContext.Provider
      value={{
        compareSlugs,
        toggleCompare,
        clearCompare,
        builderSelections,
        setBuilderSelections,
        addBuilderItem,
        updateBuilderQty,
        removeBuilderItem,
        clearBuilder,
        toast,
        showToast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </ProjectCartContext.Provider>
  );
}

export function useProjectCart() {
  const ctx = useContext(ProjectCartContext);
  if (!ctx) throw new Error('useProjectCart must be used inside ProjectCartProvider');
  return ctx;
}
