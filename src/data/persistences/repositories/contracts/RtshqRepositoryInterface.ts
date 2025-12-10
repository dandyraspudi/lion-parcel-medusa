import { RtshqDetailData } from "@/domain/entities/Rtshq";

export interface RtshqRepositoryInterface {
  getDetailRtshq(id: number): Promise<RtshqDetailData>;
}

