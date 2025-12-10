import ListAnnouncement from "@/app/ui/views/announcement/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { AnnouncementController } from "../../../src/app/ui/controllers/AnnouncementController";
import { ANNOUNCEMENT } from "@/app/infrastructures/misc/RolePermission";
import {
  AnnouncementData,
  TargetDetail
} from "../../../src/domain/entities/Announcement";
import { mockRouter } from "../../mocks/general";

const $route = {
  meta: {
    title: "Announcement"
  }
};
ANNOUNCEMENT.CREATE = "allowed";
const fetchList = jest.fn();
const initPage = jest.fn();
const selectStatusAction = jest.fn();
const searchAction = jest.fn();
const clear = jest.fn();
jest.mock("@/app/ui/controllers/AnnouncementController", () => ({
  AnnouncementController: {
    fetchAnnouncementList: () => fetchList(),
    initAnnouncement: () => initPage(),
    selectStatusAction: () => selectStatusAction(),
    searchAction: () => searchAction(),
    clear: () => clear(),
    announcementData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    isLoading: false,
    isError: false,
    isErrorCause: ""
  }
}));

describe("Test list announcement page", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(ListAnnouncement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render list announcement", () => {
    AnnouncementController.announcementData.data = [
      new AnnouncementData(
        1,
        "test",
        "test mock",
        "send",
        "attachment",
        "banner",
        "createdName",
        1,
        [
          new TargetDetail("pos", "mockId"),
          new TargetDetail("client", "mockId")
        ],
        "2020-01-01",
        true,
        "2020-01-01",
        "2020-01-01",
        "updatedBy"
      ),
      new AnnouncementData(
        1,
        "test",
        "test mock",
        "mock",
        "attachment",
        "banner",
        "createdName",
        1,
        [
          new TargetDetail("pos", "mockId"),
          new TargetDetail("client", "mockId")
        ],
        "2020-01-01",
        true,
        "2020-01-01",
        "2020-01-01",
        "updatedBy"
      )
    ];
    const wrapper = mount(ListAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(initPage).toBeCalled();
    expect(wrapper.html()).toContain('<table id="table-key"');
  });

  it("should render empty message on list", () => {
    AnnouncementController.announcementData.data = [];
    const wrapper = mount(ListAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(initPage).toBeCalled();
    expect(wrapper.text()).toContain("AnnouncementSemua Status");
    expect(wrapper.html()).not.toContain('<table id="table-key"');
  });

  it("should render error message if server error", async () => {
    AnnouncementController.isError = true;
    AnnouncementController.isErrorCause = "server";
    AnnouncementController.announcementData.data = [];
    const wrapper = mount(ListAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    AnnouncementController.isError = true;
    AnnouncementController.isErrorCause = "internet";
    AnnouncementController.announcementData.data = [];
    const wrapper = mount(ListAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });
  it("should render error message if internet error", async () => {
    AnnouncementController.isError = true;
    AnnouncementController.isErrorCause = "internet";
    AnnouncementController.announcementData.data = [];
    const wrapper = mount(ListAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    wrapper.vm.onRequest();
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should open, close and select status", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onSelectStatus("mockname", "mockvalue");
    expect(wrapper.vm.statusName).toEqual("mockname");
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(selectStatusAction).toHaveBeenCalled();
  });

  it("should search and clear search", () => {
    wrapper.vm.onSearch("mock");
    expect(searchAction).toHaveBeenCalled();
    wrapper.vm.clearSearch();
    expect(clear).toHaveBeenCalled();
  });

  it("should redirecting", () => {
    wrapper.vm.onClickRow({ id: 1 });
    expect(mockRouter.push).toHaveBeenCalled();
    wrapper.vm.goAdd();
    expect(mockRouter.push).toHaveBeenCalled();
  });
});
