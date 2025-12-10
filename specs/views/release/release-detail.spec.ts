import Page from "@/app/ui/views/out-going-shipment/release/detail/index.vue";

import { ReleaseDetailStt } from "@/domain/entities/Release";
import { VueWrapper, mount } from "@vue/test-utils";
import {
    getReleaseDetail
} from "../../mocks/controllers/release-controller";
import { ReleaseController } from "@/app/ui/controllers/ReleaseController";
import { mockRouter } from "../../mocks/general";

describe("Testing Relesase detail", () => {
    let wrapper: VueWrapper<any>;
    const factory = () =>
        mount(Page, {
            global: {
                mocks: {
                    $router: mockRouter,
                    detailData: {
                        releaseno: "RI-240131123",
                        releaseTotalWeight: 0,
                        releaseTotalPieces: 0,
                        releaseTotalStt: 0,
                        releaseTotalGoodsPrice: 0,
                        releasePartnerName: "Conscgksu",
                        releasePartnerCode: "",
                        releaseCreatedAt: "2024-01-30T04:00:10+07:00",
                        releaseCreatedBy: 32319,
                        releaseCreatedName: "Conscgksu",
                        releaseDetailStt: [
                            new ReleaseDetailStt({
                                releaseBagNo: "",
                                releaseSttNo: "",
                                releaseSttWeight: 0,
                                releaseSttGoodsPrice: 0,
                                releaseSttCommodityCode: "",
                                releaseOriginCity: "CGK",
                                releaseDestinationCity: "BDO",
                            }),
                        ],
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
        expect(wrapper).toBeTruthy();
        expect(getReleaseDetail).toHaveBeenCalled();
    });
    it("should fetch detail release", () => {

        ReleaseController.getReleaseDetail = jest
            .fn()
            .mockResolvedValue({
                releaseno: "RI-240131123",
                releaseTotalWeight: 0,
                releaseTotalPieces: 0,
                releaseTotalStt: 0,
                releaseTotalGoodsPrice: 0,
                releasePartnerName: "Conscgksu",
                releasePartnerCode: "",
                releaseCreatedAt: "2024-01-30T04:00:10+07:00",
                releaseCreatedBy: 32319,
                releaseCreatedName: "Conscgksu",
                releaseDetailStt: [
                    new ReleaseDetailStt({
                        releaseBagNo: "",
                        releaseSttNo: "",
                        releaseSttWeight: 0,
                        releaseSttGoodsPrice: 0,
                        releaseSttCommodityCode: "",
                        releaseOriginCity: "CGK",
                        releaseDestinationCity: "BDO",
                    }),
                ],
            });
        expect(getReleaseDetail).toHaveBeenCalled();

        // error get list
        ReleaseController.getReleaseDetail = jest
            .fn()
            .mockRejectedValueOnce(new Error(""));
        expect(getReleaseDetail).toHaveBeenCalled();
    });
    it("should to router", () => {
        wrapper.vm.goBack();
        expect(mockRouter.push).toBeCalled();
    });
});
