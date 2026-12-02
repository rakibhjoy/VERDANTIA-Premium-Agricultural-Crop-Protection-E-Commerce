import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PRODUCTS } from '../data/catalog';

const StoreContext = createContext(null);

const INITIAL_ORDERS = [
  {
    id: 'VRD-2026-8412',
    date: '2026-11-26',
    status: 'In Transit',
    stepIndex: 2,
    paymentMethod: 'bKash',
    paymentStatus: 'Paid',
    total: 3850,
    customer: {
      name: 'Mahmudul Hasan',
      phone: '+880 1711-004821',
      address: 'Sherpur Road, Bogura Sadar, Rajshahi',
    },
    items: [
      {
        productId: 'coragen-pro-sc',
        name: 'Virtako Chlorantraniliprole 18.5 SC',
        packSize: '150 ml',
        price: 1280,
        quantity: 2,
        image: './images/prod-insecticide.jpg',
      },
      {
        productId: 'chelated-zinc-boron',
        name: 'Verdant Chelated Zinc & Boron Plus',
        packSize: '500 g',
        price: 920,
        quantity: 1,
        image: './images/prod-fertilizer.jpg',
      },
    ],
    timeline: [
      { label: 'Order Confirmed', date: 'Nov 26, 09:40 AM', detail: 'Verified by Verdantia Agronomy Desk', done: true },
      { label: 'Quality & Batch Sealed', date: 'Nov 26, 02:15 PM', detail: 'DAE batch authenticity seal verified', done: true },
      { label: 'In Transit to Regional Hub', date: 'Nov 27, 08:30 AM', detail: 'Dispatched via temperature-safe agri-courier to Bogura Hub', done: true },
      { label: 'Out for Farm-Gate Delivery', date: 'Estimated Nov 29', detail: 'Rider will call 30 mins prior to arrival', done: false },
    ],
  },
  {
    id: 'VRD-2026-7904',
    date: '2026-11-12',
    status: 'Delivered',
    stepIndex: 3,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Paid',
    total: 2190,
    customer: {
      name: 'Mahmudul Hasan',
      phone: '+880 1711-004821',
      address: 'Sherpur Road, Bogura Sadar, Rajshahi',
    },
    items: [
      {
        productId: 'amistar-top-sc',
        name: 'Amistar Dual Azoxystrobin SC',
        packSize: '250 ml',
        price: 1650,
        quantity: 1,
        image: './images/prod-fungicide.jpg',
      },
      {
        productId: 'hybrid-boro-paddy-seed',
        name: 'Shoshyo Gold Hybrid Boro Seed',
        packSize: '1 kg',
        price: 540,
        quantity: 1,
        image: './images/prod-seeds.jpg',
      },
    ],
    timeline: [
      { label: 'Order Confirmed', date: 'Nov 12, 10:12 AM', detail: 'Confirmed', done: true },
      { label: 'Quality & Batch Sealed', date: 'Nov 12, 03:00 PM', detail: 'Batch verified', done: true },
      { label: 'In Transit to Regional Hub', date: 'Nov 13, 07:45 AM', detail: 'Arrived Bogura Hub', done: true },
      { label: 'Delivered', date: 'Nov 14, 11:20 AM', detail: 'Signed by recipient', done: true },
    ],
  },
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() =>
    loadStorage('verdantia_cart', [
      {
        productId: 'coragen-pro-sc',
        packSize: '150 ml',
        quantity: 1,
      },
    ])
  );
  const [wishlist, setWishlist] = useState(() =>
    loadStorage('verdantia_wishlist', ['amistar-top-sc', 'hybrid-boro-paddy-seed'])
  );
  const [user, setUser] = useState(() => loadStorage('verdantia_user', null));
  const [orders, setOrders] = useState(() => loadStorage('verdantia_orders', INITIAL_ORDERS));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('verdantia_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('verdantia_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('verdantia_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('verdantia_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (productId, quantity = 1, packSize = null) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const chosenPack = packSize || product.defaultPack;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.packSize === chosenPack
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [...prev, { productId, packSize: chosenPack, quantity }];
      });
      showToast(`Added ${product.name} (${chosenPack}) to cart`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, packSize, quantity) => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.packSize === packSize))
      );
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.packSize === packSize
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId, packSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.packSize === packSize))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed ${product?.name || 'item'} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${product?.name || 'item'} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const login = useCallback(
    (email, name = 'Mahmudul Hasan') => {
      const profile = {
        name,
        email,
        phone: '+880 1711-004821',
        district: 'Bogura',
        address: 'Sherpur Road, Bogura Sadar, Rajshahi',
        memberSince: '2024',
      };
      setUser(profile);
      showToast(`Welcome back, ${name}`);
      return profile;
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  }, [showToast]);

  const placeOrder = useCallback(
    ({ customer, paymentMethod, discount = 0 }) => {
      const enrichedItems = cart
        .map((item) => {
          const prod = PRODUCTS.find((p) => p.id === item.productId);
          if (!prod) return null;
          return {
            productId: prod.id,
            name: prod.name,
            packSize: item.packSize,
            price: prod.price,
            quantity: item.quantity,
            image: prod.image,
          };
        })
        .filter(Boolean);

      const subtotal = enrichedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 120;
      const total = Math.max(0, subtotal + shipping - discount);
      const orderId = `VRD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder = {
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        status: 'Confirmed',
        stepIndex: 0,
        paymentMethod,
        paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending on Delivery' : 'Paid',
        total,
        customer,
        items: enrichedItems,
        timeline: [
          {
            label: 'Order Confirmed',
            date: 'Just now',
            detail: `Confirmed via ${paymentMethod}`,
            done: true,
          },
          {
            label: 'Quality & Batch Sealed',
            date: 'Pending',
            detail: 'DAE batch authenticity verification in queue',
            done: false,
          },
          {
            label: 'In Transit to Regional Hub',
            date: 'Pending',
            detail: `Scheduled dispatch to ${customer.district || 'Regional'} Hub`,
            done: false,
          },
          {
            label: 'Out for Farm-Gate Delivery',
            date: 'Estimated 2–3 business days',
            detail: 'Courier will call prior to arrival',
            done: false,
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${orderId} placed successfully!`);
      return newOrder;
    },
    [cart, showToast]
  );

  const detailedCart = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);

  const cartCount = detailedCart.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = detailedCart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart: detailedCart,
        cartCount,
        cartSubtotal,
        wishlist,
        user,
        orders,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        showToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        login,
        logout,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

