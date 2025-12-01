"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft, Trash2, Plus, Minus, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function OrderPage() {
    const { items, updateQuantity, removeFromCart, subtotal, discount, total, clearCart, applyPromoCode, promoCode, removePromoCode } = useCart();
    const router = useRouter();
    const [customerName, setCustomerName] = useState("");
    const [customerNote, setCustomerNote] = useState("");
    const [address, setAddress] = useState("");
    const [mapsLink, setMapsLink] = useState("");
    const [promoInput, setPromoInput] = useState("");
    const [promoError, setPromoError] = useState("");

    const handleApplyPromo = () => {
        setPromoError("");
        if (!promoInput.trim()) return;

        const success = applyPromoCode(promoInput.toUpperCase());
        if (success) {
            setPromoInput("");
        } else {
            setPromoError("Invalid code or minimum order not met");
        }
    };

    const handleGetLocation = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                setMapsLink(`https://www.google.com/maps?q=${latitude},${longitude}`);
            }, (error) => {
                alert("Error getting location: " + error.message);
            });
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    const handleCheckout = () => {
        if (!customerName.trim()) {
            alert("Please enter your name");
            return;
        }
        if (!address.trim()) {
            alert("Please enter your address");
            return;
        }

        const message = `Halo Monolog Coffee, saya ingin memesan:
    
${items
                .map(
                    (item) =>
                        `- ${item.name} (${item.quantity}x) - ${formatPrice(
                            (item.promoPrice || item.price) * item.quantity
                        )}`
                )
                .join("\n")}

Subtotal: ${formatPrice(subtotal)}
Discount: -${formatPrice(discount)} ${promoCode ? `(Code: ${promoCode})` : ""}
Total: ${formatPrice(total)}

Nama: ${customerName}
Alamat: ${address}
Maps: ${mapsLink || "-"}
Catatan: ${customerNote || "-"}`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, "_blank");
        clearCart();
        router.push("/");
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
                <Link
                    href="/"
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-32">
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4 flex items-center gap-4">
                <Link href="/" className="p-2 -ml-2 hover:bg-secondary rounded-full transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-xl font-bold">My Order</h1>
            </div>

            <div className="p-4 space-y-6 max-w-md mx-auto">
                {/* Cart Items */}
                <div className="space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
                            <div className="w-20 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                                    <p className="text-primary font-medium">
                                        {formatPrice(item.promoPrice || item.price)}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-3 bg-secondary rounded-full px-2 py-1">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 hover:bg-white rounded-full transition-colors"
                                        >
                                            <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 hover:bg-white rounded-full transition-colors"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-muted-foreground hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Customer Details */}
                <div className="space-y-4 pt-4 border-t border-border">
                    <h2 className="font-semibold">Delivery Details</h2>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="Enter your name"
                                className="w-full bg-secondary rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Address</label>
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Street, number, district, etc."
                                className="w-full bg-secondary rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[80px]"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Google Maps Link</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={mapsLink}
                                    onChange={(e) => setMapsLink(e.target.value)}
                                    placeholder="Paste link here"
                                    className="flex-1 bg-secondary rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                                <button
                                    onClick={handleGetLocation}
                                    className="bg-secondary hover:bg-secondary/80 px-3 rounded-lg transition-colors"
                                    title="Use Current Location"
                                >
                                    <MapPin className="w-5 h-5 text-muted-foreground" />
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Notes (Optional)</label>
                            <textarea
                                value={customerNote}
                                onChange={(e) => setCustomerNote(e.target.value)}
                                placeholder="Any special requests?"
                                className="w-full bg-secondary rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[60px]"
                            />
                        </div>
                    </div>
                </div>

                {/* Promo Code */}
                <div className="space-y-4 pt-4 border-t border-border">
                    <h2 className="font-semibold">Promo Code</h2>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="Enter code"
                            className="flex-1 bg-secondary rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            disabled={!!promoCode}
                        />
                        {promoCode ? (
                            <button
                                onClick={removePromoCode}
                                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-red-200 transition-colors"
                            >
                                Remove
                            </button>
                        ) : (
                            <button
                                onClick={handleApplyPromo}
                                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
                            >
                                Apply
                            </button>
                        )}
                    </div>
                    {promoError && <p className="text-red-500 text-xs">{promoError}</p>}
                    {promoCode && <p className="text-green-600 text-xs">Promo code applied!</p>}
                </div>

                {/* Payment & QRIS */}
                <div className="space-y-4 pt-4 border-t border-border">
                    <h2 className="font-semibold">Payment</h2>
                    <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center text-center space-y-4">
                        <div className="w-48 h-48 bg-white p-2 rounded-lg border border-border shadow-sm">
                            {/* Placeholder QRIS - In a real app, use a real image */}
                            <div className="w-full h-full bg-black flex items-center justify-center text-white font-bold text-xs relative overflow-hidden">
                                <div className="absolute inset-0 bg-white"></div>
                                <div className="absolute inset-2 border-4 border-black"></div>
                                <div className="absolute top-4 left-4 w-8 h-8 bg-black"></div>
                                <div className="absolute top-4 right-4 w-8 h-8 bg-black"></div>
                                <div className="absolute bottom-4 left-4 w-8 h-8 bg-black"></div>
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                    <span className="bg-white px-2 font-bold text-black text-lg tracking-widest">QRIS</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <p className="font-bold text-lg">Scan to Pay</p>
                            <p className="text-sm text-muted-foreground">Monolog Coffee</p>
                            <p className="text-xs text-muted-foreground mt-1">NMID: ID1234567890123</p>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="space-y-2 pt-4 border-t border-border">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                        <div className="flex justify-between text-sm text-green-600">
                            <span>Discount {promoCode && `(${promoCode})`}</span>
                            <span>-{formatPrice(discount)}</span>
                        </div>
                    )}
                    <div className="flex justify-between font-bold text-lg pt-2">
                        <span>Total</span>
                        <span>{formatPrice(total)}</span>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
                <div className="max-w-md mx-auto">
                    <button
                        onClick={handleCheckout}
                        className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-full shadow-lg hover:opacity-90 active:scale-[0.98] transition-all"
                    >
                        Place Order via WhatsApp
                    </button>
                </div>
            </div>
        </div>
    );
}
