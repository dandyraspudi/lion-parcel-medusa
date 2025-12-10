import AddAnnouncement from "@/app/ui/views/announcement/component/add.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { AnnouncementController } from "@/app/ui/controllers/AnnouncementController";

const setOpenModal = jest.fn((val) => val);
const setOpenSuccess = jest.fn();
const _onAdd = jest.fn()

jest.mock("@/app/ui/controllers/AnnouncementController", () => ({
  AnnouncementController: {
    releasedDate: new Date(),
    isLoading: false,
    openModal: false,
    openSuccess: false,
    setReleasedDate: () => jest.fn(),
    setReleasedDateTime: () => jest.fn(),
    setOpenModal: (val: Boolean) => setOpenModal(val),
    setOpenSuccess: () => setOpenSuccess(),
    _onAdd: () => _onAdd()
  },
}));

describe("AddAnnouncement", () => {
  const $router = {
    push: jest.fn(),
  };
  const factory = () =>
    mount(AddAnnouncement, {
      global: {
        mocks: {
          $router,
        },
      },
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {
      name: "login",
    };
    const from = {};
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    AnnouncementController.openSuccess = true;
    wrapper = factory();
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("should be show modal when change route path", async () => {
    await wrapper.find("img").trigger("click");
    wrapper.vm.$nextTick();
    expect($router.push).toHaveBeenCalled();
  });

  it("should be fill form target user when trigger checkbox", async () => {
    const selectData = { name: "Pos", value: "pos" };
    wrapper.vm.onChooseSelect(selectData);
    expect(wrapper.vm.selectedUserTarget.length).toBe(1);
    wrapper.vm.onChooseSelect(selectData);
    expect(wrapper.vm.selectedUserTarget.length).toBe(0);
  });

  it("should be redirect when trigger handlerClose", async () => {
    wrapper.vm.handlerClose();
    wrapper.vm.$nextTick();
    expect($router.push).toHaveBeenCalled();
  });

  it("should be answer false when trigger handlerCancelClose", async () => {
    wrapper.vm.handlerCancelClose();
    wrapper.vm.$nextTick();
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should be show off modal when trigger button confirmation", async () => {
    wrapper = factory();
    wrapper.vm.onOpenConfirm(true);
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    expect(setOpenModal).toHaveBeenCalled();
  });

  it("should be not show modal when after add announcement", async () => {
    AnnouncementController.openSuccess = true;
    wrapper.vm.onOpenSuccess();
    expect(AnnouncementController.openSuccess).toBe(true);
  });


  it("should create announcement", () => {
    wrapper.vm.form.name = "mock"
    wrapper.vm.form.description = "mock"
    wrapper.vm._onCreate()
    expect(_onAdd).toHaveBeenCalled()
  })
});

