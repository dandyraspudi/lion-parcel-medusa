import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import CreateBulkBookingCommission from "@/app/ui/views/commission-configuration/bulk-booking-commission/component/add.vue";
import ShipmentIdSelect from "@/app/ui/views/commission-configuration/bulk-booking-commission/component/shipment-id-select.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { showMessageModal } from "../../../mocks/controllers/main-app-controller";
import {
  PRICE_TIER_REFERENCE_OPTIONS,
  PRICE_REFERENCE_OPTIONS
} from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";

describe("Test create bulk booking commission", () => {
  BulkBookingCommissionController.form = {
    ...BulkBookingCommissionController.form,
    activityName: "mock",
    bookingSource: {
      name: "POS",
      value: "",
    },
    tierBase: {
      name: "Total Base Rate",
      value: "total_base_rate",
    },
    shipmentId: [
      {
        name: "mock",
        value: "mock",
      },
    ],

    tierCalculation: [
      {
        from: "2",
        to: "3",
        commission: "10",
      },
      {
        from: "1",
        to: "2",
        commission: "10",
      },
    ],
  };
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CreateBulkBookingCommission);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render create bulk booking commission", () => {
    expect(wrapper).toBeTruthy();

    // set data for next tests
    wrapper.vm.isCommissionQuantifierAndPriceReferenceValid;
    BulkBookingCommissionController.form.bookingSource.value = "client";
    BulkBookingCommissionController.form.appliedTo.value = "manual";
  });

  it("should format decimal", () => {
    expect(wrapper.vm.formatDecimal("10000,5000")).toBe("10.000,5");

    // set data for next tests
    BulkBookingCommissionController.form.appliedTo.value = "shipment";
    BulkBookingCommissionController.form.bookingSource.value = "pos";
    BulkBookingCommissionController.form.tierBase.value = "chargeable_weight";
    BulkBookingCommissionController.form.commissionType = {
      name: "Flat",
      value: "flat",
    };
  });

  it("should select booking source", () => {
    wrapper.vm.selectBookingSource({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.bookingSource.name).toBe("mock");
    wrapper.vm.selectBookingSource({ name: "mock", value: "mock" });
  });

  it("should test optionTierReferencePrice", () => {
    BulkBookingCommissionController.form.bookingSource.value = "pos";
    BulkBookingCommissionController.form.appliedTo.value = "manual";
    expect(wrapper.vm.optionTierReferencePrice).toBeTruthy();
  });

  it("should select applied to", () => {
    wrapper.vm.selectAppliedTo({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.appliedTo.name).toBe("mock");
    wrapper.vm.selectAppliedTo({ name: "mock", value: "mock" });

    // set data for next tests
    BulkBookingCommissionController.form.commissionType = {
      name: "precentage",
      value: "precentage",
    };
  });

  it("should select tier base", () => {
    wrapper.vm.selectTierBase({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.tierBase.name).toBe("mock");
    wrapper.vm.selectTierBase({ name: "mock", value: "mock" });
  });

  it("should select reference price", () => {
    wrapper.vm.selectTierReferencePrice({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.tierReferencePrice.name).toBe("mock");
    wrapper.vm.selectTierReferencePrice({ name: "mock", value: "mock" });
  });

  it("should test optionCommissionReferencePrice", () => {
    expect(wrapper.vm.optionCommissionReferencePrice).toBeTruthy();
  });

  it("should select commission reference price", () => {
    wrapper.vm.selectCommissionReferencePrice({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.commissionReferencePrice.name).toBe("mock");
    wrapper.vm.selectCommissionReferencePrice({ name: "mock", value: "mock" });
  });

  it("should select commission type", () => {
    wrapper.vm.selectCommissionType({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.commissionType.name).toBe("mock");
    wrapper.vm.selectCommissionType({ name: "mock", value: "mock" });
  });

  it("should select quantifier", () => {
    wrapper.vm.selectQuantifier({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.quantifier.name).toBe("mock");
    wrapper.vm.selectQuantifier({ name: "mock", value: "mock" });
  });

  it("should set answerLeavingPage to true", () => {
    wrapper.vm.onSubmitSuccessModal();
    wrapper.vm.onSubmitLeavePage();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
  });

  it("should close leave page", () => {
    wrapper.vm.onCloseLeavePage();
    expect(wrapper.vm.answerLeavingPage).toBeFalsy();
  });

  it("should handle confirmation save", () => {
    wrapper.vm.handleConfirmationSave(false);
    wrapper.vm.downloadFailed();
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
  });

  it("should create bulk booking commission", async () => {
    BulkBookingCommissionController.createBulkBookingCommission = jest
      .fn()
      .mockResolvedValue({ data: "mock" });
    await wrapper.vm.onSave();
    expect(showMessageModal).toHaveBeenCalled();
  });

  it("should return commission source retail", () => {
    wrapper.vm.form.bookingSource.value = "client"
    wrapper.vm.form.appliedTo.value = "manual"

    wrapper.vm.commissionSourceFor({
      value: "retail"
    });

    expect(wrapper.vm.commissionSourceFor({
      value: "retail"
    })).toBe(false)
  })

  it("should return commission source client", () => {
    wrapper.vm.form.bookingSource.value = "client"
    wrapper.vm.form.appliedTo.value = "manual"

    wrapper.vm.commissionSourceFor({
      value: "client"
    });

    expect(wrapper.vm.commissionSourceFor({
      value: "retail"
    })).toBe(false)
  })

  it("should get Option Tier Reference Price", () => {
    wrapper.vm.form.bookingSource.value = "client"
    wrapper.vm.form.appliedTo.value = "manual"
    wrapper.vm.optionTierReferencePrice
    const result = PRICE_TIER_REFERENCE_OPTIONS.filter((item: any) => item.value !== "retail");
    expect(wrapper.vm.optionTierReferencePrice).toEqual(result)
  })

  it("should get Option Commission Reference Price", () => {
    wrapper.vm.form.bookingSource.value = "client"
    wrapper.vm.form.appliedTo.value = "manual"
    wrapper.vm.optionCommissionReferencePrice
    const result = PRICE_REFERENCE_OPTIONS.filter((item: any) => item.value !== "retail");
    expect(wrapper.vm.optionCommissionReferencePrice).toEqual(result)
  })

  it("should show modal success", () => {
    wrapper.vm.modalSuccess({
      successRow: true,
      failedRow: false
    });

    expect(showMessageModal).toBeCalled()
  })

  it("should show message modal success is true and failed is true", () => {
    wrapper.vm.messageModal(true, true)
    expect(wrapper.vm.messageModal(true, true)).toBe("Beberapa perhitungan komisi pada berkas berhasil<br />diunggah dan dibuat, namun terdapat kegagalan<br />pada beberapa perhitungan. Silahkan download<br />untuk mengatahui kesalahan.")
  })

  it("should show message modal success is true and failed is false", () => {
    wrapper.vm.messageModal(true, false)
    expect(wrapper.vm.messageModal(true, false)).toBe("Berkas “Booking Commission” berhasil diunggah. Pembuatan konfigurasi komisi booking juga berhasil disimpan.")
  })

  it("should show message modal success is false and failed is false", () => {
    wrapper.vm.messageModal(false, false)
    expect(wrapper.vm.messageModal(false, false)).toBe("Perhitungan komisi pada berkas gagal diunggah dan dibuat. Silahkan download untuk mengatahui kesalahan.")
  })

  it("should show icon message modal success true, failed true", () => {
    wrapper.vm.iconMessageModal(true, true);

    expect(wrapper.vm.iconMessageModal(true, true)).toBe("image-modal-warning")
  })

  it("should show icon message modal success true, failed false", () => {
    wrapper.vm.iconMessageModal(true, false);

    expect(wrapper.vm.iconMessageModal(true, false)).toBe("image-modal-success")
  })

  it("should show icon message modal success false, failed false", () => {
    wrapper.vm.iconMessageModal(false, false);

    expect(wrapper.vm.iconMessageModal(false, false)).toBe("image-modal-failed")
  })
});

describe("Test create bulk booking commishipment id selectssion", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(ShipmentIdSelect);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render shipment id select", () => {
    expect(wrapper).toBeTruthy();
    BookingCommissionController.fetchListShipmentPrefix = jest
      .fn()
      .mockResolvedValue([
        {
          name: "mock",
          prefix: "mock",
        },
      ]);
  });

  it("should fetch shipment id", async () => {
    await wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.shipmentIdOptions[0].name).toBe("mock");
  });

  it("should remove choice", () => {
    wrapper.vm.removeChoice([]);
    wrapper.vm.removeChoice(["mock"]);
    expect(wrapper.vm.radioValue).toBe("");
  });

  it("should select custom", () => {
    wrapper.vm.onSelectCustom([]);
    expect(wrapper.emitted()["update:modelValue"]).toBeTruthy();
  });

  it("should watch radio value changes", () => {
    wrapper.vm.watchRadioValueChanges;
    wrapper.vm.radioValue = "All";
    wrapper.vm.watchRadioValueChanges;
    expect(wrapper.emitted()["update:modelValue"]).toBeTruthy();
  });
});
