import React from "react";
import { Coffee, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

interface HeaderProps {
    onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
    const { items } = useCart();
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
            <div className="container max-w-md mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-primary p-1.5 rounded-lg">
                        <Coffee className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h1 className="font-bold text-xl tracking-tight text-foreground">
                        Monolog<span className="text-primary">.</span>
                    </h1>
                </div>

                <button
                    onClick={onCartClick}
                    className="relative p-2 hover:bg-secondary rounded-full transition-colors"
                >
                    <ShoppingBag className="w-6 h-6 text-foreground" />
                    {itemCount > 0 && (
                        <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-background">
                            {itemCount}
                        </span>
                    )}
                </button>
            </div>
        </header>
    );
}
