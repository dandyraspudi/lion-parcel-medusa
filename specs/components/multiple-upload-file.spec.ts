import { shallowMount } from "@vue/test-utils";
import MultipleUploadFile from "@/app/ui/components/multiple-upload-file/index.vue";

describe("Multiple Upload File Test", () => {
  const isDataValidate = false;
  const maxSize = 2;
  const maxFile = 2;
  const modelValue: any[] = [];

  const wrapper = shallowMount(MultipleUploadFile, {
    props: {
      isDataValidate: isDataValidate,
      maxSize: maxSize,
      maxFile: maxFile,
      modelValue: modelValue
    }
  });

  test("should mounted when running", () => {
    expect(wrapper.vm.isDataValidate).toBe(isDataValidate);
    expect(wrapper.vm.maxSize).toBe(maxSize);
    expect(wrapper.vm.maxFile).toBe(maxFile);
    expect(wrapper.vm.modelValue).toBeDefined();
  });
});
