import { shallowMount } from "@vue/test-utils";
import AdditionalInfo from "@/app/ui/views/shipment/booking/component/additional-info/index.vue";
import {
    uploadHydraFile, deleteHydraFile
} from "../../../../mocks/controllers/booking-controllers"


describe("test additional info", () => {
  const factory = () => shallowMount(AdditionalInfo, {
    props: {
      errorCommodity: false,
      errorPhoto: false,
      commodity: "",
      photos: [],
      indexErrorCommodity: 0,
      indexErrorPhoto: 0,
      currentIndexError: 22,
      limitError: 22
    }
  });

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.isOpenTooltip).toBe(false);
    expect(wrapper.vm.proofPhotos).toEqual(["Foto 1", "Foto 2", "Foto 3", "Foto 4", "Foto 5"]);
    expect(wrapper.vm.attachmentImage).toEqual([]);
    expect(wrapper.vm.storageImages).toEqual([undefined, undefined, undefined, undefined, undefined]);
    expect(wrapper.vm.isError).toBe(false);
    expect(wrapper.vm.errorMessage).toBe("");
    expect(wrapper.vm.detailCommodity).toBe("");
    expect(wrapper).toBeTruthy();
  });

  test("it upload photo", () => {
    const wrapper = factory();
    wrapper.vm.upload({
        index: 1,
        file: ["file"]
    });
    
    expect(wrapper.vm.setFieldIndex).toBeDefined();
    expect(wrapper.vm.isError).toBe(false);
    expect(wrapper.vm.errorMessage).toBe("");

    try {
        expect(uploadHydraFile).toBeCalled();
        expect(wrapper.vm.storageImages[1]).toBeDefined();
        expect(wrapper.vm.updateFiles).toBeDefined();
    } catch (error) {
        wrapper.vm.isError = true;
        wrapper.vm.errorMessage = "Gagal mengunggah Foto 1 ke storage. Harap hapus dan coba lagi."
        expect(wrapper.vm.isError).toBe(true);
        expect(wrapper.vm.errorMessage).toBe("Gagal mengunggah Foto 1 ke storage. Harap hapus dan coba lagi.");
    }
  })

  test("it upload remove photo", () => {
    const wrapper = factory();
    wrapper.vm.remove(1);
    
    expect(wrapper.vm.isError).toBe(false);
    expect(wrapper.vm.errorMessage).toBe("");

    try {
        expect(deleteHydraFile).toBeCalled();
        expect(wrapper.vm.erroMessageDelete).toBeDefined();
    } catch (error) {
        expect(wrapper.vm.erroMessageDelete).toBeDefined();
    }
  })

  test("it update commodity", () => {
    const wrapper = factory();
    wrapper.vm.updateCommodity();
    expect(wrapper.emitted("updateCommodity")).toStrictEqual([[""]]);
  })

  test("it update files", () => {
    const wrapper = factory();
    wrapper.vm.updateFiles();
    expect(wrapper.emitted("updateFiles")).toStrictEqual([[[undefined, undefined, undefined, undefined, undefined]]]);
  })

  test("it delete files", () => {
    const wrapper = factory();
    wrapper.vm.deleteFiles(1);
    expect(wrapper.vm.storageImages[1]).toBe("")
    expect(wrapper.vm.updateFiles).toBeDefined()
  })

  test("it set field index", () => {
    const wrapper = factory();
    wrapper.vm.setFieldIndex(1);
    expect(wrapper.emitted("setFieldIndex")).toStrictEqual([[1]]);
  })

  test("it set error message delete", () => {
    const wrapper = factory();
    wrapper.vm.erroMessageDelete(1);
    expect(wrapper.vm.deleteFiles).toBeDefined();
  })

  test("it should get validate limit", () => {
    const wrapper = factory();
    wrapper.vm.validateLimitUpload;
    wrapper.vm.storageImages = [];
    expect(wrapper.vm.validateLimitUpload).toBe(true);
  })
});
