/* eslint-disable @typescript-eslint/camelcase */
import { jsPDF } from "jspdf";
import generateLabelPdfSTOSC from "@/app/ui/views/out-going-shipment/sto-sc/modules";
import { mockJsPDF } from "../../../mocks/general";

describe("Test Print Delivery Del-Dex", () => {
  it("should be print manifest", async () => {
    await generateLabelPdfSTOSC(
      "mock-title",
      Array(20).fill({ name: "mock-name", value: "mock-value" }),
      "mock-logo"
    );
    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a5", true);

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "mock-title"
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
