export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    promoPrice: number | null;
    description: string;
    isBestSeller: boolean;
    image?: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface PromoCode {
    code: string;
    discountType: 'percentage' | 'fixed';
    value: number;
    minOrder?: number;
}
