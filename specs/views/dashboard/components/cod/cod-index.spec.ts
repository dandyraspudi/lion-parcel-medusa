import { shallowMount } from "@vue/test-utils"
import CodDashboard from "@/app/ui/views/dashboard/cod-dashboard/index.vue"

import { 
    setFilterDateCodDashboard
} from "../../../../mocks/controllers/dashboard-controller"

describe("test cod dashboard index", () => {
    const factory = () => shallowMount(CodDashboard)

    test("it should mounted", () => {
        const wrapper = factory()
        expect(setFilterDateCodDashboard).toBeCalled()
        expect(wrapper.vm.dataProfile).toBeDefined()
        expect(wrapper.vm.accountType).toBeDefined()
        expect(wrapper.vm.cityCodes).toBeDefined()
    })

    test("it select date picker", () => {
        const wrapper = factory()
        wrapper.vm.onSelectDatePicker()
        expect(wrapper.vm.reRenderComponent).toBe(false)
    })

    test("it toggle snackbar", () => {
        const wrapper = factory()
        wrapper.vm.toggleSnackbar(true)
        expect(wrapper.vm.snackbar).toBe(true)
    })

})
