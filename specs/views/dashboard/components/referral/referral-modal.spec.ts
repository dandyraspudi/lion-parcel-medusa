import Dashboard from "@/app/ui/views/dashboard/component/referral/referral-modal.vue";
import { mount } from "@vue/test-utils";

describe("Test Referral Dashboard", () => {
  const wrapper = mount(Dashboard, {
    props: {
      referralCode: "referralcode",
      modelValue: true,
    },
  });
  it("should render modal referral component", () => {
    expect(wrapper).toBeDefined();
  });
  it("should emmit onCloseModal when referral modal closed", async () => {
    await wrapper.findAll("img")[0].trigger("click");
    const updateModal: any = wrapper.emitted()["update:modelValue"][0];
    expect(updateModal[0]).toBeFalsy();
  });
  it("should copy content and show copy notification when icon copy clicked", async () => {
    await wrapper.find("svg").trigger("click");
    expect(wrapper.vm.copyNotification).toBeTruthy();
  });
  it("should unshow copy notification when snackbarcopy closed", async () => {
    const wrapper = mount(Dashboard, {
      global: {
        stubs: {
          SnackbarCopy: true,
        },
      },
      props: {
        referralCode: "referralcode",
        modelValue: true,
      },
    });
    await wrapper.find("svg").trigger("click");
    wrapper.findComponent("snackbar-copy-stub").vm.$emit("update:modelValue");
    expect(wrapper.vm.copyNotification).toBeFalsy();
  });
});
