import { shallowMount, VueWrapper } from "@vue/test-utils";
import Sidebar from "@/app/ui/components/sidebar/index.vue";
import * as constant from "@/app/infrastructures/misc/Constants";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { setIsCollapseSidebar } from "../mocks/controllers/account-controller";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { AccountStatus } from "@/domain/entities/Account";

describe("Sidebar Component Test for Medusa", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    shallowMount(Sidebar, {
      global: {
        stubs: {
          ToggleV2: true,
        },
      },
    });
  beforeEach(() => {
    Object.defineProperty(constant, "IS_SENDER_ACCOUNT", {
      value: false,
    });
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should mounted successfully", () => {
    expect(wrapper).toBeTruthy();
    wrapper.vm.getData();
    expect(wrapper.vm.isShowBalance).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isLoadingAuth).toBeDefined();
    expect(wrapper.vm.errorCauseLogout).toBeDefined();
    expect(wrapper.vm.allData).toBeDefined();
    expect(wrapper.vm.unreadData).toBeDefined();
    expect(wrapper.vm.isNotificationsExist).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.codIncomePriceView).toBeDefined();
    expect(wrapper.vm.accountType).toBeDefined();
    expect(wrapper.vm.accountTypeDetail).toBeDefined();
    expect(wrapper.vm.clientAccount).toBeDefined();
    expect(wrapper.vm.isLargeScreen).toBeDefined();
    expect(wrapper.vm.currentProgress).toBeDefined();
    expect(wrapper.vm.currentBonus).toBeUndefined();
    expect(wrapper.vm.listBonusKomisi).toBeDefined();
    expect(wrapper.vm.isProgressiveCommissionAvailable).toBeDefined();
    expect(wrapper.vm.lengthAllKomisi).toBeDefined();
    expect(wrapper.vm.findNextKomisi).toBeDefined();
    expect(wrapper.vm.isNextKomisiAvaible).toBeDefined();
    expect(wrapper.vm.nextBonus).toBeDefined();
    expect(wrapper.vm.calculateDifference).toBeDefined();
    expect(wrapper.vm.pusatResolusiPillText).toBeDefined();
    expect(wrapper.vm.localStorageIsOpenPusatResolusi).toBeDefined();
  });
  test("function show hide collapse menu", () => {
    wrapper.vm.openCollapse();
    expect(wrapper.vm.isOpen).toBeFalsy();
    wrapper.vm.openChildren(1, "");
    expect(wrapper.vm.isOpen).toBeTruthy();
    expect(wrapper.vm.now).toBe(1);
    wrapper.vm.onCloseMenu(1);
    expect(wrapper.vm.isOpen).toBeFalsy();
    expect(wrapper.vm.now).toBe(0);
    wrapper.vm.onClose();
    expect(wrapper.vm.isOpenModal).toBeFalsy();
  });
  test("navigation function", () => {
    window.screen = {
      ...window.screen,
      height: 768,
    };
    wrapper.vm.toMenu("/mock", "mock", "mock");
    wrapper.vm.onMobileSidebar();

    window.screen = {
      ...window.screen,
      height: 425,
    };
    wrapper.vm.toMenu("/mock", "", "");
    wrapper.vm.onMobileSidebar();
    expect(setIsCollapseSidebar).toHaveBeenCalled();

    expect(wrapper.vm.isOpen).toBeFalsy();
    wrapper.vm.toAccount();
    wrapper.vm.goDetail(0);
    wrapper.vm.gotoBalance();
    wrapper.vm.gotoCodIncome();
    wrapper.vm.goAllNotification();
    wrapper.vm.goToDetailBonusKomisi();
    wrapper.vm.clickOutside();
    expect(wrapper).toBeTruthy();
  });
  test("logout function", () => {
    wrapper.vm.openModal();
    expect(wrapper.vm.isOpenModal).toBeTruthy();
    wrapper.vm.onSubmit();
    expect(wrapper.vm.isOpenModal).toBeFalsy();
    wrapper.vm.handleCloseError();
    expect(wrapper.vm.isOpenModal).toBeFalsy();
  });
  test("tooltip function", () => {
    wrapper.vm.openTooltip();
    expect(wrapper.vm.isOpenTooltip).toBeTruthy();
    wrapper.vm.closeTooltip();
    expect(wrapper.vm.isOpenTooltip).toBeFalsy();
  });
  test("notification function", () => {
    let countUnreadFormat = wrapper.vm.countUnread(300);
    expect(countUnreadFormat).toBe("99+");
    countUnreadFormat = wrapper.vm.countUnread(50);
    expect(countUnreadFormat).toBe(50);
    const initialName = wrapper.vm.initialNameNotification("Bian Syahid");
    expect(initialName.initial).toBe("BS");
    wrapper.vm.dateToTime("2022-01-01");
    wrapper.vm.onOpenNotification();
    expect(wrapper.vm.isOpenNotification).toBeTruthy();
    wrapper.vm.onCloseNotification();
    expect(wrapper.vm.isOpenNotification).toBeFalsy();
    const firstCapital = wrapper.vm.firstCapitalize("mock");
    expect(firstCapital).toBe("Mock");
  });
  test("OCBC", () => {
    wrapper.vm.toggleOcbcDialog(true);
    expect(wrapper.vm.ocbcDialogModelValue).toBeTruthy();
  });

  test("Customer Service", () => {
    // logo source
    AccountController.accountData.account_type = "";
    AccountController.accountData.account_type_detail.type = "";
    wrapper = factory();
    expect(wrapper.vm.logoSource).toBe("");

    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "pos";
    wrapper = factory();
    expect(wrapper.vm.logoSource).toBe("pos");

    AccountController.accountData.account_type = "sender";
    wrapper = factory();
    expect(wrapper.vm.logoSource).toBe("sender");
    // end logo source

    // customer service
    AccountController.accountData.account_type = "customer-service";
    AccountController.getAccountStatus = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new AccountStatus({
          status: true,
        }),
      })
    );
    AccountController.accountStatus = new AccountStatus({
      status: true,
    });
    AccountController.postCsAccountLog = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper = factory();

    expect(wrapper.vm.isCustomerService).toBeTruthy();
    expect(wrapper.vm.statusAccount).toMatchObject(
      new AccountStatus({
        status: true,
      })
    );

    // logo source
    expect(wrapper.vm.logoSource).toBe("internal");

    wrapper.vm.onClickToggleStatus(true);

    AccountController.postCsAccountLog = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper.vm.onClickToggleStatus(false);
  });
});

describe("Sidebar Component Test for Sender Account", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    Object.defineProperty(constant, "IS_SENDER_ACCOUNT", {
      value: true,
    });
    wrapper = shallowMount(Sidebar);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should mounted successfully", () => {
    AccountController.isLoading = true;
    expect(wrapper).toBeTruthy();
  });
});
