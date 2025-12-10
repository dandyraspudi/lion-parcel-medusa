/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import TabPosFavorite from "@/app/ui/views/pos-favorite/index.vue";
import OutstandingMemberTabs from "@/app/ui/views/pos-favorite/outstanding-member-tab/index.vue";
import MemberTabs from "@/app/ui/views/pos-favorite/member-tab/index.vue";
import DefaultSetting from "@/app/ui/views/pos-favorite/member-tab/components/default-setting.vue"
import EditDiscount from "@/app/ui/views/pos-favorite/member-tab/components/edit-discount.vue"
import {
  editDefaultDiscount,
  editMemberDiscount,
  fetchListPosFavoriteSubscriber,
  fetchListPosFavoriteSubscriberOutstanding,
  getDetailDefaultDiscount,
  initFetchPosFavoriteSubscriber,
  initFetchPosFavoriteSubscriberOutstanding,
  initPagination,
  setDiscount,
  setFilterStatus,
  setIndexMembers,
  setSearch,
  setShowModal,
  setShowModalSuccess,
  setSuccessEditDefaultDiscount
} from "../../mocks/controllers/pos-favourite-controller";
import { PosFavoriteController } from "@/app/ui/controllers/PosFavoriteController";
import { PosFavoriteSubscriberListData, PosFavouriteDefaultDiscount } from "@/domain/entities/PosFavorite";

describe("Test POS Favorite Tab", () => {
  it("should render tab outstanding & member", () => {
    const wrapper = shallowMount(TabPosFavorite);
    wrapper.vm.changeTabs("member");
    expect(wrapper.text()).toContain("Member");
    expect(wrapper.text()).toContain("Tagihan Member");
  });
});

describe("Test Tab Member Page", () => {
  it("should call fetch when mounted", () => {
    const wrapper = mount(MemberTabs);
    wrapper.vm.fetchListPosFavoriteSubscriber();
    expect(initFetchPosFavoriteSubscriber).toBeCalled();
    expect(fetchListPosFavoriteSubscriber).toBeCalled();
  });
  it("should render data list", () => {
    PosFavoriteController.posFavoriteSubscriber.data = [
      {
        customerId: 0,
        fullname: "mockFullName",
        phoneNumber: "mockPhoneNumber",
        discount: 0,
        spending: 0
      }
    ];
    const wrapper = mount(MemberTabs);
    expect(wrapper.text()).toContain("mockFullName");
  });
  it("should open modal edit", () => {
    const wrapper = mount(MemberTabs);
    wrapper.vm.setModalShow({ discount: 0 }, 0);
    expect(setShowModal).toBeCalled();
    expect(setIndexMembers).toBeCalled();
    expect(setDiscount).toBeCalled();
    wrapper.vm.setCloseModalShow(false);

    wrapper.vm.setUpdateDefaultSetting(true);
    expect(wrapper.vm.isUpdateDefaultSetting).toBe(true);
  });
  test("filter search", () => {
    const wrapper = mount(MemberTabs);
    wrapper.vm.onSearch("mock");
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchListPosFavoriteSubscriber).toBeCalled();
  });
});

describe("Test Tab Outstanding Member Page", () => {
  it("should call fetch when mounted", () => {
    const wrapper = mount(OutstandingMemberTabs);
    wrapper.vm.onRequest();
    expect(fetchListPosFavoriteSubscriberOutstanding).toBeCalled();
    expect(initFetchPosFavoriteSubscriberOutstanding).toBeCalled();
  });
  it("should render data list", () => {
    PosFavoriteController.posFavoriteSubscriberOutstanding.data = [
      {
        invoiceId: "mockInvoice",
        createdAt: "2022-05-01",
        totalInvoice: 1,
        statusInvoice: "paid",
        totalStt: 1,
        customerName: "mockCustomerName",
        customerAddress: "mockCustomerAddress",
        customerPhoneNumber: "mockPhoneNumber"
      },
      {
        invoiceId: "mockInvoice1",
        createdAt: "2022-05-01",
        totalInvoice: 1,
        statusInvoice: "unpaid",
        totalStt: 1,
        customerName: "mockCustomerName",
        customerAddress: "mockCustomerAddress",
        customerPhoneNumber: "mockPhoneNumber"
      }
    ];

    const wrapper = mount(OutstandingMemberTabs);
    expect(wrapper.text()).toContain("mockInvoice");
    expect(wrapper.text()).toContain("mockInvoice1");
    expect(wrapper.text()).toContain("paid");
    expect(wrapper.text()).toContain("unpaid");
  });
  test("filter status & search", () => {
    const wrapper = mount(OutstandingMemberTabs);
    wrapper.vm.onOpenInvoiceStatusSelect();
    wrapper.vm.onSelectInvoiceStatus("", "");
    expect(setFilterStatus).toBeCalled();
    expect(initPagination).toBeCalled();
    expect(fetchListPosFavoriteSubscriberOutstanding).toBeCalled();
    wrapper.vm.onCloseInvoiceStatusSelect();

    wrapper.vm.onSearch("mock");
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(initPagination).toBeCalled();
    expect(fetchListPosFavoriteSubscriberOutstanding).toBeCalled();
  });
});

describe('test default setting member tab', () => {
  let wrapper: VueWrapper<any>;
  const mockOnClose = jest.fn()
  const mockProps = {
    modelValue: true,
    onClose: () => mockOnClose()
  }
  const factory = () => mount(DefaultSetting, {
    props: mockProps
  })
  beforeEach(() => {
    wrapper = factory()
  });
  afterEach(() => {
    wrapper.unmount();
  });

  PosFavoriteController.detailDefaultDiscount = new PosFavouriteDefaultDiscount(1, "", "");
  it("should render default setting", () => {
    expect(wrapper.vm.quantiferList).toBeDefined()
    expect(wrapper.vm.isDisabled).toBeFalsy()
    expect(getDetailDefaultDiscount).toHaveBeenCalled()
  })

  it("should open and close popup confirmation", () => {
    wrapper.vm.onConfirm()
    expect(wrapper.vm.isConfirmation).toBeTruthy()
    wrapper.vm.onCloseConfirmation()
    expect(wrapper.vm.isConfirmation).toBeFalsy()
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined()
  })

  it("should save", async () => {
    await wrapper.vm.onSave()
    expect(editDefaultDiscount).toHaveBeenCalled()
    expect(getDetailDefaultDiscount).toHaveBeenCalled()
  })

  it("should close update, close success, and go back", () => {
    wrapper.vm.onCloseSuccess()
    expect(setSuccessEditDefaultDiscount).toHaveBeenCalled()

    wrapper.vm.onCloseUpdate()
    expect(mockOnClose).toHaveBeenCalled()

    wrapper.vm.onBack()
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined()
  })
})

describe('test edit discount', () => {
  let wrapper: VueWrapper<any>;
  const mockOnClose = jest.fn()
  const mockProps = {
    ModalShow: true,
    isLoading: false,
    onClose: () => mockOnClose()
  }
  const factory = () => mount(EditDiscount, {
    props: mockProps
  })
  beforeEach(() => {
    wrapper = factory()
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should input discount", () => {
    wrapper.vm.inputDiscount(1)
    expect(setDiscount).toHaveBeenCalled()
  })

  it("should edit member discount", async () => {
    await wrapper.vm._onEdit()
    expect(editMemberDiscount).toHaveBeenCalled()

    PosFavoriteController.editMemberDiscount = jest.fn().mockResolvedValue(true)
    wrapper = factory()
    wrapper.vm.discountValue[0].name = "Default"
    await wrapper.vm._onEdit()
    expect(fetchListPosFavoriteSubscriber).toHaveBeenCalled()
  })

  it("should open and close save", () => {
    wrapper.vm.onOpenSave()
    expect(wrapper.vm.openModal).toBeTruthy()

    wrapper.vm.onCloseSave()
    expect(wrapper.vm.openModal).toBeFalsy()
  })

  it("should open, handle, and cancel close", () => {
    wrapper.vm.onOpenClosePage({path: "mock"})
    expect(wrapper.vm.isEditTerminated).toBeTruthy()
    expect(wrapper.vm.newPath).toBe("mock")

    wrapper.vm.handlerClose()
    expect(wrapper.vm.isEditTerminated).toBeFalsy()
    expect(wrapper.vm.answer).toBeTruthy()
    
    wrapper.vm.handlerCancelClose()
    expect(wrapper.vm.isEditTerminated).toBeFalsy()
    expect(wrapper.vm.answer).toBeFalsy()
  })

  it("should close success", () => {
    wrapper.vm.onCloseSuccess()
    expect(setShowModalSuccess).toHaveBeenCalled()
  })
})
