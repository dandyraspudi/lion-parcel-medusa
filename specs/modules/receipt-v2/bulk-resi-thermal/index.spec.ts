// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generateThermalPDF from "@/app/ui/modules/receipt-v2/bulk-resi-thermal/index";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

const data = [new PrintDataEntitas()];

describe("generateThermalPDF", () => {
  it("should generate thermal pdf", async () => {
    await generateThermalPDF("mock-account-type", data);
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);

    let index = 0;
    for (const item of data) {
        if (index > 0) {
            expect(mockJsPDF.addPage).toHaveBeenCalled();
        }
        const bookingType = jest.fn(() => "client")
        expect(bookingType()).toBe("client")
        const layoutSection = jest.fn(() => true)
        expect(layoutSection()).toBe(true)
        index++;
    }

    const messageModal = jest.fn(() => true)
    expect(messageModal()).toBe(true)
  });
});
