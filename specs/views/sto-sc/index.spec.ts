import STOSCDashboard from "@/app/ui/views/out-going-shipment/sto-sc/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { fetchStiSCList, setFirstPage, setPeriodeEnd, setPeriodeStart } from "../../mocks/controllers/sti-sc-controller";
import {setFilterSTOSCList, setFirstPage as setFirstPageSTOSC , fetchSTOSCList } from "../../mocks/controllers/sto-sc-controller";

const mockRouter = {
    push: jest.fn()
};

describe("Test STO-SC Dashboard", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = mount(STOSCDashboard, {
            global: {
                mocks: {
                    $router: mockRouter
                }
            }
        });
    });
    test("fetch sti sc at mounted", () => {
        wrapper.vm.fetchSTISC("process-to-sto-sc")
        expect(setPeriodeStart).toBeCalled();
        expect(setPeriodeEnd).toBeCalled();
        expect(setFirstPage).toBeCalled();
        expect(fetchStiSCList).toBeCalled();
    });
    test("action show tooltip", () => {
        wrapper.vm.toggleTooltip({}, 0)
        expect(wrapper.vm.tabs[0].isActiveTooltip).toBeTruthy();
    })
    test("action to change tab to sti-sc", () => {
        wrapper.vm.changeTabs("process-to-sto-sc")
        expect(setPeriodeStart).toBeCalled();
        expect(setPeriodeEnd).toBeCalled();
        expect(setFirstPage).toBeCalled();
        expect(fetchStiSCList).toBeCalled();
    })
    test("action to change tab to sti-sc", () => {
        wrapper.vm.changeTabs("list-sto-sc")
        expect(setFirstPageSTOSC).toBeCalled();
        expect(fetchSTOSCList).toBeCalled();
        expect(setFilterSTOSCList).toBeCalled();
    })
})