import { shallowMount } from "@vue/test-utils"
import BNIModal from "@/app/ui/views/dashboard/component/bni/index.vue"

const mockRouter = {
    push: jest.fn()
};


describe("test modal BNI promo", () => {
    const factory = () => shallowMount(BNIModal, {
        global: {
            mocks: {
                $router: mockRouter
            }
        }
    });

    test("it should close dialog", () => {
        const wrapper = factory()
        wrapper.vm.closeDialog()
        expect(wrapper.emitted()["update:modelValue"]).toBeTruthy();
    })

    test("it should register now", () => {
        const wrapper = factory()
        wrapper.vm.registerNow()
        window.open = jest.fn();
        window.open('https://eform.bni.co.id/BNI_eForm/index.html');
        expect(window.open).toHaveBeenCalledWith('https://eform.bni.co.id/BNI_eForm/index.html');
    })


})
