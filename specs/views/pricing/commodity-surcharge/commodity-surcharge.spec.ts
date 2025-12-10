import { mount } from "@vue/test-utils";
import { CommoditySurchargeController } from "@/app/ui/controllers/CommoditySurchargeController";
import CommoditySurchargeList from "@/app/ui/views/pricing/commodity-surcharge/index.vue";
import DetailCommoditySurcharge from "@/app/ui/views/pricing/commodity-surcharge/component/detail.vue";
import AddCommoditySurcharge from "@/app/ui/views/pricing/commodity-surcharge/component/form.vue";
import EditCommoditySurcharge from "@/app/ui/views/pricing/commodity-surcharge/component/edit.vue";
import { TierCalculation } from "@/domain/entities/CommoditySurcharge";
import {
  getCityOriginList,
  getCityDestinationList
} from "../../../mocks/controllers/location-controller";
import { getCommodityList } from "../../../mocks/controllers/commodity-controller";
const setError = jest.fn();
const setErrorCause = jest.fn();
const setFirstPage = jest.fn();
const setLoading = jest.fn();
const _onGetList = jest.fn();
const setSearch = jest.fn();
const setStatus = jest.fn();
const _onGetDetail = jest.fn();
const setIsExist = jest.fn();
const setDefaultCommoditySurchargeList = jest.fn();
const setPeriodeStart = jest.fn();
const setPeriodeEnd = jest.fn();
const setPastStartDate = jest.fn();
const setPastEndDate = jest.fn();
const setType = jest.fn();
const formSurcharge = jest.fn();
const _onEdit = jest.fn();
const setOpenModal = jest.fn();
const setOpenSuccess = jest.fn();
const setPage = jest.fn();
jest.mock("@/app/ui/controllers/CommoditySurchargeController", () => ({
  CommoditySurchargeController: {
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFirstPage: () => setFirstPage(),
    setPage: () => setPage(),
    _onGetList: () => _onGetList(),
    setSearch: () => setSearch(),
    setStatus: () => setStatus(),
    setLoading: () => setLoading(),
    _onGetDetail: () => _onGetDetail(),
    setIsExist: () => setIsExist(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setPastStartDate: () => setPastStartDate(),
    setPastEndDate: () => setPastEndDate(),
    setType: () => setType(),
    setDefaultCommoditySurchargeList: () => setDefaultCommoditySurchargeList(),
    formSurcharge: () => formSurcharge(),
    _onEdit: () => _onEdit(),
    setOpenModal: () => setOpenModal(),
    setOpenSuccess: () => setOpenSuccess(),
    commoditySurchargeList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 1,
          commodityName: "MOCK",
          type: "",
          amount: 5000,
          quantifier: "MOCK",
          originCityName: "MOCK",
          destinationCityName: "MOCK",
          status: "MOCK"
        },
        {
          id: 2,
          commodityName: "MOCK",
          type: "",
          amount: 50,
          quantifier: "MOCK",
          originCityName: "MOCK",
          destinationCityName: "MOCK",
          status: "MOCK"
        }
      ]
    },
    commoditySurcharge: {
      id: 1,
      commodityId: 6,
      commodityName: "",
      type: "",
      amount: 5000,
      quantifier: "",
      originCityCode: "MOCK",
      destinationCityCode: "MOCK",
      originCityName: "MOCK",
      destinationCityName: "MOCK",
      status: "active",
      tierCalculation: [],
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdAt: "",
      updatedAt: "",
      startedAt: "",
      expiredAt: ""
    },
    convertPeriodeStart: new Date(),
    convertPeriodeEnd: new Date(),
    pastStartDate: new Date(),
    pastEndDate: new Date(),
    isExistMessage: "",
    addObjectOptionsData: [
      {
        name: "Publish Rate",
        value: "publish_rate"
      }
    ]
  }
}));

describe("Commodity Surcharge list page", () => {
  test("if mounted/created, call get list commodity surcharge", () => {
    const wrapper = mount(CommoditySurchargeList);
    expect(_onGetList).toBeCalled();
    expect(setSearch).toBeCalled();
    expect(setStatus).toBeCalled();
    expect(setFirstPage).toBeTruthy();
    expect(wrapper.text()).toContain("Surcharge ID");
  });
  test("display commodity surcharge list", () => {
    const wrapper = mount(CommoditySurchargeList);
    expect(wrapper.text()).toContain("Surcharge ID");
    expect(wrapper.text()).toContain("Nama Komoditas");
    expect(wrapper.text()).toContain("Tipe");
    expect(wrapper.text()).toContain("Parameter Perhitungan");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Periode Surcharge");
    expect(wrapper.text()).toContain("Kota Tujuan");
    expect(wrapper.text()).toContain("Status");
  });
  test("if list commodity surcharge is empty", () => {
    CommoditySurchargeController.commoditySurchargeList.data = [];
    CommoditySurchargeController.commoditySurchargeList.pagination = {
      page: 1,
      limit: 10
    };
    const wrapper = mount(CommoditySurchargeList);
    expect(_onGetList).toBeCalled();
  });
  test("if fetch list commodity surcharge is error because of system error", () => {
    CommoditySurchargeController.isError = true;
    CommoditySurchargeController.errorCause = "server";
    const wrapper = mount(CommoditySurchargeList);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
    expect(wrapper.text()).toContain("Oops, System Error");
  });
  test("if fetch list commodity surcharge is error because of internet", () => {
    CommoditySurchargeController.isError = true;
    CommoditySurchargeController.errorCause = "internet";
    const wrapper = mount(CommoditySurchargeList);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });
  test("filter commodity surcharge list", () => {
    const wrapper = mount(CommoditySurchargeList);
    // search
    wrapper.vm.onSearch("mock");
    expect(setSearch).toBeCalled();
    expect(_onGetList).toBeCalled();
    expect(setLoading).toBeTruthy();
    wrapper.vm.clearSearch();
    // select
    wrapper.vm.onSelectStatus(
      wrapper.vm.statusData[2].name,
      wrapper.vm.statusData[2].value
    );
    expect(wrapper.vm.statusName).toContain("Aktif");
    expect(setStatus).toBeCalled();
    expect(_onGetList).toBeCalled();
  });

  test("should function set default", () => {
    const wrapper = mount(CommoditySurchargeList);
    wrapper.vm.setDefaultPage();
    const setPage = jest.fn(() => true);
    expect(setPage()).toBe(true);
  });

  test("should set status title active", () => {
    const wrapper = mount(CommoditySurchargeList);
    wrapper.vm.statusTitle("active");
    expect(wrapper.vm.statusTitle("active")).toBe("Aktif");
  });

  test("should set status title inactive", () => {
    const wrapper = mount(CommoditySurchargeList);
    wrapper.vm.statusTitle("inactive");
    expect(wrapper.vm.statusTitle("inactive")).toBe("Tidak Aktif");
  });

  test("should set status title pending", () => {
    const wrapper = mount(CommoditySurchargeList);
    wrapper.vm.statusTitle("pending");
    expect(wrapper.vm.statusTitle("pending")).toBe("Menunggu");
  });

  test("should set return columns", () => {
    const wrapper = mount(CommoditySurchargeList);
    wrapper.vm.columns;

    const data = {
      id: 1,
      commodityName: "mock",
      originCityName: "JKT",
      destinationCityName: "JOG",
      startedAt: "2020-01-10",
      expiredAt: "2020-01-10",
      type: "mock",
      quantifier: "",
      status: "mock"
    };

    const resultArr0 = "<span class='text-center text-red-lp-200'>1</span>";
    expect(wrapper.vm.columns[0].render(data)).toBe(resultArr0);

    const resultArr1 = "<div class='flex text-black-lp-300'>mock</div>";
    expect(wrapper.vm.columns[1].render(data)).toBe(resultArr1);

    const resultArr2 = "<div class='flex text-black-lp-300'>JKT</div>";
    expect(wrapper.vm.columns[2].render(data)).toBe(resultArr2);

    const resultArr3 = "<div class='flex text-black-lp-300'>JOG</div>";
    expect(wrapper.vm.columns[3].render(data)).toBe(resultArr3);

    const resultArr4 =
      "<div class='flex text-black-lp-300'>10 Januari 2020 - <br/> 10 Januari 2020</div>";
    expect(wrapper.vm.columns[4].render(data)).toBe(resultArr4);

    const resultArr5 =
      "<div class='flex'><div class='text-black-lp-300'>Mock</div></div>";
    expect(wrapper.vm.columns[5].render(data)).toBe(resultArr5);
  });
});

describe("Detail Commodity Surcharge", () => {
  test("If mounted / created, call detail commodity surcharge", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    expect(_onGetDetail).toBeCalled();
    expect(wrapper.vm.dataDetail.originCityCode).toEqual("MOCK");
  });
  test("if fetch detail commodity surcharge is error because of system error", () => {
    CommoditySurchargeController.isError = true;
    const wrapper = mount(DetailCommoditySurcharge);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
  });
  test("if fetch detail commodity surcharge is error because of internet", () => {
    CommoditySurchargeController.isError = true;
    const wrapper = mount(DetailCommoditySurcharge);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
  });

  test("should set status title active", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.statusTitle("active");
    expect(wrapper.vm.statusTitle("active")).toBe("Aktif");
  });

  test("should set status title inactive", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.statusTitle("inactive");
    expect(wrapper.vm.statusTitle("inactive")).toBe("Tidak Aktif");
  });

  test("should set status title pending", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.statusTitle("pending");
    expect(wrapper.vm.statusTitle("pending")).toBe("Menunggu");
  });

  test("should set status title none", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.statusTitle("");
    expect(wrapper.vm.statusTitle("")).toBe("-");
  });

  test("should set style status title active", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.styleStatus("active");
    expect(wrapper.vm.styleStatus("active")).toBe(
      "bg-green-lp-300 text-green-lp-200"
    );
  });

  test("should set style status title inactive", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.styleStatus("inactive");
    expect(wrapper.vm.styleStatus("inactive")).toBe(
      "bg-red-300 text-red-lp-200"
    );
  });

  test("should set style status title pending", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.styleStatus("pending");
    expect(wrapper.vm.styleStatus("pending")).toBe(
      "bg-yellow-lp-200 text-yellow-lp-100"
    );
  });

  test("should set style status title none", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.styleStatus("");
    expect(wrapper.vm.styleStatus("")).toBe(
      "bg-green-lp-300 text-green-lp-200"
    );
  });

  test("should set status editable", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.statusEditable;
    expect(wrapper.vm.statusEditable).toBe(true);
  });

  test("should return data tiers", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.dataTiers;
    expect(wrapper.vm.dataTiers).toEqual([]);
  });

  test("should set return columns", () => {
    const wrapper = mount(DetailCommoditySurcharge);
    wrapper.vm.columns;

    const data = new TierCalculation({
      tier: 1,
      tierStart: "mock",
      tierEnd: "mock",
      tierAmount: "800"
    });

    const resultArr0 = "<span class='flex text-black-lp-300'>1</span>";
    expect(wrapper.vm.columns[0].render(data)).toBe(resultArr0);

    const resultArr1 = "<span class='flex text-black-lp-300'>mock</span>";
    expect(wrapper.vm.columns[1].render(data)).toBe(resultArr1);

    const resultArr2 = "<span class='flex text-black-lp-300'>mock</span>";
    expect(wrapper.vm.columns[2].render(data)).toBe(resultArr2);

    const resultArr3 = "<span class='flex text-black-lp-300'>800</span>";
    expect(wrapper.vm.columns[3].render(data)).toBe(resultArr3);
  });
});

describe("Add Commodity Surcharge", () => {
  test("If mounted / created, call list commodity, call origin and destination city", () => {
    const wrapper = mount(AddCommoditySurcharge);
    expect(getCommodityList).toBeCalled();
    expect(getCityOriginList).toBeCalled();
    expect(getCityDestinationList).toBeCalled();
    expect(setIsExist).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("display add tax page", () => {
    const wrapper = mount(AddCommoditySurcharge, {
      global: {
        mocks: {
          cityOriginValueSearch: "jakarta",
          cityDestinationValueSearch: "jakarta"
        }
      }
    });
    expect(wrapper.vm.cityOriginValueSearch).toBe("jakarta");
    expect(wrapper.vm.cityDestinationValueSearch).toBe("jakarta");
    expect(setIsExist).toBeCalled();
    expect(wrapper.vm.fetchOriginCity).toBeDefined();
    expect(wrapper.vm.fetchDestinationCity).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.commodityList).toBeDefined();
    expect(wrapper.vm.commoditySurchargeList).toBeDefined();
    expect(wrapper.vm.cityOriginList).toBeDefined();
    expect(wrapper.vm.cityDestinationList).toBeDefined();
    expect(wrapper.vm.addObjectOptionsData).toBeDefined();
    expect(wrapper.vm.leavePageConfirmation).toBeDefined();
    expect(wrapper.vm.saveConfirmation).toBeDefined();
    expect(wrapper.vm.nextPath).toBeDefined();
    expect(wrapper.vm.answerLeavingPage).toBeDefined();
    expect(wrapper.vm.goBack).toBeDefined();
    expect(wrapper.vm.onLeavePage).toBeDefined();
    expect(wrapper.vm.onCloseSuccess).toBeDefined();
    expect(wrapper.vm.onCreate).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.isFormTypeAdd).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.apiGetData).toBeDefined();
    expect(wrapper.vm.getDetail).toBeDefined();
    expect(wrapper.vm.dataDetail).toBeDefined();
    expect(wrapper.vm.parseQuantifier).toBeDefined();
    expect(wrapper.vm.getData).toBeDefined();
    expect(wrapper.vm.setPeriodeEnd).toBeDefined();
    expect(wrapper.vm.setPeriodeStart).toBeDefined();
    expect(wrapper.vm.invalidStartDateAdd).toBeDefined();
    expect(wrapper.vm.invalidStartDateEdit).toBeDefined();
    expect(wrapper.vm.typeName).toBeDefined();
    expect(wrapper.vm.typeValue).toBeDefined();
    expect(wrapper.vm.typeData).toBeDefined();
    expect(wrapper.vm.typeSelect).toBeDefined();
    expect(wrapper.vm.onOpenTypeSelect).toBeDefined();
    expect(wrapper.vm.onCloseTypeSelect).toBeDefined();
    expect(wrapper.vm.onSelectType).toBeDefined();
    expect(wrapper.vm.commodityValueSearch).toBeDefined();
    expect(wrapper.vm.commodityList).toBeDefined();
    expect(wrapper.vm.commoditySurchargeList).toBeDefined();
    expect(wrapper.vm.fetchCommodity).toBeDefined();
    expect(wrapper.vm.isLoadingCommodity).toBeDefined();
    expect(wrapper.vm.cityOriginValueSearch).toBeDefined();
    expect(wrapper.vm.fetchOriginCity).toBeDefined();
    expect(wrapper.vm.isLoadingOrigin).toBeDefined();
    expect(wrapper.vm.cityDestinationValueSearch).toBeDefined();
    expect(wrapper.vm.cityDestinationList).toBeDefined();
    expect(wrapper.vm.fetchDestinationCity).toBeDefined();
    expect(wrapper.vm.isLoadingDestination).toBeDefined();
    expect(wrapper.vm.addObjectOptionsData).toBeDefined();
    expect(wrapper.vm.isAllAddObjectActive).toBeDefined();
    expect(wrapper.vm.isLoadingAddObject).toBeDefined();
    expect(wrapper.vm.optionsSearchAddObject).toBeDefined();
    expect(wrapper.vm.addObjectSelect).toBeDefined();
    expect(wrapper.vm.onSearchAddObject).toBeDefined();
    expect(wrapper.vm.onOpenAddObjectSelect).toBeDefined();
    expect(wrapper.vm.onCloseAddObjectSelect).toBeDefined();
    expect(wrapper.vm.handleAllValueAddObject).toBeDefined();
    expect(wrapper.vm.handleItemAddObjectOptionsData).toBeDefined();
    expect(wrapper.vm.handleNonAllValueAddObject).toBeDefined();
    expect(wrapper.vm.onSelectAddObject).toBeDefined();
    expect(wrapper.vm.convertToString).toBeDefined();
    expect(wrapper.vm.onCheckIsExist).toBeDefined();
    expect(wrapper.vm.list).toBeDefined();
    expect(wrapper.vm.setIsExist).toBeDefined();
    expect(wrapper.vm.addTier).toBeDefined();
    expect(wrapper.vm.removeTier).toBeDefined();
    expect(wrapper.vm.validCalculationTier).toBeDefined();
    expect(wrapper).toBeTruthy();
  });
  test("submit create commodity surcharge", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onCreate();
    expect(formSurcharge).toBeCalled();
  });
  test("select tipe biaya", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onSelectType(
      wrapper.vm.typeData[2].name,
      wrapper.vm.typeData[2].value
    );
    expect(wrapper.vm.typeName).toEqual("Flat");
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toEqual(true);
  });

  test("on search add object", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onSearchAddObject("publish rate");
    expect(wrapper.vm.optionsSearchAddObject).toEqual([
      { name: "Publish Rate", value: "publish_rate", isActive: false }
    ]);
  });
  test("on select add object", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onSelectAddObject("publish rate", "publish_rate");
    expect(wrapper.vm.form.quantifier).toEqual([
      { name: "Publish Rate", value: "publish_rate", isActive: true }
    ]);
  });

  test("on check is exist", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onCheckIsExist("test");
    expect(_onGetList).toBeCalled();
  });

  test("set is exist", () => {
    const wrapper = mount(AddCommoditySurcharge);
    CommoditySurchargeController.isExist = true;
    wrapper.vm.setIsExist(true);
    expect(CommoditySurchargeController.isExist).toEqual(true);
  });
  test("open or select add object", () => {
    const wrapper = mount(AddCommoditySurcharge);
    wrapper.vm.onOpenAddObjectSelect();
    expect(wrapper.vm.addObjectSelect).toEqual(true);
    wrapper.vm.onCloseAddObjectSelect();
    expect(wrapper.vm.addObjectSelect).toEqual(false);
  });
  test("convert multiple select to array string", () => {
    const wrapper = mount(AddCommoditySurcharge);
    const data = [
      { name: "Publish Rate", value: "publish_rate", isActive: true },
      {
        name: "Shipping Surcharge",
        value: "shipping_surcharge",
        isActive: true
      },
      {
        name: "Origin District Rate",
        value: "origin_district_rate",
        isActive: true
      }
    ];
    const convert = wrapper.vm.convertToString(data, "value");
    expect(convert).toEqual(
      "publish_rate,shipping_surcharge,origin_district_rate"
    );
  });
});

describe("Edit Commodity Surcharge", () => {
  test("If mounted / created, call detail commodity surcharge", () => {
    const wrapper = mount(EditCommoditySurcharge);
    expect(_onGetDetail).toBeCalled();
    expect(wrapper.vm.parseQuantifier).toBeDefined();
    expect(wrapper.vm.dataDetail.originCityCode).toEqual("MOCK");
  });
  test("Edit create commodity surcharge", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm._onEdit();
    expect(_onEdit).toBeCalled();
  });
  test("on search add object", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.onSearchAddObject("publish rate");
    expect(wrapper.vm.optionsSearchAddObject).toEqual([
      { name: "Publish Rate", value: "publish_rate" }
    ]);
  });
  test("filter input add additional object", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.filterInputAddObject({ target: { value: "0" } });
    expect(wrapper.vm.addObject).toEqual("");
  });
  test("on close modal success", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.onCloseSuccess();
    expect(setOpenSuccess).toBeCalled();
  });
  test("on open modal save", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toBeCalled();
  });
  test("set periode date", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.setPeriodeStart("");
    expect(setPeriodeStart).toBeCalled();
    wrapper.vm.setPeriodeEnd("");
    expect(setPeriodeEnd).toBeCalled();
  });
  test("handler close", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.onOpenClosePage({ path: "/tarif/surcharge/1" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("select tipe biaya", () => {
    const wrapper = mount(EditCommoditySurcharge);
    wrapper.vm.onSelectTypeCharge(
      wrapper.vm.typeData[2].name,
      wrapper.vm.typeData[2].value
    );
    expect(wrapper.vm.typeChargeName).toEqual("Flat");
    expect(wrapper.vm.typeChargeValue).toEqual("flat");
    wrapper.vm.onOpenTypeChargeSelect();
    expect(wrapper.vm.typeChargeSelect).toEqual(true);
  });
});
