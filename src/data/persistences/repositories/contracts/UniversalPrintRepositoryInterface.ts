import { PrintDataEntitas } from "@/domain/entities/Booking";

export interface UniversalPrintRepositoryInterface {
  getDetailSttExternal(
    sttNo: string,
    clientId: string
  ): Promise<PrintDataEntitas>;
}
