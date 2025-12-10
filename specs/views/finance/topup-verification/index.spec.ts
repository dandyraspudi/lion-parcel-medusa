/* eslint-disable @typescript-eslint/camelcase */
import TopUpVerificationList from "@/app/ui/views/finance/topup-verification/index.vue";
import Filter from "@/app/ui/views/finance/topup-verification/components/topup-verification-list-filter.vue";
import TopupVerify from "@/app/ui/views/finance/topup-verification/topup-verification-verify/index.vue";
import TopupVerifyPopup from "@/app/ui/views/finance/topup-verification/topup-verification-verify/topup-verify-pop-up.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";
import { TopUpVerificationListData } from "@/domain/entities/TopupVerification";
import debounce from "lodash/debounce";
import {
  initDataTable,
  setAdvancedFilter,
  getTopUpVerificationList,
  verifyTopUpVerification
} from "../../../mocks/controllers/top-up-verification-controller";
import { fetchListPartnerOptions } from "../../../mocks/controllers/partner-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsPermissionTopUpVerification } from "@/feature-flags/flags-permission-topup-verification";
import { Flag } from "rox-browser";

let props;
let onChangeAdvancedFilter: any = jest.fn();
const onResetAdvancedFilter = jest.fn();
let fetchPartnerList: any = jest.fn();

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

describe("Top Up Verification", () => {
  const factory = () => mount(TopUpVerificationList);

  const setDataStatus = (status: string []) => {
    for(let i = 0; i < status.length; i++) {
      TopUpVerificationController.topUpVerificationList.data[0].status = status[i];
      factory();
    }
  };

  test("should call get list on mounted", () => {
    factory();
    expect(initDataTable).toBeCalled();
  });

  test("should display data not found message", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });

  test("should display topup verification list", () => {
    TopUpVerificationController.topUpVerificationList.data = [
      new TopUpVerificationListData({
        id: "MOCK",
        genesisTransactionId: "MOCK",
        partnerName: "MOCK",
        status: "MOCK",
        requestAmount: 0,
        verificationAmount: 0,
        approvalAmount: 0,
        bankNameSender: "MOCK",
        accountNameSender: "MOCK",
        accountNumberSender: "MOCK",
        bankNameReceiver: "MOCK",
        accountNameReceiver: "MOCK",
        accountNumberReceiver: "MOCK",
        approvalDate: new Date().toISOString(),
        approvalBy: "MOCK",
        transactionDate: new Date().toISOString(),
        transactionBy: "MOCK",
        verificationDate: new Date().toISOString(),
        verificationBy: "MOCK",
        note: "MOCK"
      })
    ];
    const wrapper = factory();
    setDataStatus(["pending", "verified", "verification rejected", "rejected", "approved"]);
    expect(wrapper.text()).toContain("ID Transaksi Genesis");
    expect(wrapper.text()).toContain("Jumlah Permintaan");
    expect(wrapper.text()).toContain("Tanggal Diverifikasi");
  });

  test("should filter topup verification list", () => {
    const wrapper = factory();
    wrapper.vm.onOpenedAdvancedFilter(true);
    onChangeAdvancedFilter = wrapper.vm.onChangeAdvancedFilter({
      partner: "MOCK",
      status: "MOCK",
      bank: "MOCK",
      verifiedBy: "MOCK"
    });
    debounce(onChangeAdvancedFilter, 500);
    debounce(onResetAdvancedFilter, 500);
    expect(setAdvancedFilter).toBeCalled();
    expect(getTopUpVerificationList).toBeCalled();
  });

  test("should open & close detail popup", () => {
    const wrapper = factory();
    wrapper.vm.onOpenTopUpVerify("verify");
    wrapper.vm.handleCancelTopUpVerify();
    expect(wrapper).toBeTruthy();
  });

  test("should call function in advanced filter", () => {
    props = {
      modelValue: {
        status: "",
        partner: "",
        verifiedBy: "",
        bank: ""
      }
    };

    const wrapper = mount(Filter, {
      propsData: {
        modelValue: props
      }
    });

    fetchPartnerList = wrapper.vm.fetchPartnerList("MOCK");
    debounce(fetchPartnerList, 500);
    expect(fetchListPartnerOptions).toBeCalled();
    wrapper.vm.resetFilter();
    wrapper.vm.onChange();
    wrapper.vm.onSelectTopUpStatus("mock", "mock");
    wrapper.vm.onSelectPartner({ name: "", value: "" });
    wrapper.vm.onOpenSelectBank();
    wrapper.vm.onCloseSelectBank();
    wrapper.vm.onSelectBank("mock", "mock");
    wrapper.vm.onOpenSelectVerifier();
    wrapper.vm.onCloseSelectVerifier();
    wrapper.vm.onSelectVerifier("mock", "mock");
    expect(wrapper).toBeTruthy();
  });

  test("should able open & close popup verification", () => {
    props = { formType: "verify", modelValue: true, id: 1 };
    mount(TopupVerify, {
      propsData: props
    });
    const wrapper = mount(TopupVerifyPopup, {
      propsData: {
        id: props.id,
        isShow: true
      }
    });

    wrapper.vm.onTopUpVerificationConfirmation();
    wrapper.vm.saveVerifyTopUp();
    expect(verifyTopUpVerification).toBeCalled();
    TopUpVerificationController.verifyTopUpVerification = jest.fn().mockResolvedValue({message: "server"});
    wrapper.vm.saveVerifyTopUp();
    TopUpVerificationController.verifyTopUpVerification = jest.fn().mockResolvedValue({success: false});
    wrapper.vm.saveVerifyTopUp();
    wrapper.vm.closeModalError();
    wrapper.vm.closeModalSuccess();
    expect(wrapper).toBeTruthy();
  });

  it("should set isAbleToRejectOrVerify", () => {
    TopUpVerificationController.topUpVerificationDetail.status = "pending";
    FlagsPermissionTopUpVerification.permission_topup_verification_verify = new Flag(true)
    AccountController.accountData.role_type = "admin_finance_verify";
    const wrapper = factory();
    expect(wrapper.vm.isAbleToRejectOrVerify).toBeTruthy();
  })

  it("should click row", async () => {
    const wrapper = shallowMount(TopUpVerificationList);
    await wrapper.find("table-stub").trigger("click");
    expect(wrapper.vm.dialogTopUpVerificationDetail).toBeTruthy();
  })
});
