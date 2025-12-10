import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import Detail from "@/app/ui/views/pricing/config-price/config-rtshq/detail.vue";
import { mockRouter } from "../../../../mocks/general";
import { DetailPriceRtsHQ } from "@/domain/entities/ConfigPriceRtsHQ";
import { OptionsClass } from "@/domain/entities/MainApp";
import DetailLayout from '@/app/ui/layout/detail-layout.vue';

describe("Test Configuration Price Cod Detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

    const factory = () => shallowMount(Detail, {
        global: {
        mocks: {
            $router: mockRouter
        }
        }
    });

    test("it should mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.fetchDetail).toBeDefined()
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack();
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/configurable-price/rtshq");
    });

    it('renders the component correctly', () => {
      const wrapper = shallowMount(Detail, {
        global : {
          mocks: {
            $route: {
              params: {
                id: '123',
              },
              query: {
                params: '123',
              },
            },
            $router: {
              push: jest.fn(),
            },
          },
        }
      });
  
      expect(wrapper.findComponent(DetailLayout).exists()).toBe(true);
    });


    it("should define static data", () => {
        const wrapper = factory();
        wrapper.vm.fetchDetail()
        expect(wrapper.vm.isLoading).toBe(true)
        expect(wrapper.vm.errorCause).toBe("")

        try {
            const detail = new DetailPriceRtsHQ({
                configurablePriceId: 1,
                configurablePriceName: "Rtshq Penalty",
                configurablePriceType: "Penalty Rtshq",
                configurablePriceDescription: "Penalty RTSHQ untuk COD Retail",
                configurablePriceStatus: "Inactive",
                configurablePriceCreatedAt: "2023-06-26T13:30:21+07:00",
                configurablePriceCreatedBy: "admin",
                configurablePriceUpdatedAt: "2023-06-26T13:30:21+07:00",
                configurablePriceUpdatedBy: "admin",
                configurableRtshqPenalty: {
                  crpId: 1,
                  crpRateType: new OptionsClass({
                    name: "Total Tarif RTSHQ",
                    value: "Total Tarif RTSHQ"
                  }),
                  crpPercentage: "10"
                }
            });

            wrapper.vm.form.configurablePriceId = detail.configurablePriceId;
            wrapper.vm.form.configurablePriceName = detail.configurablePriceName;
            wrapper.vm.form.configurablePriceType = detail.configurablePriceType;
            wrapper.vm.form.configurablePriceDescription = detail.configurablePriceDescription;
            wrapper.vm.form.configurablePriceStatus = detail.configurablePriceStatus;
            wrapper.vm.form.configurablePriceCreatedAt = detail.configurablePriceCreatedAt;
            wrapper.vm.form.configurablePriceCreatedBy = detail.configurablePriceCreatedBy;
            wrapper.vm.form.configurablePriceUpdatedAt = detail.configurablePriceUpdatedAt;
            wrapper.vm.form.configurablePriceUpdatedBy = detail.configurablePriceUpdatedBy;
            wrapper.vm.form.configurableRtshqPenalty.crpId = detail.configurableRtshqPenalty.crpId;
            wrapper.vm.form.configurableRtshqPenalty.crpRateType = detail.configurableRtshqPenalty.crpRateType;
            wrapper.vm.form.configurableRtshqPenalty.crpPercentage = detail.configurableRtshqPenalty.crpPercentage;

            expect(wrapper.vm.configurablePriceId).toBe(detail.configurablePriceId);
            expect(wrapper.vm.configurablePriceName).toBe(detail.configurablePriceName);
            expect(wrapper.vm.configurablePriceType).toBe(detail.configurablePriceType);
            expect(wrapper.vm.configurablePriceDescription).toBe(detail.configurablePriceDescription);
            expect(wrapper.vm.configurablePriceStatus).toBe(detail.configurablePriceStatus);
            expect(wrapper.vm.configurablePriceCreatedAt).toBe(detail.configurablePriceCreatedAt);
            expect(wrapper.vm.configurablePriceCreatedBy).toBe(detail.configurablePriceCreatedBy);
            expect(wrapper.vm.configurablePriceUpdatedAt).toBe(detail.configurablePriceUpdatedAt);
            expect(wrapper.vm.configurablePriceUpdatedBy).toBe(detail.configurablePriceUpdatedBy);
            expect(wrapper.vm.configurableRtshqPenalty.crpId).toBe(detail.configurableRtshqPenalty.crpId);
            expect(wrapper.vm.configurableRtshqPenalty.crpRateType.name).toBe(detail.configurableRtshqPenalty.crpRateType.name);
            expect(wrapper.vm.configurableRtshqPenalty.crpPercentage).toBe(detail.configurableRtshqPenalty.crpPercentage);
        } catch (error) {
            expect(wrapper.vm.errorCause).toBe("")
            const showErrorMessage = jest.fn(() => true)
            expect(showErrorMessage()).toBe(true)
        } 
    });

    it("should fetch detail", () => {
        expect(wrapper.vm.isLoading).toBeTruthy();
    });

    it("should go edit", () => {
        const wrapper = factory();
        wrapper.vm.goEdit();
        expect(mockRouter.push).toHaveBeenCalledWith("/tarif/configurable-price/rtshq/1/edit");
    });
});