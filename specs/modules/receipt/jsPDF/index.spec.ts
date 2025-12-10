import generateFormPdf from "@/app/ui/modules/form/template";
import generatePDFReceiptV1 from "@/app/ui/modules/receipt/template";
import generatePDFReceiptV2 from "@/app/ui/modules/receipt-v2/template";
import generatePDFSummary from "@/app/ui/modules/summary";
import { jsPDF } from "jspdf";
import { flushPromises } from "@vue/test-utils";
import { mockJsPDF } from "../../../mocks/general";

const pdf = new jsPDF();
const base64ImgMock = "data:image/png;base64,xxx";

describe("Unit test for form template", () => {
  it("should called jsPDF mock", () => {
    generateFormPdf(base64ImgMock);

    // text from lib
    expect(pdf.addImage).toHaveBeenCalled();

    // test from mock
    expect(mockJsPDF.addImage).toHaveBeenCalled();
    expect(mockJsPDF.setFont).toHaveBeenCalled();
    expect(mockJsPDF.setFontSize).toHaveBeenCalled();
    expect(mockJsPDF.setTextColor).toHaveBeenCalled();
    expect(mockJsPDF.text).toHaveBeenCalled();
    expect(mockJsPDF.setDrawColor).toHaveBeenCalled();
    expect(mockJsPDF.setFillColor).toHaveBeenCalled();
    expect(mockJsPDF.roundedRect).toHaveBeenCalled();
    expect(mockJsPDF.autoTable).toHaveBeenCalled();
    expect(mockJsPDF.setProperties).toHaveBeenCalled();
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalled();
  });
});

describe("Unit test for receipt v1 template", () => {
  it("should called jsPDF mock", async () => {
    flushPromises();
    await generatePDFReceiptV1(base64ImgMock, base64ImgMock, base64ImgMock);

    // text from lib
    expect(pdf.addImage).toHaveBeenCalled();

    // test from mock
    expect(mockJsPDF.addImage).toHaveBeenCalled();
    expect(mockJsPDF.setFont).toHaveBeenCalled();
    expect(mockJsPDF.setFontSize).toHaveBeenCalled();
    expect(mockJsPDF.setTextColor).toHaveBeenCalled();
    expect(mockJsPDF.text).toHaveBeenCalled();
    expect(mockJsPDF.setDrawColor).toHaveBeenCalled();
    expect(mockJsPDF.setFillColor).toHaveBeenCalled();
    expect(mockJsPDF.roundedRect).toHaveBeenCalled();
    expect(mockJsPDF.setProperties).toHaveBeenCalled();
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalled();
  });
});

describe("Unit test for receipt v2 template", () => {
  it("should called jsPDF mock", async () => {
    await generatePDFReceiptV2();

    // text from lib
    expect(pdf.addImage).toHaveBeenCalled();

    // test from mock
    expect(mockJsPDF.addImage).toHaveBeenCalled();
    expect(mockJsPDF.setFont).toHaveBeenCalled();
    expect(mockJsPDF.setFontSize).toHaveBeenCalled();
    expect(mockJsPDF.setTextColor).toHaveBeenCalled();
    expect(mockJsPDF.text).toHaveBeenCalled();
    expect(mockJsPDF.setDrawColor).toHaveBeenCalled();
    expect(mockJsPDF.setFillColor).toHaveBeenCalled();
    expect(mockJsPDF.roundedRect).toHaveBeenCalled();
    expect(mockJsPDF.setProperties).toHaveBeenCalled();
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalled();
  });
});

describe("Unit test for summary", () => {
  it("should called jsPDF mock", async () => {
    await generatePDFSummary(
      "Print",
      Array(5).fill({ name: "Mock", value: "mock" }),
      base64ImgMock
    );

    // text from lib
    expect(pdf.addImage).toHaveBeenCalled();

    // test from mock
    expect(mockJsPDF.addImage).toHaveBeenCalled();
    expect(mockJsPDF.setFont).toHaveBeenCalled();
    expect(mockJsPDF.setFontSize).toHaveBeenCalled();
    expect(mockJsPDF.setTextColor).toHaveBeenCalled();
    expect(mockJsPDF.text).toHaveBeenCalled();
    expect(mockJsPDF.setDrawColor).toHaveBeenCalled();
    expect(mockJsPDF.setFillColor).toHaveBeenCalled();
    expect(mockJsPDF.roundedRect).toHaveBeenCalled();
    expect(mockJsPDF.setProperties).toHaveBeenCalled();
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalled();
  });
});
