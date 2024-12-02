import { SafeHtml } from '@angular/platform-browser';

export interface ProductModel {
    sku?: string;
    name?: string;
    image?: string;
    unit?: string;
    bookstore?: string;
    price?: number;
    priceStr?: string;
    priceOldStr?: string;
    discountPercentStr?: string;
    productPromotion?: Promotion;
    // author?: string;
    // supplier?: string;
    // publisher?: string;
    // publishYear?: string;
    // language?: string;
    // weight?: string;
    // size?: string;
    // qtyOfPage?: string;
    // bookLayout?: string;
    productDescription?: string;
    // readingLevel?: string;
    // stages?: string;
    // ranking?: number;
}

export interface Promotion {
    bookstore?: string;
    sku?: string;
    valid_from?: Date;
    valid_to?: Date;
    special_price?: number;
    price?: number;
    discount?: number;
}