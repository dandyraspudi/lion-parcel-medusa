import { VueWrapper, mount } from "@vue/test-utils";
import Hub from "@/app/ui/views/sales/partner-management/hub/index.vue";
import HubDetail from "@/app/ui/views/sales/partner-management/hub/detail.vue";
import {
  fetchDataTable,
  setFilterHub,
  searchAction,
  clear,
  initDataTable
} from "../../../mocks/controllers/hub-controller";
import { HubController } from "@/app/ui/controllers/HubController";
import FormHub from "@/app/ui/views/sales/partner-management/hub/component/form-hub.vue";
import { closeLoading, closeMessageModal } from "../../../mocks/controllers/main-app-controller";
import { getCityList } from "../../../mocks/controllers/location-controller";
import { debounce } from "lodash";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { LocationController } from "@/app/ui/controllers/LocationController";

const mockRouter = {
  push: jest.fn()
};


describe("test partner management - hub", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Hub, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  HubController.hubList.data = [
    {
      hubId: 1,
      hubName: "Hub 1",
      hubCode: "UN",
      originCity: "CGK",
      consolidator: "PT. Lion Express",
      status: "ACTIVE",
      isActive: true
    },
    {
      hubId: 2,
      hubName: "Hub 2",
      hubCode: "MN",
      originCity: "CGK",
      consolidator: "PT. Lion Express",
      status: "ACTIVE",
      isActive: true
    }
  ];

  test("should mounted list hub", () => {
    expect(initDataTable).toBeCalled();
  });

  test("should call request search", () => {
    wrapper.vm.onRequest();
    expect(fetchDataTable).toBeCalled();
  });

  test("should update advance filter", () => {
    wrapper.vm.onUpdateAdvancedFilter({
      status: "",
      consolidator: {
        name: "",
        id: 0
      },
      originCity: {
        name: "",
        code: ""
      }
    });
    expect(setFilterHub).toBeCalled();
  });
  test("should search type", () => {
    wrapper.vm.onSearch("test");
    expect(searchAction).toBeCalled();
  });
  test("should clear search", () => {
    wrapper.vm.clearSearch();
    expect(clear).toBeCalled();
  });
  test("should click row then redirect url", () => {
    wrapper.vm.onClickRow({
      hubId: 1,
      hubName: "test"
    });
    expect(mockRouter.push).toHaveBeenCalledWith("/partner/hub/detail/1?params=test");
  });
  test("should handle chips colour on status table list", () => {
    wrapper.vm.extractColor("active");
    expect(wrapper).toBeTruthy();
  });
  test("on click create form hub", () => {
    wrapper.vm.goToCreate();
    expect(mockRouter.push).toHaveBeenCalledWith("/partner/hub/add");
  });
});

jest.mock("lodash/debounce", () => debounce);

describe("test form hub partner management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(FormHub, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    wrapper.vm.form = {
      hubId: 0,
      hubName: "HUB Jakarta",
      hubCode: "CGK",
      originCity: "CGK",
      hubAddress: "JL. Kebon Jeruk",
      hubDistrict: "Jakarta Barat",
      hubPhoneNumber: "821321321321",
      hubContactPersonName: "Jaka Sembung",
      hubContactPersonPhoneNumber: "8321321321321",
      hubContactPersonEmail: "cgk@gmail.com",
      status: "",
      isActive: false
    }
    LocationController.cityData.cityData = [
      {
        code: "CGK",
        name: "JAKARTA",
      },
      {
        code: "BDO",
        name: "BANDUNG",
      }
    ]
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should close page", () => {
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(true);
  });

  it("should cancel page", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(false);
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {
      name: "login",
    };
    const from = {};
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper = mount(FormHub);
    wrapper.vm.openSuccess = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("should format phone number", () => {
    wrapper.vm.formatNumber("+62899999")
    expect(wrapper.vm.formatNumber("+62899999")).toBe("62899999");
  });

  it("should call fetch cityList", async () => {
    await wrapper.vm.fetchCityList("JA")
    debounce(getCityList, 500)
  });

  it("should format phone number", () => {
    wrapper.vm.validateContactPhone("+628888");
    expect(wrapper.vm.error.contactPhone).toBeTruthy();
    wrapper.vm.validateContactPhone("628888231323");
    expect(wrapper.vm.error.contactPhone).toBeFalsy();
  });

  it("should validate phone number", () => {
    wrapper.vm.validatePhone("+628888");
    expect(wrapper.vm.error.phone).toBeTruthy();
    wrapper.vm.validatePhone("628888231323");
    expect(wrapper.vm.error.phone).toBeFalsy();
  });

  it("should validate contact email", () => {
    wrapper.vm.validateEmail("contactemail");
    expect(wrapper.vm.error.contactEmail).toBeTruthy();
    wrapper.vm.validateEmail("contact@email.co");
    expect(wrapper.vm.error.contactEmail).toBeFalsy();
  });

  test("on update status", () => {
    // if active
    wrapper.vm.onUpdateStatus();
    expect(wrapper.vm.form.isActive).toBe(true);
    expect(wrapper.vm.labelToggle).toStrictEqual("Aktif");
    // inactive
    wrapper.vm.onUpdateStatus();
    expect(wrapper.vm.form.isActive).toBe(false);
    expect(wrapper.vm.labelToggle).toStrictEqual("Tidak Aktif");
  });

  it("should be error name true after save", () => {
    jest.useFakeTimers();
    wrapper.vm.form.hubName = "HUB Selatan";
    wrapper.vm.onSave();
    jest.runOnlyPendingTimers();
    expect(closeLoading).toBeCalled();
    expect(wrapper.vm.error.hubName).toBeTruthy();
  });

  it("should be openSuccess true", () => {
    jest.useFakeTimers();
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.pageType = "create";
    wrapper.vm.onSave();
    jest.runOnlyPendingTimers();
    expect(closeLoading).toBeCalled();
    expect(wrapper.vm.openSuccess).toBeTruthy();
  });
  it("should be openSuccess true with wording update", () => {
    jest.useFakeTimers();
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.pageType = "update";
    wrapper.vm.onSave();
    jest.runOnlyPendingTimers();
    expect(closeLoading).toBeCalled();
    expect(wrapper.vm.openSuccess).toBeTruthy();
  });
  it("should be show modal confirmation", () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.showModalConfirmation();
    expect(closeMessageModal).toBeCalled();
  });
  it("should be form empty if create page", () => {
    wrapper.vm.validatePage({ params: { id: "" } });
    expect(wrapper.vm.form.hubId).toStrictEqual(0);
  });
});

describe("test hub detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(HubDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });

  afterEach(() => {
    wrapper.unmount();
  });

  it("should render detail hub", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  it("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/partner/hub");
  });
})
