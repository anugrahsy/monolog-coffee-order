"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, CartItem, PromoCode } from "@/types";

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    subtotal: number;
    discount: number;
    total: number;
    promoCode: string | null;
    applyPromoCode: (code: string) => boolean;
    removePromoCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [promoCode, setPromoCode] = useState<string | null>(null);

    // Hardcoded promo codes for now
    const availablePromos: PromoCode[] = [
        { code: "MONOLOG10", discountType: "percentage", value: 10, minOrder: 50000 },
        { code: "HEMAT20", discountType: "fixed", value: 20000, minOrder: 100000 },
    ];

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem("monolog-cart");
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save cart to localStorage on change
    useEffect(() => {
        localStorage.setItem("monolog-cart", JSON.stringify(items));
    }, [items]);

    const addToCart = (product: Product) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setItems((prev) => prev.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setItems((prev) =>
            prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
        );
    };

    const clearCart = () => {
        setItems([]);
        setPromoCode(null);
    };

    const subtotal = items.reduce((sum, item) => {
        const price = item.promoPrice ?? item.price;
        return sum + price * item.quantity;
    }, 0);

    const getDiscountAmount = () => {
        if (!promoCode) return 0;
        const promo = availablePromos.find((p) => p.code === promoCode);
        if (!promo) return 0;

        if (promo.minOrder && subtotal < promo.minOrder) return 0;

        if (promo.discountType === "percentage") {
            return Math.round((subtotal * promo.value) / 100);
        } else {
            return promo.value;
        }
    };

    const discount = getDiscountAmount();
    const total = Math.max(0, subtotal - discount);

    const applyPromoCode = (code: string) => {
        const promo = availablePromos.find((p) => p.code === code);
        if (promo) {
            if (promo.minOrder && subtotal < promo.minOrder) {
                return false; // Min order not met
            }
            setPromoCode(code);
            return true;
        }
        return false;
    };

    const removePromoCode = () => {
        setPromoCode(null);
    };

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                subtotal,
                discount,
                total,
                promoCode,
                applyPromoCode,
                removePromoCode,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
