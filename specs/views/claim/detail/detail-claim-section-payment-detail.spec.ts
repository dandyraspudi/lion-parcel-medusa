import { mount } from "@vue/test-utils"
import ClaimDetail from "@/app/ui/views/claim/detail/section-payment-detail.vue"
import { detailData } from "./props"
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";

describe("test claim detail section payment detail", () => {
    const factory = () => mount(ClaimDetail, {
        propsData: {
            detailData: detailData
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Detail Pembayaran")
        expect(wrapper.text()).toContain("Biaya Pengiriman")
        expect(wrapper.text()).toContain("City Rate")
        expect(wrapper.text()).toContain("Forward Rate")
        expect(wrapper.text()).toContain("Tambahan Biaya Komoditas")
        expect(wrapper.text()).toContain("Tambahan Biaya Berat")
        expect(wrapper.text()).toContain("Tambahan Biaya Dokumen")
        expect(wrapper.text()).toContain("Asuransi")
        expect(wrapper.text()).toContain("Estimasi Pajak")
        expect(wrapper.text()).toContain("Total Tarif")
    })

    test("it should format price", () => {
        const value = 2000
        const wrapper = factory()
        wrapper.vm.formatPriceRP(value)
        expect(formatPriceRP(value)).toBe("Rp2.000")
    })

})
