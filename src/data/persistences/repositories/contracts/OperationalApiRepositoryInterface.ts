/* eslint-disable @typescript-eslint/camelcase */
import {
  OperationalAreaEntities,
} from "@/domain/entities/OperationalArea";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface OperationalApiRepositoryInterface {
  getBulkList(
    activity_name: string,
    archive_type: string,
    status: string,
    page: number,
    limit: number
  ): Promise<OperationalAreaEntities>;
}
