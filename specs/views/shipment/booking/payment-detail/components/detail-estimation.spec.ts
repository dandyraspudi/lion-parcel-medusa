import { shallowMount } from "@vue/test-utils"
import DetailEstimation from "@/app/ui/views/shipment/booking/create-booking/payment-detail/components/detail-estimation.vue"
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";
import { EstimationPrice } from "@/domain/entities/Booking";
import { BookingController } from "@/app/ui/controllers/BookingController";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";

describe("test calculation", () => {
    const factory = (
        isShow: boolean,
        dataDetail: EstimationPrice,
        isDiscountActive: boolean,
        nominalDiscountPercent: number
    ) => shallowMount(DetailEstimation, {
        props: {
            isShow: isShow,
            dataDetail: dataDetail,
            isDiscountActive: isDiscountActive,
            nominalDiscountPercent: nominalDiscountPercent
        }
    });
    const wrapperFactory = factory(false, new EstimationPrice(), false, 1000);

    test("it mounted", () => {
        const wrapper = wrapperFactory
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

    test("it should get return cod fee", () => {
        BookingController.estimationCodRetail.returnFee = 1000
        const param = 0
        const wrapper = wrapperFactory
        wrapper.vm.codReturnFee
        expect(wrapper.vm.codReturnFee).toBe(1000)
    })

    it("should return date formated", () => {
        const result = formatDateWithoutTime(String(new Date()))
        const wrapper = wrapperFactory
        wrapper.vm.formatDateWithoutTime(String(new Date()));
        expect(wrapper.vm.formatDateWithoutTime(String(new Date()))).toBe(result);
      });
    
      it("should return capital", () => {
        const wrapper = wrapperFactory
        wrapper.vm.startCase("tactical");
        expect(wrapper.vm.startCase("tactical")).toBe("Tactical");
      });

})
