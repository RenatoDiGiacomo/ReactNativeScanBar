interface Brand {
  name?: string;
  picture?: string;
}

interface Ncm {
  description?: string;
}

export interface Produto {
  description?: string;
  thumbnail?: string;
  brand?: Brand;
  ncm?: Ncm;
}

export interface ProductContextType {
  product: Produto | null;
  setProduct: (product: Produto) => void;
}
