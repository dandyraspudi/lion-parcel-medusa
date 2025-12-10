/* eslint-disable @typescript-eslint/camelcase */
// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generateLabelPDF from "@/app/ui/views/out-going-shipment/pickup-manifest/modules/label-pdf";
import {
  generateManifestV2,
  generateManifest
} from "@/app/ui/views/out-going-shipment/pickup-manifest/modules/manifest-pdf-v2";
import { mockJsPDF } from "../../../mocks/general";
import { PrintDataList } from "@/domain/entities/PickupManifest";
import {
  convertDecimal,
  convertDecimalAfterComma,
  dateToDateString
} from "@/app/infrastructures/misc/Utils";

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
    notes: "Mock notes"
  }),
  "1234567890",
  "PM001"
);

describe("generateLabelPDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generateLabelPDF(mockData, "mock-logo", "mock-barcode");

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Label Manifest"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});

describe("generateManifestV2", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generateManifestV2(mockData, "mock-logo", "mock-barcode");

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);

    const data: Array<any> = [];
    let no = 1;
    for (const e of mockData.pickupManifestDetail) {
      data.push({
        no: no,
        pickupManifestSttNo: e.stt_no,
        pickupManifestVendorOrPartnerName: mockData.pickupManifestPartnerName,
        pickupManifestSttProductType: e.stt_product_type,
        pickupManifestDetailBookingDate: dateToDateString(e.stt_booked_at),
        pickupManifestTotalKoli: e.stt_total_piece,
        pickupManifestSttTotalGrossWeight: `${convertDecimal(
          Number(convertDecimalAfterComma(e.stt_gross_weight, 2))
        )} Kg`,
        pickupManifestSttTotalVolumeWeight: `${convertDecimal(
          Number(convertDecimalAfterComma(e.stt_volume_weight, 2))
        )} Kg`,
        pickupManifestOrigin: e.stt_origin_city_id,
        pickupManifestDestination: e.stt_destination_city_id,
        notes: ""
      });
      no++;
    }
    const columns = [
      {
        header: "No.",
        dataKey: "no"
      },
      {
        header: "Vendor/Partner",
        dataKey: "pickupManifestVendorOrPartnerName"
      },
      {
        header: `No. STT`,
        dataKey: "pickupManifestSttNo"
      },
      {
        header: "Produk",
        dataKey: "pickupManifestSttProductType"
      },
      {
        header: "Tanggal",
        dataKey: "pickupManifestDetailBookingDate"
      },
      {
        header: "Total\nKoli",
        dataKey: "pickupManifestTotalKoli"
      },
      {
        header: "Berat\nKotor",
        dataKey: "pickupManifestSttTotalGrossWeight"
      },
      {
        header: "Berat\nDimensi",
        dataKey: "pickupManifestSttTotalVolumeWeight"
      },
      {
        header: "Origin",
        dataKey: "pickupManifestOrigin"
      },
      {
        header: "Dest.",
        dataKey: "pickupManifestDestination"
      },
      {
        header: "Catatan",
        dataKey: "notes"
      }
    ];

    /* START */
    // mock draw cell auto table

    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns
    ].entries()) {
      const mockCell = {
        column: {
          dataKey: cell.dataKey
        },
        pageNumber: 1,
        cursor: {
          y: index * 10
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
              text: 1
            },
            pickupManifestSttNo: {
              text: ["1234567890"]
            },
            pickupManifestVendorOrPartnerName: {
              text: ["Partner A"]
            },
            pickupManifestSttProductType: {
              text: ["PRODUCT001"],
              styles: {
                cellWidth: 10,
                cellPadding: {
                  left: 0
                }
              }
            },
            pickupManifestDetailBookingDate: {
              text: ["18 Juli 2023"]
            },
            pickupManifestTotalKoli: {
              text: [1]
            },
            pickupManifestSttTotalGrossWeight: {
              text: ["1 Kg"]
            },
            pickupManifestSttTotalVolumeWeight: {
              text: ["1 Kg"]
            },
            pickupManifestOrigin: {
              text: ["CITY001"]
            },
            pickupManifestDestination: {
              text: ["CITY002"]
            },
            notes: {
              text: [""]
            }
          }
        },
        cell: {
          contentHeight: 10
        }
      };
      await generateManifest(mockData, data, "logo", "barcode");

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih

      const mockCellInvalid = {
        ...mockCell,
        row: {
          index: -1
        }
      };
      await generateManifest(mockData, data, "logo", "barcode");
      willDrawCell(mockCellInvalid); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Pickup Manifest"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
