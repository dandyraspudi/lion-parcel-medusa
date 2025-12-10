import { mount } from "@vue/test-utils";
import Pos from "@/app/ui/views/sales/partner-management/pos/index.vue";
import { PosController } from "@/app/ui/controllers/PosController";

import {
  initPosList,
  setSearch,
  fetchPostList,
  setAdvancedFilter
} from "../../../mocks/controllers/pos-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test partner mgt - pos", () => {
  const factory = () =>
    mount(Pos, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted list pos", () => {
    factory();
    expect(initPosList).toBeCalled();
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    expect(setSearch).toBeCalled();
    expect(fetchPostList).toBeCalled();
  });

  test("should call request clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchPostList).toBeCalled();
  });

  test("should set advance filter", () => {
    const wrapper = factory();
    wrapper.vm.onUpdateAdvancedFilter("");
    expect(setAdvancedFilter).toBeCalled();
  });

  it("should show search value", () => {
    PosController.search = "value";
    const wrapper = factory();

    expect(wrapper.vm.searchValue).toBe("value");
  });

  it("should redirect create button", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();
    expect(mockRouter.push).toHaveBeenCalledWith("/partner/pos/add");
  });

  it("should show pagination", () => {
    PosController.pagination = {
      page: 1,
      limit: 10
    };
    const wrapper = factory();

    expect(wrapper.vm.pagination).toEqual({
      page: 1,
      limit: 10
    });
  });

  it("should show loading", () => {
    PosController.isLoading = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should show error", () => {
    PosController.isError = true;
    const wrapper = factory();

    expect(wrapper.vm.isError).toBe(true);
  });

  it("should show error cause", () => {
    PosController.errorCause = "error";
    const wrapper = factory();

    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should show first request", () => {
    PosController.firstRequest = true;
    const wrapper = factory();

    expect(wrapper.vm.firstRequest).toBe(true);
  });

  it("should show data table", () => {
    const data = [
      {
        id: 10078,
        name: "POSFAKH",
        address: "AlamatPos",
        balance: 0,
        code: "POS10078",
        lat: 21321,
        long: 321321,
        type: "pos",
        posType: "parent",
        createdAt: "2021-09-02T10:42:27+07:00",
        updatedAt: "2022-05-31T15:54:58+07:00",
        parentId: 10057,
        parentName: "SUBCONSFAKH",
        parentType: "sub-console",
        contractEnd: "2022-12-31T00:00:00+07:00",
        contractStatus: "active",
        isBanned: false,
        isRegistry: false,
        partnerLocation: {
          id: 10062,
          partnerId: 10078,
          districtCode: "DIY28",
          cityCode: "JOG",
          createdAt: "2021-09-02T10:42:30+07:00",
          updatedAt: "2022-05-31T15:54:58+07:00",
          city: {
            id: 282,
            name: "JOGJAKARTA",
            isActive: "ACTIVE",
            code: "JOG",
            timezone: "GMT+7:00",
            freeTradeZone: "no",
            countryId: 15,
            originCodeTransit: "CGK",
            originTransit: "",
            destinationCodeTransit: "CGK",
            destinationTransit: "",
            createdBy: "0",
            updatedBy: "1",
            createdAt: "2021-08-13T04:16:18+07:00",
            updateAt: "2022-02-11T17:33:34+07:00",
            codeNameCity: ""
          },
          district: {
            id: 87172,
            code: "DIY28",
            name: "KRETEK, BANTUL",
            type: "forward-area",
            cityCode: "",
            cityId: 282,
            cityName: "",
            ursaCode: "KTK",
            originZipCode: "55772",
            destinationZipCode: "",
            vendorCode: "",
            status: "ACTIVE",
            isCod: "yes",
            isPtPos: "no",
            createdAt: "2021-08-23T09:31:00+07:00",
            updateAt: "2022-05-30T14:00:19+07:00",
            createdBy: "0",
            updatedBy: "1",
            isFtz: "",
            slaOrigin: 0,
            slaDestination: 1,
            minSlaOrigin: 1,
            maxSlaOrigin: 2,
            minSlaDestination: 1,
            maxSlaDestination: 2,
            originListZipCode: ["test"],
            districtNameCityName: ""
          }
        }
      }
    ];
    PosController.posList.data = data;
    const wrapper = factory();

    expect(wrapper.vm.dataTable).toEqual(data);
  });

  test("should call on request", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(fetchPostList).toBeCalled();
  });

  it("should redirect detail list", () => {
    const params = {
      id: 1,
      name: "name"
    };
    const wrapper = factory();

    wrapper.vm.goToDetail(params);
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/partner/pos/detail/${params.id}?params=${params.name}`
    );
  });
});
