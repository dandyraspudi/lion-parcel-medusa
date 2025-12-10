import { CariSttEntities, CariSttRequest } from "@/domain/entities/ListCariSTT";
export interface CariSTTRepositoryInterface {
  getListCariSTT(params: CariSttRequest): Promise<CariSttEntities>;
}
