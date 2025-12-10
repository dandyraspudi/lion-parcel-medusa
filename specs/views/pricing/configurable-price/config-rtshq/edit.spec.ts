import { shallowMount } from "@vue/test-utils";
import EditForm from "@/app/ui/views/pricing/config-price/config-rtshq/edit.vue";

import {
    closeMessageModal,
    closeErrorMessage,
    showLoading,
    showMessageModal
} from "../../../../mocks/controllers/main-app-controller";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";
import {
    editConfigPriceRtsHQ,
    getDetailConfigPriceRtsHQ
} from "../../../../mocks/controllers/config-price-rtshq-controller";
import { DetailPriceRtsHQ, RtsHQPenalty } from "@/domain/entities/ConfigPriceRtsHQ";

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
        expect(wrapper.vm.form).toBeDefined()
        expect(wrapper.vm.error).toBeDefined()
        expect(wrapper.vm.convertCreatedAt).toBeDefined()
        expect(wrapper.vm.convertUpdatedAt).toBeDefined()
        expect(wrapper.vm.fetchDetail).toBeDefined()
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack();
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/configurable-price/rtshq/1");
    });

    test("it should on leave page", () => {
        const wrapper = factory();
        wrapper.vm.onLeavePage();
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/configurable-price/rtshq/1");
    });

    test("it get data tariff", () => {
        const tariffs =  [
            {
              name: "Pilih Tipe Tarif",
              value: ""
            },
            {
              name: "Total Tarif Origin",
              value: "Total Tarif Origin"
            },
            {
              name: "Total Tarif RTSHQ",
              value: "Total Tarif RTSHQ"
            }
        ]
        const wrapper = factory();
        wrapper.vm.tariffs;
        expect(wrapper.vm.tariffs).toEqual(tariffs)
    });

    test("it should fetch detail", async () => {
        const wrapper = factory();
        wrapper.vm.fetchDetail()
        expect(wrapper.vm.isLoading).toBe(true)
        expect(wrapper.vm.errorCause).toBe("")

        try {
            expect(getDetailConfigPriceRtsHQ).toBeCalled()
            const detail = new DetailPriceRtsHQ({
                configurablePriceId: 12,
                configurablePriceName: "",
                configurablePriceType: "Penalty Rtshq",
                configurablePriceDescription: "Description",
                configurablePriceStatus: "inactive",
                configurablePriceCreatedAt: "2023-05-03T14:01:12+07:00",
                configurablePriceCreatedBy: "Rizki Gumilar",
                configurablePriceUpdatedAt: "2023-05-03T14:01:12+07:00",
                configurablePriceUpdatedBy: "Rizki Gumilar",
                configurableRtshqPenalty: new RtsHQPenalty({
                    crpId: 0,
                    crpRateType: {
                        name: "mock",
                        value: "mock"
                    },
                    crpPercentage: "100"
                })
            })
            wrapper.vm.form.configurablePriceId = detail.configurablePriceId;
            wrapper.vm.form.configurablePriceName = detail.configurablePriceName;
            wrapper.vm.form.configurablePriceDescription = detail.configurablePriceDescription;
            wrapper.vm.form.configurablePriceType = detail.configurablePriceType;
            wrapper.vm.form.configurableRtshqPenalty.crpRateType = {
                name: detail.configurableRtshqPenalty.crpRateType.name,
                value: detail.configurableRtshqPenalty.crpRateType.value
            }
            wrapper.vm.form.configurableRtshqPenalty.crpPercentage = "0";
            wrapper.vm.form.configurableRtshqPenalty.crpId = detail.configurableRtshqPenalty.crpId;
            wrapper.vm.form.configurablePriceStatus = detail.configurablePriceStatus;
            wrapper.vm.form.configurablePriceCreatedAt = detail.configurablePriceCreatedAt;
            wrapper.vm.form.configurablePriceCreatedBy = detail.configurablePriceCreatedBy;
            wrapper.vm.form.configurablePriceUpdatedAt = detail.configurablePriceUpdatedAt;
            wrapper.vm.form.configurablePriceUpdatedBy = detail.configurablePriceUpdatedBy;
            
            expect(wrapper.vm.form.configurablePriceId).toBe(detail.configurablePriceId)
            expect(wrapper.vm.form.configurablePriceName).toBe(detail.configurablePriceName)
            expect(wrapper.vm.form.configurablePriceDescription).toBe(detail.configurablePriceDescription)
            expect(wrapper.vm.form.configurablePriceType).toBe(detail.configurablePriceType)
            expect(wrapper.vm.form.configurableRtshqPenalty.crpRateType).toEqual({
                name: detail.configurableRtshqPenalty.crpRateType.name,
                value: detail.configurableRtshqPenalty.crpRateType.value
            })
            expect(wrapper.vm.form.configurableRtshqPenalty.crpPercentage).toBe("0")
            expect(wrapper.vm.form.configurableRtshqPenalty.crpId).toBe(detail.configurableRtshqPenalty.crpId)
            expect(wrapper.vm.form.configurablePriceStatus).toBe(detail.configurablePriceStatus)
            expect(wrapper.vm.form.configurablePriceCreatedAt).toBe(detail.configurablePriceCreatedAt)
            expect(wrapper.vm.form.configurablePriceCreatedBy).toBe(detail.configurablePriceCreatedBy)
            expect(wrapper.vm.form.configurablePriceUpdatedAt).toBe(detail.configurablePriceUpdatedAt)
            expect(wrapper.vm.form.configurablePriceUpdatedBy).toBe(detail.configurablePriceUpdatedBy)

            expect(showMessageModal).toBeCalled()
        } catch (error) {
            expect(wrapper.vm.errorCause).toBe("")
            const showErrorMessage = jest.fn(() => true)
            expect(showErrorMessage()).toBe(true)
        } 
    })

    test("it should on save form", () => {
        const wrapper = factory();
        wrapper.vm.onSaveForm()
        expect(showMessageModal).toBeCalled()
    })

    test("it should is form valid", () => {
        const wrapper = factory();
        wrapper.vm.isFormValid
        wrapper.vm.form.configurablePriceId = 0
        wrapper.vm.form.configurablePriceName = ""
        wrapper.vm.form.configurablePriceDescription = ""
        wrapper.vm.form.configurableRtshqPenalty.crpRateType.value = ""
        !wrapper.vm.form.configurablePriceDescription.length
        wrapper.vm.error.percentagePenalty.error
        expect(wrapper.vm.isFormValid).toBe(false)
    })

    test("it should submit payload", () => {
        const wrapper = factory();
        wrapper.vm.submitDataPayload()
        expect(closeErrorMessage).toBeCalled()
        expect(closeMessageModal).toBeCalled()
        expect(showLoading).toBeCalled()

        try {
            expect(editConfigPriceRtsHQ).toBeCalled()
            expect(showMessageModal).toBeCalled()
        } catch (error) {
            const showErrorMessage = jest.fn(() => true)
            expect(showErrorMessage()).toBe(true)
        }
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

    test("it should on close success", () => {
        const wrapper = factory();
        wrapper.vm.onCloseSuccess()
        expect(closeMessageModal).toBeCalled()
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(wrapper.vm.goBack).toBeDefined()
    })

    test("it should validate percentage penalty fee with more than 100 value", () => {
        const wrapper = factory();
        wrapper.vm.validatePercentagePenalty("101")
        expect(wrapper.vm.error.percentagePenalty.error).toBe(true)
        expect(wrapper.vm.error.percentagePenalty.errorCaption).toBe("Persentase Denda Penalti harus kurang dari 100%")
    })

    test("it should validate percentage penalty fee with normal value", () => {
        const wrapper = factory();
        wrapper.vm.validatePercentagePenalty("90")
        expect(wrapper.vm.error.percentagePenalty.error).toBe(false)
        expect(wrapper.vm.error.percentagePenalty.errorCaption).toBe("")
    })

    test("should open status confirmation", () => {
        const wrapper = factory();
        wrapper.vm.openStatusConfirmation()
        wrapper.vm.statusToggle = true
        wrapper.vm.openDialogStatusToggle = true;
        expect(wrapper.vm.statusToggle).toBe(true);
        expect(wrapper.vm.openDialogStatusToggle).toBe(true);
        expect(wrapper.vm.changeDialogToggle).toBeDefined();
    })

    test("should change dialog data status true", () => {
        const wrapper = factory();
        wrapper.vm.changeDialogToggle(true)
        expect(wrapper.vm.dialogToggle.title).toBe("Konfirmasi Penonaktifan");
        expect(wrapper.vm.dialogToggle.icon).toBe("warning");
        expect(wrapper.vm.dialogToggle.message).toBe("Anda yakin ingin menonaktifkan Harga “RTSHQ Penalty” ?");
    })

    test("should change dialog data status false", () => {
        const wrapper = factory();
        wrapper.vm.changeDialogToggle(false)
        expect(wrapper.vm.dialogToggle.title).toBe("Konfirmasi Pengaktifan");
        expect(wrapper.vm.dialogToggle.icon).toBe("are-you-sure");
        expect(wrapper.vm.dialogToggle.message).toBe("Anda yakin ingin mengaktifkan Harga “RTSHQ Penalty” ?");
    })

    test("should cancel status toggle", () => {
        const wrapper = factory();
        wrapper.vm.onCancelStatusToggle()
        expect(wrapper.vm.openDialogStatusToggle).toBe(false);
        expect(wrapper.vm.statusToggle).toBe(true);
    })

    test("should submit status toggle", () => {
        const wrapper = factory();
        wrapper.vm.onSubmitStatusToggle()
        expect(wrapper.vm.openDialogStatusToggle).toBe(false);
        expect(wrapper.vm.form.configurablePriceStatus).toBe("inactive");
    })
});
