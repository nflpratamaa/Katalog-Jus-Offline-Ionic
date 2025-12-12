// Product List Page - Halaman daftar produk
// NAUFAL AULIA PRATAMA - H1D023046

import React, { useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
} from '@ionic/react';
import { cart } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useProductStore } from '../stores/useProductStore';
import { useCartStore } from '../stores/useCartStore';
import ProductCard from '../components/ProductCard';
import './ProductListPage.css';

const ProductListPage: React.FC = () => {
  const history = useHistory();
  const { products, isLoading, init } = useProductStore();
  const { totalItems, loadCart } = useCartStore();

  useEffect(() => {
    init();
    loadCart();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="success">
          <IonTitle>
            <div>
              <div className="title-main">Katalog Produk</div>
              <div className="title-sub">NAUFAL AULIA PRATAMA - H1D023046</div>
            </div>
          </IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => history.push('/cart')}>
              <IonIcon icon={cart} />
              {totalItems > 0 && (
                <IonBadge color="danger" className="cart-badge">
                  {totalItems}
                </IonBadge>
              )}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {isLoading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" color="success" />
            <p>Memuat produk...</p>
          </div>
        ) : (
          <IonGrid>
            <IonRow>
              {products.map((product) => (
                <IonCol size="6" sizeMd="6" sizeLg="4" key={product.id}>
                  <ProductCard product={product} />
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
};

export default ProductListPage;
