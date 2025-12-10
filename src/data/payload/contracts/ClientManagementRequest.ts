export interface EditClientManagementRequestInterface {
  toJSON(): string;
}

export interface RenewRatesRequestInterface {
  toFormData(): FormData;
}


export interface UpdateCurrentRatesRequestInterface {
  toFormData(): FormData;
}

export interface ApproveRenewRatesInterface {
  toJSON(): string;
}

export interface RejectRenewRatesInterface {
  toJSON(): string;
}

export interface ApproveLiveRatesInterface {
  toJSON(): string;
}

export interface RejectLiveRatesInterface {
  toJSON(): string;
}
