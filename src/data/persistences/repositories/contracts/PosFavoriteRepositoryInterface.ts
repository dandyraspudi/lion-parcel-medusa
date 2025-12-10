import { EditMemberDiscountRequestInterface } from "@/data/payload/contracts/PosFavoriteRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  PosFavoriteSubscriberEntities,
  PosFavoriteSubscriberOutstandingEntities
} from "@/domain/entities/PosFavorite";

export interface PosFavoriteRepositoryInterface {
  getListPosFavoriteSubscriber(
    agentCode: string,
    phoneNumber: string,
    page: number,
    limit: number
  ): Promise<PosFavoriteSubscriberEntities>;
  editMemberDiscount(
    payload: EditMemberDiscountRequestInterface
  ): Promise<ResponsePayload>;

  getListPosFavoriteSubscriberOutstanding(
    agentCode: string,
    phoneNumber: string,
    page: number,
    limit: number,
    status: string
  ): Promise<PosFavoriteSubscriberOutstandingEntities>;
}
