import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import { StiSCController } from "@/app/ui/controllers/StiSCController";
import StiSc from "@/app/ui/views/out-going-shipment/sti-sc/index.vue";
import { StiSCData } from "@/domain/entities/StiSc";
import { mount, VueWrapper } from "@vue/test-utils";
import { closeLoading, showLoading } from "../../../mocks/controllers/main-app-controller";
import {
  setErrorPrint,
  setErrorPrintCause,
  setStiScIdToGeneratePdf,
} from "../../../mocks/controllers/sti-sc-controller";

describe("test STI SC", () => {
  const mockRouter = {
    push: jest.fn(),
  };
  const mockRoute = {
    meta: {
      title: "sti-sc",
    },
  };
  const factory = () =>
    mount(StiSc, {
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter,
        },
        stubs: {
          ErrorMessage: true,
        },
      },
    });

  it("should render STI SC", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("sti-sc");
  });

  it("should go to update", () => {
    const wrapper = factory();
    wrapper.vm.goToUpdate();
    expect(mockRouter.push).toHaveBeenCalledWith("/sti-sc/update");
  });

  it("should render table", () => {
    const mockStiSCData = new StiSCData(
      1,
      1,
      "mock partner code",
      "mock partner name",
      1,
      1,
      1,
      1,
      "",
      1,
      "mock created name",
      ""
    );
    StiSCController.stiSCList.data = [
      mockStiSCData,
      new StiSCData(1, 1, "", "", 1, 1, 1, 1, "", 1, "", ""),
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain(mockStiSCData.stiSCPartnerName);
    expect(wrapper.text()).toContain(mockStiSCData.stiSCTotalStt);
    expect(wrapper.text()).toContain(mockStiSCData.stiSCTotalPieces);
    expect(wrapper.text()).toContain(
      convertDecimalWithComma(mockStiSCData.stiSCTotalGrossWeight, 2)
    );
    expect(wrapper.text()).toContain(
      convertDecimalWithComma(mockStiSCData.stiSCTotalVolumeWeight, 2)
    );
    expect(wrapper.text()).toContain(mockStiSCData.stiSCCreatedName);
  });

  it("should render ErrorMessage", () => {
    StiSCController.isErrorPrint = true;
    const wrapper = factory();
    const errorMessage = wrapper.find("error-message-stub");
    expect(errorMessage).toBeDefined();
  });

  it("should call setErrorPrint and setErrorPrintCause when closeModalErrorPrintList", () => {
    const wrapper = factory();
    wrapper.vm.closeModalErrorPrintList();
    expect(setErrorPrint).toHaveBeenCalled();
    expect(setErrorPrintCause).toHaveBeenCalled();
  });
});

describe("Test others sti sc page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(StiSc);
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("on print manifest", () => {
    wrapper.vm.printManifest("V2");
    expect(showLoading).toBeCalled();
    //else v2
    wrapper.vm.printManifest("", {stiScId: 1});
    expect(setStiScIdToGeneratePdf).toBeCalled();
  });
})
