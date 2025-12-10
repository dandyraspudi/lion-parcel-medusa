import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import Detail from "@/app/ui/views/pricing/cod-retail-configuration/component/detail.vue";
import { mockRouter } from "../../../../mocks/general";
import { ALLOWED, COD_RETAIL_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
import { formatPriceIDR } from "@/app/infrastructures/misc/Utils";

COD_RETAIL_CONFIGURATION.DETAIL = ALLOWED;
COD_RETAIL_CONFIGURATION.EDIT = ALLOWED;

describe("Test Configuration Price Cod Detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

    const factory = () => shallowMount(Detail, {
        global: {
        mocks: {
            $router: mockRouter
        }
        }
    });

    test("it should mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.getDetail).toBeDefined()
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack();
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/konfigurasi-cod-retail");
    });

    test("it should format price to IDR", () => {
        const wrapper = factory();
        expect(formatPriceIDR(1000)).toBe("1.000 IDR")
    })

    const detail = new DetailCodConfigurationRetail({
        ccoId: 1,
        ccoName: "data.data.cco_name",
        ccoDescription: "data.data.cco_description",
        ccoProductType: "data.data.cco_product_type",
        ccoMinPrice: 12222,
        ccoMaxPrice: 1111,
        ccoMinCodValue: 12,
        ccoCodType: "goods_price,total_tarif",
        ccoIsInsurance: true,
        ccoCityCode: "CGK",
        ccoPercentageCod: 12,
        ccoOriginCommissionPercentage: 2,
        ccoDestinationCommissionPercentage: 14,
        ccoOriginMinCommission: 10000,
        ccoDestinationMinCommission: 20000,
        ccoStatus: "inactive",
        ccoCreatedAt: "2023-06-13T15:16:02+07:00",
        ccoCreatedBy: "data.data.cco_created_by",
        ccoUpdatedAt: "2023-06-13T15:16:02+07:00",
        ccoUpdatedBy: "data.data.cco_updated_by"
    });

    test("it should convert cod type goods_price,total_tarif", () => {
        const wrapper = factory();
        wrapper.vm.detailData.ccoCodType = detail.ccoCodType
        expect(wrapper.vm.handleTypeCod).toBe("Harga Barang + Ongkir")
    })

    test("it should convert cod type good_price", () => {
        const wrapper = factory();
        wrapper.vm.detailData.ccoCodType = "good_price"
        expect(wrapper.vm.handleTypeCod).toBe("Harga Barang")
    })

    it("should define static data", () => {
        expect(wrapper.vm.id).toEqual(1);
        const date = "2022-01-01T12:00:00.000Z";
        const formattedDate = wrapper.vm.formatDate(date);
        expect(formattedDate).toBeDefined();
    });

    it("should fetch detail", () => {
        // expect(CodConfigurationController.getDetailCodConfigurationRetail).toBeCalled();
        expect(wrapper.vm.isLoading).toBeFalsy();
    });

    it("should go router", () => {
        wrapper.vm.goBack();
        // wrapper.vm.goEdit();
    });

    test("it should convert cod min origin pos", () => {
      const wrapper = factory();
      wrapper.vm.convertMinCODOriginPOS
      wrapper.vm.detailData.ccoOriginMinCommission = detail.ccoOriginMinCommission
      expect(wrapper.vm.convertMinCODOriginPOS).toBe("10.000 IDR")
    })

    test("it should convert cod min destination pos", () => {
      const wrapper = factory();
      wrapper.vm.convertMinCODDestinationPOS
      wrapper.vm.detailData.ccoDestinationMinCommission = detail.ccoDestinationMinCommission
      expect(wrapper.vm.convertMinCODDestinationPOS).toBe("20.000 IDR")
    })
});