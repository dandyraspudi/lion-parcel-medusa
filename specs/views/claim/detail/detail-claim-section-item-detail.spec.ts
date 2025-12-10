import { mount } from "@vue/test-utils"
import ClaimDetail from "@/app/ui/views/claim/detail/section-item-detail.vue"
import { detailData } from "./props"

describe("test claim detail section item detail", () => {
    const factory = () => mount(ClaimDetail, {
        propsData: {
            detailData: detailData
        }
    });

    test("it should mounted", () => {
        const wrapper = factory()
        expect(wrapper.text()).toContain("Komoditas")
        expect(wrapper.text()).toContain("Produk")
        expect(wrapper.text()).toContain("Total Barang (Pieces/Koli)")
        expect(wrapper.text()).toContain("Total Berat Dikenakan Biaya")
        expect(wrapper.text()).toContain("Estimasi Harga Barang")
        expect(wrapper.text()).toContain("No. Registrasi Pajak (NPWP)")
        expect(wrapper.text()).toContain("Asuransi")
        expect(wrapper.text()).toContain("Resi Dibuat Oleh")
        expect(wrapper.text()).toContain("Billed To")
        expect(wrapper.text()).toContain("Source")
        expect(wrapper.text()).toContain("COD")
        expect(wrapper.text()).toContain("DO Balikan")
        expect(wrapper.vm.createdAt).toBeDefined()
        expect(wrapper.vm.updatedAt).toBeDefined()
        expect(wrapper.vm.getDimension).toBeDefined()
    })

})
