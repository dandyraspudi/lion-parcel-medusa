import {
    InternationalDocumentListEntities,
    RequestInternationalDocumentList
} from "@/domain/entities/InternationalDocument";

export interface InternationalDocumentRepositoryInterface {
  getInternationalDocumentList(
    params: RequestInternationalDocumentList
  ): Promise<InternationalDocumentListEntities>;
}