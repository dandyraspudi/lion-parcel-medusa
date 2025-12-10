import { VueWrapper, config, mount } from "@vue/test-utils";
import Form from "@/app/ui/views/route/service-delay/form/index.vue";
import { mockRouter } from "../../../mocks/general";
import { debounce } from "lodash";
import { getDistrictList } from "../../../mocks/controllers/location-controller";
import {
  ServiceDelayDetail,
  ServiceDelayErrorDetail
} from "@/domain/entities/ServiceDelay";
import {
  create,
  getDetail
} from "../../../mocks/controllers/service-delay-controller";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { DistrictData } from "@/domain/entities/Location";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

describe("Test Cargo Configuration Form Create", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Form, {
      global: {
        mocks: {
          ...config.global.mocks,
          $router: mockRouter,
          $route: {
            params: {
              id: undefined
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    expect(wrapper.vm.id).toEqual(NaN);
    expect(wrapper.vm.isEdit).toBeFalsy();
    expect(wrapper.vm.leavePageConfirmation).toBeFalsy();
    expect(wrapper.vm.saveConfirmation).toBeFalsy();
    expect(wrapper.vm.nextPath).toEqual("");
    expect(wrapper.vm.answerLeavingPage).toBeFalsy();
    expect(wrapper.vm.form).toMatchObject({
      name: ""
    });
    expect(wrapper.vm.error).toMatchObject({
      errorDistrict: true
    });
    expect(wrapper.vm.detailEntities).toMatchObject(
      new ResponsePayloadV2({
        data: []
      })
    );
    expect(wrapper.vm.detailData).toMatchObject([]);
    expect(wrapper.vm.isLoadingDistrict).toBeFalsy();
    expect(wrapper.vm.listDistrict.length).toEqual(0);

    expect(wrapper.vm.endDateAttributes.minDate).toEqual(
      config.global.mocks
        .$moment(new Date(new Date().setHours(0, 0, 0, 0)))
        .add("1", "days")
        .toDate()
    );

    wrapper.vm.form.startDate = "2023-04-23T00:00:00+07:00";
    expect(
      new Date(wrapper.vm.endDateAttributes.minDate).toISOString()
    ).toEqual("2023-04-22T17:00:00.000Z");
    wrapper.vm.form.startDate = "";
  });

  it("should open page confirmation when route left and not answerLeavingPage", async () => {
    Form.beforeRouteLeave.call(wrapper.vm, "to", "from", jest.fn());
    expect(wrapper.vm.leavePageConfirmation).toBeTruthy();
  });

  it("should leave page", () => {
    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    Form.beforeRouteLeave.call(wrapper.vm, "to", "from", jest.fn());

    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    Form.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      jest.fn()
    );
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    wrapper.vm.onLeavePage();
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // to route without process
    wrapper.vm.answerLeavingPage = true;
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    wrapper.vm.answerLeavingPage = false;

    // to login
    to.name = "login";
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    wrapper.vm.onCloseSuccess();
  });

  it("should run function", () => {
    wrapper.vm.fetchDetail();
    wrapper.vm.onChangeCity();
    expect(wrapper.vm.form.districtData.length).toEqual(0);

    debounce(getDistrictList, 250);

    wrapper.vm.formatDate(new Date().toString());
  });

  it("should process", () => {
    expect(wrapper.vm.isDisableForm).toBeTruthy();
    wrapper.vm.error = new ServiceDelayErrorDetail({
      errorCityCode: false,
      errorDistrict: false,
      errorName: false,
      errorRemarks: false,
      errorStartDate: false
    });
    expect(wrapper.vm.isDisableForm).toBeFalsy();

    wrapper.vm.onSave();
    expect(create).toHaveBeenCalled();
    wrapper.vm.onErrorDistricts([]);
    wrapper.vm.onErrorDistricts([{ district: { name: "test" } }]);
  });
});

describe("Test Cargo Configuration Form Edit", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Form, {
      global: {
        mocks: {
          ...config.global.mocks,
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    expect(wrapper.vm.id).toEqual(1);
    expect(getDetail).toHaveBeenCalled();

    expect(wrapper.vm.isEdit).toBeTruthy();
    expect(wrapper.vm.form).toMatchObject({
      name: ""
    });
    expect(wrapper.vm.error).toMatchObject({
      errorDistrict: true
    });
    expect(wrapper.vm.detailEntities).toMatchObject(
      new ResponsePayloadV2({
        data: new ServiceDelayDetail()
      })
    );
    expect(wrapper.vm.detailData).toMatchObject(new ServiceDelayDetail());
    expect(wrapper.vm.isLoadingDistrict).toBeFalsy();
    expect(wrapper.vm.listDistrict.length).toEqual(0);
    wrapper.vm.onRemoveDistrict(new DistrictData({ sddId: 1 }));

    wrapper.vm.form.startDate = "2023-04-23T00:00:00+07:00";
    expect(
      new Date(wrapper.vm.endDateAttributes.minDate).toISOString()
    ).toEqual("2023-04-22T17:00:00.000Z");
    wrapper.vm.form.startDate = "";
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    wrapper.vm.onLeavePage();
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // to route without process
    wrapper.vm.answerLeavingPage = true;
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    wrapper.vm.answerLeavingPage = false;

    // to login
    to.name = "login";
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    wrapper.vm.onCloseSuccess();
  });

  it("should run function", () => {
    wrapper.vm.fetchDetail();
    wrapper.vm.onChangeCity();
    expect(wrapper.vm.form.districtData.length).toEqual(0);

    wrapper.vm.fetchDistrict();
    debounce(getDistrictList, 250);
    expect(wrapper.vm.isLoadingDistrict).toBeFalsy();

    wrapper.vm.formatDate(new Date().toString());
  });

  it("should process", () => {
    expect(wrapper.vm.isDisableForm).toBeTruthy();
    wrapper.vm.error = new ServiceDelayErrorDetail({
      errorCityCode: false,
      errorDistrict: false,
      errorName: false,
      errorRemarks: false,
      errorStartDate: false
    });
    expect(wrapper.vm.isDisableForm).toBeFalsy();

    wrapper.vm.form.districtData = [
      new DistrictData({
        sddId: 0,
        code: "DJB234",
        name: "MOCK1",
        status: "ADD"
      }),
      new DistrictData({
        sddId: 0,
        code: "DJB436",
        name: "MOCK3",
        status: "ACTIVE"
      }),
      new DistrictData({
        sddId: 523,
        code: "DJB346",
        name: "MOCK4",
        status: "ACTIVE"
      })
    ];

    wrapper.vm.error.districtData = [
      new DistrictData({
        sddId: 3214,
        code: "DJB234",
        name: "MOCK1",
        status: "REMOVE"
      }),
      new DistrictData({
        sddId: 0,
        code: "DJB432",
        name: "MOCK2",
        status: "REMOVE"
      })
    ];
    expect(wrapper.vm.filterDistrictError.length).toBe(0);
    expect(
      wrapper.vm.mergeArrays(
        wrapper.vm.form.districtData,
        wrapper.vm.filterDistrictError
      ).length
    ).toBe(3);
    for (const item of wrapper.vm.mergeArrays(
      wrapper.vm.form.districtData,
      wrapper.vm.filterDistrictError
    )) {
      expect(item.status).toMatch(/ADD|ACTIVE/gi);
    }

    wrapper.vm.onSave();
    expect(create).toHaveBeenCalled();
  });
});
