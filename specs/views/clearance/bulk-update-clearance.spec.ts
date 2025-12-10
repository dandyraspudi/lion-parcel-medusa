import Page from "@/app/ui/views/out-going-shipment/clearance/components/bulk-update-clearance.vue";

import { VueWrapper, mount } from "@vue/test-utils";
import {
    setShowFormUpdate,
    updateBulkUpdateClearance
} from "../../mocks/controllers/clearance-controller";
import {
    closeErrorMessage,
    closeLoading,
    closeMessageModal,
    showErrorMessage,
    showMessageModal,
} from "../../mocks/controllers/main-app-controller";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ClearanceController } from "@/app/ui/controllers/ClearanceController";

describe("Test Component Bulk Update Clearance", () => {
    let wrapper: VueWrapper<any>;
    const factory = () =>
        mount(Page);

    beforeEach(() => {
        wrapper = factory();
    });
    afterEach(() => {
        wrapper.unmount();
    });

    it("mounted", () => {
        wrapper.vm.downloadTemplate('https://google.com', 'google', '');
        expect(wrapper).toBeTruthy();
    });

    test("on show popup confirmation", () => {
        MainAppController.showMessageModal = jest.fn(
            (params: ModalMessageEntities) => {
                params.onSubmit();
                params.onClose();
            }
        )
        wrapper.vm.popupConfirmation();
        expect(closeMessageModal).toBeCalled()
    })

    test("on download csv stt failed", () => {
        wrapper.vm.onDownloadCsvFailed([{ stt_or_bag_no: "11LP12321323121" }]);
        expect(closeMessageModal).toBeCalled()
    })
    test("on mapping response partial and failed", () => {
        let resp = new ResponsePayloadV2({
            data: {
                totalSTTFailed: 1,
                totalSTTSuccess: 1,
                listSTTFailed: [{ stt_or_bag_no: "11LP12321323121" }],
            },
        })
        MainAppController.showMessageModal = jest.fn(
            (params: ModalMessageEntities) => {
                params.onSubmit();
                params.onClose();
            }
        )
        // partial
        wrapper.vm.onMappingResponse(resp)
        expect(closeMessageModal).toBeCalled();

        //failed
        resp = new ResponsePayloadV2({
            data: {
                totalSTTFailed: 1,
                totalSTTSuccess: 0,
                listSTTFailed: [{ stt_or_bag_no: "11LP12321323121" }],
            },
        })
        MainAppController.showMessageModal = jest.fn(
            (params: ModalMessageEntities) => {
                params.onSubmit();
                params.onClose();
            }
        )
        // partial
        wrapper.vm.onMappingResponse(resp)
        expect(closeMessageModal).toBeCalled();
    })
    test("on mapping response success", () => {
        const resp = new ResponsePayloadV2({
            data: {
                totalSTTFailed: 0,
                totalSTTSuccess: 1,
                listSTTFailed: [],
            },
        })
        MainAppController.showMessageModal = jest.fn(
            (params: ModalMessageEntities) => {
                params.onSubmit();
            }
        )
        // partial
        wrapper.vm.onMappingResponse(resp)
        expect(closeMessageModal).toBeCalled();

    });
    test("on add upload file clearance if error", async () => {
        ClearanceController.updateBulkUpdateClearance = jest.fn().mockRejectedValue({ error: "error" });
        await wrapper.vm.onAdd();
        expect(closeErrorMessage).toBeCalled();
    })
    test("on add upload file clearance if success", async () => {
        ClearanceController.updateBulkUpdateClearance = jest.fn().mockResolvedValue(new ResponsePayloadV2({
            data: {
                totalSTTFailed: 0,
                totalSTTSuccess: 1,
                listSTTFailed: [],
            },
        }));
        await wrapper.vm.onAdd();
        expect(closeErrorMessage).toBeCalled()
    })
});
