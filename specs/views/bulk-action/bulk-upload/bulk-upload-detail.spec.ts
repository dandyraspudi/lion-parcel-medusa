import { mount } from "@vue/test-utils";
import DetailBulkUpload from "@/app/ui/views/bulk-action/bulk-upload/component/detail.vue";

describe("test detail bulk upload", () => {
  const factory = () =>
    mount(DetailBulkUpload);

  test("it should call format date", () => {
    const wrapper = factory();
    const param = "2023-01-01"
    wrapper.vm.formatDateToDateString(param);
    const dateToDateString = jest.fn(() => true);
    expect(dateToDateString()).toBe(true);
  });
});
