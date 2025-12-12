// CartItem Model - Data structure untuk item di keranjang
// NAUFAL AULIA PRATAMA - H1D023046

export interface CartItem {
  productId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  quantity: number;
}

export const createCartItemFromProduct = (product: any, quantity: number = 1): CartItem => {
  return {
    productId: product.id,
    productName: product.name,
    productPrice: product.price,
    productImage: product.image,
    quantity,
  };
};
