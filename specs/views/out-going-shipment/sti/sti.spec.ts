/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import STI from "@/app/ui/views/out-going-shipment/sti/index.vue";
import STIUpdate from "@/app/ui/views/out-going-shipment/sti/component/update/index.vue";
import STIDetail from "@/app/ui/views/out-going-shipment/sti/component/detail/index.vue";
import { STIController } from "@/app/ui/controllers/STIController";
import { DetailSttPiecesSTI, STIData } from "@/domain/entities/STI";
import {
  initPagination,
  fetchSTIList,
  setPeriodeStart,
  setPeriodeEnd,
  getDetailSttNumber,
  getStiManifestDetail,
  setFilter
} from "../../../mocks/controllers/sti-controller";

describe("Test STI list page", () => {
  const factory = () => mount(STI);
  it("should call fetch list sti on mounted", () => {
    factory();
    expect(initPagination).toBeCalled();
    expect(fetchSTIList).toBeCalled();
    expect(setFilter).toBeCalled();
  });
  it("should render table if data exist", () => {
    STIController.STIList.data = [
      new STIData(0, 0, "", "", 0, 0, 0, 0, "", 0, "", "")
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Station Transit In");
    expect(wrapper.text()).toContain("Nama Consolidator");
    expect(wrapper.text()).toContain("Total STT");
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setPeriode(["", ""]);
    expect(setPeriodeStart).toBeCalled();
    expect(setPeriodeEnd).toBeCalled();
  });
  test("go to update method", () => {
    const wrapper = factory();
    wrapper.vm.goToUpdate();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test Update STI page", () => {
  const factory = () => mount(STIUpdate);
  it("should render update STI page", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Update STI");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Tanggal STI");
    expect(wrapper.text()).toContain("No. STT");
  });
  /*test("add stt method", () => {
    const wrapper = factory();
    wrapper.vm.onValidateSttNumber("STT-DUMMY");
    wrapper.vm.form.sttNumber = "dummy";
    wrapper.vm.addSttNumber();
    wrapper.vm.addSttNumberToGenerate(new DetailSttPiecesSTI());
    expect(getDetailSttNumber).toBeCalled();
  });
  test("delete stt method", () => {
    const wrapper = factory();
    wrapper.vm.onShowDelete();
    wrapper.vm.onValidateDeleteSttNumber("STT-DUMMY");
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.dataSttToBeUpdate.length).toEqual(0);
    wrapper.vm.onCloseDelete();
  });
  test("submit method", async () => {
    const wrapper = factory();
    wrapper.vm.addSttNumberToGenerate(new DetailSttPiecesSTI());
    wrapper.vm.togglePanel("");
    wrapper.vm.pickupAndPrint(true);
    await wrapper.vm.onSave();
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain(
      "Pastikan kembali, seluruh detail STT sudah benar dan sesuai."
    );
  });
  test("route navigation guard beforeRouteLeave", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    wrapper.vm.onOpenClosePage("");
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    expect(wrapper).toBeTruthy();
  });*/
});

/*describe("Test Detail STI", () => {
  const factory = () => mount(STIDetail);

  it("Should call get detail STI when mounted", () => {
    const wrapper = factory();
    expect(getStiManifestDetail).toBeCalled();
    wrapper.unmount();
  });
  it("Should render detail STI", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("STI Manifest -");
    expect(wrapper.text()).toContain("Detail Pengiriman");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Detail STT");
    expect(wrapper.text()).toContain("Total STT");
    expect(wrapper.text()).toContain("Total Koli");
    expect(wrapper.text()).toContain("Total Berat Kotor");
    expect(wrapper.text()).toContain("Total Berat Dimensi");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Print STI");
    wrapper.unmount();
  });
  test("STI Detail methods", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    wrapper.vm.getDetail();
    wrapper.vm.printSummary();
    wrapper.vm.printManifest();
    expect(wrapper).toBeTruthy();
  });
});*/
