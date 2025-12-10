/* eslint-disable @typescript-eslint/camelcase */
import ManualSttGenerate from "@/app/ui/views/shipment/manual-stt/component/add.vue";
import { mount } from "@vue/test-utils";
import { SHIPMENT_STT_MANUAL } from "@/app/infrastructures/misc/RolePermission";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";

SHIPMENT_STT_MANUAL.CREATE = "allowed";
SHIPMENT_STT_MANUAL.DOWNLAOD = "allowed";
const _onAdd = jest.fn();
jest.mock("@/app/ui/controllers/ManualSTTController", () => ({
  ManualSTTController: {
    _onAdd: (val: any) => _onAdd(val),
    isLoadingAdd: false
  }
}));

afterEach(() => {
  jest.clearAllMocks();
});

describe("Test Manual STT Generate", () => {
  AccountController.accountData = new AccountEntities({
    account_id: 1,
    username: "fuad",
    name: "fuad",
    role_type: "pos",
    account_type: "partner",
    email: "fuad@gmail.com",
    phone_number: "0812124124",
    limit_rule_min_balance: 1,
    limit_rule_limit_border: 1,
    account_type_detail: new AccountTypeDetail({
      id: 1,
      type: "pos",
      partnerReferralCode: "XXX",
      company_name: "Pos Palmerah",
      code: "POS1"
    })
  });
  describe("Positive Case", () => {
    it("should enable button generate if form is valid", async () => {
      const wrapper = mount(ManualSttGenerate, {
        global: {
          mocks: {
            amountSTT: 10
          }
        }
      });
      const buttonGenerate = wrapper.find(".bg-red-lp-100");
      expect(buttonGenerate.exists()).toBe(true);
    });
    it("should call api if form vaid and button generate is clicked", async () => {
      const wrapper = mount(ManualSttGenerate, {
        global: {
          mocks: {
            amountSTT: 10
          }
        }
      });
      const buttonGenerate = wrapper.find(".bg-red-lp-100");
      expect(buttonGenerate.exists()).toBe(true);
      await buttonGenerate.trigger("click");
      expect(_onAdd).toHaveBeenCalled();
    });
  });

  describe("Negative Case", () => {
    it("should disable button generate if form is invalid", async () => {
      const wrapper = mount(ManualSttGenerate, {
        global: {
          mocks: {
            amountSTT: 0
          }
        }
      });
      const buttonGenerate = wrapper.find(".bg-red-lp-100");
      expect(buttonGenerate.exists()).toBe(false);
    });
    it("should not call api if form invaid and button generate is clicked", async () => {
      const wrapper = mount(ManualSttGenerate, {
        global: {
          mocks: {
            amountSTT: 0
          }
        }
      });
      const buttonGenerateDisabled = wrapper.find(".bg-gray-lp-600");
      expect(buttonGenerateDisabled.exists()).toBe(true);
      await buttonGenerateDisabled.trigger("click");
      expect(_onAdd).not.toHaveBeenCalled();
    });
  });
});
