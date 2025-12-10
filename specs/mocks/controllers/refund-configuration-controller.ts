import { RefundConfigurationData } from "@/domain/entities/RefundConfiguration";

export const getDetailData = jest.fn();
export const onEditRefundConfiguration = jest.fn();

jest.mock("@/app/ui/controllers/RefundConfigurationController", () => ({
  RefundConfigurationController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    refundConfigurationDetail: new RefundConfigurationData(),
    getDetailData: () => getDetailData(),
    onEditRefundConfiguration: () => onEditRefundConfiguration()
  }
}));
