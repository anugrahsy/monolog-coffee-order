import React from "react";

export function PromoBanner() {
    return (
        <div className="w-full px-4 pt-4 pb-2">
            <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-accent shadow-lg">
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute inset-0 flex flex-col justify-center px-6 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-90 mb-1">
                        Special Offer
                    </span>
                    <h2 className="text-2xl font-bold leading-tight mb-2">
                        Get 20% Off <br />
                        <span className="text-white/90">on Signature Coffee</span>
                    </h2>
                    <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium w-fit">
                        Use Code: MONOLOG10
                    </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute -right-4 -bottom-12 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl" />
            </div>
        </div>
    );
}
