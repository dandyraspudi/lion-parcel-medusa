import { mount } from "@vue/test-utils";
import SubConsolidator from "@/app/ui/views/sales/partner-management/sub-consolidator/index.vue";
import { PartnerSubconsoleController } from "@/app/ui/controllers/PartnerSubconsoleController";

import {
  initDataTable,
  fetchPartnerSubconsoleList,
  setAdvancedFilter,
  searchAction
} from "../../../mocks/controllers/sub-consolidator-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test partner mgt - sub-consolidator", () => {
  const factory = () =>
    mount(SubConsolidator, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted list sub-consolidator", () => {
    factory();
    expect(initDataTable).toBeCalled();
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.fetchPartnerSubconsoleList();
    expect(fetchPartnerSubconsoleList).toBeCalled();
  });

  test("should update advance filter", () => {
    const wrapper = factory();
    wrapper.vm.onUpdateAdvancedFilter({
      statusContract: "",
      statusPartner: "",
      originCity: {
        name: "",
        code: ""
      }
    });
    expect(setAdvancedFilter).toBeCalled();
  });

  test("should search type", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("test");
    expect(searchAction).toBeCalled();
  });

  test("should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(searchAction).toBeCalled();
  });

  test("should click row then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow({
      partnerSubconsoleId: 1,
      partnerSubconsoleName: "test"
    });
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/partner/sub-consolidator/detail/1?params=test"
    );
  });

  test("should click add then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/partner/sub-consolidator/add"
    );
  });

  it("should show loading", () => {
    PartnerSubconsoleController.isLoading = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should show error cause", () => {
    PartnerSubconsoleController.errorCause = "error";
    const wrapper = factory();

    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should show first request", () => {
    PartnerSubconsoleController.isFirstRequest = true;
    const wrapper = factory();

    expect(wrapper.vm.isFirstRequest).toBe(true);
  });

  it("should show search value", () => {
    PartnerSubconsoleController.filter.search = "mock";
    const wrapper = factory();

    expect(wrapper.vm.searchValue).toBe("mock");
  });
});
