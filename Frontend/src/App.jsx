import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero3DShowcase from './components/Hero3DShowcase';
import CategoryShowcase from './components/CategoryShowcase';
import ProductGrid from './components/ProductGrid';
import TrustBanner from './components/TrustBanner';
import Footer from './components/Footer';
import LiveCustomizerModal from './components/LiveCustomizerModal';
import ProductDetailModal from './components/ProductDetailModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AdminDashboardModal from './components/AdminDashboardModal';
import PrintStudioModal from './components/PrintStudioModal';
import FloatingActionBar from './components/FloatingActionBar';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [customizerProduct, setCustomizerProduct] = useState('mug');
  const [isPrintStudioOpen, setIsPrintStudioOpen] = useState(false);
  
  // Product Detail Modal & Order Tracking state
  const [selectedProductForDetail, setSelectedProductForDetail] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);

  // Checkout & Admin Modal state
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState({ grandTotal: 0, includeGiftWrap: true, deliveryCost: 0 });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Orders State (Synced across Checkout, Tracking, and Admin Studio)
  const [ordersList, setOrdersList] = useState([
    {
      orderNumber: 'CPS-2026-8492',
      customer: {
        name: 'Rahul Verma',
        phone: '9980761940',
        address: 'B-402, Green Glen Layout, Bellandur',
        city: 'Bangalore',
        pincode: '560103'
      },
      items: [
        {
          name: 'Custom Couple Magic Reveal Mug',
          price: 399,
          quantity: 1,
          image: '/banner.jpg',
          customHeading: 'Together Forever',
          isCustomized: true
        }
      ],
      grandTotal: 448,
      includeGiftWrap: true,
      deliveryCost: 0,
      paymentMethod: 'upi',
      status: 'in_printing',
      date: '14 Nov 2026'
    }
  ]);

  const [notification, setNotification] = useState(null);

  // Cart state
  const [cartItems, setCartItems] = useState([
    {
      id: 'init-magic-mug',
      name: 'Custom Couple Magic Reveal Mug',
      price: 399,
      image: '/banner.jpg',
      customHeading: 'Together Forever',
      customSubtext: 'Rohit & Priya',
      font: 'Dancing Script',
      quantity: 1,
      isCustomized: true
    }
  ]);

  // Toast notification helper
  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Open customizer for specific product
  const handleOpenCustomizer = (productType = 'mug') => {
    setCustomizerProduct(productType);
    setIsCustomizerOpen(true);
  };

  // Open product detail modal
  const handleOpenDetailModal = (product) => {
    setSelectedProductForDetail(product);
    setIsDetailModalOpen(true);
  };

  // Add item to cart
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + (product.quantity || 1) } : item
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
    showToast(`Added "${product.name}" to cart! 🎁`);
  };

  // Quantity updates
  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  // Remove item
  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    showToast('Item removed from cart.');
  };

  // Select category and scroll to products
  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle open checkout
  const handleOpenCheckout = ({ grandTotal, includeGiftWrap, deliveryCost }) => {
    setCheckoutData({ grandTotal, includeGiftWrap, deliveryCost });
    setIsCheckoutModalOpen(true);
  };

  // On order placed successfully
  const handleOrderSuccess = (newOrder) => {
    setOrdersList(prev => [newOrder, ...prev]);
    setCartItems([]); // Clear cart
    showToast(`Order #${newOrder.orderNumber} confirmed! 🎉`);
  };

  // Admin order status update
  const handleUpdateOrderStatus = (orderNumber, newStatus) => {
    setOrdersList(prev =>
      prev.map(ord => ord.orderNumber === orderNumber ? { ...ord, status: newStatus } : ord)
    );
    showToast(`Order #${orderNumber} marked as ${newStatus}!`);
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#07090E] text-[#E2E8F0] selection:bg-[#E5A93C] selection:text-black pb-16 md:pb-0">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-20 md:bottom-6 right-6 z-50 animate-bounce">
          <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#172033] to-[#0D1424] border border-[#E5A93C]/50 text-white text-xs font-semibold shadow-2xl flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#F5C563]" />
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* Luxury Sticky Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomizer={handleOpenCustomizer}
        onOpenPrintStudio={() => setIsPrintStudioOpen(true)}
        onOpenTracking={() => setIsTrackingModalOpen(true)}
        onSelectCategory={handleSelectCategory}
        activeCategory={activeCategory}
      />

      <main>
        {/* Hero Section with Interactive 3D Mockup Studio */}
        <Hero3DShowcase
          onOpenCustomizer={handleOpenCustomizer}
          onQuickAddToCart={handleAddToCart}
        />

        {/* Categories matching the exact banner icons */}
        <CategoryShowcase
          onSelectCategory={handleSelectCategory}
          activeCategory={activeCategory}
        />

        {/* Dynamic Products Catalog with Live Filters & Search */}
        <ProductGrid
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onCustomize={handleOpenCustomizer}
          onAddToCart={handleAddToCart}
          onViewDetail={handleOpenDetailModal}
        />

        {/* Trust Badges & Social Proof */}
        <TrustBanner />
      </main>

      {/* Footer with Studio Contacts, WhatsApp links & Admin link */}
      <Footer 
        onOpenCustomizer={() => handleOpenCustomizer('mug')} 
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Floating Bottom Action Bar for Mobile Users */}
      <FloatingActionBar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomizer={handleOpenCustomizer}
        onOpenTracking={() => setIsTrackingModalOpen(true)}
      />

      {/* Product Quick View / Detail Modal */}
      {isDetailModalOpen && (
        <ProductDetailModal
          product={selectedProductForDetail}
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          onCustomize={handleOpenCustomizer}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Live Order Tracking Modal */}
      {isTrackingModalOpen && (
        <OrderTrackingModal
          isOpen={isTrackingModalOpen}
          onClose={() => setIsTrackingModalOpen(false)}
        />
      )}

      {/* Interactive 3D Live Customizer Modal */}
      {isCustomizerOpen && (
        <LiveCustomizerModal
          isOpen={isCustomizerOpen}
          onClose={() => setIsCustomizerOpen(false)}
          initialProduct={customizerProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCartItems([])}
          onOpenCheckout={handleOpenCheckout}
        />
      )}

      {/* Instant Seamless Checkout Modal (UPI QR / WhatsApp / COD) */}
      {isCheckoutModalOpen && (
        <CheckoutModal
          isOpen={isCheckoutModalOpen}
          onClose={() => setIsCheckoutModalOpen(false)}
          cartItems={cartItems}
          grandTotal={checkoutData.grandTotal}
          includeGiftWrap={checkoutData.includeGiftWrap}
          deliveryCost={checkoutData.deliveryCost}
          onOrderSuccess={handleOrderSuccess}
        />
      )}

      {/* Studio Command Center / Admin Dashboard Modal */}
      {isAdminModalOpen && (
        <AdminDashboardModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          orders={ordersList}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      )}

      {/* Sublimation Print Studio (A4 Sheet Layout Designer) */}
      {isPrintStudioOpen && (
        <PrintStudioModal
          isOpen={isPrintStudioOpen}
          onClose={() => setIsPrintStudioOpen(false)}
        />
      )}

    </div>
  );
}
