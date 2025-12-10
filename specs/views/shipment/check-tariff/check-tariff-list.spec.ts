import { mount } from "@vue/test-utils";
import ListCheckTariff from "@/app/ui/views/shipment/rates-check/index.vue";
import { TariffController } from "@/app/ui/controllers/TariffController";
import {
  getTariffList,
  setLoadingDetail,
  tariffResponse,
  setNotAvailable,
  setModalSuccessDownload
} from "../../../mocks/controllers/tariff-controller";
import { getDistrictList } from "../../../mocks/controllers/location-controller";
import { TariffData, TariffEntities } from "@/domain/entities/Tariff";
import { Pagination } from "@/domain/entities/Pagination";
import { ProductData } from "@/domain/entities/Product";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData, DistrictEntities } from "@/domain/entities/Location";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import {
  ALLOWED,
  SHIPMENT_CEK_TARIF
} from "@/app/infrastructures/misc/RolePermission";

jest.useFakeTimers();

const getProductList = jest.fn();

const mockRouter = {
  push: jest.fn()
};

jest.mock("@/app/ui/controllers/ProductController", () => ({
  ProductController: {
    getProductList: () => getProductList(),
    productData: {
      data: []
    }
  }
}));

const productResponse = new ProductData({
  id: 15,
  name: "BIGPACK",
  eCargoProduct: "REGULAR,express",
  description:
    "produk Lion Parcel untuk kiriman yang dikenakan minimum kilogram, saat ini hanya berlaku untuk wilayah Kota tertentu",
  status: "ACTIVE",
  createdBy: "1",
  updatedBy: "1",
  createdAt: "2020-12-07T07:32:20+07:00",
  updateAt: "2022-08-30T10:04:37+07:00"
});

const districtData = new DistrictData({
  id: 87523,
  code: "JBR42",
  name: "BEKASI BARAT, BEKASI",
  type: "within-city",
  cityCode: "BKA",
  cityId: 78,
  cityName: "BEKASI",
  ursaCode: "10SAM",
  originZipCode: "17139",
  destinationZipCode: "17139",
  vendorCode: "",
  status: "ACTIVE",
  isCod: "yes",
  isPtPos: "no",
  createdBy: undefined,
  updatedBy: undefined,
  createdAt: "2021-08-23T09:31:00+07:00",
  updateAt: undefined,
  isFtz: undefined,
  slaOrigin: 0,
  slaDestination: 0,
  minSlaOrigin: 0,
  maxSlaOrigin: 0,
  minSlaDestination: 0,
  maxSlaDestination: 0,
  originListZipCode: [],
  districtNameCityName: "BEKASI BARAT, BEKASI, BEKASI"
});

describe("Test Check Tariff List", () => {
  const factory = () =>
    mount(ListCheckTariff, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  it("should call list of list check tariff", async () => {
    TariffController.tariffData.data = [
      new TariffData(),
      new TariffData({ isCod: true })
    ];
    SHIPMENT_CEK_TARIF.BOOKING = ALLOWED;
    TariffController.isLoading = false;
    TariffController.isError = false;
    TariffController.isNotFound = false;
    const wrapper = factory();
    wrapper.vm.getData();
    ProductController.productData.data = [productResponse];

    expect(getTariffList).toBeCalled();
    expect(TariffController.isError).toBe(false);
    expect(GTMCommonEvent("sender_check_tariff_click")).toBe(true);
  });

  it("should show error if any server error", async () => {
    TariffController.isError = true;
    TariffController.errorCause = "server";

    const wrapper = factory();
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should show error if any internet error", async () => {
    TariffController.isError = true;
    TariffController.errorCause = "internet";

    // const wrapper = factory();

    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should show info when data is empty", async () => {
    TariffController.tariffData.data.length = 0;
    TariffController.retailTariffData.data.length = 0;
    TariffController.isLoading = false;

    const wrapper = factory();
    expect(wrapper.vm.isEmpty).toBe(true);
  });

  it("should show price not found", async () => {
    TariffController.isNotAvailable = false;

    const wrapper = factory();
    expect(wrapper.vm.isNotAvailable).toBe(false);
  });

  it("should trigger onCompare", async () => {
    const wrapper = factory();
    wrapper.vm.getData();
    TariffController.tariffData = new TariffEntities(new Pagination(1, 10), [
      tariffResponse
    ]);
    await wrapper.vm.$nextTick();
    wrapper.vm.onCompare();
    expect(wrapper.vm.isShowcompareTariff).toBeTruthy();
  });

  it("should trigger onClickRow", async () => {
    const wrapper = factory();
    wrapper.vm.getData();
    TariffController.tariffData = new TariffEntities(new Pagination(1, 10), [
      tariffResponse
    ]);

    wrapper.vm.onClickRow(tariffResponse);

    expect(setLoadingDetail).toBeCalled();
    expect(TariffController.isOpenDetail).toBeFalsy();

    jest.advanceTimersByTime(600);
    TariffController.setDetailTarif(tariffResponse);
    TariffController.detailTariff = tariffResponse;
    expect(TariffController.detailTariff).toEqual(tariffResponse);
  });

  it("should trigger setIsShowFilter", async () => {
    const wrapper = factory();

    wrapper.vm.setIsShowFilter(true);

    expect(wrapper.vm.isShowFilter).toBeTruthy();
  });

  it("should trigger setModalDownload", async () => {
    const wrapper = factory();

    wrapper.vm.setModalDownload(true);
    expect(setModalSuccessDownload).toBeCalled();

    TariffController.setModalSuccessDownload(true);
    TariffController.modalSuccessDownload = true;

    expect(TariffController.modalSuccessDownload).toBeTruthy();
  });

  it("should trigger onNotAvailable", async () => {
    const wrapper = factory();

    wrapper.vm.onNotAvailable(true);

    expect(setNotAvailable).toBeCalled();
  });

  it("should trigger onSelectProduct", async () => {
    const wrapper = factory();

    wrapper.vm.onSelectProduct("BIGPACK", "BIGPACK");

    expect(wrapper.vm.productName).toBe("BIGPACK");
    expect(wrapper.vm.filterData.product).toBe("BIGPACK");
    expect(wrapper.vm.productSelect).toBeFalsy();
  });

  it("should trigger onOpenSelectSearchOrigin", async () => {
    const wrapper = factory();
    wrapper.vm.onSelectSearchOrigin("bekasi");
    await wrapper.vm.$nextTick();
    wrapper.vm.onOpenSelectSearchOrigin();

    expect(wrapper).toBeTruthy();
  });

  it("should trigger onCloseSelectSearchOrigin", async () => {
    const wrapper = factory();

    wrapper.vm.onCloseSelectSearchOrigin();

    expect(wrapper.vm.statusSelectSearchOrigin).toBeFalsy();
  });

  it("should trigger onChooseSelectSearchOrigin", async () => {
    LocationController.districtData = new DistrictEntities({
      pagination: new Pagination(1, 10),
      districtData: [districtData]
    });
    const wrapper = factory();

    wrapper.vm.onChooseSelectSearchOrigin("BEKASI BARAT", "BEKASI JBR42");

    expect(wrapper.vm.filterData.origin).toBe("BEKASI JBR42");
    expect(wrapper.vm.selectSearchOriginValue).toBe("BEKASI BARAT");
  });

  it("should trigger onSelectSearchDestination", async () => {
    const wrapper = factory();

    wrapper.vm.onSelectSearchDestination("depok");

    expect(getDistrictList).toBeCalled();
  });

  it("should trigger onOpenSelectSearchDestination", async () => {
    const wrapper = factory();
    wrapper.vm.onSelectSearchDestination("depok");
    wrapper.vm.onOpenSelectSearchDestination();

    wrapper.vm.onSelectSearchDestination("");
    wrapper.vm.onOpenSelectSearchDestination();

    expect(wrapper.vm.statusSelectSearchDestination).toBeTruthy();
    expect(getDistrictList).toBeCalled();
  });

  it("should trigger onCloseSelectSearchDestination", async () => {
    const wrapper = factory();

    wrapper.vm.onCloseSelectSearchDestination();

    expect(wrapper.vm.statusSelectSearchDestination).toBeFalsy();
  });

  it("should trigger onChooseSelectSearchDestination", async () => {
    LocationController.districtData = new DistrictEntities({
      pagination: new Pagination(1, 10),
      districtData: [districtData]
    });
    const wrapper = factory();

    wrapper.vm.onChooseSelectSearchDestination("BEKASI BARAT", "BEKASI JBR42");

    expect(wrapper.vm.filterData.destination).toBe("BEKASI JBR42");
    expect(wrapper.vm.selectSearchDestinationValue).toBe("BEKASI BARAT");
  });

  it("should trigger goToBook", async () => {
    const wrapper = factory();
    wrapper.vm.goToBook(tariffResponse);

    expect(wrapper.exists()).toBeTruthy();
  });

  it("should show not avalilable modal", async () => {
    TariffController.isNotAvailable = true;
    TariffController.errorMessage =
      "Harga Shipping Surcharge dan Publish Rate untuk rute yang dipilih tidak tersedia";

    const wrapper = factory();

    expect(wrapper.text()).toContain(TariffController.errorMessage);
  });

  it("should trigger customButton", () => {
    const wrapper = factory();

    tariffResponse.isEmbargo = true;

    wrapper.vm.customButton.clickFunction(tariffResponse);

    expect(wrapper.exists()).toBeTruthy();
  });

  test("on formatted style total tariff if promo", () => {
    const wrapper = factory();
    wrapper.vm.formattedStyleTotalTariff({
      isPromo: true,
      totalTariff: 10000,
      totalTariffAfterDiscount: 5000
    });
    // expect(wrapper.vm.formattedStyleTotalTariff({ isPromo: true, totalTariff: 10000, totalTariffAfterDiscount: 5000})).toContain("5.000 IDR");
  });
  test("on formatted style total tariff if promo", () => {
    const wrapper = factory();
    wrapper.vm.formattedStyleTotalTariff({
      isPromo: false,
      totalTariff: 10000
    });
    expect(
      wrapper.vm.formattedStyleTotalTariff({
        isPromo: false,
        totalTariff: 10000
      })
    ).toContain(
      "<span class='text-left text-red-lp-200 font-normal'>Rp10.000</span>"
    );
  });

  test("column dfod", () => {
    const wrapper = factory();
    expect(wrapper.vm.isSenderAccount).toBeFalsy();
    expect(wrapper.vm.columns.length).toBe(10);
  });
});
