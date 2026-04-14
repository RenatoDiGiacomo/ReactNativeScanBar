import { ProductContextType, Produto } from "@/types/Products";
import React, { createContext, useContext } from "react";

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: any) {
  const [product, setProduct] = React.useState<Produto | null>(null);

  return (
    <ProductContext.Provider value={{ setProduct, product }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProduct deve ser usado dentro do ProductProvider");
  }
  return context;
};
