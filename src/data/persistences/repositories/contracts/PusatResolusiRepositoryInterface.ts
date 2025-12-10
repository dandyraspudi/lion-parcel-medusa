import { PusatResolusiList, PusatResolusiStatusData, PusatResolusiCategoryData, DetailPusatResolusi } from "@/domain/entities/PusatResolusi";
import { PusatResolusiListRequest, PusatResolusiStatusRequest } from "@/data/payload/api/PusatResolusiApiRequest";

export interface PusatResolusiRepositoryInterface {
  getPusatResolusiList(
    params: PusatResolusiListRequest
  ): Promise<PusatResolusiList>;

  getPusatResolusiStatus(params: PusatResolusiStatusRequest): Promise<PusatResolusiStatusData>;
  getCategories(): Promise<PusatResolusiCategoryData>;
  getDetailPusatResolusi(ticketId: string): Promise<DetailPusatResolusi>;
}
