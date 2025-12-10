import { shallowMount } from "@vue/test-utils";
import Middleware from "@/app/ui/views/middleware/index.vue";

const mockRouter = {
    push: jest.fn()
};

describe("test middleware", () => {
    const factory = () => shallowMount(Middleware, {
        global: {
          mocks: {
            $router: mockRouter
          }
        }
    })

    test("it mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.tabs).toEqual([
            { name: "mapping-code", title: "Mapping Code" },
            { name: "mapping-token", title: "Mapping Token" }
        ])
        expect(wrapper).toBeTruthy();
    });

    test("it should change tabs", () => {
        const wrapper = factory()
        wrapper.vm.changeTabs("mapping-code")
        expect(mockRouter.push).toHaveBeenCalledWith({"name": "mapping-code"});
    })

    test("it should return is active", () => {
        const wrapper = factory()
        wrapper.vm.isTabActive("mapping-code")
        expect(wrapper.vm.isTabActive("mapping-code")).toBe(false);
    })
})