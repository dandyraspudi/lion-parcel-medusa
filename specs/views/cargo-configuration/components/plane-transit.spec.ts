import { CargoController } from "@/app/ui/controllers/CargoController";
import PlaneTransit from "@/app/ui/views/route/cargo-configuration/components/plane-transit.vue";
import { AirportData, AirportDetail } from "@/domain/entities/Cargo";
import { SchedulePlane } from "@/domain/entities/CargoConfiguration";
import { VueWrapper, mount } from "@vue/test-utils";
import PvDropdown from "primevue/dropdown";
import { getAirportList } from "../../../mocks/controllers/cargo-controller";
import { debounce } from "lodash";

const mockData: SchedulePlane[] = [];
describe("Test plane transit component", () => {
  let wrapper: VueWrapper<any>;
  let isDefaultValue = false;
  const factory = () =>
    mount(PlaneTransit, {
      props: {
        schedules: mockData,
        isDefaultValue
      },
      global: {
        stubs: {
          PvDropdown,
          Icons: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render plane transit", () => {
    mockData.push(
      new SchedulePlane({
        idParent: 0,
        endTime: "mock",
        flightDay: "mock",
        flightNo: "mock",
        departureDate: "mock",
        departureTime: "mock",
        arrivalDate: "mock",
        arrivalTime: "mock",
        isTransit: false,
        orderTransit: 1,
        transit: [new SchedulePlane()]
      })
    );
    wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should add transit", async () => {
    await wrapper.findAll("button")[0].trigger("click");
    expect(wrapper.vm.schedules[0].transit.length).toBe(2);
  });

  it("should add schedule", async () => {
    wrapper.vm.addSchedule();
    expect(wrapper.vm.schedules.length).toBe(2);
  });

  it("should show modal confirm delete schedule", async () => {
    Array(3)
      .fill("")
      .forEach((_, i: number) => {
        mockData.push(
          new SchedulePlane({
            idParent: i,
            endTime: "mock",
            flightDay: "mock",
            flightNo: "mock",
            departureDate: "mock",
            departureTime: "mock",
            arrivalDate: "mock",
            arrivalTime: "mock",
            isTransit: false,
            airportOrigin: "CGK",
            airportDestination: "JOG",
            orderTransit: 1,
            status: i === 0 ? "INACTIVE" : "active",
            transit: [
              new SchedulePlane({
                airportOrigin: "CGK",
                airportDestination: "JOG"
              })
            ]
          })
        );
      });
    wrapper = factory();
    wrapper.vm.confirmDeleteSchedule(2, 1);
    expect(wrapper.vm.showDeleteConfirmation).toBeTruthy();
  });

  it("should cancel modal confirm delete schedule", () => {
    wrapper.vm.closeConfirmation();
    expect(wrapper.vm.showDeleteConfirmation).toBeFalsy();
  });

  it("should add schedule and transit", () => {
    jest.useFakeTimers();
    isDefaultValue = true;
    CargoController.airportDetailOrigin = new AirportDetail("SUB", "SUB");
    CargoController.airportDetailDestination = new AirportDetail("SUB", "SUB");
    CargoController.getAirportDetailOrigin = jest.fn().mockResolvedValue(true);
    CargoController.getAirportDetailDestination = jest
      .fn()
      .mockResolvedValue(true);
    wrapper = factory();
    wrapper.vm.dataSchedule = [
      new SchedulePlane({ airportOrigin: "CGK", airportDestination: "JOG" })
    ];
    wrapper.vm.activeDataSchedule[0].transit[0].airportOrigin = "CGK";
    wrapper.vm.activeDataSchedule[0].transit[0].airportDestination = "JOG";
    CargoController.airportDetailOrigin = new AirportDetail("CGK", "CGK");
    CargoController.airportDetailDestination = new AirportDetail("JOG", "JOG");
    wrapper.vm.getAirportOriginName();
    wrapper.vm.getAirportDestinationName();

    mockData.length = 0;
    CargoController.airportDataOrigin.data = [
      new AirportData("CGK", "CGK", "CGK", "CGK"),
      new AirportData("JOG", "JOG", "JOG", "JOG")
    ];
    CargoController.airportDataDestination.data = [
      new AirportData("CGK", "CGK", "CGK", "CGK"),
      new AirportData("JOG", "JOG", "JOG", "JOG")
    ];
    wrapper = factory();
    wrapper.vm.onValidateCutOffTime();
    wrapper.vm.addSchedule();
    expect(wrapper.vm.schedules.length).toEqual(2);
    wrapper.vm.addTransit(1);
    expect(wrapper.vm.schedules[0].transit.length).toEqual(1);
  });

  it("should handle validate cut time off", () => {
    wrapper.vm.onValidateCutOffTime();
    wrapper.vm.formatCutOffDayValue({
      value: "2023-03-07 06:00:00:000 UTC",
      index: 0
    });
    wrapper.vm.formatCutOffTimeValue({
      value: "2023-03-07 06:00:00:000 UTC",
      index: 0
    });
    expect(wrapper.vm.dataShedule[2].isError).toBeFalsy();
    wrapper.vm.schedules[0].flightDay = { id: 1 };
    wrapper.vm.schedules[1].flightDay = { id: 1 };
    wrapper.vm.schedules[0].endTime = new Date(
      "2023-07-05T14:12:54+07:00"
    ).toISOString();
    wrapper.vm.schedules[1].endTime = new Date(
      "2023-07-05T14:11:54+07:00"
    ).toISOString();
    wrapper.vm.onValidateCutOffTime();
    expect(wrapper.vm.dataShedule[2].isError).toBeTruthy();

    wrapper.vm.schedules[0].flightDay = { id: 2 };
    wrapper.vm.schedules[1].flightDay = { id: 1 };
    wrapper.vm.onValidateCutOffTime();
    expect(wrapper.vm.dataShedule[2].isError).toBeTruthy();
  });

  it("should delete schedule", async () => {
    wrapper.vm.schedules[0].idParent = 1;
    wrapper.vm.schedules[0].transit = [
      new SchedulePlane({
        airportOrigin: "CGK",
        airportDestination: "JOG",
        orderTransit: 2
      }),
      new SchedulePlane({
        airportOrigin: "CGK",
        airportDestination: "JOG",
        orderTransit: 3
      }),
      new SchedulePlane({
        airportOrigin: "CGK",
        airportDestination: "JOG",
        orderTransit: 4
      })
    ];

    wrapper.vm.idParent = 1;
    wrapper.vm.orderTransit = 1;
    wrapper.vm.deleteSchedule();
    expect(wrapper.vm.schedules[0].status).toEqual("INACTIVE");

    wrapper.vm.idParent = 1;
    wrapper.vm.orderTransit = 2;
    wrapper.vm.deleteSchedule();
    expect(wrapper.vm.schedules[0].transit[0].orderTransit).toEqual(2);
    expect(wrapper.vm.schedules[0].transit[1].orderTransit).toEqual(3);
  });

  it("should filter cutoff time by status", () => {
    expect(wrapper.vm.filterCutOffTimeByStatus.length).toEqual(1);
    isDefaultValue = false;
    wrapper = factory();
    expect(wrapper.vm.filterCutOffTimeByStatus.length).toEqual(2);
  });

  it("should fetch airport", async () => {
    jest.mock("lodash/debounce", () => debounce);
    jest.useFakeTimers();
    wrapper = factory();
    await wrapper.vm.fetchAirport();
    jest.runOnlyPendingTimers();
    debounce(getAirportList, 250);
  });
  it("should handle option day transit", () => {
    wrapper = factory();
    wrapper.vm.optionDayTransit({ isTransit: true });
    expect(wrapper).toBeTruthy();
  });
  test("on numberOnly", () => {
    wrapper.vm.numberOnly("abc123");
    expect(wrapper.vm.numberOnly("abc123")).toBe("123");
});
});
