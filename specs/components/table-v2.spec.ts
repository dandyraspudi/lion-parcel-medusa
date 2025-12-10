import { shallowMount, VueWrapper } from "@vue/test-utils";
import Table from "@/app/ui/components/table-v2/index.vue";

describe("Test Table V2 Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(Table, {
      props: {
        isDisabled: true,
        format: (e: any) => e
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render select group successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should emit request, set isSelectAll to false, set selectedCheckbox to empty array when call requestNewData", () => {
    wrapper.vm.requestNewData();
    expect(JSON.stringify(wrapper.emitted().request)).toBe(JSON.stringify([[]]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });

  test("should call requestNewData when call nextPage", () => {
    wrapper.vm.nextPage();
    expect(JSON.stringify(wrapper.emitted().request)).toBe(JSON.stringify([[]]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });

  test("should call requestNewData when call prevPage", () => {
    wrapper.vm.pagination.page = 2;
    wrapper.vm.prevPage();
    expect(JSON.stringify(wrapper.emitted().request)).toBe(JSON.stringify([[]]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });

  test("should set pagination page value and call requestNewData when call toPage", () => {
    wrapper.vm.toPage(2);
    expect(wrapper.vm.pagination.page).toBe(2);
    expect(JSON.stringify(wrapper.emitted().request)).toBe(JSON.stringify([[]]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });

  test("should set pagination page value and call requestNewData when call toPageV3", () => {
    wrapper.vm.toPageV3(2);
    expect(wrapper.vm.pagination.page).toBe(2);
    expect(JSON.stringify(wrapper.emitted().request)).toBe(JSON.stringify([[]]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });


  test("should set pagination page value when call toDirectPage", () => {
    wrapper.vm.toDirectPage(2);
    expect(wrapper.vm.pagination.page).toBe(2);
  });

  test("should set toggleMultiple value when call toggleMultiple", () => {
    wrapper.vm.toggleMultiple("", 1, "key");
    expect(wrapper.vm.columnKey).toBe("key");
  });

  test("should return correct getSizeTable value", () => {
    expect(wrapper.vm.getSizeTable()).toBe(0);
  });

  test("should return correct getWindowScreen value", () => {
    const getWindowScreen = window.screen.width;
    expect(wrapper.vm.getWindowScreen).toBe(getWindowScreen);
  });

  test("should return correct styleCustomLeftFreeze value", () => {
    const styleCustomLeftFreeze = 'false false margin-left: 12%;';
    expect(wrapper.vm.styleCustomLeftFreeze(1)).toBe(styleCustomLeftFreeze);
  });

  test("should return correct styleCustomRightFreeze value", () => {
    const styleCustomRightFreeze = 'right: 0px; false}';
    expect(wrapper.vm.styleCustomRightFreeze(1, [])).toBe(styleCustomRightFreeze);
  });

  test("should return correct emitSelectedCheckbox value", () => {
    expect(wrapper.vm.emitSelectedCheckbox).toBe("");
  });

  test("should call selectAllDebounce when call onSelectAll", () => {
    wrapper.vm.onSelectAll();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
  });

  test("should clear selectedCheckbox value and isSelectAll to false when call onClearCheckbox", () => {
    wrapper.vm.onClearCheckbox();
    expect(JSON.stringify(wrapper.vm.selectedCheckbox)).toBe(JSON.stringify([]));
    expect(wrapper.vm.isSelectAll).toBeFalsy();
  });

  test("should emit downloadResi when call onDownloadResi", () => {
    wrapper.vm.onDownloadResi();
    expect(JSON.stringify(wrapper.emitted().downloadResi)).toBe(JSON.stringify([[[]]]));
  });

  test("should emit downloadForm when call onDownloadForm", () => {
    wrapper.vm.onDownloadForm();
    expect(JSON.stringify(wrapper.emitted().downloadForm)).toBe(JSON.stringify([[[]]]));
  });

  test("should set scrollPosition value when call onScrollTableParent", () => {
    const scrollPosition = {
      target: {
        scrollLeft: 1
      }
    };
    wrapper.vm.onScrollTableParent(scrollPosition);
    expect(wrapper.vm.scrollPosition).toBe(1);
  });

  test("should return correct filteredCheckbox value", () => {
    expect(wrapper.vm.filteredCheckbox("item")).toBeTruthy();
  });

  test("should set searchValue when call onSearch", () => {
    wrapper.vm.onSearch("search");
    expect(wrapper.vm.searchValue).toBe("search");
  });

  test("should clear searchValue when call clearSearch", () => {
    wrapper.vm.clearSearch();
    expect(wrapper.vm.searchValue).toBe("");
  });

  test("should set selectedSorting value when call onSelectSorting", () => {
    const selectedSorting = {
      value: "asc",
      name: "Terlama"
    };
    wrapper.vm.onSelectSorting(selectedSorting);
    expect(JSON.stringify(wrapper.vm.selectedSorting)).toBe(JSON.stringify(selectedSorting));
  });

  test("should return correct renderedList value", () => {
    expect(JSON.stringify(wrapper.vm.renderedList)).toBe(JSON.stringify([]));
  });

  test("should return correct renderedList value when isHardPagination is true", () => {
    const wrapper = shallowMount(Table, {
      props: {
        isHardPagination: true
      }
    });
    expect(JSON.stringify(wrapper.vm.renderedList)).toBe(JSON.stringify([]));
  });

  test("should return correct renderedList value when hidePagination is true", () => {
    const wrapper = shallowMount(Table, {
      props: {
        hidePagination: true
      }
    });
    expect(JSON.stringify(wrapper.vm.renderedList)).toBe(JSON.stringify([]));
  });

  test("should return correct filteredCheckboxLength value when data is empty", () => {
    expect(wrapper.vm.filteredCheckboxLength).toBe(0);
  });

  test("should return correct filteredDataBySearch value when data is empty", () => {
    expect(JSON.stringify(wrapper.vm.filteredDataBySearch)).toBe(JSON.stringify([]));
  });

  test("should return correct filteredDataBySearch value when data is empty and selectedSorting value is desc", () => {
    wrapper.vm.selectedSorting = {
      value: "desc",
      name: "Terbaru"
    };
    expect(JSON.stringify(wrapper.vm.filteredDataBySearch)).toBe(JSON.stringify([]));
  });

  test("should return correct availablePage value when data is empty", () => {
    expect(wrapper.vm.availablePage).toBe(0);
  });

  test("should return correct firstOfTable when data is empty", () => {
    expect(wrapper.vm.firstOfTable).toBe(1);
  });

  test("should return correct lastOfTable value when data is empty", () => {
    expect(wrapper.vm.lastOfTable).toBe(0);
  });

  test("should set columnNameActive and isIndexActive value when call onHoverValue", () => {
    const name = "column";
    const index = 1;
    const event = new MouseEvent("click", { bubbles: true })
    wrapper.vm.onHoverValue(event, { name }, { reasonFailed: "Penerbangan JT-0774 telah melewati batas waktu maksimum booking" }, index);
    expect(wrapper.vm.columnNameActive).toBe(name);
    expect(wrapper.vm.isIndexActive).toBe(index);
    expect(wrapper.vm.toolTipStatus).toBeDefined();
  });

  test("onHoverValue", () => {
    wrapper.vm.onHoverValue(new MouseEvent("click"), { name: 'Alasan gagal', hideIconTooltip: true }, { reasonFailed: "Penerbangan JT-0774 telah melewati batas waktu maksimum booking" }, 4);
    expect(wrapper.vm.columnNameActive).toStrictEqual("Alasan gagal");
  });

  test("should return correct isDisableClickValue value", () => {
    expect(wrapper.vm.isDisableClickValue("", "", 0)).toBeFalsy();
  });

  test("should return set color style for custom checkbox", () => {
    let item = {
      isCargo: true,
      isRtcProcess: false,
      isAlreadyRTC: false
    }
    expect(wrapper.vm.onCheckCustomCheckbox(item)).toBe('grey');

    item = {
      isCargo: false,
      isRtcProcess: true,
      isAlreadyRTC: false
    }
    expect(wrapper.vm.onCheckCustomCheckbox(item)).toBe('yellow');

    item = {
      isCargo: false,
      isRtcProcess: false,
      isAlreadyRTC: true
    }
    expect(wrapper.vm.onCheckCustomCheckbox(item)).toBe('red');

    item = {
      isCargo: false,
      isRtcProcess: false,
      isAlreadyRTC: false
    }
    expect(wrapper.vm.onCheckCustomCheckbox(item)).toBe('empty');
  });

  test("should set hoverRowIndex value when call onHoverRow", () => {
    const wrapper = shallowMount(Table, {
      props: {
        ableToHoverPerRow: true
      }
    });
    wrapper.vm.onHoverRow("", 1);
    expect(wrapper.vm.hoverRowIndex).toBe(1);
  });

  test("should set hoverRowIndex value to -1 when call onLeaveHoverRow", () => {
    const wrapper = shallowMount(Table, {
      props: {
        ableToHoverPerRow: true
      }
    });
    wrapper.vm.onLeaveHoverRow("", 1);
    expect(wrapper.vm.hoverRowIndex).toBe(-1);
  });
});

test("should set hoverRowIndex value when call onHoverCustomCheckbox", () => {
  const wrapper = shallowMount(Table, {
    props: {
      customModelCheckbox: true
    }
  });
  wrapper.vm.onHoverCustomCheckbox("", 1, { isCargo: true, isAlreadyRTC: true, isAbleRTC: true });
  expect(wrapper.vm.hoverRowIndex).toBe(1);
});

test("should set hoverRowIndex value to -1 when call onLeaveHoverCustomCheckbox", () => {
  const wrapper = shallowMount(Table, {
    props: {
      customModelCheckbox: true
    }
  });
  wrapper.vm.onLeaveHoverCustomCheckbox("", 1);
  expect(wrapper.vm.hoverRowIndex).toBe(-1);
});

test("on update ready to cargo", () => {
  const wrapper = shallowMount(Table, {
    props: {
      customModelCheckbox: true,
      isHideHeadCheckbox: true,
      isCheckBox: true,
      customContentHeadCheckbox: true,
    }
  });
  wrapper.vm.onUpdateReadyToCargo({ "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true });
  expect(wrapper.vm.readyToProcess.length).toBe(1);
  //abort update
  wrapper.vm.onUpdateReadyToCargo({ "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false });
  expect(wrapper.vm.readyToProcess.length).toBe(0);
});

test("on update ready to delete", () => {
  const wrapper = shallowMount(Table, {
    props: {
      customModelCheckbox: true,
      isHideHeadCheckbox: true,
      isCheckBox: true,
      customContentHeadCheckbox: true,
    }
  });
  wrapper.vm.onUpdateReadyToDelete({ "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false, "isAlreadyRTC": false });
  expect(wrapper.vm.readyToDelete.length).toBe(1);
  // //abort update
  wrapper.vm.onUpdateReadyToDelete({ "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true, "isAlreadyRTC": true });
  expect(wrapper.vm.readyToDelete.length).toBe(0);
});

test("on message tooltip checkbox cargo", () => {
  const wrapper = shallowMount(Table, {
    props: {
      customModelCheckbox: true
    }
  });
  expect(wrapper.vm.messageTooltipCargo({ isCargo: false, isAlreadyRTC: true, isAbleRTC: true })).toStrictEqual("Telah Siap Dikargo")
  expect(wrapper.vm.messageTooltipCargo({ isCargo: false, isAlreadyRTC: false, isAbleRTC: false })).toStrictEqual("Pilih untuk proses ke Siap Dikargo")
});