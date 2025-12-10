import { mount } from "@vue/test-utils"
import ClaimDetail from "@/app/ui/views/claim/detail/section-delivery-detail.vue"
import { detailData } from "./props"

describe("test claim detail section delivery", () => {
    const factory = () => mount(ClaimDetail, {
        propsData: {
            detailData: detailData
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Detail Pengiriman")
        expect(wrapper.text()).toContain("No. STT Genesis")
        expect(wrapper.text()).toContain("Kecamatan, Kota Asal")
        expect(wrapper.text()).toContain("Kecamatan, Kota Tujuan")
        expect(wrapper.text()).toContain("No. Referensi Eksternal")
        expect(wrapper.text()).toContain("Nama Pengirim")
        expect(wrapper.text()).toContain("Alamat Pengirim")
        expect(wrapper.text()).toContain("Nama Penerima")
        expect(wrapper.text()).toContain("No. Telepon Penerima")
        expect(wrapper.text()).toContain("Alamat Penerima")
        expect(wrapper.text()).toContain("Tipe Alamat")
        expect(wrapper.vm.createdAt).toBeDefined()
        expect(wrapper.vm.updatedAt).toBeDefined()
    })

})
