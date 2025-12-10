import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import beneficiaryAccountManagement from "@/app/ui/views/beneficiary-account-management/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import ModalCreateBeneficiaryAccount from "@/app/ui/views/beneficiary-account-management/component/modal-create-beneficiary-account.vue";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { PartnerBank } from "@/domain/entities/Partner";

import { getListPartnerBank } from "../../mocks/controllers/partner-controller";
import {
  createBeneficiaryAccount,
  deleteBeneficiaryAccount,
} from "../../mocks/controllers/beneficiary-account-controller";
describe("Test List Beneficiary Account Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(beneficiaryAccountManagement);
    BeneficiaryAccountController.beneficiaryAccountList = [
      {
        beneficiaryBankName: "MOCK",
        beneficiaryAccountNumber: "MOCK",
        beneficiaryAccountName: "MOCK",
      },
    ];
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("on delete beneficiary account", () => {
    wrapper.vm.deleteBeneficiaryAccount();
    expect(deleteBeneficiaryAccount).toBeCalled();
  });
  test("on open modal create beneficiary account", () => {
    wrapper.vm.openModalCreateBeneficiaryAccount();
    expect(wrapper.vm.openModalCreateBeneficiaryAccount).toBeTruthy();
  });
});

describe("Test component modal-create-beneficiary-account", () => {
  PartnerController.partnerBank = [new PartnerBank()];
  let wrapper: VueWrapper<any>;
  const factory = () => mount(ModalCreateBeneficiaryAccount);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render modal create beneficiary account", () => {
    expect(getListPartnerBank).toHaveBeenCalled();
  });

  it("should open, close and select bank", () => {
    wrapper.vm.onOpenSelectBank();
    expect(wrapper.vm.isOpenBank).toBeTruthy();
    wrapper.vm.onSelectBank("mock", "mockBank");
    expect(wrapper.vm.isOpenBank).toBeFalsy();
    expect(wrapper.vm.form.beneficiaryBankName).toEqual("mockBank");
  });

  it("should format rekening", () => {
    expect(wrapper.vm.formatRekening("abc123")).toEqual("123");
  });

  it("should save beneficiary account", () => {
    wrapper.vm.saveBeneficiaryAccount();
    wrapper.vm.form = {
      beneficiaryBankName: "mockBank",
      beneficiaryAccountName: "mockName",
      beneficiaryAccountNumber: "mockNumber",
    };
    wrapper.vm.saveBeneficiaryAccount();
    expect(createBeneficiaryAccount);
    expect(wrapper.emitted()["update:modelValue"]).toBeTruthy();
  });
});

