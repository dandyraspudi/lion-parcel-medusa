import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { PosEntities } from "@/domain/entities/Pos";

export interface PosRepositoryInterface {
  getListPos(params: RequestListPartner): Promise<PosEntities>;
}
