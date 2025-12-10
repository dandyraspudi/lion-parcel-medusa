/* eslint-disable @typescript-eslint/camelcase */
import {
  CargoConfigListData,
  CargoConfigEntities,
  CargoConfiguration,
  SchedulePlaneCargo,
  SchedulePlane
} from "@/domain/entities/CargoConfiguration";
import { CityData } from "@/domain/entities/Location";
import { OptionsClass } from "@/domain/entities/MainApp";
import { Pagination } from "@/domain/entities/Pagination";

export const onEdit = jest.fn();
export const addCargoConfiguration = jest.fn();
export const resetFilter = jest.fn();
export const setTransportType = jest.fn();
export const GetListCargoConfig = jest
  .fn()
  .mockResolvedValue(
    new CargoConfigEntities(new Pagination(1, 20), [new CargoConfigListData()])
  );
export const getDetailCargoConfiguration = jest
  .fn()
  .mockResolvedValue(new CargoConfiguration());
export const getListCargoRecomendation = jest.fn().mockResolvedValue([
  new CargoConfiguration({
    id: 1,
    originCity: "MOCK",
    destinationCity: "MOCK",
    transportationType: new OptionsClass({
      value: "plane"
    }),
    vendor: "MOCK",
    schedulePlane: [new SchedulePlaneCargo()],
    schedulePlaneForm: [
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
            orderTransit: 1,
            transit: []
          })
        ]
      })
    ]
  })
]);

jest.mock("@/app/ui/controllers/CargoConfigurationController", () => ({
  CargoConfigurationController: {
    GetListCargoConfig: () => GetListCargoConfig(),
    getDetailCargoConfiguration: () => getDetailCargoConfiguration(),
    onEdit: () => onEdit(),
    addCargoConfiguration: () => addCargoConfiguration(),
    getListCargoRecomendation: () => getListCargoRecomendation(),
    filterData: {
      origin: "" as CityData | string,
      destination: "" as CityData | string,
      status: "",
      clientName: "",
      clientId: 0
    },
    cargoConfigList: new CargoConfigEntities(
      new Pagination(1, 20),
      []
    ),
    resetFilter: () => resetFilter(),
    setTransportType: () => setTransportType()
  }
}));
