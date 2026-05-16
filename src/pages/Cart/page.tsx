import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const cartItems = [
  { id: 1, language: 'English', level: 'Advanced', tutor: 'Ms. Sara Al-Farsi', price: 49, flag: '🇬🇧', sessions: 8 },
  { id: 2, language: 'Arabic', level: 'Intermediate', tutor: 'Mr. Khalid Hassan', price: 39, flag: '🇸🇦', sessions: 6 },
  { id: 3, language: 'Mandarin', level: 'Beginner', tutor: 'Ms. Li Wei', price: 44, flag: '🇨🇳', sessions: 4 },
];

export default function Cart() {
  const [items, setItems] = useState(cartItems);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((a, i) => a + i.price, 0);
  const total = subtotal - discount;

  function removeItem(id: number) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === 'LEARN10') {
      const d = Math.round(subtotal * 0.1);
      setDiscount(d);
      setCouponMsg(`✅ Coupon applied! You save $${d}.`);
    } else {
      setCouponMsg('❌ Invalid coupon code.');
      setDiscount(0);
    }
  }

  function handleCheckout() {
    setCheckedOut(true);
    setTimeout(() => { setCheckedOut(false); setItems([]); }, 3000);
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
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200 dark:hover:shadow-blue-900 text-sm"
            >
              Proceed to Checkout
            </button>
            <p className="text-xs text-slate-400 dark:text-slate-400 text-center mt-4">🔒 Secure checkout · Cancel anytime</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
