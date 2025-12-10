import { TopupApprovalData } from "@/domain/entities/TopupApproval";

export const fetchTopupApprovalList = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const setFirstPage = jest.fn();
export const setShowDetail = jest.fn();
export const getDetail = jest.fn();
export const getActorVerifiedList = jest.fn();
export const setSuccessApprove = jest.fn();
export const setSuccessReject = jest.fn();
export const setShowTopupApprovalForm = jest.fn();
export const setShowTopupRejectionForm = jest.fn();
export const approveTopupApproval = jest.fn();
export const rejectTopupApproval = jest.fn();

jest.mock("@/app/ui/controllers/TopupApprovalController", () => ({
  TopupApprovalController: {
    fetchTopupApprovalList: () => fetchTopupApprovalList(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    setFirstPage: () => setFirstPage(),
    setShowDetail: () => setShowDetail(),
    getDetail: () => getDetail(),
    getActorVerifiedList: () => getActorVerifiedList(),
    setSuccessApprove: () => setSuccessApprove(),
    setSuccessReject: () => setSuccessReject(),
    setShowTopupApprovalForm: () => setShowTopupApprovalForm(),
    setShowTopupRejectionForm: () => setShowTopupRejectionForm(),
    approveTopupApproval: () => approveTopupApproval(),
    rejectTopupApproval: () => rejectTopupApproval(),
    actorVerifiedList: [],
    advanceFilterData: {
      clientPartnerName: "",
      topupStatus: { name: "", value: "" },
      bankName: { name: "", value: "" },
      verificationTopupBy: { name: "", value: "" }
    },
    topupApprovalList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    isShowDetail: false,
    isLoading: false,
    errorCause: "",
    isLoadingDetail: false,
    errorCauseDetail: "",
    isErrorDetail: false,
    detailData: new TopupApprovalData({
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
      tumStatus: "MOCK",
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
    showTopupApprovalForm: false,
    isSuccessApprove: false,
    isLoadingApprove: false,
    isSuccessReject: false,
    isLoadingReject: false
  }
}));
