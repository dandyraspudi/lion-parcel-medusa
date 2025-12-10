/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ConfigurablePriceList from "@/app/ui/views/pricing/config-price/index.vue";
import DetailHeavyweight from "@/app/ui/views/pricing/config-price/heavyweight-surcharge/detail.vue";
import EditHeavyweight from "@/app/ui/views/pricing/config-price/heavyweight-surcharge/edit.vue";
import DetailInsuranceConfigPrice from "@/app/ui/views/pricing/config-price/insurance/detail.vue";
import EditInsuranceConfigPrice from "@/app/ui/views/pricing/config-price/insurance/edit.vue";
import DetailRefundConfiguration from "@/app/ui/views/pricing/config-price/refund-configuration/detail.vue";
import EditRefundConfiguration from "@/app/ui/views/pricing/config-price/refund-configuration/edit.vue";
import DetailWoodpacking from "@/app/ui/views/pricing/config-price/woodpacking/detail-woodpacking.vue";
import EditWoodpacking from "@/app/ui/views/pricing/config-price/woodpacking/edit-woodpacking.vue";
import {
  setFirstPage,
  setNextPage,
  setPrevPage,
  setSearch,
  setStatus,
  _onGetList
} from "../../../mocks/controllers/config-price-controller";
import { getProductList } from "../../../mocks/controllers/product-controller";
import { ConfigPriceController } from "@/app/ui/controllers/ConfigPriceController";
import {
  ConfigPriceData,
  ConfigPriceDetail
} from "@/domain/entities/ConfigPrice";
// heavey weight
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import { HeavyWeightSurchargeData } from "@/domain/entities/HeavyWeightSurcharge";
import { debounce } from "lodash";
import { Pagination } from "@/domain/entities/Pagination";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductEntities } from "@/domain/entities/Product";
import {
  getCommodityList,
  getDetailHeavyWeightSurcharge,
  _onEdit
} from "../../../mocks/controllers/heavyweight-controller";
// insurance
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import {
  ConfigurableInsurance,
  DetailInsurance,
  Insurance
} from "@/domain/entities/Insurance";
import {
  getDetailInsurance,
  editInsurance,
  setModalSave,
  setStatusInsurance
} from "../../../mocks/controllers/insurance-controller";
// refund configuration
import { RefundConfigurationController } from "@/app/ui/controllers/RefundConfigurationController";
import {
  ConfigurableRefund,
  RefundConfigurationData,
  RefundOriginCityExcludeDetail
} from "@/domain/entities/RefundConfiguration";
import {
  getDetailData,
  onEditRefundConfiguration
} from "../../../mocks/controllers/refund-configuration-controller";
// woodpacking
import { ConfigPriceWoodpackingController } from "@/app/ui/controllers/ConfigPriceWoodpackingController";
import { WoodpackingData } from "@/domain/entities/ConfigWoodpacking";
import {
  getDetailWoopacking,
  setOpenModal,
  setRoute,
  editConfig
} from "../../../mocks/controllers/woodpacking-controller";

const $route = {
  params: {
    id: 1
  }
};

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

describe("Configurable Price", () => {
  const wrapper = mount(ConfigurablePriceList);

  test("should call get list on mounted", () => {
    expect(_onGetList).toBeCalled();
    expect(setSearch).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(setStatus).toBeCalled();
  });

  test("should display data not found message", () => {
    expect(wrapper.text()).toContain(
      "Belum ada data Configurable Price yang dapat ditampilkan"
    );
  });

  test("should display topup verification list", () => {
    ConfigPriceController.configPriceData = [
      new ConfigPriceData({
        id: 1,
        configurablePriceName: "MOCK",
        configurablePriceType: "MOCK",
        configurablePriceDescription: "MOCK",
        configurablePriceStatus: "active",
        configurablePriceCreatedAt: "MOCK",
        configurablePriceCreatedBy: "MOCK",
        configurablePriceUpdatedAt: "MOCK",
        configurablePriceUpdatedBy: "MOCK"
      })
    ];
    wrapper.vm.chipsProductInclude("mock");
    expect(wrapper.text()).toContain("ID Konfig.");
    expect(wrapper.text()).toContain("Nama Configurable Price");
    expect(wrapper.text()).toContain("Dibuat Oleh");
  });

  test("should display pagination", () => {
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
    expect(wrapper).toBeTruthy();
  });

  test("should filter by status", () => {
    wrapper.vm.onOpenStatusSelect();
    wrapper.vm.onSelectStatus("Active", "active");
    wrapper.vm.onCloseStatusSelect();
    expect(setStatus).toBeCalled();
    expect(wrapper.vm.status).toBeDefined();
    expect(_onGetList).toBeCalled();
  });

  test("should action in list", () => {
    wrapper.vm.onClickRow(ConfigPriceController.configPriceData);
    wrapper.vm.formatDate(new Date().toISOString());
    expect(wrapper).toBeTruthy();

    wrapper.vm.onReload();
    expect(_onGetList).toBeCalled();
  });
});

describe("Configurable Price - Heavyweight Surcharge", () => {
  ProductController.productData = new ProductEntities(
    new Pagination(1, 10),
    []
  );
  HeavyWeightSurchargeController.heavyWeightSurchargeDetail = new HeavyWeightSurchargeData(
    {
      id: 1,
      configurablePriceName: "MOCK",
      configurablePriceType: "MOCK",
      configurablePriceDescription: "MOCK",
      configurablePriceStatus: "MOCK",
      configurablePriceCreatedAt: "MOCK",
      configurablePriceCreatedBy: "MOCK",
      configurablePriceUpdatedAt: "MOCK",
      configurablePriceUpdatedBy: "MOCK",
      heavyweightSurchargeType: "percentage",
      configurableHeavyWeight: {
        heavy_weight_surcharge_status: "mock",
        heavy_weight_surcharge_additional_cost: {
          additional_costs: Array(2)
            .fill("")
            .map(() => [
              {
                id: "1",
                object_additional_costs: [
                  {
                    name: "MOCK",
                    type: "mock"
                  }
                ],
                additional_cost_percentage: 12.6,
                additional_cost_flat: 12000,
                weight_min: 15000,
                weight_max: 10000
              }
            ])
        }
      }
    }
  );
  const detailWrapper = mount(DetailHeavyweight, {
    global: {
      mocks: {
        $route
      }
    }
  });
  const editWrapper = mount(EditHeavyweight, {
    global: {
      mocks: {
        $route
      }
    }
  });

  test("should call get detail on mounted detail", () => {
    detailWrapper.vm.goBack();
    detailWrapper.vm.goEdit();
    expect(detailWrapper).toBeTruthy();
    expect(getDetailHeavyWeightSurcharge).toBeCalled();
    expect(detailWrapper.vm.dataDetail.configurablePriceName).toEqual("MOCK");
  });

  test("should call get detail on mounted edit", () => {
    debounce(getCommodityList, 250);
    debounce(getProductList, 250);
    expect(getCommodityList).toBeCalled();
    expect(getProductList).toBeCalled();
    expect(getDetailHeavyWeightSurcharge).toBeCalled();
    expect(editWrapper.vm.dataDetail.configurablePriceName).toEqual("MOCK");
  });

  test("should call edit", () => {
    const data = editWrapper.vm.additionalCosts;
    editWrapper.vm.onlyNumber("", 0, "mock");
    editWrapper.vm.onlyNumberAndFloat("", 0, "additional_cost_percentage");
    editWrapper.vm.createAddOn();
    editWrapper.vm.removeAddOn();

    editWrapper.vm.onOpenRemoveConfirmation(0);
    expect(editWrapper.vm.tempIndexToRemove).toEqual(0);
    expect(editWrapper.vm.openRemoveConfirmation).toEqual(true);
    editWrapper.vm.onCLoseRemoveConfirmation();
    expect(editWrapper.vm.openRemoveConfirmation).toEqual(false);

    editWrapper.vm.onOpenStatus();
    editWrapper.vm.onCloseStatus();
    expect(editWrapper.vm.openStatus).toEqual(false);

    editWrapper.vm.changeStatus();
    editWrapper.vm.goBack();
    editWrapper.vm.onCloseSuccess();

    editWrapper.vm.onOpenSave();
    expect(editWrapper.vm.openModal).toEqual(true);

    editWrapper.vm.onOpenClosePage("/mock");
    expect(editWrapper.vm.isEditTerminated).toEqual(true);
    editWrapper.vm.handlerClose();
    expect(editWrapper.vm.isEditTerminated).toEqual(false);
    expect(editWrapper.vm.answer).toEqual(true);
    editWrapper.vm.handlerCancelClose();
    expect(editWrapper.vm.isEditTerminated).toEqual(false);
    expect(editWrapper.vm.answer).toEqual(false);

    editWrapper.vm.toggleTooltip(true);

    editWrapper.vm.onOpenTypeHwSelect();
    expect(editWrapper.vm.typeHwSelect).toBe(true);
    editWrapper.vm.onCloseTypeHwSelect();
    expect(editWrapper.vm.typeHwSelect).toBe(false);
    editWrapper.vm.onSelectTypeHw("mock", "mock");
    expect(editWrapper.vm.typeHwSelect).toBe(false);

    editWrapper.vm.formatPrice("1.000.000");

    editWrapper.vm._onEdit();
    expect(_onEdit).toBeCalled();
  });
});

describe("Configurable Price - Insurance", () => {
  InsuranceController.insurance = new DetailInsurance({
    configPrice: new ConfigPriceData({
      id: 1,
      configurablePriceName: "MOCK",
      configurablePriceType: "MOCK",
      configurablePriceDescription: "MOCK",
      configurablePriceStatus: "MOCK",
      configurablePriceCreatedAt: "MOCK",
      configurablePriceCreatedBy: "MOCK",
      configurablePriceUpdatedAt: "MOCK",
      configurablePriceUpdatedBy: "MOCK"
    }),
    configurableInsurance: new ConfigurableInsurance({
      insuranceId: 1,
      insuranceConfigurablePriceId: 1,
      insuranceVendorName: "MOCK",
      insuranceIsApiUrl: "MOCK",
      insuranceApiUrl: "MOCK",
      insuranceApiToken: "MOCK",
      insuranceTypes: [
        new Insurance({
          id: 1,
          name: "MOCK",
          type: "MOCK",
          priceGoodsMin: 10000,
          priceGoodsMax: 10000,
          pricePremiMin: 10000,
          pricePremiMax: 10000,
          cost: 10000,
          commisionPos: 10000,
          priceGoodsMinMY: 1500
        })
      ]
    })
  });
  const detailWrapper = mount(DetailInsuranceConfigPrice, {
    global: {
      mocks: {
        $route
      }
    }
  });
  const editWrapper = mount(EditInsuranceConfigPrice, {
    global: {
      mocks: {
        $route
      }
    }
  });

  test("should call get detail on mounted detail", () => {
    window.alert = () => jest.fn();
    detailWrapper.vm.goBack();
    detailWrapper.vm.goEdit(1);
    detailWrapper.vm.getCopyText("#link-api");
    expect(getDetailInsurance).toBeCalled();
    expect(
      detailWrapper.vm.insurance.configPrice.configurablePriceName
    ).toEqual("MOCK");
  });

  test("should call get detail on mounted edit", () => {
    debounce(getCommodityList, 250);
    debounce(getProductList, 250);
    expect(getCommodityList).toBeCalled();
    expect(getProductList).toBeCalled();
    expect(getDetailHeavyWeightSurcharge).toBeCalled();
    expect(editWrapper.vm.insurance.configPrice.configurablePriceName).toEqual(
      "MOCK"
    );
  });

  test("should call edit", () => {
    expect(editWrapper.vm.isDisabled).toBeDefined();
    expect(editWrapper.vm.apiData).toBeDefined();
    expect(editWrapper.vm.apiSelect).toBeDefined();
    expect(editWrapper.vm.statusApi).toBeDefined();
    expect(editWrapper.vm.showSuccess).toBeDefined();
    expect(editWrapper.vm.showTest).toBeDefined();
    expect(editWrapper.vm.openStatusConfigurablePrice).toBeDefined();
    expect(editWrapper.vm.isEditTerminated).toBeDefined();
    expect(editWrapper.vm.answer).toBeDefined();
    expect(editWrapper.vm.newPath).toBeDefined();
    expect(editWrapper.vm.modalSave).toBeDefined();
    expect(editWrapper.vm.convertedInsurances).toBeDefined();
    expect(editWrapper.vm.showError).toBeDefined();

    editWrapper.vm.onOpenApiSelect();

    editWrapper.vm.onInputFormatRupiahMaxPrice(0);
    editWrapper.vm.onInputFormatRupiahMinPrice(0);
    editWrapper.vm.onInputFormatRupiahPremiMax(0);
    editWrapper.vm.onInputFormatRupiahPremiMin(0);
    editWrapper.vm.onInputFormatFeeInsurance(0);
    editWrapper.vm.onInputFormatCommisionPos(0);

    editWrapper.vm.onOpenStatusConfigurablePrice();
    expect(setStatusInsurance).toBeCalled();

    expect(editWrapper.vm.apiSelect).toEqual(true);
    editWrapper.vm.onCloseApiSelect();
    expect(editWrapper.vm.apiSelect).toEqual(false);

    editWrapper.vm.openModalSave();
    editWrapper.vm.closeModalSave();
    expect(setModalSave).toBeCalled();

    editWrapper.vm.changeStatusConfigurablePrice();
    expect(setStatusInsurance).toBeCalled();
    editWrapper.vm.replaceComma("MOCK");
    editWrapper.vm.onSelectApi("", "MOCK");

    editWrapper.vm.onOpenClosePage("/MOCK");
    expect(editWrapper.vm.isEditTerminated).toEqual(true);
    editWrapper.vm.handlerCancelClose();
    expect(editWrapper.vm.isEditTerminated).toEqual(false);
    expect(editWrapper.vm.answer).toEqual(false);
    editWrapper.vm.handlerClose();
    expect(editWrapper.vm.answer).toEqual(true);

    editWrapper.vm.onCloseModalSuccess();

    editWrapper.vm.testApi();

    editWrapper.vm.isInputShouldDisabled(editWrapper.vm.insurance);

    editWrapper.vm.isErrorMaxPriceGoods(0);
    editWrapper.vm.isErrorMinInsurancePayment(0);
    editWrapper.vm.isErrorMaxInsurancePayment(0);
    editWrapper.vm.isErrorInsuranceCost(0);

    // editWrapper.vm.onEditConfigPrice();
    // expect(editInsurance).toBeCalled();
    editWrapper.vm.goBack();
  });
});

describe("Configurable Price - Refund Configuration", () => {
  RefundConfigurationController.refundConfigurationDetail = new RefundConfigurationData(
    {
      configurablePriceId: 1,
      configurablePriceName: "MOCK",
      configurablePriceType: "MOCK",
      configurablePriceDescription: "MOCK",
      configurablePriceStatus: "MOCK",
      configurablePriceCreatedAt: "MOCK",
      configurablePriceCreatedBy: "MOCK",
      configurablePriceUpdatedAt: "MOCK",
      configurablePriceUpdatedBy: "MOCK",
      configurableRefund: Array(3).fill(
        new ConfigurableRefund({
          refundId: 1,
          refundConfigurablePriceId: 1,
          refundSttLastStatus: "MOCK",
          refundAmount: 1,
          refundPenalty: 1,
          refundQuantifier: "MOCK",
          refundAmountInsurance: 1,
          refundOriginCityExclude: "MOCK",
          refundOriginCityExcludeDetail: Array(2).fill(
            new RefundOriginCityExcludeDetail({
              name: "MOCK",
              code: "MOCK",
              freeTradeZone: "MOCK"
            })
          )
        })
      )
    }
  );

  const detailWrapper = mount(DetailRefundConfiguration, {
    global: {
      mocks: {
        $route
      }
    }
  });
  const editWrapper = mount(EditRefundConfiguration, {
    global: {
      mocks: {
        $route
      }
    }
  });

  test("should call get detail on mounted detail", () => {
    expect(getDetailData).toBeCalled();
    expect(detailWrapper.vm.detailData.configurablePriceName).toEqual("MOCK");
    detailWrapper.vm.goBack();
    detailWrapper.vm.goToEdit();
  });

  test("should call route navigation before route leave on edit", () => {
    editWrapper.vm.handlerClose();
    editWrapper.vm.onOpenClosePage("");
    editWrapper.vm.handlerCancelClose();
    editWrapper.vm.onCloseSuccess();
    expect(editWrapper).toBeTruthy();
  });

  test("should change status on edit", async () => {
    editWrapper.vm.changeStatus();
    expect(editWrapper.vm.dataDetail.configurablePriceStatus).toEqual("active");
    editWrapper.vm.onOpenStatus();
    editWrapper.vm.changeStatus();
    expect(editWrapper.vm.dataDetail.configurablePriceStatus).toEqual("active");
    editWrapper.vm.onCloseStatus(true);
  });

  test("should convert to float on edit", async () => {
    expect(editWrapper.vm.formatFloat("12.5")).toEqual("12,5");
  });

  test("should validate refund amount on edit", async () => {
    editWrapper.vm.validateRefundAmount("", 0);
    editWrapper.vm.validateRefundAmount("12.5", 0);
  });

  test("should call edit", async () => {
    editWrapper.vm.onOpenModalConfirmation();
    editWrapper.vm.onEdit();
    expect(onEditRefundConfiguration).toBeCalled();
    editWrapper.vm.handleOpenSuccess(true);
  });
});

describe("Configurable Price - Woodpacking", () => {
  ConfigPriceWoodpackingController.configPriceWoodpackingData = new WoodpackingData(
    {
      id: 1,
      name: "MOCK",
      description: "MOCK",
      type: "MOCK",
      additionalCost: 1,
      status: "inactive",
      createdAt: "MOCK",
      updatedAt: "MOCK",
      createdBy: "MOCK",
      updatedBy: "MOCK"
    }
  );

  const detailWrapper = mount(DetailWoodpacking, {
    global: {
      mocks: {
        $route
      }
    }
  });
  const editWrapper = mount(EditWoodpacking, {
    global: {
      mocks: {
        $route
      }
    }
  });

  test("should call get detail on mounted detail", () => {
    expect(getDetailWoopacking).toBeCalled();
    expect(detailWrapper.vm.dataDetail.name).toEqual("MOCK");
    detailWrapper.vm.goBack();
    detailWrapper.vm.goEdit();
  });

  test("should call route navigation before route leave on edit", () => {
    editWrapper.vm.handlerClose();
    editWrapper.vm.onOpenClosePage("");
    editWrapper.vm.handlerCancelClose();
    editWrapper.vm.onCloseSuccess();
    expect(editWrapper).toBeTruthy();
    detailWrapper.vm.goBack();
  });

  test("should select type", () => {
    editWrapper.vm.typeSelect = false;
    editWrapper.vm.onOpenTypeSelect();
    editWrapper.vm.onSelectType("volume", "volume");
    editWrapper.vm.onCloseTypeSelect();
  });

  test("should convert comma to empty on edit", async () => {
    expect(editWrapper.vm.replaceComma("12,5")).toEqual("125");
  });

  test("should change status on edit", async () => {
    editWrapper.vm.onOpenRoute();
    expect(editWrapper.vm.dataDetail.status).toEqual("inactive");
    editWrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    ConfigPriceWoodpackingController.configPriceWoodpackingData.status =
      "active";
    expect(editWrapper.vm.dataDetail.status).toEqual("active");
    editWrapper.vm.onCloseRoute();
  });

  test("should call edit", async () => {
    editWrapper.vm.onOpenSave();
    expect(setOpenModal).toBeCalled();
    editWrapper.vm.onCloseSave();
    editWrapper.vm._onEdit();
    expect(editConfig).toBeCalled();
    editWrapper.vm.onCloseModalSuccess();
    editWrapper.vm.onCloseSuccess();
  });
});
