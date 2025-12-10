import {
  AwbDetailData,
  CargoHistoryNgen,
  ErrorData,
  FlightDetail,
  FlightSchedule,
} from "@/domain/entities/NGen";

export const printAWBLionCargo = jest.fn();
export const onLoginNgen = jest.fn();
export const onGetScheduleList = jest.fn().mockResolvedValue(
  new FlightSchedule({
    flightDetails: [
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "MOCK",
        DepartureDateTime: new Date().toISOString(),
        ArrivalDateTime: new Date(
          new Date().setDate(new Date().getDate() + 1)
        ).toISOString(),
        Route: "MOCK",
        origin: "MOCK",
        destination: "MOCK",
        transitsData: [
          new FlightDetail({
            DailyFlightSNo: 1,
            FlightNo: "MOCK",
            DepartureDateTime: new Date().toISOString(),
            ArrivalDateTime: new Date(
              new Date().setDate(new Date().getDate() + 1)
            ).toISOString(),
            Route: "MOCK",
            origin: "MOCK",
            destination: "MOCK",
            transitsData: [],
          }),
        ],
      }),
    ],
  })
);
export const setErrorAwb = jest.fn();
export const setAwbDetailData = jest.fn();
export const checkAwbToNgen = jest.fn().mockResolvedValue(
  new AwbDetailData({
    awbTracking: [
      new CargoHistoryNgen({
        flightDate: new Date().toISOString(),
        status: "Booking confirmed",
      }),
      new CargoHistoryNgen({
        flightDate: new Date().toISOString(),
        status: "Booking confirmed",
      }),
    ],
  })
);

jest.mock("@/app/ui/controllers/NGenController", () => ({
  NGenController: {
    printAWBLionCargo: () => printAWBLionCargo(),
    onLoginNGen: () => onLoginNgen(),
    onGetScheduleList: () => onGetScheduleList(),
    errorData: new ErrorData({
      code: 500,
      icon: "server-error",
      message: "system internal error",
      status: false,
      title: "Internal System Error",
      type: "system-error",
    }),
    isLoading: false,
    setErrorAwb: () => setErrorAwb(),
    setAwbDetailData: () => setAwbDetailData(),
    checkAwbToNgen: () => checkAwbToNgen(),
  },
}));

