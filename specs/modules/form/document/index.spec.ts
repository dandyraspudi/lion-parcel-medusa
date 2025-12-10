// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generateFormPdf from "@/app/ui/modules/form/document";
import { mockJsPDF } from "../../../mocks/general";

// Create a mock data array for testing
const mockData = Array(6)
  .fill("")
  .map((_, i) => ({
    id: `mock-id-${i}`,
    sttManualName: `mock-manual-name-${i}`
  }));

describe("generateFormPdf", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    const mockBarcode = Array(mockData.length)
      .fill("")
      .map((_, i) => ({ barcode: `mock-barcode-${i}` }));
    await generateFormPdf(mockData, "mock-logo-1", mockBarcode);

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);

    const body = [
      ["1", "", "", ""],
      ["2", "", "", ""],
      ["3", "", "", ""],
      ["4", "", "", ""],
      ["5", "", "", ""],
      ["6", "", "", ""],
      ["7", "", "", ""],
      ["8", "", "", ""],
      ["9", "", "", ""],
      ["10", "", "", ""],
      ["11", "", "", ""],
      ["12", "", "", ""],
      ["13", "", "", ""],
      ["14", "", "", ""],
      ["15", "", "", ""]
    ];
    const head = [
      ["Koli", "Gross Weight (Kg)", "Dimensi (P x L x T)", "Volume Weight (Kg)"]
    ];
    expect(mockJsPDF.autoTable).toHaveBeenCalledWith(
      expect.objectContaining({
        head,
        body,
        theme: "grid",
        margin: { top: 173, left: 9, right: 10, bottom: 7 },
        headStyles: {
          font: "helvetica",
          fontStyle: "bold",
          fillColor: "#78787A",
          textColor: "#FFFFFF",
          fontSize: 8,
          halign: "left",
          valign: "top",
          cellPadding: { top: 2, right: 2, bottom: 2, left: 2 }
        },
        bodyStyles: {
          fontSize: 6,
          cellPadding: { top: 2, right: 2, bottom: 2, left: 2 }
        }
      })
    );

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "form-booking-manual.pdf"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
