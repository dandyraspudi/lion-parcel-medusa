import { jsPDF } from "jspdf";
import {
  getWaterMark,
  notLabeled,
  headerSection,
  originDestinationSection,
  codSection,
  topPriceSection,
  weightVolumeSection,
  detailFooterSection,
  bottomInformationSection,
  priceBottomSection,
  QRCodeSection,
  allPrices,
  variablesDefine,
  reverseJourneyShipment
} from "@/app/ui/modules/receipt-v2/layout/part-layout/parts";
import { PrintDataEntitas } from "@/domain/entities/Booking";

describe("generatePDF", () => {
  it("should get watermark", async () => {
    expect(getWaterMark(
      new jsPDF("p", "mm", "a4", true),
      {
        isCod: false,
        isPad: false,
        isDfod: false,
        productType: "REGPACK",
      },
      {
        startX: 10,
        startY: 10
      }
    )).toBeTruthy();
  });

  it("should get not labaled", () => {
    expect(notLabeled(
      false,
      false,
      false
    )).toBeTruthy();
  });

  it("should get reverse journey shipment for C1", () => {
    expect(reverseJourneyShipment(true, "C1XXX")).toBeTruthy();
  });

  it("should get reverse journey shipment for AP", () => {
    expect(reverseJourneyShipment(true, "APXXX")).toBeTruthy();
  });

  it("should get header section", () => {
    expect(headerSection(
      new jsPDF("p", "mm", "a4", true),
      {
        startX: 10,
        startY: 10,
      },
      new PrintDataEntitas(),
      {
        logo: "mock",
        logoAspectRatio: 10,
        ursaCode: "mock",
        barcode: "mock",
        barcodeValue: "mock",
        language: "mock",
        estimateSla: "mock",
        translate: () => { }
      }
    )).toBeUndefined();
  });

  it("should get header section", () => {
    expect(originDestinationSection(
      new jsPDF("p", "mm", "a4", true),
      {
        startX: 10,
        startY: 10,
      },
      new PrintDataEntitas(),
      {
        translate: () => { }
      }
    )).toBeUndefined();
  });

  it("should get cod section", () => {
    expect(codSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10, },
      new PrintDataEntitas(),
      {
        isCod: false, isDfod: false, isPad: false, shipmentAlgo: "mock", bookingType: 'mock', accountType: "mock", isPriceOfCOD: false, totalBiaya: "0", biayaKirim: "0", showCodRetail: true, asuransi: "10", determinantIsCodRetailTop: 10, dfodPrice: "10", goodsPrice: '10', translate: () => { }
      }
    )).toBeUndefined();
  });

  it("should get top price section", () => {
    expect(topPriceSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      { totalWeight: "10", determinantIsCodRetailTop: 10, shipmentAlgo: "mock", bookingType: "mock", accountType: "mock", isPriceOfCOD: false, pajak: 10, showCodRetail: false, isDfod: false, lainLain: 10, translate: () => { } }
    )).toBeUndefined();
  });

  it("should get weight volume section", () => {
    expect(weightVolumeSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      { productType: "mock", pieceData: [], isBigpackVolume: false }
    )).toBeUndefined();
  });

  it("should get detail footer section", () => {
    expect(detailFooterSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      new PrintDataEntitas(),
      { logo: "mock", logoAspectRatio: 0, barcode: "mock", barcodeValue: "mock", estimateSla: "mock", translate: () => { } }
    )).toBeUndefined();
  });

  it("should get bottom information section", () => {
    expect(bottomInformationSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      { translate: () => { } }
    )).toBeUndefined();
  });

  it("should get price bottom section", () => {
    expect(priceBottomSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      { showCodRetail: false, isDfod: false, totalWeight: "0", shipmentAlgo: "mock", bookingType: "mock", accountType: "mock", isPriceOfCOD: false, biayaKirim: "0", asuransi: "0", pajak: 0, lainLain: 0, goodsPrice: "0", returnFee: "0", dfodPrice: "0", codFee: "0", translate: () => { } }
    )).toBeUndefined();
  });

  it("should get qr code section", () => {
    expect(QRCodeSection(
      new jsPDF("p", "mm", "a4", true),
      { startX: 10, startY: 10 },
      new PrintDataEntitas(),
      { qrcodeValue: "mock", showCodRetail: false, isDfod: false, shipmentAlgo: "mock", bookingType: "mock", accountType: "mock", isPriceOfCOD: false, isCod: false, translate: () => { } }
    )).toBeUndefined();
  });

  it("should get all prices", () => {
    expect(allPrices(
      new PrintDataEntitas(),
      {
        showCodRetail: false,
        isDfod: false,
        language: "id"
      }
    )).toEqual({
      "asuransi": "Rp0",
      "biayaKirim": "-",
      "codFee": "Rp0",
      "dfodPrice": "Rp0",
      "estimateSla": "",
      "goodsPrice": "Rp0",
      "isBigpackVolume": false,
      "isJumbopackvolume": false,
      "lainLain": 0,
      "pajak": 0,
      "returnFee": "Rp0",
      "totalBiaya": "-",
      "totalWeight": "0"
    });
  });

  it("should get variables define", async () => {
    expect(await variablesDefine(
      new jsPDF("p", "mm", "a4", true),
      new PrintDataEntitas(),
      {
        shipmentId: "mock",
        logo: "mock",
        bookingType: "mock",
        accountType: "mock"
      }
    )).toEqual({
      "determinantIsCodRetailTop": 0,
      "externalRefValue": "",
      "isCod": false,
      "isDfod": false,
      "isPad": false,
      "isPriceOfCOD": false,
      "logoAspectRatio": NaN,
      "productType": "",
      "qrcodeValue": "data:image/png;base64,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",
      "shipmentAlgo": "mock",
      "showCodRetail": null,
      "ursaCode": ""
    }
    );
  });
});
