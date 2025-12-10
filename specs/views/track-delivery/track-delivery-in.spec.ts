import { VueWrapper, mount } from "@vue/test-utils";
import TrackDelivery from "@/app/ui/views/track-delivery/delivery-tab/in-packages.vue";
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";
import { TrackDeliveryData } from "@/domain/entities/TrackDelivery";
import * as constant from "@/app/infrastructures/misc/Constants";

const mockRouter = {
  push: jest.fn(),
};
jest.mock("lodash/debounce", () => jest.fn((fn) => fn));
const row = {
  sttId: 430970,
  noResi: "78LP1672215192904",
  claimNo: "",
  shipmentId: "",
  product: "REGPACK",
  chargeableWeight: 4,
  totalAmount: 42000,
  consigneName: "Fakhrin",
  consigneAddress: "JOGJAKARTA(JOG)",
  status: "STT ADJUSTED",
  isCod: true,
  isClaimAble: false,
  isClaimed: false,
  statusPerformance: "Terlambat",
};
describe("test package untuk anda", () => {
  const mockRoute = {
    name: "performa-pengiriman",
  };
  const factory = () =>
    mount(TrackDelivery, {
      props: {
        routerName: mockRoute.name,
      },
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter,
        },
      },
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("it show loading", () => {
    TrackDeliveryController.isLoading = true;
    wrapper = factory();
    expect(wrapper.vm.isLoading).toBe(true);
  });

  test("it show error", () => {
    TrackDeliveryController.isError = true;
    wrapper = factory();
    expect(wrapper.vm.isError).toBe(true);
  });

  test("it show error cause", () => {
    Object.defineProperty(constant, "IS_ENABLE_CLAIM_RIWAYAT_PENGIRIMAN", {
      value: true,
    });
    mockRoute.name = "riwayat-pengiriman";
    TrackDeliveryController.errorCause = "Error";
    wrapper = factory();
    expect(wrapper.vm.errorCause).toBe("Error");
  });

  test("it show data", () => {
    const mockDataAttributes = [
      {
        product: "BIGPACK",
        shipmentId: "AO1111",
        isClaimAble: true,
        isClaimed: false,
      },
      {
        product: "",
        isClaimAble: true,
        isClaimed: false,
        shipmentId: "AS1111",
      },
      {
        product: "ONEPACK",
        isClaimAble: true,
        isClaimed: true,
        shipmentId: "AP",
      },
      {
        product: "ONEPACK",
        isClaimAble: true,
        isClaimed: true,
        shipmentId: "AD",
      },
      {
        product: "ONEPACK",
        isClaimAble: true,
        isClaimed: true,
        shipmentId: "AG",
      },
    ];
    const data = [
      new TrackDeliveryData(),
      ...mockDataAttributes.map(
        (mock: any) =>
          new TrackDeliveryData({
            isCod: true,
            isPromoRetail: true,
            status: "POD",
            statusPerformance: "Terlambat",
            claimNo: "121212",
            noResi: "11LP1111",
            product: mock.product,
            isClaimAble: mock.isClaimAble,
            isClaimed: mock.isClaimed,
            shipmentId: mock.shipmentId,
          })
      ),
    ];
    Object.defineProperty(constant, "IS_ENABLE_CLAIM_PENGIRIMAN_AKTIF", {
      value: true,
    });
    TrackDeliveryController.trackDeliveryPackages.data = data;
    mockRoute.name = "performa-pengiriman";
    wrapper = factory();
    expect(wrapper.vm.dataPackages).toEqual(data);

    mockRoute.name = "pengiriman-aktif";
    wrapper = factory();
    expect(wrapper.vm.dataPackages).toEqual(data);
  });

  test("it show first request", () => {
    TrackDeliveryController.firstRequest = true;
    Object.defineProperty(constant, "IS_ENABLE_CLAIM", {
      value: true,
    });
    wrapper = factory();
    expect(wrapper.vm.firstRequest).toBe(true);
  });

  test("it should redirect detail", () => {
    const params = row;
    wrapper = factory();
    wrapper.vm.onClickRow(params);
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/lacak-pengiriman/${params.sttId}`
    );
  });

  test("it should redirect to claim", () => {
    const sttId = 1678;
    wrapper = factory();
    wrapper.vm.getDetailStt(sttId);
    expect(mockRouter.push).toHaveBeenCalled();
  });

  test("it show pagination", () => {
    TrackDeliveryController.trackDeliveryPackages.pagination = {
      page: 1,
      limit: 10,
    };
    wrapper = factory();
    expect(wrapper.vm.pagination).toStrictEqual({
      page: 1,
      limit: 10,
    });
  });

  test("it emit fetch data", () => {
    wrapper.vm.fetchDataPackages();
    expect(wrapper.emitted("fetchDataPackages")).toBeTruthy();
  });
});

