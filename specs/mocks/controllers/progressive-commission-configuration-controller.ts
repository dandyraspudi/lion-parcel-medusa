import { ProgressiveCommissionDetail, ProgressiveCommissionList } from "@/domain/entities/ProgressiveCommissionConfiguration";
import { Pagination } from "@/domain/entities/Pagination";

export const getProgressiveCommissionList = jest.fn();
export const getProgressiveCommissionDetail = jest.fn();
export const addProgressiveCommissionConfiguration = jest.fn();
export const editProgressiveCommissionConfiguration = jest.fn();

jest.mock(
  "@/app/ui/controllers/ProgressiveCommissionConfigurationController",
  () => ({
    ProgressiveCommissionConfigurationController: {
      getProgressiveCommissionList: () => getProgressiveCommissionList(),
      getProgressiveCommissionDetail: () => getProgressiveCommissionDetail(),
      addProgressiveCommissionConfiguration: () => addProgressiveCommissionConfiguration(),
      editProgressiveCommissionConfiguration: () => editProgressiveCommissionConfiguration(),
      progressiveCommissionList: new ProgressiveCommissionList(
        new Pagination(1, 10),
        []
      ),
      progressiveCommissionDetail: new ProgressiveCommissionDetail(),
    }
  })
);
