// ProductCard Component
// NAUFAL AULIA PRATAMA - H1D023046

import React from 'react';
import { IonCard, IonCardContent, IonButton, IonIcon, IonBadge } from '@ionic/react';
import { add, remove } from 'ionicons/icons';
import { Product } from '../models/Product';
import { useCartStore } from '../stores/useCartStore';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, isInCart, getCartItem, increaseQuantity, decreaseQuantity } = useCartStore();
  const cartItem = getCartItem(product.id);

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <IonCard className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=No+Image';
        }} />
      </div>
      <IonCardContent>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatRupiah(product.price)}</p>
        <p className="product-description">{product.description}</p>
        <p className="product-stock">Stok: {product.stock}</p>

        {!isInCart(product.id) ? (
          <IonButton expand="block" color="success" onClick={() => addToCart(product)}>
            <IonIcon slot="start" icon={add} />
            Tambah ke Keranjang
          </IonButton>
        ) : (
          <div className="quantity-controls">
            <IonButton color="success" onClick={() => decreaseQuantity(product.id)}>
              <IonIcon icon={remove} />
            </IonButton>
            <IonBadge color="success">{cartItem?.quantity || 0}</IonBadge>
            <IonButton color="success" onClick={() => increaseQuantity(product.id)}>
              <IonIcon icon={add} />
            </IonButton>
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default ProductCard;
