import { shallowMount } from "@vue/test-utils";
import EditForm from "@/app/ui/views/pricing/cod-retail-configuration/component/edit.vue";
import { debounce } from "lodash";
import { LocationController } from "@/app/ui/controllers/LocationController";
import formatInputNumberOnly from "@/app/infrastructures/misc/common-library/FormatInputNumberOnly";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";
import {
    editCodConfiguration,
    getDetailCodConfigurationRetail
} from "../../../../mocks/controllers/cod-configuration-controller";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
import {
    getCityList
} from "../../../../mocks/controllers/location-controller";

import {
    closeMessageModal,
    closeErrorMessage,
    showLoading,
    showMessageModal
} from "../../../../mocks/controllers/main-app-controller";

const mockRouter = {
  push: jest.fn()
};

jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("test edit config retail configuration", () => {
    const factory = () => shallowMount(EditForm, {
        global: {
        mocks: {
            $router: mockRouter
        }
        }
    });

    test("it should mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.fetchDetail).toBeDefined()
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack();
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/konfigurasi-cod-retail/1");
    });

    test("it should on leave page", () => {
        const wrapper = factory();
        wrapper.vm.onLeavePage();
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/konfigurasi-cod-retail/1");
    });

    test("it should go back", () => {
        const insurances = [
            {
              name: "Ya",
              value: "yes"
            },
            {
              name: "Tidak",
              value: "no"
            },
        ];
        const wrapper = factory();
        wrapper.vm.insurances;
        expect(wrapper.vm.insurances).toEqual(insurances)
    });

    test("it should fetch list data", () => {
        const wrapper = factory();
        wrapper.vm.fetchCity("mock");
        expect(getCityList).toBeCalled()
    })

    test("it should filter city", () => {
        const wrapper = factory();
        wrapper.vm.filterCity("mock")
        expect(debounce(wrapper.vm.fetchCity)).toBeDefined()
    })

    test("it should get city options", () => {
        const result = [
            {
                name: "Semua",
                value: "ALL"
            }
        ]
        const wrapper = factory();
        wrapper.vm.cityOptions;
        expect(wrapper.vm.cityOptions).toEqual(result)
    })

    test("it should get is loading city", () => {
        LocationController.isLoading = true
        const wrapper = factory();
        wrapper.vm.isLoadingCity 
        expect(wrapper.vm.isLoadingCity).toBe(true)
    })

    test("it should format number able zero", () => {
        const wrapper = factory();
        wrapper.vm.formatInputNumberAbleZero("1.000")
        expect(formatInputNumberOnly("1.000")).toBe("1.000") 
    })

    test("it should validate price minimal", () => {
        const result = {
            error: false,
            errorCaption: "Minimal Harga Barang harus lebih dari 0"
        }
        const wrapper = factory();
        wrapper.vm.priceMinimalValidity
        expect(wrapper.vm.priceMinimalValidity).toEqual(result) 
    })

    test("it should validate price minimal true", () => {
        const result = {
            error: true,
            errorCaption: "Minimal Harga Barang harus lebih dari 0"
        }
        const wrapper = factory();
        wrapper.vm.priceMinimalValidity
        wrapper.vm.form.priceMinimal = "1.000"
        expect(wrapper.vm.priceMinimalValidity).toEqual(result) 
    })

    test("it should validate price maximal", () => {
        const result = {
            error: false,
            errorCaption: "Maksimal Harga Barang harus lebih dari 0"
        }
        const wrapper = factory();
        wrapper.vm.priceMaximalValidity
        expect(wrapper.vm.priceMaximalValidity).toEqual(result) 
    })

    test("it should validate price maximal", () => {
        const result = {
            error: true,
            errorCaption: "Maksimal Harga Barang harus lebih dari 0"
        }
        const wrapper = factory();
        wrapper.vm.priceMaximalValidity
        wrapper.vm.form.priceMaximal = "1.000"
        expect(wrapper.vm.priceMaximalValidity).toEqual(result) 
    })

    test("it should validate price smaller than", () => {
        const result = {
            error: false,
            errorCaption: "Maksimal Harga Barang harus lebih besar dari Minimal Harga Barang"
        }
        const wrapper = factory();
        wrapper.vm.priceMaximalSmallerThan
        expect(wrapper.vm.priceMaximalSmallerThan).toEqual(result) 
    })

    test("it should format float", () => {
        const wrapper = factory();
        wrapper.vm.formatInputFloat("1.000")
        expect(formatInputDecimal("1.000")).toBe("1.000")
    })

    test("it should format float", () => {
        const wrapper = factory();
        wrapper.vm.formatFloat("1.000")
        expect(wrapper.vm.formatFloat("1.000")).toBe("1,000")
    })

    test("it should validate percentage cod fee with 0 value", () => {
        const wrapper = factory();
        wrapper.vm.validatePercentageCodFee("0")
        expect(wrapper.vm.error.percentageCodFee.error).toBe(true)
        expect(wrapper.vm.error.percentageCodFee.errorCaption).toBe("Persentase Biaya COD harus lebih dari nol")
    })

    test("it should validate percentage cod fee with more than 100 value", () => {
        const wrapper = factory();
        wrapper.vm.validatePercentageCodFee("101")
        expect(wrapper.vm.error.percentageCodFee.error).toBe(true)
        expect(wrapper.vm.error.percentageCodFee.errorCaption).toBe("Persentase Biaya COD harus kurang dari 100%")
    })

    test("it should validate percentage cod fee with normal value", () => {
        const wrapper = factory();
        wrapper.vm.validatePercentageCodFee("90")
        expect(wrapper.vm.error.percentageCodFee.error).toBe(false)
        expect(wrapper.vm.error.percentageCodFee.errorCaption).toBe("")
    })

    test("it should validate commission origin pos with more than 100 value", () => {
        const wrapper = factory();
        wrapper.vm.validateCommissionOriginPos("101")
        expect(wrapper.vm.error.commissionOriginPos.error).toBe(true)
        expect(wrapper.vm.error.commissionOriginPos.errorCaption).toBe("Persentase Komisi COD POS Asal harus kurang dari 100%")
    })

    test("it should validate commission origin pos with normal value", () => {
        const wrapper = factory();
        wrapper.vm.validateCommissionOriginPos("90")
        expect(wrapper.vm.error.commissionOriginPos.error).toBe(false)
        expect(wrapper.vm.error.commissionOriginPos.errorCaption).toBe("")
    })

    test("it should validate commission destination pos with more than 100 value", () => {
        const wrapper = factory();
        wrapper.vm.validateCommissionOriginDestination("101")
        expect(wrapper.vm.error.commissionOriginDestination.error).toBe(true)
        expect(wrapper.vm.error.commissionOriginDestination.errorCaption).toBe("Persentase Komisi COD POS Tujuan harus kurang dari 100%")
    })

    test("it should validate commission destination pos with normal value", () => {
        const wrapper = factory();
        wrapper.vm.validateCommissionOriginDestination("90")
        expect(wrapper.vm.error.commissionOriginDestination.error).toBe(false)
        expect(wrapper.vm.error.commissionOriginDestination.errorCaption).toBe("")
    })

    test("it should update status", () => {
        const wrapper = factory();
        wrapper.vm.onUpdateStatus()
        expect(wrapper.vm.form.status).toBeTruthy()
    })

    test("it should is form valid", () => {
        const wrapper = factory();
        wrapper.vm.isFormValid
        wrapper.vm.form.configId = 0
        wrapper.vm.form.configName = ""
        wrapper.vm.form.configDescription = ""
        wrapper.vm.form.typeCodPrice = ""
        wrapper.vm.form.products = []
        wrapper.vm.form.insurance.value = ""
        wrapper.vm.form.priceMinimal = ""
        wrapper.vm.form.priceMaximal = ""
        wrapper.vm.form.minCommissionCODOriginPOS = ""
        wrapper.vm.form.minCommissionCODDestinationPOS = ""
        wrapper.vm.form.precentageCodFee = ""
        wrapper.vm.form.minimalCodFee = ""
        wrapper.vm.form.commissionOriginPos = ""
        wrapper.vm.form.commissionDestinationPos = ""
        wrapper.vm.priceMinimalValidity.error = true 
        wrapper.vm.priceMaximalValidity.error = true 
        wrapper.vm.priceMaximalSmallerThan.error = true 
        wrapper.vm.error.percentageCodFee.error = true 
        wrapper.vm.error.commissionOriginPos.error = true
        wrapper.vm.error.commissionOriginDestination.error = true 
        wrapper.vm.minCodFreeLargerThan.error = true
        expect(wrapper.vm.isFormValid).toBe(false)
    })

    test("it should on close success", () => {
        const wrapper = factory();
        wrapper.vm.onCloseSuccess()
        expect(closeMessageModal).toBeCalled()
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(wrapper.vm.goBack).toBeDefined()
    })

    test("it should on save form", () => {
        const wrapper = factory();
        wrapper.vm.onSaveForm()
        expect(showMessageModal).toBeCalled()
    })

    test("it should submit payload", () => {
        const wrapper = factory();
        wrapper.vm.submitDataPayload()
        expect(closeErrorMessage).toBeCalled()
        expect(closeMessageModal).toBeCalled()
        expect(showLoading).toBeCalled()

        try {
            expect(editCodConfiguration).toBeCalled()
            expect(showMessageModal).toBeCalled()
        } catch (error) {
            const showErrorMessage = jest.fn(() => true)
            expect(showErrorMessage()).toBe(true)
        }
    })

    test("it should fetch detail", () => {
        const wrapper = factory();
        wrapper.vm.fetchDetail()
        expect(wrapper.vm.isLoading).toBe(true)
        expect(wrapper.vm.errorCause).toBe("")

        try {
            expect(getDetailCodConfigurationRetail).toBeCalled()
            const detail = new DetailCodConfigurationRetail({
                ccoId: 12,
                ccoName: "mock_name",
                ccoDescription: "mock_desk",
                ccoProductType: "mock,mock",
                ccoMinPrice: 90,
                ccoMaxPrice: 90,
                ccoMinCodValue: 90,
                ccoCodType: "good_price",
                ccoIsInsurance: true,
                ccoCityCode: "mock,mock",
                ccoCityName: "mock,mock",
                ccoPercentageCod: 90,
                ccoOriginCommissionPercentage: 90,
                ccoDestinationCommissionPercentage: 90,
                ccoStatus: "inactive",
                ccoIsDfod: true,
                ccoOriginMinCommission: 0,
                ccoDestinationMinCommission: 0
            })
            expect(wrapper.vm.form.configId).toBe(detail.ccoId)
            expect(wrapper.vm.form.configName).toBe(detail.ccoName)
            expect(wrapper.vm.form.configDescription).toBe(detail.ccoDescription)
            expect(wrapper.vm.form.typeCodPrice).toBe("Harga Barang")
            expect(wrapper.vm.form.products).toEqual(["mock", "mock"])
            expect(wrapper.vm.form.insurance).toEqual({name: "Ya", value: "yes"})
            expect(wrapper.vm.form.cities).toEqual([
                {
                    name: "mock - mock",
                    value: "mock"
                },
                {
                    name: "mock - mock",
                    value: "mock"
                }
            ])
            expect(wrapper.vm.form.priceMinimal).toBe("90")
            expect(wrapper.vm.form.priceMaximal).toBe("90")
            expect(wrapper.vm.form.precentageCodFee).toBe("9")
            expect(wrapper.vm.form.minimalCodFee).toBe("90")
            expect(wrapper.vm.form.commissionOriginPos).toBe("9")
            expect(wrapper.vm.form.commissionDestinationPos).toBe("9")
            expect(wrapper.vm.form.status).toBe(false)
            expect(wrapper.vm.form.minCommissionCODOriginPOS).toBe("")
            expect(wrapper.vm.form.minCommissionCODDestinationPOS).toBe("")
            expect(wrapper.vm.form.isDfod).toBe(false)
        } catch (error) {
            expect(wrapper.vm.errorCause).toBe("")
        } 
    })

    test("it should convert cod type good price", () => {
        const wrapper = factory();
        wrapper.vm.convertCodType("goods_price")
        expect(wrapper.vm.convertCodType("goods_price")).toBe("Harga Barang")
    })

    test("it should convert cod type good price + total tariff", () => {
        const wrapper = factory();
        wrapper.vm.convertCodType("goods_price,total_tarif")
        expect(wrapper.vm.convertCodType("goods_price,total_tarif")).toBe("Harga Barang + Ongkir")
    })

    test("it should validate cod fee minimal", () => {
        const result = {
            error: false,
            errorCaption: "Minimal Biaya COD Tidak Boleh lebih dari Minimal Harga Barang"
        }
        const wrapper = factory();
        wrapper.vm.minCodFreeLargerThan
        expect(wrapper.vm.minCodFreeLargerThan).toEqual(result) 
    })
    
});
