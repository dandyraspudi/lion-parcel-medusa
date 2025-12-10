import { PromoConfigurationList } from "@/domain/entities/PromoConfiguration";
import { Pagination } from "@/domain/entities/Pagination";

export const createPromoConfiguration = jest.fn()
export const getPromoConfigurationList = jest.fn()
export const getDetailPromoConfiguration = jest.fn();
export const getPromoActive = jest.fn();

jest.mock("@/app/ui/controllers/PromoConfigurationController", () => ({
    PromoConfigurationController: {
        createPromoConfiguration: () => createPromoConfiguration(),
        getPromoConfigurationList: () => getPromoConfigurationList(),
        getDetailPromoConfiguration: () => getDetailPromoConfiguration(),
        getPromoActive: () => getPromoActive()
    }
}))