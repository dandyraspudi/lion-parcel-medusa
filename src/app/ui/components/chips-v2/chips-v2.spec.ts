import { shallowMount } from "@vue/test-utils";
import ChipsV2 from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component ChipsV2/index.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(ChipsV2);
    await nextTick();

    expect(wrapper.html()).toBe('<div>-</div>');
  });

  it("should render active status with green color", async () => {
    const props = {
      label: "active"
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.find('.bg-green-lp-300').exists()).toBe(true);
    expect(wrapper.find('.text-green-lp-200').exists()).toBe(true);
    expect(wrapper.find('.font-semibold').exists()).toBe(true);
    expect(wrapper.text()).toContain('Aktif');
  });

  it("should render waiting status with yellow color", async () => {
    const props = {
      label: "waiting"
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.find('.bg-yellow-lp-200').exists()).toBe(true);
    expect(wrapper.find('.text-yellow-lp-100').exists()).toBe(true);
    expect(wrapper.text()).toContain('waiting');
  });

  it("should render inactive status with red color", async () => {
    const props = {
      label: "inactive"
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.find('.bg-red-300').exists()).toBe(true);
    expect(wrapper.find('.text-red-lp-200').exists()).toBe(true);
    expect(wrapper.text()).toContain('Tidak Aktif');
  });

  it("should render with custom title overriding default status title", async () => {
    const props = {
      label: "active",
      title: "Custom Active"
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.text()).toContain('Custom Active');
    expect(wrapper.text()).not.toContain('Aktif');
  });

  it("should render with square style", async () => {
    const props = {
      label: "active",
      square: true
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.find('.rounded').exists()).toBe(true);
    expect(wrapper.find('.rounded-full').exists()).toBe(false);
  });

  it("should render with normal font weight", async () => {
    const props = {
      label: "active",
      boldText: false
    };

    const wrapper = shallowMount(ChipsV2, {
      props
    });
    await nextTick();

    expect(wrapper.find('.font-semibold').exists()).toBe(false);
  });

  it("should render courier status chips", async () => {
    const courierStatuses = {
      crrnfd: "Mencari Kurir",
      crrotw: "Kurir Ditugaskan",
      crrpic: "Paket di Pick Up",
      crrdon: "Selesai",
      crrcnc: "Dibatalkan Kurir"
    };

    for (const [status, title] of Object.entries(courierStatuses)) {
      const wrapper = shallowMount(ChipsV2, {
        props: { label: status }
      });
      await nextTick();

      expect(wrapper.text()).toContain(title);
    }
  });

  it("should render cancellation status chips", async () => {
    const cancelStatuses = {
      crrcnc: "Dibatalkan Kurir",
      cstcnc: "Dibatalkan Klien",
      admcnc: "Dibatalkan Admin"
    };

    for (const [status, title] of Object.entries(cancelStatuses)) {
      const wrapper = shallowMount(ChipsV2, {
        props: { label: status }
      });
      await nextTick();

      expect(wrapper.find('.bg-red-300').exists()).toBe(true);
      expect(wrapper.text()).toContain(title);
    }
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});