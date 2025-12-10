import { generateManifest2ColumnLandscape } from "@/app/ui/modules/manifest-v2/landscape";
import { productOptions } from "@/app/ui/views/track-delivery/delivery-tab/modules";
import {
  ColumnManifestData,
  HeaderManifestData,
  OptionsClass,
  SectionManifestData,
} from "@/domain/entities/MainApp";
import { mockJsPDF } from "../../mocks/general";

describe("Test Manifest PDF V2 Landscape", () => {
  mockJsPDF.splitTextToSize = jest
    .fn()
    .mockReturnValue([
      "John Doe ananda almeira monica armanda",
      "+6281234123412",
    ]);
  mockJsPDF.internal.getNumberOfPages = jest.fn().mockReturnValue(2);
  it("should generate manifest v2 landscape", async () => {
    const item: any = {
      deliveryManifestNo: "MOCK",
      deliveryManifestTotalStt: "MOCK",
      deliveryManifestTotalSttPiece: "MOCK",
      deliveryManifestTotalGrossWeight: "MOCK",
      deliveryManifestTotalVolumeWeight: "MOCK",
      deliveryManifestCreatedAt: "MOCK",
      deliveryManifestCreatedName: "MOCK",
    };
    const word =
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit illum eveniet adipisci vel sunt officiis voluptas, delectus quo perferendis impedit sed, vitae suscipit inventore consectetur laboriosam. Magni voluptatibus iste doloribus.";
    const wordData = Array(2)
      .fill(word)
      .toString()
      .split(" ");
    const generateWord = (max: number) =>
      [...wordData].splice(0, max).join(" ");

    const data = Array(5)
      .fill("")
      .map(
        (_, i: number) =>
          new ColumnManifestData({
            sttNo: "88LP213123" + i,
            productType:
              productOptions[Math.floor(Math.random() * productOptions.length)],
            totalPiece: i + 1,
            receiver:
              "John Doe ananda almeira monica armanda \n+6281234123412" +
              generateWord(
                Math.floor(Math.random() * (wordData.length - 5 + 1)) + 5
              ),
            codFee: i + 1200,
          })
      );
    const mockSectionManifestData = new SectionManifestData({
      featureName: "Delivery",
      headerSection: [
        "destinationCity",
        "createdAt",
        "createdBy",
        "key",
        "totalStt",
        "totalGrossWeight",
        "totalVolumeWeight",
      ],
      headerDetailData: new HeaderManifestData({
        destinationCity: "DJB - Jambi",
        createdAt: new Date().toString(),
        createdBy: "Admin Console",
        key: new OptionsClass({
          name: "No. Delivery Manifest",
          value: "DEM8932752394",
        }),
        totalStt: data.length,
        totalGrossWeight: 770.872,
        totalVolumeWeight: 782.325,
        qrCodeValue: `${item.deliveryManifestNo}#${
          item.deliveryManifestTotalStt
        }#${item.deliveryManifestTotalSttPiece}#${
          item.deliveryManifestTotalGrossWeight
        }#${
          item.deliveryManifestTotalVolumeWeight
        }#${item.deliveryManifestCreatedAt.substring(0, 10)}#${
          item.deliveryManifestCreatedName
        }`,
      }),
      columns: ["sttNo", "receiver", "codFee", "signature", "totalGrossWeight"],
      data,
      signature: true,
    });
    await generateManifest2ColumnLandscape(mockSectionManifestData);
    mockSectionManifestData.signature = false;
    mockSectionManifestData.headerDetailData.key.value = "";
    mockSectionManifestData.columns = [];
    mockSectionManifestData.headerSection.splice(0, 5);
    await generateManifest2ColumnLandscape(mockSectionManifestData);

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Delivery Manifest",
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
