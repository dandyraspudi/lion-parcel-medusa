import {
    productRect,
    productRectColor,
    sentDate,
    senderSection,
    receiverSection,
    externalRefSection,
    clientLabelSection,
    abbreviationVendorCode,
    estimationBound,
    vendorPickupDetail,
    isVendorAvailable,
    DOPositions,
    isCourierRecommendation,
    convertSla,
    handleNameWithLabels,
    maskPhone,
    badWordsMasking,
    isCodRetail,
    isShipmentC1Cod,
    codDfodLabel,
    isShipmentFavoritCOD,
    productRectMini
} from "@/app/ui/modules/receipt-v2/module";
import { PrintDataEntitas } from "@/domain/entities/Booking";

describe("test module print", () => {
    it("should get product regpack", () => {
        expect(productRect("REGPACK", true)).toBe(56.1)
    })

    it("should get product jumbopack with double layer", () => {
        expect(productRect("JUMBOPACK", true)).toBe(53.6)
    })

    it("should get product jumbopack without double layer", () => {
        expect(productRect("JUMBOPACK", false)).toBe(53.5)
    })

    it("should get product label mini jumbopack without position left", () => {
        expect(productRectMini("JUMBOPACK", "left")).toBe(58.9)
    })

    it("should get product label mini jumbopack without position center", () => {
        expect(productRectMini("JUMBOPACK", "center")).toBe(62.9)
    })

    it("should get product empty", () => {
        expect(productRect("", true)).toBe(55.1)
    })

    it("should get product color regpack", () => {
        expect(productRectColor("REGPACK", false)).toBe("#4185F7")
    })

    it("should get product color empty", () => {
        expect(productRectColor("", false)).toBe("#4D4D4D")
    })

    it("should get sent date", () => {
        expect(sentDate("Januari")).toEqual({
            sectOneLeft: 70,
            sectOneLeftDoc: 74,
            sectTwoLeft: 176,
            sectThreeLeft: 74,
            sectFourLeft: 176
        })
    })

    it("should get sender section", () => {
        expect(senderSection("JAKARTA BARAT")).toEqual({ "heightReceiverAddressSect1And2": 63, "heightReceiverAddressSect3And4": 208, "heightReceiverLabelSect1And2": 59, "heightReceiverLabelSect3And4": 204, "senderAddress": "JAKARTA BARAT" })
    })

    it("should get sent date", () => {
        expect(receiverSection("JAKARTA BARAT")).toEqual({
            "receiverAddress": "JAKARTA BARAT"
        })
    })

    it("should get sent date", () => {
        expect(externalRefSection("ABCXXXX")).toEqual({
            "externalRef": "ABCXXXX",
        })
    })

    it("should get sent date", () => {
        expect(clientLabelSection("CLIENT")).toEqual({
            "clientValueCoorSect1": {
                "x": 96,
                "y": 99,
            },
            "clientValueCoorSect2": {
                "x": 196.5,
                "y": 99,
            },
            "clientValueCoorSect3": {
                "x": 96,
                "y": 243,
            },
            "clientValueCoorSect4": {
                "x": 196.5,
                "y": 243,
            },
            "clientValueCoorSectThermal": {
                "x": 92.5,
                "y": 99,
            },
        })
    })

    it("should get abbreviation vendor code pos lanjutan", () => {
        expect(abbreviationVendorCode("mock", "pos lanjutan")).toBe("ML ")
    })

    it("should get abbreviation vendor code pos", () => {
        expect(abbreviationVendorCode("mock", "pos")).toBe("M ")
    })

    it("should get abbreviation vendor code pt pos lanjutan", () => {
        expect(abbreviationVendorCode("", "pt-pos-lanjutan")).toBe("PL ")
    })

    it("should get abbreviation vendor code pt pos", () => {
        expect(abbreviationVendorCode("", "pt-pos")).toBe("P ")
    })

    it("should get abbreviation vendor code empty", () => {
        expect(abbreviationVendorCode("", "")).toBe("")
    })

    it("should get estimation bound", () => {
        expect(estimationBound("", "universal", "", false)).toBe(true)
    })

    it("should get estimation bound shipment", () => {
        expect(estimationBound("AD", "shipment", "partner", false)).toBe(true)
    })

    it("should get estimation bound manual partner", () => {
        expect(estimationBound("", "manual", "partner", false)).toBe(false)
    })

    it("should get estimation bound manual client", () => {
        expect(estimationBound("", "manual", "client", false)).toBe(true)
    })

    it("should get estimation bound client partner", () => {
        expect(estimationBound("", "client", "partner", false)).toBe(true)
    })

    it("should get estimation bound client internal", () => {
        expect(estimationBound("", "client", "internal", false)).toBe(true)
    })

    it("should get estimation bound client client", () => {
        expect(estimationBound("", "client", "client", false)).toBe(true)
    })

    it("should get vendor pick up detail vendor lanjutan", () => {
        expect(vendorPickupDetail("NINJA", "vendor-lanjutan")).toBe("NX")
    })

    it("should get vendor pick up detail vendor", () => {
        expect(vendorPickupDetail("NINJA", "vendor")).toBe("NX")
    })

    it("should get vendor pick up detail vendor empty", () => {
        expect(vendorPickupDetail("NINJA", "")).toBe("")
    })

    it("should get vendor pick up detail all empty", () => {
        expect(vendorPickupDetail("", "")).toBe("")
    })

    it("should get vendor vendor is available", () => {
        expect(isVendorAvailable("", 1)).toEqual({"bookedBySection": 99, "commoditySectionHeight": 93, "vendorSectionHeight": 90})
    })

    it("should get DO positions", () => {
        expect(DOPositions("mock", 1)).toEqual({"background": {"x": 82, "y": 94}, "text": {"x": 84.5, "y": 99}})
    })

    it("should get courier reomendation", () => {
        expect(isCourierRecommendation("TKP01")).toBe(true)
    })

    it("should get convert sla", () => {
        expect(convertSla("mock123")).toBe("123")
    })

    it("should get label is A4", () => {
        const data = new PrintDataEntitas({
            sttVendorRefferenceNo: "mock",
            isDangerousGoods: true,
            sttShipmentSource: "client",
            sttIsDo: true,
        });
        
        expect(handleNameWithLabels(data, true)).toBe(95)
    })

    it("should get label is !A4", () => {
        const data = new PrintDataEntitas({
            sttVendorRefferenceNo: "mock",
            isDangerousGoods: true,
            sttShipmentSource: "client",
            sttIsDo: true,
        });
        
        expect(handleNameWithLabels(data, false)).toBe(92)
    })

    it("should get label is dangerous", () => {
        const data = new PrintDataEntitas({
            sttVendorRefferenceNo: "",
            isDangerousGoods: true,
            sttShipmentSource: "",
            sttIsDo: false,
        });
        
        expect(handleNameWithLabels(data, true)).toBe(83)
    })

    it("should get label is client", () => {
        const data = new PrintDataEntitas({
            sttVendorRefferenceNo: "",
            isDangerousGoods: false,
            sttShipmentSource: "client",
            sttIsDo: false,
        });
        
        expect(handleNameWithLabels(data, true)).toBe(83)
    })

    it("should get label is do", () => {
        const data = new PrintDataEntitas({
            sttVendorRefferenceNo: "",
            isDangerousGoods: false,
            sttShipmentSource: "",
            sttIsDo: true,
        });
        
        expect(handleNameWithLabels(data, true)).toBe(83)
    })

    it("should get mask phone", () => {
        expect(maskPhone("087855388234")).toBe("087*******34")
    })

    it("should get bad word masking", () => {
        expect(badWordsMasking("DUREX")).toBe("OFFICIAL STORE RB")
    })

    it("should get bad word masking empty", () => {
        expect(badWordsMasking("")).toBe("")
    })

    it("should get is cod retail", () => {
        expect(isCodRetail("manual", "partner", "ADC", true)).toBe(true)
    })

    it("should get shipment c1 cod", () => {
        expect(isShipmentC1Cod("C1ABC", true)).toBe(true)
    })

    it("should get shipment favorit cod", () => {
        expect(isShipmentFavoritCOD("APXXX", true)).toBe(true)
    })

    it("should check is cod or dfod", () => {
        expect(codDfodLabel(false, false)).toBe("non-cod")
        expect(codDfodLabel(true, false)).toBe("cod")
        expect(codDfodLabel(true, true)).toBe("dfod")
    })

})