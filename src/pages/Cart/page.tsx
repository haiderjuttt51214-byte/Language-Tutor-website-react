import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

interface CartItem {
  id: number;
  language: string;
  level: string;
  tutor: string;
  price: number;
  originalPrice: number;
  flag: string;
  sessions: number;
  duration: string;
  rating: number;
  students: number;
  description: string;
  features: string[];
  category: string;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple' | 'google';
  name: string;
  icon: string;
  details?: string;
}

const cartItems: CartItem[] = [
  { 
    id: 1, 
    language: 'English', 
    level: 'Advanced', 
    tutor: 'Ms. Sara Al-Farsi', 
    price: 49, 
    originalPrice: 69,
    flag: '🇬🇧', 
    sessions: 8,
    duration: '12 weeks',
    rating: 4.9,
    students: 1250,
    description: 'Master advanced English conversation, business communication, and academic writing.',
    features: ['Live 1-on-1 sessions', 'Homework assignments', 'Progress tracking', 'Certificate'],
    category: 'Business English'
  },
  { 
    id: 2, 
    language: 'Arabic', 
    level: 'Intermediate', 
    tutor: 'Mr. Khalid Hassan', 
    price: 39, 
    originalPrice: 55,
    flag: '🇸🇦', 
    sessions: 6,
    duration: '10 weeks',
    rating: 4.7,
    students: 890,
    description: 'Develop intermediate Arabic skills with focus on Modern Standard Arabic and conversation.',
    features: ['Interactive lessons', 'Cultural insights', 'Speaking practice', 'Writing exercises'],
    category: 'Conversational Arabic'
  },
  { 
    id: 3, 
    language: 'Mandarin', 
    level: 'Beginner', 
    tutor: 'Ms. Li Wei', 
    price: 44, 
    originalPrice: 60,
    flag: '🇨🇳', 
    sessions: 4,
    duration: '8 weeks',
    rating: 4.8,
    students: 2100,
    description: 'Start your Mandarin journey with pinyin, basic characters, and essential phrases.',
    features: ['Pinyin mastery', 'Character writing', 'Tone practice', 'Cultural context'],
    category: 'Beginner Chinese'
  },
];

const paymentMethods: PaymentMethod[] = [
  { id: 'card', type: 'card', name: 'Credit/Debit Card', icon: '💳', details: 'Visa, Mastercard, Amex' },
  { id: 'paypal', type: 'paypal', name: 'PayPal', icon: '🅿️', details: 'Pay with your PayPal account' },
  { id: 'apple', type: 'apple', name: 'Apple Pay', icon: '🍎', details: 'Touch ID or Face ID' },
  { id: 'google', type: 'google', name: 'Google Pay', icon: '🔵', details: 'Pay with Google' },
];

export default function Cart() {
  const [items, setItems] = useState(cartItems);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [checkedOut, setCheckedOut] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [quantities, setQuantities] = useState<{[key: number]: number}>({});
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  // Initialize quantities
  useState(() => {
    const initialQuantities: {[key: number]: number} = {};
    items.forEach(item => {
      initialQuantities[item.id] = 1;
    });
    setQuantities(initialQuantities);
  });

  const subtotal = items.reduce((a, i) => a + (i.price * (quantities[i.id] || 1)), 0);
  const savings = items.reduce((a, i) => a + ((i.originalPrice - i.price) * (quantities[i.id] || 1)), 0);
  const tax = Math.round(subtotal * 0.08); // 8% tax
  const total = subtotal - discount + tax;

  function removeItem(id: number) {
    const itemToRemove = items.find(item => item.id === id);
    if (itemToRemove) {
      setSavedItems(prev => [...prev, itemToRemove]);
      setItems(prev => prev.filter(i => i.id !== id));
      setQuantities(prev => {
        const newQuantities = { ...prev };
        delete newQuantities[id];
        return newQuantities;
      });
    }
  }

  function updateQuantity(id: number, newQuantity: number) {
    if (newQuantity > 0 && newQuantity <= 5) {
      setQuantities(prev => ({ ...prev, [id]: newQuantity }));
    }
  }

  function moveToCart(item: CartItem) {
    setItems(prev => [...prev, item]);
    setSavedItems(prev => prev.filter(i => i.id !== item.id));
    setQuantities(prev => ({ ...prev, [item.id]: 1 }));
  }

  function applyCoupon() {
    const upperCoupon = coupon.trim().toUpperCase();
    if (upperCoupon === 'LEARN10') {
      const d = Math.round(subtotal * 0.1);
      setDiscount(d);
      setCouponMsg(`✅ Coupon applied! You save $${d}.`);
    } else if (upperCoupon === 'STUDENT20') {
      const d = Math.round(subtotal * 0.2);
      setDiscount(d);
      setCouponMsg(`✅ Student discount applied! You save $${d}.`);
    } else if (upperCoupon === 'FIRST50') {
      const d = Math.round(subtotal * 0.5);
      setDiscount(d);
      setCouponMsg(`✅ First-time buyer discount! You save $${d}.`);
    } else {
      setCouponMsg('❌ Invalid coupon code.');
      setDiscount(0);
    }
  }

  function handleCheckout() {
    if (items.length === 0) return;
    setShowPaymentForm(true);
  }

  function processPayment() {
    setCheckedOut(true);
    setShowPaymentForm(false);
    setTimeout(() => { 
      setCheckedOut(false); 
      setItems([]); 
      setQuantities({});
      setDiscount(0);
      setCoupon('');
      setCouponMsg('');
    }, 4000);
  }

  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-br from-indigo-100 via-blue-50 to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 px-6 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-3">Your Selection</p>
        <h1 className="text-5xl font-extrabold text-blue-900 dark:text-white mb-4">Shopping Cart</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">Review your chosen courses before checkout.</p>
      </section>

      <section className="py-16 px-6 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {checkedOut && (
              <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 rounded-2xl px-6 py-4 text-sm font-semibold text-center">
                🎉 Order placed successfully! Check your email for confirmation.
              </div>
            )}

            {items.length === 0 && !checkedOut && (
              <div className="bg-white dark:bg-gray-700 rounded-3xl p-12 text-center shadow-sm border border-slate-100 dark:border-gray-600">
                <p className="text-5xl mb-4">🛒</p>
                <p className="text-slate-500 dark:text-slate-300 font-medium">Your cart is empty.</p>
              </div>
            )}

            {items.map(item => (
              <div key={item.id} className="bg-white dark:bg-gray-700 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-gray-600 flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center text-3xl flex-shrink-0 shadow">
                  {item.flag}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 dark:text-white text-base">{item.language} — {item.level}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">Tutor: {item.tutor}</p>
                  <p className="text-xs text-blue-600 dark:text-sky-400 font-semibold mt-1">{item.sessions} live sessions / month</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xl font-extrabold text-blue-700 dark:text-sky-300">${item.price}<span className="text-xs font-normal text-slate-400">/mo</span></p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-2 text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white dark:bg-gray-700 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-600 h-fit">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-6 pb-4 border-b border-slate-100 dark:border-gray-600">Order Summary</h2>

            <div className="flex flex-col gap-3 text-sm mb-6">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal ({items.length} courses)</span>
                <span className="font-semibold">${subtotal}/mo</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount (LEARN10)</span>
                  <span className="font-semibold">−${discount}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold text-blue-700 dark:text-sky-300 text-base pt-3 border-t border-slate-100 dark:border-gray-600">
                <span>Total</span>
                <span>${total}/mo</span>
              </div>
            </div>

            {/* Coupon */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 bg-indigo-50 dark:bg-gray-600 border border-slate-200 dark:border-gray-500 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
              <button
                onClick={applyCoupon}
                className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-sky-300 text-xs font-bold px-3 py-2 rounded-xl hover:bg-blue-200 dark:hover:bg-blue-800 transition"
              >
                Apply
              </button>
            </div>
            {couponMsg && <p className="text-xs text-slate-500 dark:text-slate-300 mb-4">{couponMsg}</p>}
            <p className="text-xs text-slate-400 dark:text-slate-400 mb-5">Try code <strong>LEARN10</strong> for 10% off!</p>

            <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg text-sm mb-4"
            >
              {items.length === 0 ? 'Cart is Empty' : 'Proceed to Checkout'}
            </button>
            
            <div className="text-center space-y-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">🔒 Secure 256-bit SSL encryption</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">💰 30-day money-back guarantee</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">📱 Instant access on all devices</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
