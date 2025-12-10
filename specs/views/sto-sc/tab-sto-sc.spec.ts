import STOSCList from "@/app/ui/views/out-going-shipment/sto-sc/tab-sto-sc.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { closeLoading } from "../../mocks/controllers/main-app-controller";
import { fetchSTOSCList, setFirstPage, setSearch } from "../../mocks/controllers/sto-sc-controller";

import { StoSCController } from "@/app/ui/controllers/StoSCController";
import { debounce } from "lodash";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));

describe("Test STO-SC List", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = mount(STOSCList);
        StoSCController.manifestIdSTOSC = { "stoScId": 91, "stoScNo": "STO-SC91" }
        StoSCController.stoSCList.data = [
            { "stoScId": 91, "stoScNo": "STO-SC91", "subConsolidatorName": "SubConsol Fahmi", "originSubConsolidator": "SUB10059", "totalSTT": 1, "totalPiece": 2, "totalGrossWeight": 3.3, "totalVolumeWeight": 2, "createdName": "subconssu", "stoScDate": "2023-04-18T14:08:11+07:00", "updatedBy": "subconssu", "updatedAt": "2023-04-18T14:10:11+07:00", "stt": [] },
            { "stoScId": 90, "stoScNo": "STO-SC90", "subConsolidatorName": "SubConsol Fahmi", "originSubConsolidator": "SUB10059", "totalSTT": 1, "totalPiece": 2, "totalGrossWeight": 3.3, "totalVolumeWeight": 2, "createdName": "", "stoScDate": "2023-04-18T14:08:11+07:00", "updatedBy": "subconssu", "updatedAt": "2023-04-18T14:10:11+07:00", "stt": [] }
        ]
    });
    test("action print summary/printManifest", () => {
        wrapper.vm.printSummary(1);
        wrapper.vm.printManifest(1);
        expect(closeLoading).toBeDefined();
    });
    test("action search sto-sc", () => {
        wrapper.vm.onSearch("sas");
        debounce(fetchSTOSCList, 500)
        expect(setSearch).toBeCalled();
        expect(setFirstPage).toBeCalled();
    });
    test("action clear search", () => {
        wrapper.vm.clearSearch();
        expect(wrapper.vm.filterSTOSC).toBeDefined();
        expect(setSearch).toBeCalled();
        expect(fetchSTOSCList).toBeCalled();
    });
})