// Cart Page - Halaman keranjang belanja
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
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonBadge,
  IonFooter,
  IonAlert,
} from '@ionic/react';
import { arrowBack, trash, add, remove, cart } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useCartStore } from '../stores/useCartStore';
import './CartPage.css';

const CartPage: React.FC = () => {
  const history = useHistory();
  const { cartItems, totalPrice, totalItems, loadCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
    useCartStore();

  const [showDeleteAlert, setShowDeleteAlert] = React.useState(false);
  const [showCheckoutAlert, setShowCheckoutAlert] = React.useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = React.useState(false);
  const [deleteProductId, setDeleteProductId] = React.useState('');

  useEffect(() => {
    loadCart();
  }, []);

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleDeleteClick = (productId: string) => {
    setDeleteProductId(productId);
    setShowDeleteAlert(true);
  };

  const confirmDelete = () => {
    removeFromCart(deleteProductId);
    setShowDeleteAlert(false);
  };

  const handleCheckout = () => {
    setShowCheckoutAlert(true);
  };

  const confirmCheckout = () => {
    setShowCheckoutAlert(false);
    setShowSuccessAlert(true);
    clearCart();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="success">
          <IonButtons slot="start">
            <IonButton onClick={() => history.goBack()}>
              <IonIcon icon={arrowBack} />
            </IonButton>
          </IonButtons>
          <IonTitle>Keranjang Belanja</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <IonIcon icon={cart} style={{ fontSize: '64px', color: '#ccc' }} />
            <p>Keranjang Kosong</p>
            <IonButton color="success" onClick={() => history.push('/')}>
              Belanja Sekarang
            </IonButton>
          </div>
        ) : (
          <IonList>
            {cartItems.map((item) => (
              <IonItem key={item.productId}>
                <IonThumbnail slot="start">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/80?text=No+Image';
                    }}
                  />
                </IonThumbnail>
                <IonLabel>
                  <h2>{item.productName}</h2>
                  <p>{formatRupiah(item.productPrice)}</p>
                  <p className="subtotal">Subtotal: {formatRupiah(item.productPrice * item.quantity)}</p>
                </IonLabel>
                <div className="cart-item-actions">
                  <div className="quantity-controls-cart">
                    <IonButton size="small" color="success" onClick={() => decreaseQuantity(item.productId)}>
                      <IonIcon icon={remove} />
                    </IonButton>
                    <IonBadge color="success">{item.quantity}</IonBadge>
                    <IonButton size="small" color="success" onClick={() => increaseQuantity(item.productId)}>
                      <IonIcon icon={add} />
                    </IonButton>
                  </div>
                  <IonButton color="danger" onClick={() => handleDeleteClick(item.productId)}>
                    <IonIcon icon={trash} />
                  </IonButton>
                </div>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>

      {cartItems.length > 0 && (
        <IonFooter>
          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Item:</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="summary-row">
              <span>Total Harga:</span>
              <strong className="total-price">{formatRupiah(totalPrice)}</strong>
            </div>
            <IonButton expand="block" color="success" onClick={handleCheckout}>
              Checkout
            </IonButton>
          </div>
        </IonFooter>
      )}

      {/* Delete Confirmation Alert */}
      <IonAlert
        isOpen={showDeleteAlert}
        onDidDismiss={() => setShowDeleteAlert(false)}
        header="Hapus Item"
        message="Apakah Anda yakin ingin menghapus item ini dari keranjang?"
        buttons={[
          { text: 'Batal', role: 'cancel' },
          { text: 'Hapus', handler: confirmDelete },
        ]}
      />

      {/* Checkout Confirmation Alert */}
      <IonAlert
        isOpen={showCheckoutAlert}
        onDidDismiss={() => setShowCheckoutAlert(false)}
        header="Konfirmasi Checkout"
        message={`Total Pembayaran: ${formatRupiah(totalPrice)}. Lanjutkan checkout?`}
        buttons={[
          { text: 'Batal', role: 'cancel' },
          { text: 'Ya', handler: confirmCheckout },
        ]}
      />

      {/* Success Alert */}
      <IonAlert
        isOpen={showSuccessAlert}
        onDidDismiss={() => {
          setShowSuccessAlert(false);
          history.push('/');
        }}
        header="Berhasil!"
        message="Pesanan Anda berhasil diproses. Terima kasih!"
        buttons={['OK']}
      />
    </IonPage>
  );
};

export default CartPage;
