/* eslint-disable @typescript-eslint/camelcase */
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import Detail from "@/app/ui/views/customer-service/config-fake-dex-indication/detail.vue";
import { ConfigFakeDexIndicationDetail } from "@/domain/entities/ConfigFakeDexIndication";
import { FlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";
import { VueWrapper, mount } from "@vue/test-utils";
import Rox from "rox-browser";
import { getDetail } from "../../../mocks/controllers/config-fake-dex-indication-controller";
import { mockRouter } from "../../../mocks/general";

FlagsPermissionConfigFakeDexIndication.permission_config_fake_dex_indication_enable = new Rox.Flag(
    true
);

describe("Test Config Fake DEX Indication Detail", () => {
    let wrapper: VueWrapper<any>;
    const factory = (type = "source_dex") => mount(Detail, {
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
                        dfdcParamExcludeWeekendHoliday: true,
                        dfdcOfficeStartTime: "08:00",
                        dfdcOfficeEndTime: "20:00",
                        dfdcOfficeExcludeWeekendHoliday: true,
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

    it("should to router", () => {
        expect(wrapper.vm.isEditAble).toBeTruthy();
        wrapper.vm.goToEdit();
        expect(mockRouter.push).toBeCalled();
    });
});
