/* eslint-disable @typescript-eslint/camelcase */
import KejarCuanDetail from "@/app/ui/views/kejar-cuan-configuration/detail-configuration.vue";
import { mount } from "@vue/test-utils";

const getDetailKejarCuanConfiguration = jest.fn();

const $route = {
  params: {
    id: 1
  },
  meta: {
    name: "detail"
  }
};

jest.mock("@/app/ui/controllers/KejarCuanConfigurationController", () => ({
  KejarCuanConfigurationController: {
    getDetailKejarCuanConfiguration: () => getDetailKejarCuanConfiguration(),
    detailKejarCuan: {
      id: 1,
      name: "MOCK",
      minimumRevenue: "MOCK",
      maximumRevenue: "MOCK",
      validStartDate: new Date(new Date().setDate(new Date().getDate() + 1)),
      validEndDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      appliedTo: "All POS",
      milestones: [
        {
          mileStoneId: 1,
          mileStoneName: "MOCK",
          mileStoneLimitReach: "MOCK",
          mileStonePrizeType: "uang",
          mileStonePrizeDescription: "MOCK",
          isNewMileStone: false
        }
      ],
      termsAndConditions: "MOCK",
      status: "MOCK",
      createdAt: "",
      updatedAt: "",
      createdBy: "",
      updatedBy: ""
    }
  }
}));

describe("Kejar Cuan detail", () => {
  const factory = () =>
    mount(KejarCuanDetail, {
      global: {
        mocks: {
          $route
        }
      }
    });

  test("should get detail on mounted", () => {
    const wrapper = factory();
    expect(getDetailKejarCuanConfiguration).toBeCalled();
    expect(wrapper.text()).toContain("Detail Program");
  });
});
