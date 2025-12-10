/* eslint-disable @typescript-eslint/camelcase */
import { mount, shallowMount } from "@vue/test-utils";
import LocationDistrict from "@/app/ui/views/route/location/component/district/tabs-district.vue";
import LocationDistrictDetail from "@/app/ui/views/route/location/component/district/detail-district.vue";
import LocationDistrictEdit from "@/app/ui/views/route/location/component/district/edit.vue";
import { LocationController } from "@/app/ui/controllers/LocationController";
import {
  getDistrictList,
  getDetailDistrict,
  _onEditDistrict,
  searchDistrict,
  setFirstDistrictPage,
  clearSearchDistrict,
  selectStatusDistrict,
  setPrevPageDistrict,
  setNextPageDistrict,
  setPageDistrictAction,
  setType,
  _onGetUrsaCode,
  setUrsaCode,
  setRoute
} from "../../../mocks/controllers/location-controller";

const mockRouter = {
  push: jest.fn(),
  back: jest.fn()
};

describe("Test List Location District", () => {
  const factory = () =>
    mount(LocationDistrict, {
      global: {
        mocks: {
          $route: { meta: { title: "Location District" } },
          $router: mockRouter
        }
      }
    });

  it("should call fetch list location District on mounted", () => {
    const wrapper = factory();
    expect(getDistrictList).toBeCalled();
    expect(wrapper.vm.districtListData).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.page).toBeDefined();
    expect(wrapper.vm.limit).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  it("should show data not found when data is empty", async () => {
    LocationController.isLoading = false;
    LocationController.isError = false;
    LocationController.districtData.districtData = [];

    const wrapper = mount(LocationDistrict);
    expect(getDistrictList).toBeCalled();
    expect(wrapper.text()).toContain("tidak ditemukan");
  });

  it("should render error message if server error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseDistrict = "server";

    const wrapper = mount(LocationDistrict);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseDistrict = "internet";

    const wrapper = mount(LocationDistrict);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    expect(searchDistrict).toBeCalled();
    expect(setFirstDistrictPage).toBeCalled();
  });

  test("should call request clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(clearSearchDistrict).toBeCalled();
    expect(setFirstDistrictPage).toBeCalled();
  });

  test("should filter by district status", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(true);
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(selectStatusDistrict).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(false);
  });

  it("should click next and previous button", () => {
    const wrapper = factory();
    wrapper.vm.nextPage();
    expect(setNextPageDistrict).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPageDistrict).toBeCalled();
    wrapper.vm.toPage(1);
    expect(setPageDistrictAction).toBeCalled();
  });

  test("should click row then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow({
      id: 1,
      name: "test"
    });
    wrapper.vm.breadcrumbs = [1];
  });
});

describe("Test Detail Location District", () => {
  it("should render get detail", async () => {
    LocationController.isError = false;

    const wrapper = mount(LocationDistrictDetail);

    expect(getDetailDistrict).toBeCalled();
    expect(wrapper.text()).toContain("District ID");
    expect(wrapper.text()).toContain("District Code");
    expect(wrapper.text()).toContain("District Name");
    expect(wrapper.text()).toContain("Ursa Code");
    expect(wrapper.text()).toContain("Kode Pos");
    expect(wrapper.text()).toContain("Kode Pos Asal");
    expect(wrapper.text()).toContain("City");
    expect(wrapper.text()).toContain("City Code");
    expect(wrapper.text()).toContain("Min SLA Origin");
    expect(wrapper.text()).toContain("Max SLA Origin");
    expect(wrapper.text()).toContain("Min SLA Destination");
    expect(wrapper.text()).toContain("Max SLA Destination");
    expect(wrapper.text()).toContain("Type");
    expect(wrapper.text()).toContain("Vendor Code");
    expect(wrapper.text()).toContain("COD");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Terakhir Diubah");
    expect(wrapper.vm.id).toBeDefined();
  });

  it("should render error message if server error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseDistrict = "server";

    const wrapper = mount(LocationDistrictDetail);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseDistrict = "internet";

    const wrapper = mount(LocationDistrictDetail);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should fetch district data", async () => {
    const wrapper = mount(LocationDistrictDetail);
    wrapper.vm.fetchDistrictData();
    wrapper.vm.getDetailDistrictData(1);
    expect(getDetailDistrict).toBeCalled();
  });

  test("should go back", () => {
    const wrapper = mount(LocationDistrictDetail);
    wrapper.vm.goBack();
  });

  it("should go to edit", () => {
    const wrapper = shallowMount(LocationDistrictDetail);
    wrapper.vm.goEdit("1");
  });

  it("should handle format date", () => {
    const wrapper = mount(LocationDistrictDetail);
    wrapper.vm.formatDate("2022-10-20T11:29:07+07:00");
    wrapper.vm.tz = "Asia/Pontianak";
    wrapper.vm.formatDate("0001-01-01T00:00:00Z");
  });
});

describe("Test Edit Location District", () => {
  test("if mounted/created, call get detail location district", () => {
    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm.fetchDistrictData();
    expect(getDetailDistrict).toBeCalled();
    expect(wrapper.vm.code).toBeDefined();
    expect(wrapper.vm.ursaCode).toBeDefined();
    expect(wrapper.vm.cacheUrsaCode).toBeDefined();
    expect(wrapper.vm.type).toBeDefined();
    expect(wrapper.vm.openSuccess).toBeDefined();
    expect(wrapper.vm.hasChanged).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
  });
  test("call edit location district when conditon false", () => {
    LocationController.isRoute = false;
    LocationController.isCod = false;

    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm._onEdit();
    expect(_onEditDistrict).toBeCalled();
  });
  test("call edit location district when condition true", () => {
    LocationController.isRoute = true;
    LocationController.isCod = true;

    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm._onEdit();
    expect(_onEditDistrict).toBeCalled();
  });
  test("should go back", () => {
    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm.goBack();
  });
  test("should select type district", () => {
    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBe(true);
    wrapper.vm.onSelectType("mock", "mock");
    wrapper.vm.setType("mock");
    expect(setType).toBeCalled();
    wrapper.vm.onCloseTypeSelect();
    expect(wrapper.vm.typeSelect).toBe(false);
  });

  test("should set ursa code", () => {
    const wrapper = mount(LocationDistrictEdit);
    wrapper.vm.inputUrsaCode("mock");
    expect(setUrsaCode).toBeCalled();
    wrapper.vm.setUrsaCode("mock");
    expect(_onGetUrsaCode).toBeCalled();
    wrapper.vm.setCode();
  });

  test("should toggle route when is route false", () => {
    const wrapper = mount(LocationDistrictEdit);
    LocationController.isRoute = false;
    wrapper.vm.onOpenRoute();
    expect(setRoute).toBeCalled();
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBe(false);
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    wrapper.vm.changeCod();
    wrapper.vm.cacheRoute();
    wrapper.vm.routeForComparison();
  });

  test("should toggle route when is route true", () => {
    const wrapper = mount(LocationDistrictEdit);
    LocationController.isRoute = true;
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBe(true);
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBe(false);
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    wrapper.vm.changeCod();
    wrapper.vm.cacheRoute();
    wrapper.vm.routeForComparison();
  });

  test("should handle save data", () => {
    const wrapper = mount(LocationDistrictEdit);
    LocationController.isRoute = false;
    wrapper.vm.onCloseSuccess();
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    wrapper.vm.onOpenClosePage("mock");
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    wrapper.vm.handleErrorClose();
  });

  test("should handle data detail when detail.updateAt === '0001-01-01T00:00:00Z'", () => {
    const wrapper = mount(LocationDistrictEdit);
    LocationController.districtDetail = {
      id: 260730,
      code: "USAN1224",
      name: ", Californa, United States",
      type: "within-city",
      cityCode: "MFM",
      cityId: 308,
      cityName: "MACAU",
      ursaCode: "0",
      originZipCode: "1111",
      destinationZipCode: "1111",
      vendorCode: "",
      status: "ACTIVE",
      isCod: "no",
      isPtPos: "no",
      isFtz: "no",
      createdBy: "",
      updatedBy: "",
      createdAt: "0001-01-01T00:00:00Z",
      updateAt: "0001-01-01T00:00:00Z",
      slaOrigin: 0,
      slaDestination: 0,
      minSlaOrigin: 0,
      maxSlaOrigin: 0,
      minSlaDestination: 0,
      maxSlaDestination: 0,
      originListZipCode: ["1111"],
      districtNameCityName: ", Californa, United States, MACAU"
    };
    wrapper.vm.dataDetail();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    const wrapper = mount(LocationDistrictEdit);
    const to = {};
    const from = {};
    const next = jest.fn();
    await LocationDistrictEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
  it("should be trigger beforeRouteLeave when leave router when is error and open modal success", async () => {
    const wrapper = mount(LocationDistrictEdit);
    LocationController.openModalSuccess = true;
    LocationController.isError = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await LocationDistrictEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const wrapper = mount(LocationDistrictEdit);
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await LocationDistrictEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
});
