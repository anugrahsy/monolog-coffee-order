import React from "react";
import { Plus, Minus, Star } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { items, addToCart, removeFromCart, updateQuantity } = useCart();
    const cartItem = items.find((item) => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleIncrement = () => {
        addToCart(product);
    };

    const handleDecrement = () => {
        if (quantity > 0) {
            updateQuantity(product.id, quantity - 1);
        }
    };

    return (
        <div className="bg-card rounded-xl p-3 shadow-sm border border-border flex gap-3 h-full hover:shadow-md transition-shadow duration-200">
            {/* Image Placeholder */}
            <div className="relative w-24 h-24 flex-shrink-0 bg-secondary rounded-lg overflow-hidden group">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs font-medium bg-muted/50 group-hover:scale-105 transition-transform duration-300">
                    {/* Placeholder for image */}
                    <span className="text-center px-1">{product.name.split(' ')[0]}</span>
                </div>
                {product.isBestSeller && (
                    <div className="absolute top-0 left-0 bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-br-lg flex items-center gap-0.5 z-10">
                        <Star className="w-2.5 h-2.5 fill-current" />
                        Best
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-1 justify-between">
                <div>
                    <h3 className="font-semibold text-sm leading-tight line-clamp-2 mb-1">
                        {product.name}
                    </h3>
                    <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2">
                        {product.description}
                    </p>
                </div>

                <div className="flex items-end justify-between">
                    <div className="flex flex-col">
                        {product.promoPrice ? (
                            <>
                                <span className="text-[10px] text-muted-foreground line-through">
                                    {formatPrice(product.price)}
                                </span>
                                <span className="text-sm font-bold text-accent">
                                    {formatPrice(product.promoPrice)}
                                </span>
                            </>
                        ) : (
                            <span className="text-sm font-bold text-foreground">
                                {formatPrice(product.price)}
                            </span>
                        )}
                    </div>

                    {quantity === 0 ? (
                        <button
                            onClick={handleIncrement}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground p-1.5 rounded-lg transition-all active:scale-95 shadow-sm hover:shadow"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    ) : (
                        <div className="flex items-center gap-2 bg-secondary rounded-lg p-0.5 animate-in fade-in zoom-in duration-200">
                            <button
                                onClick={handleDecrement}
                                className="p-1 hover:bg-background rounded-md transition-all text-foreground active:scale-90"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-semibold min-w-[12px] text-center">
                                {quantity}
                            </span>
                            <button
                                onClick={handleIncrement}
                                className="p-1 hover:bg-background rounded-md transition-all text-foreground active:scale-90"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
