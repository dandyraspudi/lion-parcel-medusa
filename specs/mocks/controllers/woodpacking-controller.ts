import { WoodpackingData } from "@/domain/entities/ConfigWoodpacking";

export const getDetailWoopacking = jest.fn();
export const setRoute = jest.fn();
export const setOpenModal = jest.fn();
export const editConfig = jest.fn();

jest.mock("@/app/ui/controllers/ConfigPriceWoodpackingController", () => ({
  ConfigPriceWoodpackingController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    configPriceWoodpackingData: new WoodpackingData(),
    getDetailWoopacking: () => getDetailWoopacking(),
    setRoute: () => setRoute(),
    setOpenModal: () => setOpenModal(),
    editConfig: () => editConfig()
  }
}));
