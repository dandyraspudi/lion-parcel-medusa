/* eslint-disable @typescript-eslint/camelcase */

  import { UploadApiRequestInterface } from "@/data/payload/contracts/PrinterRequest";
  
  export interface PrinterRepositoryInterface {
    uploadFile(file: UploadApiRequestInterface): Promise<any>;
    autoPrint(id: string): Promise<any>;
  }
  