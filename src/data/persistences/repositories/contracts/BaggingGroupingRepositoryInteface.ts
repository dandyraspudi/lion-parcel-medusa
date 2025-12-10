import { RequestBaggingGroupingList } from "@/data/payload/api/BaggingGroupingApiRequest";
import { BaggingGroupingListEntities } from "@/domain/entities/BaggingGrouping";

export interface BaggingGroupingRepositoryInterface {
  getBaggingGroupingList(
    params: RequestBaggingGroupingList
  ): Promise<BaggingGroupingListEntities>;
}
