import SaldoPoinList from "@/app/ui/views/saldo-poin/index.vue";
import InfoSaldoModal from "@/app/ui/views/saldo-poin/modal-info-saldo.vue";
import TarikSaldoModal from "@/app/ui/views/saldo-poin/modal-tarik-saldo.vue";
import { mount } from "@vue/test-utils";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

describe("Test SaldoPointList", () => {
  const factory = () =>
    mount(SaldoPoinList, {
      global: {
        stubs: {
          LpButton: true,
        },
      },
    });
  it("should render SaldoPointList", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(wrapper.text()).toContain("Saldo");
    expect(wrapper.text()).toContain("Poin");
  });
  it("should toggleInfoSaldoDialog when button Detail Saldo clicked", async () => {
    const wrapper = factory();
    await wrapper.findAll("lp-button-stub")[0].trigger("click");
    expect(wrapper.vm.infoSaldoModelValue).toBeTruthy();
  });
  it("should toggleTarikSaldoDialog when button Tarik Saldo clicked", async () => {
    const wrapper = factory();
    await wrapper.findAll("lp-button-stub")[1].trigger("click");
    expect(wrapper.vm.toggleTarikSaldoDialog).toBeTruthy();
  });
  it("should change tab when tab button clicked", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[0].trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });
  it("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("riwayat-poin")
    expect(GTMCommonEvent('riwayat_point')).toBe(true)
  });
});

describe("Test InfoSaldoModal", () => {
  const factory = () =>
    mount(InfoSaldoModal, {
      global: {
        stubs: {
          LpButton: true,
        },
      },
      props: {
        modelValue: true,
      },
    });
  it("should render InfoSaldoModal", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(wrapper.text()).toContain("Informasi Saldo");
  });
  it("should close modal when icon x or button clicked", async () => {
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    await wrapper.find("lp-button-stub").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
  });
});

describe("Test TarikSaldoModal", () => {
  const factory = () =>
    mount(TarikSaldoModal, {
      global: {
        stubs: {
          LpButton: true,
        },
      },
      props: {
        modelValue: true,
      },
    });
  it("should render TarikSaldoModal", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(wrapper.text()).toContain("Ketentuan Pencairan Saldo");
  });
  it("should close modal when icon x or button clicked", async () => {
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    await wrapper.find("lp-button-stub").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
  });
});
