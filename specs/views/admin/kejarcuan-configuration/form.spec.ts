/* eslint-disable @typescript-eslint/camelcase */
import { KejarCuanConfigurationController } from "@/app/ui/controllers/KejarCuanConfigurationController";
import KejarCuanForm from "@/app/ui/views/kejar-cuan-configuration/form.vue";
import { mount } from "@vue/test-utils";

const mutateKejarCuanConfigurationForm = jest.fn();
const getDetailKejarCuanConfiguration = jest.fn();

const $route = {
  params: {
    id: 0
  },
  meta: {
    formType: ""
  }
};

jest.mock("@/app/ui/controllers/KejarCuanConfigurationController", () => ({
  KejarCuanConfigurationController: {
    mutateKejarCuanConfigurationForm: () => mutateKejarCuanConfigurationForm(),
    getDetailKejarCuanConfiguration: () => getDetailKejarCuanConfiguration(),
    kejarCuanConfigurationForm: {
      id: "",
      name: "",
      minimumRevenue: "",
      maximumRevenue: "",
      validStartDate: new Date(new Date().setDate(new Date().getDate() + 1)),
      validEndDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      appliedTo: "All POS",
      milestones: [
        {
          mileStoneId: 0,
          mileStoneName: "",
          mileStoneLimitReach: "",
          mileStonePrizeType: { name: "Barang", value: "barang" },
          mileStonePrizeDescription: "",
          isNewMileStone: false
        }
      ],
      termsAndConditions: "",
      status: ""
    }
  }
}));

describe("Kejar Cuan Form", () => {
  const factory = () =>
    mount(KejarCuanForm, {
      global: {
        mocks: {
          $route
        }
      }
    });

  test("should reset form for create on mounted", () => {
    factory();
    expect(mutateKejarCuanConfigurationForm).toBeCalled();
    expect(factory().text()).toContain("pembuatan program");
  });

  test("should get detail on edit on mounted", () => {
    $route.meta.formType = "edit";
    $route.params.id = 1;
    const detail = {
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
          mileStonePrizeType: { name: "Barang", value: "barang" },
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
    };

    KejarCuanConfigurationController.kejarCuanConfigurationForm = detail;
    KejarCuanConfigurationController.detailKejarCuan = detail;

    // factory();
    const wrapper = factory();
    expect(getDetailKejarCuanConfiguration).toBeCalled();
    expect(wrapper.text()).toContain("perubahan program");
  });
});
