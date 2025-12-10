import { shallowMount } from "@vue/test-utils";
import CreateUpdate from "./create-update.vue";
import { nextTick } from "vue";
import { formatDate } from "@/app/infrastructures/misc/Utils";

// Mock formatDate
jest.mock("@/app/infrastructures/misc/Utils", () => ({
  formatDate: jest.fn(date => date ? 'formatted-date' : '-')
}));

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => { });
});

describe("component CreateUpdate/create-update.vue", () => {
  const mockT = jest.fn((key) => key);

  it("should render with default props", async () => {
    const wrapper = shallowMount(CreateUpdate, {
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(wrapper.find(".text-gray-lp-800").exists()).toBe(true);
    expect(wrapper.findAll(".text-12px")).toBeTruthy();
    expect(wrapper.findAll(".py-3")).toHaveLength(2);
  });

  it("should render with all props provided", async () => {
    const props = {
      createdBy: "John Doe",
      updatedBy: "Jane Smith",
      createdAt: "2023-01-01",
      updatedAt: "2023-01-02"
    };

    const wrapper = shallowMount(CreateUpdate, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const textElements = wrapper.findAll(".text-gray-lp-300");
    expect(textElements[0].text()).toBe(props.updatedBy);
    expect(textElements[1].text()).toBe(props.createdBy);

    const dateElements = wrapper.findAll(".text-black-lp-300");
    expect(formatDate).toHaveBeenCalledWith(props.updatedAt);
    expect(formatDate).toHaveBeenCalledWith(props.createdAt);
  });

  it("should handle empty dates", async () => {
    const props = {
      createdBy: "John Doe",
      updatedBy: "Jane Smith",
      createdAt: "",
      updatedAt: ""
    };

    const wrapper = shallowMount(CreateUpdate, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const dateElements = wrapper.findAll(".text-black-lp-300");
    expect(formatDate).toHaveBeenCalledWith("");
    expect(dateElements[0].text()).toBe("-");
  });

  it("should handle Date objects", async () => {
    const props = {
      createdBy: "John Doe",
      updatedBy: "Jane Smith",
      createdAt: new Date("2023-01-01"),
      updatedAt: new Date("2023-01-02")
    };

    const wrapper = shallowMount(CreateUpdate, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(formatDate).toHaveBeenCalledWith(props.createdAt);
    expect(formatDate).toHaveBeenCalledWith(props.updatedAt);
  });

  it("should display correct translations", async () => {
    const wrapper = shallowMount(CreateUpdate, {
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const labels = wrapper.findAll(".text-gray-lp-800");
    expect(labels[0].text()).toBe("bookingShipment.detail.modifiedDate");
    expect(labels[1].text()).toBe("bookingShipment.detail.createdDate");
  });

  it("should handle responsive text sizes", async () => {
    const props = {
      createdBy: "John Doe",
      updatedBy: "Jane Smith"
    };

    const wrapper = shallowMount(CreateUpdate, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const responsiveElements = wrapper.findAll(".text-12px.xxl\\:text-14px");
    expect(responsiveElements.length).toBeGreaterThan(0);
    expect(wrapper.findAll(".text-gray-lp-300.text-12px.xxl\\:text-14px")).toBeTruthy();
  });
});

afterAll(() => {
  warnMock?.mockRestore();
  jest.clearAllMocks();
});