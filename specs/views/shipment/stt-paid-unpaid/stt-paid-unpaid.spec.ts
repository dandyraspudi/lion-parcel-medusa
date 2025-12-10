import { STTPaidUnpaidController } from "@/app/ui/controllers/STTPaidUnpaidController";
import RootSTTPaidUnpaid from "@/app/ui/views/shipment/stt-paid-unpaid/index.vue";
import STTPaidUnpaidList from "@/app/ui/views/shipment/stt-paid-unpaid/v1/index.vue";
import STTPaidUnpaidListV2 from "@/app/ui/views/shipment/stt-paid-unpaid/v2/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { debounce } from "lodash";
import { getCityList } from "../../../mocks/controllers/location-controller";
import {
  getTotalSTTPaidUnread,
  fetchSTTPaidUnpaid,
  setSearch,
  setFirstPage,
  setTotalSTTPaidUnread,
  resetFilter,
  initSTTPaidUnpaid,
  getDownloadStt
} from "../../../mocks/controllers/stt-paid-unpaid-controller";
import { ShipmentBooking } from "@/domain/entities/ShipmentBooking";

jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("Dashboard STT Paid Unpaid list page v1", () => {
  test("if mounted/created, call get list stt paid unpaid", () => {
    const wrapper = mount(STTPaidUnpaidList);
    expect(getTotalSTTPaidUnread).toBeCalled();
    expect(wrapper.text()).toContain("No. STT");
    expect(wrapper.text()).toContain("Status Terakhir");
    expect(wrapper.vm.isCollapseSidebar).toBeDefined();
    expect(wrapper.vm.accountLocation).toBeDefined();
  });
  test("if fetch list stt paid unpaid is empty", () => {
    STTPaidUnpaidController.shipmentBookingData.data = [];
    const wrapper = mount(STTPaidUnpaidList);
    expect(wrapper.vm.firstRequest).toBe(true);
    expect(wrapper.vm.isLoading).toBe(false);
    expect(wrapper.text()).toContain(
      "Belum ada data STT Paid/Unpaid yang dapat ditampilkan"
    );
  });
  test("if fetch list stt paid unpaid is error internet", () => {
    STTPaidUnpaidController.isError = true;
    STTPaidUnpaidController.isErrorCause = "internet";
    const wrapper = mount(STTPaidUnpaidList);
    expect(wrapper.vm.isError).toBe(true);
    expect(wrapper.vm.errorCause).toBe("internet");
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
    // expect(wrapper.text()).toContain("Silahkan periksa jaringan internet Anda");
  });
  test("if fetch list stt paid unpaid is error server", () => {
    STTPaidUnpaidController.isError = true;
    STTPaidUnpaidController.isErrorCause = "server";
    const wrapper = mount(STTPaidUnpaidList);
    expect(wrapper.vm.isError).toBe(true);
    expect(wrapper.vm.errorCause).toBe("server");
    expect(wrapper.text()).toContain("Oops, System Error");
    // expect(wrapper.text()).toContain(
    //   "Jangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nanti"
    // );
  });
  test("fetch STT Paid Unpaid", () => {
    const wrapper = mount(STTPaidUnpaidList);
    wrapper.vm.fetchSTTPaidUnpaid();
    wrapper.vm.onRequest();
    expect(fetchSTTPaidUnpaid).toBeCalled();
  });
  test("action on close total notification", () => {
    const wrapper = mount(STTPaidUnpaidList);
    wrapper.vm.onCloseTotalNotification();
    expect(setTotalSTTPaidUnread).toBeCalled();
    expect(STTPaidUnpaidController.totalSTTPaidUnreadData.lastOpenAt).toBe("");
    expect(STTPaidUnpaidController.totalSTTPaidUnreadData.totalUnread).toBe(0);
  });
  test("on Search or Clear Search STT Paid Unpaid", () => {
    //  on Search
    const wrapper = mount(STTPaidUnpaidList);
    wrapper.vm.onSearch("11LP");
    expect(setFirstPage).toBeCalled();
    //  clear Search
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchSTTPaidUnpaid).toBeCalled();
  });
  test("action advanced filter", () => {
    //  on Opened Advanced Filter
    const wrapper = mount(STTPaidUnpaidList);

    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.firstRequest).toBeTruthy();
    expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();

    // on Reset Advanced Filter
    wrapper.vm.onResetAdvancedFilter();
    debounce(resetFilter, 500);
    expect(resetFilter).toBeCalled();
    expect(fetchSTTPaidUnpaid).toBeCalled();

    // on Change Advanced Filter
    STTPaidUnpaidController.firstRequest = false;
    wrapper.vm.onChangeAdvancedFilter();
    expect(fetchSTTPaidUnpaid).toBeCalled();
  });
});

describe("Dashboard STT Paid Unpaid list page v2", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(STTPaidUnpaidListV2);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should test Status Pembayaran", () => {
    expect(wrapper.vm.paymentStatusOptions.length).toBe(3);

    let data = {
      sttPaymentStatus: "paid",
      sttShipmentId: "ARBHKA"
    };
    wrapper = factory();
    expect(wrapper.vm.columns[3].render(data)).toContain("Sudah Lunas");

    data = {
      sttPaymentStatus: "unpaid",
      sttShipmentId: "ASKAS"
    };
    wrapper = factory();
    expect(wrapper.vm.columns[3].render(data)).toContain("Kurang Bayar");

    data = {
      sttPaymentStatus: "unpaid",
      sttShipmentId: "ARBHKA"
    };
    wrapper = factory();
    expect(wrapper.vm.columns[3].render(data)).toContain("Pembayaran COD");
  });

  test("should test convert label if status sudah diproses", () => {
    wrapper.vm.convertLabel("sudah diproses");
    expect(wrapper.vm.convertLabel("sudah diproses")).toBe("text-green-lp-400");
  });

  test("should test convert label if status belum diproses", () => {
    wrapper.vm.convertLabel("belum diproses");
    expect(wrapper.vm.convertLabel("belum diproses")).toBe(
      "text-yellow-lp-100"
    );
  });

  test("should test convert label if status perlu dibayar", () => {
    wrapper.vm.convertLabel("perlu dibayar");
    expect(wrapper.vm.convertLabel("perlu dibayar")).toBe("text-yellow-lp-100");
  });

  test("should test convert label if status pending", () => {
    wrapper.vm.convertLabel("pending");
    expect(wrapper.vm.convertLabel("pending")).toBe("text-red-lp-1200");
  });

  test("should test Status Proses column", () => {
    for (const iterator of wrapper.vm.columns) {
      if (iterator.name === "Status Proses") {
        expect(
          iterator.render({
            sttProcessState: "sudah diproses"
          })
        ).toContain("text-green-lp-400");
        expect(
          iterator.render({
            sttProcessState: "belum diproses"
          })
        ).toContain("text-yellow-lp-100");
        expect(
          iterator.render({
            sttProcessState: "perlu dibayar"
          })
        ).toContain("text-yellow-lp-100");
        expect(
          iterator.render({
            sttProcessState: "else"
          })
        ).toContain("text-red-lp-1200");
      }
    }
  });

  test("if mounted/created, call get list stt paid unpaid", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    expect(getTotalSTTPaidUnread).toBeCalled();
    wrapper.vm.fetchSTTPaidUnpaid();
    expect(fetchSTTPaidUnpaid).toBeCalled();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.isCollapseSidebar).toBeDefined();
  });
  test("action on search", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    wrapper.vm.onSearch("11LP");
    expect(setSearch).toBeCalled();
    wrapper.vm.setFirstPage();
    expect(setFirstPage).toBeCalled();
    // clear search
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchSTTPaidUnpaid).toBeCalled();
  });
  test("action on select payment status", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    STTPaidUnpaidController.filter.paymentStatus.value = "paid";
    wrapper.vm.onSelectPaymentStatus("paid");
    expect(STTPaidUnpaidController.filter.paymentStatus).toEqual("paid");
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.paymentStatusOpen).toBe(false);
  });
  test("action on select process status", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    STTPaidUnpaidController.filter.processStatus.value = "unprocess";
    wrapper.vm.onSelectProcessStatus("unprocess");
    expect(STTPaidUnpaidController.filter.processStatus).toEqual("unprocess");
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.processStatusOpen).toBe(false);
  });
  test("action on change origin and destination", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    wrapper.vm.onChangeOrigin();
    expect(STTPaidUnpaidController.filter.cityOrigin).toBe("");
    wrapper.vm.onChangeDestination();
    expect(STTPaidUnpaidController.filter.cityDestination).toBe("");
    expect(setFirstPage).toBeCalled();
    expect(fetchSTTPaidUnpaid).toBeCalled();
    //fetch destination
    wrapper.vm.fetchDestination("AGE");
    debounce(getCityList, 500);
    expect(getCityList).toBeCalled();
  });
  test("action reset state, filter, download", () => {
    const wrapper = mount(STTPaidUnpaidListV2);
    wrapper.vm.advancedFilterData.paymentStatus = { name: "", value: "" };
    wrapper.vm.advancedFilterData.processStatus = { name: "", value: "" };
    wrapper.vm.onResetFilter();
    expect(resetFilter).toBeCalled();
    expect(setSearch).toBeCalled();
    expect(fetchSTTPaidUnpaid).toBeCalled();
    wrapper.vm.onToggleShowFilter(true);
    expect(wrapper.vm.isShowFilter).toBe(true);
    // on Download
    wrapper.vm.onDownloadStt();
    expect(getDownloadStt).toBeCalled();
    wrapper.vm.processState("MOCK");
    expect(wrapper.vm.processState("MOCK")).toBe("Sudah Diproses");
  });
});
describe("Dashboard STT Paid Unpaid", () => {
  test("if mounted/created, call get init stt paid unpaid", () => {
    const wrapper = mount(RootSTTPaidUnpaid);
    expect(initSTTPaidUnpaid).toBeCalled();
    expect(wrapper.vm.version).toBeTruthy();
  });
});
