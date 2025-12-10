import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";
import TopupApprovalList from "@/app/ui/views/finance/topup-approval/index.vue";
import { TopupApprovalData } from "@/domain/entities/TopupApproval";
import { mount } from "@vue/test-utils";
import debounce from "lodash/debounce";
import {
  fetchTopupApprovalList,
  setAdvanceFilterData,
  setFirstPage,
  setShowDetail,
  getDetail
} from "../../../mocks/controllers/top-up-approval-controller";
import { _onGetListPartner } from "../../../mocks/controllers/client-controller";

let onChangeAdvancedFilter: any = jest.fn();
const onResetAdvancedFilter = jest.fn();

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

describe("Top Up Approval", () => {
  const factory = () => mount(TopupApprovalList);

  test("should call get list on mounted", () => {
    factory();
    expect(fetchTopupApprovalList).toBeCalled();
    expect(_onGetListPartner).toBeCalled();
  });

  test("should display data not found message", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });

  test("should display topup verification list", () => {
    TopupApprovalController.topupApprovalList.data = [
      new TopupApprovalData({
        tumId: 5,
        tumSenderBankName: "MOCK",
        tumSenderBankAccountName: "MOCK",
        tumSenderBankAccountNumber: "MOCK",
        tumRecepientBankName: "MOCK",
        tumRecepientBankAccountName: "MOCK",
        tumRecepientBankAccountNumber: "MOCK",
        tumAmount: 5,
        tumVerifiedAmount: 5,
        tumApprovedAmount: 5,
        tumStatus: "approved",
        tumRejectReason: "MOCK",
        tumFileOfProof: "MOCK",
        tumActorId: 5,
        tumActorType: "MOCK",
        tumActorName: "MOCK",
        tumActorCode: "MOCK",
        tumCreatedAt: "MOCK",
        tumCreatedBy: 5,
        tumCreatedName: "MOCK",
        tumUpdatedAt: "MOCK",
        tumUpdatedBy: "MOCK",
        tumVerificationBy: "MOCK",
        tumVerificationName: "MOCK",
        tumVerificationAt: "MOCK",
        tumApprovalBy: "MOCK",
        tumApprovalName: "MOCK",
        tumApprovalAt: "MOCK",
        genesisTransactionId: "MOCK"
      }),
      new TopupApprovalData(),
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("ID Transaksi Genesis");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Jumlah Terverifikasi");
  });

  test("should filter topup approval list", () => {
    TopupApprovalController.topupApprovalList.data[0].tumStatus = "rejected";
    const wrapper = factory();
    wrapper.vm.onOpenedAdvancedFilter(true);
    const event = {
      clientPartnerName: "MOCK",
      topupStatus: "MOCK",
      bankName: "MOCK",
      verificationTopupBy: "MOCK"
    };
    onChangeAdvancedFilter = wrapper.vm.onChangeAdvancedFilter(event);
    debounce(onChangeAdvancedFilter, 500);
    debounce(onResetAdvancedFilter, 500);
    expect(setAdvanceFilterData).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(fetchTopupApprovalList).toBeCalled();
  });

  test("should open & close detail popup", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow(new TopupApprovalData({ tumId: 5 }));
    expect(setShowDetail).toBeCalled();
    expect(getDetail).toBeCalled();
  });

  test("should convert color approved", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("approved");
    expect(wrapper.vm.convertColor("approved")).toBe("text-green-lp-200 bg-green-lp-300")
  });

  test("should convert color rejected", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("rejected");
    expect(wrapper.vm.convertColor("rejected")).toBe("text-red-lp-500 bg-red-lp-600")
  });

  test("should convert color verified", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("verified");
    expect(wrapper.vm.convertColor("verified")).toBe("text-yellow-lp-100 bg-yellow-lp-200")
  });
});
