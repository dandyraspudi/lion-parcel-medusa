// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generateResiA6 from "@/app/ui/modules/receipt/manual-stt-resi-blank";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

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
  new PrintDataEntitas({
    estimateSla: "mock-estimate-sla-1"
  }),
  new PrintDataEntitas()
];

describe("generateResiA6", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    // all data is default
    await generateResiA6("mock-account-type", mockData, "mock-logo-1");

    // have no ref external
    await generateResiA6("mock-account-type", mockData, "mock-logo-1");

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    expect(mockJsPDF.getImageProperties).toHaveBeenCalled();
  });
});
