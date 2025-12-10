import { PosClientList } from "@/domain/entities/PosClient";

export interface PosClientRepositoryInterface {
  getListPosClient(search: string): Promise<PosClientList>;
}
