/* eslint-disable @typescript-eslint/camelcase */
import {
  printManifestStoSC,
  printSummary
} from "@/app/ui/views/out-going-shipment/sto-sc/modules/generate";
import { StoSCController } from "@/app/ui/controllers/StoSCController";
import { DetailSTOSC, StoSCDetailStt } from "@/domain/entities/StoSC";
import { closeLoading } from "../../../mocks/controllers/main-app-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";

// Mock the necessary dependencies
jest.mock("@/app/ui/modules/manifest-v2/potrait", () => ({
  generateManifest2ColumnPotrait: jest.fn()
}));

StoSCController.getDetailSTOSC = jest.fn().mockResolvedValue(() => true);
StoSCController.detailSTOSC = new DetailSTOSC({
  stt: Array(20).fill(new StoSCDetailStt())
});

describe("Test Modules STO-SC", () => {
  it("should be printSummary", async () => {
    AccountController.accountData = new AccountEntities({
      account_type: "partner",
      account_type_detail: new AccountTypeDetail({
        type: "client"
      })
    });
    await printSummary(1);

    AccountController.accountData = new AccountEntities({
      account_type: "internal"
    });
    await printSummary(1);

    expect(closeLoading).toHaveBeenCalled();
  });

  it("should be printManifestStoSC", async () => {
    await printManifestStoSC(1);

    expect(closeLoading).toHaveBeenCalled();
  });
});
