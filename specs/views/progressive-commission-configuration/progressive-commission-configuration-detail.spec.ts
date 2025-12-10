import ProgressiveCommissionConfigurationDetail from "@/app/ui/views/progressive-commission-configuration/progressive-commission-configuration-detail/index.vue";
import ProgressiveCommissionConfigurationAppliedFor from "@/app/ui/views/progressive-commission-configuration/progressive-commission-configuration-detail/progressive-commission-configuration-applied.vue";
import ProgressiveCommissionConfigurationMilestone from "@/app/ui/views/progressive-commission-configuration/progressive-commission-configuration-detail/progressive-commission-configuration-milestone.vue";
import { ProgressiveCommissionDetail, ProgressiveCommissionMilestone } from "@/domain/entities/ProgressiveCommissionConfiguration";
import { mount } from "@vue/test-utils";
import { getProgressiveCommissionDetail } from "../../mocks/controllers/progressive-commission-configuration-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Progressive Commission Configuration Detail", () => {
  const factory = () => mount(ProgressiveCommissionConfigurationDetail, {
    global: {
      mocks: {
        $router: mockRouter
      }
    }
  });

  test("should render progressive commission configuration detail", () => {
    const wrapper = factory();
    expect(getProgressiveCommissionDetail).toBeCalled();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(getProgressiveCommissionDetail).toHaveBeenCalled();
  });

  test("should go back to progressive commission configuration list", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/commission-configuration/progressive-commisson`);
  });

  test("should go to edit progressive commission configuration", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/commission-configuration/progressive-commisson/${wrapper.vm.id}/edit`);
  });
});

describe("Test Progressive Commission Configuration Applied For", () => {
  const factory = () => mount(ProgressiveCommissionConfigurationAppliedFor, {
    props: {
      detailData: new ProgressiveCommissionDetail({
        programUsedFor: ["shipment"],
      })
    }
  });

  test("should return starCase value", () => {
    const wrapper = factory();
    expect(wrapper.vm.startCase("string")).toBe("String");
  });
});

describe("Test Progressive Commission Configuration Milestone", () => {
  const factory = () => mount(ProgressiveCommissionConfigurationMilestone, {
    props: {
      milestones: [new ProgressiveCommissionMilestone({
        commission: 1,
        id: 1,
        limit: 500000,
      })]
    }
  });

  test("should show milestone data if data is not empty", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Id");
    expect(wrapper.text()).toContain("Batas Akhir Milestone");
    expect(wrapper.text()).toContain("Tambahan Komisi");
  });
});