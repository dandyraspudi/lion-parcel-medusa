import {
  CourierPartnerCodDashboard,
  ListCourierPartnerCodDashboard,
} from "@/domain/entities/Dashboard";

const ReconcileCodControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ReconcileCodController"
);

export const getListPICShuttle = jest.fn().mockResolvedValue(
  new ListCourierPartnerCodDashboard({
    data: [new CourierPartnerCodDashboard()],
  })
);

jest.mock("@/app/ui/controllers/ReconcileCodController", () => ({
  ReconcileCodController: {
    ...ReconcileCodControllerOriginalState.ReconcileCodController,
    ...ReconcileCodControllerOriginalState.ReconcileCodController.store._state
      .data["reconcile-cod"],
    getListPICShuttle: () => getListPICShuttle(),
  },
}));
