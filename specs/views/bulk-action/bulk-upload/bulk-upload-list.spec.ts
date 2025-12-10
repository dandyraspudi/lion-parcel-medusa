/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import ListBulkUpload from "@/app/ui/views/bulk-action/bulk-upload/index.vue";
import Attachment from "@/app/ui/views/bulk-action/bulk-upload/component/attachment.vue";
import Pagination from "@/app/ui/views/bulk-action/bulk-upload/component/pagination.vue";
import { BulkController } from "@/app/ui/controllers/BulkController";
import { BULK_UPLOAD } from "@/app/infrastructures/misc/RolePermission";
import {
  getBulkUploadList,
  getDetailBulkUploadList,
  search,
  selectArchiveType,
  setFirstPage,
  clear,
  setNextPage,
  setPrevPage,
  selectStatusUpload,
  setIsOpenUpload,
  handleError
} from "../../../mocks/controllers/bulk-controller";

BULK_UPLOAD.DETAIL = "allowed";

describe("Test Bulk Upload List", () => {
  it("should call list of bulk upload data", async () => {
    shallowMount(ListBulkUpload);
    expect(getBulkUploadList).toBeCalled();
    expect(BulkController.isError).toBe(false);
  });

  it("should show error if any server error", async () => {
    BulkController.isError = true;
    BulkController.isErrorCause = "server";

    const wrapper = mount(ListBulkUpload);

    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should show error if any internet error", async () => {
    BulkController.isError = true;
    BulkController.isErrorCause = "internet";

    // const wrapper = mount(ListBulkUpload);

    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should show empty info when data zero loaded", async () => {
    BulkController.bulkData.bulkData.length = 0;
    BulkController.isError = false;
    BulkController.activity_name = "";
    BulkController.archive_type = "";
    BulkController.status = "";
    BulkController.isLoadingListData = false;
    BulkController.page = 1;

    const wrapper = shallowMount(ListBulkUpload);

    expect(wrapper.text()).toContain(
      "Belum ada bulk upload yang dapat ditampilkan"
    );
  });

  it("should show data not found when search and filter not exist", async () => {
    BulkController.bulkData.bulkData.length = 0;
    BulkController.activity_name = "test";
    BulkController.archive_type = "type";
    BulkController.status = "active";
    BulkController.isLoadingListData = false;

    const wrapper = shallowMount(ListBulkUpload);

    expect(wrapper.text()).toContain(
      "Tidak ada hasil yang ditemukan  Apa yang anda cari tidak ditemukan atau tidak ada"
    );
  });

  it("should show data not found when switch page on table", async () => {
    BulkController.bulkData.bulkData.length = 0;
    BulkController.page = 2;
    BulkController.activity_name = "";
    BulkController.archive_type = "";
    BulkController.status = "";
    BulkController.isLoadingListData = false;

    const wrapper = shallowMount(ListBulkUpload);

    expect(wrapper.text()).toContain("Data tidak ditemukan pada halaman ini");
  });

  it("should show data if data is not empty", () => {
    BulkController.bulkData.bulkData = [
      {
        id: 8266,
        activityName: "Upload_custom_rate_iduser_1",
        activityType: "Custom_client_rate",
        status: "Success",
        createdBy: "Admin",
        createdAt: "2023-01-10T09:40:17+07:00",
        archive_file: "",
        failed_file: "",
        dataProcessed: 1,
        totalData: 1
      }
    ];
    const wrapper = mount(ListBulkUpload);
    expect(wrapper.text()).toContain("Upload ID");
    expect(wrapper.text()).toContain("Nama Aktivitas");
    expect(wrapper.text()).toContain("Tipe Berkas");
  });

  it("should isShowCounting return false if status is waiting", () => {
    const wrapper = mount(ListBulkUpload);
    expect(wrapper.vm.isShowCounting("waiting")).toBeFalsy();
  });

  it("should isAbleDownloadFailedAttachment return true if status is success and isFailedFile is true", () => {
    const wrapper = mount(ListBulkUpload);
    expect(
      wrapper.vm.isAbleDownloadFailedAttachment("success", true)
    ).toBeTruthy();
  });

  it("should isAbleDownloadFailedAttachment return false if status is empty and isFailedFile is false", () => {
    const wrapper = mount(ListBulkUpload);
    expect(wrapper.vm.isAbleDownloadFailedAttachment("", false)).toBeFalsy();
  });

  it("should change typeSelect to true when call onOpenTypeSelect", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBeTruthy();
  });

  it("should change typeSelect to false when call onCloseTypeSelect", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onCloseTypeSelect();
    expect(wrapper.vm.typeSelect).toBeFalsy();
  });

  it("should call selectArchiveType, onCloseTypeSelect, setFirstPage and change typeName value when call onSelectType", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onSelectType("Role", "role");
    expect(selectArchiveType).toBeCalled();
    expect(wrapper.vm.typeSelect).toBeFalsy();
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.typeName).toBe("Role");
  });

  it("should call search function in bulkcontroller and setFirstPage when call onSearch", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onSearch("Bulk_booking");
    expect(search).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });

  it("should call clear function in bulkcontroller when call clearSearch", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.clearSearch();
    expect(clear).toBeCalled();
  });

  it("should call setNextPage function in bulkcontroller when call nextPage", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
  });

  it("should call setPrevPage function in bulkcontroller when call prevPage", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
  });

  it("should change statusSelect to true when call onOpenStatusSelect", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  it("should change statusSelect to false when call onCloseStatusSelect", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });

  it("should call selectStatusUpload, onCloseStatusSelect, setFirstPage and change typeName value when call onSelectStatus", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onSelectStatus("Uploading", "Uploading");
    expect(selectStatusUpload).toBeCalled();
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.statusName).toBe("Uploading");
  });

  it("should call setIsOpenUpload in bulkcontroller when call onOpenUpload", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onOpenUpload();
    expect(setIsOpenUpload).toBeCalled();
  });

  it("should open window url when call onClick", () => {
    window.open = jest.fn();
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onClick();
    expect(window.open).toHaveBeenCalled();
  });

  it("should call handleError in bulkController when call handleErrorClose", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });

  it("should change isOpenDetail to false when call onCloseDetail", () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.onCloseDetail();
    expect(wrapper.vm.isOpenDetail).toBeFalsy();
  });
});

describe("Test Detail Upload List", () => {
  it("should open side & call api detail when row clicked", async () => {
    const wrapper = mount(ListBulkUpload);
    wrapper.vm.toDetail(1);

    expect(getDetailBulkUploadList).toBeCalled();
    expect(BulkController.isError).toBe(false);
    expect(wrapper.text()).toContain("Detail Aktivitas");
  });
});

describe("Test To Upload List", () => {
  it("should open side page to upload bulk", async () => {
    BulkController.isOpenUpload = true;
    const wrapper = mount(ListBulkUpload);

    expect(wrapper.text()).toContain("Upload Berkas");
  });
});

describe("Test Attachment Component Bulk Upload", () => {
  let wrapper: VueWrapper<any>;

  beforeEach(() => {
    wrapper = mount(Attachment);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should initialize", () => {
    expect(wrapper.vm.originalHover).toBe(false);
    expect(wrapper.vm.failedHover).toBe(false);
    expect(wrapper.vm.optionAttachment).toBe(false);
  });

  it("should open a new window when toOriginalHover is called", () => {
    const openMock = jest.fn();
    window.open = openMock;

    wrapper.vm.toOriginalHover();

    expect(openMock).toHaveBeenCalledWith(
      "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885__340.jpg"
    );
  });

  it("should toggle optionAttachment value when click outside the component", () => {
    // Simulate clicking outside the component
    document.body.click();
  });
});

describe("Test Pagination Component Bulk Upload", () => {
  let wrapper: VueWrapper<any>;

  beforeEach(() => {
    wrapper = mount(Pagination, {
      props: {
        onNext: () => ({}),
        onPrevious: () => ({}),
        page: 1,
        isButtonNext: false,
        totalData: 10
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define data", () => {
    expect(wrapper).toBeTruthy();
  });
});
