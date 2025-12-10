/* eslint-disable @typescript-eslint/camelcase */
import { shallowMount } from "@vue/test-utils";
import AdditionalInformationSection from "@/app/ui/views/shipment/booking/detail-booking/additional-information-section.vue";


describe("Test additional information section", () => {
    const factory = () => shallowMount(AdditionalInformationSection, {
        props: {
            commodity: "",
            photos: ["mock-1", "mock-2"]
        }
    });

    test("it mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.photoPreview).toBe(false);
        expect(wrapper.vm.photo).toBe("");
        expect(wrapper).toBeTruthy();
    });

    test("it should on preview", () => {
        const wrapper = factory()
        wrapper.vm.onPreview("mock")
        expect(wrapper.vm.photo).toBe("mock")
        expect(wrapper.vm.photoPreview).toBe(true)
    })

    test("it should get photo previews", () => {
        const wrapper = factory();
        wrapper.vm.photoPreviews
        expect(wrapper.vm.photoPreviews).toEqual([{
            image: "mock-1",
            url: "mock-1"
        }, {
            image: "mock-2",
            url: "mock-2"
        }])
    })
});
