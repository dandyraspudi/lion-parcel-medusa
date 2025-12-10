/* eslint-disable @typescript-eslint/camelcase */

import { RouteModifyRequestInterface } from "@/data/payload/contracts/RouteRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { RouteData, RouteEntities } from "@/domain/entities/Route";

export interface RouteRepositoryInterface {
  getList(
    page: number,
    limit: number,
    status: string,
    originId: string,
    destinationId: string,
    sort_by: string
  ): Promise<RouteEntities>;
  getDetail(id: number): Promise<RouteData>;
  edit(payload: RouteModifyRequestInterface): Promise<ResponsePayload>;
}
