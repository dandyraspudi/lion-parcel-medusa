import { mount } from "@vue/test-utils";
import ClientBookingTemplate from "@/app/ui/views/shipment/bulk-booking/client-booking-tab/index.vue";

import { fetchClientBookingList } from "../../../../mocks/controllers/client-booking-controller";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

const mockRouter = {
  push: jest.fn()
};

describe("test client booking template", () => {
  const factory = () =>
    mount(ClientBookingTemplate, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted list client booking template", () => {
    const wrapper = factory();
    expect(fetchClientBookingList).toBeCalled();
    wrapper.vm.onRequestFetchClientBookingList();
    wrapper.vm.onRequest();
    expect(wrapper.vm.dataTable).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.isFirstRequest).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
  });

  test("should search type", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("test");
    expect(wrapper.vm.searchValue).toBe("test");
  });

  test("should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(wrapper.vm.searchValue).toBe("");
  });

  test("should click row then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.goToDetail({
      id: 1
    });
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/shipment/bulks/klien-book/1"
    );
  });

  test("should click button create then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.create();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/shipment/bulks/klien-book/create-klien-booking"
    );
    expect(GTMCommonEvent("client_template_upload_clicked")).toBe(true)
  });
  it("should show data table", () => {
    const data = [
      {
        id: 48,
        accountName: "ClientAutoInduk1666690423c",
        accountId: 0,
        createdBy: "admin",
        createdAt: new Date(),
        updatedBy: "admin",
        updatedAt: new Date()
      }
    ];
    BulkBookingController.clientBookingList.data = data;
    const wrapper = factory();

    expect(wrapper.vm.dataTable).toEqual(data);
  });
});
