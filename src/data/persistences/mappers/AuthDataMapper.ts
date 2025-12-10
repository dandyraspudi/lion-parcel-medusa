import { convertSnakeToCamel } from "@/app/infrastructures/misc/common-library/ConvertSnakeToCamel";
import {
  AuthEntities,
  DeviceAuthCheckApprovalEntities,
  DeviceAuthEntities,
  TokenVerificationAccountEntities
} from "@/domain/entities/Auth";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { AxiosResponse } from "axios";

export class AuthDataMapper {
  public convertAuthDataFromApi(result: AxiosResponse<any>): AuthEntities {
    const { data } = result;
    return new AuthEntities({
      token:  data.data.token,
      type: data.data.type,
      expiredAt: data.data.expired_at
    })
  }

  public convertDeviceAuthDataFromApi(result: AxiosResponse<any>) {
    const { data } = result;
    return new DeviceAuthEntities({
      needApproval: data.data.need_approval,
      approval: new AuthEntities({
        token: data.data.approval.token,
        type: data.data.approval.type,
        expiredAt: data.data.approval.expired_at
      }),
      login: new AuthEntities({
        token: data.data.login.token,
        type: data.data.login.type,
        expiredAt: data.data.login.expired_at 
      }),
      pairingCode: data.data.pairing_code
    })
  }

  public convertDeviceAuthCheckDataFromApi(result: AxiosResponse<any>) {
    const { data } = result;
    return new DeviceAuthCheckApprovalEntities({
      status: data.data.status,
      masterPhoneNumber: data.data?.master_phone_number,
      device: { token: data.data.device?.token },
      login: new AuthEntities({
        token: data.data.login?.token,
        type: data.data.login?.type,
        expiredAt: data.data.login?.expired_at
    })})
  }

  public convertForgotPasswordDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayload {
    const { data } = result;
    return new ResponsePayload({
      success: data.success,
      message: data.message
    });
  }

  public convertResetPasswordDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayload {
    const { data } = result;
    return new ResponsePayload({
      success: data.success,
      message: data.message
    });
  }

  public convertEditPasswordDataFromApi(
    result: AxiosResponse<any>
  ): ResponsePayload {
    const { data } = result;
    return new ResponsePayload({
      success: data.success,
      message: data.message
    });
  }

  public convertLogoutDataFromApi(result: AxiosResponse<any>): ResponsePayload {
    const { data } = result;
    return new ResponsePayload({
      success: data.success,
      message: data.message
    });
  }

  public convertVerificationAcountDataFromApi(
    result: AxiosResponse<any>
  ): TokenVerificationAccountEntities {
    const { data } = result;
    return new TokenVerificationAccountEntities({
      token: data.data.token,
      emailUser: data.data?.email_user,
      emailPartnerClient: data.data?.email_partner_client,
      phoneNumberPartnerClient: data.data?.phone_number_partner_client
    });
  }

  public convertResendOtpDataFromApi(
    result: AxiosResponse<any>
  ): TokenVerificationAccountEntities {
    const {
      data: { data }
    } = result;

    return new TokenVerificationAccountEntities(convertSnakeToCamel(data));
  }

  public convertVerificationOTPDataFromApi(
    result: AxiosResponse<any>
  ): boolean {
    const { data } = result;
    return data.data.is_valid;
  }
}
