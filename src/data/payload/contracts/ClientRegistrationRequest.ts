export interface ClientRegistrationRequest {
  toFormData(): FormData;
}

export interface ClientRegistrationApproveRejectRequest {
  toJSON(): string;
}

export interface CreateClientBranchRequest {
  toFormData(): FormData;
}

export interface EditClientRegistrationRequest {
  toFormData(): FormData;
}

export interface EditRenewRatesRequest {
  toFormData(): FormData;
}

export interface EditInsuranceRateRequest {
  toJSON(): string;
}
