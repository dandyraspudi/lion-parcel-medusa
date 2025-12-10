import { mount } from "@vue/test-utils";
import ClientRegistration from "@/app/ui/views/sales/clients/client-registration/index.vue";

import {
  initClient,
  fetchClientList,
  searchAction,
  clear,
  selectTypeAction,
  selectStatusAction
} from "../../../../mocks/controllers/client-registration-controller";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";

const mockRouter = {
  push: jest.fn()
};

describe("test client registration", () => {
  const factory = () =>
    mount(ClientRegistration, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted list client registration", () => {
    const wrapper = factory();
    expect(initClient).toBeCalled();
    expect(wrapper.vm.client).toBeDefined();
    expect(wrapper.vm.getCurrentRoute).toBeDefined();
    expect(wrapper.vm.panelVisible).toBeDefined();
    expect(wrapper.vm.togglePanel).toBeDefined();
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(fetchClientList).toBeCalled();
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
      id: 1,
      name: "test"
    });
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/client/client-registration/1"
    );
  });

  test("should click add then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.goAdd("add-client-parent");
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/client/client-registration/add-client-parent"
    );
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

  test("should filter by client status", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(true);
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(selectStatusAction).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(false);
  });

  it("should show loading", () => {
    ClientRegistrationController.isLoading = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should show is error console list", () => {
    ClientRegistrationController.isError = true;
    const wrapper = factory();

    expect(wrapper.vm.isError).toBe(true);
  });

  it("should show error cause", () => {
    ClientRegistrationController.isErrorCause = "error";
    const wrapper = factory();

    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should show first request", () => {
    ClientRegistrationController.firstRequest = true;
    const wrapper = factory();

    expect(wrapper.vm.firstRequest).toBe(true);
  });

  it("should show search value", () => {
    ClientRegistrationController.search = "mock";
    const wrapper = factory();

    expect(wrapper.vm.searchValue).toBe("mock");
  });

  it("should show data table", () => {
    const data = [
      {
        id: 14163,
        clientName: " surya",
        clientCode: "CL14163",
        clientStartDate: "2022-12-24T00:00:00+07:00",
        clientEndDate: "2022-12-25T00:00:00+07:00",
        clientStatus: "rejected",
        clientType: "Client Induk"
      }
    ];
    ClientRegistrationController.clientRegistrationData.data = data;
    const wrapper = factory();

    expect(wrapper.vm.client).toEqual(data);
  });
});
