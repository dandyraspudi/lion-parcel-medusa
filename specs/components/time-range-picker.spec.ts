import TimeRangePicker from "@/app/ui/components/time-range-picker/index.vue";
import { VueWrapper, shallowMount } from "@vue/test-utils";
import moment from "moment";
describe("Test Time Range Picker Component", () => {
    let wrapper: VueWrapper<any>;
    const props = {
        disabled: false,
        startDate: null as any,
        endDate: null as any,
        placeholder: "Pilih Range Tanggal",
        minDate: null as any,
        maxDate: null as any,
        customTotalMaxDate: 0,
        overlayStyle: null,
        hideOptions: false,
        showOptions: "custom, hari ini, 7 hari terakhir, 30 hari terakhir",
        isOptionDisabled: false,
        isRange: true,
        isResetOutside: false,
        customClass: "mb-2",
        customDefaultValue: false,
        advanceStyle: {
            width: "550px",
            fontSize: "text-lg"
        },
        isCloseDateAfterSelect: false,
        isConvertName: false
    }
    const factory = () =>
        shallowMount(TimeRangePicker, {
            props: props,
            global: {
                mocks: {
                    move: jest.fn()
                }
            }
        })
    beforeEach(() => {
        wrapper = factory();
    });
    afterEach(() => {
        wrapper.unmount();
    });

    test("on mounted minDate or maxDate is true should be set limit date range", () => {
        props.minDate = new Date();
        props.maxDate = new Date();
        wrapper = factory();
        expect(wrapper.vm.rangeDate.min.toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
        expect(wrapper.vm.rangeDate.max.toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
    })
    test("on mounted startDate or endDate is true should be any", () => {
        props.startDate = new Date();
        props.endDate = new Date();
        wrapper = factory();
        expect(wrapper.vm.dates.start.toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
        expect(wrapper.vm.dates.end.toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
        props.startDate = null;
        props.endDate = null;
    });
    test("on setDateFormat", () => {
        wrapper.vm.setDateFormat(new Date());
        expect(wrapper.vm.setDateFormat(new Date()).toString().split(":")[0]).toBe(new Date(new Date().setUTCHours(0)).toString().split(":")[0]);
    });
    test("on click calendar", () => {
        wrapper.vm.onClick();
        expect(wrapper.vm.showCalendar).toBeTruthy();
    });
    test("on click calendar if enabled", () => {
        props.disabled = true;
        wrapper = factory();
        wrapper.vm.onClick();
        expect(wrapper.vm.showCalendar).toBeFalsy();
    });
    test("on convertOption", () => {
        props.isConvertName = true;
        wrapper = factory();
        expect(wrapper.vm.convertOption("custom")).toStrictEqual("Tentukan Tanggal");
        expect(wrapper.vm.convertOption("7 hari terakhir")).toStrictEqual("Minggu Kemarin");
        expect(wrapper.vm.convertOption("")).toStrictEqual("");
    });
    test("on formatDateWithoutTime will be return empty string if param null", () => {
        expect(wrapper.vm.formatDateWithoutTime(null)).toStrictEqual("");
    });
    test("on EnterCalendar", () => {
        wrapper.vm.onEnterCalendar(true);
        expect(wrapper.vm.isCursorInsideCalendar).toBeTruthy();
    });
    test("on setLimitDateRange", () => {
        wrapper.vm.setLimitDateRange({ min: null, max: null });
        expect(wrapper.vm.rangeDate.min).toBe(null);
        expect(wrapper.vm.rangeDate.max).toBe(null);
    });
    it("should handle format date & formated date without time", () => {
        const date = "2023-07-15T12:02:10+07:00";
        wrapper.vm.dateToDateString(date);
        wrapper.vm.formatDateWithoutTime(date);
        expect(wrapper.vm.dateToDateString(date)).toContain("15 Juli 2023");
    });
    test("on dayClick if custom range", () => {
        props.customTotalMaxDate = 1;
        wrapper.vm.isDragRange = true;
        wrapper.vm.rangeDate.max = new Date();
        wrapper.vm.rangeDate.min = new Date();
        wrapper.vm.isOnlySetMax = true;
        wrapper = factory();
        wrapper.vm.dayClick({ date: new Date() });
        expect(wrapper.vm.selected).toStrictEqual("custom");
    });
    test("on onOnlySetMaxdayClick if not custom range", () => {
        wrapper.vm.isOnlySetMax = true;
        wrapper.vm.onCustomDayClick({ date: new Date() });
        expect(wrapper.vm.selected).toStrictEqual("custom");
    });
    test("on onlySetMax", () => {
        wrapper.vm.onOnlySetMax({ date: new Date() });
        expect(wrapper.vm.picker.dragValue).toBe(null);
    });
    test("on dayFocusOut", () => {
        wrapper.vm.$emit('cancelRangePick', "");
        wrapper.vm.dayFocusOut();
        expect(wrapper.vm.isCursorInsideCalendar).toBeFalsy();
        expect(wrapper.emitted().cancelRangePick[0]).toStrictEqual([""]);
    });
    test("on dayFocusOut if isCursorInsideCalendar true", () => {
        wrapper.vm.isCursorInsideCalendar = true;
        wrapper.vm.$emit('cancelRangePick', "sas");
        wrapper.vm.dayFocusOut();
        expect(wrapper.vm.isCursorInsideCalendar).toBeTruthy();
        expect(wrapper.emitted().cancelRangePick[0]).toStrictEqual(["sas"]);
    });
    test("on ClickOutside if preventClose true", () => {
        wrapper.vm.preventClose = true;
        wrapper.vm.onClickOutside();
        expect(wrapper.vm.preventClose).toBeFalsy();
    });
    test("on ClickOutside if preventClose false", () => {
        wrapper.vm.preventClose = false;
        wrapper.vm.onClickOutside();
        expect(wrapper.vm.preventClose).toBeFalsy();
        expect(wrapper.vm.showCalendar).toBeFalsy();
    });
    test("on ClickOutside if preventClose false and isResetOutside", () => {
        wrapper.vm.preventClose = false;
        props.isResetOutside = true;
        wrapper = factory();
        wrapper.vm.onClickOutside();
        expect(wrapper.vm.isDragRange).toBeFalsy();
        expect(wrapper.vm.picker.dragValue).toBe(null);
    });
    test("on OnlyCustomRange if isDragRange true", () => {
        wrapper.vm.isDragRange = true;
        wrapper.vm.onOnlyCustomRange({ date: new Date() });
        expect(wrapper.vm.rangeDate.min.toString().split(":")[0]).toBe(new Date().toString().split(":")[0]);
        expect(wrapper.vm.rangeDate.max).toBe(null);
    });
    test("on DateSelected", () => {
        wrapper.vm.dates.start = new Date();
        wrapper.vm.dates.end = new Date();
        props.isCloseDateAfterSelect = true;
        wrapper = factory();
        wrapper.vm.onDateSelected()
        wrapper.vm.$emit('update:startDate', new Date());
        wrapper.vm.$emit('update:endDate', new Date());
        expect(wrapper.emitted("update:startDate")).toHaveLength(2);
        expect(wrapper.emitted("update:endDate")).toHaveLength(2);
        expect(wrapper.vm.preventClose).toBeFalsy();
    });
    test("on DateSelected if start and end date null", () => {
        wrapper.vm.dates.start = null;
        wrapper.vm.dates.end = null;
        props.isCloseDateAfterSelect = false;
        wrapper = factory();
        wrapper.vm.onDateSelected()
        wrapper.vm.$emit('update:startDate', null);
        wrapper.vm.$emit('update:endDate', null);
        expect(wrapper.emitted("update:startDate")).toStrictEqual([[null], [null]]);
        expect(wrapper.emitted("update:endDate")).toStrictEqual([[null], [null]]);
    });
    test("on SelectOption hari ini", () => {
        props.startDate = new Date();
        props.endDate = new Date();
        props.customDefaultValue = true
        wrapper = factory();
        wrapper.vm.onSelectOption("hari ini");
        expect(wrapper.vm.selected).toBe("hari ini");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(
                new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() + 1
                ).setUTCHours(0)
            ), end: new Date(
                new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() + 1
                ).setUTCHours(0)
            )
        });
    });
    test('on SelectOption kemarin', () => {
        wrapper.vm.onSelectOption("kemarin");
        expect(wrapper.vm.selected).toBe("kemarin");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(
                new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate()
                ).setUTCHours(0)
            ), end: new Date(
                new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate()
                ).setUTCHours(0)
            )
        });
    });
    test("on SelectOption 3 hari terakhir", () => {
        wrapper.vm.onSelectOption("3 hari terakhir");
        expect(wrapper.vm.selected).toBe("3 hari terakhir");
        wrapper.vm.dates = { start: wrapper.vm.dates.start.toISOString().split("T")[0], end: wrapper.vm.dates.end.toISOString().split("T")[0] }
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(new Date(new Date().setDate(new Date().getDate() - 2))).toISOString().split("T")[0],
            end: new Date(
                new Date(new Date())
            ).toISOString().split("T")[0]
        });
    });
    test("on SelectOption 7 hari terakhir", () => {
        wrapper.vm.onSelectOption("7 hari terakhir");
        wrapper.vm.dates = { start: wrapper.vm.dates.start.toISOString().split("T")[0], end: wrapper.vm.dates.end.toISOString().split("T")[0] }
        expect(wrapper.vm.selected).toBe("7 hari terakhir");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(new Date(new Date().setDate(new Date().getDate() - 6))).toISOString().split("T")[0],
            end: new Date(new Date(new Date().setDate(new Date().getDate()))).toISOString().split("T")[0]
        });
    });
    test("on SelectOption 14 hari terakhir", () => {
        wrapper.vm.onSelectOption("14 hari terakhir");
        wrapper.vm.dates = { start: wrapper.vm.dates.start.toISOString().split("T")[0], end: wrapper.vm.dates.end.toISOString().split("T")[0] }
        expect(wrapper.vm.selected).toBe("14 hari terakhir");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(new Date(new Date().setDate(new Date().getDate() - 13))).toISOString().split("T")[0],
            end: new Date(new Date()).toISOString().split("T")[0]
        });
    });
    test("on SelectOption 30 hari terakhir", () => {
        wrapper.vm.onSelectOption("30 hari terakhir");
        wrapper.vm.dates = { start: wrapper.vm.dates.start.toISOString().split("T")[0], end: wrapper.vm.dates.end.toISOString().split("T")[0] }
        expect(wrapper.vm.selected).toBe("30 hari terakhir");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(new Date(new Date().setDate(new Date().getDate() - 29))).toISOString().split("T")[0],
            end: new Date(new Date(new Date().setDate(new Date().getDate()))).toISOString().split("T")[0]
        });
    });
    test("on SelectOption 31 hari terakhir", () => {
        wrapper.vm.onSelectOption("31 hari terakhir");
        wrapper.vm.dates = { start: wrapper.vm.dates.start.toISOString().split("T")[0], end: wrapper.vm.dates.end.toISOString().split("T")[0] }
        expect(wrapper.vm.selected).toBe("31 hari terakhir");
        expect(wrapper.vm.dates).toStrictEqual({
            start: new Date(new Date(new Date().setDate(new Date().getDate() - 30))).toISOString().split("T")[0],
            end: new Date(new Date(new Date().setDate(new Date().getDate()))).toISOString().split("T")[0]
        });
    });
    test("on SelectOption satu bulan", () => {
        wrapper.vm.onSelectOption("satu bulan");
        expect(wrapper.vm.selected).toBe("satu bulan");
        expect(wrapper.vm.dates).toStrictEqual({
            start: moment()
                .startOf("month")
                .format("YYYY-MM-DD"),
            end: moment()
                .endOf("month")
                .format("YYYY-MM-DD")
        });
    });
    test("on SelectOption bulan ini", () => {
        wrapper.vm.onSelectOption("bulan ini");
        expect(wrapper.vm.selected).toBe("bulan ini");
        expect(wrapper.vm.dates).toStrictEqual({
            start: moment()
                .startOf("month")
                .format("YYYY-MM-DD"),
            end: moment().format("YYYY-MM-DD")
        });
    });
    test("on SelectOption tahun ini", () => {
        wrapper.vm.onSelectOption("tahun ini");
        expect(wrapper.vm.selected).toBe("tahun ini");
        expect(wrapper.vm.dates).toStrictEqual({
            start: moment()
                .startOf("year")
                .format("YYYY-MM-DD"),
            end: moment().format("YYYY-MM-DD")
        });
    });
    test("on SelectOption default option", () => {
        wrapper.vm.onSelectOption("");
        expect(wrapper.vm.selected).toBe("");
        expect(wrapper.vm.dates).toStrictEqual({
            start: null,
            end: null
        });
    });
});