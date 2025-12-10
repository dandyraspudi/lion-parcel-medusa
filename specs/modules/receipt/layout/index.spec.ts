// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import { layoutSection } from "@/app/ui/modules/receipt/layout";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

// Mock the necessary dependencies
let isDefault = true;
jest.mock("@/app/ui/modules/receipt/module", () => ({
  externalRefSection: jest.fn(() => 10),
  estimationBound: jest.fn(() => isDefault),
  isCourierRecommendation: jest.fn(() => isDefault),
  convertQRCode: jest.fn(() => "mock-qr-code"),
  productRect: jest.fn(() => 10),
  abbreviationVendorCode: jest.fn(() => "mock-vendor-code"),
  badWordsMasking: jest.fn(() => "mock-bad-words"),
  maskPhone: jest.fn(() => "mock-phone"),
  senderSection: jest.fn(() => ({
    senderAddress: "mock-sender-address"
  })),
  receiverSection: jest.fn(() => ({
    receiverAddress: "mock-receiver-address"
  })),
  vendorPickupDetail: jest.fn(() => "mock-vendor-pickup-detail"),
  isVendorAvailable: jest.fn(() => ({
    vendorSectionHeight: 10
  })),
  handleNameWithLabels: jest.fn(() => 10),
  splitBookedName: jest.fn(() => "mock-split-booked-name"),
  DOPositions: jest.fn(() => ({
    background: {
      x: 10,
      y: 10
    },
    text: {
      x: 10,
      y: 10
    }
  })),
  clientLabelSection: jest.fn(() => ({
    clientValueCoorSectThermal: {
      y: 10
    }
  }))
}));

describe("generatePDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    // all data is default
    await layoutSection({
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
    });

    // have no ref external
    isDefault = false;
    await layoutSection({
      doc: new jsPDF("p", "mm", "a4", true),
      bookingType: "shipment",
      accountType: "mock-account-type",
      data: new PrintDataEntitas({
        sttNoRefExternal: "mock-no-ref-external",
        isDangerousGoods: true,
        sttIsDo: true,
        sttShipmentSource: "mock-shipment-source",
        sttIsCod: true,
        sttSenderName: "mock-sender-name"
      }),
      pieceData: new PrintDataEntitas(),
      barcode: "mock-barcode",
      vendorRefCode: "mock-vendor-ref-code",
      barcodeValue: "mock-barcode-value",
      vendorRefCodeValue: "mock-vendor-ref-code-value",
      logo: "mock-logo",
      shipmentId: "mock-shipment-id",
      startX: 0,
      startY: 0
    });

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    expect(mockJsPDF.getImageProperties).toHaveBeenCalled();
  });
});
