import { DetailBonusKomisi } from "@/domain/entities/ProgressiveCommissionDashboard";

export const getBonusKomisiDetail = jest.fn();

jest.mock(
  "@/app/ui/controllers/ProgressiveCommissionDashboardController",
  () => ({
    ProgressiveCommissionDashboardController: {
      getBonusKomisiDetail: () => getBonusKomisiDetail(),
      detailBonusKomisi: new DetailBonusKomisi()
    }
  })
);
