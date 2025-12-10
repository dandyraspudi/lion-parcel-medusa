import { Hub, HubList, RequestHubList } from "@/domain/entities/Hub";

export interface HubRepositoryInterface {
  getHubList(params: RequestHubList): Promise<HubList>;
  getHubListByBaggingGroup(): Promise<Hub[]>;
}
