import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      rate: 0,
      products: [],

      setRate: (newRate) => set({ rate: newRate }),

      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      updateProduct: (index, updatedProduct) =>
        set((state) => {
          const newProducts = [...state.products];
          newProducts[index] = updatedProduct;
          return { products: newProducts };
        }),

      deleteProduct: (index) =>
        set((state) => {
          const newProducts = [...state.products];
          newProducts.splice(index, 1);
          return { products: newProducts };
        }),
    }),
    {
      name: 'billing-app', // Key in localStorage
    }
  )
);

export default useStore;
