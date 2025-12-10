// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generatePDF from "@/app/ui/modules/receipt-v2/thermal";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";
import { PrinterController } from "@/app/ui/controllers/PrinterController";

describe("generatePDF - instant book", () => {
  it("generatePDF - instant book", async () => {
    // Run the function with the mock data
    await generatePDF(
      "mock-bookingType",
      "mock-accountType",
      new PrintDataEntitas({
        stt: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendorRefCode",
      "mock-barcodeValue",
      "mock-vendorRefCodeValue",
      "mock-logo",
      "mock-shipmentId",
      true,
      "id",
      false,
      true
    );

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "resi-thermal - mock-1.pdf"
    });
  });

  it("generatePDF - without instant book - with autoprint - without print - with new tab", async () => {
    // Run the function with the mock data
    PrinterController.uploadFile = jest.fn().mockResolvedValue(true);
    PrinterController.autoPrint = jest.fn().mockResolvedValue({
      data: {
        status: false
      }
    });
    await generatePDF(
      "mock-bookingType",
      "mock-accountType",
      new PrintDataEntitas({
        stt: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendorRefCode",
      "mock-barcodeValue",
      "mock-vendorRefCodeValue",
      "mock-logo",
      "mock-shipmentId",
      true,
      "id",
      true,
      false
    );

    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
  });

  it("generatePDF - without instant book - with autoprint - with print", async () => {
    // Run the function with the mock data
    PrinterController.uploadFile = jest.fn().mockResolvedValue(true);
    PrinterController.autoPrint = jest.fn().mockResolvedValue({
      data: {
        status: true
      }
    });
    await generatePDF(
      "mock-bookingType",
      "mock-accountType",
      new PrintDataEntitas({
        stt: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendorRefCode",
      "mock-barcodeValue",
      "mock-vendorRefCodeValue",
      "mock-logo",
      "mock-shipmentId",
      false,
      "id",
      true,
      false
    );

    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
  });

  it("generatePDF - without instant book - without auto print - without new tab", async () => {
    // Run the function with the mock data
    await generatePDF(
      "mock-bookingType",
      "mock-accountType",
      new PrintDataEntitas({
        stt: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendorRefCode",
      "mock-barcodeValue",
      "mock-vendorRefCodeValue",
      "mock-logo",
      "mock-shipmentId",
      false,
      "id",
      false,
      false
    );

    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
  });
});
