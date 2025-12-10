export class ShopifyTokenData {
    clientKey = "";
    clientSecret = "";
    isExpiredClientCredential = false;
    constructor(fields?: Partial<ShopifyTokenData>) {
        Object.assign(this, fields);
    }
}