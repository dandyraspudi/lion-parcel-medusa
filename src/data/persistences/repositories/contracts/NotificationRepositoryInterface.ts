import { ChangeRequestInterface } from "@/data/payload/contracts/NotificationRequest";
import {
  NotificationData,
  NotificationsEntities,
  UnreadData
} from "@/domain/entities/Notification";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface NotificationRepositoryInterface {
  getUnread(cache: boolean): Promise<UnreadData>;
  getAnnouncement(
    page: number,
    limit: number,
    status: string,
    search: string,
    isPinned: number,
    sort: string,
    cache: boolean
  ): Promise<NotificationsEntities>;
  getDetail(id: number): Promise<NotificationData>;
  readNotification(payload: ChangeRequestInterface): Promise<ResponsePayload>;
}
