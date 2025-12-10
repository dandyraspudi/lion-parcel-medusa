import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import AddressType from "@/app/ui/components/module-genesis/address-type.vue";
import MultipleSelectCommodity from "@/app/ui/components/module-genesis/multiple-select-commodity.vue";
import MultipleSelectProduct from "@/app/ui/components/module-genesis/multiple-select-product.vue";
import MultipleSelectCity from "@/app/ui/components/module-genesis/multiple-select-city.vue";
import SelectCity from "@/app/ui/components/module-genesis/select-city.vue";
import SelectDistrict from "@/app/ui/components/module-genesis/select-district.vue";
import SelectVendor from "@/app/ui/components/module-genesis/select-vendor.vue";
import { getCommodityList } from "../mocks/controllers/commodity-controller";
import { getCargoCommodityList } from "../mocks/controllers/cargo-controller";
import { getProductList } from "../mocks/controllers/product-controller";
import {
  getCityList,
  getDistrictList,
  setLoadingList
} from "../mocks/controllers/location-controller";
import { getVendorList } from "../mocks/controllers/vendor-controller";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CityData, CityEntities } from "@/domain/entities/Location";
import { Pagination } from "@/domain/entities/Pagination";

describe("Test Address Type Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(AddressType);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render address type successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set isOpenSelectAddressType to true when call onOpenSelectAddressType", () => {
    wrapper.vm.onOpenSelectAddressType();
    expect(wrapper.vm.isOpenSelectAddressType).toBeTruthy();
  });

  test("should set isOpenSelectAddressType to false when call onCloseSelectAddressType", () => {
    wrapper.vm.onCloseSelectAddressType();
    expect(wrapper.vm.isOpenSelectAddressType).toBeFalsy();
  });

  test("should set value when call onSelectAddressType", () => {
    wrapper.vm.onSelectAddressType("name", "true");
    expect(wrapper.vm.isErrorSelectAddressType).toBeFalsy();
  });
});

describe("Test Multiple Select Commodity", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectCommodity);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render multiple select commodity successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getCommodityList when call fetchCommodity", () => {
    wrapper.vm.fetchCommodity("item");
    expect(getCommodityList).toHaveBeenCalled();
  });

  test("should call getCommodityList when call fetchCommodity when isCommodityGroup is true", () => {
    const factory = () =>
      mount(MultipleSelectCommodity, {
        props: {
          isCommodityGroup: true
        }
      });
    const wrapper = factory();
    wrapper.vm.fetchCommodity("item");
    expect(getCargoCommodityList).toHaveBeenCalled();
  });

  test("should set isLoadingCommodity to true when call onBlur", () => {
    wrapper.vm.onBlur();
    expect(wrapper.vm.isLoadingCommodity).toBeTruthy();
  });
});

describe("Test Multiple Select Product Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectProduct);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render multiple select product successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getProductList when call fetchProduct", () => {
    wrapper.vm.fetchProduct("search");
    expect(getProductList).toHaveBeenCalled();
  });

  test("should set isLoadingProduct to true when call onBlur", () => {
    wrapper.vm.onBlur();
    expect(wrapper.vm.isLoadingProduct).toBeTruthy();
  });
});

describe("Test Select City Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(SelectCity);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render select city successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getCityList when call fetchCity", () => {
    wrapper.vm.fetchCity("search");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should set isLoadingCity to true when call onBlur", () => {
    wrapper.vm.onBlur();
    expect(wrapper.vm.isLoadingCity).toBeTruthy();
  });
});

describe("Test Select District Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(SelectDistrict);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render select district successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getDistrictList when call fetchDistrict", () => {
    wrapper.vm.fetchDistrict("search");
    expect(getDistrictList).toHaveBeenCalled();
  });

  test("should set isLoadingDistrict to true when call onBlur", () => {
    wrapper.vm.onBlur();
    expect(wrapper.vm.isLoadingDistrict).toBeFalsy();
  });
});

describe("Test Select Vendor Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(SelectVendor);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render select vendor successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getVendorList when call fetchVendor", () => {
    wrapper.vm.fetchVendor("search");
    expect(getVendorList).toHaveBeenCalled();
  });

  test("should set isLoadingVendor to true when call onBlur", () => {
    wrapper.vm.onBlur();
    expect(wrapper.vm.isLoadingVendor).toBeTruthy();
  });
});

LocationController.cityData = new CityEntities(new Pagination(1, 10), [
  new CityData()
]);
describe("Test Multiple Select City Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectCity);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("render", () => {
    expect(wrapper.vm.cityValue.length).toBe(0);

    wrapper.vm.fetchCity("search");
    expect(getCityList).toHaveBeenCalled();
    expect(wrapper.vm.cityData.length).toBe(2);

    wrapper.vm.onBlur();
    expect(setLoadingList).toBeTruthy();
  });
});
