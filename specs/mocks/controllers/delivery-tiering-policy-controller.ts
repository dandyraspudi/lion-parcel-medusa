import {
  DeliveryTieringPolicyData,
  DeliveryTieringPolicyEntities
} from "@/domain/entities/DeliveryTieringPolicy";
import { Pagination } from "@/domain/entities/Pagination";

export const editDtpol = jest.fn();
export const getList = jest.fn();
export const getDetail = jest.fn();
export const fetchList = jest.fn();
export const setSuccessEdit = jest.fn();
export const setListData = jest.fn();
export const setSearch = jest.fn();
export const setErrorCause = jest.fn();
export const setDetailData = jest.fn();
export const setLoading = jest.fn();
export const setEditDetailData = jest.fn();

jest.mock("@/app/ui/controllers/DeliveryTieringPolicyController", () => ({
  DeliveryTieringPolicyController: {
    editDtpol: () => editDtpol(),
    getList: () => getList(),
    getDetail: () => getDetail(),
    fetchList: () => fetchList(),
    setSuccessEdit: () => setSuccessEdit(),
    setListData: () => setListData(),
    setSearch: () => setSearch(),
    setErrorCause: () => setErrorCause(),
    setDetailData: () => setDetailData(),
    setLoading: () => setLoading(),
    setEditDetailData: () => setEditDetailData(),
    isLoading: false,
    isError: false,
    errorCause: "",
    isSuccessEdit: false,
    search: "",
    listData: new DeliveryTieringPolicyEntities(new Pagination(1, 10), []),
    detailData: new DeliveryTieringPolicyData(
      0,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      []
    ),
    editDetailData: new DeliveryTieringPolicyData(
      0,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      []
    ),
    form: {
      description: "mock",
      commissionCalculation: [
        {
          publishRateCommission: "0",
          shippingSurchargeCommission: "0",
          codCommission: "0"
        },
        {
          publishRateCommission: "0",
          shippingSurchargeCommission: "0",
          codCommission: "0"
        },
        {
          publishRateCommission: "0",
          shippingSurchargeCommission: "0",
          codCommission: "0"
        },
        {
          publishRateCommission: "0",
          shippingSurchargeCommission: "0",
          codCommission: "0"
        },
        {
          publishRateCommission: "0",
          shippingSurchargeCommission: "0",
          codCommission: "0"
        }
      ]
    }
  }
}));
