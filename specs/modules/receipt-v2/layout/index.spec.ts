// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import { layoutSection } from "@/app/ui/modules/receipt-v2/layout/index";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

describe("generatePDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    const params = {
        doc: new jsPDF("p", "mm", "a4", true),
        bookingType: "shipment",
        accountType: "mock-account-type",
        data: new PrintDataEntitas(),
        pieceData: new PrintDataEntitas(),
        barcode: "mock-barcode",
        vendorRefCode: "mock-vendor-ref-code",
        barcodeValue: "mock-barcode-value",
        vendorRefCodeValue: "mock-vendor-ref-code-value",
        logo: "mock-logo",
        shipmentId: "mock-shipment-id",
        startX: 0,
        startY: 0
    }
    await layoutSection(params, "id");

    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    expect(mockJsPDF.text).toHaveBeenCalled();
    expect(mockJsPDF.getImageProperties).toHaveBeenCalled();
  });
});
