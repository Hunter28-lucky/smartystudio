import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS, getProductBySlug } from '../data/catalog';
import { normalizeImagePath } from '../lib/media';

export interface CartItem {
  key: string;
  productSlug: string;
  name: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  paymentMethod: 'upi' | 'card' | 'cod';
  address: {
    fullName: string;
    phone: string;
    street: string;
    pin: string;
    city: string;
    state: string;
  };
}

interface StoreContextValue {
  cart: CartItem[];
  bagCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  totalWithDelivery: number;
  totalBeforeDelivery: number;
  couponCode: string | null;
  wishlist: string[];
  orders: OrderRecord[];
  toast: string | null;
  addToBag: (payload: {
    productSlug: string;
    color?: string;
    size?: string;
    qty?: number;
  }) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productSlug: string) => void;
  isWishlisted: (productSlug: string) => boolean;
  applyCoupon: (rawCode: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (order: Omit<OrderRecord, 'id' | 'createdAt'>) => OrderRecord;
  showToast: (message: string) => void;
}

const STORAGE_KEY = 'smarty-stylo-store-v1';

interface PersistedState {
  cart: CartItem[];
  wishlist: string[];
  couponCode: string | null;
  orders: OrderRecord[];
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: [], wishlist: [], couponCode: null, orders: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      cart: Array.isArray(parsed.cart)
        ? parsed.cart.map((item) => ({
            ...item,
            image: normalizeImagePath(item.image ?? ''),
          }))
        : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      couponCode: typeof parsed.couponCode === 'string' ? parsed.couponCode : null,
      orders: Array.isArray(parsed.orders)
        ? parsed.orders.map((order) => ({
            ...order,
            items: Array.isArray(order.items)
              ? order.items.map((item) => ({
                  ...item,
                  image: normalizeImagePath(item.image ?? ''),
                }))
              : [],
          }))
        : [],
    };
  } catch {
    return { cart: [], wishlist: [], couponCode: null, orders: [] };
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState<PersistedState>(() => loadState());
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [wishlist, setWishlist] = useState<string[]>(initial.wishlist);
  const [couponCode, setCouponCode] = useState<string | null>(initial.couponCode);
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = { cart, wishlist, couponCode, orders };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [cart, wishlist, couponCode, orders]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const addToBag = useCallback(
    ({
      productSlug,
      color,
      size,
      qty = 1,
    }: {
      productSlug: string;
      color?: string;
      size?: string;
      qty?: number;
    }) => {
      const product = getProductBySlug(productSlug);
      if (!product) return;
      const chosenColor = color ?? product.defaultColor;
      const chosenSize = size ?? product.defaultSize;
      const swatchImg = product.swatches?.find((s) => s.label === chosenColor)?.image;
      const image = swatchImg ?? product.cardImage;
      const key = `${product.slug}__${chosenColor ?? ''}__${chosenSize ?? ''}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            productSlug: product.slug,
            name: product.name,
            price: product.price,
            image,
            color: chosenColor,
            size: chosenSize,
            qty,
          },
        ];
      });
      showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Removed from bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productSlug: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productSlug);
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return exists ? prev.filter((s) => s !== productSlug) : [...prev, productSlug];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productSlug: string) => wishlist.includes(productSlug),
    [wishlist]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.qty, 0),
    [cart]
  );

  const bagCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);

  const { discount, deliveryFee } = useMemo(() => {
    if (cart.length === 0) return { discount: 0, deliveryFee: 0 };
    const coupon = couponCode ? COUPONS[couponCode] : undefined;
    let disc = 0;
    let shipping = 50;
    if (coupon) {
      if (coupon.type === 'percent') {
        disc = Math.round((subtotal * coupon.value) / 100);
      } else if (coupon.type === 'flat') {
        if (!coupon.minSubtotal || subtotal >= coupon.minSubtotal) {
          disc = coupon.value;
        }
      } else if (coupon.type === 'shipping') {
        shipping = 0;
      }
    }
    return { discount: Math.min(disc, subtotal), deliveryFee: shipping };
  }, [cart.length, couponCode, subtotal]);

  const totalBeforeDelivery = Math.max(0, subtotal - discount);
  const totalWithDelivery = totalBeforeDelivery + deliveryFee;

  const applyCoupon = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      if (!code) return { ok: false, message: 'Enter a coupon code.' };
      const coupon = COUPONS[code];
      if (!coupon) {
        return { ok: false, message: 'Invalid code. Try STYLO10, DROP100, or FREESHIP.' };
      }
      if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
        return {
          ok: false,
          message: `${code} needs a minimum bag subtotal of ₹${coupon.minSubtotal}.`,
        };
      }
      setCouponCode(code);
      return { ok: true, message: `${code} applied — ${coupon.label}` };
    },
    [subtotal]
  );

  const removeCoupon = useCallback(() => setCouponCode(null), []);

  const placeOrder = useCallback(
    (orderData: Omit<OrderRecord, 'id' | 'createdAt'>): OrderRecord => {
      const order: OrderRecord = {
        ...orderData,
        id: `SS-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCouponCode(null);
      return order;
    },
    []
  );

  const value: StoreContextValue = useMemo(
    () => ({
      cart,
      bagCount,
      subtotal,
      discount,
      deliveryFee,
      totalBeforeDelivery,
      totalWithDelivery,
      couponCode,
      wishlist,
      orders,
      toast,
      addToBag,
      updateQty,
      removeItem,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
      placeOrder,
      showToast,
    }),
    [
      cart,
      bagCount,
      subtotal,
      discount,
      deliveryFee,
      totalBeforeDelivery,
      totalWithDelivery,
      couponCode,
      wishlist,
      orders,
      toast,
      addToBag,
      updateQty,
      removeItem,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
      placeOrder,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
