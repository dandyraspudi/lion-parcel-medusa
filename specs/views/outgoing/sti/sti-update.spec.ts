/* eslint-disable @typescript-eslint/camelcase */
import { shallowMount } from "@vue/test-utils";
import StiUpdate from "@/app/ui/views/out-going-shipment/sti/component/update/index.vue";

describe("Update STI", () => {
    const wrapper = shallowMount(StiUpdate);

    test("should disable several properties click tambah", async () => {
        await wrapper.vm.addSttNumber()
        expect(wrapper.vm.isScan).toBeFalsy()
        expect(wrapper.vm.isStiDest).toBeFalsy()
        expect(wrapper.vm.isSti).toBeFalsy()
    });

    test("should filled form stt number when click tambah", async () => {
        await wrapper.vm.onAddSttNumber()
        wrapper.vm.form.sttNumber
        
        expect(wrapper.vm.errorSttNumber).toBe("")
    });

});
