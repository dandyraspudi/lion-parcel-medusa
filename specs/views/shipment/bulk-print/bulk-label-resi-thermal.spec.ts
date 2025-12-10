import { jsPDF } from "jspdf";
import generateThermalPDF from "@/app/ui/views/shipment/bulk-print-resi/modules/bulk-label-resi-thermal";
import { BaggingData } from "@/domain/entities/Bagging";
import { mockJsPDF } from "../../../mocks/general";
import { PrintDataEntitas } from "@/domain/entities/Booking";

const mockData = [
  new PrintDataEntitas({
    sttId: 1,
    sttNo: "ABC123",
    sttProductType: "ProductA",
    sttCreatedAt: "2023-09-18",
    sttOriginCityId: "City1",
    sttOriginCityName: "OriginCity",
    sttOriginCityTransit: "TransitCity",
    sttDestinationCityId: "City2",
    sttDestinationCityTransit: "DestTransitCity",
    sttOriginDistrictId: "District1",
    sttDestinationDistrictId: "District2",
    sttDestinationDistrictName: "DestDistrict",
    sttDistrictUrsaCode: "URSA123",
    sttDistrictType: "DistrictTypeA",
    sttDestinationDistrictType: "DestDistrictType",
    sttInformationDistrictType: "InfoDistrictType",
    sttShipmentSource: "SourceA",
    sttSenderName: "SenderNameA",
    sttSenderPhone: "123-456-7890",
    sttSenderAddress: "SenderAddressA",
    sttRecipientName: "RecipientNameA",
    sttRecipientAddress: "RecipientAddressA",
    sttRecipientAddressType: "RecipientAddressTypeA",
    sttRecipientPhone: "987-654-3210",
    sttBookedName: "BookedNameA",
    sttNoRefExternal: "ExternalRef123",
    sttCommodityCode: "CommodityCodeA",
    sttCommodityName: "CommodityNameA",
    sttIsCod: false,
    sttIsDo: false,
    sttCodAmount: 0,
    sttTotalAmount: 100.0,
    sttBmTaxRate: "5%",
    sttPpnTaxRate: "10%",
    sttPphTaxRate: "15%",
    sttShippingSurchargeRate: 2.0,
    sttPublishRate: 50.0,
    sttOriginDistrictRate: 10.0,
    sttDestinationDistrictRate: 15.0,
    sttDocumentSurchargeRate: 1.0,
    sttCommoditySurchargeRate: 0.5,
    sttHeavyweightSurchargeRate: 3.0,
    sttInsuranceRate: 1.5,
    sttWoodpackingRate: 2.5,
    sttGrossWeight: 500.0,
    sttVolumeWeight: 450.0,
    sttChargeableWeight: 480.0,
    sttTotalPiece: 2,
    estimateSla: "Next Day",
    sttTotalSurcharge: 10.0,
    sttAmount: 150.0,
    sttPieces: [
      { pieceId: 1, pieceName: "PieceA" },
      { pieceId: 2, pieceName: "PieceB" }
    ],
    sttVendorCode: "VendorCodeA",
    sttVendorName: "VendorNameA",
    sttShipmentId: "Shipment123",
    sttClientId: "Client123",
    sttVendorRefferenceNo: "VendorRef456",
    sttCodFee: 5.0,
    otherShipperTicketCode: ["TicketCodeA", "TicketCodeB"],
    sttBookedForName: "BookedForNameA",
    totalTariffCodRetail: 30.0,
    sttForwardRate: 25.0,
    totalTariff: 40.0,
    totalRate: 45.0,
    sttElexysNo: "Elexys789",
    isDangerousGoods: false,
    sttIsRts: true,
    sttIsRerouteMisroute: false,
    sttIsRerouteMisbooking: false,
    sttGoodsEstimatePrice: 200.0,
    sttCommodityDescription: "CommodityDescriptionA",
    sttPostalCode: "PostalCode123",
    isReverseJourneyAfterCancel: true,
    sttGoodsPrice: 250.0,
    sttReturnFee: 20.0,
    sttReverseJourneySttNo: "ReverseStt123",
    sttReverseJourneyShipmentId: "ReverseShipment456"
  })
];

const mockDataBag = [
  new BaggingData({
    bagId: 1,
    bagCode: "ABC123",
    bagPartnerId: 42,
    bagPartnerCode: "XYZ",
    bagPartnerName: "Example Partner",
    bagOriginCityCode: "ORIGIN",
    bagOriginCityName: "Origin City",
    bagOriginTransitCityCode: "TRANSIT",
    bagOriginTransitCityName: "Transit City",
    bagDestinationCityCode: "DESTINATION",
    bagDestinationCityName: "Destination City",
    bagTotalStt: 100,
    bagTotalGrossWeight: 50,
    bagTotalVolumeWeight: 60,
    bagTotalChargeableWeight: 70,
    bagTotalPiece: 5,
    bagCreatedAt: "2023-09-18",
    bagCreatedBy: 123,
    bagCreatedName: "John Doe",
    bagCustomGrossWeight: 55,
    bagCustomVolumeWeight: 65,
    userType: "Admin",
    isAbleRTC: true,
    isCheckboxAlreadyRTC: false,
    isAlreadyRTC: true,
    isCargo: true
  })
];

describe("labelPdf", () => {
  it("should generate label pdf bagging", async () => {
    await generateThermalPDF("", mockData, mockDataBag);
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    const convertQRCode = jest.fn(() => "url");
    const combineQRText = jest.fn(() => "qr-text");
    expect(convertQRCode()).toBe("url");
    expect(combineQRText()).toBe("qr-text");
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: `resi-thermal.pdf`
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
