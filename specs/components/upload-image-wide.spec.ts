import { shallowMount, VueWrapper } from "@vue/test-utils";
import UploadMultipleImage from "@/app/ui/components/upload-image-wide/index.vue";

describe("Test Upload Image Wide Component", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = shallowMount(UploadMultipleImage, {
            props: {
                warningCaption: "",
                caption: "",
                buttonCaption: "Ubah File",
                maxSize: 1, //mb
                isClear: false,
                isWarning: false,
                modelValue: "",
                typeCustom: "",
                title: "Klik Untuk Upload"
            }
        });
    })
    afterEach(() => {
        wrapper.unmount();
    });
    test("should render upload image wide successfully", () => {
        expect(wrapper).toBeTruthy();
    });
    test("on set default", () => {
        wrapper.vm.setDefault();
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on set error upload image wide", () => {
        wrapper.vm.setError();
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on open show image", () => {
        wrapper.vm.onOpenShowImage(false);
        expect(wrapper.vm.isShow).toBeFalsy();
    });
    test("on ellipsis string", () => {
        wrapper.vm.ellipsisString("test");
        expect(wrapper.vm.ellipsisString("test")).toStrictEqual("test");
    });
    test("on set drag and drop", () => {
        wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, true);
        expect(wrapper.vm.isDragFile).toBeTruthy();
    });
    test("on remove file image", () => {
        wrapper.vm.removeFile();
        expect(wrapper.vm.isDragFile).toBeFalsy();
        expect(wrapper.vm.modelValue).toStrictEqual("");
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
                files: [new File([""], "files.png", { type: "image/png", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit click if file pdf", () => {
        wrapper.vm.onSubmitClick({
            target: {
                files: [new File([""], "files.pdf", { type: "application/pdf", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on upload file image if file docx", () => {
        wrapper.vm.onUploadImage(new File([""], "files.docx", { type: "application/docx", lastModified: new Date().getTime() }));
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on upload file image if file error", () => {
        const file = new File([""], "files.png", { type: "image/png", lastModified: new Date().getTime() })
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
                files: [new File([""], "files.png", { type: "image/png", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
});


