import { mount, config } from "@vue/test-utils";
import UpdateDelivery from "@/app/ui/views/incoming-process/update-delivery/index.vue";
import UpdateDeliveryForm from "@/app/ui/views/incoming-process/update-delivery/update-delivery-form/index.vue";
import UpdateDeliveryDelete from "@/app/ui/views/incoming-process/update-delivery/update-delivery-form/update-delivery-form-delete-stt.vue";
import UpdateDeliveryFormSection from "@/app/ui/views/incoming-process/update-delivery/update-delivery-form/update-delivery-form-section.vue";

import {
  fetchList,
  setEndDate,
  setStartDate,
  resetForm,
  setNotification,
  createUpdateDelivery,
  removeSttListNoToUpdate
} from "../../../mocks/controllers/update-delivery-controller";
import { UpdateDeliveryController } from "@/app/ui/controllers/UpdateDeliveryController";
import { UpdateDelData, SttDetail } from "@/domain/entities/UpdateDelivery";

config.global.config.warnHandler = () => "";

describe("Test Update Delivery List Page", () => {
  const factory = () => mount(UpdateDelivery);

  it("Should render empty state if data is empty", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Belum ada delivery yang dapat ditampilkan"
    );
    wrapper.unmount();
  });

  it("Should render Update Delivery list page if data exist", () => {
    UpdateDeliveryController.listData.data = [
      new UpdateDelData(0, 0, 0, "", "", "", "", "")
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Total STT");
    expect(wrapper.text()).toContain("Total Koli");
    expect(wrapper.text()).toContain("Nama Kurir");
    expect(wrapper.text()).toContain("No. Telp Kurir");
    expect(wrapper.text()).toContain("Dikirim Oleh");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Action");
    wrapper.unmount();
  });

  test("Update Delivery list page methods", () => {
    UpdateDeliveryController.form.listSttNoToUpdate = [new SttDetail()];
    const wrapper = factory();
    wrapper.vm.fetchList();
    expect(fetchList).toBeCalled();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    wrapper.vm.onUpdate();
    expect(wrapper).toBeTruthy();
    wrapper.unmount();
  });
});

describe("Test Update Delivery form page", () => {
  const factory = () => mount(UpdateDeliveryForm);

  it("Should hide notification when mounted", () => {
    const wrapper = factory();
    expect(setNotification).toBeCalled();
    wrapper.unmount();
  });

  it("Should render update delivery form page", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Update DEL");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Dikirim Oleh");
    expect(wrapper.text()).toContain("Nama Kurir");
    expect(wrapper.text()).toContain("No. STT");
    wrapper.unmount();
  });

  it("Should reset form when unmounted", () => {
    const wrapper = factory();
    wrapper.unmount();
    expect(resetForm).toBeCalled();
  });

  test("Update Delivery form page methods", () => {
    createUpdateDelivery.mockResolvedValue({
      delId: 0,
      totalSuccess: 1,
      totalFailed: 0,
      sttFailed: []
    });
    const wrapper = factory();
    wrapper.vm.goBack();
    wrapper.vm.onLeavePage();
    wrapper.vm.onUpdateDelConfirmation(true);
    wrapper.vm.onUpdateDelConfirmation(false);
    wrapper.vm.onUpdateDel(false);
    expect(createUpdateDelivery).toBeCalled();
    wrapper.vm.onSubmitSuccessModal();
    expect(wrapper).toBeTruthy();
    wrapper.unmount();
  });

  test("Update Delivery form delete method", () => {
    const wrapper = mount(UpdateDeliveryDelete);
    wrapper.vm.onDeleteSttNumber();
    wrapper.vm.sttNumberToDelete = "dummy";
    wrapper.vm.onDeleteSttNumber();
    expect(removeSttListNoToUpdate).toBeCalled();
    wrapper.vm.onShowDelete();
    expect(wrapper).toBeTruthy();
    wrapper.unmount();
  });

  test("Update Delivery form section methods", () => {
    const wrapper = mount(UpdateDeliveryFormSection);
    wrapper.vm.onCreatedDriver();
    wrapper.vm.fetchDrivers();
    wrapper.vm.scanSttNumber = "dummy";
    wrapper.vm.form.sttNoToUpdate = "dummy";
    wrapper.vm.form.deliveredBy = "dummy";
    wrapper.vm.form.courier = "dummy";
    wrapper.vm.validateSttNoToUpdate();
    expect(wrapper).toBeTruthy();
    wrapper.unmount();
  });
});
