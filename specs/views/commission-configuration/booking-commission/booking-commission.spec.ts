/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ListBookingCommission from "@/app/ui/views/commission-configuration/booking-commission/index.vue";
import BookingCommissionDetail from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/index.vue";
import BookingCommissionDetailCriteriaBooking from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-criteria-booking.vue";
import BookingCommissionDetailCommissionRules from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-commission-rules.vue";
import BookingCommissionDetailTierCalculation from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-tier-calculation.vue";

import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import {
  fetchBookingCommissionDetail,
  getBookingCommissionList,
  initBookingCommissionList
} from "../../../mocks/controllers/booking-commission-controller";

describe("Test booking commission list page", () => {
  test("If mounted / created then call fetch list", () => {
    mount(ListBookingCommission);
    expect(initBookingCommissionList).toBeCalled();
    expect(getBookingCommissionList).toBeCalled();
  });
  test("Display Empty State Wording if data is empty during first fetch", () => {
    const wrapper = mount(ListBookingCommission);
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });
  test("Display Data Not Found Wording if data is empty during filter", () => {
    BookingCommissionController.advanceFilterData.commodity = "MOCK";
    const wrapper = mount(ListBookingCommission);
    expect(wrapper.vm.isAdvancedFilterData).toBe(true);
  });
  test("Display Data if data is not empty", () => {
    BookingCommissionController.advanceFilterData = {
      bookingSource: { name: "pos", value: "pos" },
      appliedTo: { name: "booking client", value: "for_client_manual" },
      shipmentPrefix: "",
      cityOriginCode: "",
      cityDestinationCode: "",
      shipmentProduct: "",
      commodity: ""
    };
    BookingCommissionController.bookingCommissionList.data = [
      {
        bcId: 553,
        bcCode: "BC553",
        bcBulkId: 3330,
        bcTierBase: "chargeable_weight",
        bcTierPriceReference: 0,
        bcCommissionReference: 0,
        bcCommissionType: "flat",
        bcCommissionQuantifier: "",
        bcBookingSource: "pos",
        bcAppliedTo: "shipment",
        bcShipmentPrefix: "ALL",
        bcDetailStatus: "active",
        bcCreatedBy: 1,
        bcCreatedName: "admin",
        bcCreatedAt: "2022-01-06T08:54:18+07:00",
        bcUpdatedBy: "admin",
        bcUpdatedName: "admin",
        bcUpdatedAt: "2022-01-06T08:54:18+07:00",
        bcDetailId: 1923,
        bcDetailBcId: 553,
        bcDetailOriginCityId: "AUH",
        bcDetailOriginCityName: "AUH - UNI EMIRAT ARAB",
        bcDetailDestinationCityId: "DOB",
        bcDetailDestinationCityName: "DOB - DOBO",
        bcDetailProductName: "JAGOPACK",
        bcDetailCommodityCode: "CAKE",
        bcDetailCommodityName: "KUE /CAKE"
      }
    ];
    const wrapper = mount(ListBookingCommission);
    expect(wrapper.text()).toContain("ID Config.");
    expect(wrapper.text()).toContain("Kode");
    expect(wrapper.text()).toContain("Sumber Booking");

    wrapper.vm.onRequest();
    expect(getBookingCommissionList).toBeCalled();
  });
  test("filter booking commission", () => {
    BookingCommissionController.advanceFilterData = {
      bookingSource: { name: "client", value: "client" },
      appliedTo: { name: "booking client", value: "for_client_manual" },
      shipmentPrefix: "",
      cityOriginCode: "",
      cityDestinationCode: "",
      shipmentProduct: "",
      commodity: ""
    };
    const wrapper = mount(ListBookingCommission);
    wrapper.vm.onOpenedAdvancedFilter(true);
    wrapper.vm.onChangeAdvancedFilter({
      bookingSource: { name: "client", value: "client" },
      appliedTo: { name: "booking client", value: "for_client_manual" },
      shipmentPrefix: "",
      cityOriginCode: "",
      cityDestinationCode: "",
      shipmentProduct: "",
      commodity: "test"
    });
    expect(getBookingCommissionList).toBeCalled();

    wrapper.vm.onChangeAdvancedFilter({
      bookingSource: { name: "pos", value: "pos" },
      appliedTo: { name: "booking shipment", value: "shipment" },
      shipmentPrefix: "",
      cityOriginCode: "",
      cityDestinationCode: "",
      shipmentProduct: "",
      commodity: "test"
    });
    expect(getBookingCommissionList).toBeCalled();

    wrapper.vm.onResetAdvancedFilter();
    expect(getBookingCommissionList).toBeCalled();
  });
});

describe("Test booking commission detail", () => {
  test("call fetch detail", () => {
    mount(BookingCommissionDetail);
    expect(fetchBookingCommissionDetail).toBeCalled();
  });
  test("Successfully rendered booking criteria section", () => {
    const wrapper = mount(BookingCommissionDetailCriteriaBooking);
    expect(wrapper.text()).toContain("Kriteria Booking");
    expect(wrapper.text()).toContain("ID Config.");
    expect(wrapper.text()).toContain("Sumber Booking");
  });
  test("Successfully rendered commossion rules section", () => {
    const wrapper = mount(BookingCommissionDetailCommissionRules);
    expect(wrapper.text()).toContain("Aturan Komisi");
    expect(wrapper.text()).toContain("Harga Acuan Tier");
    expect(wrapper.text()).toContain("Tipe Komisi");
  });
  test("Successfully rendered tier calculation section", () => {
    const wrapper = mount(BookingCommissionDetailTierCalculation);
    expect(wrapper.text()).toContain("Perhitungan Tier");
  });
});
