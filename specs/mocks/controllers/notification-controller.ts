import { UnreadData } from "@/domain/entities/Notification";
const NotificationControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/NotificationController"
);

export const _getListNotificationSearch = jest.fn();
export const _getListNotification = jest.fn();
export const _getUnreadData = jest.fn();
export const _getAnnouncementData = jest.fn();
export const _onReadNotification = jest.fn();
export const groupAllNotification = jest.fn();
export const _getNotificationSidebarData = jest.fn();

jest.mock("@/app/ui/controllers/NotificationController", () => ({
  NotificationController: {
    ...NotificationControllerOriginalState.NotificationController,
    ...NotificationControllerOriginalState.NotificationController.store._state
      .data["Notification"],
    isError: false,
    isLoading: false,
    errorCause: "",
    groupNotificationSidebar: [],
    unreadData: new UnreadData(0, []),
    _getNotificationSidebarData: () => _getNotificationSidebarData(),
    _getUnreadData: () => _getUnreadData(),
    _getListNotificationSearch: () => _getListNotificationSearch(),
    _getListNotification: () => _getListNotification(),
    _getAnnouncementData: () => _getAnnouncementData(),
    _onReadNotification: () => _onReadNotification(),
    groupAllNotification: () => groupAllNotification()
  }
}));
