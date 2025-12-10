import { shallowMount } from "@vue/test-utils"
import Calculation from "@/app/ui/views/shipment/booking/create-booking/payment-detail/calculation.vue"
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Payload } from "../data/payload"

import {
    getPromoActive
} from "../../../../mocks/controllers/promo-configuration-controller"

describe("test calculation", () => {
    const factory = (
        isBooking: boolean,
        onNextPackage: any,
        isDisabled: boolean,
        bookingType: any,
        payload: any,
        accountRefAndCommodity: any,
        formType: string,
        isCodRetail: boolean
    ) => shallowMount(Calculation, {
        props: {
            isBooking: isBooking,
            onNextPackage: onNextPackage,
            isDisabled: isDisabled,
            bookingType: bookingType,
            payload: payload,
            accountRefAndCommodity: accountRefAndCommodity,
            formType: formType,
            isCodRetail: isCodRetail
        }
    });
    const wrapperFactory = factory(false, () => {}, false, true, Payload, { accountRefId: 1, commodityId: 1}, "manual", false);

    test("it mounted", () => {
        const wrapper = wrapperFactory
        expect(wrapper.vm.isProductInterpack).toBeDefined()
        expect(wrapper.vm.discount).toBeDefined()
    })
    
    test("it should get is create booking retail", () => {
        const result = AccountController.accountData.isAllPartner
        const wrapper = wrapperFactory;
        wrapper.vm.isCreateBookingRetail
        expect(wrapper.vm.isCreateBookingRetail).toBe(result)
    })

    test("it should get is procut interpack", () => {
        const wrapper = wrapperFactory;
        wrapper.vm.isProductInterpack
        expect(wrapper.vm.isProductInterpack).toBeTruthy()
    })

    test("it should check discount", () => {
        const wrapper = wrapperFactory;
        wrapper.vm.checkDiscountActive()
        try {
            expect(getPromoActive).toBeCalled()
        } catch (error) {
            expect(wrapper.vm.discount.status).toBeFalsy()
        }
    })

    test("it should set discount", () => {
        const params = {
            isDiscount: true,
            totalDiscount: 1000,
            totalAfterDiscount: 500
        }
        const wrapper = wrapperFactory
        wrapper.vm.setDiscount(params)
        expect(wrapper.emitted("setDiscount")).toBeTruthy()
        
    })

    it("should reset discount", () => {
        const wrapper = wrapperFactory
        wrapper.vm.resetDiscount();
        expect(wrapper.vm.resetDiscountNominal).toBeDefined()
    })
    
    it("should reset discount nominal", () => {
        const wrapper = wrapperFactory
        wrapper.vm.resetDiscountNominal();
        expect(wrapper.vm.discount.status).toBeFalsy()
        expect(wrapper.vm.discount.data).toEqual([])
    })

    it("should return custom style language if discount", () => {
        const wrapper = wrapperFactory
        wrapper.vm.customStyleLanguage;
        wrapper.vm.discount.status = true 
        expect(wrapper.vm.customStyleLanguage).toBe("margin-top: 50px")
    })

    it("should return custom style language if not discount", () => {
        const wrapper = wrapperFactory
        wrapper.vm.customStyleLanguage;
        wrapper.vm.discount.status = false; 
        expect(wrapper.vm.customStyleLanguage).toBe("margin-top: 25px")
    })
})
