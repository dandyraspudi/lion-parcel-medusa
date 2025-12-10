import { BannerDetailData } from "@/domain/entities/Banner";

export interface BannerRepositoryInterface {
  getBannerList(): Promise<BannerDetailData[]>;
}
