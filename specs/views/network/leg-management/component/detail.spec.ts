/* eslint-disable @typescript-eslint/camelcase */
import { LegController } from "@/app/ui/controllers/LegController";
import DetailLegManagement from "@/app/ui/views/route/leg-management/component/detail-leg.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { getLegDetail } from "../../../../mocks/controllers/leg-controller";

const mockRouter = {
  push: jest.fn()
};
describe("Test Detail Leg Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(DetailLegManagement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LegController.legDetail = {
      id: 1,
      legName: "MOCK - MOCK",
      legCode: "MOCK",
      legOrigin: "MOCK",
      legDestination: "MOCK",
      legType: "MOCK",
      status: "MOCK",
      minSla: "MOCK",
      maxSla: "MOCK",
      createdAt: "MOCK",
      updatedAt: "0001-01-01T00:00:00Z",
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdName: "MOCK",
      updatedName: "MOCK",
      vendorName: "MOCK",
      transport: "MOCK",
      transportId: 0,
    }
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render get detail", async () => {
    LegController.isError = false;
    expect(getLegDetail).toBeCalled();
    expect(wrapper.text()).toContain("ID Leg");
    expect(wrapper.text()).toContain("Nama Leg");
    expect(wrapper.text()).toContain("Leg Code");
    expect(wrapper.text()).toContain("Lokasi Awal");
    expect(wrapper.text()).toContain("Destinasi");
    expect(wrapper.text()).toContain("Tipe Leg");
    expect(wrapper.text()).toContain("Vendor");
    expect(wrapper.text()).toContain("Transport Moda");
    expect(wrapper.text()).toContain("Estimasi SLA Min.");
    expect(wrapper.text()).toContain("Estimasi SLA Max.");
    expect(wrapper.text()).toContain("Status Leg");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.isEditAble).toBeDefined();
  });
  it("should render get detail", async () => {
    expect(getLegDetail).toBeCalled();
    expect(wrapper.vm.errorCause).toBe("");
  });
  test("on click to list route management", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/leg-management");
  });
  test("on click to edit notification", () => {
    wrapper.vm.goEdit(2);
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/network/leg-management/2/edit"
    );
  });
});