import { mount } from "@vue/test-utils"
import ClaimPopUp from "@/app/ui/views/claim/page-popup-detail/index.vue"
import { detailData } from "../detail/props"

describe("test claim detail pop up index", () => {
    const factory = () => mount(ClaimPopUp, {
        propsData: {
            dataDetailClaim: detailData
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Nomor STT")
    })

   
})
