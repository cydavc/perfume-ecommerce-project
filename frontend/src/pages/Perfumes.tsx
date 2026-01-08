import { useState, useEffect } from 'react';
import { perfumeAPI, orderAPI } from '../services/api';
import type { Perfume, User } from '../types';
import './Perfumes.css';

interface PerfumesProps {
  user: User;
  onLogout: () => void;
}

interface CartItem {
  perfume: Perfume;
  quantity: number;
}

export default function Perfumes({ user, onLogout }: PerfumesProps) {
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  useEffect(() => {
    loadPerfumes();
  }, []);

  const loadPerfumes = async () => {
    try {
      const response = await perfumeAPI.getAll();
      setPerfumes(response.data);
    } catch (error) {
      console.error('Parfümler yüklenemedi:', error);
    }
  };

  const addToCart = (perfume: Perfume) => {
    const existingItem = cart.find(item => item.perfume.id === perfume.id);
    
    if (existingItem) {
      // Stok kontrolü
      if (existingItem.quantity >= perfume.stock) {
        alert(`Maksimum stok miktarına ulaşıldı! (Stok: ${perfume.stock})`);
        return;
      }
      
      // Miktarı artır
      setCart(cart.map(item =>
        item.perfume.id === perfume.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Yeni ürün ekle
      setCart([...cart, { perfume, quantity: 1 }]);
    }
  };

  const removeFromCart = (perfumeId: number) => {
    setCart(cart.filter(item => item.perfume.id !== perfumeId));
  };

  const updateQuantity = (perfumeId: number, newQuantity: number) => {
    const item = cart.find(item => item.perfume.id === perfumeId);
    
    if (!item) return;
    
    if (newQuantity < 1) {
      removeFromCart(perfumeId);
      return;
    }
    
    if (newQuantity > item.perfume.stock) {
      alert(`Maksimum stok miktarı: ${item.perfume.stock}`);
      return;
    }
    
    setCart(cart.map(item =>
      item.perfume.id === perfumeId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (Number(item.perfume.price) * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleOrder = async () => {
    if (cart.length === 0) {
      alert('Sepetiniz boş!');
      return;
    }
    if (!shippingAddress.trim()) {
      alert('Lütfen teslimat adresinizi girin!');
      return;
    }

    try {
      // Parfüm ID'lerini miktarlarıyla birlikte düzleştir
      const perfumeIds: number[] = [];
      cart.forEach(item => {
        for (let i = 0; i < item.quantity; i++) {
          perfumeIds.push(item.perfume.id);
        }
      });

      await orderAPI.create({
        userId: user.id,
        perfumeIds,
        totalPrice: calculateTotal(),
        shippingAddress,
        notes: '',
      });
      
      alert('Siparişiniz başarıyla oluşturuldu! ✅');
      setCart([]);
      setShippingAddress('');
      setShowCart(false);
      loadPerfumes(); // Stokları güncelle
    } catch (error) {
      alert('Sipariş oluşturulamadı!');
    }
  };

  const filteredPerfumes = filterCategory
    ? perfumes.filter(p => p.category === filterCategory)
    : perfumes;

  return (
    <div className="perfumes-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo">🧴</span>
            <h1>Parfüm Mağazası</h1>
          </div>
          <div className="user-section">
            <span className="welcome">Hoş geldin, {user.fullName}!</span>
            <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
              🛒 Sepet ({getTotalItems()})
            </button>
            <button className="logout-btn" onClick={onLogout}>
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="main-content">
        {/* Filter */}
        <div className="filter-bar">
          <button
            className={filterCategory === '' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterCategory('')}
          >
            Tümü
          </button>
          <button
            className={filterCategory === 'Erkek' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterCategory('Erkek')}
          >
            Erkek
          </button>
          <button
            className={filterCategory === 'Kadın' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterCategory('Kadın')}
          >
            Kadın
          </button>
          <button
            className={filterCategory === 'Unisex' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilterCategory('Unisex')}
          >
            Unisex
          </button>
        </div>

        {/* Perfume Grid */}
        <div className="perfumes-grid">
          {filteredPerfumes.map((perfume) => (
            <div key={perfume.id} className="perfume-card">
              <div className="perfume-image">
                {perfume.imageUrl ? (
                  <img src={perfume.imageUrl} alt={perfume.name} />
                ) : (
                  <div className="no-image">🧴</div>
                )}
              </div>
              <div className="perfume-info">
                <div className="brand-name">{perfume.brand?.name}</div>
                <h3>{perfume.name}</h3>
                <p className="description">{perfume.description}</p>
                <div className="details">
                  <span className="size">{perfume.size}</span>
                  <span className="category">{perfume.category}</span>
                </div>
                <div className="price-section">
                  <span className="price">{Number(perfume.price).toFixed(2)} ₺</span>
                  <span className="stock">Stok: {perfume.stock}</span>
                </div>
                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(perfume)}
                  disabled={perfume.stock === 0}
                >
                  {perfume.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="cart-modal">
          <div className="cart-content">
            <div className="cart-header">
              <h2>🛒 Sepetim ({getTotalItems()} ürün)</h2>
              <button className="close-btn" onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Sepetiniz boş</p>
              ) : (
                cart.map((item) => (
                  <div key={item.perfume.id} className="cart-item">
                    <div>
                      <strong>{item.perfume.name}</strong>
                      <span className="cart-item-brand">{item.perfume.brand?.name}</span>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.perfume.id, item.quantity - 1)}>
                          −
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.perfume.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-right">
                      <span>{(Number(item.perfume.price) * item.quantity).toFixed(2)} ₺</span>
                      <button onClick={() => removeFromCart(item.perfume.id)}>🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <>
                <div className="cart-total">
                  <strong>Toplam:</strong>
                  <span className="total-price">{calculateTotal()} ₺</span>
                </div>
                <div className="shipping-form">
                  <label>Teslimat Adresi</label>
                  <textarea
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Teslimat adresinizi girin..."
                    rows={3}
                  />
                </div>
                <button className="order-btn" onClick={handleOrder}>
                  Siparişi Tamamla
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}