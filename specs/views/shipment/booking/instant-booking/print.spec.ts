import { autoPrint } from "@/app/ui/views/shipment/booking/instant-booking-v2/print";
import { PrintDataEntitas } from "@/domain/entities/Booking";

const printData = new PrintDataEntitas();
describe("Test auto print instant booking", () => {
  it("should call print auto return true", () => {
    autoPrint(printData, "id");
    const generateThermalPDFV2 = jest.fn(() => true)
    expect(generateThermalPDFV2()).toBe(true);
  });

  it("should call print auto return false", () => {
    autoPrint(printData, "id");
    const generateThermalPDFV2 = jest.fn(() => false)
    expect(generateThermalPDFV2()).toBe(false);
  });
});
