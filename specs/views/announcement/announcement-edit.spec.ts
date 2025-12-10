import { AnnouncementController } from "../../../src/app/ui/controllers/AnnouncementController";
import EditAnnouncement from "@/app/ui/views/announcement/component/edit.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { container } from "tsyringe";
import { AnnouncementPresenter } from "@/app/ui/presenters/AnnouncementPresenter";

jest.mock("@/app/infrastructures/repositories/api/AnnouncementApiRepository");

beforeEach(() => {
  AnnouncementController.setLoading(false);
});

describe("EditAnnouncement", () => {
  const $router = {
    push: jest.fn(),
    back: jest.fn()
  };

  const factory = () =>
    mount(EditAnnouncement, {
      global: {
        mocks: {
          $router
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
  window.URL.createObjectURL = jest.fn();
  let localFileInputValue;
  const localFileInput = factory().find("input[type=file]");
  const localFileInputFilesGet = jest.fn();
  const localFileInputValueGet = jest.fn().mockReturnValue(localFileInputValue);
  const localFileInputValueSet = jest.fn().mockImplementation(v => {
    localFileInputValue = v;
  });
  Object.defineProperty(localFileInput.element, "files", {
    get: localFileInputFilesGet
  });

  Object.defineProperty(localFileInput.element, "value", {
    get: localFileInputValueGet,
    set: localFileInputValueSet
  });

  it("will be render", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {
      name: "login"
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
  });

  it("should be show modal when change route path", async () => {
    await wrapper.find("img").trigger("click");
    wrapper.vm.$nextTick();
    expect($router.back).toHaveBeenCalled();
  });

  it("should be show modal when click button Simpan", async () => {
    expect(AnnouncementController.openModal).toBe(false);
    wrapper.vm.onOpenSave();
    expect(AnnouncementController.openModal).toBe(true);
  });

  it("should be close modal when click button Simpan after change data", async () => {
    expect(AnnouncementController.openModal).toBe(true);
    wrapper.vm.onCloseSave();
    expect(AnnouncementController.openModal).toBe(false);
  });

  it("should be not showing when was updated", () => {
    wrapper.vm.onCloseSuccess();
    expect(AnnouncementController.openSuccess).toBe(false);
  });

  it("should be redirect to list data when after update data", () => {
    wrapper.vm.goList();
    expect($router.push).toHaveBeenCalled();
  });

  it("should be show modal when data already to updated", () => {
    const presenter = container.resolve(AnnouncementPresenter);
    presenter.editDetailAnnouncement = jest
      .fn()
      .mockResolvedValue(AnnouncementController.setOpenSuccess(true));

    wrapper.vm.dataDetail = {
      id: 1,
      name: "some activity",
      description: "some text description",
      releaseDate: "10-10-2020",
      releaseTime: "14:30:20",
      userTarget: "pos",
      bannerImage: new File(["someimage"], "imaged.png", {
        type: "application/image"
      }),
      attachment: new File(["someDocument"], "document.pdf", {
        type: "application/pdf"
      }),
      pinned: false,
      isDeleteBanner: false
    };
    wrapper.vm.onSave();

    expect(AnnouncementController.openSuccess).toBe(true);
  });

  it("should be show modal delete when click icon delete", () => {
    wrapper.vm.onOpenDelete(true);
    expect(AnnouncementController.openDelete).toBe(true);
  });

  it("should be show modal success when click Hapus on modal", () => {
    const presenter = container.resolve(AnnouncementPresenter);
    presenter.deleteAnnouncement = jest
      .fn()
      .mockResolvedValue(AnnouncementController.setDeleteSuccess(true));

    wrapper.vm.onDelete();
    expect(AnnouncementController.isDeleteSuccess).toBe(true);
  });

  it("should be redirect when click keluar on modal", () => {
    wrapper.vm.handlerClose();
    expect($router.push).toHaveBeenCalled();
  });

  it("should be close modal when click kembali", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBe(false);
  });

  it("should be fill form target user when trigger checkbox", async () => {

    const selectData = { name: "Pos", value: "pos" };
    wrapper.vm.onChooseSelect(selectData);
    expect(wrapper.vm.target.length).toBe(1);
    wrapper.vm.onChooseSelect(selectData);
    expect(wrapper.vm.target.length).toBe(0);
  });

  it("should be success upload file pdf", () => {
    wrapper.vm.isClear = true;
    const file = {
      lastModified: 1652156053476,
      lastModifiedDate:
        "Tue May 10 2022 11:14:13 GMT+0700 (Western Indonesia Time)",
      name: "some document.pdf",
      size: 16777,
      type: "application/pdf",
      webkitRelativePath: ""
    };
    const img = {
      lastModified: 1652156053476,
      lastModifiedDate:
        "Tue May 10 2022 11:14:13 GMT+0700 (Western Indonesia Time)",
      name: "some image.png",
      size: 3000,
      type: "application/png",
      webkitRelativePath: ""
    };
    localFileInputValue = file;
    localFileInputFilesGet.mockReturnValue([file, img]);
    localFileInput.trigger("change");
    expect(wrapper.vm.isDataValidate).toBe(false);
  });

  it("should be delete banner when click icon trash", () => {
    wrapper.vm.deleteBannerImage();
    expect(wrapper.vm.isDeleteBanner).toBe(true);
  });

  it("should be delete image banner preview when click icon trash", () => {
    wrapper.vm.setDefaultImage();
    expect(wrapper.vm.imagePreview).toBe("");
  });

  it("should upload image", () => {
    wrapper.vm.isClear = true;
    const file = {
      target: {
        files: [{size: 100}]
      }
    }
    wrapper.vm.onUploadImage(file);
    expect(wrapper.vm.isBannerChange).toBeTruthy()
    wrapper.vm.target.push("")
    wrapper.vm.modelValue = true
    wrapper.vm.onSave()
    file.target.files = []
    wrapper.vm.onUploadImage(file);
    expect(wrapper.vm.isBannerChange).toBeFalsy()
    expect(wrapper.vm.bannerError).toBeTruthy()
  }); 
  it("should input date start", async () => {
    wrapper.vm.inputDateStart(
      new Date(new Date().setHours(new Date().getHours() - 1))
    );
    wrapper.vm.inputDateStartTime(
      new Date(new Date().setHours(new Date().getHours() + 1))
    );
    expect(wrapper.vm.invalidDate).toBeFalsy();
  });
});
