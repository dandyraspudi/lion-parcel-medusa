import { shallowMount } from "@vue/test-utils"
import Discount from "@/app/ui/views/shipment/booking/create-booking/payment-detail/components/discount.vue"
import { PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";

const diskonData: any = []
const defaultDiscount: any = []

describe("test calculation", () => {
    const factory = (
        showDiscountNominal: boolean,
        discountData: any,
        tariffAfterDiscount: number,
        defaultDiscount: any
    ) => shallowMount(Discount, {
        props: {
            showDiscountNominal: showDiscountNominal,
            discountData: discountData,
            tariffAfterDiscount: tariffAfterDiscount,
            defaultDiscount: defaultDiscount
        }
    });
    const wrapperFactory = factory(false, diskonData, 0, defaultDiscount);

    test("it mounted", () => {
        const wrapper = wrapperFactory
        expect(wrapper.vm.refs).toBeDefined()
        expect(wrapper.vm.onOpenTooltipPromo).toBeDefined()
    })

    test("it should format currency if param exist", () => {
        const param = 1000
        const wrapper = wrapperFactory
        wrapper.vm.currency(param)
        expect(formatPriceIDR(param)).toBe("1.000 IDR")
    })

    test("it should format currency if param not exist", () => {
        const param = 0
        const wrapper = wrapperFactory
        wrapper.vm.currency(param)
        expect(formatPriceIDR(param)).toBe("0 IDR")
    })

    test("it should return discount default", () => {
        const wrapper = factory(false, [], 0, [{
            pdcName: "Promo",
            pdcEndDate: "2023-11-23T23:59:59+07:00",
            pdcPromoDiscount: 10
        }])
        wrapper.vm.listDiscount
        expect(wrapper.vm.listDiscount).toEqual([])
    })

    test("it should return discount list", () => {
        const wrapper = factory(false, [{
            promoConfigurationName: "Promo sampai dengan 23 November 2023",
            promoConfigurationDiscountNominal: 10
        }], 0, []);
        wrapper.vm.listDiscount
        expect(wrapper.vm.listDiscount).toEqual([{
            promoConfigurationName: "Promo sampai dengan 23 November 2023",
            promoConfigurationDiscountNominal: 10
        }])
    })
    
})
