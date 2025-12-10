import { shallowMount } from "@vue/test-utils";
import AdvancedFilter from "./index.vue";

// Add TimeRangePicker mock
const mockTimeRangePicker = {
  name: 'TimeRangePicker',
  template: '<div class="time-range-picker"></div>',
  methods: {
    onDateSelected: jest.fn()
  }
};

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component AdvancedFilter/index.vue", () => {
  const defaultProps = {
    title: "Test Filter",
    showIconFilter: true,
    isSeparateContent: false,
    showCountFilter: true,
    showChevron: true,
    customTitleFilter: "custom-title-class",
    isCustomCheckbox: true,
    titleCustomCheckbox: "Custom Checkbox",
    customCheckboxList: [
      { name: "Option 1", value: "opt1" },
      { name: "Option 2", value: "opt2" }
    ],
    isCustomDropdown: true,
    titleCustomDropdown: "Custom Dropdown",
    customDropdownPlaceholder: "Select option",
    customDropdownList: [
      { name: "Item 1", value: "item1" },
      { name: "Item 2", value: "item2" }
    ],
    isPeriode: true,
    periodeTitle: "Custom Period",
    isOriginDestination: true,
    isOrigin: true,
    isDestination: true,
    placeholderOriginCustom: "Enter origin city",
    isClientPartner: true,
    isProduct: true,
    isStatus: true,
    isCOD: true,
    isPAD: true,
    isDFOD: true,
    isAsuransi: true,
    titleTypeCustom: "Custom Type",
    isType: true,
    isActivityCod: true,
    isDisabled: false,
    modelValue: {},
    addSumFilter: 2,
    isCityOrigin: true,
    isCityDestination: true,
    isScroll: true,
    isAirport: true,
    customTypeList: [
      { name: "Type 1", value: "type1" },
      { name: "Type 2", value: "type2" }
    ],
    bookingSourceList: [
      { name: "Source 1", value: "src1" },
      { name: "Source 2", value: "src2" }
    ],
    bookingSource: true,
    appliedToList: [
      { name: "Apply 1", value: "apply1" },
      { name: "Apply 2", value: "apply2" }
    ],
    appliedTo: true,
    shipmentPrefixList: [
      { name: "Prefix 1", value: "pre1" },
      { name: "Prefix 2", value: "pre2" }
    ],
    shipmentPrefix: true,
    titleProductCustom: "Custom Product",
    customPlaceholder: "Select item",
    commodityList: [
      { name: "Commodity 1", value: "com1" },
      { name: "Commodity 2", value: "com2" }
    ],
    commodity: true,
    productBookingShipment: true,
    clientPartnerTitle: "Partner Title",
    clientPartnerPlaceholder: "Select partner",
    clientPartnerType: "type1",
    isCreatedBy: true,
    isTopupVerification: true,
    isTopupApproval: true,
    customMaxHeight: "70vh",
    ableProductAll: true,
    ableOriginAll: true,
    ableDestinationAll: true,
    ableCommodityAll: true,
    isMessagingEventStatus: true,
    isMessagingMessageStatus: true,
    isManualDeductSaldo: true,
    isChooseTypeAccount: true,
    isStatusGoodTax: true,
    isLastStatus: true,
    isStatusPayment: true,
    isDateRange: true,
    titleDateRange: "Date Range",
    defaultDateRange: "week",
    isFetchConsolidator: true,
    customTitlePlaceholderCity: "City Title",
    customTitlePlaceholderAirportCode: "Airport Code",
    customTitlePlaceholderCityDestination: "Destination City",
    isAddedStatus: true,
    isPhoneNumber: true,
    isPeriodeStartOnly: true,
    isNewPeriodTitle: true,
    withMaxMinDate: true,
    isNestedStatus: true,
    customSenderPhone: "+62123456789",
    customSelectCityTitle: "Select City",
    customSelectCityPlaceHolder: "Choose city",
    isButtonApply: true,
    customWidth: "w-96",
    disabledBackground: false,
    showResetText: true,
    customDropdownWidth: "w-64",
    customPaddingVerticalHeader: "py-3",
    isStatusReturn: true,
    isCargoType: true
  }

  it("renders filter icon when showIconFilter is true", async () => {
    const wrapper = shallowMount(AdvancedFilter, {
      props: defaultProps,
      global: { stubs: { SelectSearchV2: true, Checkbox: true, CustomDropdown: true, RadioButton: true, SelectPhoneCountry: true }, 
      mocks: { $t: (msg: string) => msg } }
    });
    expect(wrapper.find("svg").exists()).toBe(true)
  });

  it("renders custom title and count", async () => {
    const wrapper = shallowMount(AdvancedFilter, {
      props: {
        ...defaultProps,
        addSumFilter: 2,
        sumFilter: 2,
        showCountFilter: true,
        modelValue: {
          status: ['active'],
          type: 'standard'
        },
        openFilter: true
      },
      global: { 
        stubs: { 
          SelectSearchV2: true, 
          Checkbox: true, 
          CustomDropdown: true, 
          RadioButton: true, 
          SelectPhoneCountry: true,
          Pickers: true,
          LpButton: true
        },
        mocks: { 
          $t: (msg: string) => msg 
        } 
      }
    });
    await wrapper.vm.$nextTick()
    expect(wrapper.find(".text-red-lp-100").text()).toBe("(4)")
    expect(wrapper.find("."+defaultProps.customTitleFilter).exists()).toBe(true)
  });

  // Keep this more complete test case that properly mocks TimeRangePicker
  it("handles reset filter", async () => {
    const wrapper = shallowMount(AdvancedFilter, {
      props: defaultProps,
      global: { 
        stubs: { 
          SelectSearchV2: true, 
          Checkbox: true, 
          CustomDropdown: true, 
          RadioButton: true, 
          SelectPhoneCountry: true,
          Pickers: true,
          TimeRangePicker: mockTimeRangePicker
        },
        mocks: { 
          $t: (msg: string) => msg 
        }
      }
    });

    await wrapper.vm.$nextTick();
    await wrapper.vm.resetfilter();
    
    expect(wrapper.emitted("reset")).toBeTruthy();
    expect(mockTimeRangePicker.methods.onDateSelected).toHaveBeenCalled();
  });
  it("handles custom dropdown functionality", async () => {
      const wrapper = shallowMount(AdvancedFilter, {
        props: {
          ...defaultProps,
          isCustomDropdown: true,
          customDropdownList: [
            { name: "Test 1", value: "test1" },
            { name: "Test 2", value: "test2" }
          ]
        },
        global: { 
          stubs: { 
            SelectSearchV2: true, 
            Checkbox: true, 
            CustomDropdown: true, 
            RadioButton: true, 
            SelectPhoneCountry: true
          },
          mocks: { $t: (msg: string) => msg }
        }
      });
      expect(wrapper.text()).toContain(defaultProps.titleCustomDropdown);
    });
  
    it("handles period selection", async () => {
      const wrapper = shallowMount(AdvancedFilter, {
        props: {
          ...defaultProps,
          isPeriode: true,
          isPeriodeStartOnly: true
        },
        global: { 
          stubs: { 
            SelectSearchV2: true, 
            Checkbox: true, 
            CustomDropdown: true, 
            RadioButton: true, 
            SelectPhoneCountry: true,
            TimeRangePicker: {
              template: '<div class="time-range-picker"></div>',
              methods: {
                onDateSelected: jest.fn()
              }
            }
          },
          mocks: { $t: (msg: string) => msg }
        }
      });
      expect(wrapper.text()).toContain(defaultProps.periodeTitle);
    });

    it("handles nested status selection", async () => {
      const wrapper = shallowMount(AdvancedFilter, {
        props: {
          ...defaultProps,
          isNestedStatus: true
        },
        global: { 
          stubs: { 
            SelectSearchV2: true, 
            Checkbox: true, 
            CustomDropdown: true, 
            RadioButton: true, 
            SelectPhoneCountry: true
          },
          mocks: { $t: (msg: string) => msg }
        }
      });
      expect(wrapper.text()).toContain('Status');
    });
  
    it("handles commodity selection", async () => {
      const wrapper = shallowMount(AdvancedFilter, {
        props: {
          ...defaultProps,
          commodity: true,
          commodityList: [
            { name: "Commodity 1", value: "com1" },
            { name: "Commodity 2", value: "com2" }
          ]
        },
        global: { 
          stubs: { 
            SelectSearchV2: true, 
            Checkbox: true, 
            CustomDropdown: true, 
            RadioButton: true, 
            SelectPhoneCountry: true
          },
          mocks: { $t: (msg: string) => msg }
        }
      });
      expect(wrapper.text()).toContain('Komoditas');
    });
});

afterAll(() => {
  warnMock?.mockRestore();
});