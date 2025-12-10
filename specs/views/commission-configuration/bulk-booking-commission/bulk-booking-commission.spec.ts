/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ListBulkBookingCommission from "@/app/ui/views/commission-configuration/bulk-booking-commission/index.vue";
import DetailBulkBookingCommission from "@/app/ui/views/commission-configuration/bulk-booking-commission/detail/index.vue";
import {
  fetchBulkBookingCommissionDetail,
  getBulkBookingCommissionList,
  initBulkBookingCommissionList,
  resetForm,
  setStatus
} from "../../../mocks/controllers/bulk-booking-commission-controller";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import {
  BulkBookingCommissionData,
  BulkBookingCommissionDetail
} from "@/domain/entities/BulkBookingCommission";

describe("Test bulk booking commission list page", () => {
  test("If mounted / created then call fetch list", () => {
    mount(ListBulkBookingCommission);
    expect(initBulkBookingCommissionList).toBeCalled();
    expect(getBulkBookingCommissionList).toBeCalled();
  });
  test("Display Empty State Wording if data is empty during first fetch", () => {
    const wrapper = mount(ListBulkBookingCommission);
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });
  test("Display Data if data is not empty", () => {
    BulkBookingCommissionController.bulkBookingCommissionList.data = [
      new BulkBookingCommissionData(
        0,
        "mock",
        "mock",
        "mock",
        new Date(),
        "mock",
        "success",
        "mock",
        "mock",
        "",
        ""
      ),
      new BulkBookingCommissionData(
        0,
        "mock",
        "mock",
        "mock",
        new Date(),
        "mock",
        "failed",
        "mock",
        "mock",
        "",
        ""
      )
    ];
    const wrapper = mount(ListBulkBookingCommission);
    expect(wrapper.text()).toContain("ID");
    expect(wrapper.text()).toContain("Nama Aktivitas");
    expect(wrapper.text()).toContain("Tipe Berkas");
  });
  test("Display filter select status", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.onOpenStatusSelect();
    wrapper.vm.onSelectStatus("Failed", "failed");
    expect(setStatus).toBeCalled();
    expect(getBulkBookingCommissionList).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
  });
  test("Download Template Function", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.download = jest.fn();
    wrapper.vm.downloadTemplate();
    wrapper.vm.download("", "");
    expect(wrapper).toBeTruthy();
  });

  test("should convert label status success", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.convertLabelStatus("success");
    expect(wrapper.vm.convertLabelStatus("success")).toBe("text-green-lp-100")
  })

  test("should convert label status failed", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.convertLabelStatus("failed");
    expect(wrapper.vm.convertLabelStatus("failed")).toBe("text-red-lp-750")
  })

  test("should convert label status partially", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.convertLabelStatus("partially");
    expect(wrapper.vm.convertLabelStatus("partially")).toBe("text-yellow-lp-100")
  })

  test("should convert icons", () => {
    const wrapper = mount(ListBulkBookingCommission);
    wrapper.vm.convertIcons("success");
    expect(wrapper.vm.convertIcons("success")).toBeTruthy();
  })
});
describe("Test bulk booking commission detail page", () => {
  test("able to mount/created successfully", () => {
    BulkBookingCommissionController.bulkBookingCommissionDetail = new BulkBookingCommissionDetail(
      {
        commissionTierBase: "total_base_rate",
        commissionPriceTierReference: "retail",
        commissionPriceReference: "retail",
        commissionType: "percentage",
        commissionQuantifier: "publish_rate",
        commissionFor: "for_client",
        commissionBookingSource: "pos",
        commissionShipmentId: []
      }
    );
    mount(DetailBulkBookingCommission);
    expect(fetchBulkBookingCommissionDetail).toBeCalled();
  });
});
