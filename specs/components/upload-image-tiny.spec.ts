import { shallowMount, VueWrapper } from "@vue/test-utils";
import UploadMultipleImage from "@/app/ui/components/upload-image-tiny/index.vue";

describe("Test Upload Images", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = shallowMount(UploadMultipleImage, {
            props: {
                maxSize: 1, //mb
                modelValue: "",
                title: "",
                multipleIndex: 0,
                defaultImage: ""
            }
        });
    })
    afterEach(() => {
        wrapper.unmount();
    });
    test("should render upload image successfully", () => {
        expect(wrapper).toBeTruthy();
    });
    test("on set default", () => {
        wrapper.vm.setDefault();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on set error upload image", () => {
        wrapper.vm.setError();
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });

    test("on set drag and drop", () => {
        wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, true);
        expect(wrapper.vm.isDragFile).toBeTruthy();
    });
    test("on submit drag if no file", () => {
        wrapper.vm.onSubmitDrag({
            dataTransfer: {
                files: { length: 0 }
            }
        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit drag if any file", () => {
        wrapper.vm.onSubmitDrag({
            dataTransfer: {
                files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit click if no file", () => {
        wrapper.vm.onSubmitClick({
            target: {
                files: { length: 0 }
            }
        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit click if any file", () => {
        wrapper.vm.onSubmitClick({
            target: {
                files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit click if file pdf", () => {
        wrapper.vm.onSubmitClick({
            target: {
                files: [new File([""], "siap-di-kargo-uml.pdf", { type: "application/pdf", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on upload file image if file docx", () => {
        wrapper.vm.onUploadImage(new File([""], "siap-di-kargo-uml.docx", { type: "application/docx", lastModified: new Date().getTime() }));
        expect(wrapper.vm.uploadIntoStorage).toBeDefined();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on upload file image if file error", () => {
        const file = new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })
        Object.defineProperty(file, 'size', { value: 1024 * 1024 + 1 })
        wrapper.vm.onUploadImage(file);
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });

    test("on upload into storage", () => {
        wrapper.vm.uploadIntoStorage({
            target: {
                files: [new File([""], "siap-di-kargo-uml.pdf", { type: "application/pdf", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.emitted("upload")).toBeDefined()
    });

    test("on delete from storage", () => {
        wrapper.vm.deleteFromStorage();
        expect(wrapper.emitted("remove")).toBeDefined()
    });

});


