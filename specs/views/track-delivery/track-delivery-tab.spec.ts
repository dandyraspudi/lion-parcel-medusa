import { mount } from "@vue/test-utils"
import TrackDelivery from "@/app/ui/views/track-delivery/index.vue"
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

import {
    setIsFromMe,
    setPath,
    setDefaultFilter,
    setStatusCategory
} from "../../mocks/controllers/track-delivery-controller"


describe("test tab track delivery", () => {
    const factory = () => mount(TrackDelivery)
    test("it should change tab", () => {
        const wrapper = factory()
        wrapper.vm.changeTabs("pengiriman-aktif")
        expect(setIsFromMe).toBeCalled()
        expect(setPath).toBeCalled()
        expect(setDefaultFilter).toBeCalled()
        expect(setStatusCategory).toBeCalled()
        expect(GTMCommonEvent('sender_pengiriman_aktif')).toBe(true)
    })

    test("it should show tab active", () => {
        const wrapper = factory()
        wrapper.vm.isTabActive("pengiriman-aktif")
        expect(wrapper.vm.isTabActive).toBeTruthy()
    })
})
