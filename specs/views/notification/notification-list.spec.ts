import NotificationList from "@/app/ui/views/notification/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  _getAnnouncementData,
  _getListNotification,
  _getListNotificationSearch,
  _getUnreadData,
  _onReadNotification
} from "../../mocks/controllers/notification-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test Notification List", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(NotificationList, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("if mounted/created, call get notification list", () => {
    expect(_getUnreadData).toBeCalled();
    expect(_getListNotification).toBeCalled();
    expect(_getAnnouncementData).toBeCalled();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.mainNotifications).toBeDefined();
    expect(wrapper.vm.isNotificationsExist).toBeDefined();
    expect(wrapper.vm.allNotifications).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isOpenNotification).toBeDefined();
    expect(wrapper.vm.notification).toBeDefined();
    expect(wrapper.vm.isCollapse).toBeDefined();
  });
  test("on search notification", () => {
    wrapper.vm.onSearch();
    debounce(_getListNotificationSearch, 500);
    expect(_getListNotificationSearch).toBeCalled();
  });
  test("on clear search", () => {
    wrapper.vm.onClearSearch();
    expect(wrapper.vm.searchValue).toBe("");
    expect(_getListNotificationSearch).toBeCalled();
  });
  test("on filter notification", () => {
    // select filter
    wrapper.vm.onSelectFilter("Paling Baru", "desc");
    expect(wrapper.vm.filterValue).toBe("desc");
    expect(_getListNotification).toBeCalled();
    expect(wrapper.vm.filterSelect).toBeFalsy();
    // open filter
    wrapper.vm.onOpenFilterSelect();
    expect(wrapper.vm.filterSelect).toBeTruthy();
  });
  test("on reload page notification list", () => {
    wrapper.vm.onReload();
    expect(_getUnreadData).toBeCalled();
    expect(_getListNotification).toBeCalled();
    expect(_getAnnouncementData).toBeCalled();
  });
  test("on click to detail notification", () => {
    wrapper.vm.goDetail(2);
    expect(_onReadNotification).toBeCalled();
    expect(mockRouter.push).toHaveBeenCalledWith("/notifications/2");
  });
  test("on initial name notification", () => {
    wrapper.vm.initialNameNotification("A");
    expect(wrapper.vm.initialNameNotification("A").initial).toBe("A");
    expect(wrapper.vm.initialNameNotification("A").color).toBe("bg-pink-500");
  });
  test("on date to time notification", () => {
    wrapper.vm.dateToTime("2023-01-16T21:02:21+07:00");
    expect(wrapper.vm.dateToTime("2023-01-16T21:02:21+07:00")).toContain(":02");
  });
  test("on format date notification", () => {
    wrapper.vm.formatDate("2023-01-16T21:02:17+07:00");
    expect(wrapper.vm.formatDate("2023-01-16T21:02:17+07:00")).toContain(
      "16 Januari 2023"
    );
  });
});
