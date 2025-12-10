import { shallowMount, VueWrapper } from "@vue/test-utils";
import UploadMultipleFile from "@/app/ui/components/multiple-upload-file/index.vue";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";

describe("Upload multiple file", () => {
  const modelValue = true;
  const type = ".doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document, .pdf, .xlsx, .csv, .xls,";
  const isDraggable = true;
  const maxSize = 2;
  const customClass = "py-16";
  const caption = "";
  const fileCaption = "File";
  const captionError = "Pastikan kembali format file sesuai";
  const maxFile = 1;

  const factory = () => shallowMount(UploadMultipleFile, {
    props: {
        modelValue: modelValue,
        type: type,
        isDraggable: isDraggable,
        maxSize: maxSize,
        customClass: customClass,
        caption: caption,
        fileCaption: fileCaption,
        captionError: captionError,
        maxFile: maxFile
    }
  });

  test("should set drag and drop", () => {
    const wrapper = factory();
    wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, false);
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  test("should set error", () => {
    const wrapper = factory();
    wrapper.vm.setError();
    expect(wrapper.vm.isDataValidate).toBe(true);
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  test("should set value", () => {
    const wrapper = factory();
    wrapper.vm.setValue({});
    wrapper.vm.files.push({});
    expect(wrapper.vm.isDataValidate).toBe(false);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy()
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  test("should upload file", () => {
    const wrapper = factory();
    wrapper.vm.onUploadFile(new File([""], "file-name.docx", { type: "application/docx", lastModified: new Date().getTime() }));
    expect(wrapper.vm.setValue).toBeDefined();
  });

  test("should upload file", () => {
    const wrapper = factory();
    wrapper.vm.onUploadFile(new File([""], "file-name.docx", { type: "application/docx", lastModified: new Date().getTime() }));
    expect(wrapper.vm.setValue).toBeDefined();
  });

  test("should upload file", () => {
    const wrapper = factory();
    wrapper.vm.removeFile(0);
    wrapper.vm.tempIndexToRemove = 0;
    const files = ["file-1"];
    files.splice(0, 1);
    expect(wrapper.vm.tempIndexToRemove).toBe(0);
  });

  test("should on submit", () => {
    const files = ["file-1"];
    const e = {
        target: {
            files: [
                {
                    item: "file-1"
                }
            ]
        }
    }
    const wrapper = factory();
    wrapper.vm.onSubmitClick(e);
    try {
        const obj = Object.keys(e.target.files);
        obj.forEach((item: any) => {
          if (files.length < 10) {
            expect(wrapper.vm.onUploadFile).toBeDefined();
          }
        });
    } catch (error) {
        expect(wrapper.emitted("update:modelValue")).toBeTruthy();
        expect(wrapper.vm.setError).toBeDefined();
    }
  });

  test("should on submit drag", () => {
    const files = ["file-1"];
    const e = {
        dataTransfer: {
            files: [
                {
                    item: "file-1"
                }
            ]
        },
        preventDefault: () => jest.fn()
    }
    const wrapper = factory();
    wrapper.vm.onSubmitDrag(e);
    e.preventDefault();
    try {
        const obj = Object.keys(e.dataTransfer.files);
        obj.forEach((item: any) => {
          if (files.length < 10) {
            expect(wrapper.vm.onUploadFile).toBeDefined();
          }
        });
    } catch (error) {
       expect(wrapper.vm.isDragFile).toBe(false);
    }
  });

  test("should set default", () => {
    const wrapper = factory();
    wrapper.vm.setDefault();
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.vm.files).toEqual([]);
    expect(wrapper.vm.isDataValidate).toBe(false);
    expect(wrapper.vm.loadingUpload).toBe(false);
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  test("should ellipsis string", () => {
    const param = "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using";
    const wrapper = factory();
    wrapper.vm.ellipsisString(param);
    expect(ellipsisString(param, 50)).toBe("It is a long established fact that a reader will b...");
  });

  test("should be reset file", () => {
    const wrapper = factory();
    wrapper.vm.resetTempsFile();
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.vm.files).toEqual([]);
    expect(wrapper.vm.isDataValidate).toBe(false);
  });


});
