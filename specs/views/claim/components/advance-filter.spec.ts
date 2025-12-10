import { mount } from "@vue/test-utils"
import AdvanceFilter from "@/app/ui/views/claim/components/advance-filter.vue"
import {
    onSelectStatus,
    onSelectCategory
} from "../../../mocks/controllers/claim-controller"
import { ClaimController } from "@/app/ui/controllers/ClaimController";
describe("test claim advance filter", () => {
    const factory = () => mount(AdvanceFilter, {
        propsData: {
            isDisabled: false
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Filter")
        expect(wrapper.text()).toContain("Status Klaim")
        expect(wrapper.text()).toContain("Kategori")
        expect(wrapper.vm.sumFilter).toBeDefined()
        expect(wrapper.vm.statusValue).toBeDefined()
        expect(wrapper.vm.statusData).toBeDefined()
    })

    test("it should reset status", () => {
        const wrapper = factory()
        wrapper.vm.resetFilter()
        expect(wrapper.vm.statusValue).toBe("")
        expect(wrapper.vm.categoryValue).toBe("")
        expect(onSelectStatus).toBeCalled()
        expect(onSelectCategory).toBeCalled()
    })

    test("it should open status select", () => {
        const wrapper = factory()
        wrapper.vm.onOpenStatusSelect()
        expect(wrapper.vm.statusSelect).toBe(true)
    })

    test("it should close status select", () => {
        const wrapper = factory()
        wrapper.vm.onCloseStatusSelect()
        expect(wrapper.vm.statusSelect).toBe(false)
    })

    test("it should return status value", () => {
        ClaimController.status = "submitted"
        const wrapper = factory()
        wrapper.vm.statusValue
        expect(wrapper.vm.statusValue).toBe("submitted")
    })

    test("it should select status", () => {
        const wrapper = factory()
        wrapper.vm.onSelectStatus("Diajukan", "submitted")
        expect(wrapper.vm.onCloseStatusSelect).toBeDefined()
        expect(wrapper.vm.statusValue).toBe("submitted")
    })

    test("it should return status claim", () => {
        const statuesClaims = [
            { name: "Pilih status klaim", value: "" },
            { name: "Diajukan", value: "submitted" },
            { name: "Disetujui", value: "approved" },
            { name: "Ditolak", value: "rejected" },
            { name: "Selesai", value: "finished" }
        ];
        const wrapper = factory()
        wrapper.vm.statusData
        expect(wrapper.vm.statusData).toEqual(statuesClaims)
    })

    test("it should open category select", () => {
        const wrapper = factory()
        wrapper.vm.onOpenCategorySelect()
        expect(wrapper.vm.categorySelect).toBe(true)
    })

    test("it should close category select", () => {
        const wrapper = factory()
        wrapper.vm.onCloseCategorySelect()
        expect(wrapper.vm.categorySelect).toBe(false)
    })

    test("it should select category", () => {
        const wrapper = factory()
        wrapper.vm.onSelectCategory("Hilang", "lost")
        expect(wrapper.vm.onCloseCategorySelect).toBeDefined()
        expect(wrapper.vm.categoryValue).toBe("lost")
    })

    test("it should return status claim", () => {
        const categoryClaims = [
            { name: "Pilih kategori", value: "" },
            { name: "Hilang", value: "lost" },
            { name: "Rusak", value: "damaged" },
            { name: "Keterlambatan", value: "mbg" }
        ]
        const wrapper = factory()
        wrapper.vm.categoryData
        expect(wrapper.vm.categoryData).toEqual(categoryClaims)
    })
    

})
