import { shallowMount } from "@vue/test-utils"
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
import { BookingController } from "@/app/ui/controllers/BookingController";
import { Payload } from "../data/payload"
import generateThermalPDFV2 from "@/app/ui/modules/receipt-v2/thermal";
import generatePDFV2 from "@/app/ui/modules/receipt-v2/document";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import generateCommercialInvoice from "@/app/ui/modules/commercial-invoice/index";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import {
    downloadFilePrn
} from "@/app/infrastructures/misc/UtilsThermal";

import {
    setGuardBookingSubmit,
    bookingAndPrintSavePdf,
    addBookingCorporate,
    generatePrinData
} from "../../../../mocks/controllers/booking-controllers"

import {
    showLoading
} from "../../../../mocks/controllers/main-app-controller"

const mockRoute = {
    meta: {
        formType: "manual"
    }
}

describe("test book", () => {
    const factory = (
        isDisabled: boolean,
        bookingType: string,
        payload: any,
        onBooking: any,
        isDiscountActive: boolean
    ) => shallowMount(Book, {
        props: {
            isDisabled: isDisabled,
            bookingType: bookingType,
            payload: payload,
            onBooking: onBooking,
            isDiscountActive: isDiscountActive
        },
        global: {
            mocks: {
                $route: mockRoute,
            }
        }
    });
    const wrapperBookManual = factory(false, "manual", Payload, () => { }, true);
    test("it mounted", () => {
        const wrapper = wrapperBookManual
        expect(wrapper.vm.isMigratingFromElexys).toBeDefined()
        expect(wrapper.vm.menus).toBeDefined()
        expect(wrapper.vm.statusGoodForClients).toBeDefined()
        expect(wrapper.vm.statusGoodValueForclients).toBeDefined()
        expect(wrapper.vm.insuranceAsDefault).toBeDefined()
        expect(wrapper.vm.defaultInsuranceTypeForClients).toBeDefined()
        expect(wrapper.vm.insuranceForClients).toBeDefined()
        expect(wrapper.vm.STTID).toBeDefined()
        expect(wrapper.vm.manualBooking).toBeDefined()
        expect(wrapper.vm.dataProfile).toBeDefined()
        expect(wrapper.vm.formType).toBeDefined()
        expect(wrapper.vm.balanceUnderLimit).toBeDefined()
        expect(wrapper.vm.balanceUnderLimit).toBeDefined()
        expect(wrapper.vm.isBalanceUnderLimitForPos).toBeDefined()
        expect(wrapper.vm.payloadBookingManual).toBeDefined()
        expect(wrapper.vm.action).toBeDefined()
        expect(wrapper.vm.bookingStt).toBeDefined()
        expect(wrapper.vm.generatePrintData).toBeDefined()
        expect(wrapper.vm.generatePrintDataExternal).toBeDefined()
        expect(wrapper.vm.bookingManual).toBeDefined()
        expect(wrapper.vm.bookPrintThermal).toBeDefined()
        expect(wrapper.vm.bookPrintDoc).toBeDefined()
        expect(wrapper.vm.printBasic).toBeDefined()
        expect(wrapper.vm.loadToPdf).toBeDefined()
        expect(wrapper.vm.generateReceipt).toBeDefined()
        expect(wrapper.vm.directPrintInterpack).toBeDefined()
        expect(wrapper.vm.printInterpack).toBeDefined()
    })

    test("it should booking manual stt", () => {
        BookingController.guardBookingSubmit = false;
        const wrapper = wrapperBookManual
        wrapper.vm.bookingStt()
        expect(setGuardBookingSubmit).toBeCalled()
    })

    test("it should booking client stt", () => {
        BookingController.guardBookingSubmit = false;
        const wrapper = factory(false, "client", Payload, () => { }, true);
        wrapper.vm.bookingStt()
        expect(setGuardBookingSubmit).toBeCalled()
        expect(addBookingCorporate).toBeCalled()
    })

    test("it should print data", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.generatePrintData()
        expect(generatePrinData).toBeCalled()
    })

    test("it should print data external", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.generatePrintDataExternal(890)
        expect(generatePrinData).toBeCalled()
    })

    test("it should book manual", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.bookingManual()
        expect(wrapper.vm.bookingStt).toBeDefined()
        expect(wrapper.vm.bookingManual).toBeTruthy()
    })

    test("it should book print thermal", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.bookPrintThermal()
        expect(wrapper.vm.bookingStt).toBeDefined()
        expect(wrapper.vm.generatePrintData).toBeDefined()
        expect(wrapper.vm.bookPrintThermal).toBeTruthy()
        expect(downloadFilePrn).toBeDefined()
        const print = new PrintDataEntitas({
            sttProductType: "Interpack"
        })
        expect(wrapper.vm.printInterpack(print)).toBeDefined()
    })

    test("it should book print doc", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.bookPrintDoc(1)
        expect(wrapper.vm.bookingStt).toBeDefined()
        expect(wrapper.vm.bookPrintDoc).toBeTruthy()
        expect(wrapper.vm.generatePrintData).toBeDefined()
        expect(wrapper.vm.loadToPdf).toBeDefined()
    })

    test("it should print thermal", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.printThermal(1, "en")
        expect(wrapper.vm.generatePrintDataExternal).toBeDefined()
        expect(wrapper.vm.printThermal).toBeTruthy()
        expect(downloadFilePrn).toBeDefined()
    })

    test("it should print basic", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.printBasic(900, 1, "en", true)
        expect(showLoading).toBeCalled()
    })

    test("it should load pdf", () => {
        const bookingType = ""
        const shipmentId = ""
        const language = "id"
        const withInvoice = false

        const wrapper = wrapperBookManual
        wrapper.vm.loadToPdf(
            0,
            language,
            withInvoice,
            bookingType,
            shipmentId
        )
        expect(wrapper.vm.generateReceipt).toBeDefined()
    })

    test("it should generate receipt thermal", () => {
        const data = new PrintDataEntitas()
        const printData = data
        const bookingType = ""
        const shipmentId = ""
        const type = 0
        const newTab = true
        const language = "id"
        const wrapper = wrapperBookManual
        wrapper.vm.generateReceipt(
            printData,
            bookingType,
            shipmentId,
            type,
            newTab,
            language
        )

        expect(generateThermalPDFV2).toBeDefined()
    })

    test("it should generate receipt pdf", () => {
        const data = new PrintDataEntitas()
        const printData = data
        const bookingType = ""
        const shipmentId = ""
        const type = 1
        const newTab = true
        const language = "id"
        const wrapper = wrapperBookManual
        wrapper.vm.generateReceipt(
            printData,
            bookingType,
            shipmentId,
            type,
            newTab,
            language
        )
        wrapper.vm.generateReceipt(printData, "manual", "900", 1, false, "en")
        expect(generatePDFV2).toBeDefined()
    })

    test("it should direct print interpack", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.directPrintInterpack(899)
        expect(showLoading).toBeCalled()
        expect(wrapper.vm.generatePrintDataExternal).toBeDefined()
    })

    test("it should print interpack", () => {
        const printData = new PrintDataEntitas()
        const wrapper = wrapperBookManual
        wrapper.vm.printInterpack(printData)
        expect(generateCommercialInvoice).toBeDefined()
    })

    test("it should action all", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.action(0)
        wrapper.vm.isBalanceUnderLimitForPos = false
        expect(wrapper.vm.balanceUnderLimit).toBeFalsy()
        wrapper.vm.isMigratingFromElexys = true
        expect(wrapper.vm.onBooking).toBeDefined()
        expect(dataLayer).toBeTruthy()
    })

    test("it should action booking manual", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.action(0)
        expect(wrapper.vm.bookingManual).toBeDefined()
        expect(dataLayer).toBeTruthy()
    })

    test("it should action booking thermal", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.action(1)
        expect(wrapper.vm.bookPrintThermal).toBeDefined()
        expect(dataLayer).toBeTruthy()
    })

    test("it should action booking print doc", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.action(2)
        expect(wrapper.vm.bookPrintDoc).toBeDefined()
        expect(dataLayer).toBeTruthy()
    })

    test("it should action booking print doc", () => {
        const wrapper = wrapperBookManual
        wrapper.vm.action(3)
        expect(wrapper.vm.bookPrintDoc).toBeDefined()
        expect(dataLayer).toBeTruthy()
    })
})
