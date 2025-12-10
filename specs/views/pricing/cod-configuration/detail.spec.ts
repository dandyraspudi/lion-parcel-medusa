import { VueWrapper, mount } from "@vue/test-utils";
import Detail from "@/app/ui/views/pricing/config-price/cod/index.vue";
import { mockRouter } from "../../../mocks/general";
import { getDetail } from "../../../mocks/controllers/config-price-cod-controller";
import { PRICING_CONFIGURABLE_PRICE } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  ConfigPriceCodDetail,
  ConfigurableCod
} from "@/domain/entities/ConfigPriceCod";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";

PRICING_CONFIGURABLE_PRICE.DETAIL = "allowed";
PRICING_CONFIGURABLE_PRICE.EDIT = "allowed";

describe("Test Configuration Price Cod Detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 7
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  const detail = new ConfigPriceCodDetail({
    configurablePriceId: 7,
    configurablePriceName: "COD",
    configurablePriceDescription: "Configurable Price COD",
    configurablePriceType: "cod",
    configurableCod: [
      new ConfigurableCod({
        ccodId: 1,
        ccodName: "PAD",
        ccodTypeCalculation: "percentage",
        ccodCodType: "PAD",
        ccodReferences: "Ongkir",
        ccodFee: 20
      })
    ],
    configurablePriceStatus: "",
    isConfigurablePriceStatus: false,
    configurablePriceCreatedAt: "",
    configurablePriceCreatedBy: "",
    configurablePriceUpdatedAt: "",
    configurablePriceUpdatedBy: ""
  });

  it("should define static data", () => {
    expect(wrapper.vm.leavePageConfirmation).toBeFalsy();
    expect(wrapper.vm.saveConfirmation).toBeFalsy();
    expect(wrapper.vm.nextPath).toEqual("");
    expect(wrapper.vm.answerLeavingPage).toBeFalsy();
    expect(wrapper.vm.id).toEqual(7);
    expect(wrapper.vm.detailEntities).toMatchObject(
      new ResponsePayloadV2({
        loading: false,
        success: false,
        code: 0,
        message: "",
        data: new ConfigPriceCodDetail({
          configurablePriceId: 0,
          configurablePriceName: "",
          configurablePriceDescription: "",
          configurablePriceType: "",
          configurableCod: [],
          configurablePriceStatus: "",
          isConfigurablePriceStatus: false,
          configurablePriceCreatedAt: "",
          configurablePriceCreatedBy: "",
          configurablePriceUpdatedAt: "",
          configurablePriceUpdatedBy: ""
        })
      })
    );
    expect(wrapper.vm.detailData).toMatchObject({
      configurableCod: [],
      configurablePriceCreatedAt: "",
      configurablePriceCreatedBy: "",
      configurablePriceDescription: "",
      configurablePriceId: 0,
      configurablePriceName: "",
      configurablePriceStatus: "",
      configurablePriceType: "",
      configurablePriceUpdatedAt: "",
      configurablePriceUpdatedBy: "",
      isConfigurablePriceStatus: false
    });
    expect(
      ChipsStyles({
        status: detail.configurableCod[0].ccodTypeCalculation,
        title: detail.configurableCod[0].ccodTypeCalculation,
        square: true
      })
    ).toEqual(
      '<div class="flex"><div class="rounded px-2 py-0 bg-gray-lp-200 text-black-lp-300"><span class="capitalize">percentage</span></div></div>'
    );
    expect(wrapper.vm.isEditable).toBeTruthy();
    expect(wrapper.vm.columns.length).toEqual(5);
    for (const item of wrapper.vm.columns) {
      item.render(detail.configurableCod[0], 0);
    }
    expect(
      wrapper.vm.formatDate(new Date("2023-05-03 16:50:00").toUTCString())
    ).toBe("03 Mei 2023, 16:50 WIB");
  });

  it("should fetch detail", () => {
    expect(getDetail).toHaveBeenCalled();
    expect(wrapper.vm.detailEntities.loading).toBeFalsy();
  });

  it("should go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});

describe("Test Configuration Price Cod Edit", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            name: "edit-cod",
            params: {
              id: 7
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should open page confirmation when route left and not answerLeavingPage", async () => {
    wrapper.vm.leavePageConfirmation = false;
    Detail.beforeRouteLeave.call(wrapper.vm, "to", "from", jest.fn());
    expect(wrapper.vm.leavePageConfirmation).toBeTruthy();
  });

  it("should leave page", () => {
    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    Detail.beforeRouteLeave.call(wrapper.vm, "to", "from", jest.fn());

    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    Detail.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      jest.fn()
    );
  });
});
