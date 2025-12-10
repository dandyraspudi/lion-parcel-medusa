import { ShopifyTokenData } from "@/domain/entities/Shopify";
import { Method } from "axios";
export interface ShopifyRepositoryInterface {
    generateToken(method: Method): Promise<ShopifyTokenData>;
}
