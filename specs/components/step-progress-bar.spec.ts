import { shallowMount } from '@vue/test-utils';
import StepProgressBar from '@/app/ui/components/step-progress-bar/index.vue';


jest.useFakeTimers();

describe('StepProgressBar', () => {
    it('renders the component', () => {
        const wrapper = shallowMount(StepProgressBar);
        expect(wrapper.exists()).toBe(true);
    });

    it('scrolls to the correct position when progress is updated', async () => {
        const wrapper = shallowMount(StepProgressBar);
        const container = wrapper.vm.$refs.horizontalScrollContainer;

        // Mock the scroll method
        container.scroll = jest.fn();

        // Mock the offsetWidth property
        Object.defineProperty(container, 'offsetWidth', { value: 600, writable: true });

        // Mock the scrollWidth property
        Object.defineProperty(container, 'scrollWidth', { value: 1000, writable: true });

        // Set the progress and steps
        wrapper.setProps({
        progress: 0.5,
        steps: [
            { chip: 'Step 1', tooltip: 'Tooltip 1', progress: 0 },
            { chip: 'Step 2', tooltip: 'Tooltip 2', progress: 0.5 },
            { chip: 'Step 3', tooltip: 'Tooltip 3', progress: 1 },
        ],
        });

        await wrapper.vm.$nextTick();

        // Verify that the scroll method is called with the correct parameters
        expect(container.scroll).toHaveBeenCalledWith({
        left: (1000 - 600) * 0.5 + (600 * 0.5 - 310),
        behavior: 'smooth',
        });
    });

    it('does not scroll when progress is less than step', () => {
        const wrapper = shallowMount(StepProgressBar);
        const container = {
        scroll: jest.fn(),
        offsetWidth: 600,
        scrollWidth: 1000,
        };

        // Set the $refs to the container object
        wrapper.vm.$refs.horizontalScrollContainer = container;

        const index = 1;
        const total = 3;
        const progress = 0.4;
        const step = 0.5;

        const result = wrapper.vm.checkProgressAndScroll(index, total, progress, step);

        expect(container.scroll).not.toHaveBeenCalled();
        expect(result).toBe(false);
    });

    it('returns false for checkProgressAndScroll when progress is less than step', () => {
        const wrapper = shallowMount(StepProgressBar);
        const result = wrapper.vm.checkProgressAndScroll(0, 3, 0.3, 0.5);
        expect(result).toBe(false);
    });

    it('scrolls to the last step when progress is 1', async () => {
        const wrapper = shallowMount(StepProgressBar);
        const container = wrapper.vm.$refs.horizontalScrollContainer;
        container.scroll = jest.fn();
        // Mock the offsetWidth property
        Object.defineProperty(container, 'offsetWidth', { value: 600, writable: true });

        // Mock the scrollWidth property
        Object.defineProperty(container, 'scrollWidth', { value: 1000, writable: true });

        wrapper.setProps({
        progress: 1,
        steps: [
            { chip: 'Step 1', tooltip: 'Tooltip 1', progress: 0 },
            { chip: 'Step 2', tooltip: 'Tooltip 2', progress: 0.5 },
            { chip: 'Step 3', tooltip: 'Tooltip 3', progress: 1 },
        ],
        });

        await wrapper.vm.$nextTick();

        expect(container.scroll).toHaveBeenCalledWith({
            left: (1000 - 600) * 1 + (600 * 1 - 310),
            behavior: 'smooth',
        });
    });

    it('does not scroll when progress is 0', () => {
        const wrapper = shallowMount(StepProgressBar);
        const container = wrapper.vm.$refs.horizontalScrollContainer;
        container.scroll = jest.fn();

        wrapper.setProps({
        progress: 0,
        steps: [
            { chip: 'Step 1', tooltip: 'Tooltip 1', progress: 0 },
            { chip: 'Step 2', tooltip: 'Tooltip 2', progress: 0.5 },
            { chip: 'Step 3', tooltip: 'Tooltip 3', progress: 1 },
        ],
        });

        expect(container.scroll).not.toHaveBeenCalled();
    });
});