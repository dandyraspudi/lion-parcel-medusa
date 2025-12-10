import CargoConfigurationForm from "@/app/ui/views/route/cargo-configuration/cargo-configuration-form/index.vue";
import SelectCity from "@/app/ui/components/module-genesis/select-city.vue";
import MultipleSelectCommodity from "@/app/ui/components/module-genesis/multiple-select-commodity.vue";
import MultipleSelectProduct from "@/app/ui/components/module-genesis/multiple-select-product.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import {
  closeMessageModal,
  showMessageModal
} from "../../../mocks/controllers/main-app-controller";
import { mount } from "@vue/test-utils";
import {
  CargoConfiguration,
  SchedulePlane
} from "@/domain/entities/CargoConfiguration";
import { OptionsClass } from "@/domain/entities/MainApp";
import { _onGetCLientMappingList, _onGetList } from "../../../mocks/controllers/client-controller";
import debounce from "lodash/debounce";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

let id = "";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("Test Cargo Configuration Form", () => {
ClientManagementController.getDetail = jest.fn().mockResolvedValue(true);

  const factory = () =>
    mount(CargoConfigurationForm, {
      global: {
        mocks: {
          $route: {
            params: {
              id: id
            }
          }
        },
        stubs: {
          DetailLayout,
          Title,
          SelectCity,
          MultipleSelectCommodity,
          MultipleSelectProduct,
          CustomDropdown: true
        }
      }
    });
  let wrapper;

  it("should render cargo configuration form", () => {
    wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should select transportation", () => {
    wrapper = factory();
    wrapper.findComponent("custom-dropdown-stub").vm.$emit("select", {
      name: "mock",
      value: "PLANE"
    });
    wrapper.findComponent("custom-dropdown-stub").vm.$emit("select", {
      name: "mock",
      value: "PLANE"
    });
    wrapper.findComponent("custom-dropdown-stub").vm.$emit("select", {
      name: "mock",
      value: "mock"
    });
    expect(wrapper.vm.form.transportationType.name).toBe("mock");
    expect(wrapper.vm.form.transportationType.value).toBe("mock");
    expect(wrapper.vm.form.vendor).toBe("");
  });

  it("should open page confirmation when route left and not answerLeavingPage", async () => {
    wrapper = factory();
    CargoConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );
    expect(wrapper.vm.leavePageConfirmation).toBeTruthy();
  });

  it("should leave page", () => {
    wrapper = factory();
    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    CargoConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );

    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    CargoConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      jest.fn()
    );
  });

  it("should close message modal onCloseSuccess", async () => {
    wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(closeMessageModal).toHaveBeenCalled();
  });

  it("should save form", async () => {
    wrapper = factory();
    wrapper.vm.onSaveForm();
    expect(showMessageModal).toHaveBeenCalled();

    id = "1";
    wrapper = factory();
    wrapper.vm.onSaveForm();
    expect(showMessageModal).toHaveBeenCalled();
  });

  it("should save config", async () => {
    wrapper = factory();
    wrapper.findComponent("custom-dropdown-stub").vm.$emit("select", {
      name: "mock",
      value: "PLANE"
    });
    wrapper.vm.onChangeSchedulePlanes()
    wrapper.vm.schedulePlanes = [new SchedulePlane({
      idParent: 1,
      endTime: new Date(new Date().getHours() + 1).toUTCString(),
      flightDay: new OptionsClass({}),
      flightNo: "MOCK-123",
      departureDate: new Date().toUTCString(),
      departureTime: new Date().toUTCString(),
      arrivalDate: new Date().toUTCString(),
      arrivalTime: new Date().toUTCString(),
      isTransit: false,
      airportOrigin: {
        airportCode: "ABU",
        airportName: "ABU - Bandar Udara Haliwen",
        cityCode: "ABU",
        cityName: "ATAMBUA"
      },
      airportDestination: {
        airportCode: "SUB",
        airportName: "SUB - Bandar Udara Internasional Juanda",
        cityCode: "SUB",
        cityName: "SURABAYA"
      },
      orderTransit: 1,
      transit: []
    })]
    wrapper.vm.form = new CargoConfiguration({
      id: 1,
      originCity: "mock",
      destinationCity: "mock",
      transportationType: { name: "mock", value: "PLANE" },
      vendor: "mock",
      schedulePlane: [],
      schedulePlaneForm: [],
      commodities: ["mock"],
      products: ["mock"],
      minimumWeight: "10,1",
      maximumWeight: "10,2",
      minimumVolume: "10,2",
      maximumVolume: "10,3",
      status: false,
      createdAt: "",
      createdBy: "",
      updatedAt: "",
      updatedBy: ""
    });
    wrapper.vm.isFormValid;
    wrapper.vm.saveConfig();
    wrapper.vm.$route.params = {};

    wrapper.vm.saveConfig();
    expect(showMessageModal).toHaveBeenCalled();
    expect(closeMessageModal).toHaveBeenCalled();

    factory();
    wrapper.vm.schedulePlanes = [
      new SchedulePlane({
        idParent: 1,
        endTime: new Date(new Date().getHours() + 1).toUTCString(),
        flightDay: new OptionsClass({}),
        flightNo: "MOCK-123",
        departureDate: new Date().toUTCString(),
        departureTime: new Date().toUTCString(),
        arrivalDate: new Date().toUTCString(),
        arrivalTime: new Date().toUTCString(),
        isTransit: false,
        airportOrigin: {
          airportCode: "ABU",
          airportName: "ABU - Bandar Udara Haliwen",
          cityCode: "ABU",
          cityName: "ATAMBUA"
        },
        airportDestination: {
          airportCode: "SUB",
          airportName: "SUB - Bandar Udara Internasional Juanda",
          cityCode: "SUB",
          cityName: "SURABAYA"
        },
        orderTransit: 1,
        transit: [
          new SchedulePlane({
            idParent: 1,
            endTime: new Date(new Date().getHours() + 1).toUTCString(),
            flightDay: new OptionsClass({}),
            flightNo: "MOCK-123",
            departureDate: new Date().toUTCString(),
            departureTime: new Date().toUTCString(),
            arrivalDate: new Date().toUTCString(),
            arrivalTime: new Date().toUTCString(),
            isTransit: false,
            airportOrigin: {
              airportCode: "ABU",
              airportName: "ABU - Bandar Udara Haliwen",
              cityCode: "ABU",
              cityName: "ATAMBUA"
            },
            airportDestination: {
              airportCode: "SUB",
              airportName: "SUB - Bandar Udara Internasional Juanda",
              cityCode: "SUB",
              cityName: "SURABAYA"
            },
            orderTransit: 1,
            transit: []
          })
        ]
      })
    ]

    wrapper.vm.isFormValid;
    wrapper.vm.saveConfig();
    wrapper.vm.$route.params = {};

    wrapper.vm.saveConfig();
    expect(showMessageModal).toHaveBeenCalled();
    expect(closeMessageModal).toHaveBeenCalled();
  });

  it("should render cut off time", async () => {
    id = "";
    wrapper = factory();
    expect(wrapper.vm.isEdit).toBeFalsy();
    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(1);

    wrapper.vm.addCutOffTime();
    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(2);

    wrapper.vm.formatCutOffTimeValue({
      value: new Date().toISOString(),
      index: 0
    });

    wrapper.vm.deleteCutOffTime(1);
    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(1);

    id = "1";
    wrapper = factory();
    expect(wrapper.vm.isEdit).toBeTruthy();

    wrapper.vm.formatCutOffTimeValue({
      value: "2023-03-07 06:00:00:000 UTC",
      index: 0
    });
    wrapper.vm.addCutOffTime();
    wrapper.vm.deleteCutOffTime(1);
    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(1);

    wrapper.vm.addCutOffTime();
    wrapper.vm.form.cargoConfigurationCutOffTime[1].ctId = 1;
    wrapper.vm.deleteCutOffTime(1);

    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(2);
    expect(wrapper.vm.form.cargoConfigurationCutOffTime[1].ctStatus).toBe(
      "INACTIVE"
    );

    wrapper.vm.onResetCutOffTime();
    expect(wrapper.vm.form.cargoConfigurationCutOffTime.length).toBe(1);
    expect(wrapper.vm.form.cargoConfigurationCutOffTime[0]).toMatchObject({
      ctTime: "",
      isError: false
    });
  });

  it("should set cut off time for plane", async () => {
    id = "";
    wrapper = factory();

    wrapper.vm.form = new CargoConfiguration({
      id: 1,
      originCity: "mock",
      destinationCity: "mock",
      transportationType: { name: "mock", value: "PLANE" },
      vendor: "mock",
      schedulePlane: [],
      schedulePlaneForm: [],
      commodities: ["mock"],
      products: ["mock"],
      minimumWeight: 10,
      maximumWeight: 100,
      minimumVolume: 10,
      maximumVolume: 100,
      status: false,
      createdAt: "",
      createdBy: "",
      updatedAt: "",
      updatedBy: ""
    });
    wrapper.vm.schedulePlanes = [
      new SchedulePlane({
        endTime: new Date().toISOString(),
        flightDay: "sunday",
        flightNo: "JT-023",
        departureDate: new Date().toISOString(),
        departureTime: new Date().toISOString(),
        arrivalDate: new Date().toISOString(),
        arrivalTime: new Date().toISOString(),
        transit: []
      }),
      new SchedulePlane({
        endTime: new Date().toISOString(),
        flightDay: "sunday",
        flightNo: "JT-023",
        departureDate: new Date().toISOString(),
        departureTime: new Date().toISOString(),
        arrivalDate: new Date().toISOString(),
        arrivalTime: new Date().toISOString(),
        transit: []
      })
    ];
    wrapper.vm.onCutOffTimePlane();
  });

  it("should get payload", async () => {
    id = "1";
    wrapper = factory();
    wrapper.vm.form = new CargoConfiguration({
      ...wrapper.vm.form,
      transportationType: { name: "mock", value: "PLANE" }
    });
    wrapper.vm.schedulePlanes = [
      {
        idParent: 0,
        ctId: 0,
        startTime: "",
        endTime: "2023-05-05T03:00:05.905Z",
        flightDay: {
          name: "Senin",
          value: "monday",
          id: 1
        },
        flightNo: "JT-123",
        departureDate: "",
        departureTime: "2023-05-05T03:00:22.274Z",
        arrivalDate: "",
        arrivalTime: "2023-05-05T05:00:23.960Z",
        isTransit: false,
        isError: false,
        orderTransit: 1,
        transit: [],
        key: 0,
        status: "ACTIVE",
        description: "",
        airportOrigin: {
          airportCode: "ABU",
          airportName: "ABU - Bandar Udara Haliwen",
          cityCode: "ABU",
          cityName: "ATAMBUA"
        },
        airportDestination: {
          airportCode: "SUB",
          airportName: "SUB - Bandar Udara Internasional Juanda",
          cityCode: "SUB",
          cityName: "SURABAYA"
        },
        dayTransit: 0
      }
    ];

    expect(wrapper.vm.cargoFlightPayload.length).toEqual(1);
    expect(
      wrapper.vm.cargoFlightTransitPayload(
        new SchedulePlane({
          transit: [
            new SchedulePlane({
              endTime: new Date().toISOString(),
              flightDay: "sunday",
              flightNo: "JT-023",
              departureDate: new Date().toISOString(),
              departureTime: new Date().toISOString(),
              arrivalDate: new Date().toISOString(),
              arrivalTime: new Date().toISOString()
            })
          ]
        })
      ).length
    ).toEqual(1);

    wrapper.vm.formatCutOffTimeValue({
      value: "2023-03-07 06:00:00:000 UTC",
      index: 0
    });
    expect(wrapper.vm.cutOffTimePayload.length).toEqual(1);
  });

  it("should convert to format", () => {
    id = "1";
    wrapper = factory();
    wrapper.vm.form = new CargoConfiguration({
      ...wrapper.vm.form,
      transportationType: { name: "mock", value: "PLANE" }
    });

    expect(wrapper.vm.formatInputNumber("MO111CK")).toBe("111");
  });

  it("should fetchClientBranch", () => {
    id = "1";
    wrapper = factory();
    wrapper.vm.clientValue = { id: 1233, name: "CLIENT" }
    wrapper.vm.fetchClientBranch("client")
    wrapper.vm.form = new CargoConfiguration({
      ...wrapper.vm.form,
      transportationType: { name: "mock", value: "PLANE" }
    });
    expect(_onGetList).toBeCalled();
  });

  it("should fetchClientBranch with mapping client parent id", () => {
    id = "1";
    wrapper = factory();

    wrapper.vm.fetchClientBranch("client")
    wrapper.vm.form = new CargoConfiguration({
      ...wrapper.vm.form,
      transportationType: { name: "mock", value: "PLANE" }
    });
  });

  test("on filterClientBranch", () => {
    wrapper = factory();
    wrapper.vm.clientValue = "";
    debounce(wrapper.vm.filterClientBranch("client"), 250)
    debounce(wrapper.vm.filterClientBranch(""), 250)
    expect(_onGetCLientMappingList).toBeCalled();
  });
  test("on SearchClientName ", () => {
    wrapper = factory();
    wrapper.vm.clientValue = "";
    debounce(wrapper.vm.onSearchClientName("client"), 250)
    expect(_onGetCLientMappingList).toHaveBeenCalled();
  });

  test("on onChangeClientBranch", async() => {
    wrapper = factory();
    wrapper.vm.clientBranchValue = [{ id: 111, name: "Client Ahmad" }];
    await wrapper.vm.onChangeClientBranch([{ id: 111, name: "Client Ahmad" }]);
    expect(_onGetCLientMappingList).toBeCalled();
    wrapper.vm.clientBranchValue = [{ id: 111, name: "Client Ahmad" } ,{ id: 112, name: "Client Mamagt"}];
    await wrapper.vm.onChangeClientBranch([{ id: 111, name: "Client Ahmad" }]);
    expect(wrapper.vm.clientBranchValue.length).toBe(2);
  });
  test("on onChangeClientBranch if id not yet", () => {
    wrapper = factory();
    wrapper.vm.clientBranchValue = [];
    wrapper.vm.onChangeClientBranch([]);
    expect(_onGetCLientMappingList).toBeCalled();
  });

  test("mappedCargoConfigurationClientBranch to be empty array if value all", () => {
    wrapper = factory();
    wrapper.vm.clientBranchValue = [{id: "all", display: "Semua"}];
    expect(wrapper.vm.mappedCargoConfigurationClientBranch).toEqual([]);
  });

});
