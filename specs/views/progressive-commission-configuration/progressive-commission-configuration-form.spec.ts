import ProgressiveCommissionConfigurationForm from "@/app/ui/views/progressive-commission-configuration/progressive-commission-configuration-form/index.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { mount } from "@vue/test-utils";
import formatInputNumberOnly from "@/app/infrastructures/misc/common-library/FormatInputNumberOnly";
import formatInputFloat from "@/app/infrastructures/misc/common-library/FormatInputFloat";
import { closeMessageModal, showMessageModal, showLoading, closeLoading } from "../../mocks/controllers/main-app-controller";
import { addProgressiveCommissionConfiguration, editProgressiveCommissionConfiguration } from "../../mocks/controllers/progressive-commission-configuration-controller";
import { FormProgressiveCommissionConfiguration } from "@/domain/entities/ProgressiveCommissionConfiguration";

const mockRouter = {
  push: jest.fn()
};

describe("Test Progressive Commission Configuration Form", () => {
  const factory = () => mount(ProgressiveCommissionConfigurationForm, {
    global: {
      stubs: {
        DetailLayout
      },
      mocks: {
        $router: mockRouter
      }
    }
  });

  test("should render progressive configuration form", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test("should open page confirmation when route left and not answerLeavingPage", async () => {
    const wrapper = factory();
    await wrapper.findAll("input")[15].trigger("input");
    ProgressiveCommissionConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );
    expect(wrapper.vm.leavePageConfirmation).toBeTruthy();
  });

  test("should leave page", () => {
    const wrapper = factory();
    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    ProgressiveCommissionConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );
  });

  test("should set form value when call initFormProgressiveCommission and isFormTypeAdd is true", () => {
    const factory = () => mount(ProgressiveCommissionConfigurationForm, {
      global: {
        mocks: {
          $route: {
            meta: {
              formType: "add",
            }
          }
        }
      }
    });
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.form)).toBe(JSON.stringify(new FormProgressiveCommissionConfiguration()));
  });

  test("should add form milestones value when call addMilestones", () => {
    const wrapper = factory();
    wrapper.vm.addMilestones();
    expect(JSON.stringify(wrapper.vm.form.milestones)).toBe(JSON.stringify([
      {idMilestone: 0, milestone: '', commission: ''},
      {milestone: '', commission: ''}
    ]));
  });

  test("should remove form milestones value when call removeMilestones", () => {
    const wrapper = factory();
    wrapper.vm.removeMilestones();
    expect(JSON.stringify(wrapper.vm.form.milestones)).toBe(JSON.stringify([]));
  });

  test("should return formatInputNumberOnly value when call formatMilestone", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatMilestone('123')).toBe(formatInputNumberOnly('123'));
  });

  test("should return correct formatInputFloat value when call formatCommission", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatCommission("50")).toBe(formatInputFloat("50"));
  });

  test("should go back to progressive commission detail if isFormTypeAdd is false", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/commission-configuration/progressive-commisson/1`);
  });

  test("should set answerLeavingPage to true, call closeMessageModal and goBack", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(closeMessageModal).toBeCalled();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/commission-configuration/progressive-commisson/1`);
  });

  test("should call showMessageModal when call onSaveForm", () => {
    const wrapper = factory();
    wrapper.vm.onSaveForm();
    expect(showMessageModal).toBeCalled();
  });

  test("should call closeMessageModal, showLoading, addProgressiveCommissionConfiguration when call submitCreateNewProgram", () => {
    const wrapper = factory();
    wrapper.vm.submitCreateNewProgram();
    expect(closeMessageModal).toBeCalled();
    expect(showLoading).toBeCalled();
    expect(addProgressiveCommissionConfiguration).toBeCalled();
  });

  test("should call closeMessageModal, showLoading, editProgressiveCommissionConfiguration, closeLoading when call submitEditProgram", () => {
    const wrapper = factory();
    wrapper.vm.submitEditProgram();
    expect(closeMessageModal).toBeCalled();
    expect(showLoading).toBeCalled();
    expect(editProgressiveCommissionConfiguration).toBeCalled();
    expect(closeLoading).toBeCalled();
  });

  test("should set form commissionShipmentPrefix value when call onChangeCommissionAppliedTo", () => {
    const wrapper = factory();
    wrapper.vm.onChangeCommissionAppliedTo();
    expect(JSON.stringify(wrapper.vm.form.commissionShipmentPrefix)).toBe(JSON.stringify([]));
  });

  test("should set form commissionAppliedTo value when call onChangeCommissionShipmentPrefix", () => {
    const wrapper = factory();
    wrapper.vm.onChangeCommissionShipmentPrefix();
    expect(JSON.stringify(wrapper.vm.form.commissionAppliedTo)).toBe(JSON.stringify([]));
    console.log(wrapper.vm.form.commissionAppliedTo, "jancuk");
  });

  test("should set form commissionParameter value when call selectParameter", () => {
    const wrapper = factory();
    wrapper.vm.selectParameter({name: "Publish Rate", value: "publish_rate"});
    expect(JSON.stringify(wrapper.vm.form.commissionParameter)).toBe(JSON.stringify({name: "Publish Rate", value: "publish_rate"}));
  });
});