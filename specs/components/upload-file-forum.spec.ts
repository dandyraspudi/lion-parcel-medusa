/* eslint-disable @typescript-eslint/camelcase */
import UploadFileForum from "@/app/ui/components/upload-file-forum/index.vue";
import { shallowMount, VueWrapper } from "@vue/test-utils";

describe("Test UploadFileForum Component", () => {
  let wrapper: VueWrapper<any>;

  beforeEach(() => {
    wrapper = shallowMount(UploadFileForum, {
      props: {
        maxSize: 2
      }
    });
  });

  afterEach(() => {
    wrapper.unmount();
  });

  it("renders the component", () => {
    expect(wrapper.exists()).toBe(true);
  });

  it("initializes with default values", () => {
    expect(wrapper.vm.modelValue).toBeUndefined();
    expect(wrapper.vm.type).toBe(
      ".doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document, .pdf, .xlsx, .csv, .xls,"
    );
    expect(wrapper.vm.isDraggable).toBe(true);
    expect(wrapper.vm.maxSize).toBe(2);
    expect(wrapper.vm.customClass).toBe("p-1");
    expect(wrapper.vm.caption).toBe("");
    expect(wrapper.vm.fileCaption).toBe("File");
    expect(wrapper.vm.captionError).toBe("");
    expect(wrapper.vm.url).toBe("");
    expect(wrapper.vm.name).toBe("");
    expect(wrapper.vm.allowed).toBe("");
    expect(wrapper.vm.maxFile).toBe(1);
    expect(wrapper.vm.isDataValidate).toBe(false);
    expect(wrapper.vm.loadingUpload).toBe(false);
    expect(wrapper.vm.isDragFile).toBe(false);
    expect(wrapper.vm.files).toEqual([]);
  });

  it("calls setDragAndDrop method on dragover event", () => {
    const eventMock = { preventDefault: jest.fn() };
    wrapper.vm.setDragAndDrop(eventMock, true);

    expect(wrapper.vm.isDragFile).toBe(true);
    expect(eventMock.preventDefault).toHaveBeenCalled();
  });

  it("calls setDragAndDrop method on dragleave event", () => {
    const eventMock = { preventDefault: jest.fn() };
    wrapper.vm.setDragAndDrop(eventMock, false);

    expect(wrapper.vm.isDragFile).toBe(false);
    expect(eventMock.preventDefault).toHaveBeenCalled();
  });

  it("sets error state on setError method", () => {
    wrapper.vm.isDataValidate = false;
    wrapper.vm.isDragFile = true;
    wrapper.vm.setError();

    expect(wrapper.vm.isDataValidate).toBe(true);
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  it("adds a file to files array on setValue method", () => {
    wrapper.vm.files = [];
    const fileMock = { name: "test.doc", size: 1000000 };
    wrapper.vm.setValue(fileMock);

    expect(wrapper.vm.files).toEqual([fileMock]);
    expect(wrapper.vm.isDataValidate).toBe(false);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  it("validate on upload file", () => {
    const file1 = { name: "file1.doc", size: 1024 };
    wrapper.vm.onUploadFile(file1);
    expect(wrapper.vm.isDataValidate).toBeFalsy();

    const file2 = { name: "file1.doc", size: 5000000 };
    wrapper.vm.onUploadFile(file2);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  it("removes a file from files array on removeFile method", () => {
    const file1 = { name: "file1.doc", size: 500000 };
    const file2 = { name: "file2.doc", size: 800000 };
    const file3 = { name: "file3.doc", size: 1200000 };
    wrapper.vm.files = [file1, file2, file3];

    wrapper.vm.removeFile(1);

    expect(wrapper.vm.files).toEqual([file1, file3]);
    expect(wrapper.vm.tempIndexToRemove).toBe(-1);
  });

  it("calls onUploadFile method with the file on onSubmitClick method", () => {
    const fileMock = { name: "test.doc", size: 1000000 };
    wrapper.vm.onUploadFile = jest.fn();

    wrapper.vm.onSubmitClick({ target: { files: [fileMock] } });
    expect(wrapper.vm.onUploadFile).toHaveBeenCalledWith(fileMock);

    wrapper.vm.onSubmitClick(null);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")?.length).toBe(1);
  });

  it("calls onUploadFile method with the file on onSubmitDrag method", () => {
    const fileMock = { name: "test.doc", size: 1000000 };
    const eventMock = {
      preventDefault: jest.fn(),
      dataTransfer: { files: [fileMock] }
    };
    wrapper.vm.onUploadFile = jest.fn();

    wrapper.vm.onSubmitDrag(eventMock);
    expect(wrapper.vm.onUploadFile).toHaveBeenCalledWith(fileMock);
    expect(wrapper.vm.isDragFile).toBe(false);

    wrapper.vm.onSubmitDrag({ ...eventMock, dataTransfer: null });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")?.length).toBe(1);
    expect(wrapper.vm.isDragFile).toBe(false);
  });

  it("calls setDefault method and emits update:modelValue event on resetTempsFile method", () => {
    wrapper.vm.setDefault();
    expect(wrapper.emitted("update:modelValue")?.length).toBe(1);
    expect(wrapper.vm.files).toEqual([]);
    expect(wrapper.vm.isDataValidate).toBe(false);
    expect(wrapper.vm.loadingUpload).toBe(false);
    expect(wrapper.vm.isDragFile).toBe(false);

    wrapper.vm.resetTempsFile();
    expect(wrapper.vm.files).toEqual([]);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.vm.isDataValidate).toBe(false);
  });

  it("calls ellipsisString utility function", () => {
    const value = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
    const expectedResult =
      "Lorem ipsum dolor sit amet, consectetur adipiscing...";
    expect(wrapper.vm.ellipsisString(value)).toBe(expectedResult);
  });
});

describe("Test Upload File Forum Components", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = shallowMount(UploadFileForum, {
            props: {
                modelValue: "",
                type: "",
                isClear: true,
                isDraggable: true,
                maxSize: 256, //mb
                url: "",
                name: "",
                customClass: "",
                caption: "",
                fileCaption: "",
                allowed: "",
                showPreviewImage: false,
                captionError: "",
                maxFile: 1
            }
        });
    })
    afterEach(() => {
        wrapper.unmount();
    });
    test("should render component upload file forum successfully", () => {
        expect(wrapper).toBeTruthy();
    });
    test("on ellipsis string length", () => {
        expect(wrapper.vm.ellipsisString("my-file-attachments").length).toEqual(19);
    });
    test("on set default", () => {
        wrapper.vm.setDefault();
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.files).toStrictEqual([]);
        expect(wrapper.vm.loadingUpload).toBeFalsy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on set value", () => {
        wrapper.vm.setValue(new File([""], "file-forum.docx", { type: "application/docx", lastModified: new Date().getTime() }));
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.files.length).toEqual(1);
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on set drag and drop", () => {
        wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, true);
        expect(wrapper.vm.isDragFile).toBeTruthy();
    });
    test("on set error upload file forum", () => {
        wrapper.vm.setError();
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on reset temps file", () => {
        wrapper.vm.resetTempsFile();
        expect(wrapper.vm.files.length).toEqual(0);
        expect(wrapper.vm.isDataValidate).toBeFalsy();
    });
    test("on upload file", () => {
        wrapper.vm.onUploadFile(new File([""], "file-forum.docx", { type: "application/docx", lastModified: new Date().getTime() }));
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.files.length).toEqual(1);
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on upload file if size file more than max size", () => {
        const file = new File([""], "file-forum.docx", { type: "application/docx", lastModified: new Date().getTime() })
        Object.defineProperty(file, 'size', { value: 1024 * 1024 * 260 })
        wrapper.vm.onUploadFile(file);
        expect(wrapper.vm.isDataValidate).toBeTruthy();
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on remove file", () => {
        wrapper.vm.setValue(new File([""], "file-forum.docx", { type: "application/docx", lastModified: new Date().getTime() }));
        wrapper.vm.removeFile(0);
        expect(wrapper.vm.files).toStrictEqual([]);
        wrapper.vm.removeFile(-1);
        expect(wrapper.vm.files).toStrictEqual([]);
    });
    test("on submit click if any file", () => {
        wrapper.vm.onSubmitClick({
            target: {
                files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
            }
        });
        expect(wrapper.vm.isDataValidate).toBeFalsy();
        expect(wrapper.vm.files.length).toEqual(1);
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit click if amount of file more than max file", () => {
        const files = [
            new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() }),
            new File([""], "file.docx", { type: "application/docx", lastModified: new Date().getTime() })
        ]
        wrapper.vm.onSubmitClick({
            target: {
                files
            }
        });
        expect(wrapper.vm.files.length).toEqual(1);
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
    test("on submit drag if no file", () => {
        wrapper.vm.onSubmitDrag({
            dataTransfer: {
                files: { length: 0 }
            },
            preventDefault: jest.fn()

        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit drag if amount of file more than max file", () => {
        const files = [
            new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() }),
            new File([""], "file.docx", { type: "application/docx", lastModified: new Date().getTime() })
        ]
        wrapper.vm.onSubmitDrag({
            dataTransfer: {
                files,
            },
            preventDefault: jest.fn()

        });
        expect(wrapper.vm.files.length).toEqual(1);
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
    test("on submit drag if any file", () => {
        wrapper.vm.onSubmitDrag({
            dataTransfer: {
                files: [new File([""], "siap-di-kargo-uml.png", { type: "image/png", lastModified: new Date().getTime() })]
            },
            preventDefault: jest.fn()
        });
        expect(wrapper.vm.isDragFile).toBeFalsy();
    });
});   
