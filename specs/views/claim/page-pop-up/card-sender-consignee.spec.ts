import { mount } from "@vue/test-utils"
import ClaimPopUp from "@/app/ui/views/claim/page-popup-detail/card-sender-consignee.vue"
import { detailData } from "../detail/props"

describe("test claim detail card consignee", () => {
    const factory = () => mount(ClaimPopUp, {
        propsData: {
            dataDetailClaim: detailData
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Pengirim")
        expect(wrapper.text()).toContain("Penerima")
    })
})
