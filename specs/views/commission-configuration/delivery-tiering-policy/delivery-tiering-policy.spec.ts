/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ListDeliveryTieringPolicy from "@/app/ui/views/commission-configuration/delivery-tiering-policy/index.vue";
import DetailDeliveryTieringPolicy from "@/app/ui/views/commission-configuration/delivery-tiering-policy/detail/index.vue";
import EditDeliveryTieringPolicy from "@/app/ui/views/commission-configuration/delivery-tiering-policy/component/edit.vue";
import {
  fetchList,
  getDetail
} from "../../../mocks/controllers/delivery-tiering-policy-controller";
import { DeliveryTieringPolicyController } from "@/app/ui/controllers/DeliveryTieringPolicyController";
import {
  CommissionsDtpol,
  DeliveryTieringPolicyData
} from "@/domain/entities/DeliveryTieringPolicy";

describe("Test dtpol list page", () => {
  test("If mounted / created then call fetch list", () => {
    mount(ListDeliveryTieringPolicy);
    expect(fetchList).toBeCalled();
  });
  test("Display Empty State Wording if data is empty during first fetch", () => {
    const wrapper = mount(ListDeliveryTieringPolicy);
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });
  test("Display Data if data is not empty", () => {
    DeliveryTieringPolicyController.listData.data = [
      new DeliveryTieringPolicyData(
        0,
        "mock",
        "mock",
        "mock",
        "mock",
        "mock",
        "",
        "mock",
        []
      )
    ];
    const wrapper = mount(ListDeliveryTieringPolicy);
    expect(wrapper.text()).toContain("Produk");
    expect(wrapper.text()).toContain("Deskripsi");
    expect(wrapper.text()).toContain("Tanggal Diubah");

    wrapper.vm.onClickRow(DeliveryTieringPolicyController.listData.data[0]);
    expect(wrapper).toBeTruthy();
  });
});
describe("Test dtpol detail page", () => {
  test("If mounted / created then call fetch detail", () => {
    mount(DetailDeliveryTieringPolicy);
    expect(getDetail).toBeCalled();
  });
  test("router function on detail", () => {
    const wrapper = mount(DetailDeliveryTieringPolicy);
    wrapper.vm.goBack();
    wrapper.vm.goToEdit();
    expect(wrapper).toBeTruthy();
  });
  test("able to render data successfully", () => {
    DeliveryTieringPolicyController.detailData = new DeliveryTieringPolicyData(
      0,
      "mock",
      "mock",
      "pending",
      "mock",
      "mock",
      "",
      "mock",
      [new CommissionsDtpol(0, 0, 1, "mock", "mock", "mock", "", "")]
    );
    const wrapper = mount(DetailDeliveryTieringPolicy);
    expect(wrapper.text()).toContain("Produk");
    expect(wrapper.text()).toContain("Deskripsi");
    expect(wrapper.text()).toContain("Parameter Perhitungan Komisi");
    expect(wrapper.text()).toContain("Status Komisi");
    expect(wrapper.text()).toContain("Tanggal Diubah");
  });
});
describe("Test dtpol edit page", () => {
  test("able to mount/created successfully", () => {
    mount(EditDeliveryTieringPolicy);
    expect(getDetail).toBeCalled();
  });
  test("leave function on edit", () => {
    const wrapper = mount(EditDeliveryTieringPolicy);
    wrapper.vm.onLeavePage();
    wrapper.vm.onCloseLeavePage();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });
  test("able to render data successfully", () => {
    DeliveryTieringPolicyController.detailData = new DeliveryTieringPolicyData(
      0,
      "mock",
      "mock",
      "pending",
      "mock",
      "mock",
      "",
      "mock",
      [new CommissionsDtpol(0, 0, 1, "mock", "mock", "mock", "", "")]
    );
    const wrapper = mount(EditDeliveryTieringPolicy);
    expect(wrapper.text()).toContain("Produk");
    expect(wrapper.text()).toContain("Deskripsi");
    expect(wrapper.text()).toContain("Parameter Perhitungan Komisi");
  });
  test("save function on edit", () => {
    const wrapper = mount(EditDeliveryTieringPolicy);
    wrapper.vm.onSaveForm();
    wrapper.vm.closeSaveConfirmation();
    wrapper.vm.saveEdit();
    wrapper.vm.closeSuccessSave();
    expect(wrapper).toBeTruthy();
  });
});
