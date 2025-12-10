import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import UploadFile from "@/app/ui/components/upload-file/index.vue";

const FileReaderMock: any = {
  onload: null,
  readAsBinaryString: jest.fn()
};
const XLSXMock = {
  read: jest.fn(() => ({
    SheetNames: ["Sheet1", "Sheet2"],
    Sheets: {
      Sheet1: {},
      Sheet2: {}
    }
  })),
  utils: {
    // eslint-disable-next-line @typescript-eslint/camelcase
    sheet_to_json: jest.fn().mockReturnValue([
      [
        "start_weight",
        "end_weight",
        "publish_rate",
        "shipping_surcharge",
        "document_surcharge"
      ],
      [" 23", "52", "33 ", " 235", "53"],
      ["5 5", "58 ", "32", "53,5 ", "2 "]
    ])
  }
};

// https://stackoverflow.com/questions/58331840/how-can-i-mock-filereader-with-jest
Object.defineProperty(global, "FileReader", {
  writable: true,
  value: jest.fn().mockImplementation(() => FileReaderMock)
});
jest.doMock("xlsx", () => XLSXMock);

describe("Test Upload File Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(UploadFile, {
      props: {
        type: "csv, xlsx",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
  });

  afterEach(() => {
    wrapper.unmount();
  });

  test("should render component upload file successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("on ellipsis string length", () => {
    expect(wrapper.vm.ellipsisString("my-file-attachments").length).toEqual(19);
  });

  test("on set default", () => {
    wrapper.vm.setDefault();
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.fileName).toStrictEqual("");
    expect(wrapper.vm.loadingUpload).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on set value", () => {
    wrapper.vm.setDefault();
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.fileName).toStrictEqual("");
    expect(wrapper.vm.loadingUpload).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on set value if format type not image", () => {
    wrapper.vm.setValue(
      new File([""], "siap-di-kargo-uml.docx", {
        type: "application/docx",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.fileName).toStrictEqual("siap-di-kargo-uml.docx");
    expect(wrapper.vm.loadingUpload).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on set drag and drop", () => {
    wrapper.vm.setDragAndDrop({ preventDefault: () => jest.fn() }, true);
    expect(wrapper.vm.isDragFile).toBeTruthy();
  });

  test("on upload file image format jpg", () => {
    wrapper.vm.onUploadImage(
      new File([""], "my-files.jpg", {
        type: "image/jpg",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on upload file image format jpeg", () => {
    wrapper.vm.onUploadImage(
      new File([""], "my-files.jpeg", {
        type: "image/jpeg",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isFileImage).toBeTruthy();
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on upload file image format png", () => {
    wrapper.vm.onUploadImage(
      new File([""], "my-files.png", {
        type: "image/png",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on upload file image if file docx", () => {
    wrapper.vm.onUploadImage(
      new File([""], "siap-di-kargo-uml.docx", {
        type: "application/docx",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on upload file image if file more than max size", () => {
    const file = new File([""], "siap-di-kargo-uml.png", {
      type: "image/png",
      lastModified: new Date().getTime()
    });
    Object.defineProperty(file, "size", { value: 1024 * 1024 * 300 });
    wrapper.vm.onUploadImage(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on upload pdf document", () => {
    wrapper.vm.onUploadPDFDocument(
      new File([""], "siap-di-kargo-uml.pdf", {
        type: "application/pdf",
        lastModified: new Date().getTime()
      })
    );
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on upload pdf document if file more than max size", () => {
    const file = new File([""], "siap-di-kargo-uml.pdf", {
      type: "application/pdf",
      lastModified: new Date().getTime()
    });
    Object.defineProperty(file, "size", { value: 1024 * 1024 * 300 });
    wrapper.vm.onUploadPDFDocument(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on upload pdf document if file not pdf", () => {
    const file = new File([""], "siap-di-kargo-uml.img", {
      type: "image/img",
      lastModified: new Date().getTime()
    });
    Object.defineProperty(file, "size", { value: 1024 * 1024 * 300 });
    wrapper.vm.onUploadPDFDocument(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on upload csv ", () => {
    const file = new File([""], "siap-di-kargo-uml.csv", {
      type: "application/csv",
      lastModified: new Date().getTime()
    });
    wrapper.vm.onUploadCsv(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on upload csv if file not csv", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "csv, xlsx",
        isClear: false,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        statusReset: false,
        isMax: true,
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const file = new File([""], "siap-di-kargo-uml.img", {
      type: "image/img",
      lastModified: new Date().getTime()
    });
    wrapper.vm.onUploadCsv(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("should get error space in excel", async () => {
    wrapper = mount(UploadFile, {
      props: {
        type: "xlsx",
        isClear: true,
        maxRows: 160000,
        checkColumn: [
          {
            column: "start_weight",
            type: "number"
          },
          {
            column: "end_weight",
            type: "number"
          },
          {
            column: "publish_rate",
            type: "number"
          },
          {
            column: "shipping_surcharge",
            type: "number"
          },
          {
            column: "document_surcharge",
            type: "number"
          }
        ]
      }
    });

    await wrapper.vm.onUploadExcel({ name: "test.xlsx" });
    FileReaderMock.onload({
      target: { result: "fake-xlsx-data" }
    });

    // Add your assertions here
    expect(wrapper.vm.errorColumnMessage).toBe("");
  });

  test("should not get error message excel", async () => {
    wrapper = mount(UploadFile, {
      props: {
        type: "xlsx",
        isClear: true,
        maxRows: 160000,
        checkColumn: [
          {
            column: "start_weight",
            type: "number"
          },
          {
            column: "end_weight",
            type: "number"
          },
          {
            column: "publish_rate",
            type: "number"
          },
          {
            column: "shipping_surcharge",
            type: "number"
          },
          {
            column: "document_surcharge",
            type: "number"
          }
        ]
      }
    });

    XLSXMock.utils.sheet_to_json.mockReturnValue([]);
    await wrapper.vm.onUploadExcel({ name: "test.xlsx" });
    FileReaderMock.onload({
      target: { result: "fake-xlsx-data" }
    });

    // Add your assertions here
    expect(wrapper.vm.errorColumnMessage).toBe("");
  });

  test("on upload excel if file not excel", () => {
    const file = new File([""], "siap-di-kargo-uml.img", {
      type: "image/img",
      lastModified: new Date().getTime()
    });
    wrapper.vm.onUploadExcel(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.loadingUpload).toBeFalsy();
  });

  test("on submit click if not includes on type", () => {
    const file = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.pdf", {
            type: "application/pdf",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    wrapper.vm.onSubmitClick(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on submit click if empty file", () => {
    const file = { target: { files: [] } };
    wrapper.vm.onSubmitClick(file);
    expect(wrapper.vm.isDataRemoved).toBeTruthy();
  });

  test("on submit click if file csv", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "csv",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const file = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.csv", {
            type: "application/csv",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    wrapper.vm.onSubmitClick(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on submit click if file xlsx", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "xlsx",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const file = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.xlsx", {
            type: "application/xlsx",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    wrapper.vm.onSubmitClick(file);
    expect(wrapper.vm.isDataValidate).toBeTruthy();
  });

  test("on submit click if file pdf", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "pdf",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "pdf",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const file = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.pdf", {
            type: "application/pdf",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    wrapper.vm.onSubmitClick(file);
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    wrapper.unmount();
  });

  test("on submit click if file image", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "image, jpg",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "image, jpg",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const myFile = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.jpg", {
            type: "image/jpg",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    Object.defineProperty(myFile, "size", { value: 10 });
    wrapper.vm.onSubmitClick(myFile);
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on submit click if file zip", () => {
    wrapper = shallowMount(UploadFile, {
      props: {
        type: "zip",
        isClear: true,
        isDraggable: true,
        maxRows: 100000,
        maxSize: 256, //mb
        url: "",
        name: "",
        statusReset: false,
        isMax: true,
        customClass: "",
        caption: "",
        allowed: "zip",
        changeCustom: false,
        showPreviewImage: false,
        isShowRemarkError: true,
        titleChange: "Ubah File"
      }
    });
    const myFile = {
      target: {
        files: [
          new File([""], "siap-di-kargo-uml.zip", {
            type: "application/zip",
            lastModified: new Date().getTime()
          })
        ]
      }
    };
    Object.defineProperty(myFile, "size", { value: 10 });
    wrapper.vm.onSubmitClick(myFile);
    expect(wrapper.vm.isDataValidate).toBeFalsy();
  });

  test("on submit drag if no file", () => {
    wrapper.vm.onSubmitDrag({
      preventDefault: () => jest.fn(),
      dataTransfer: {
        files: []
      }
    });
    expect(wrapper.vm.fileName).toStrictEqual("");
    expect(wrapper.vm.loadingUpload).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on submit drag if csv file", () => {
    wrapper.vm.onSubmitDrag({
      preventDefault: () => jest.fn(),
      dataTransfer: {
        files: [
          new File([""], "siap-di-kargo-uml.csv", {
            type: "application/csv",
            lastModified: new Date().getTime()
          })
        ]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on submit drag if xlsx file", () => {
    wrapper.vm.onSubmitDrag({
      preventDefault: () => jest.fn(),
      dataTransfer: {
        files: [
          new File([""], "siap-di-kargo-uml.xlsx", {
            type: "application/xlsx",
            lastModified: new Date().getTime()
          })
        ]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeTruthy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on submit drag if pdf file", () => {
    wrapper.vm.onSubmitDrag({
      preventDefault: () => jest.fn(),
      dataTransfer: {
        files: [
          new File([""], "siap-di-kargo-uml.pdf", {
            type: "application/pdf",
            lastModified: new Date().getTime()
          })
        ]
      }
    });
    expect(wrapper.vm.isDataValidate).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("on submit drag if img file", () => {
    wrapper.vm.onSubmitDrag({
      preventDefault: () => jest.fn(),
      dataTransfer: {
        files: [
          new File([""], "siap-di-kargo-uml.jpg", {
            type: "image/jpg",
            lastModified: new Date().getTime()
          })
        ]
      }
    });
    expect(wrapper.vm.fileName).toStrictEqual("");
    expect(wrapper.vm.loadingUpload).toBeFalsy();
    expect(wrapper.vm.isDragFile).toBeFalsy();
  });

  test("should validate column", async () => {
    wrapper = mount(UploadFile, {
      props: {
        type: "csv",
        isClear: true,
        maxRows: 160000,
        checkColumn: [
          {
            column: "start_weight",
            type: "number"
          },
          {
            column: "end_weight",
            type: "number"
          },
          {
            column: "publish_rate",
            type: "number"
          },
          {
            column: "shipping_surcharge",
            type: "number"
          },
          {
            column: "document_surcharge",
            type: "number"
          }
        ]
      }
    });

    const mockData = [
      [
        "origin_city_code",
        "destination_city_code",
        "service_type",
        "product_name",
        "start_weight",
        "end_weight",
        "rate_type",
        "range_type",
        "publish_rate",
        "shipping_surcharge",
        "document_surcharge"
      ],
      [
        "CGK",
        "CGK",
        "package",
        "REGPACK",
        " 1",
        "1000 ",
        "per_kg",
        "CHARGEABLE_weight",
        " 2000",
        "2300 ",
        "1000"
      ],
      [
        "CGK",
        "CGK",
        "package",
        "REGPACK",
        " 1",
        "1000 ",
        "per_kg",
        "CHARGEABLE_weight",
        "2000",
        "2300 ",
        " 1000"
      ]
    ];
    expect(wrapper.vm.onValidateColumn(mockData).join(", ")).toBe(
      "start_weight, end_weight, publish_rate, shipping_surcharge, document_surcharge"
    );
  });
});
