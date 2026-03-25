import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Review {
    listingId: bigint;
    createdAt: Time;
    comment: string;
    rating: number;
    reviewer: Principal;
}
export interface MarketplaceListing {
    id: bigint;
    country: string;
    createdAt: Time;
    description: string;
    productId: bigint;
    seller: Principal;
    currency: string;
    category: string;
    price: number;
}
export type Time = bigint;
export interface ImportRule {
    tax: number;
    toCountry: string;
    shippingCost: number;
    dutyRate: number;
    category: string;
    fromCountry: string;
}
export interface Product {
    id: bigint;
    specifications: string;
    name: string;
    countryPrices: Array<[string, number, string, number]>;
    category: string;
    brand: string;
}
export interface UserProfile {
    country: string;
    favorites: Array<bigint>;
    displayName: string;
    role: UserRole;
}
export enum UserRole {
    importer = "importer",
    seller = "seller",
    buyer = "buyer"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFavorite(productId: bigint): Promise<void>;
    addImportRule(rule: ImportRule): Promise<void>;
    addProduct(product: Product): Promise<void>;
    addReview(listingId: bigint, rating: number, comment: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createListing(listing: MarketplaceListing): Promise<void>;
    getAllListings(): Promise<Array<MarketplaceListing>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getListing(id: bigint): Promise<MarketplaceListing>;
    getListingReviews(listingId: bigint): Promise<Array<Review>>;
    getProduct(id: bigint): Promise<Product>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserProfile(displayName: string, country: string, role: UserRole): Promise<void>;
    searchProductsByName(name: string): Promise<Array<Product>>;
}
