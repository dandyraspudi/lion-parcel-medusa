import { jsPDF } from "jspdf";
import manifestPdf from "@/app/ui/views/out-going-shipment/bagging/modules/manifest-pdf";
import { partnerTypes, drawCellConditions, drawCellData } from "@/app/ui/views/out-going-shipment/bagging/modules/manifest-pdf";
import { BaggingDataDetail } from "@/domain/entities/Bagging";
import { mockJsPDF } from "../../../mocks/general";

const dummy = {
    data: [
        {
            no: 1,
            sttNo: "11LPXXX",
            product: "REGPACK",
            commodity: "GENERAL",
            koli: 11,
            grossWeight: 12,
            volumeWeight: 13,
            originCity: "CGK",
            destCity: "KEU"
        },
        {
            no: 1,
            sttNo: "11LPXXX",
            product: "REGPACK",
            commodity: "GENERAL",
            koli: 11,
            grossWeight: 12,
            volumeWeight: 13,
            originCity: "CGK",
            destCity: "KEU"
        }
    ]
}

const mockData = new BaggingDataDetail();
describe("manifestPdf", () => {
    it("should get partner console", () => {
        partnerTypes("console");
        expect(partnerTypes("console")).toBe("Consolidator");
    })
    it("should get partner pos", () => {
        partnerTypes("pos");
        expect(partnerTypes("pos")).toBe("POS");
    })
    it("should get partner sub console", () => {
        partnerTypes("sub-console");
        expect(partnerTypes("sub-console")).toBe("Sub-Consolidator");
    })
    it("should get draw cell condition", () => {
        drawCellConditions("cell");
        expect(drawCellConditions("cell")).toEqual([
               false,
               false,
               false,
               false,
               false,
               false,
               false,
               false,
             ])
    })
    it("should generate manifest pdf", () => {
        manifestPdf(
            mockData,
            dummy.data,
            "mock-logo",
            "mock-barcode",
        );

        expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
        const formatDate = jest.fn(() => "date");
        expect(formatDate()).toBe("date");

        expect(mockJsPDF.autoTable).toHaveBeenCalledWith({
            "body": [
                {
                    "commodity": "GENERAL",
                    "destCity": "KEU",
                    "grossWeight": 12,
                    "koli": 11,
                    "no": 1,
                    "originCity": "CGK",
                    "product": "REGPACK",
                    "sttNo": "11LPXXX",
                    "volumeWeight": 13
                },
                {
                    "commodity": "GENERAL",
                    "destCity": "KEU",
                    "grossWeight": 12,
                    "koli": 11,
                    "no": 1,
                    "originCity": "CGK",
                    "product": "REGPACK",
                    "sttNo": "11LPXXX",
                    "volumeWeight": 13
                }
            ],
            "bodyStyles": {
                "cellPadding": { "bottom": 3, "left": 2, "right": 2, "top": 3 },
                "cellWidth": "auto",
                "fillColor": "#fff",
                "font": "helvetica",
                "fontSize": 7,
                "fontStyle": "normal",
                "halign": "left",
                "lineColor": "#e0e0e0",
                "lineWidth": { "bottom": 0.1, "left": 0, "right": 0, "top": 0.1 },
                "textColor": "#1a1421",
                "valign": "top"
            },
            "columnStyles": {
                "0": { "cellWidth": 10 },
                "1": { "cellWidth": 30 },
                "2": { "cellWidth": 22 },
                "3": { "cellWidth": 20 },
                "4": { "cellWidth": 18 },
                "5": { "cellWidth": 18 },
                "6": { "cellWidth": 20 },
                "7": { "cellWidth": 21 },
                "8": { "cellWidth": 16 },
                "9": { "cellWidth": 16 }
            },
            "columns": [
                { "dataKey": "no", "header": "No" },
                { "dataKey": "sttNo", "header": "No. STT" },
                { "dataKey": "sttNoRefExternal", "header": "No. Referensi" },
                { "dataKey": "product", "header": "Produk" },
                { "dataKey": "commodity", "header": "Komoditas" },
                { "dataKey": "koli", "header": "Total Koli" },
                { "dataKey": "grossWeight", "header": "Berat Kotor" },
                { "dataKey": "volumeWeight", "header": "Berat Dimensi" },
                { "dataKey": "originCity", "header": "Origin" },
                { "dataKey": "destCity", "header": "Dest." }
            ],
            "headStyles": {
                "cellPadding": { "bottom": 4, "left": 2, "right": 2, "top": 4 },
                "fillColor": "#f5f6f7",
                "font": "helvetica",
                "fontSize": 6,
                "fontStyle": "bold",
                "halign": "left",
                "textColor": "#1a1421"
            },
            "margin": { "bottom": 7, "left": 10, "right": 10, "top": 7 },
            "startY": 77,
            "theme": "plain",
            "willDrawCell": expect.any(Function)      
        })

        expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
            title: "Bagging Manifest"
        });
        expect(mockJsPDF.autoPrint).toHaveBeenCalled();
        expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

        expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
    });
});
