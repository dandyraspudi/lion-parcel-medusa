import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { AxiosResponse } from "axios";
import { PaginationMeta, PaginationV2 } from "@/domain/entities/Pagination";
import {
  BankDetail,
  CourierListDevice,
  CourierManagementDetail,
  CourierManagementListApprovalHistory,
} from "@/domain/entities/CourierManagement";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import { CourierShuttle, CourierShuttleListResponse } from "@/domain/entities/CourierShuttle";

export class CourierManagementMapper {
  public convertListDataFromApi(result: AxiosResponse<any>): ResponsePayloadV2 {
    const { data } = result;

    return new ResponsePayloadV2({
      success: data.success,
      message: data.message,
      pagination: new PaginationV2({
        page: data.meta?.page,
        limit: data.meta?.limit,
        totalData: data.meta?.total_records,
      }),
      data: data.data.length
        ? data.data.map(
            (item: any) =>
              new CourierManagementDetail({
                courierId: item.courier_id,
                fullname: item.fullname,
                phoneNumber: item.phone_number,
                partnerType: item.partner_type,
                announcementCourierType: item.announcement_courier_type,
                courierType: item.courier_type,
                vehiclePlate: item.vehicle_plate,
                partner: new ClientPartnerOptions({ name: item.partner_name }),
                courierStatus: item.courier_status,
                courierIsCod: item.courier_is_cod,
              })
          )
        : [],
    });
  }

  public convertListApprovalDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayloadV2 {
    const { data } = result;

    return new ResponsePayloadV2({
      success: data.success,
      message: data.message,
      pagination: new PaginationV2({
        page: data.meta?.page,
        limit: data.meta?.limit,
        totalData: data.meta?.total_records
      }),
      data: data.data.length
        ? data.data.map(
            (item: any) =>
              new CourierManagementDetail({
                id: item.id,
                courierId: item.courier_id,
                fullname: item.courier_name,
                phoneNumber: item.courier_phone,
                announcementCourierType: item.type,
                courierType: item.courier_type,
                vehiclePlate: item.plate_number,
                partner: item.pos_name,
                courierStatus: item.courier_status
              })
          )
        : []
    });
  }

  public convertListApprovaHistorylDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayloadV2 {
    const { data } = result;

    return new ResponsePayloadV2({
      success: data.success,
      message: data.message,
      pagination: new PaginationV2({
        page: data.meta?.page,
        limit: data.meta?.limit,
        totalData: data.meta?.total_records
      }),
      data: data.data.length
        ? data.data.map(
            (item: any) =>
              new CourierManagementListApprovalHistory({
                id : item.id,
                type : item.type,
                status : item.status,
                posName : item.pos_name,
                createdAt : item.created_at,
              })
          )
        : []
    });
  }

  public convertDownloadListDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayloadV2 {
    const { data } = result;

    return new ResponsePayloadV2({
      data,
    });
  }
  public convertDetailDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayloadV2 {
    const {
      data: { data },
    } = result;

    return new ResponsePayloadV2({
      data: new CourierManagementDetail({
        courierId: data.courier_id,
        fullname: data.fullname,
        phoneNumber: data.phone_number,
        partnerType: data.partner_type,
        announcementCourierType: data.announcement_courier_type,
        courierType: data.courier_type,
        vehicleType: data.vehicle_type,
        vehiclePlate: data.vehicle_plate,
        partner: new ClientPartnerOptions({
          name: data.partner_name,
          partnerExternalCode: data.partner_external_code,
        }),
        courierStatus: data.courier_status,
        bank: new BankDetail({
          bankId: data.bank.bank_id,
          bankName: data.bank.bank_name,
          bankAccountName: data.bank.bank_account_name,
          bankAccount: data.bank.bank_account,
        }),
        courierIsCod: data.courier_is_cod,
      }),
    });
  }

  public convertListDeviceDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayloadV2 {
    const {
      data: { data }
    } = result;

    return new ResponsePayloadV2({
      data: data.length
        ? data.map(
            (item: any) =>
              new CourierListDevice({
                id: item.id,
                deviceName: item.device_name,
                deviceOs: item.device_os,
                deviceId: item.device_id,
                lastLoginAt: item.last_login_at,
                isLogin: item.is_login
              })
          )
        : [],
    });
  }

  public convertVehicleListFromApi(result: AxiosResponse): ResponsePayloadV2 {
    const {
      data: { data }
    } = result;

    return new ResponsePayloadV2({
      data: data
    });
  }

  public convertCourierShuttleListFromApi(result: AxiosResponse<any>): CourierShuttleListResponse {
    const { data } = result;

    return new CourierShuttleListResponse({
      meta: new PaginationMeta({
        page: data.meta?.page,
        limit: data.meta?.limit,
        total: data.meta?.total,
        totalPages: data.meta?.total_pages,
        hasNext: data.meta?.has_next,
        hasPrev: data.meta?.has_prev
      }),
      data: data.data.length ? 
        data.data.map(
          (item: any) =>
            new CourierShuttle({
              id: item.id,
              name: item.name,
              phoneNumber: item.phone_number,
              hubId: item.hub_id,
              hubName: item.hub_name,
              shuttleId: item.shuttle_id,
              shuttleName: item.shuttle_name,
              cityCode: item.city_code,
              dataType: item.data_type
            })
          )
      : []
    })
  }
}
