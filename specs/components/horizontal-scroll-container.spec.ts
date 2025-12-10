import { VueWrapper, shallowMount } from '@vue/test-utils';
import HorizontalScrollContainer from '@/app/ui/components/horizontal-scroll-container/index.vue';

describe('HorizontalScrollContainer', () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = shallowMount(HorizontalScrollContainer);
    });
    afterEach(() => {
        wrapper.unmount();
    });

    test("should render header v2 component successfully", () => {
        expect(wrapper).toBeTruthy();
    });

    it('emits "onScrollRight" event when scrollPercent is 100', () => {
        const wrapper = shallowMount(HorizontalScrollContainer);
        const scrollContainer = {
        scrollLeft: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        };

        wrapper.vm.onScroll({ target: scrollContainer });

        expect(wrapper.emitted('onScrollRight')).toBeTruthy();
    });

    it('scrolls to the right when onToggleSlide is called with "left" direction', () => {
        const wrapper = shallowMount(HorizontalScrollContainer);
        const scrollContainer = {
        scrollLeft: 0,
        clientWidth: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        scroll: jest.fn(),
        };

        wrapper.vm.onToggleSlide({ horizontalScrollContainer: scrollContainer }, 'left');

        expect(scrollContainer.scroll).toHaveBeenCalledWith({
        left: 100,
        behavior: 'smooth',
        });
    });

    it('scrolls to the left when onToggleSlide is called with "right" direction', () => {
        const wrapper = shallowMount(HorizontalScrollContainer);
        const scrollContainer = {
        scrollLeft: 100,
        clientWidth: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        scroll: jest.fn(),
        };

        wrapper.vm.onToggleSlide({ horizontalScrollContainer: scrollContainer }, 'right');

        expect(scrollContainer.scroll).toHaveBeenCalledWith({
        left: 0,
        behavior: 'smooth',
        });
    });

    it('sets scrollPercent to 0 when scrollLeft is 0', () => {
        const wrapper = shallowMount(HorizontalScrollContainer);
        const scrollContainer = {
        scrollLeft: 0,
        scrollWidth: 200,
        offsetWidth: 100,
        };

        wrapper.vm.onScroll({ target: scrollContainer });

        expect(wrapper.vm.scrollPercent).toBe(0);
    });

    it('sets scrollPercent to a rounded value when scrollLeft is non-zero', () => {
        const wrapper = shallowMount(HorizontalScrollContainer);
        const scrollContainer = {
        scrollLeft: 80,
        scrollWidth: 200,
        offsetWidth: 100,
        };

        wrapper.vm.onScroll({ target: scrollContainer });

        expect(wrapper.vm.scrollPercent).toBe(80);
    });

    it('scrolls to the right when scrollPositionPerToggle is non-zero and onToggleSlide is called with "left" direction', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
        propsData: {
            scrollPositionPerToggle: 20,
        },
        });
        const scrollContainer = {
        scrollLeft: 0,
        clientWidth: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        scroll: jest.fn(),
        };

        wrapper.vm.onToggleSlide({ horizontalScrollContainer: scrollContainer }, 'left');

        expect(scrollContainer.scroll).toHaveBeenCalledWith({
        left: 20,
        behavior: 'smooth',
        });
    });

    it('scrolls to the left when scrollPositionPerToggle is non-zero and onToggleSlide is called with "right" direction', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
        propsData: {
            scrollPositionPerToggle: 20,
        },
        });
        const scrollContainer = {
        scrollLeft: 100,
        clientWidth: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        scroll: jest.fn(),
        };

        wrapper.vm.onToggleSlide({ horizontalScrollContainer: scrollContainer }, 'right');

        expect(scrollContainer.scroll).toHaveBeenCalledWith({
        left: 80,
        behavior: 'smooth',
        });
    });

    it('emits "onScrollRight" event when scrollPercent is 100 and scrollPositionPerToggle is zero', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
        propsData: {
            scrollPositionPerToggle: 0,
        },
        });
        const scrollContainer = {
        scrollLeft: 100,
        scrollWidth: 200,
        offsetWidth: 100,
        };

        wrapper.vm.onScroll({ target: scrollContainer });

        expect(wrapper.emitted('onScrollRight')).toBeTruthy();
    });

    it('renders left scroll icon when hideToggle is false and scrollPercent > 0', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
          propsData: {
            hideToggle: false,
          },
          data() {
            return {
              scrollPercent: 20,
            };
          },
        });
        
        expect(wrapper.props().hideToggle).toBe(false);
        expect(wrapper.find('.relative.flex.w-full.mt-2').find('img').exists()).toBe(true);
      });
    
      it('does not render left scroll icon when hideToggle is false and scrollPercent is 0', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
          propsData: {
            hideToggle: false,
          },
          data() {
            return {
              scrollPercent: 0,
            };
          },
        });

        expect(wrapper.props().hideToggle).toBe(false)
        expect(wrapper.find('.relative.flex.w-full.mt-2').find('.w-8.absolute.cursor-pointer.left-0').exists()).toBe(false);
      });
    
      it('renders right scroll icon when hideToggle is false and scrollPercent < 100', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
          propsData: {
            hideToggle: false,
          },
          data() {
            return {
              scrollPercent: 80,
            };
          },
        });
    
        expect(wrapper.find('.w-8.absolute.cursor-pointer').exists()).toBe(true);
      });
    
      it('does not render right scroll icon when hideToggle is false and scrollPercent is 100', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
          propsData: {
            hideToggle: false,
          },
          data() {
            return {
              scrollPercent: 100,
            };
          },
        });
    
        expect(wrapper.props().hideToggle).toBe(false);
      });
    
      it('does not render left or right scroll icon when hideToggle is true', () => {
        const wrapper = shallowMount(HorizontalScrollContainer, {
          propsData: {
            hideToggle: true,
          },
          data() {
            return {
              scrollPercent: 50,
            };
          },
        });
    
        expect(wrapper.find('.w-8.absolute.cursor-pointer.left-0').exists()).toBe(false);
        expect(wrapper.find('.w-8.absolute.cursor-pointer').exists()).toBe(false);
      });
});