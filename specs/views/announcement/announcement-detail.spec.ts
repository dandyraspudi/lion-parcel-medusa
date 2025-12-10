import DetailAnnouncement from "@/app/ui/views/announcement/component/detail.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { AnnouncementController } from "../../../src/app/ui/controllers/AnnouncementController";
import { ANNOUNCEMENT } from "@/app/infrastructures/misc/RolePermission";
import { mockRouter } from "../../mocks/general";

const $route = {
  params: {
    id: 1
  }
};
ANNOUNCEMENT.EDIT = "allowed";
const getDetail = jest.fn();
const _onDelete = jest.fn();
const setOpenDelete = jest.fn();
jest.mock("@/app/ui/controllers/AnnouncementController", () => ({
  AnnouncementController: {
    _onGetDetail: () => getDetail(),
    _onDelete: () => _onDelete(),
    setOpenDelete: () => setOpenDelete(),
    announcementDetail: {
      status: ""
    },
    isLoading: false,
    isError: false,
    isErrorCause: ""
  }
}));

describe("Test detail announcement page", () => {
  const factory = () =>
    mount(DetailAnnouncement, {
      global: {
        mocks: {
          $route,
          $router: mockRouter
        }
      }
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render detail announcement", async () => {
    const wrapper = mount(DetailAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(getDetail).toBeCalled();
    expect(wrapper.text()).toContain("Announcement ID");
  });

  it("should render edit & delete button if status is draft", async () => {
    AnnouncementController.announcementDetail.status = "draft";
    const wrapper = mount(DetailAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(wrapper.text()).toContain("Edit");
    expect(wrapper.html()).toContain('<img src="delete.svg" class="w-5"');
  });

  it("should not render edit & delete button if status is send", async () => {
    AnnouncementController.announcementDetail.status = "send";
    const wrapper = mount(DetailAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    expect(wrapper.text()).not.toContain("Edit");
    expect(wrapper.html()).not.toContain("delete.svg");
  });

  it("should render error message if server error", async () => {
    AnnouncementController.isError = true;
    AnnouncementController.isErrorCause = "server";
    const wrapper = mount(DetailAnnouncement, {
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
    const wrapper = mount(DetailAnnouncement, {
      global: {
        mocks: {
          $route
        }
      }
    });
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should redirecting", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalled();
    wrapper.vm.goEdit();
    expect(mockRouter.push).toHaveBeenCalled();
  });

  it("should open and close show image", () => {
    wrapper.vm.onOpenShowImage();
    expect(wrapper.vm.isShow).toBeTruthy();
    wrapper.vm.onCloseShowImage();
    expect(wrapper.vm.isShow).toBeFalsy();
  });

  it("should delete", () => {
    wrapper.vm.onOpenDelete(true);
    expect(setOpenDelete).toHaveBeenCalled();
    wrapper.vm.onDelete();
    expect(_onDelete).toHaveBeenCalled();
  });
});
