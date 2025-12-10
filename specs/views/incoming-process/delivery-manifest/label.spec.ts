import generateLabelDeliveryManifest from "@/app/ui/views/incoming-process/delivery-manifest/modules/label";
import { DeliveryManifestPdfPieces } from "@/domain/entities/DeliveryManifest";
import { DeliveryManifestPdfStt } from "@/domain/entities/DeliveryManifest";
import { DeliveryManifestPdfData } from "@/domain/entities/DeliveryManifest";

describe("Test label V2", () => {
  it("should generate label v2 potrait", () => {
    const detailData: DeliveryManifestPdfData = new DeliveryManifestPdfData({
      deliveryManifestId: 1,
      deliveryManifestNo: "MOCK",
      deliveryManifestDestinationCityId: "MOCK",
      deliveryManifestDestinationCityName: "MOCK",
      deliveryManifestPartnerId: 1,
      deliveryManifestPartnerCode: "MOCK",
      deliveryManifestPartnerName: "MOCK",
      deliveryManifestTotalStt: 1,
      deliveryManifestTotalSttPiece: 1,
      deliveryManifestTotalGrossWeight: 1,
      deliveryManifestTotalVolumeWeight: 1,
      deliveryManifestCreatedAt: "MOCK",
      deliveryManifestCreatedName: "MOCK",
      stt: [
        new DeliveryManifestPdfStt(
          1,
          "MOCK",
          "MOCK",
          1,
          "MOCK",
          "MOCK",
          "MOCK",
          "MOCK",
          "MOCK",
          1,
          1,
          1,
          1,
          "MOCK",
          "MOCK",
          "MOCK",
          [new DeliveryManifestPdfPieces(1, 1, 1, 1)],
          "MOCK"
        )
      ],
      deliveryManifestUrsaCode: "MOCK"
    });
    generateLabelDeliveryManifest(detailData);
  });
});
