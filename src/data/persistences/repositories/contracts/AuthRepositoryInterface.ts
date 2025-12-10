import {
  AuthEntities,
  TokenVerificationAccountEntities
} from "@/domain/entities/Auth";
import {
  ForgotPasswordRequestInterface,
  ResetPasswordRequestInterface,
  LoginRequestInterface,
  EditPasswordRequestInterface,
  VerificationAccountRequestInterface
} from "@/data/payload/contracts/AuthRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { VerificationOTPRequest } from "@/data/payload/api/AuthRequest";

export interface AuthRepositoryInterface {
  login(payload: LoginRequestInterface): Promise<AuthEntities>;
  forgotPassword(
    payload: ForgotPasswordRequestInterface
  ): Promise<ResponsePayload>;
  resetPassword(
    payload: ResetPasswordRequestInterface
  ): Promise<ResponsePayload>;
  editPassword(payload: EditPasswordRequestInterface, version: string): Promise<ResponsePayload>;
  logout(payload: ResetPasswordRequestInterface): Promise<ResponsePayload>;
  verificationAccount(
    payload: VerificationAccountRequestInterface
  ): Promise<TokenVerificationAccountEntities>;
  verificationOTP(payload: VerificationOTPRequest): Promise<boolean>;
}
