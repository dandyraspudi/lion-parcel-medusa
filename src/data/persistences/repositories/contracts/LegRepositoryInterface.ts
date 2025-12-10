/* eslint-disable @typescript-eslint/camelcase */

import { LegEntities, LegData, TransportData } from "@/domain/entities/Leg";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { EditLegRequestInterface } from "@/data/payload/contracts/LegRequest";
import { RequestListRouteLeg } from "@/data/payload/api/LegApiRequest";

export interface LegRepositoryInterface {
  getLegList(
    page: number,
    limit: number,
    status: string,
    originId: string,
    destinationId: string,
    sort_by: string
  ): Promise<LegEntities>;
  getDetailLeg(id: number): Promise<LegData>;
  editLeg(payload: EditLegRequestInterface): Promise<ResponsePayload>;
  getDetailTransport(id: number): Promise<TransportData>;
  getListRouteLeg(params: RequestListRouteLeg): Promise<LegData[]>;
}
