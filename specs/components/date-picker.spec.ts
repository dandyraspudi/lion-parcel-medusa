import DatePicker from "@/app/ui/components/date-picker/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Test Date Picker V1 Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(DatePicker, {
      props: {
        format: "DD MMM YYYY",
        formatTime: "HH:mm",
        disabledDate: false,
        disabledTime: false,
        value: "",
        valueTime: "",
        type: "date",
        showDatePicker: true,
        showTimePicker: false,
        selectDate: () => ({}),
        selectTime: () => ({}),
        placeholder: "",
        placeholderTime: "",
        minuteStep: 30,
        hours: []
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render", () => {
    expect(wrapper).toBeTruthy();
  });
});
