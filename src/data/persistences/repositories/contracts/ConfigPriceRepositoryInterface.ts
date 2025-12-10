import { Entities } from "@/domain/entities/ResponsePayload";

export interface ConfigPriceRepositoryInterface {
  getList(page: number, search: string, status: string): Promise<Entities>;
}
