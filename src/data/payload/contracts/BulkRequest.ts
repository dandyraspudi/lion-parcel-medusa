export interface BulkUploadRequestInterface {
  toFormData(): FormData;
}

export interface BulkUploadRetailPriceRequestInterface {
  toFormData(): FormData;
}

export interface EditClientTemplateRequestInterface {
  toJSON(): string;
}

export interface CreateClientTemplateRequestInterface {
  toJSON(): string;
}
