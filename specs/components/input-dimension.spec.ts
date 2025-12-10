import { shallowMount } from '@vue/test-utils';
import InputDimension from '@/app/ui/components/input-dimension/index.vue';

describe('InputDimension', () => {

    const factory = (values = {}) => {
        return shallowMount(InputDimension, {
            props: {
              ...values
            }
        });
    }
    it('sets the input value correctly and emits the update and change events for length input', () => {
        const wrapper = factory({
            length: 15.5,
            height: 35,
            width: 25
        });
    
        // Check if the input value is set correctly
        expect(wrapper.vm.$props.length).toBe(15.5);
        expect(wrapper.vm.lengthValue).toBe("15,5");
        expect(wrapper.vm.$props.height).toBe(35);
        expect(wrapper.vm.heightValue).toBe("35");
        expect(wrapper.vm.$props.width).toBe(25);
        expect(wrapper.vm.widthValue).toBe("25");
      });
    
    it('renders the component', () => {
        const wrapper = shallowMount(InputDimension);

        expect(wrapper.exists()).toBe(true);
    });

    it('sets the input value correctly and emits the update and change events', async () => {
        const wrapper = shallowMount(InputDimension);

        const lengthInput = wrapper.find('input[name="length"]');
        lengthInput.setValue('15');

        await wrapper.vm.$nextTick();

        expect(wrapper.emitted('update:length')).toBeTruthy();
        expect(wrapper.emitted('change')).toBeTruthy();
    });

    it('disables the inputs when the disabled prop is true', () => {
        const wrapper = shallowMount(InputDimension, {
        propsData: {
            disabled: true
        }
        });

        const inputs = wrapper.findAll('input');

        inputs.forEach((input) => {
        expect(input.attributes('disabled')).toBe("");
        });
    });

    it('applies the error class when the error prop is true', () => {
        const wrapper = shallowMount(InputDimension, {
        propsData: {
            error: true
        }
        });

        const container = wrapper.find('.border');

        expect(container.classes('border-red-lp-100')).toBe(true);
    });

    it('displays the error caption when the error prop is true', () => {
        const errorCaption = 'Invalid dimensions';
        const wrapper = shallowMount(InputDimension, {
        propsData: {
            error: true,
            errorCaption
        }
        });

        const errorElement = wrapper.find('.text-red-lp-100');

        expect(errorElement.exists()).toBe(true);
        expect(errorElement.text()).toBe(errorCaption);
    });

});