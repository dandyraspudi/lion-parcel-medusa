import { generateManifestV1 } from "@/app/ui/views/out-going-shipment/pickup-manifest/modules/manifest-pdf";
import { isMigrateFromElexys } from "@/app/infrastructures/misc/Utils";
import jsPDF from "jspdf";
import { PrintDataList } from "@/domain/entities/PickupManifest";
import { mockJsPDF } from "../../../mocks/general";

const jsPdf: any = new jsPDF();

// Create a mock data array for testing
const mockData = new PrintDataList(
  1,
  1001,
  "PARTNER001",
  "Partner A",
  "CITY001",
  "City A",
  "DRIVER001",
  "John Doe",
  2001,
  "ABC123",
  10,
  20,
  500,
  450,
  2002,
  "PARTNER002",
  "Partner B",
  "VENDOR001",
  "Type A",
  "2023-07-18 10:00:00",
  5001,
  "Admin",
  "2023-07-17 15:30:00",
  Array(30).fill({
    stt_no: "1234567890",
    stt_product_type: "PRODUCT001",
    stt_booked_at: "2023-07-18 10:00:00",
    stt_total_piece: 1,
    stt_gross_weight: 1,
    stt_volume_weight: 1,
    stt_origin_city_id: "CITY001",
    stt_destination_city_id: "CITY002",
    notes: "Mock notes",
    piece: [
      {
        stt_piece_no: "1",
        stt_piece_gross_weight: 2,
        stt_piece_volume_weight: 2.2,
      },
    ],
  }),
  "1234567890",
  "PM001"
);
describe("test manifest pdf", () => {
  it("should generate manfiest pdf v1", async () => {
    const columns = [
      { header: "No.", dataKey: "no" },
      {
        header: "Vendor/Partner",
        dataKey: "pickupManifestVendorOrPartnerName",
      },
      { header: "No. STT Elexys", dataKey: "pickupManifestSttElexys" },
      {
        header: `No. STT ${isMigrateFromElexys() ? "Genesis" : ""}`,
        dataKey: "pickupManifestSttNo",
      },
      {
        header: `No. STT Pieces ${isMigrateFromElexys() ? "Genesis" : ""}`,
        dataKey: "pickupManifestSttPieceNo",
      },
      { header: "Produk", dataKey: "pickupManifestSttProductType" },
      { header: "Tanggal Booking", dataKey: "pickupManifestDetailBookingDate" },
      { header: "Koli", dataKey: "pickupManifestSttTotalPiece" },
      { header: "Berat\nKotor", dataKey: "pickupManifestSttPieceGrossWeight" },
      {
        header: "Berat\nDimensi",
        dataKey: "pickupManifestSttPieceVolumeWeight",
      },
      { header: "Catatan", dataKey: "notes" },
    ];

    /* START */
    // mock draw cell auto table

    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns,
    ].entries()) {
      const mockCell = {
        column: {
          dataKey: cell.dataKey,
        },
        pageNumber: 1,
        cursor: {
          y: index * 10,
        },
        row: {
          height: 10,
          index,
          section:
            cell.dataKey.match(
              /pickupManifestSttProductType|pickupManifestOrigin|pickupManifestDestination/
            ) && index < 20
              ? "body"
              : "head",
          cells: {
            no: {
              text: 1,
            },
            pickupManifestSttNo: {
              text: ["1234567890"],
            },
            pickupManifestVendorOrPartnerName: {
              text: ["Partner A"],
            },
            pickupManifestSttProductType: {
              text: ["PRODUCT001", "PRODUCT002"],
              styles: {
                cellWidth: 10,
                cellPadding: {
                  left: 0,
                },
              },
            },
            pickupManifestDetailBookingDate: {
              text: ["18 Juli 2023"],
              styles: [{ margin: 1 }],
            },
            pickupManifestTotalKoli: {
              text: [1],
              styles: [{ margin: 1 }],
            },
            pickupManifestSttTotalGrossWeight: {
              text: ["1 Kg"],
              styles: [{ margin: 1 }],
            },
            pickupManifestSttTotalVolumeWeight: {
              text: ["1 Kg"],
              styles: [{ margin: 1 }],
            },
            pickupManifestOrigin: {
              text: ["CITY001"],
              styles: [{ margin: 1 }],
            },
            pickupManifestDestination: {
              text: ["CITY002"],
              styles: [{ margin: 1 }],
            },
            notes: {
              text: [""],
              styles: [{ margin: 1 }],
            },
            pickupManifestSttPieceNo: {
              text: [""],
              styles: [{ margin: 1 }],
            },
            pickupManifestSttPieceGrossWeight: {
              text: ["1"],
              styles: [{ margin: 1 }],
            },
            pickupManifestSttPieceVolumeWeight: {
              text: ["1"],
              styles: [{ margin: 1 }],
            },
          },
        },
        cell: {
          contentHeight: 10,
        },
      };
      generateManifestV1(mockData, "mock-logo", "mock-barcode");

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih

      mockData.pickupManifestDestinationPartnerName = "";
      const mockCellInvalid = {
        ...mockCell,
        row: {
          index: -1,
          height: 200,
        },
      };
      generateManifestV1(mockData, "mock-logo", "mock-barcode");
      willDrawCell(mockCellInvalid); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Pickup Manifest",
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
