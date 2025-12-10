import { RequestListAnnouncement } from "@/data/payload/api/AnnouncementApiRequest";
import {
  ChangeAnnouncementRequestInterface,
  EditAnnouncementRequestInterface
} from "@/data/payload/contracts/AnnouncementRequest";
import {
  AnnouncementData,
  AnnouncementEntities
} from "@/domain/entities/Announcement";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface AnnouncementRepositoryInterface {
  getList(params: RequestListAnnouncement): Promise<AnnouncementEntities>;
  getDetail(id: number): Promise<AnnouncementData>;
  editDetail(
    id: number,
    payload: EditAnnouncementRequestInterface
  ): Promise<ResponsePayload>;
  addAnnouncement(
    payload: ChangeAnnouncementRequestInterface
  ): Promise<ResponsePayload>;
  deleteAnnouncement(id: number): Promise<ResponsePayload>;
}
