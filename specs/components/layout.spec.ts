import { shallowMount } from "@vue/test-utils";
import Layout from "@/app/ui/layout/index.vue";
import { onMessageFirebase } from "../mocks/controllers/firebase-controller";
import { updateLastReadCargo } from "../mocks/controllers/cargo-controller";
import { mount, VueWrapper } from "@vue/test-utils";
import { setIsCollapseSidebar } from "../mocks/controllers/account-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { getAllNotifications } from "../mocks/controllers/balance-minus-penalty-controller";
import { FirebaseController } from "@/app/ui/controllers/FirebaseController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  closeErrorMessage,
  closeResponseModal,
  setSnackbar,
} from "../mocks/controllers/main-app-controller";
import {
  ErrorMessageEntities,
  ModalMessageEntities,
} from "@/domain/entities/MainApp";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { formatDate } from "@/app/infrastructures/misc/Utils";

describe("Test Layout", () => {
  test("should render Layout", () => {
    const factory = () =>
      shallowMount(Layout, {
        global: {
          mocks: {
            $toast: {
              add: jest.fn(),
            },
            $t: jest.fn()
          },
        },
      });
    const wrapper = factory();
    expect(onMessageFirebase).toBeCalled();
    expect(updateLastReadCargo).toBeDefined();
    expect(wrapper).toBeTruthy();
  });
});

describe("Layout Component Test for Medusa", () => {
  document.addEventListener.call = jest.fn((window, key, callback) => {
    const mockEvent = {
      ctrlKey: true,
      shiftKey: true,
      keyCode: 74,
      preventDefault: jest.fn(),
    };
    callback(mockEvent);
  }) as any;
  const mockPayloadFirebaseMessage = {
    data: {
      status: "failed",
    },
  };
  let wrapper: VueWrapper<any>;
  const mockToast = {
    add: jest.fn(),
  };
  const factory = () =>
    mount(Layout, {
      global: {
        mocks: {
          $toast: mockToast,
          $t: jest.fn()
        },
      },
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should mounted successfully", () => {
    FirebaseController.onMessageFirebase = jest.fn((callback) =>
      callback(mockPayloadFirebaseMessage)
    );

    wrapper.vm.loadingModal = false;
    wrapper.vm.openCollapseSidebar();
    expect(setIsCollapseSidebar).toHaveBeenCalled();
    wrapper.vm.toDashboard();
  });

  it("should return message firebase notification success", () => {
    mockPayloadFirebaseMessage.data.status = "success";
    const payload = {
      data: {
        destination_city_code: "CGK",
        destination_city_name: "Jakarta",
        status: "success",
        cargo_no: "LP12345678910"
      },
    };
    wrapper.vm.messageFirebaseNotification(payload);
    expect(wrapper.vm.messageFirebaseNotification(payload)).toBe(
      "<b>No. Kargo LP12345678910</b> Berhasil Booking kargo ke <b>CGK - Jakarta</b>"
    );
  });

  it("should return message firebase notification failed", () => {
    const payload = {
      data: {
        destination_city_code: "CGK",
        destination_city_name: "Jakarta",
        status: "failed",
        reason_failed: "Broken",
        cargo_no: "LP12345678910"
      },
    };
    wrapper.vm.messageFirebaseNotification(payload);
    expect(wrapper.vm.messageFirebaseNotification(payload)).toBe(
      "<b>No. Kargo LP12345678910</b> Gagal Booking karena <b>Broken</b>"
    );
  });

  it("should call get all notifications", async () => {
    AccountController.accountData = new AccountEntities({
      account_type: "partner",
      account_type_detail: new AccountTypeDetail({
        type: "pos",
        isCodDelivery: true,
      }),
    });
    BalanceController.balanceData.walletBalance = -10000;
    wrapper = factory();
    await wrapper.vm.getBalanceMinus();
    expect(getAllNotifications).toHaveBeenCalled();
  });

  it("should define multi snack bar for console", () => {
    AccountController.accountData.account_type_detail.type = "console";
    const account = "console";
    wrapper.vm.defineMultipleSnackBar();
    const detailAccount: any = {
      console: {
        title: "Notifikasi Kargo",
        isClickable: true,
      },
      pos: {
        title: "Notifikasi Topup Saldo",
        isClickable: false,
      },
    };
    const title = detailAccount[account].title ? "Notifikasi Kargo" : "";
    const isClickable = !!detailAccount[account].isClickable;
    expect(wrapper.vm.detailMultipleSnackBar.title).toBe(title);
    expect(wrapper.vm.detailMultipleSnackBar.isClickable).toBe(isClickable);
  });

  it("should define multi snack bar for pos", () => {
    AccountController.accountData.account_type_detail.type = "pos";
    const account = "pos";
    wrapper.vm.defineMultipleSnackBar();
    const detailAccount: any = {
      console: {
        title: "Notifikasi Kargo",
        isClickable: true,
      },
      pos: {
        title: "Notifikasi Topup Saldo",
        isClickable: false,
      },
    };
    const title = detailAccount[account].title ? "Notifikasi Topup Saldo" : "";
    const isClickable = !!detailAccount[account].isClickable;
    expect(wrapper.vm.detailMultipleSnackBar.title).toBe(title);
    expect(wrapper.vm.detailMultipleSnackBar.isClickable).toBe(isClickable);
  });

  it("should test error modal", () => {
    const mockOnTryAgain = jest.fn();
    const mockError = new ErrorMessageEntities({
      buttonSuccessText: "Ok",
      onClose: jest.fn(),
    });
    MainAppController.errorMessageModal = true;
    MainAppController.errorMessageEntities = mockError;
    wrapper.vm.closeErrorModal();
    expect(closeErrorMessage).toHaveBeenCalled();
    wrapper.vm.errorOnSubmit();
    expect(closeErrorMessage).toHaveBeenCalled();

    mockError.onTryAgain = mockOnTryAgain;
    wrapper = factory();
    wrapper.vm.closeErrorModal();
    expect(closeErrorMessage).toHaveBeenCalled();
    wrapper.vm.errorOnSubmit();
    expect(mockOnTryAgain).toHaveBeenCalled();
  });

  it("should test response modal", () => {
    MainAppController.messageEntities = new ModalMessageEntities({
      title: "mock",
    });
    expect(wrapper.vm.messageEntities.title).toEqual("mock");
    wrapper.vm.setConfirmResponseModal();
    expect(closeResponseModal).toHaveBeenCalled();
  });

  it("should toggle snackbar", () => {
    wrapper.vm.toggleSnackbar(true);
    expect(setSnackbar).toHaveBeenCalled();
  });
});

describe("Should test detail layout", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(DetailLayout);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render detail layout", () => {
    expect(wrapper).toBeDefined();
  });

  it("should set scroll percent", () => {
    wrapper.vm.onScroll({
      target: {
        scrollTop: 100,
        scrollHeight: 150,
        offsetHeight: 50,
      },
    });
    expect(wrapper.vm.scrollPercent).toBe(100);
  });

  it("should format date", () => {
    expect(wrapper.vm.formatDate("")).toBe("")
    expect(wrapper.vm.formatDate(new Date("2023-07-18T11:13:48.294Z").toISOString())).toBe(formatDate(new Date("2023-07-18T11:13:48.294Z").toISOString()))
  });

  it("should leave page", () => {
    wrapper.vm.onSubmitLeavePage();
    expect(wrapper.emitted()["update:leavePageConfirmation"]).toBeDefined();
    expect(wrapper.emitted()["leave-page"]).toBeDefined();

    wrapper.vm.onCloseLeavePage();
    expect(wrapper.emitted()["update:leavePageConfirmation"]).toBeDefined();
  });
});

