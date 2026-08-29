"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, CreditCard, MapPin, PackageCheck, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

type PaymentMethod = "cash" | "card-on-delivery";

export default function CheckoutPage() {
  const { cart, cartCount, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [orderNumber, setOrderNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    city: "",
    address: "",
    details: "",
  });
  const deliveryFee = cartTotal >= 2000 ? 0 : 75;
  const finalTotal = cartTotal + deliveryFee;

  const updateField = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const placeOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (!cart.length) return;
    setSubmitting(true);
    const reference = `SM-${Date.now().toString().slice(-8)}`;
    const order = { reference, customer: form, paymentMethod, items: cart, total: finalTotal, createdAt: new Date().toISOString(), status: "confirmed" };
    const previousOrders = JSON.parse(localStorage.getItem("shopmartOrders") || "[]");
    localStorage.setItem("shopmartOrders", JSON.stringify([order, ...previousOrders]));
    clearCart();
    setOrderNumber(reference);
    setSubmitting(false);
  };

  if (orderNumber) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f7] px-4 py-16">
        <section className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-xl">
          <CheckCircle2 className="mx-auto size-16 text-green-600" />
          <h1 className="mt-6 text-3xl font-bold">Order confirmed</h1>
          <p className="mt-3 text-gray-500">Thank you. Your order has been saved and is ready for delivery processing.</p>
          <div className="mx-auto mt-6 w-fit rounded-full bg-gray-100 px-5 py-2 font-mono text-sm font-bold">{orderNumber}</div>
          <Link href="/products" className="mt-8 inline-block rounded-full bg-black px-7 py-3 text-sm font-bold text-white">Continue shopping</Link>
        </section>
      </main>
    );
  }

  if (!cart.length) {
    return <main className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center"><PackageCheck className="size-14 text-gray-300" /><h1 className="mt-5 text-2xl font-bold">Your cart is empty</h1><p className="mt-2 text-gray-500">Add products before starting checkout.</p><Link href="/products" className="mt-7 rounded-full bg-black px-7 py-3 text-sm font-bold text-white">Browse products</Link></main>;
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] px-4 py-10">
      <form onSubmit={placeOrder} className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-7">
          <header><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B43C36]">Secure checkout</p><h1 className="mt-2 text-3xl font-bold">Delivery & payment</h1></header>
          <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3"><MapPin className="size-5 text-[#B43C36]" /><h2 className="text-lg font-bold">Contact and delivery details</h2></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" value={form.name} onChange={updateField} required />
              <Field label="Phone number" name="phone" value={form.phone} onChange={updateField} required type="tel" />
              <Field label="Email" name="email" value={form.email} onChange={updateField} required type="email" />
              <Field label="City" name="city" value={form.city} onChange={updateField} required />
              <div className="sm:col-span-2"><Field label="Full delivery address" name="address" value={form.address} onChange={updateField} required /></div>
              <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Delivery notes <span className="font-normal text-gray-400">(optional)</span></span><textarea name="details" value={form.details} onChange={updateField} rows={3} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400" placeholder="Floor, apartment, or a nearby landmark" /></label>
            </div>
          </section>
          <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3"><CreditCard className="size-5 text-[#B43C36]" /><h2 className="text-lg font-bold">Payment method</h2></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <PaymentOption active={paymentMethod === "cash"} onClick={() => setPaymentMethod("cash")} icon={<Truck className="size-5" />} title="Cash on delivery" description="Pay in cash when your order arrives." />
              <PaymentOption active={paymentMethod === "card-on-delivery"} onClick={() => setPaymentMethod("card-on-delivery")} icon={<CreditCard className="size-5" />} title="Card on delivery" description="Pay by bank card on the delivery terminal." />
            </div>
          </section>
        </div>
        <aside className="h-fit rounded-3xl border border-gray-100 bg-white p-7 shadow-sm lg:sticky lg:top-28">
          <h2 className="text-lg font-bold">Order summary</h2>
          <div className="my-6 max-h-72 space-y-4 overflow-auto pr-1">{cart.map((item) => <div key={item.id} className="flex gap-3"><img src={item.imageCover} alt="" className="size-16 rounded-lg bg-gray-50 object-contain p-1" /><div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-semibold">{item.title}</p><p className="mt-1 text-xs text-gray-400">Qty {item.cartQuantity}</p></div><span className="text-sm font-bold">EGP {(item.price * item.cartQuantity).toLocaleString()}</span></div>)}</div>
          <div className="space-y-3 border-t border-gray-100 pt-5 text-sm"><div className="flex justify-between text-gray-500"><span>Items ({cartCount})</span><span>EGP {cartTotal.toLocaleString()}</span></div><div className="flex justify-between text-gray-500"><span>Delivery</span><span>{deliveryFee ? `EGP ${deliveryFee}` : "Free"}</span></div><div className="flex justify-between border-t border-gray-100 pt-4 text-lg font-bold"><span>Total</span><span>EGP {finalTotal.toLocaleString()}</span></div></div>
          <button disabled={submitting} type="submit" className="mt-7 w-full rounded-xl bg-[#B43C36] px-6 py-4 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60">{submitting ? "Placing order…" : "Confirm order"}</button>
          <p className="mt-4 text-center text-xs leading-5 text-gray-400">No card details are collected online. Payment is completed safely at delivery.</p>
        </aside>
      </form>
    </main>
  );
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label><span className="mb-2 block text-sm font-semibold">{label}</span><input {...props} className="h-12 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-gray-400" /></label>;
}

function PaymentOption({ active, onClick, icon, title, description }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string; description: string }) {
  return <button type="button" onClick={onClick} className={`rounded-2xl border p-5 text-left transition ${active ? "border-[#B43C36] bg-red-50 ring-1 ring-[#B43C36]" : "border-gray-200 hover:border-gray-400"}`}><span className="flex items-center gap-2 font-bold">{icon}{title}</span><span className="mt-2 block text-xs leading-5 text-gray-500">{description}</span></button>;
}
