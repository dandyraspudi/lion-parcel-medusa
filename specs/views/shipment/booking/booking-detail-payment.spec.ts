/* eslint-disable @typescript-eslint/camelcase */
import { shallowMount } from "@vue/test-utils";
import DetailPaymentSection from "@/app/ui/views/shipment/booking/detail-booking/detail-payment-section.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";

describe("Hide/show tariff based on prefix SHIPMENT ID", () => {
  const wrapper = shallowMount(DetailPaymentSection, {
    propsData: {
      detailData: new ShipmentBookingDetail({
        sttShipmentId: "AGXXX"
      })
    }
  });
  test("it mounted", () => {
    expect(wrapper.vm.onOpenTooltipPromo).toBeDefined()
  })
  test("should hidden price when shipment by type pos",  () => {
    AccountController.accountData.account_type = "partner";
    wrapper.vm.estimationBound("GAXXX", 0, true)
    expect(wrapper.vm.estimationBound("GAXXX", 0, true)).toBe(false);
  });

  test("should hidden price when shipment by type internal",  () => {
    AccountController.accountData.account_type = "internal";
    wrapper.vm.estimationBound("GAXXX", 0, true)
    expect(wrapper.vm.estimationBound("GAXXX", 0, true)).toBe(false);
  });

  test("should show price when manual by type pos",  () => {
    AccountController.accountData.account_type = "partner";
    wrapper.vm.estimationBound("", 0, true)
    expect(wrapper.vm.estimationBound("", 0, true)).toBe(false);
  });

  test("should hidden price when manual by type client",  () => {
    AccountController.accountData.account_type = "client";
    wrapper.vm.estimationBound("", 0, true)
    expect(wrapper.vm.estimationBound("", 0, true)).toBe(false);
  });

  test("should hidden price when client by type pos",  () => {
    AccountController.accountData.account_type = "partner";
    wrapper.vm.estimationBound("", 10, true)
    expect(wrapper.vm.estimationBound("", 10, true)).toBe(false);
  });

  test("should hidden price when client by type pos",  () => {
    AccountController.accountData.account_type = "internal";
    wrapper.vm.estimationBound("", 10, true)
    expect(wrapper.vm.estimationBound("", 10, true)).toBe(false);
  });

  test("should hidden price when client type by client",  () => {
    AccountController.accountData.account_type = "client";
    wrapper.vm.estimationBound("", 10, true)
    expect(wrapper.vm.estimationBound("", 10, true)).toBe(false);
  });

  test("should show shipment id non reverse journey", async () => {
    wrapper.vm.shipmentId
    expect(wrapper.vm.shipmentId).toBe("AGXXX");
  });

  test("should show is price of cod non reverse journey", async () => {
    wrapper.vm.isPriceOfCOD
    expect(wrapper.vm.isPriceOfCOD).toBe(false);
  });

  test("should show shipment id reverse journey", async () => {
    wrapper.vm.detailData.isReverseJourney = true
    wrapper.vm.detailData.sttReverseJourneyShipmentId = "C1XXX"
    wrapper.vm.shipmentId
    expect(wrapper.vm.shipmentId).toBe("C1XXX");
  });

  test("should show is price of cod reverse journey", async () => {
    wrapper.vm.detailData.isReverseJourney = true
    wrapper.vm.detailData.sttReverseJourneyCodHandling = true
    wrapper.vm.isPriceOfCOD
    expect(wrapper.vm.isPriceOfCOD).toBe(true);
  });

  it("should return date formated", () => {
    const result = formatDateWithoutTime(String(new Date()))
    wrapper.vm.formatDateWithoutTime(String(new Date()));
    expect(wrapper.vm.formatDateWithoutTime(String(new Date()))).toBe(result);
  });

  it("should return capital", () => {
    wrapper.vm.startCase("tactical");
    expect(wrapper.vm.startCase("tactical")).toBe("Tactical");
  });
  
});
