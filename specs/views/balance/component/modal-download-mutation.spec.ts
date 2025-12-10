import { mount } from "@vue/test-utils";
import ModalDownloadMutation from "@/app/ui/views/balance/component/modal-download-mutation.vue";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { setModalDownloadMutation } from "../../../mocks/controllers/balance-controller";
import { getDownloadBalanceReportMutation } from "../../../mocks/controllers/balance-controller";
import { dateToDateString } from "@/app/infrastructures/misc/Utils";

describe("Test Modal Download Mutation", () => {
  const factory = () => mount(ModalDownloadMutation);

  test("should render modal download mutation component", () => {
    expect(ModalDownloadMutation).toBeDefined();
  });

  test("should call onReset and setModalDownloadMutation when call onClose", () => {
    const wrapper = factory();
    wrapper.vm.onClose();
    expect(wrapper.vm.activityName).toBe("");
    expect(wrapper.vm.activityValue).toBe("");
    expect(setModalDownloadMutation).toBeCalled();
    expect(BalanceController.modalDownloadMutation).toBeFalsy();
  });

  test("should set activitySelect value to true when call onOpenActivitySelect", () => {
    const wrapper = factory();
    wrapper.vm.onOpenActivitySelect();
    expect(wrapper.vm.activitySelect).toBeTruthy();
  });

  test("should set activitySelect value to false when call onCloseActivitySelect", () => {
    const wrapper = factory();
    wrapper.vm.onCloseActivitySelect();
    expect(wrapper.vm.activitySelect).toBeFalsy();
  });

  test("should set activityName, activityValue value and call onCloseActivitySelect when call onSelectActivity", () => {
    const name = 'All';
    const value = 'all';
    const wrapper = factory();
    wrapper.vm.onSelectActivity(name, value);
    expect(wrapper.vm.activityName).toBe(name);
    expect(wrapper.vm.activityValue).toBe(value);
    expect(wrapper.vm.activitySelect).toBeFalsy();
  });

  test("should set minDate, maxDate, startDate, endDate value when call setPeriode", () => {
    const value = [
      "2023-01-16T18:44:07.112Z",
      "2023-01-22T18:44:07.112Z"
    ];
    const wrapper = factory();
    wrapper.vm.setPeriode(value);
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.startDate).toBe(value[0]);
    expect(wrapper.vm.endDate).toBe(value[1]);
  });

  test("should return correct converDate value", () => {
    const wrapper = factory();
    expect(wrapper.vm.converDate).toBe(dateToDateString(wrapper.vm.startDate, true));
  });

  test("should set tempStartDate, tempEndDate, startDate, endDate, minDate, maxDate, isStartDate when call setDay", () => {
    const day = {id: "2023-01-23"};
    const minDate = new Date(new Date(day.id).setDate(new Date(day.id).getDate() - 29));
    const maxDate = new Date(new Date(day.id).setDate(new Date(day.id).getDate() + 29));
    const wrapper = factory();
    wrapper.vm.setDay(day);
    expect(wrapper.vm.tempStartDate).toBe(wrapper.vm.startDate);
    expect(wrapper.vm.tempEndDate).toBe(wrapper.vm.endDate);
    expect(wrapper.vm.startDate).toBe("");
    expect(wrapper.vm.endDate).toBe("");
    expect(JSON.stringify(wrapper.vm.minDate)).toBe(JSON.stringify(minDate));
    expect(JSON.stringify(wrapper.vm.maxDate)).toBe(JSON.stringify(maxDate));
    expect(wrapper.vm.isStartDate).toBeFalsy();
  });

  test("should set minDate, maxDate, isStartDate, tempStartDate, tempEndDate when call cancelRangePick", () => {
    const wrapper = factory();
    wrapper.vm.isStartDate = false;
    wrapper.vm.cancelRangePick();
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.tempStartDate).toBeNull();
    expect(wrapper.vm.tempEndDate).toBeNull();
    expect(wrapper.vm.isStartDate).toBeTruthy();
  });

  test("should call getDownloadBalanceReportMutation and onReset when call donwloadBalanceMutation", () => {
    const wrapper = factory();
    wrapper.vm.donwloadBalanceMutation();
    expect(getDownloadBalanceReportMutation).toHaveBeenCalled();
    expect(wrapper.vm.activityName).toBe("");
    expect(wrapper.vm.activityValue).toBe("");
  });
});