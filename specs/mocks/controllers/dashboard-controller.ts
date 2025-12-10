import {
  CodDashboardDetailCourier,
  ListCourierPartnerCodDashboard,
  CourierPartnerCodDashboard
} from "@/domain/entities/Dashboard";
import { Pagination } from "@/domain/entities/Pagination";

export const getDashboardConsoleData = jest.fn();
export const getDashboarDetailList = jest.fn();
export const fetchDashboardDetailList = jest.fn();
export const onToDetail = jest.fn();
export const onDownloadXlsx = jest.fn();
export const setLoading = jest.fn();
export const setError = jest.fn();
export const setDashboardConsoleData = jest.fn();
export const onResetDashboardConsoleData = jest.fn();
export const setDashboardDetailData = jest.fn();
export const initTable = jest.fn();
export const setDashboarDetailList = jest.fn();
export const setResetDashboarDetailList = jest.fn();
export const setActiveMenuTabs = jest.fn();
export const resetFilterCorporateDashboard = jest.fn();
export const getCorporateDashboardLastSyncData = jest.fn().mockResolvedValue({ lastUpdatedAt: "2022-08-30T10:04:37+07:00" })
export const getReferralAffiliate = jest
  .fn()
  .mockResolvedValue({ affiliatelink: "mock", expiredAt: "2022-08-30T10:04:37+07:00" });
export const setFilterDateCodDashboard = jest.fn()
export const getSummaryDownload = jest.fn()
export const setPhoneNumberCourier = jest.fn()
export const getDetailCourierPartnerCodDashboard = jest.fn()
export const setSttDataCourierData = jest.fn()
export const getCourierDetailDownload = jest.fn()
export const setListCourierPartnerCodDashboard = jest.fn()
export const getListCourierPartnerCodDashboard = jest.fn()
export const searchListCourierPartnerCodDashboard = jest.fn()
export const setSearchListCourierPartnerCodDashboard = jest.fn()
export const fetchDetailCourierPartnerCodDashboard = jest.fn()
export const postCourierDailyDeposit = jest.fn()
export const getLastSyncCOD = jest.fn()
export const setLastSycnCODDashboard = jest.fn()
export const getCutOffConsoleOutgoingStt = jest.fn()
export const getListPosFollowUpDashboard = jest.fn()
export const setSorting = jest.fn()
export const setLoadingListCourierPartnerCodDashboard = jest.fn()
export const setErrorListCourierPartnerCodDashboard = jest.fn()
export const getCorporateDashboardDeliveryData = jest.fn().mockResolvedValue({
  totalClaimSubmitted: 0,
  totalClaimApproved: 0,
  totalClaimRejected: 0,
  totalClaimCompleted: 0,
  totalClaimMbg: 0,
  totalClaim: 0,
  distributionProduct: {
    regpack: 0,
    bigpack: 0,
    jagopack: 0,
    interpack: 0,
    onepack: 0,
    docupack: 0
  },
  deliveryPerRouteData: [
    {
      routeName: "",
      totalStt: 0,
      sttByProductType: [
        {
          productType: "",
          totalStt: 0
        }
      ]
    }
  ],
  performancePerRouteData: [
    {
      routeName: "",
      performance: 0,
      detailPerformance: [
        {
          productType: "",
          totalResi: 0
        }
      ]
    }
  ]
});
export const getCorporateDashboardDetailAreaBarChart = jest.fn().mockResolvedValue({
  totalResi: {
    series: [],
    categories: []
  }
});

export const getDetailCourierPerStatusCodDashboardData = jest.fn()

jest.mock("@/app/ui/controllers/DashboardController", () => ({
  DashboardController: {
    isLoading: false,
    error: "",
    dashboardDetailData: {
      status: "",
      title: "",
      total: 0,
      description: "",
      type: "",
    },
    dashboardConsoleData: [
      {
        title: "",
        description: "",
        totalStt: 0,
        key: "",
        icon: "",
        accountType: "",
        status: "",
        loading: false,
        error: false,
        type: "",
        detailTitle: "",
        total: 0,
        posCode: "",
        endpoint: "",
        fromOutside: ""
      }
    ],
    dashboardDetailList: {
      pagination: { page: 1, limit: 20, totalRecords: 20 },
      data: [],
    },
    activeMenuTabs: {
      main: "all-stt",
      child: "outgoing",
    },
    filterCorporateDashboard: {
      startDate: "",
      endDate: "",
      product: {
        name: "Semua Layanan",
        value: "all",
      },
      deliveryType: {
        name: "Semua Pengiriman",
        value: "all",
      },
      branch: { id: 0, name: "Semua Cabang", value: "all" },
    },
    detailCourierPartnerCodDashboard: new CodDashboardDetailCourier({
      courierPhone: "",
      courierName: "",
      courierId: 100,
      courierPartnerName: "",
      courierPartnerPhone: "",
      courierPartnerContactPhone: "",
      totalStt: 100,
      totalSttPod: 100,
      totalCollected: 100,
      totalOutstanding: 100,
      totalSttDexCollected: 100,
      totalSttDexOutstanding: 100,
      totalSttCodrejCollected: 100,
      totalSttCodrejOutstanding: 100,
      totalSttDel: 100,
      performanceSameDay: "",
      percentageSameDay: "",
      performanceDifferentDay: "",
      percentageDifferentDay: ""
    }),
    sttDataCourier: [],
    loadingListCourierPartnerCodDashboard: false,
    isErrorCourierPartner: false,
    errorListCourierPartnerCodDashboard: false,
    setActiveMenuTabs: () => setActiveMenuTabs(),
    getDashboardConsoleData: () => getDashboardConsoleData(),
    getDashboarDetailList: () => getDashboarDetailList(),
    fetchDashboardDetailList: () => fetchDashboardDetailList(),
    onToDetail: () => onToDetail(),
    onDownloadXlsx: () => onDownloadXlsx(),
    setLoading: () => setLoading(),
    setError: () => setError(),
    setDashboardConsoleData: () => setDashboardConsoleData(),
    onResetDashboardConsoleData: () => onResetDashboardConsoleData(),
    setDashboardDetailData: () => setDashboardDetailData(),
    initTable: () => initTable(),
    setDashboarDetailList: () => setDashboarDetailList(),
    setResetDashboarDetailList: () => setResetDashboarDetailList(),
    resetFilterCorporateDashboard: () => resetFilterCorporateDashboard(),
    getReferralAffiliate: () => getReferralAffiliate(),
    getCorporateDashboardLastSyncData: () => getCorporateDashboardLastSyncData(),
    setFilterDateCodDashboard: () => setFilterDateCodDashboard(),
    getSummaryDownload: () => getSummaryDownload(),
    setPhoneNumberCourier: () => setPhoneNumberCourier(),
    getDetailCourierPartnerCodDashboard: () => getDetailCourierPartnerCodDashboard(),
    setSttDataCourierData: () => setSttDataCourierData(),
    getCutOffConsoleOutgoingStt: () => getCutOffConsoleOutgoingStt(),
    getListPosFollowUpDashboard: () => getListPosFollowUpDashboard(),
    setSorting: () => setSorting(),
    getCourierDetailDownload: () => getCourierDetailDownload(),
    lastSyncCODDashboard: false,
    listCourierPartnerCodDashboard: new ListCourierPartnerCodDashboard({
      pagination: new Pagination(1, 10),
      data: [new CourierPartnerCodDashboard({
        courierId: "100",
        courierName: "Faridho",
        courierPhone: "089999",
        partnerId: 100,
        partnerName: "Bian",
        partnerPhone: "09888",
        partnerContactPhone: "098999",
        totalStt: 100,
        totalSttPodSameDay: 100,
        totalSttPodDifferentDay: 100,
        totalCollected: 100,
        totalOutstanding: 100,
        totalSttDexCollected: 100,
        totalSttDexOutstanding: 100,
        totalSttCodrejCollected: 100,
        totalSttCodrejOutstanding: 100,
        totalSttDel: 100
      })]
    }),
    setListCourierPartnerCodDashboard: () => setListCourierPartnerCodDashboard(),
    getListCourierPartnerCodDashboard: () => getListCourierPartnerCodDashboard(),
    searchListCourierPartnerCodDashboard: () => searchListCourierPartnerCodDashboard(),
    setSearchListCourierPartnerCodDashboard: () => setSearchListCourierPartnerCodDashboard(),
    fetchDetailCourierPartnerCodDashboard: () => fetchDetailCourierPartnerCodDashboard(),
    postCourierDailyDeposit: () => postCourierDailyDeposit(),
    getLastSyncCOD: () => getLastSyncCOD(),
    setLastSycnCODDashboard: () => setLastSycnCODDashboard(),
    getCorporateDashboardDeliveryData: () => getCorporateDashboardDeliveryData(),
    getCorporateDashboardDetailAreaBarChart: () => getCorporateDashboardDetailAreaBarChart(),
    getDetailCourierPerStatusCodDashboardData: () => getDetailCourierPerStatusCodDashboardData(),
    setLoadingListCourierPartnerCodDashboard: () => setLoadingListCourierPartnerCodDashboard(),
    setErrorListCourierPartnerCodDashboard: () => setErrorListCourierPartnerCodDashboard()
  },
}));
