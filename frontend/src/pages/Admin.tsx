import { useState, useEffect } from 'react';
import { brandAPI, perfumeAPI, orderAPI } from '../services/api';
import type { Brand, Perfume, Order, User } from '../types';
import './Admin.css';

interface AdminProps {
  user: User;
  onLogout: () => void;
}

export default function Admin({ user, onLogout }: AdminProps) {
  const [activeTab, setActiveTab] = useState<'brands' | 'perfumes' | 'orders'>('brands');
  
  // Brands
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandForm, setBrandForm] = useState({ name: '', description: '', country: '', logoUrl: '' });
  const [editingBrand, setEditingBrand] = useState<number | null>(null);

  // Perfumes
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [perfumeForm, setPerfumeForm] = useState({
    name: '',
    description: '',
    price: '',
    size: '',
    stock: '',
    imageUrl: '',
    category: 'Unisex',
    brandId: '',
  });
  const [editingPerfume, setEditingPerfume] = useState<number | null>(null);

  // Orders
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    try {
      if (activeTab === 'brands') {
        const response = await brandAPI.getAll();
        setBrands(response.data);
      } else if (activeTab === 'perfumes') {
        const [perfumesRes, brandsRes] = await Promise.all([
          perfumeAPI.getAll(),
          brandAPI.getAll(),
        ]);
        setPerfumes(perfumesRes.data);
        setBrands(brandsRes.data);
      } else if (activeTab === 'orders') {
        const response = await orderAPI.getAll();
        setOrders(response.data);
      }
    } catch (error) {
      console.error('Veri yüklenemedi:', error);
    }
  };

  // Brand CRUD
  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBrand) {
        await brandAPI.update(editingBrand, brandForm);
      } else {
        await brandAPI.create(brandForm);
      }
      setBrandForm({ name: '', description: '', country: '', logoUrl: '' });
      setEditingBrand(null);
      loadData();
    } catch (error) {
      alert('İşlem başarısız!');
    }
  };

  const handleDeleteBrand = async (id: number) => {
    if (confirm('Bu markayı silmek istediğinize emin misiniz?')) {
      try {
        await brandAPI.delete(id);
        loadData();
      } catch (error) {
        alert('Silme başarısız!');
      }
    }
  };

  const handleEditBrand = (brand: Brand) => {
    setBrandForm({
      name: brand.name,
      description: brand.description || '',
      country: brand.country || '',
      logoUrl: brand.logoUrl || '',
    });
    setEditingBrand(brand.id);
  };

  // Perfume CRUD
  const handlePerfumeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...perfumeForm,
        price: parseFloat(perfumeForm.price),
        stock: parseInt(perfumeForm.stock),
        brandId: parseInt(perfumeForm.brandId),
      };

      if (editingPerfume) {
        await perfumeAPI.update(editingPerfume, data);
      } else {
        await perfumeAPI.create(data);
      }

      setPerfumeForm({
        name: '',
        description: '',
        price: '',
        size: '',
        stock: '',
        imageUrl: '',
        category: 'Unisex',
        brandId: '',
      });
      setEditingPerfume(null);
      loadData();
    } catch (error) {
      alert('İşlem başarısız!');
    }
  };

  const handleDeletePerfume = async (id: number) => {
    if (confirm('Bu parfümü silmek istediğinize emin misiniz?')) {
      try {
        await perfumeAPI.delete(id);
        loadData();
      } catch (error) {
        alert('Silme başarısız!');
      }
    }
  };

  const handleEditPerfume = (perfume: Perfume) => {
    setPerfumeForm({
      name: perfume.name,
      description: perfume.description || '',
      price: perfume.price.toString(),
      size: perfume.size,
      stock: perfume.stock.toString(),
      imageUrl: perfume.imageUrl || '',
      category: perfume.category || 'Unisex',
      brandId: perfume.brand.id.toString(),
    });
    setEditingPerfume(perfume.id);
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <div>
            <span className="logo">⚙️</span>
            <h1>Admin Paneli</h1>
          </div>
          <div className="user-section">
            <span>Hoş geldin, {user.fullName}!</span>
            <button className="logout-btn" onClick={onLogout}>
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="admin-content">
        {/* Tabs */}
        <div className="tabs">
          <button
            className={activeTab === 'brands' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('brands')}
          >
            🏷️ Markalar
          </button>
          <button
            className={activeTab === 'perfumes' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('perfumes')}
          >
            🧴 Parfümler
          </button>
          <button
            className={activeTab === 'orders' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('orders')}
          >
            📦 Siparişler
          </button>
        </div>

        {/* Brands Tab */}
        {activeTab === 'brands' && (
          <div className="tab-content">
            <div className="form-section">
              <h2>{editingBrand ? 'Marka Düzenle' : 'Yeni Marka Ekle'}</h2>
              <form onSubmit={handleBrandSubmit}>
                <input
                  type="text"
                  placeholder="Marka Adı"
                  value={brandForm.name}
                  onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Açıklama"
                  value={brandForm.description}
                  onChange={(e) => setBrandForm({ ...brandForm, description: e.target.value })}
                  rows={3}
                />
                <input
                  type="text"
                  placeholder="Ülke"
                  value={brandForm.country}
                  onChange={(e) => setBrandForm({ ...brandForm, country: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Logo URL"
                  value={brandForm.logoUrl}
                  onChange={(e) => setBrandForm({ ...brandForm, logoUrl: e.target.value })}
                />
                <div className="form-buttons">
                  <button type="submit" className="btn-primary">
                    {editingBrand ? 'Güncelle' : 'Ekle'}
                  </button>
                  {editingBrand && (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        setEditingBrand(null);
                        setBrandForm({ name: '', description: '', country: '', logoUrl: '' });
                      }}
                    >
                      İptal
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="data-section">
              <h2>Markalar ({brands.length})</h2>
              <div className="data-grid">
                {brands.map((brand) => (
                  <div key={brand.id} className="data-card">
                    <div className="card-content">
                      <h3>{brand.name}</h3>
                      <p>{brand.description}</p>
                      <span className="badge">{brand.country}</span>
                      <span className="badge">{brand.perfumes?.length || 0} parfüm</span>
                    </div>
                    <div className="card-actions">
                      <button onClick={() => handleEditBrand(brand)}>✏️</button>
                      <button onClick={() => handleDeleteBrand(brand.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Perfumes Tab */}
        {activeTab === 'perfumes' && (
          <div className="tab-content">
            <div className="form-section">
              <h2>{editingPerfume ? 'Parfüm Düzenle' : 'Yeni Parfüm Ekle'}</h2>
              <form onSubmit={handlePerfumeSubmit}>
                <input
                  type="text"
                  placeholder="Parfüm Adı"
                  value={perfumeForm.name}
                  onChange={(e) => setPerfumeForm({ ...perfumeForm, name: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Açıklama"
                  value={perfumeForm.description}
                  onChange={(e) => setPerfumeForm({ ...perfumeForm, description: e.target.value })}
                  rows={3}
                />
                <div className="form-row">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Fiyat"
                    value={perfumeForm.price}
                    onChange={(e) => setPerfumeForm({ ...perfumeForm, price: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Boyut (50ml)"
                    value={perfumeForm.size}
                    onChange={(e) => setPerfumeForm({ ...perfumeForm, size: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Stok"
                    value={perfumeForm.stock}
                    onChange={(e) => setPerfumeForm({ ...perfumeForm, stock: e.target.value })}
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Resim URL"
                  value={perfumeForm.imageUrl}
                  onChange={(e) => setPerfumeForm({ ...perfumeForm, imageUrl: e.target.value })}
                />
                <div className="form-row">
                  <select
                    value={perfumeForm.category}
                    onChange={(e) => setPerfumeForm({ ...perfumeForm, category: e.target.value })}
                  >
                    <option value="Erkek">Erkek</option>
                    <option value="Kadın">Kadın</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                  <select
                    value={perfumeForm.brandId}
                    onChange={(e) => setPerfumeForm({ ...perfumeForm, brandId: e.target.value })}
                    required
                  >
                    <option value="">Marka Seç</option>
                    {brands.map((brand) => (
                      <option key={brand.id} value={brand.id}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-buttons">
                  <button type="submit" className="btn-primary">
                    {editingPerfume ? 'Güncelle' : 'Ekle'}
                  </button>
                  {editingPerfume && (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        setEditingPerfume(null);
                        setPerfumeForm({
                          name: '',
                          description: '',
                          price: '',
                          size: '',
                          stock: '',
                          imageUrl: '',
                          category: 'Unisex',
                          brandId: '',
                        });
                      }}
                    >
                      İptal
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="data-section">
              <h2>Parfümler ({perfumes.length})</h2>
              <div className="perfume-list">
                {perfumes.map((perfume) => (
                  <div key={perfume.id} className="perfume-item">
                    <div className="perfume-item-info">
                      <h4>{perfume.name}</h4>
                      <p className="brand-tag">{perfume.brand?.name}</p>
                      <div className="perfume-details">
                        <span>{perfume.size}</span>
                        <span>{perfume.category}</span>
                        <span>{Number(perfume.price).toFixed(2)} ₺</span>
                        <span>Stok: {perfume.stock}</span>
                      </div>
                    </div>
                    <div className="card-actions">
                      <button onClick={() => handleEditPerfume(perfume)}>✏️</button>
                      <button onClick={() => handleDeletePerfume(perfume.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content">
            <h2>Siparişler ({orders.length})</h2>
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div>
                      <strong>Sipariş #{order.id}</strong>
                      <span className={`order-status status-${order.status}`}>
                        {order.status}
                      </span>
                    </div>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                  <div className="order-body">
                    <p>
                      <strong>Müşteri:</strong> {order.user.fullName} ({order.user.email})
                    </p>
                    <p>
                      <strong>Adres:</strong> {order.shippingAddress}
                    </p>
                    <p>
                      <strong>Ürünler:</strong>
                    </p>
                    <ul className="order-items">
                      {order.items.map((item) => (
                        <li key={item.id}>
                          {item.perfume.brand?.name} - {item.perfume.name} ({item.perfume.size})
                          <strong> x{item.quantity}</strong>
                          <span style={{marginLeft: '10px', color: '#666'}}>
                            {(Number(item.price) * item.quantity).toFixed(2)} ₺
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="order-total">
                      <strong>Toplam:</strong> {Number(order.totalPrice).toFixed(2)} ₺
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}