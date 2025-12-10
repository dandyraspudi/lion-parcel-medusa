const DexAssessmentControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/DexAssessmentController"
);
export const submitTicketDexAssesmentL1 = jest.fn();
export const getDexAssessmentList = jest.fn();
export const setNotificationTicket = jest.fn();
export const fetchData = jest.fn();
export const assignDexAssessment = jest.fn();
export const setStartDate = jest.fn();
export const setEndDate = jest.fn();
export const getDetailDexAssesmentL1 = jest.fn();
export const setSearch = jest.fn();
export const setFilterReasonCode = jest.fn();
export const setFirstPage = jest.fn();
export const setIsFirstLanding = jest.fn();
export const getSummaryTicketPercentageDisputeL2 = jest.fn();
export const setStatusDisputePartner = jest.fn();
export const getDexAssessmentSummaryOnly = jest.fn();
export const setDexAssessmentSummary = jest.fn();
export const getDexAssessmentListOnly = jest.fn();
export const setDexAssessmentList = jest.fn();
export const setDashboardCurrentTabActive = jest.fn();
export const getSummaryTicket = jest.fn();
export const getSummaryTicketPercentage = jest.fn();
export const getSummaryTicketBasedRangeTime = jest.fn();
export const getSummaryTopDex = jest.fn();
export const getSummaryFake = jest.fn();
export const getSummaryBacklog = jest.fn();
export const getSummaryAttempt = jest.fn();
export const getSummaryByReason = jest.fn();
export const getDownload = jest.fn();

jest.mock("@/app/ui/controllers/DexAssessmentController", () => ({
  DexAssessmentController: {
    ...DexAssessmentControllerOriginalState.DexAssessmentController,
    ...DexAssessmentControllerOriginalState.DexAssessmentController.store._state
      .data["dex-assessment"],
    getDexAssessmentList: () => getDexAssessmentList(),
    submitTicketDexAssesmentL1: () => submitTicketDexAssesmentL1(),
    setNotificationTicket: () => setNotificationTicket(),
    fetchData: () => fetchData(),
    assignDexAssessment: () => assignDexAssessment(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    getDetailDexAssesmentL1: () => getDetailDexAssesmentL1(),
    setSearch,
    setFilterReasonCode,
    setFirstPage,
    setIsFirstLanding,
    setStatusDisputePartner,
    getDexAssessmentSummaryOnly,
    setDexAssessmentSummary,
    getDexAssessmentListOnly,
    setDexAssessmentList,
    isConsole: true,
    dashboardTabs: [],
    setDashboardCurrentTabActive,
    getSummaryTicket,
    getSummaryTicketPercentage,
    getSummaryTopDex,
    getSummaryTicketBasedRangeTime,
    getSummaryFake,
    getSummaryBacklog,
    getSummaryAttempt,
    getSummaryByReason,
    getSummaryTicketPercentageDisputeL2,
    getDownload
  }
}));
