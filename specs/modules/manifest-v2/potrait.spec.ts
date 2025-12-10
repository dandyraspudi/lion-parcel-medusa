import { generateManifest2ColumnPotrait } from "@/app/ui/modules/manifest-v2/potrait";
import {
  ColumnManifestData,
  HeaderManifestData,
  SectionManifestData,
} from "@/domain/entities/MainApp";
import { mockJsPDF } from "../../mocks/general";

describe("Test generate manifset 2 column potrait", () => {
  mockJsPDF.internal.getNumberOfPages = jest.fn().mockReturnValue(2);
  const mockTable = {
    table: {
      settings: {
        margin: {
          top: 1,
          left: 1,
          bottom: 1,
          right: 1,
        },
      },
    },
  };
  jest.mock("jspdf-autotable", () => {
    const autoTable = jest.fn((doc, config) => {
      if (config.didDrawPage) {
        config.didDrawPage(mockTable); // Trigger didDrawPage
      }
    });
    const ColumnInput = jest.fn().mockReturnValue({});

    return {
      __esModule: true,
      default: autoTable,
      ColumnInput,
    };
  });
  it("should generate manifest v2 potrait", async () => {
    const mockSectionManifestData = new SectionManifestData({
      featureName: "Mock",
      headerDetailData: new HeaderManifestData({
        createdAt: new Date().toString(),
        totalPiece: 100,
        totalGrossWeight: 110.4576,
      }),
      data: Array(98)
        .fill("")
        .map(
          (_, i: number) =>
            new ColumnManifestData({
              sttNo: "88LP123123123" + i,
              totalGrossWeight: 2.686,
              totalPiece: 2,
            })
        ),
      signature: true,
    });
    await generateManifest2ColumnPotrait(mockSectionManifestData);

    mockSectionManifestData.signature = false;
    mockSectionManifestData.headerDetailData.key.value = "";
    mockSectionManifestData.columns = [];
    await generateManifest2ColumnPotrait(mockSectionManifestData);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Mock Manifest",
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
