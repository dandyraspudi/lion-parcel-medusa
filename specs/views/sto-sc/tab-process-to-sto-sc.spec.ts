import ProcessSTOSCList from "@/app/ui/views/out-going-shipment/sto-sc/tab-process-to-sto-sc.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { fetchStiSCList } from "../../mocks/controllers/sti-sc-controller";

import { StiSCController } from "@/app/ui/controllers/StiSCController";
import { closeLoading, showLoading } from "../../mocks/controllers/main-app-controller";

describe("Test STO-SC List", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = mount(ProcessSTOSCList);
        wrapper.vm.checkedData = [{ "stiSCId": 68661, "stiSCPartnerId": 10059, "stiSCPartnerCode": "SUB10059", "stiSCPartnerName": "SubConsol Fahmi", "stiSCTotalStt": 1, "stiSCTotalGrossWeight": 2, "stiSCTotalVolumeWeight": 0.166667, "stiSCTotalPieces": 1, "stiSCCreatedAt": "2023-04-19T02:18:52+07:00", "stiSCCreatedBy": 32318, "stiSCCreatedName": "subconssu", "stiSCUpdatedAt": "2023-04-19T02:18:52+07:00" }];
        StiSCController.stiSCList.data = [{ "stiSCId": 68661, "stiSCPartnerId": 10059, "stiSCPartnerCode": "SUB10059", "stiSCPartnerName": "SubConsol Fahmi", "stiSCTotalStt": 1, "stiSCTotalGrossWeight": 2, "stiSCTotalVolumeWeight": 0.166667, "stiSCTotalPieces": 1, "stiSCCreatedAt": "2023-04-19T02:18:52+07:00", "stiSCCreatedBy": 32318, "stiSCCreatedName": "subconssu", "stiSCUpdatedAt": "2023-04-19T02:18:52+07:00" },
        { "stiSCId": 68761, "stiSCPartnerId": 10059, "stiSCPartnerCode": "SUB10059", "stiSCPartnerName": "SubConsol Fahmi", "stiSCTotalStt": 1, "stiSCTotalGrossWeight": 2, "stiSCTotalVolumeWeight": 0.166667, "stiSCTotalPieces": 1, "stiSCCreatedAt": "2023-04-19T02:18:52+07:00", "stiSCCreatedBy": 32318, "stiSCCreatedName": "", "stiSCUpdatedAt": "2023-04-19T02:18:52+07:00" }]
    });
    test("action to fetch STISC List ", () => {
        wrapper.vm.fetchSTISCList()
        expect(fetchStiSCList).toBeCalled()
    });
    test("action update process to sto-sc", async() => {
        await wrapper.vm.updateToSTOSC(); 
        expect(showLoading).toBeCalled();
        expect(closeLoading).toBeCalled();

    });
})
