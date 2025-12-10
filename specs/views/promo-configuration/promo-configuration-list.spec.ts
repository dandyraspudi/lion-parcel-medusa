import { shallowMount } from "@vue/test-utils"
import PromoConfiguration from "@/app/ui/views/promo-configuration/promo-configuration-list/index.vue"
import { Pagination } from "@/domain/entities/Pagination";
import { PromoConfigurationListData} from "@/domain/entities/PromoConfiguration";

import {
    getPromoConfigurationList
} from "../../mocks/controllers/promo-configuration-controller"

const mockRouter = {
    push: jest.fn()
};

const row = new PromoConfigurationListData({
    promoConfigurationId: 1,
    promoConfigurationName: "Promo Akhir Tahun",
    promoConfigurationStartDate: "2022-01-01",
    promoConfigurationEndDate: "2022-12-31",
    promoConfigurationUpdatedName: "Faridho",
    promoConfigurationUpdatedAt: "2022-01-01",
    promoConfigurationStatus: "active",
    promoConfigurationCategory: "tactical",
    promoConfigurationDiscountNominal: 10
})

describe("test promo configuration list", () => {
    const factory = () => shallowMount(PromoConfiguration, {
        global: {
            mocks: {
                $router: mockRouter
            }
        }
    });

    test("it mounted", () => {
        const wrapper = factory()
        expect(getPromoConfigurationList).toBeCalled()
        expect(wrapper.vm.listStatus).toBeDefined()
        expect(wrapper.vm.search).toBeDefined()
        expect(wrapper.vm.listData).toBeDefined()
        expect(wrapper.vm.pagination).toBeDefined()
        expect(wrapper.vm.isFirstRequest).toBeDefined()
        expect(wrapper.vm.isLoading).toBeDefined()
        expect(wrapper.vm.errorCause).toBeDefined()
        expect(wrapper.vm.columns).toBeDefined()
        expect(wrapper.vm.paginationStyle).toBeDefined()
    })

    test("it should go to detail", () => {
        const wrapper = factory()
        wrapper.vm.onClickRow(row)
        expect(mockRouter.push).toHaveBeenCalledWith(
            `/tarif/promo-configuration/${row.promoConfigurationId}`
        );
    })

    test("it should go to create", () => {
        const wrapper = factory()
        wrapper.vm.goToCreate()
        expect(mockRouter.push).toHaveBeenCalledWith(
            `/tarif/promo-configuration/add`
        );
    })

    test("it should get promotion list", () => {
        const wrapper = factory()
        expect(wrapper.vm.isLoading).toBe(true)
        expect(wrapper.vm.errorCause).toBe("")

        try {
            expect(getPromoConfigurationList).toBeCalled()
        } catch (error) {
            expect(wrapper.vm.errorCause).toBe(error)
        }
    })

    test("it should get pagination", () => {
        const pagination = new Pagination(1, 20)
        const wrapper = factory()
        expect(wrapper.vm.pagination).toStrictEqual(pagination)
    })

    test("it should get list status", () => {
        const list = [
            { name: "Pilih Status", value: "" },
            { name: "Active", value: "active" },
            { name: "Cancelled", value: "cancelled" },
            { name: "Pending", value: "pending" },
            { name: "Nearly Expired", value: "nearly-expired" },
            { name: "Expired", value: "expired" }
        ]
        const wrapper = factory()
        expect(wrapper.vm.listStatus).toEqual(list)
    })

    test("it should open status", () => {
        const wrapper = factory()
        wrapper.vm.onOpenSelectStatus()
        expect(wrapper.vm.isOpenSelectStatus).toBeTruthy()
    })

    test("it should close status", () => {
        const wrapper = factory()
        wrapper.vm.onCloseSelectStatus()
        expect(wrapper.vm.isOpenSelectStatus).toBeFalsy()
    })

    test("it should select status", () => {
        const wrapper = factory()
        wrapper.vm.onSelectStatus("Active", "active")
        wrapper.vm.status = "active"
        expect(wrapper.vm.setFirstRequest).toBeDefined()
        expect(wrapper.vm.setFirstPage).toBeDefined()
        expect(wrapper.vm.status).toBe("active")
        expect(wrapper.vm.getPromoConfigurationList).toBeDefined()
        expect(getPromoConfigurationList).toBeCalled()
        expect(wrapper.vm.onCloseSelectStatus).toBeDefined()
    })

    test("it should search", () => {
        const value = "Promo"
        const wrapper = factory()
        wrapper.vm.onSearch(value)
        wrapper.vm.search = value
        expect(wrapper.vm.setFirstRequest).toBeDefined()
        expect(wrapper.vm.setFirstPage).toBeDefined()
        expect(wrapper.vm.search).toBe(value)
        expect(wrapper.vm.getPromoConfigurationList).toBeDefined()
        expect(getPromoConfigurationList).toBeCalled()
    })

    test("it should clear search", () => {
        const value = ""
        const wrapper = factory()
        wrapper.vm.clearSearch()
        wrapper.vm.search = value
        expect(wrapper.vm.setFirstRequest).toBeDefined()
        expect(wrapper.vm.setFirstPage).toBeDefined()
        expect(wrapper.vm.search).toBe(value)
        expect(wrapper.vm.getPromoConfigurationList).toBeDefined()
        expect(getPromoConfigurationList).toBeCalled()
    })

    test("it should set first page", () => {
        const page = 1
        const wrapper = factory()
        wrapper.vm.setFirstPage()
        expect(wrapper.vm.listData.pagination.page).toBe(page)

    })

    test("it should set first request", () => {
        const status = true
        const wrapper = factory()
        wrapper.vm.setFirstRequest(status)
        wrapper.vm.isFirstRequest = status;
        expect(wrapper.vm.isFirstRequest).toBe(status)

    })

    test("it should convert status active", () => {
        const wrapper = factory()
        wrapper.vm.convertStatus("active")
        expect(wrapper.vm.convertStatus("active")).toBe("bg-green-lp-300 text-green-lp-200")
    })

    test("it should convert status pending", () => {
        const wrapper = factory()
        wrapper.vm.convertStatus("pending")
        expect(wrapper.vm.convertStatus("pending")).toBe("bg-yellow-lp-200 text-yellow-lp-100")
    })

    test("it should convert status expired", () => {
        const wrapper = factory()
        wrapper.vm.convertStatus("expired")
        expect(wrapper.vm.convertStatus("expired")).toBe("bg-red-300 text-red-lp-200")
    })

    test("it should convert status cancalled", () => {
        const wrapper = factory()
        wrapper.vm.convertStatus("cancalled")
        expect(wrapper.vm.convertStatus("cancalled")).toBe("bg-gray-lp-200 text-gray-lp-300")
    })

    test("it should convert status nearly-expired", () => {
        const wrapper = factory()
        wrapper.vm.convertStatus("nearly-expired")
        expect(wrapper.vm.convertStatus("nearly-expired")).toBe("bg-yellow-lp-100 text-yellow-200")
    })

    test("should get list", () => {
        const wrapper = factory()
        wrapper.vm.columns
        const resultArr0 = "<div class='text-left text-black-lp-300'>1</div>";
        expect(wrapper.vm.columns[0].render(row, 0)).toBe(resultArr0);

        const resultArr1 = "<div class='text-left text-black-lp-300 break-all'>Promo Akhir Tahun</div>";
        expect(wrapper.vm.columns[1].render(row, 0)).toBe(resultArr1);

        const resultArr2 = "<div class='text-left text-black-lp-300 break-all'>Tactical</div>";
        expect(wrapper.vm.columns[2].render(row, 0)).toBe(resultArr2);
    })

    // 
    test("it should get list promo type", () => {
        const list = [
            { name: "Pilih Jenis Promo", value: "" },
            { name: "Tactical", value: "tactical" },
            { name: "Campaign", value: "campaign" }
        ]
        const wrapper = factory()
        expect(wrapper.vm.listPromoType).toEqual(list)
    })

    test("it should open promo type", () => {
        const wrapper = factory()
        wrapper.vm.onOpenSelectPromoType()
        expect(wrapper.vm.isOpenSelectPromoType).toBeTruthy()
    })

    test("it should close promo type", () => {
        const wrapper = factory()
        wrapper.vm.onCloseSelectPromoType()
        expect(wrapper.vm.isOpenSelectPromoType).toBeFalsy()
    })

    test("it should select promo type", () => {
        const wrapper = factory()
        wrapper.vm.onSelectPromoType("Tactical", "tactical")
        wrapper.vm.status = "active"
        expect(wrapper.vm.setFirstRequest).toBeDefined()
        expect(wrapper.vm.setFirstPage).toBeDefined()
        expect(wrapper.vm.category).toBe("tactical")
        expect(wrapper.vm.getPromoConfigurationList).toBeDefined()
        expect(getPromoConfigurationList).toBeCalled()
        expect(wrapper.vm.onCloseSelectPromoType).toBeDefined()
    })

})
