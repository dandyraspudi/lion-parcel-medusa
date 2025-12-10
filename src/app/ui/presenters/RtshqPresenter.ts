import { injectable } from "tsyringe";
import { RtshqApiRepository } from "@/app/infrastructures/repositories/api/RtshqConfigApiRepository";
import { RtshqDetailData } from "@/domain/entities/Rtshq";

@injectable()
export class RtshqPresenter {
  private repository: RtshqApiRepository;

  constructor(repo: RtshqApiRepository) {
    this.repository = repo;
  }

  public getDetailRtshq(
    id: number
  ): Promise<RtshqDetailData> {
    return this.repository.getDetailRtshq(id);
  }
}
