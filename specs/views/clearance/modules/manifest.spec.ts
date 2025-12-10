import manifestPdf, { drawCellConditions, partnerTypes } from "@/app/ui/views/out-going-shipment/clearance/modules/manifest-pdf";
import { ClearanceDetailData } from "@/domain/entities/Clearance";
import { jsPDF } from "jspdf";
import { mockJsPDF } from "../../../mocks/general";

const dummy = {
    data: [
        {
            no: 1,
            bagNo: "JOG-1702976062258",
            sttNo: "11LP1655903191155",
            grossWeight: 10000,
            goodsPrice: 10000,
            commodityType: "GEN",
            originCity: "CGK",
            destCity: "CGK",
        },
        {
            no: 1,
            bagNo: "JOG-1702976062258",
            sttNo: "11LP1655903191155",
            grossWeight: 10000,
            goodsPrice: 10000,
            commodityType: "GEN",
            originCity: "CGK",
            destCity: "CGK",
        }
    ]
}

const mockData = new ClearanceDetailData();
describe("manifestPdf clearance", () => {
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
        );

        expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
        const formatDate = jest.fn(() => "date");
        expect(formatDate()).toBe("date");

        expect(mockJsPDF.autoTable).toHaveBeenCalledWith({
            "body": [
                {
                    "bagNo": "JOG-1702976062258",
                    "commodityType": "GEN",
                    "destCity": "CGK",
                    "goodsPrice": 10000,
                    "grossWeight": 10000,
                    "no": 1,
                    "originCity": "CGK",
                    "sttNo": "11LP1655903191155",
                },
                {
                    "bagNo": "JOG-1702976062258",
                    "commodityType": "GEN",
                    "destCity": "CGK",
                    "goodsPrice": 10000,
                    "grossWeight": 10000,
                    "no": 1,
                    "originCity": "CGK",
                    "sttNo": "11LP1655903191155",
                },
            ],
            "bodyStyles": {
                "cellPadding": { "bottom": 3, "left": 2, "right": 2, "top": 3 },
                "cellWidth": "auto",
                "fillColor": "#fff",
                "font": "Poppins",
                "fontSize": 7,
                "fontStyle": "normal",
                "halign": "left",
                "lineColor": "#E0E0E0",
                "lineWidth": { "bottom": 0.1, "left": 0, "right": 0, "top": 0.1 },
                "textColor": "#4D4D4D",
                "valign": "top"
            },
            "columnStyles": {
                "0": { cellWidth: 10 },
                "1": { cellWidth: 30 },
                "2": { cellWidth: 32 },
                "3": { cellWidth: 17 },
                "4": { cellWidth: 30 },
                "5": { cellWidth: 25 },
                "6": { cellWidth: 22 },
                "7": { cellWidth: 24 }
            },
            "columns": [
                { "dataKey": "no", "header": "No" },
                { "dataKey": "bagNo", "header": "No. Bag" },
                { "dataKey": "sttNo", "header": "No. STT" },
                { "dataKey": "grossWeight", "header": "Berat" },
                { "dataKey": "goodsPrice", "header": "Harga Barang" },
                { "dataKey": "commodityType", "header": "Jenis Komoditi" },
                { "dataKey": "originCity", "header": "Origin" },
                { "dataKey": "destCity", "header": "Dest." }
            ],
            "headStyles": {
                "cellPadding": { "bottom": 4, "left": 2, "right": 2, "top": 4 },
                "fillColor": "#f5f6f7",
                "font": "Poppins",
                "fontSize": 6,
                "fontStyle": "bold",
                "halign": "left",
                "textColor": "#4D4D4D"
            },
            "margin": { "bottom": 7, "left": 10, "right": 10, "top": 7 },
            "startY": 63,
            "theme": "plain",
            "willDrawCell": expect.any(Function) 
        })

        expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
            title: "Clearance Manifest"
        });
        expect(mockJsPDF.autoPrint).toHaveBeenCalled();
        expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

        expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
    });
});
