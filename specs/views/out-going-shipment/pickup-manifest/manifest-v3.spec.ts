import {
  HeaderManifestData,
  SectionManifestData,
} from "@/domain/entities/MainApp";
import { mockJsPDF } from "../../../mocks/general";
import { generateManifest2ColumnPotrait } from "@/app/ui/views/out-going-shipment/pickup-manifest/modules/manifest-pdf-v3";

const mockData = new SectionManifestData({
  featureName: "Pickup Manifest",
  headerDetailData: new HeaderManifestData({
    code: "123",
    posName: "mock",
    originCity: "CIK - Cikarang",
    createdAt: "29-08-2023",
    vendorName: "mock",
    driverName: "mock",
    driverPhone: "89898989898",
    vehicleNumber: "K2131KZ",
    totalStt: 1,
    totalPiece: 1,
    totalGrossWeight: 1,
    totalVolumeWeight: 1,
  }),
  headerSection: [
    "posName",
    "originCity",
    "createdAt",
    "vendorName",
    "driverName",
    "driverPhone",
    "vehicleNumber",
    "totalStt",
    "totalPiece",
    "totalGrossWeight",
    "totalVolumeWeight",
  ],
  data: Array(3).fill({
    sttNo: "88LP2132312",
    vendorName: "mock",
    productType: "regpack",
    createdAt: "29 Agustus 2023",
    totalPiece: 1,
    totalGrossWeight: "1 Kg",
    totalVolumeWeight: "1 Kg",
    originCity: "JOG",
    destinationCity: "CGK",
    notes: "",
  }),
  signature: true,
});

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

const mockWillDrawCell = (willDrawCell: any) => {
  const columns = [
    {
      header: "No STT",
      dataKey: "sttNo",
    },
    {
      header: "Produk",
      dataKey: "productType",
    },
    {
      header: "Tanggal",
      dataKey: "createdAt",
    },
    {
      header: "Total Koli",
      dataKey: "totalPiece",
    },
    {
      header: "Berat Kotor",
      dataKey: "totalGrossWeight",
    },
    {
      header: "Berat Dimensi",
      dataKey: "totalVolumeWeight",
    },
    {
      header: "Dest.",
      dataKey: "destinationCity",
    },
    {
      header: "Catatan",
      dataKey: "notes",
    },
  ];

  /* START */
  // mock draw cell auto table

  for (const [index, cell] of [...columns, ...columns, ...columns].entries()) {
    const mockCell = {
      column: {
        dataKey: cell.dataKey,
        index,
      },
      section: index < 8 ? "body" : "head",
      pageNumber: 1,
      cursor: {
        y: index * 10,
      },
      row: {
        height: 10,
        index,
        section: index < 8 ? "body" : "head",
        cells: {
          productType: {
            text: ["regpack"],
            x: 1,
            y: 2,
            contentHeight: 10,
            contentWidth: 10,
          },
          destinationCity: {
            text: ["cgk"],
            x: 1,
            y: 2,
            contentHeight: 10,
            contentWidth: 10,
          },
          sttNo: {
            text: ["88LP12313"],
          },
          totalVolumeWeight: {
            text: ["88LP12313"],
          },
        },
      },
      cell: {
        width: 10,
        height: 10,
        x: 1,
        y: 2,
      },
    };
    willDrawCell(mockCell);
  }
  /* END */
};

// mock jspdf-autotable
jest.mock("jspdf-autotable", () => {
  const autoTable = jest.fn((doc, config) => {
    if (config.didDrawPage) {
      config.didDrawPage(mockTable); // Trigger didDrawPage
    }
    if (config.willDrawCell) {
      mockWillDrawCell(config.willDrawCell); // Trigger willDrawCell
    }
  });
  const ColumnInput = jest.fn().mockReturnValue({});

  return {
    __esModule: true,
    default: autoTable,
    ColumnInput,
  };
});

describe("test manifest pdf v3", () => {
  it("should generate manfiest pdf v3", async () => {
    await generateManifest2ColumnPotrait(mockData, "mock-baracode", "mock-qrcode");
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Pickup Manifest ",
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
