/* eslint-disable @typescript-eslint/camelcase */
import { mount, VueWrapper } from "@vue/test-utils";
import Detail from "@/app/ui/views/custom-process/component/detail.vue";
import Print from "@/app/ui/views/custom-process/modules/print.vue";
import { getDetailCustomProcess } from "./../../mocks/controllers/custom-process-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import {
  DetailCustomProcess,
  STT,
  Pieces
} from "@/domain/entities/CustomProcess";
import {
  AccountEntities,
  AccountTypeDetail,
  FeatureFlagDetail
} from "@/domain/entities/Account";

const $route: any = {
  params: {
    id: 1
  },
  meta: {
    "parent-path": "/custom-process"
  },
  matched: [
    {
      path: "/custom-process"
    }
  ]
};

AccountController.accountData = new AccountEntities({
  account_type: "partner",
  account_type_detail: new AccountTypeDetail({
    type: "console"
  })
});
CustomProcessController.detailCustomProcess = new DetailCustomProcess({
  customProcessPartnerName: "MOCK",
  customProcessPartnerType: "MOCK",
  customProcessCreatedBy: "MOCK",
  customProcessCreatedName: "MOCK",
  customProcessCreatedAt: "MOCK",
  customProcessLatestStatus: "REROUTE",
  customProcessTotalStt: 1,
  customProcessTotalPiece: 1,
  customProcessTotalGrossWeight: 1,
  customProcessTotalVolumeWeight: 1,
  customProcessTotalChargeableWeight: 1,
  stt: [
    new STT({
      sttId: 1,
      remarks: "MOCK",
      sttNo: "MOCK",
      sttReplacementNo: "MOCK",
      productType: "MOCK",
      totalPieces: 1,
      destinationCityId: "MOCK",
      destinationCityName: "MOCK",
      originCityId: "MOCK",
      originCityName: "MOCK",
      woodPacking: "MOCK",
      commodityCode: "MOCK",
      commodityName: "MOCK",
      totalGrossWeight: 1,
      totalVolumeWeight: 1,
      chargeableWeight: 1,
      piece: [new Pieces(1, 1, 1, 1)],
      sttElexysNo: "MOCK"
    })
  ]
});

describe("Custom Status - Detail", () => {
  let wrapper: VueWrapper<any>;
  let printWrapper: VueWrapper<any>;
  const factory = () =>
    mount(Detail, {
      global: {
        mocks: {
          $route
        }
      }
    });
  const printFactory = () => mount(Print);

  beforeEach(() => {
    wrapper = factory();
    printWrapper = printFactory();
  });
  afterEach(() => {
    printWrapper.unmount();
    wrapper.unmount();
  });

  test("Should call get detail on mounted Console", () => {
    wrapper.vm.goBack();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.convertCreatedAt).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.isInternalOrCs).toBeDefined();
    expect(wrapper.vm.typeUser).toBeDefined();
    expect(wrapper.vm.partnerName).toBeDefined();
    expect(getDetailCustomProcess).toBeCalled();
  });

  test("Should call get detail on mounted Internal", () => {
    AccountController.accountData = new AccountEntities({
      account_type: "internal",
      featureFlag: [
        new FeatureFlagDetail({
          keyName: "stt-return-rts-rtshq",
          keyValue: true
        })
      ]
    });
    const wrapper = mount(Detail, {
      global: {
        mocks: {
          $route
        }
      }
    });
    wrapper.vm.goBack();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.convertCreatedAt).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.isInternalOrCs).toBeDefined();
    expect(wrapper.vm.typeUser).toBeDefined();
    expect(wrapper.vm.partnerName).toBeDefined();
    expect(getDetailCustomProcess).toBeCalled();
  });

  test("Should print manifest", () => {
    wrapper.vm.printManifest();
    expect(printWrapper.vm.dataProfile).toBeDefined();
    expect(printWrapper.vm.detailCustomProcess).toBeDefined();
    expect(printWrapper.vm.isInternal).toBeDefined();
    expect(printWrapper.vm.typeUser).toBeDefined();
    expect(printWrapper.vm.roleAccount).toBeDefined();
    printWrapper.vm.printManifest($route.params.id);
    expect(getDetailCustomProcess).toBeCalled();
  });

  test("role account", () => {
    // customer service
    CustomProcessController.dataProfile.account_type = "customer-service";
    wrapper = factory();
    printWrapper = printFactory();
    wrapper.vm.printManifest();
    expect(printWrapper.vm.roleAccount).toBe("internal");

    // internal
    CustomProcessController.dataProfile.account_type = "customer-service";
    wrapper = factory();
    printWrapper = printFactory();
    wrapper.vm.printManifest();
    expect(printWrapper.vm.roleAccount).toBe("internal");

    // partner
    CustomProcessController.dataProfile.account_type = "partner";
    CustomProcessController.dataProfile.account_type_detail.type = "console";
    wrapper = factory();
    printWrapper = printFactory();
    wrapper.vm.printManifest();
    expect(printWrapper.vm.roleAccount).toBe("console");

    // else
    CustomProcessController.dataProfile.account_type = "vendor";
    wrapper = factory();
    printWrapper = printFactory();
    wrapper.vm.printManifest();
    expect(printWrapper.vm.roleAccount).toBe("vendor");

    // empty
    CustomProcessController.dataProfile.account_type = "";
    wrapper = factory();
    printWrapper = printFactory();
    wrapper.vm.printManifest();
    expect(printWrapper.vm.roleAccount).toBe("");
  });
});
