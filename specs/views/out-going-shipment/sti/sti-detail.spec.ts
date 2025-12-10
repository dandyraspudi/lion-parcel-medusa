import { mount } from "@vue/test-utils";
import StiDetail from "@/app/ui/views/out-going-shipment/sti/component/detail/index.vue";
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import { STIController } from "@/app/ui/controllers/STIController";
import { StiManifestStt } from "@/domain/entities/STI";
import { getStiManifestDetail } from "../../../mocks/controllers/sti-controller";

const mockRouter = {
  push: jest.fn(),
};

const printManifest = jest.fn();
const printSummary = jest.fn();

describe("test sti detail", () => {
  const factory = () =>
    mount(StiDetail, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });

  it("should mounted sti detail", () => {
    const wrapper = factory();
    expect(getStiManifestDetail).toHaveBeenCalled();
    // expect(wrapper.text()).toContain("Detail Pengiriman");
    // expect(wrapper.text()).toContain("Nama Partner");
    // expect(wrapper.text()).toContain("Tipe User");
    // expect(wrapper.text()).toContain("Kota Asal");
    // expect(wrapper.text()).toContain("Total STT");
    // expect(wrapper.text()).toContain("Total Koli");
    // expect(wrapper.text()).toContain("Total Berat Kotor");
    // expect(wrapper.text()).toContain("Total Berat Dimensi");
    // expect(wrapper.text()).toContain("Tanggal Dibuat");
  });

  it("should render table from detail data stt", () => {
    const detailData = new StiManifestStt({
      sttNo: "78LP1673322526497",
      sttProductType: "REGPACK",
      stiDestCity: "JOG",
      stiOriginCity: "CGK",
      stiGrossWeight: 120,
      stiVolumeWeight: 0.166667,
    })
    STIController.stiManifestData.stt = [detailData]
    const wrapper = factory();
    expect(wrapper.text()).toContain(detailData.sttNo);
    expect(wrapper.text()).toContain(detailData.sttProductType);
    expect(wrapper.text()).toContain(detailData.stiDestCity);
    expect(wrapper.text()).toContain(detailData.stiOriginCity);
    expect(wrapper.text()).toContain(convertDecimalWithComma(detailData.stiGrossWeight, 2));
    expect(wrapper.text()).toContain(convertDecimalWithComma(detailData.stiVolumeWeight, 2));
  });

  it("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/station-transit-in`);
  });

  it("should print summary", () => {
    const wrapper = factory();
    wrapper.vm.refs.print.printSummary = printSummary;
    wrapper.vm.printSummary();
    expect(printSummary).toHaveBeenCalled();
  });

  it("should print manifest", () => {
    const wrapper = factory();
    wrapper.vm.refs.print.print = printManifest;
    wrapper.vm.printManifest();
    expect(printManifest).toHaveBeenCalled();
  });
});
