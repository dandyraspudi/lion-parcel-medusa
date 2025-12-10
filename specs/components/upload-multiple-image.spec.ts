import { shallowMount, VueWrapper } from "@vue/test-utils";
import UploadMultipleImage from "@/app/ui/components/upload-multiple-image/index.vue";

describe("Upload multiple images", () => {
  const captionError = "File tidak boleh lebih dari 2 mb";
  const maxSize = 2;
  const maxUpload = 5;
  const modelValue = "";

  const wrapper = shallowMount(UploadMultipleImage, {
    props: {
      captionError: captionError,
      maxSize: maxSize,
      maxUpload: maxUpload,
      modelValue: modelValue
    }
  });

  test("should mounted when running", () => {
    expect(wrapper.vm.captionError).toBe(captionError);
    expect(wrapper.vm.maxSize).toBe(maxSize);
    expect(wrapper.vm.maxUpload).toBe(maxUpload);
  });
});

describe("Test Other Upload Multiple Image Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(UploadMultipleImage, {
      props: {
        captionError: "",
        maxSize: 1,
        modelValue: [],
        maxUpload: 5
      }
    });
  })
  afterEach(() => {
    wrapper.unmount();
  });
  test("should render upload multiple image successfully", () => {
    expect(wrapper).toBeTruthy();
  });
  test("on set default", () => {
    wrapper.vm.setDefault();
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on set error upload multiple image", () => {
    wrapper.vm.setError();
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on reset temps image", () => {
    wrapper.vm.resetTempsImage();
    expect(wrapper.vm.imageTemps).toStrictEqual([]);
    expect(wrapper.vm.fileStores).toStrictEqual([]);
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });
  test("on set drag and drop", () => {
    wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, true);
    expect(wrapper.vm.isDragFile).toBeTruthy();
  });
  test("on remove image", () => {
    wrapper.vm.imageTemps = ["image.png"];
    wrapper.vm.fileStores = ["image.png"];
    wrapper.vm.removeImg(0);
    expect(wrapper.vm.imageTemps).toStrictEqual([]);
    expect(wrapper.vm.fileStores).toStrictEqual([]);
  });
  test("on submit click if no file", () => {
    wrapper.vm.onSubmitClick({
      target: {
        files: { length: 0 }
      }
    });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on submit click if any file", () => {
    wrapper.vm.onSubmitClick({
      target: {
        files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on submit click if file pdf", () => {
    wrapper.vm.onSubmitClick({
      target: {
        files: [new File([""], "siap-di-kargo-uml.pdf", { type: "application/pdf", lastModified: new Date().getTime() })]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on upload file image if file docx", () => {
    wrapper.vm.onUploadImage(new File([""], "siap-di-kargo-uml.docx", { type: "application/docx", lastModified: new Date().getTime() }));
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on upload file image if file error", () => {
    const file = new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })
    Object.defineProperty(file, 'size', { value: 1024 * 1024 + 1 })
    wrapper.vm.onUploadImage(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on submit drag if no file", () => {
    wrapper.vm.onSubmitDrag({
      dataTransfer: {
        files: { length: 0 }
      }
    });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
  test("on submit drag if any file", () => {
    wrapper.vm.onSubmitDrag({
      dataTransfer: {
        files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });
})
