'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const EnquiryContext = createContext();

export function EnquiryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('cmo_enquiry_cart');
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing stored enquiry cart', e);
      }
    }
  }, []);

  // Save to localStorage when items change
  const saveItems = (newItems) => {
    setItems(newItems);
    localStorage.setItem('cmo_enquiry_cart', JSON.stringify(newItems));
  };

  const addItem = (product, quantity = 1, notes = '') => {
    const existingIndex = items.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      const newItems = [...items];
      newItems[existingIndex].quantity += quantity;
      if (notes) {
        newItems[existingIndex].notes = notes;
      }
      saveItems(newItems);
    } else {
      saveItems([...items, { ...product, quantity, notes }]);
    }
    setIsOpen(true); // Open drawer automatically when item is added
  };

  const removeItem = (productId) => {
    saveItems(items.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    saveItems(
      items.map(item => item.id === productId ? { ...item, quantity } : item)
    );
  };

  const clearCart = () => {
    saveItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <EnquiryContext.Provider value={{
      items,
      isOpen,
      setIsOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalCount
    }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
}
