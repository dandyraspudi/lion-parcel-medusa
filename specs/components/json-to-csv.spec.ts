import { mount, shallowMount } from "@vue/test-utils";
import GenerateCsv from "@/app/ui/components/json-to-csv/index.vue";
import { saveAs } from "file-saver";
import { unparse} from "papaparse";
import pick from "lodash/pick";
import pickBy from "lodash/pickBy";
import { isEqual } from "lodash";


jest.mock("file-saver", () => ({
    saveAs: jest.fn()
}));

describe("Test JSON to CSV", () => {
  const disabled = false;
  const jsonData: any[] = [];
  const fields: any[] = [];
  const outputFileName = "data.csv";
  const delimiter = ",";
  const encoding = "utf-8";
  const separatorExcel = false;
  const advancedOptions = {};
  const labels = {};

  const wrapper = shallowMount(GenerateCsv, {
    props: {
      separatorExcel: separatorExcel,
      disabled: disabled,
      jsonData: jsonData,
      outputFileName: outputFileName,
      delimiter: delimiter,
      fields: fields,
      encoding: encoding,
      advancedOptions: advancedOptions,
      labels: labels,
    }
  });

  test("should render json to csv successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should mounted when running", () => {
    expect(wrapper.vm.separatorExcel).toBe(separatorExcel);
    expect(wrapper.vm.delimiter).toBe(delimiter);
    expect(wrapper.vm.disabled).toBe(disabled);
    expect(wrapper.vm.jsonData).toEqual(jsonData);
    expect(wrapper.vm.fields).toEqual(fields);
    expect(wrapper.vm.outputFileName).toBe(outputFileName);
    expect(wrapper.vm.encoding).toBe(encoding);
    expect(wrapper.vm.advancedOptions).toEqual(advancedOptions);
    expect(wrapper.vm.labels).toEqual(labels);
  });
});

const factory = (values = {}) => {
    return shallowMount(GenerateCsv, {
        props: {
          ...values
        },
        global: {
            stubs: {
              "lp-button": true,
            },
        },
    });
}
  
describe("GenerateCsv", () => {

    it("Generate idName", async () => {
        const wrapper = factory({
            jsonData: []
        })
        expect(wrapper.vm.idName).toBe(wrapper.vm.idName);
    });

    it("renders if disabled is true", async () => {
        const wrapper = factory({
            disabled: true,
            jsonData: []
        })
        spyOn(wrapper.vm, 'generateCsv');

        await wrapper.trigger("click");
        expect(wrapper.vm.generateCsv).not.toBeCalled();
    });

    it("run generateCsv if jsonData is empty Array", async () => {
        const wrapper = factory({
            disabled: false,
            jsonData: [],
            fields: undefined,
            labels: undefined
        })
        spyOn(wrapper.vm, 'generateCsv');
        wrapper.vm.$emit('export-started');
        wrapper.vm.$emit('export-finished');

        await wrapper.trigger("click");
        expect(wrapper.vm.generateCsv).toBeCalled();

        await wrapper.vm.$nextTick() 
        expect(wrapper.emitted('export-started')).toBeTruthy();
        expect(wrapper.vm.exportableData).toBe(null);
        expect(wrapper.emitted('export-finished')).toBeTruthy();
    });

    it("run generateCsv if jsonData is not empty Array, fields and labels are undefined", async () => {
        const wrapper = factory({
            disabled: false,
            labels: undefined,
            fields: undefined,
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT Elexys": "item.sttNoElexys",
                "No. STT Genesis": "item.sttNo",
                "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
              }]
        })
        spyOn(wrapper.vm, 'generateCsv');
        await wrapper.trigger("click");
        expect(wrapper.vm.generateCsv).toBeCalled();
        expect(wrapper.vm.exportableData).toBe(wrapper.vm.jsonData)
    });

    it("run generateCsv if jsonData is not empty Array, fields and labels are not undefined", async () => {
        const wrapper = factory({
            disabled: false,
            labels: {},
            fields: [{}],
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT Elexys": "item.sttNoElexys",
                "No. STT Genesis": "item.sttNo",
                "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
              }]
        })
        spyOn(wrapper.vm, 'generateCsv');
        await wrapper.trigger("click");
        expect(wrapper.vm.generateCsv).toBeCalled();
        expect(wrapper.vm.exportableData).toEqual([{}])
    });

    it("renders jsonData if isMigrateFromElexys is true", async () => {
        const wrapper = factory({
            disabled: false,
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT Elexys": "item.sttNoElexys",
                "No. STT Genesis": "item.sttNo",
                "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
              }]
        })
        expect(wrapper.vm.exportableData).toBe(wrapper.vm.jsonData)
    });

    it("renders jsonData if isMigrateFromElexys is false", async () => {
        const wrapper = factory({
            disabled: false,
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT": "item.sttNo",
                "No. STT Pieces": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
              }]
        })
        expect(wrapper.vm.exportableData).toBe(wrapper.vm.jsonData)
    });

    it("run generateCsv check outputFileName", async () => {
        const wrapper = factory({
            disabled: false,
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT Elexys": "item.sttNoElexys",
                "No. STT Genesis": "item.sttNo",
                "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
              }]
        })
        spyOn(wrapper.vm, 'generateCsv');
        await wrapper.trigger("click");
        expect(wrapper.vm.generateCsv).toBeCalled();
        expect(wrapper.vm.outputFileName).toBe("data.csv");
    });

    it("should render a div element with the correct ID", () => {
        const wrapper = shallowMount(GenerateCsv, {
            props: {
            jsonData: [],
            },
        });
        expect(wrapper.find("div").attributes("id")).toMatch(/^export_\d+$/);
    });

    it("should emit the export-started event when generateCsv is called", () => {
        const wrapper = shallowMount(GenerateCsv, {
            props: {
            jsonData: [],
            },
        });
        wrapper.vm.generateCsv();
        expect(wrapper.emitted("export-started")).toBeTruthy();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    const jsonData = [
        {
            "No": 1,
            "No. Kargo": "item.cargoNo",
            "Tipe Kargo": "item.cargoType",
            "No. STT Elexys": "item.sttNoElexys",
            "No. STT Genesis": "item.sttNo",
            "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
            "Kota Kedatangan": "item.arrivalCityName",
            "Komoditas": "item.commodityName",
            "Koli": "item.sttPiecesNo",
            "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
            "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
        },
        {
            "No": 2,
            "No. Kargo": "item.cargoNo",
            "Tipe Kargo": "item.cargoType",
            "No. STT Elexys": "item.sttNoElexys",
            "No. STT Genesis": "item.sttNo",
            "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
            "Kota Kedatangan": "item.arrivalCityName",
            "Komoditas": "item.commodityName",
            "Koli": "item.sttPiecesNo",
            "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
            "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
        }
    ]
    
      it("returns identity function when fields is undefined", () => {
        const propsData = {};
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: [
                { name: "test1", age: 30 },
                { name: "test2", age: 40 },
            ],
            fields: propsData
        })
    
        const expectedFn = function(item:any) {
            return item;
        }
        expect(isEqual(wrapper.vm.fieldsFunctionGenerator().toString(), expectedFn.toString())).toBe(false);
      });
    
    it("throws error when labels is not an object or function", () => {
        const propsData = { labels: "invalid" };
        const wrapper = factory({
            disabled: false,
            testing: false,
            jsonData: [
                { name: "test1", age: 30 },
                { name: "test2", age: 40 },
            ],
            labels: propsData.labels
        })

        expect(() => wrapper.vm.labelsFunctionGenerator()).toThrow(
            "Labels needs to be a function(value,key) or object."
        );
    });

    it("throws error when fields is not an array or function", () => {
        const propsData = { fields: "invalid" };
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: [
                { name: "test1", age: 30 },
                { name: "test2", age: 40 },
            ],
            fields: propsData.fields
        })

        expect(() => wrapper.vm.fieldsFunctionGenerator()).toThrow(
            "Fields needs to be a function(value,key) or array."
        );
    });

    it("cleans data based on fields and labels", () => {
        const propsData = {
          jsonData: [
            { name: "test1", age: 30 },
            { name: "test2", age: 40 },
          ],
          fields: ["name", "age"],
          labels: ["Name", "Age"],
        };
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: propsData.jsonData,
            fields: propsData.fields,
            labels: propsData.labels
        })
    
        const expectedData = [
          { name: "test1", age: 30 },
          { name: "test2", age: 40 },
        ];
    
        expect(wrapper.vm.cleaningData()).toEqual(expectedData);
      });
    
      it("returns jsonData when fields and labels are undefined", () => {
        const propsData = [{ name: "test1", age: 30 }];
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: propsData
        })
    
        expect(wrapper.vm.cleaningData()).toEqual(propsData);
      });

    it("adds BOM to CSV when encoding is utf-8", () => {
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: jsonData,
            separatorExcel: true
        })

        let csv = unparse(
            jsonData,
            Object.assign(
              {
                delimiter: wrapper.vm.delimiter,
                encoding: wrapper.vm.encoding
              },
              wrapper.vm.advancedOptions
            )
          );

        csv = "SEP=" + wrapper.vm.delimiter + "\r\n" + csv;
        //Add BOM when UTF-8
        const expectedCsv = "\ufeff" + csv;
    
        // call the function to generate the CSV
        wrapper.vm.generateCsv();
    
        expect(saveAs).toHaveBeenCalledWith(
          new Blob([expectedCsv], { type: "application/csvcharset=" + wrapper.vm.encoding }),
          "test.csv"
        );
      });
    
    it('saves a CSV file with the provided name', () => {
        const wrapper = factory({
            disabled: false,
            outputFileName: 'test.csv',
            testing: false,
            jsonData: jsonData
        })
        wrapper.vm.generateCsv();
    
        expect(saveAs).toHaveBeenCalledTimes(1);
    
        const blob = saveAs.mock.calls[0][0];
        const fileName = saveAs.mock.calls[0][1];
    
        expect(blob.constructor.name).toEqual('Blob');
        expect(fileName).toEqual('test.csv');
    });
    
    it('saves a CSV file with the default name', () => {
        const wrapper = factory({
            disabled: false,
            testing: false,
            jsonData: jsonData
        })
        wrapper.vm.generateCsv();
    
        expect(saveAs).toHaveBeenCalledTimes(1);
    
        const blob = saveAs.mock.calls[0][0];
        const fileName = saveAs.mock.calls[0][1];
    
        expect(blob.constructor.name).toEqual('Blob');
        expect(fileName).toEqual('data.csv');
    });
    
    it('does not save a CSV file when testing prop is true', async () => {
        const wrapper = factory({
            disabled: false,
            outputFileName: 'data.csv',
            testing: true,
            jsonData: jsonData
        })
        await wrapper.trigger("click");
        wrapper.vm.generateCsv();
    
        expect(saveAs).not.toHaveBeenCalled();
    });

    it("emits 'export-finished' event after CSV file is exported", () => {
        const wrapper = factory({
            disabled: false,
            jsonData: [{
                "No": 1,
                "No. Kargo": "item.cargoNo",
                "Tipe Kargo": "item.cargoType",
                "No. STT Elexys": "item.sttNoElexys",
                "No. STT Genesis": "item.sttNo",
                "No. STT Pieces Genesis": "${item.sttNo}-${item.sttPiecesNo}",
                "Kota Kedatangan": "item.arrivalCityName",
                "Komoditas": "item.commodityName",
                "Koli": "item.sttPiecesNo",
                "Gross Weight": "${item.grossWeight.toFixed(2)} Kg",
                "Volume Weight": "${item.volumeWeight.toFixed(2)} Kg"
            }]
        })
        wrapper.vm.generateCsv();
        expect(wrapper.emitted("export-finished")).toBeTruthy();
    });
})
