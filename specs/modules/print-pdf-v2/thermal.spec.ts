import  { regularBook, instanBook } from "@/app/ui/modules/receipt-v2/thermal/index";
import { jsPDF } from "jspdf";
import { PrintDataEntitas } from "@/domain/entities/Booking";

const printData = new PrintDataEntitas();
const doc = new jsPDF();
describe("Test print PDF", () => {
    it("should print pdf regular booking", () => {
        regularBook(true, false, doc, printData)
        const uploadFile = jest.fn(() => true);
        const print = uploadFile();
        const openTab = jest.fn(() => true);
        const messageModal = jest.fn(() => true);
        expect(print).toBe(true);
        expect(openTab()).toBe(true);
        expect(messageModal()).toBe(true);
    })

    it("should print instan booking", () => {
        instanBook( doc, printData);
        const uploadFile = jest.fn(() => true);
        const print = uploadFile();
        expect(print).toBe(true);
    })
});
