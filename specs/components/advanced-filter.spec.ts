import { shallowMount, VueWrapper } from "@vue/test-utils";
import AdvanceFilter from "@/app/ui/components/advanced-filter/index.vue";
import { getLocationSearchList } from "../mocks/controllers/route-management-controller";
import { _onGetListPartner } from "../mocks/controllers/client-controller";
import { getCityList } from "../mocks/controllers/location-controller";
import { setLoadingConsolidatorsByCity } from "../mocks/controllers/partner-controller";
import { getAirportListDestination } from "../mocks/controllers/cargo-controller";
import { fetchListShipmentPrefix } from "../mocks/controllers/booking-commission-controller";
import { getCommodityList } from "../mocks/controllers/commodity-controller";
import { getProductsDelivery } from "../mocks/controllers/booking-controllers";
import { ClientController } from "@/app/ui/controllers/ClientController";

const mockRouter = {
  push: jest.fn()
};

describe("Test Component Advance Filter", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(AdvanceFilter, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      props: {
        isOriginDestination: true,
        isClientPartner: true,
        isChooseTypeAccount: false,
        isCityOrigin: true,
        isFetchConsolidator: true,
        isCityDestination: true,
        isPhoneNumber: true
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render component edit cargo successfully", async () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct getter value", () => {
    const statusOptions = [
      { name: "BKD", value: "bkd" },
      { name: "PUP", value: "pup" },
      { name: "STI-SC", value: "sti-sc" },
      { name: "STO-SC", value: "sto-sc" },
      { name: "STI", value: "sti" },
      { name: "BAGGING", value: "bagging" },
      { name: "ECARGO", value: "ecargo" },
      { name: "TRUCK", value: "truck" },
      { name: "TRANSIT", value: "transit" },
      { name: "STI-DEST", value: "sti-dest" },
      { name: "STO-DEST", value: "sto-dest" },
      { name: "STI DEST-SC", value: "sti dest-sc" },
      { name: "STO DEST-SC", value: "sto dest-sc" },
      { name: "DEL", value: "del" },
      { name: "POD", value: "pod" },
      { name: "STT ADJUSTED POD", value: "STT ADJUSTED POD" },
      { name: "DEX", value: "dex" },
      { name: "CNX", value: "cnx" },
      { name: "STT REMOVE", value: "stt remove" },
      { name: "SCRAP", value: "scrap" },
      { name: "SHORTLAND", value: "shortland" },
      { name: "MIS-ROUTE", value: "mis-route" },
      { name: "STT ADJUSTED", value: "stt adjusted" },
      { name: "HAL", value: "hal" },
      { name: "ODA", value: "oda" },
      { name: "CODREJ", value: "codrej" },
      { name: "SDEX", value: "sdex" },
      { name: "SPOD", value: "spod" },
      { name: "REJECTED", value: "rejected" },
      { name: "REROUTE", value: "reroute" },
      { name: "MISBOOKING", value: "misbooking" },
      { name: "RTS", value: "rts" },
      { name: "RTSHQ", value: "rtshq" },
      { name: "TFDREQ", value: "tfdreq" },
      { name: "DELTRF", value: "deltrf" },
      { name: "TFDCNC", value: "tfdcnc" },
      { name: "CNXCD", value: "cnxcd" },
      { name: "OCC-HAL", value: "occ-hal" },
      { name: "OCC-EXP", value: "occ-exp" },
      { name: "OCC-IMP", value: "occ-imp" },
      { name: "INTHND", value: "inthnd" },
      { name: "INT-STI", value: "int-sti" }
    ];
    const topupStatusOptions = [
      { name: "Pending", value: "pending" },
      { name: "Verified", value: "verified" },
      { name: "Approved", value: "approved" },
      { name: "Verification Rejected", value: "verification_rejected" },
      { name: "Rejected", value: "rejected" }
    ];

    expect(JSON.stringify(wrapper.vm.cityOriginData)).toBe(JSON.stringify([]));
    expect(JSON.stringify(wrapper.vm.cityDestinationData)).toBe(
      JSON.stringify([])
    );
    expect(JSON.stringify(wrapper.vm.statusOptions)).toBe(
      JSON.stringify(statusOptions)
    );
    expect(JSON.stringify(wrapper.vm.productOptions)).toBe(JSON.stringify([]));
    expect(JSON.stringify(wrapper.vm.customCheckboxOptions)).toBe(
      JSON.stringify([])
    );
    expect(wrapper.vm.formOrigin).toBe("");
    expect(wrapper.vm.formDestination).toBe("");
    expect(wrapper.vm.formClient).toBe("");
    expect(wrapper.vm.formCityDestination).toBe("");
    expect(wrapper.vm.formCityOrigin).toBe("");
    expect(JSON.stringify(wrapper.vm.customDropdownOptions)).toBe(
      JSON.stringify([])
    );
    expect(wrapper.vm.listActor).toBe(ClientController.actors);
    expect(wrapper.vm.isLoadingActors).toBe(ClientController.isLoadingActor);
    expect(JSON.stringify(wrapper.vm.partnerNameOptions)).toBe(
      JSON.stringify([])
    );
    expect(JSON.stringify(wrapper.vm.topupStatusOptions)).toBe(
      JSON.stringify(topupStatusOptions)
    );
  });

  test("should reset filterData when call resetfilter", () => {
    wrapper.vm.resetfilter();
    expect(JSON.stringify(wrapper.vm.filterData)).toBe(
      JSON.stringify({
        periodeStart: "",
        periodeEnd: "",
        originCode: "",
        destinationCode: "",
        clientPartnerId: "",
        clientPartner: "",
        clientPartnerName: "",
        status: "",
        product: [],
        COD: false,
        PAD: false,
        DFOD: false,
        asuransi: [],
        cityOriginCode: "",
        cityDestinationCode: "",
        type: { name: "", value: "" },
        createdById: "",
        createdBy: { name: "", value: "" },
        airport: "",
        bookingSource: { name: "", value: "" },
        appliedTo: { name: "", value: "" },
        shipmentPrefix: "",
        commodity: "",
        partnerName: { name: "", value: "" },
        topupStatus: { name: "", value: "" },
        paymentStatus: { name: "", value: "" },
        startDateRange: "",
        endDateRange: "",
        bankName: { name: "", value: "" },
        verificationTopupBy: { name: "", value: "" },
        shipmentProduct: "",
        messagingEventStatus: { name: "", value: "" },
        messagingMessageStatus: { name: "", value: "" },
        statusGoodTax: "",
        customDropdown: { name: "", value: "" },
        customCheckbox: [],
        console: "",
        phoneReceiver: "",
        phoneSender: ""
      })
    );
  });

  test("should call getLocationSearchList when call fetchOriginDestination", () => {
    wrapper.vm.fetchOriginDestination("mock", "mock");
    wrapper.vm.fetchOriginDestination("", "mock");
    expect(getLocationSearchList).toHaveBeenCalled();
  });

  test("should set filterData originCode when call onChangeOrigin", () => {
    wrapper.vm.onChangeOrigin();
    expect(wrapper.vm.filterData.originCode).toBe("");
  });

  test("should set filterData commodity when call onChangeCommodity", () => {
    wrapper.vm.onChangeCommodity();
    expect(wrapper.vm.filterData.commodity).toBe("");
  });

  test("should set filterData shipmentProduct when call onChangeProduct", () => {
    wrapper.vm.onChangeProduct();
    expect(wrapper.vm.filterData.shipmentProduct).toBe("");
  });

  test("should call _onGetListPartner when call fetchClientPartner", () => {
    wrapper.vm.fetchClientPartner("mock");
    wrapper.vm.fetchClientPartner("");
    expect(_onGetListPartner).toHaveBeenCalled();
  });

  test("should set filterData clientPartner when call onChangeClient", () => {
    wrapper.vm.onChangeClient();
    expect(wrapper.vm.filterData.clientPartner).toBeUndefined();
  });

  test("should call getCityList when call fetchCityOrigin", () => {
    wrapper.vm.fetchCityOrigin("mock");
    wrapper.vm.fetchCityOrigin("");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should call setLoadingConsolidatorsByCity when call onChangeCityOrigin", async () => {
    await wrapper.vm.onChangeCityOrigin();
    expect(setLoadingConsolidatorsByCity).toHaveBeenCalled();
  });

  test("should call getCityList when call fetchCityDestination", () => {
    wrapper.vm.fetchCityDestination("mock");
    wrapper.vm.fetchCityDestination("");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should set filterData cityDestinationCode when call onChangeCityDestination", () => {
    wrapper.vm.onChangeCityDestination();
    expect(wrapper.vm.filterData.cityDestinationCode).toBe("");
  });

  test("should set customDropdownOpened when call onSelectCustomDropdown", () => {
    wrapper.vm.onSelectCustomDropdown({ name: "mock", value: "mock" });
    expect(wrapper.vm.customDropdownOpened).toBeFalsy();
  });

  test("should set statusOpened when call onSelectStatus", () => {
    wrapper.vm.onSelectStatus({ name: "mock", value: "mock" });
    expect(wrapper.vm.statusOpened).toBeFalsy();
  });

  test("should set typeOpened when call onSelectType", () => {
    wrapper.vm.onSelectType({ name: "mock", value: "mock" });
    expect(wrapper.vm.typeOpened).toBeFalsy();
  });

  test("should set filterData createdById when call onSelectCreatedBy", () => {
    wrapper.vm.onSelectCreatedBy();
    expect(wrapper.vm.filterData.createdById).toBeUndefined();
  });

  test("should set createdBySelect when call onOpenCreatedBySelect", () => {
    wrapper.vm.onOpenCreatedBySelect();
    expect(wrapper.vm.createdBySelect).toBeTruthy();
    wrapper.vm.onCloseCreatedBySelect();
    expect(wrapper.vm.createdBySelect).toBeFalsy();
  });

  test("should call getAirportListDestination when call fetchAirport", () => {
    wrapper.vm.fetchAirport("mock");
    expect(getAirportListDestination).toHaveBeenCalled();
  });

  test("should set filterData airport when call onChangeAirport", () => {
    wrapper.vm.onChangeAirport();
    expect(wrapper.vm.filterData.airport).toBe("");
  });

  test("should set filterData statusGoodTax when call onChangeStatusGoodTaxValue", () => {
    wrapper.vm.onChangeStatusGoodTaxValue();
    expect(wrapper.vm.filterData.statusGoodTax).toBe("");
  });

  test("should set bookingSourceOpened when call onSelectBookingSource", () => {
    wrapper.vm.onSelectBookingSource({ name: "mock", value: "mock" });
    expect(wrapper.vm.bookingSourceOpened).toBeFalsy();
  });

  test("should set appliedToOpened when call onSelectAppliedTo", () => {
    wrapper.vm.onSelectAppliedTo({ name: "mock", value: "mock" });
    expect(wrapper.vm.appliedToOpened).toBeFalsy();
  });

  test("should call fetchListShipmentPrefix when call fetchShipmentId", async () => {
    await wrapper.vm.fetchShipmentId();
    expect(fetchListShipmentPrefix).toHaveBeenCalled();
  });

  test("should call getCommodityList when call fetchCommodity", () => {
    wrapper.vm.fetchCommodity("mock");
    wrapper.vm.filterCommodity("mock");
    expect(getCommodityList).toHaveBeenCalled();
  });

  test("should set filterData destinationCode when call onChangeDestination", () => {
    wrapper.vm.onChangeDestination();
    expect(wrapper.vm.filterData.destinationCode).toBe("");
  });

  test("should set filterData shipmentPrefix when call onChangeShipmentPrefix", () => {
    wrapper.vm.onChangeShipmentPrefix();
    expect(wrapper.vm.filterData.shipmentPrefix).toBe("");
  });

  test("should set partnerNameOpened when call onSelectPartnerName", () => {
    wrapper.vm.onSelectPartnerName({ name: "mock", value: "mock" });
    expect(wrapper.vm.partnerNameOpened).toBeFalsy();
  });

  test("should set topupStatusOpened when call onSelectTopupStatus", () => {
    wrapper.vm.onSelectTopupStatus({ name: "mock", value: "mock" });
    expect(wrapper.vm.topupStatusOpened).toBeFalsy();
  });

  test("should set bankNameOpened when call onSelectBankName", () => {
    wrapper.vm.onSelectBankName({ name: "mock", value: "mock" });
    expect(wrapper.vm.bankNameOpened).toBeFalsy();
  });

  test("should set verificationTopupByOpened when call onSelectVerificationTopupBy", () => {
    wrapper.vm.onSelectVerificationTopupBy({ name: "mock", value: "mock" });
    expect(wrapper.vm.verificationTopupByOpened).toBeFalsy();
  });

  test("should call getProductsDelivery when call fetchProduct", () => {
    wrapper.vm.fetchProduct("mock");
    expect(getProductsDelivery).toHaveBeenCalled();
  });

  test("should set filterData messagingEventStatus when call onSelectMessagingEventStatus", () => {
    const items = { name: "mock", value: "mock" };
    wrapper.vm.onSelectMessagingEventStatus(items);
    expect(JSON.stringify(wrapper.vm.filterData.messagingEventStatus)).toBe(
      JSON.stringify(items)
    );
  });

  test("should set filterData messagingMessageStatus when call onSelectMessagingMessageStatus", () => {
    const items = { name: "mock", value: "mock" };
    wrapper.vm.onSelectMessagingMessageStatus(items);
    expect(JSON.stringify(wrapper.vm.filterData.messagingMessageStatus)).toBe(
      JSON.stringify(items)
    );
  });

  test("should set radioValue when call onChangeRadioValue", () => {
    wrapper.vm.onChangeRadioValue();
    expect(wrapper.vm.radioValue).toBe("");
  });

  test("should set filterData console when call onChangeConsole", () => {
    wrapper.vm.onChangeConsole("mock");
    expect(wrapper.vm.filterData.console).toBe("mock");
  });

  test("should filter receiver phone", () => {
    wrapper.vm.setPhoneFlagReceiver("jepang");
    expect(wrapper.vm.phoneFlagReceiver).toBe("jepang");

    wrapper.vm.setPhoneCodeReceiver("+81");
    expect(wrapper.vm.phoneCodeReceiver).toBe("+81");

    wrapper.vm.setPhoneReceiver("8921833930");
    expect(wrapper.vm.phoneReceiver).toBe("8921833930");

    wrapper.vm.onSearchPhoneReceiver();
    expect(wrapper.vm.filterData.phoneReceiver).toBe("818921833930");

    wrapper.vm.setPhoneReceiver("");
    expect(wrapper.emitted().change).toBeDefined();
    expect(wrapper.vm.filterData.phoneReceiver).toBe("");
  });

  test("should filter sender phone", () => {
    wrapper.vm.setPhoneFlagSender("jepang");
    expect(wrapper.vm.phoneFlagSender).toBe("jepang");

    wrapper.vm.setPhoneCodeSender("+81");
    expect(wrapper.vm.phoneCodeSender).toBe("+81");

    wrapper.vm.setPhoneSender("8921833930");
    expect(wrapper.vm.phoneSender).toBe("8921833930");

    wrapper.vm.onSearchPhoneSender();
    expect(wrapper.vm.filterData.phoneSender).toBe("818921833930");

    wrapper.vm.setPhoneSender("");
    expect(wrapper.emitted().change).toBeDefined();
    expect(wrapper.vm.filterData.phoneSender).toBe("");
  });

  test("should sum filter phone", async () => {
    wrapper.vm.openFilter = true;
    await wrapper.vm.$nextTick();
    wrapper.vm.setPhoneReceiver("8921833930");
    wrapper.vm.setPhoneSender("8921833930");
    wrapper.vm.onSearchPhoneReceiver();
    wrapper.vm.onSearchPhoneSender();
    wrapper.vm.openFilter = false;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.sumFilter).toEqual(2);
  });
});
