import TabReadyToCargo from "@/app/ui/views/cargo/ready-to-cargo/index.vue";
import { mount } from "@vue/test-utils";

let mockRoute = {
    meta: {
        name: "proses-siap-kargo"
    }
};
const mockRouter = {
    push: jest.fn((value) => value)
};

describe("Tab Ready to Cargo Page", () => {
    const factory = () =>
        mount(TabReadyToCargo, {
            global: {
                mocks: {
                    $route: mockRoute,
                    $router: mockRouter,
                }
            }
        });
    test("mounted define variable tabs", async () => {
        const wrapper = factory();
        expect(wrapper.vm.tabs).toStrictEqual([{
            name: "proses-siap-kargo",
            title: "Dalam Proses Siap Dikargo",
        },
        { name: "list-siap-kargo", title: "Daftar Siap Dikargo" },])
    });

    test("on change Tabs", async () => {
        const wrapper = factory();
        wrapper.vm.changeTabs("proses-siap-kargo");
        expect(mockRouter.push).toBeCalled();
    });
});
