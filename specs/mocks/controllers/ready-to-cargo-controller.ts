import { Pagination } from "@/domain/entities/Pagination";
import {
  BagOrSttReadyToCargo,
  ReadyToCargo,
  ReadyToCargoListEntities,
} from "@/domain/entities/ReadyToCargo";

export const getReadyToCargoList = jest.fn();
export const getDetailReadyToCargo = jest.fn();
export const setReadyToCargoDetail = jest.fn();
export const showMessageModal = jest.fn();
export const closeMessageModal = jest.fn();
export const setSourceFromLocalStorage = jest.fn();
export const setBagResult = jest.fn();
export const scanReadyToCargo = jest.fn().mockResolvedValue(true);
export const updateReadyToCargo = jest.fn().mockResolvedValue(false);
export const setCalculateFlightDate =jest.fn();
export const setFlowBooking = jest.fn();
export let getLogReadyToCargoList = jest.fn();
const ReadyToCargoControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ReadyToCargoController"
);
export const mockSttResult = [new BagOrSttReadyToCargo()]
jest.mock("@/app/ui/controllers/ReadyToCargoController", () => ({
  ReadyToCargoController: {
    ...ReadyToCargoControllerOriginalState.ReadyToCargoController,
    ...ReadyToCargoControllerOriginalState.ReadyToCargoController
      .store._state.data["ready-to-cargo"],
    readyToCargoDetail: new ReadyToCargo(),
    readyToCargoList: new ReadyToCargoListEntities({
      pagination: new Pagination(1, 20),
      data: []
    }),
    sourceSttFromLocalStorage: mockSttResult,
    sttResultFinal: mockSttResult,
    getReadyToCargoList: () => getReadyToCargoList(),
    getDetailReadyToCargo: () => getDetailReadyToCargo(),
    setReadyToCargoDetail: () => setReadyToCargoDetail(),
    showMessageModal: () => showMessageModal(),
    closeMessageModal: () => closeMessageModal(),
    scanReadyToCargo: () => scanReadyToCargo(),
    setSourceFromLocalStorage: () => setSourceFromLocalStorage(),
    setBagResult: () => setBagResult(),
    updateReadyToCargo: () => updateReadyToCargo(),
    setCalculateFlightDate: ()=> setCalculateFlightDate(),
    getLogReadyToCargoList: ()=> getLogReadyToCargoList(),
  }
}));
