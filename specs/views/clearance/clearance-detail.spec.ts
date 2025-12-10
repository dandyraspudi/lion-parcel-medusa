import Page from "@/app/ui/views/out-going-shipment/clearance/detail/index.vue";

import { VueWrapper, mount } from "@vue/test-utils";
import {
  setPeriodeEnd,
  setPeriodeStart,
  setSearch,
} from "../../mocks/controllers/clearance-controller";
import { ClearanceDetailStt } from "@/domain/entities/Clearance";

describe("Testing Clearance detail", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {},
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();
  });
  it("should handle get detail clearance", async () => {
    wrapper.vm.detailData = {
      clearanceno: "Ci-240131123",
      clearanceTotalWeight: 0,
      clearanceTotalPieces: 0,
      clearanceTotalStt: 0,
      clearanceTotalGoodsPrice: 0,
      clearancePartnerName: "Conscgksu",
      clearancePartnerCode: "",
      clearanceCreatedAt: "2024-01-30T04:00:10+07:00",
      clearanceCreatedBy: 32319,
      clearanceCreatedName: "Conscgksu",
      clearanceDetailStt: [
        new ClearanceDetailStt({
          clearanceBagNo: "",
          clearanceSttNo: "",
          clearanceSttWeight: 0,
          clearanceSttGoodsPrice: 0,
          clearanceSttCommodityCode: "",
          clearanceOriginCity: "Cgk",
          clearanceDestinationCity: "Bdo",
        }),
      ],
    };
    await wrapper.vm.getDetailClearance();
    wrapper.vm.onMappingDetailClearance(wrapper.vm.detailData);
    wrapper.vm.printManifest();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });
});
