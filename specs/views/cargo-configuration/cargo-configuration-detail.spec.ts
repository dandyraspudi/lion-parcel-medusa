import CargoConfigurationDetail from "@/app/ui/views/route/cargo-configuration/cargo-configuration-detail/index.vue";
import TableSchedulePlane from "@/app/ui/views/route/cargo-configuration/cargo-configuration-detail/table-schedule-plane.vue";
import { CargoConfigurationController } from "@/app/ui/controllers/CargoConfigurationController";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import {
  CargoConfiguration,
  ClientBranch,
  SchedulePlaneCargo,
  SchedulePlaneCargoDetail,
} from "@/domain/entities/CargoConfiguration";
import { CARGO_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { AirportDetail } from "@/domain/entities/Cargo";

describe("Test Cargo Configuration Detail", () => {
  const factory = () =>
    mount(CargoConfigurationDetail, {
      global: {
        stubs: {
          CreateUpdate,
        },
      },
    });

  it("should render Cargo Configuration Detail", () => {
    const wrapper = factory();
    wrapper.vm.detailCargoConfiguration.clientParentId = 1
    wrapper.vm.detailCargoConfiguration.clientBranch = []
    expect(wrapper).toBeDefined();
    expect(wrapper.html()).toContain("Detail Konfigurasi");
    expect(wrapper.html()).toContain("Detail Produk");
    expect(wrapper.vm.clientBranch).toBe("Semua")

    wrapper.vm.detailCargoConfiguration.clientParentId = 1
    wrapper.vm.detailCargoConfiguration.clientBranch = [
      new ClientBranch({
        clientBranchId: 1,
        clientBranchName: 'mockABC'
        },
      ),
      new ClientBranch({
        clientBranchId: 1,
        clientBranchName: 'mockDEF'
        },
      ),
    ]
    expect(wrapper.vm.clientBranch).toBe("mockABC, mockDEF")
  });

  it("should go back", async () => {
    const cargoConfigurationDetailData = new CargoConfiguration();
    cargoConfigurationDetailData.transportationType = "";
    cargoConfigurationDetailData.status = true;
    cargoConfigurationDetailData.schedulePlane = [
      new SchedulePlaneCargo({
        schedule: Array(5).fill(
          new SchedulePlaneCargoDetail({
            flightAirportOrigin: "CGK",
            flightAirportDestination: "JOG",
          })
        ),
      }),
    ];
    CargoConfigurationController.getDetailCargoConfiguration = jest
      .fn()
      .mockResolvedValue(cargoConfigurationDetailData);
    CargoController.airportDetailOrigin = new AirportDetail("SUB", "SUB");
    CargoController.airportDetailDestination = new AirportDetail("SUB", "SUB");
    CargoController.getAirportDetailOrigin = jest.fn().mockResolvedValue(true);
    CargoController.getAirportDetailDestination = jest
      .fn()
      .mockResolvedValue(true);
    let wrapper = factory();
    await wrapper.vm.fetchDetailData();

    CargoController.airportDetailOrigin = new AirportDetail("CGK", "CGK");
    CargoController.airportDetailDestination = new AirportDetail("JOG", "JOG");
    wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
    expect(wrapper.vm.clientBranch).toBe("-")
  });

  it("should go to edit", async () => {
    CARGO_CONFIGURATION.EDIT = "allowed";
    CargoConfigurationController.getDetailCargoConfiguration = jest
      .fn()
      .mockRejectedValue({ error: "error" });
    const wrapper = factory();
    await wrapper.find("button").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });
});

describe("Test Table Schedule Plan", () => {
  const schedulePlaneCargoData = new SchedulePlaneCargo();
  schedulePlaneCargoData.schedule = [
    new SchedulePlaneCargoDetail(),
    new SchedulePlaneCargoDetail({
      flightAirportDestination: "CGK",
      flightAirportOrigin: "JOG",
      flightDayTransit: 0,
    }),
    new SchedulePlaneCargoDetail({
      flightAirportDestination: "CGK",
      flightAirportOrigin: "JOG",
      flightDayTransit: 1,
    }),
  ];
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(TableSchedulePlane, {
      props: {
        dataSchedule: [schedulePlaneCargoData],
      },
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render table schedule plan", () => {
    expect(wrapper.html()).toContain("Waktu Cut Off Cycle");
    expect(wrapper.html()).toContain("Hari Penerbangan");
    expect(wrapper.html()).toContain("Bandara Asal");
    expect(wrapper.html()).toContain("Bandara Tujuan");
    expect(wrapper.html()).toContain("Estimasi Keberangkatan");
    expect(wrapper.html()).toContain("Batas Waktu Pencarian");
  });
});
