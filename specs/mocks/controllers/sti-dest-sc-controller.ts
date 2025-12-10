/* eslint-disable @typescript-eslint/camelcase */
import { Pagination } from "@/domain/entities/Pagination";
import { StiDestScEntities } from "@/domain/entities/StiDestSc";

const StiDestScOriginalState = jest.requireActual(
  "@/app/ui/controllers/StiDestScController"
);

export const fetchStiDestScList = jest.fn();
export const setStartDate = jest.fn();
export const setEndDate = jest.fn();
export const setSearch = jest.fn();
export const setDestinationCityCode = jest.fn();
export const groupAllNotification = jest.fn();
export const getDetailSttStiDestSc = jest.fn();
export const onGenerateStiDestSc = jest.fn().mockResolvedValue({
  data: {
    total_stt_failed: 0,
    total_stt_success: 1
  }
});

jest.mock("@/app/ui/controllers/StiDestScController", () => ({
  StiDestScController: {
    ...StiDestScOriginalState.StiDestScController,
    ...StiDestScOriginalState.StiDestScController.store._state.data[
      "incoming-sti-dest-sc"
    ],
    stiDestScList: new StiDestScEntities(new Pagination(1, 10), [
      {
        stiDestScId: 18882,
        stiDestScCargoNo: "321321",
        stiDestScCargoType: "dsadsad",
        stiDestScVehicleNo: "23121",
        stiDestScArrivalCityCode: "CGK",
        stiDestScArrivalCityName: "JAKARTA",
        stiDestScTotalStt: 1,
        stiDestScTotalPiece: 1,
        stiDestScTotalGrossWeight: 5,
        stiDestScTotalVolumeWeight: 1,
        stiDestScCreatedAt: "2023-01-16T23:04:01+07:00",
        stiDestScCreatedBy: "subconssu"
      }
    ]),
    sttFailed: false,
    isOpenSuccess: false,
    errorCause: "",
    isError: false,
    setEndDate: () => setEndDate(),
    fetchStiDestScList: () => fetchStiDestScList(),
    setStartDate: () => setStartDate(),
    setSearch: () => setSearch(),
    setDestinationCityCode: () => setDestinationCityCode(),
    getDetailSttStiDestSc: () => getDetailSttStiDestSc(),
    onGenerateStiDestSc: () => onGenerateStiDestSc()
  }
}));
