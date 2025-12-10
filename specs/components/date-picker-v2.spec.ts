import { VueWrapper, shallowMount } from "@vue/test-utils";
import DatePickerV2 from "@/app/ui/components/date-picker-v2/index.vue";

describe("Test Date Picker v2 Component", () => {
    let wrapper: VueWrapper<any>;
    const props = {
        dateFormat: "dd MM yy",
        isError: false,
        disabled: false,
        showDatePicker: true,
        showTimePicker: false,
        modelValue: true,
        stepHour: 1,
        stepMinute: 1,
        minDate: null,
        maxDate: null,
        disabledDays: null,
        disabledDates: null,
        yearNavigator: true,
        yearRange: "2010:2040",
        manualInput: false,
        placeholder: "Pilih tanggal",
        showIcon: true,
        height: 2.435,
        customClass: "mb-2",
        customClassTime: "",
        setDefaultDate: true,
        showChevron: true
    }
    const factory = () =>
        shallowMount(DatePickerV2, {
            props: props
        })
    beforeEach(() => {
        wrapper = factory();
    });
    afterEach(() => {
        wrapper.unmount();
    });

    test("should render date picker v2 component successfully", () => {
        expect(wrapper).toBeTruthy();
        expect(wrapper.vm.dateFormat).toStrictEqual("dd MM yy");
        expect(wrapper.vm.yearRange).toStrictEqual("2010:2040");
    });

    test("on date selected", () => {
        wrapper.vm.onDateSelected(new Date());
        const modelValue: any = wrapper.emitted("update:modelValue")
        expect(modelValue[0][0].toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
    });

    test("on time format", () => {
        wrapper.vm.timeFormat("0002");
        expect(wrapper.vm.timeFormat("0002")).toStrictEqual("00:02");
    });

    test("on input if model value any", () => {
        props.modelValue = false;
        wrapper = factory();
        wrapper.vm.onInput({ target: { value: "2200" } });
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getDate().toString());
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getUTCFullYear().toString());
    });
    test("on input if model value empty", () => {
        wrapper.vm.onInput({ target: { value: "" } });
        expect(wrapper.vm.timeValue).toBe(false);
    });
    test("on blur if model value any", () => {
        wrapper.vm.onBlur({ target: { value: "22661" } });
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getDate().toString());
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getUTCFullYear().toString());
    });
    test("on blur if minutes is empty", () => {
        wrapper.vm.onBlur({ target: { value: "00" } });
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getDate().toString());
        expect(wrapper.vm.timeValue.toString()).toContain(new Date().getUTCFullYear().toString());
    });
    test("on input if model value true", () => {
        props.modelValue = true;
        wrapper = factory();
        wrapper.vm.onInput({ target: { value: "1100" } });
        expect(wrapper.vm.timeValue.toString()).toContain("11:00");
    });

});