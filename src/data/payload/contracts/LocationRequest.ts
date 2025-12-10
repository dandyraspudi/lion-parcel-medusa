export interface EditRequestInterface {
  toJSON(): string;
}

export interface EditCountryRequestInterface {
  toFormData(): FormData;
}
