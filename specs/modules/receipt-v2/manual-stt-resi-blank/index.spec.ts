// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generateResiA6 from "@/app/ui/modules/receipt-v2/manual-stt-resi-blank";
import { mockJsPDF } from "../../../mocks/general";
import { PrintDataEntitas } from "@/domain/entities/Booking";

// Create a mock data array for testing
const mockData = [
  new PrintDataEntitas({
    sttShipmentId: "mock-shipment-id-1",
    sttClientId: "mock-client-id-1"
  }),
  new PrintDataEntitas({
    sttShipmentId: "mock-shipment-id-1"
  }),
  new PrintDataEntitas({
    sttClientId: "mock-client-id-1"
  }),
  new PrintDataEntitas(),
  new PrintDataEntitas()
];

describe("generateResiA6", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generateResiA6("mock-account-type", mockData, "mock-logo-1");

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "resi-manual-stt.pdf"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
