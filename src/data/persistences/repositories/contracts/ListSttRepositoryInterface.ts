/* eslint-disable @typescript-eslint/camelcase */
import { BagListEntities, ListSttEntities } from "@/domain/entities/ListStt";

export interface ListSttRepositoryInterface {
  getListStt(
    page: number,
    limit: number,
    destination_city_id: number,
    user_type: string,
    booked_by: string,
    from_date: string,
    end_date: string,
    stt_number: string,
    booked_type: string
  ): Promise<ListSttEntities>;
  getListBag(bagNumber: string): Promise<BagListEntities>;
}
