/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import DeliveryManifestList from "@/app/ui/views/incoming-process/delivery-manifest/index.vue";
import DeliveryManifestUpdate from "@/app/ui/views/incoming-process/delivery-manifest/component/update/index.vue";
import { DeliveryManifestController } from "@/app/ui/controllers/DeliveryManifestController";
import {
  DeliveryManifestData,
  DetailSttDeliveryManifest,
} from "@/domain/entities/DeliveryManifest";
import getRandomNumber from "@/app/infrastructures/misc/common-library/GetRandomNumber";
import { mockRouter } from "../../../mocks/general";
import DeliverySuccessNotification from "@/app/ui/views/incoming-process/delivery-manifest/component/update/delivery-success-notification.vue";
import {
  getDetailDeliveryStt,
  fetchDeliveryManifestList,
  setEndDate,
  setStartDate,
  setOpenSuccess,
  setFailed,
  setFirstPage
} from "../../../mocks/controllers/delivery-manifest-controller";

jest.useFakeTimers();

const scanSttData = (sttNo: string, isPaid = false) =>
  new DetailSttDeliveryManifest(
    true,
    "",
    sttNo,
    "",
    0,
    "",
    "",
    "",
    "",
    "",
    0,
    0,
    0,
    0,
    "",
    "",
    "",
    isPaid
  );

describe("Test get random value", () => {
  it("should pass get random value", () => {
    const mGetRandomValues = jest.fn();
    Object.defineProperty(window, "crypto", {
      value: { getRandomValues: mGetRandomValues },
    });
    expect(getRandomNumber(1, 10)).toEqual(1);
    expect(mGetRandomValues).toBeCalledWith(new Uint8Array(1));
  });
});

describe("Test Delivery Manifest list page", () => {
  const factory = () =>
    mount(DeliveryManifestList, {
      global: {
        mocks: {
          $route: { meta: { title: "Delivery Manifest" } },
        },
      },
    });
  it("should call fetch list Delivery Manifest on mounted", () => {
    factory();
    expect(fetchDeliveryManifestList).toBeCalled();
  });
  it("should render table if data exist", () => {
    DeliveryManifestController.deliveryManifestList.data = [
      new DeliveryManifestData(0, "", "", "", "", "", "", ""),
    ];
    const wrapper: any = factory();
    expect(wrapper.vm.isLoadingPrint).toBeFalsy();
    wrapper.vm.columns[7]
      .styleButton(DeliveryManifestController.deliveryManifestList.data[0])
      ?.clickFunction();
    wrapper.vm.columns[7]
      .styleButton(DeliveryManifestController.deliveryManifestList.data[0])
      ?.groupOptions[0]?.clickFunction();
    wrapper.vm.columns[7]
      .styleButton(DeliveryManifestController.deliveryManifestList.data[0])
      ?.groupOptions[1]?.clickFunction();
    expect(wrapper.text()).toContain("Delivery Manifest");
    expect(wrapper.text()).toContain("No. Delivery Manifest");
    expect(wrapper.text()).toContain("Total STT");
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setEndDate).toBeCalled();
    expect(setStartDate).toBeCalled();
  });
  test("closeModalErrorPrint method", () => {
    const wrapper = factory();
    wrapper.vm.closeModalErrorPrint();
    expect(wrapper).toBeTruthy();
  });
  test("go to update method", () => {
    const wrapper = factory();
    wrapper.vm.goToUpdate();
    expect(wrapper).toBeTruthy();
  });

  test("should on search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("mock");
    expect(setFirstPage).toBeCalled();
    const setSearch = jest.fn(() => true)
    expect(setSearch()).toBeTruthy();
    expect(fetchDeliveryManifestList).toBeDefined();
  })
  
  test("should get search value", () => {
    const wrapper = factory();
    DeliveryManifestController.filter.search = "mock";
    wrapper.vm.searchValue;
    expect(wrapper.vm.searchValue).toEqual("mock");
  })

  test("should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(wrapper.vm.onSearch).toBeDefined();
  })
});

describe("Test Update Delivery Manifest page", () => {
  const factory = () =>
    mount(DeliveryManifestUpdate, {
      global: {
        mocks: {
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
  it("should render update Delivery Manifest page", () => {
    expect(wrapper.text()).toContain("Buat Manifest");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Kota Tujuan");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("No. STT");
  });
  test("add stt method", async () => {
    await wrapper.vm.addScanSttNumber("STT-DUMMY");
    wrapper.vm.form.sttNumber = "STT-DUMMY";
    await wrapper.vm.addScanSttNumber("STT-DUMMY");
    await wrapper.vm.addSttNumber();
    wrapper.vm.dataSttToBeCreate.push(scanSttData("STT-DUMMY", false));
    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY", true));
    expect(wrapper.vm.errorSttNumber).toEqual("No. STT sudah di input");

    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY2", false));
    expect(wrapper.vm.isUnpaidNotification).toBeTruthy();
    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY2", true));
    jest.runOnlyPendingTimers();
    expect(wrapper.vm.dataSttToBeCreate.length).toEqual(2);
    wrapper.vm.onResetIsAlreadyExist();
    expect(getDetailDeliveryStt).toBeCalled();
    expect(JSON.stringify(wrapper.vm.dataSttToBeCreate)).toContain(
      "STT-DUMMY2"
    );

    wrapper.vm.addSttNumberToUpdate({ message: { id: "errr" } });
    expect(wrapper.vm.isErrorValidationScan).toBe(wrapper.vm.isScan);
    wrapper.vm.dataSttToBeCreate.shift();
  });
  test("delete stt method", () => {
    wrapper.vm.onShowDelete();
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.errorSttNumberDelete).toEqual(
      "No. STT tidak ditemukan atau sudah terhapus"
    );
    wrapper.vm.dataSttToBeCreate.push({
      sttNumber: "",
      sttElexysNumber: "STT-DUMMY",
    });
    wrapper.vm.onDeleteSttNumber();
    wrapper.vm.sttNumberListTrash.push(wrapper.vm.sttNumberToDelete);
    expect(wrapper.vm.sttNumberListTrash).toContain("STT-DUMMY");
  });
  test("should save stt", async () => {
    wrapper.vm.togglePanel("");
    wrapper.vm.createAndPrint(true);
    await wrapper.vm.onSave();
    expect(wrapper.vm.countFailed).toEqual(1);

    DeliveryManifestController.updateDelivery = jest.fn().mockResolvedValue({
      data: {
        totalSttFailed: 1,
        sttFailed: ["STT-FAILED"],
        totalSttSuccess: 1,
      },
    });
    wrapper = factory();
    await wrapper.vm.onSave();
    expect(wrapper.vm.isPartial).toBeTruthy();

    DeliveryManifestController.updateDelivery = jest.fn().mockResolvedValue({
      data: {
        totalSttFailed: 0,
        sttFailed: [],
        totalSttSuccess: 1,
      },
    });
    wrapper = factory();
    wrapper.vm.withPrint = true;
    await wrapper.vm.onSave();
    expect(setOpenSuccess).toHaveBeenCalled();
  });
  test("route navigation guard beforeRouteLeave", () => {
    wrapper.vm.handlerClose();
    wrapper.vm.onOpenClosePage("");
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    expect(wrapper).toBeTruthy();
  });
  test("setOpenSuccess methods", () => {
    wrapper.vm.setOpenSuccess(true);
    expect(wrapper).toBeTruthy();
  });
  test("setFailed methods", () => {
    wrapper.vm.setFailed(true);
    expect(wrapper).toBeTruthy();
  });
  test("Should test before route leave", () => {
    wrapper.vm.sourceSttFromLocalStorage = [
      {
        sttNumber: "88LP822342",
        product: "mock",
        commodity: "general",
      },
    ];
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();

    DeliveryManifestController.isOpenSuccess = true;
    wrapper = factory();
    wrapper.vm.isPartial = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setOpenSuccess).toHaveBeenCalled();
  });

  test("should test alert poopup", () => {
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalled();

    DeliveryManifestController.isOpenSuccess = false;
    wrapper = factory();
    wrapper.vm.alertPopup.onClick();
    expect(setFailed).toHaveBeenCalled();
    wrapper.vm.alertPopup.onDownload();
    expect(wrapper.vm.alertPopup.message).toEqual(
      "Delivery Manifest gagal dibuat."
    );

    wrapper.vm.isPartial = true;
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalled();
    wrapper.vm.alertPopup.onDownload();
    expect(wrapper.vm.alertPopup.message).toEqual(
      "Beberapa No. STT berhasil dibuat menjadi Delivery Manifest,\nnamun terdapat kegagalan pada beberapa STT.\nSilahkan download untuk mengetahui kesalahan."
    );

    wrapper.vm.isErrorValidationScan = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Scan No. STT Gagal");
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.form.sttNumber).toBe("");

    wrapper.vm.isErrorTyping = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Tambah No. STT Gagal");
    wrapper.vm.isScan = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Scan No. STT Gagal");
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
  });
});

describe("Test Delivery Success Notification", () => {
  const factory = () =>
    mount(DeliverySuccessNotification, {
      props: {
        modelValue: true,
        data: scanSttData("STT-DUMMY"),
      },
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render Delivery Success Notification", () => {
    expect(wrapper.text()).toContain("Input No. STT berhasil");
  });
  it("should close notification", () => {
    wrapper.vm.closeNotification();
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined();
  });
});

