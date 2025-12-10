import { AccountEntities } from "@/domain/entities/Account";
import {
  CustomProcessReasonList,
  ResponseUpdate,
  SttFailedDetail
} from "@/domain/entities/CustomProcess";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";

export const getDetailCustomProcess = jest.fn();
export const fetchCustomProcessReasonList = jest.fn();
export const onUpdate = jest.fn().mockReturnValueOnce(
  new ResponseUpdate({
    totalSttSuccess: 1,
    totalSttFailed: 1,
    sttFailed: [new SttFailedDetail({ sttNo: "88LP", error: "not-validate" })],
    newSttNo: "88LP"
  })
);
export const getCustomProcessSttDetail = jest.fn();
export const setFailed = jest.fn();
export const setOpenSuccess = jest.fn();

const CustomProcessControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/CustomProcessController"
);

jest.mock("@/app/ui/controllers/CustomProcessController", () => ({
  CustomProcessController: {
    ...CustomProcessControllerOriginalState.CustomProcessController,
    ...CustomProcessControllerOriginalState.CustomProcessController.store._state
      .data["custom-process"],
    isLoading: false,
    isLoadingDetail: false,
    isError: false,
    isErrorCause: "",
    isErrorDetail: false,
    isFailed: false,
    isOpenSuccess: false,
    typeUser: "",
    isInternal: false,
    isCustomerService: false,
    roleAccount: "",
    dataProfile: new AccountEntities(),
    customProcessReasonListStatus: new CustomProcessReasonList({
      data: [
        {
          name: "RTS",
          value: "RTS"
        },
        {
          name: "HALCD",
          value: "HALCD"
        }
      ]
    }),
    shipmentDetail: new ShipmentBookingDetail({
      sttInsuranceName: "MOCK MOCK"
    }),
    getDetailCustomProcess: () => getDetailCustomProcess(),
    fetchCustomProcessReasonList: () => fetchCustomProcessReasonList(),
    onUpdate: () => onUpdate(),
    getCustomProcessSttDetail: () => getCustomProcessSttDetail(),
    setFailed: () => setFailed(),
    setOpenSuccess: () => setOpenSuccess()
  }
}));
