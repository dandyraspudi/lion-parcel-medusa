import { mount } from "@vue/test-utils";
import CardConsole from "@/app/ui/views/dashboard/component/console/card/index.vue";
import DashboardOptions from "@/app/ui/views/dashboard/component/console/card/dashboard-options.vue";
import { countdownTimer } from "@/app/infrastructures/misc/Utils";
import { onDownloadXlsx, onToDetail } from "../../../../../mocks/controllers/dashboard-controller";

jest.mock("@/app/infrastructures/misc/Utils");

describe('Test Card Console Component', () => {
  const factory = () => mount(CardConsole);

  test('should render card console component', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });
  
  test('should set timer value when call setCountdownTimer', () => {
    const wrapper = factory();
    wrapper.vm.setCountdownTimer("");
    expect(wrapper.vm.timer).toBe("");
  });

  test('should return correct time value', () => {
    const time = {hours: 0, minutes: 0};
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.time)).toBe(JSON.stringify(time));
  });
  
  test('should return correct stylesTimer value', () => {
    const stylesTimer = " bg-gray-lp-400 text-black-lp-300";
    const wrapper = factory();
    expect(wrapper.vm.stylesTimer).toBe(stylesTimer);
  });
  
  test('should set maxTime value when call setTimezone', () => {
    const wrapper = factory();
    wrapper.vm.setTimezone();
    expect(wrapper.vm.maxTime).toBe("");
  });

  test('should call countdownTimer if isCountdown props is true', () => {
    const factory = () => mount(CardConsole, {
      props: {
        startDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
        endDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
        isCountdown: true,
      }
    });
    factory();
    expect(countdownTimer).toHaveBeenCalled();
  });
});

describe('Test Dashboard Options Component', () => {
  const factory = () => mount(DashboardOptions);

  test('should call onToDetail when call toDetail', () => {
    const wrapper = factory();
    wrapper.vm.toDetail();
    expect(onToDetail).toHaveBeenCalled();
  });

  test('should call onDownloadXlsx when call toDownload', () => {
    const wrapper = factory();
    wrapper.vm.toDownload();
    expect(onDownloadXlsx).toHaveBeenCalled();
  });
});
