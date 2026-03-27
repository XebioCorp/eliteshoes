'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Minus, Plus, ArrowRight, ShieldCheck, Trash2, Tag, Check, X, MapPin, Package, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore, useHypePointsStore } from '@/store';
import Link from 'next/link';
import confetti from 'canvas-confetti';

/* ───── Constants ───── */
const VALID_COUPONS: Record<string, number> = {
  'ELITE10': 0.10, 'HYPE20': 0.20, 'MIDNIGHT15': 0.15, 'DROPS25': 0.25, 'WELCOME10': 0.10, 'VUELVE5': 0.05,
};

// Shipping rates by Peruvian department (USD)
const SHIPPING_RATES: Record<string, number> = {
  'Lima':          5.00,
  'Callao':        5.00,
  'Arequipa':      9.00,
  'Cusco':        11.00,
  'La Libertad':   9.00,
  'Piura':        10.00,
  'Lambayeque':    9.00,
  'Junín':        10.00,
  'Ica':           8.00,
  'Áncash':        9.00,
  'San Martín':   12.00,
  'Loreto':       15.00,
  'Ucayali':      14.00,
  'Puno':         12.00,
  'Cajamarca':    11.00,
  'Amazonas':     13.00,
  'Huánuco':      11.00,
  'Ayacucho':     11.00,
  'Apurímac':     11.00,
  'Moquegua':     10.00,
  'Tacna':        10.00,
  'Tumbes':       12.00,
  'Pasco':        11.00,
  'Huancavelica': 12.00,
  'Madre de Dios':16.00,
};

const STEPS = [
  { id: 0, label: 'Tu Carrito',   icon: Package },
  { id: 1, label: 'Envío',        icon: MapPin },
  { id: 2, label: 'Pago',         icon: CreditCard },
];

type Step = 0 | 1 | 2;

interface ShippingData {
  names: string;
  address: string;
  department: string;
  district: string;
  reference: string;
  phone: string;
}

const slide = {
  initial: (dir: number) => ({ x: dir * 60, opacity: 0 }),
  animate: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: -dir * 60, opacity: 0 }),
  transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
};

export default function Checkout() {
  const [step, setStep]           = useState<Step>(0);
  const [direction, setDirection] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'yape' | 'cash'>('yape');
  const [isProcessing, setIsProcessing]   = useState(false);
  const [isSuccess, setIsSuccess]         = useState(false);
  const [couponCode, setCouponCode]       = useState('');
  const [couponStatus, setCouponStatus]   = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [discount, setDiscount]           = useState(0);
  const [timeLeft, setTimeLeft]           = useState(585);
  const [shipping, setShipping]           = useState<ShippingData>({
    names: '', address: '', department: '', district: '', reference: '', phone: '',
  });
  const [shippingCost, setShippingCost]   = useState<number | null>(null);

  const { items, updateQuantity, removeItem, getSubtotal, clearCart } = useCartStore();
  const addHypePoints = useHypePointsStore(s => s.addPoints);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const subtotal      = getSubtotal();
  const discountAmt   = subtotal * discount;
  const cashSurcharge = paymentMethod === 'cash' ? 20.00 : 0;
  const calcShipping  = shippingCost ?? 0;
  const total         = subtotal - discountAmt + calcShipping + cashSurcharge;

  const applyCoupon = () => {
    const rate = VALID_COUPONS[couponCode.trim().toUpperCase()];
    if (rate) { setDiscount(rate); setCouponStatus('valid'); }
    else { setDiscount(0); setCouponStatus('invalid'); setTimeout(() => setCouponStatus('idle'), 2000); }
  };

  const calculateShipping = () => {
    const rate = SHIPPING_RATES[shipping.department];
    if (rate !== undefined) setShippingCost(rate);
  };

  const goTo = (next: Step) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const canGoToPayment = shipping.names && shipping.address && shipping.department && shipping.phone && shippingCost !== null;

  const handleCheckout = useCallback(() => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Award Hype Points: 1 pt per dollar spent
      const pts = Math.floor(total);
      addHypePoints(pts);
      clearCart();
      // Epic confetti
      const end = Date.now() + 2000;
      const colors = ['#000', '#fff', '#FFD700', '#FF6B35'];
      (function frame() {
        confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors });
        confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
    }, 2500);
  }, [total, addHypePoints, clearCart]);

  /* ── Success ── */
  if (isSuccess) return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-8 px-4 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
        className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mb-4">
        <ShieldCheck size={64} className="text-white" />
      </motion.div>
      <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase dark:text-white">¡Orden Confirmada!</h1>
      <p className="text-gray-500 dark:text-gray-400 text-lg max-w-md">
        Enviaremos tu pedido a <strong>{shipping.address}, {shipping.district}, {shipping.department}</strong>.
        Costo de envío: <strong>${calcShipping.toFixed(2)}</strong>.
      </p>
      <Link href="/profile" className="px-12 py-5 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-all mt-8 inline-block">
        Ver mi Perfil
      </Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-none dark:text-white">
          Pagar
        </h1>
        <div className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-2xl flex items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-widest opacity-60">Reservado por</span>
          <span className="text-3xl font-black tracking-tighter">{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* ── Step Indicator ── */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const active = step === s.id;
          const done   = step > s.id;
          return (
            <React.Fragment key={s.id}>
              <button
                onClick={() => done ? goTo(s.id as Step) : undefined}
                disabled={!done}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  active ? 'bg-black dark:bg-white text-white dark:text-black scale-105' :
                  done   ? 'bg-gray-100 dark:bg-white/10 text-black dark:text-white cursor-pointer hover:bg-gray-200 dark:hover:bg-white/20' :
                           'text-gray-300 dark:text-gray-600'
                }`}
              >
                {done ? <Check size={12}/> : <Icon size={12}/>}
                {s.label}
              </button>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 transition-colors ${done ? 'bg-black dark:bg-white' : 'bg-gray-100 dark:bg-white/10'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ── Step Content ── */}
      <AnimatePresence mode="wait" custom={direction}>
        {/* ─── STEP 0: Cart ─── */}
        {step === 0 && (
          <motion.div key="cart" custom={direction} variants={slide}
            initial="initial" animate="animate" exit="exit" className="space-y-6">
            <div className="space-y-3">
              {items.length === 0 ? (
                <div className="py-16 text-center text-gray-400 font-bold uppercase tracking-widest">
                  Tu carrito está vacío
                  <br />
                  <Link href="/kicks" className="mt-4 inline-block px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-xs hover:bg-gray-800 transition-colors">
                    Explorar Zapatillas
                  </Link>
                </div>
              ) : (
                items.map(item => (
                  <div key={`${item.sneaker.id}-${item.size}`}
                    className="flex items-center gap-6 bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 p-5 rounded-2xl">
                    <div className="w-20 shrink-0 aspect-square bg-gray-50 dark:bg-black/50 rounded-xl overflow-hidden flex items-center justify-center p-2">
                      <img src={item.sneaker.image} alt={item.sneaker.name} className="w-full h-auto object-contain" referrerPolicy="no-referrer"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-sm uppercase tracking-tight dark:text-white line-clamp-1">{item.sneaker.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Talla: {item.size}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateQuantity(item.sneaker.id, item.size, item.quantity - 1)}
                        className="p-1.5 bg-gray-50 dark:bg-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors dark:text-white">
                        <Minus size={12}/>
                      </button>
                      <span className="text-sm font-black w-4 text-center dark:text-white">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.sneaker.id, item.size, item.quantity + 1)}
                        className="p-1.5 bg-gray-50 dark:bg-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors dark:text-white">
                        <Plus size={12}/>
                      </button>
                      <button onClick={() => removeItem(item.sneaker.id, item.size)}
                        className="p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors ml-1">
                        <Trash2 size={12}/>
                      </button>
                    </div>
                    <p className="text-lg font-black tracking-tighter dark:text-white shrink-0">${(item.sneaker.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))
              )}
            </div>

            {/* Coupon */}
            {items.length > 0 && (
              <div className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-2xl p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2"><Tag size={12}/> Código de Descuento</p>
                <div className="flex gap-2">
                  <input type="text" value={couponCode} onChange={e => setCouponCode(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && applyCoupon()}
                    placeholder="Ej: ELITE10" disabled={couponStatus === 'valid'}
                    className="flex-1 px-4 py-3 bg-gray-50 dark:bg-black/50 border-2 border-transparent focus:border-black dark:focus:border-white outline-none text-sm font-bold uppercase tracking-widest dark:text-white dark:placeholder-gray-600 disabled:opacity-50 rounded-lg"/>
                  <motion.button onClick={applyCoupon} whileTap={{ scale: 0.95 }}
                    disabled={couponStatus === 'valid' || !couponCode}
                    className={`px-5 py-3 font-black text-sm uppercase tracking-widest transition-all rounded-lg disabled:opacity-40 ${couponStatus === 'valid' ? 'bg-green-500 text-white' : couponStatus === 'invalid' ? 'bg-red-500 text-white' : 'bg-black dark:bg-white text-white dark:text-black'}`}>
                    {couponStatus === 'valid' ? <Check size={16}/> : couponStatus === 'invalid' ? <X size={16}/> : 'Aplicar'}
                  </motion.button>
                </div>
                <AnimatePresence>
                  {couponStatus === 'valid' && <motion.p initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="text-green-500 text-xs font-bold uppercase tracking-widest">✓ {Math.round(discount*100)}% descuento aplicado</motion.p>}
                  {couponStatus === 'invalid' && <motion.p initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="text-red-500 text-xs font-bold uppercase tracking-widest">✗ Código inválido. Prueba: ELITE10</motion.p>}
                </AnimatePresence>
              </div>
            )}

            {items.length > 0 && (
              <div className="flex justify-between items-center pt-2">
                <div className="dark:text-white">
                  <p className="text-sm text-gray-400">Subtotal ({items.reduce((a,b)=>a+b.quantity,0)} artículos)</p>
                  <p className="text-3xl font-black tracking-tighter">${(subtotal - discountAmt).toFixed(2)}</p>
                </div>
                <button onClick={() => goTo(1)}
                  className="flex items-center gap-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 font-black uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-all group">
                  Continuar <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* ─── STEP 1: Shipping ─── */}
        {step === 1 && (
          <motion.div key="shipping" custom={direction} variants={slide}
            initial="initial" animate="animate" exit="exit" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Nombres completos', key: 'names', placeholder: 'Juan Pérez García' },
                { label: 'Teléfono / WhatsApp', key: 'phone', placeholder: '+51 987 654 321' },
                { label: 'Dirección exacta', key: 'address', placeholder: 'Av. Larco 1234' },
                { label: 'Distrito', key: 'district', placeholder: 'Miraflores' },
                { label: 'Referencia', key: 'reference', placeholder: 'Edificio azul, piso 3' },
              ].map(field => (
                <div key={field.key} className={field.key === 'address' || field.key === 'reference' ? 'md:col-span-2' : ''}>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{field.label}</label>
                  <input
                    type="text"
                    value={shipping[field.key as keyof ShippingData]}
                    onChange={e => setShipping(p => ({...p, [field.key]: e.target.value}))}
                    placeholder={field.placeholder}
                    className="w-full px-5 py-4 bg-white dark:bg-[#111] border-2 border-gray-100 dark:border-white/10 focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white dark:placeholder-gray-600 rounded-xl transition-colors"
                  />
                </div>
              ))}

              {/* Department + Shipping Calculator */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400">Departamento</label>
                <div className="flex gap-3">
                  <select
                    value={shipping.department}
                    onChange={e => { setShipping(p => ({...p, department: e.target.value})); setShippingCost(null); }}
                    className="flex-1 px-5 py-4 bg-white dark:bg-[#111] border-2 border-gray-100 dark:border-white/10 focus:border-black dark:focus:border-white outline-none text-sm font-medium dark:text-white rounded-xl transition-colors cursor-pointer"
                  >
                    <option value="">— Selecciona un departamento —</option>
                    {Object.keys(SHIPPING_RATES).map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={calculateShipping}
                    disabled={!shipping.department}
                    className="px-6 py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all disabled:opacity-40"
                  >
                    Calcular Envío
                  </motion.button>
                </div>
                <AnimatePresence>
                  {shippingCost !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 px-5 py-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-xl"
                    >
                      <Check size={16} className="text-green-500 shrink-0"/>
                      <p className="text-sm font-black uppercase tracking-widest text-green-700 dark:text-green-400">
                        Envío a {shipping.department}: <span className="text-lg">${shippingCost.toFixed(2)}</span>
                        <span className="text-xs font-medium normal-case ml-2 opacity-70">Entrega estimada 3-5 días hábiles</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button onClick={() => goTo(0)} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                ← Volver al carrito
              </button>
              <button onClick={() => goTo(2)} disabled={!canGoToPayment}
                className="flex items-center gap-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 font-black uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-all group disabled:opacity-40 disabled:cursor-not-allowed">
                Ir a Pagar <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── STEP 2: Payment ─── */}
        {step === 2 && (
          <motion.div key="payment" custom={direction} variants={slide}
            initial="initial" animate="animate" exit="exit" className="space-y-8">
            {/* Address summary */}
            <div className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <MapPin size={20} className="text-gray-400 shrink-0 mt-0.5"/>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Enviando a</p>
                <p className="font-black dark:text-white">{shipping.names}</p>
                <p className="text-sm text-gray-500">{shipping.address}, {shipping.district}, {shipping.department}</p>
                <p className="text-sm text-gray-500">{shipping.phone}</p>
              </div>
              <button onClick={() => goTo(1)} className="ml-auto text-xs font-bold uppercase tracking-widest text-blue-500 hover:underline shrink-0">
                Editar
              </button>
            </div>

            {/* Payment method */}
            <div className="space-y-4">
              <h2 className="text-2xl font-black uppercase tracking-tight dark:text-white">Método de Pago</h2>
              <div className="grid grid-cols-2 gap-4">
                {(['yape', 'cash'] as const).map(method => (
                  <button key={method} onClick={() => setPaymentMethod(method)}
                    className={`p-6 border-4 rounded-2xl flex flex-col items-center gap-3 transition-all ${paymentMethod === method ? 'border-black dark:border-white bg-gray-50 dark:bg-white/10' : 'border-gray-100 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/20'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xl ${method === 'yape' ? 'bg-[#742284] text-white' : 'bg-black dark:bg-white text-white dark:text-black'}`}>
                      {method === 'yape' ? 'Y' : '$'}
                    </div>
                    <div className="text-center dark:text-white">
                      <p className="font-black uppercase tracking-widest text-sm">{method === 'yape' ? 'Yape (QR)' : 'Contra Entrega'}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400">{method === 'yape' ? 'Sin recargo' : '+$20.00 recargo'}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Order summary */}
            <div className="bg-white dark:bg-[#111] border border-gray-100 dark:border-white/10 rounded-2xl p-6 space-y-3">
              <h3 className="font-black uppercase tracking-widest text-sm dark:text-white mb-4">Resumen del Pedido</h3>
              {[
                { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
                ...(discountAmt > 0 ? [{ label: `Descuento (${Math.round(discount*100)}%)`, value: `-$${discountAmt.toFixed(2)}`, green: true }] : []),
                { label: `Envío a ${shipping.department}`, value: `$${calcShipping.toFixed(2)}` },
                ...(cashSurcharge > 0 ? [{ label: 'Recargo Contra Entrega', value: '+$20.00' }] : []),
              ].map((row, i) => (
                <div key={i} className={`flex justify-between text-sm font-medium ${(row as {green?: boolean}).green ? 'text-green-500' : 'dark:text-gray-300'}`}>
                  <span>{row.label}</span><span>{row.value}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex justify-between items-center">
                <span className="font-black uppercase tracking-widest dark:text-white">TOTAL</span>
                <span className="text-3xl font-black tracking-tighter dark:text-white">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <button onClick={() => goTo(1)} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                ← Volver
              </button>
              <button onClick={handleCheckout} disabled={isProcessing}
                className="flex items-center gap-4 bg-black dark:bg-white text-white dark:text-black px-10 py-5 text-lg font-black tracking-tighter uppercase hover:bg-gray-800 dark:hover:bg-gray-200 transition-all group disabled:opacity-50">
                {isProcessing ? 'Procesando...' : 'Confirmar Pedido'}
                {!isProcessing && <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform"/>}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
