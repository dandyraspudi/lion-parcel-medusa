import Dashboard from "@/app/ui/views/dashboard/component/referral/index.vue";
import { mount } from "@vue/test-utils";

describe("Test Referral Dashboard", () => {
  const wrapper = mount(Dashboard, {
    props: {
      referralCode: "referralcode",
    },
  });
  it("should render referral component", () => {
    expect(wrapper).toBeDefined();
  });
  it("should set referralDialogModelValue to true when referral component clicked", async () => {
    await wrapper.find("div").trigger("click");
    expect(wrapper.vm.referralDialogModelValue).toBeTruthy();
  });
  it("should set referralDialogModelValue to false when referral modal closed", async () => {
    await wrapper.findAll("img")[1].trigger("click");
    expect(wrapper.vm.referralDialogModelValue).toBeFalsy();
  });
  it("should copy content and show copy notification when icon copy clicked", async () => {
    await wrapper.find("div").trigger("click");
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
      },
    });
    await wrapper.find("div").trigger("click");
    await wrapper.find("svg").trigger("click");
    wrapper.findComponent("snackbar-copy-stub").vm.$emit("update:modelValue");
    expect(wrapper.vm.copyNotification).toBeFalsy();
  });
});
