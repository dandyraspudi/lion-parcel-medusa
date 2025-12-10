import { mount } from "@vue/test-utils";
import ClientManagement from "@/app/ui/views/sales/clients/client-management/index.vue";

import {
  initClientManagement,
  searchAction,
  clear,
  fetchClientManagementList,
  selectTypeAction,
  selectStatusRenewalAction,
  selectStatusRatesAction
} from "../../../../mocks/controllers/client-management-controller";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

const mockRouter = {
  push: jest.fn()
};

describe("test client management", () => {
  const factory = () =>
    mount(ClientManagement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted list client management", () => {
    const wrapper = factory();
    expect(initClientManagement).toBeCalled();
    expect(wrapper.vm.clientManagement).toBeDefined();
    expect(wrapper.vm.searchValue).toBeDefined();
    expect(wrapper.vm.countFilter).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(fetchClientManagementList).toBeCalled();
  });

  test("should search type", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("test");
    expect(searchAction).toBeCalled();
  });

  test("should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(clear).toBeCalled();
  });

  test("should click row then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow({
      clientId: 1,
      clientCode: "test"
    });
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/client/client-management/1?params=test"
    );
  });

  test("should open advance filter", () => {
    const wrapper = factory();
    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBe(true);
    wrapper.vm.onResetAdvancedFilter();
  });

  test("should filter by client type", () => {
    const wrapper = factory();
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBe(true);
    wrapper.vm.onSelectType("mock", "mock");
    expect(selectTypeAction).toBeCalled();
    wrapper.vm.onCloseTypeSelect();
    expect(wrapper.vm.typeSelect).toBe(false);
  });

  test("should filter by client renewal", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelectRenewal();
    expect(wrapper.vm.statusSelectRenewal).toBe(true);
    wrapper.vm.onSelectStatusRenewal("mock", "mock");
    expect(selectStatusRenewalAction).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelectRenewal).toBe(false);
  });

  test("should filter by client rates", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(true);
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(selectStatusRatesAction).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(false);
  });

  test("should handle status renewal chips", () => {
    const wrapper = factory();
    wrapper.vm.statusRenewalChips("approved");
    wrapper.vm.statusRenewalChips("requested");
    wrapper.vm.statusRenewalChips("rejected");
    wrapper.vm.statusRenewalChips("test");
  });

  test("should handle icon status renewal chips", () => {
    const wrapper = factory();
    wrapper.vm.iconRenewalChip("approved");
  });

  it("should show data table", () => {
    const data = [
      {
        clientId: 13334,
        clientCompanyName: "BRANCH AHMADA COD",
        clientCode: "CL13334",
        rateVersionStartDate: "2021-08-28T00:00:00+07:00",
        rateVersionEndDate: "2023-09-09T00:00:00+07:00",
        rateVersionStatus: "active",
        rateVersionStatusRenewal: "",
        clientType: "Client Cabang",
        clientStatus: "active"
      }
    ];
    ClientManagementController.clientManagementData.data = data;
    const wrapper = factory();

    expect(wrapper.vm.clientManagement).toEqual(data);
  });
});
