/* eslint-disable @typescript-eslint/camelcase */
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import { CargoController } from "@/app/ui/controllers/CargoController";
import IncomingOutgoingList from "@/app/ui/views/incoming-outgoing/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  resetForm,
  getDownload
} from "../../mocks/controllers/incoming-outgoing-controller";
import { downloadBagging, getDetailBagging, setSearch as setSearchBagging } from "../../mocks/controllers/bagging-controller";
import {
  setSearch as setSearchCargo,
  setFirstPage as setFirstPageCargo,
  setAdvanceFilterData,
  setErrorPrint,
  setErrorCause,
  getDownloadData
} from "../../mocks/controllers/cargo-controller";
import {
  setSearch as setSearchSTIDest,
  setFirstPage as setFirstPageSTIDest,
  getStiDestManifestDetail,
  downloadStiDest
} from "../../mocks/controllers/sti-dest-controller";
import { printAWBLionCargo } from "../../mocks/controllers/ngen-controller";
import { Pagination } from "@/domain/entities/Pagination";
import {
  CargoData,
  CargoEntities,
  DimensionData
} from "@/domain/entities/Cargo";
import { INCOMING_OUTGOING } from "@/app/infrastructures/misc/RolePermission";
import { StiDestController } from "@/app/ui/controllers/StiDestController";
import { StiDestData } from "@/domain/entities/StiDest";
import { BaggingData } from "@/domain/entities/Bagging";
import { IncomingOutgoingController } from "@/app/ui/controllers/IncomingOutgoingController";

INCOMING_OUTGOING.CARGO_DETAIL = "allowed";
StiDestController.stiDestList.data = [new StiDestData(1, "mock", "mock", "mock", "mock", 1, 1,1,1,"mock", "mock")]
BaggingController.baggingList.data = [new BaggingData()]
CargoController.cargoData.data = [new CargoData()]
CargoController.advanceFilterData = {
  type: { name: "", value: "" },
  cityOriginCode: "",
  cityDestinationCode: "",
  airport: ""
}

INCOMING_OUTGOING.VIEW = "allowed"
describe("Incoming Outgoing page", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(IncomingOutgoingList)
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("if mounted, call reset form and contain words", () => {
    wrapper.vm.form.processName = "Kargo";
    wrapper.vm.form.processValue = "cargo";
    expect(resetForm).toBeCalled();
    expect(wrapper.vm.isLoading).toBeFalsy();
    expect(wrapper.text()).toContain("Download");
    expect(wrapper.vm.errorCause).toEqual("");
    expect(wrapper.vm.incomingOutGoingData.length).toEqual(1);
    expect(wrapper.vm.columns.length).toBeGreaterThanOrEqual(1);
    expect(wrapper.vm.isDetailAble).toBeTruthy();
    expect(wrapper.vm.searchValue).toBe("");
    expect(wrapper.vm.roleAccount).toBeDefined();
  });

  test("action to select status process bagging", () => {

    // select process bagging
    wrapper.vm.onSelectStatus("Bagging", "bagging");
    expect(wrapper.vm.form.processName).toEqual("Bagging");
    expect(wrapper.vm.form.processValue).toEqual("bagging");
    
    // on Search and clear search
    wrapper.vm.onSearch("JOG");
    wrapper.vm.clearSearch();
    expect(setSearchBagging).toBeCalled();
    expect(BaggingController.baggingList.pagination.page).toBe(1);
    // to detail
    wrapper.vm.toDetail("JOG-sdadsad");

    wrapper = factory()
    expect(wrapper.vm.placeholderSearch).toEqual(
      "Cari Berdasarkan no. bagging..."
    );
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(wrapper.vm.errorCause).toBe("");
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.incomingOutGoingData).toBeDefined();
    expect(wrapper.vm.columns).toEqual(wrapper.vm.columnsBagging);
    expect(wrapper.vm.searchValue).toEqual(BaggingController.filter.search);
    expect(wrapper.vm.isDetailAble).toBeFalsy();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  test("action to select status process cargo", () => {
    // select process cargo
    wrapper.vm.onSelectStatus("Cargo", "cargo");
    expect(wrapper.vm.form.processName).toEqual("Cargo");
    expect(wrapper.vm.form.processValue).toEqual("cargo");

    // on Search and clear search
    wrapper.vm.onSearch("AWB");
    wrapper.vm.clearSearch();
    expect(setSearchCargo).toBeCalled();
    expect(setFirstPageCargo).toBeCalled();
    // to Detail
    wrapper.vm.toDetail("AWB");

    wrapper = factory()
    expect(wrapper.vm.placeholderSearch).toEqual(
      "Cari Berdasarkan no. kargo..."
    );
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.incomingOutGoingData).toBeDefined();
    expect(wrapper.vm.columns).toEqual(wrapper.vm.columnsCargo);
    expect(wrapper.vm.searchValue).toEqual(CargoController.search);
    expect(wrapper.vm.isDetailAble).toBeTruthy();
    expect(wrapper.vm.errorCause).toBe("");

  });
  test("action to select status process STI Dest", () => {
    // select process STI Dest
    wrapper.vm.onSelectStatus("STI Dest", "sti-dest");
    expect(wrapper.vm.form.processName).toEqual("STI Dest");
    expect(wrapper.vm.form.processValue).toEqual("sti-dest");

    // on Search
    wrapper.vm.onSearch("11");
    wrapper.vm.clearSearch();
    expect(setSearchSTIDest).toBeCalled();
    expect(setFirstPageSTIDest).toBeCalled();
    // to Detail
    wrapper.vm.toDetail(1011);

    wrapper = factory()
    expect(wrapper.vm.placeholderSearch).toEqual(
      "Cari Berdasarkan ID Manifest..."
    );
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.incomingOutGoingData).toBeDefined();
    expect(wrapper.vm.columns).toEqual(wrapper.vm.columnsSTIDest);
    expect(wrapper.vm.searchValue).toEqual(BaggingController.filter.search);
    expect(wrapper.vm.isDetailAble).toBeFalsy();
    expect(wrapper.vm.errorCause).toBe("");


  });
  test("action to advanced filter", () => {
    const event = {
      console: "MOCK",
      processName: "bagging",
      processValue: "bagging",
      periodStart: new Date().toLocaleDateString("en-CA"),
      periodEnd: new Date().toLocaleDateString("en-CA"),
      partnerId: 1
    };
    wrapper.vm.onOpenedAdvancedFilter(event);
    expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();
    wrapper.vm.onResetAdvancedFilter();
    expect(resetForm).toBeCalled();
    const eventCargo = {
      type: { name: "", value: "" },
      cityOriginCode: "",
      cityDestinationCode: "",
      airport: ""
    };
    expect(setFirstPageCargo).toBeCalled();
    wrapper.vm.onOpenedAdvancedFilterCargo(eventCargo);
    expect(wrapper.vm.isAdvancedFilterCargoOpened).toEqual(eventCargo);
    wrapper.vm.onResetAdvancedFilterCargo();
    debounce(resetForm, 500);
    expect(resetForm).toBeCalled();
    expect(setAdvanceFilterData).toBeTruthy();
    expect(setFirstPageCargo).toBeCalled();
  });

  test("action to print", () => {
    wrapper.vm.printManifestSTIDest(41);
    wrapper.vm.downloadEPL(1010);
    wrapper.vm.downloadManifest(1010);
    wrapper.vm.printAWBLionCargo(1321321);
    wrapper.vm.closeModalErrorPrintList();
    wrapper.vm.printSummary(41);
    expect(printAWBLionCargo).toBeCalled();
    expect(getStiDestManifestDetail).toBeTruthy();
    expect(wrapper.vm.isLoadingPrint).toBeFalsy();
    expect(setErrorPrint).toBeCalled();
    expect(setErrorCause).toBeCalled();
    expect(getDownloadData).toBeCalled();
    wrapper.vm.actionGroupOptions({
      cargoType: "plane",
      originCityCode: "BTH"
    });
    expect(
      wrapper.vm.actionGroupOptions({
        cargoType: "plane",
        originCityCode: "BTH"
      })
    ).toBeTruthy();
  });
  test("action to download", () => {
    wrapper.vm.onDownload();
    expect(getDownload).toBeCalled();
  });

  test("should change advanced filter cargo", async () => {
    wrapper.vm.onSelectStatus("mock", "mock");
    wrapper = factory()
    await wrapper.vm.onChangeAdvancedFilterCargo()
    expect(setAdvanceFilterData).toHaveBeenCalled()
  })

  test("should test action on table bagging", async () => {
    BaggingController.getDetailBagging = jest.fn().mockResolvedValue(true)
    const printManifest = jest.fn()
    const printLabel = jest.fn()
    wrapper.vm.refs = {
      printBagging: {
        printManifest: () => printManifest(),
        printLabel: () => printLabel()
      }
    }
    const actionButton = wrapper.vm.columnsBagging[wrapper.vm.columnsBagging.length -1].styleButton({bagId: 12})
    actionButton.clickFunction()
    await actionButton.groupOptions[0].clickFunction()
    expect(printManifest).toHaveBeenCalled()

    await actionButton.groupOptions[1].clickFunction()
    expect(printLabel).toHaveBeenCalled()

    await actionButton.groupOptions[2].clickFunction()
    expect(downloadBagging).toHaveBeenCalled()
  })

  test("should test action groups", async () => {
    const printData = jest.fn()
    const printManifestV2 = jest.fn()
    wrapper.vm.refs = {
      printCargo: {
        printManifestV2: () => printManifestV2(),
        printData: () => printData()
      }
    }
    const actionGroups = (item: any) => wrapper.vm.actionGroupOptions(item)
    const itemCargo = {
      cargoType: "plane",
      destinationCityCode: "CGK"
    }
    actionGroups(itemCargo)[0].clickFunction()
    expect(printManifestV2).toHaveBeenCalled()

    actionGroups(itemCargo)[1].clickFunction()
    expect(printData).toHaveBeenCalled()

    itemCargo.cargoType = "truck"
    actionGroups(itemCargo)[2].clickFunction()
    expect(getDownloadData).toHaveBeenCalled()

    itemCargo.cargoType = "plane"
    itemCargo.destinationCityCode = "BTH"
    actionGroups(itemCargo)[3].clickFunction()
    expect(printAWBLionCargo).toHaveBeenCalled()

    actionGroups(itemCargo)[4].clickFunction()
    expect(getDownloadData).toHaveBeenCalled()
  })

  test("should test action on table sti-dest", async () => {
    StiDestController.getStiDestManifestDetail = jest.fn().mockResolvedValue(false)
    const actionButton = wrapper.vm.columnsSTIDest[wrapper.vm.columnsSTIDest.length -1].styleButton({stiDestId: 12})
    actionButton.clickFunction()
    await actionButton.groupOptions[0].clickFunction()
    expect(getStiDestManifestDetail).toHaveBeenCalled()

    await actionButton.groupOptions[1].clickFunction()
    expect(getStiDestManifestDetail).toHaveBeenCalled()

    await actionButton.groupOptions[2].clickFunction()
    expect(downloadStiDest).toHaveBeenCalled()
  })
  test("on formatValueNumber", () => {
    expect(wrapper.vm.formatValueNumber(22.3)).toBe("22,30");
    expect(wrapper.vm.formatValueNumber(44.00)).toBe("44");
    expect(wrapper.vm.formatValueNumber(12.456)).toBe("12,46");
  });
});
