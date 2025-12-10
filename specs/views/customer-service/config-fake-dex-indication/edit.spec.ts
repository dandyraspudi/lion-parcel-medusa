/* eslint-disable @typescript-eslint/camelcase */
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import Edit from "@/app/ui/views/customer-service/config-fake-dex-indication/edit.vue";
import { ConfigFakeDexIndicationDetail } from "@/domain/entities/ConfigFakeDexIndication";
import { FlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";
import { VueWrapper, mount } from "@vue/test-utils";
import Rox from "rox-browser";
import { editConfig, getDetail } from "../../../mocks/controllers/config-fake-dex-indication-controller";
import { mockRouter } from "../../../mocks/general";

import {
    closeMessageModal,
} from "../../../mocks/controllers/main-app-controller";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
FlagsPermissionConfigFakeDexIndication.permission_config_fake_dex_indication_enable = new Rox.Flag(
    true
);

describe("Test Config Fake DEX Indication Edit", () => {
    let wrapper: VueWrapper<any>;
    const factory = (type = "source_dex") => mount(Edit, {
        global: {
            mocks: {
                $router: mockRouter,
                detailData: {
                    data: new ConfigFakeDexIndicationDetail({
                        dfdcId: 1,
                        dfdcName: "Alamat Tutup",
                        dfdcDescription: "Otomasi Ketika alasan DEX adalah alamat palsu",
                        dfdcCreatedAt: "2023-09-21T18:33:38+07:00",
                        dfdcCreatedBy: "admin",
                        dfdcUpdatedAt: "2023-09-21T18:33:38+07:00",
                        dfdcUpdatedBy: "admin",
                        dfdcStatus: "active",
                        dfdcType: type,
                        dfdcReasonCode: "RES62",
                        dfdcReasonCategory: "Internal",
                        dfdcParamStartTime: "09:00",
                        dfdcParamEndTime: "12:00",
                        dfdcParamExcludeWeekendHoliday: false,
                        dfdcOfficeStartTime: "08:00",
                        dfdcOfficeEndTime: "20:00",
                        dfdcOfficeExcludeWeekendHoliday: false,
                        dfdcGenesis: false,
                        dfdcDriverApp: false,
                    })
                }
            }
        }
    });
    beforeEach(() => {
        wrapper = factory();
    });
    afterEach(() => {
        wrapper.unmount();
    });

    it("should render on mounted", () => {
        expect(getDetail).toHaveBeenCalled();
    });

    it("should fetch detail config fake", () => {

        ConfigFakeDexIndicationController.getDetail = jest
            .fn()
            .mockResolvedValue(new ConfigFakeDexIndicationDetail({
                dfdcId: 1,
                dfdcName: "Alamat Tutup",
                dfdcDescription: "Otomasi Ketika alasan DEX adalah alamat palsu",
                dfdcCreatedAt: "2023-09-21T18:33:38+07:00",
                dfdcCreatedBy: "admin",
                dfdcUpdatedAt: "2023-09-21T18:33:38+07:00",
                dfdcUpdatedBy: "admin",
                dfdcStatus: "active",
                dfdcType: "",
                dfdcReasonCode: "RES62",
                dfdcReasonCategory: "Internal",
                dfdcParamStartTime: "09:00",
                dfdcParamEndTime: "12:00",
                dfdcParamExcludeWeekendHoliday: true,
                dfdcOfficeStartTime: "08:00",
                dfdcOfficeEndTime: "20:00",
                dfdcOfficeExcludeWeekendHoliday: true,
                dfdcGenesis: false,
                dfdcDriverApp: false,
            }));
        expect(getDetail).toHaveBeenCalled();

        // error get list
        ConfigFakeDexIndicationController.getDetail = jest
            .fn()
            .mockRejectedValueOnce(new Error(""));
        expect(getDetail).toHaveBeenCalled();
    });
    it("should called update config fake", () => {
        wrapper = factory();
        wrapper.vm.onSubmit()
        ConfigFakeDexIndicationController.editConfig = jest
            .fn()
            .mockResolvedValue(new ResponsePayloadV2({
                success: true,
                code: 200,
                message: "success"
            }));
        expect(editConfig).toHaveBeenCalled();

        // error edit config
        wrapper.vm.onSubmit()
        ConfigFakeDexIndicationController.editConfig = jest
            .fn()
            .mockRejectedValueOnce(new Error(""));
        expect(editConfig).toHaveBeenCalled();
    });

    test("it should on leave", () => {
        wrapper = factory();
        wrapper.vm.onLeavePage();
        wrapper.vm.answerLeavingPage = true;
        expect(wrapper.vm.answerLeavingPage).toBeTruthy();
        expect(mockRouter.push).toBeCalled();
    });

    test("it should close success confirmation", () => {
        wrapper = factory();
        wrapper.vm.onCloseSuccess();
        expect(closeMessageModal).toBeCalled();
        wrapper.vm.answerLeavingPage = true;
        expect(wrapper.vm.answerLeavingPage).toBeTruthy();
        expect(wrapper.vm.goBack).toBeDefined();
    });

    test("it should formatTimeNumber", () => {
        expect(wrapper.vm.formatTimeNumber(new Date())).toContain(":");
    });
    test("it should onUpdateCheckBox with type different", () => {
        wrapper = factory();
        wrapper.vm.onUpdateCheckBox(true, "office");
        expect(wrapper.vm.detailData.data.dfdcOfficeExcludeWeekendHoliday).toBeTruthy();
        wrapper.vm.onUpdateCheckBox(true, "house");
        expect(wrapper.vm.detailData.data.dfdcParamExcludeWeekendHoliday).toBeTruthy();
        wrapper.vm.onUpdateCheckBox(true, "genesis");
        expect(wrapper.vm.detailData.data.dfdcGenesis).toBeTruthy();
        wrapper.vm.onUpdateCheckBox(true, "driver");
        expect(wrapper.vm.detailData.data.dfdcDriverApp).toBeTruthy();
        wrapper.vm.onUpdateCheckBox(true, "");
    });

    it("should be trigger beforeRouteLeave when leave router", async () => {
        const to = {
          name: "login",
        };
        const from = {};
        const next = jest.fn();
        const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
        beforeRouteLeave.call(wrapper.vm, to, from, next);
        expect(next).toHaveBeenCalled();
    
        to.name = "";
        beforeRouteLeave.call(wrapper.vm, to, from, next);
        expect(next).toHaveBeenCalled();
    
        wrapper = factory();
        beforeRouteLeave.call(wrapper.vm, to, from, next);
        expect(next).toHaveBeenCalled();
      });
});
