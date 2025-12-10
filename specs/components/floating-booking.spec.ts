import { shallowMount } from "@vue/test-utils"
import Floating from "@/app/ui/components/floating-booking/index.vue"

const mockRouter = {
    push: jest.fn()
};

describe("test component floating button", () => {
    const factory = () => shallowMount(Floating, {
        global: {
            mocks: {
                $router: mockRouter
            }
        }
    });

    test("it mounted", () => {
        const wrapper = factory()
        expect(wrapper.vm.menus).toBeDefined()
        expect(wrapper.vm.dataProfile).toBeDefined()
        expect(wrapper.vm.isBalanceUnderLimitForPos).toBeDefined()
    })

    test("it should toggle tooltip", () => {
        const wrapper = factory()
        wrapper.vm.toggleTooltip()
        expect(wrapper.vm.menuFloat).toBe(true)
    })

    test("it should close floating", () => {
        const wrapper = factory()
        wrapper.vm.closeFloat()
        expect(wrapper.vm.float).toBe(false)
    })

    test("it should close floating", () => {
        const wrapper = factory()
        wrapper.vm.closeFloat()
        expect(wrapper.vm.float).toBe(false)
    })

    test("it should go to create", async () => {
        const wrapper = factory()
        await wrapper.vm.goToCreate()
        
        expect(mockRouter.push).toHaveBeenCalledWith(
            '/shipment/booking/create'
        );
    })

    test("it should go to create client book", () => {
        const wrapper = factory()
        wrapper.vm.goToCreateClientBook()
      
        expect(mockRouter.push).toHaveBeenCalledWith(
            '/shipment/booking/create-client'
        );
    })

    test("it should go to create shipment", () => {
        const wrapper = factory()
        wrapper.vm.goToCreateShipmentBook()
      
        expect(mockRouter.push).toHaveBeenCalledWith(
            '/shipment/booking/create/by-shipment-id'
        );
    })

    test("it should go to create instant booking", () => {
        const wrapper = factory()
        wrapper.vm.goToInstantBooking()
      
        expect(mockRouter.push).toHaveBeenCalledWith(
            '/shipment/booking/create/instant-booking-shipment'
        );
    })
    

    test("it should close anywhere", () => {
        const wrapper = factory()
        wrapper.vm.onCloseAnywhere(true)
        expect(wrapper.vm.menuFloat).toBe(true)
    })


    

})
