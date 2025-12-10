import { ApiRequestCourierManagementList, ApiRequestCourierManagementListHistory, ApiRequestCourierVehicleList } from "@/data/payload/api/CourierManagementApiRequest";
import { UpdateStatusCourierRequestInterface } from "@/data/payload/contracts/CourierManagementRequest";
import { CourierShuttleListRequest, CourierShuttleListResponse } from "@/domain/entities/CourierShuttle";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface CourierManagementRepositoryInterface {
  getList(params: ApiRequestCourierManagementList): Promise<ResponsePayloadV2>;
  getListApproval(params: ApiRequestCourierManagementList): Promise<ResponsePayloadV2>;
  downloadFile(
    params: ApiRequestCourierManagementList
  ): Promise<ResponsePayloadV2>;
  getDetail(id: number): Promise<ResponsePayloadV2>;
  approveRejectCourier(payload: UpdateStatusCourierRequestInterface): Promise<boolean>;
  getListHistoryCourier(params: ApiRequestCourierManagementListHistory, id: number): Promise<ResponsePayloadV2>;
  getListVehicle(params: ApiRequestCourierVehicleList): Promise<ResponsePayloadV2>
  getDetailListDevice(id: number): Promise<ResponsePayloadV2>;
  logoutDeviceCourier(id: number): Promise<ResponsePayloadV2>;
  getCourierShuttleList(params: CourierShuttleListRequest): Promise<CourierShuttleListResponse>;
}
