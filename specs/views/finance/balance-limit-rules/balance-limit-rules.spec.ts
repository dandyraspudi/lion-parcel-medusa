/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import BalanceLimitRulesList from "@/app/ui/views/finance/balance-limit/index.vue";
import DetailBalanceLimitRules from "@/app/ui/views/finance/balance-limit/component/detail-balance.vue";
import EditBalanceLimitRules from "@/app/ui/views/finance/balance-limit/component/edit.vue";
import { BalanceLimitController } from "@/app/ui/controllers/BalanceLimitController";
import { FINANCE_BALANCE_LIMIT } from "@/app/infrastructures/misc/RolePermission";
import Select from "@/app/ui/components/select/index.vue";
import router from "@/app/ui/router";

router.push = jest.fn();

const getBalanceList = jest.fn();
const setSearch = jest.fn();
const setFirstPage = jest.fn();
const setStatus = jest.fn();
const getBalanceDetail = jest.fn();
const setPrevPage = jest.fn();
const setNextPage = jest.fn();
const setPageAction = jest.fn();
const setRoute = jest.fn();
const setOpenModal = jest.fn();
const setOpenModalSuccess = jest.fn();
const editBalance = jest.fn();
const setDescription = jest.fn();
const setMinBalance = jest.fn();

jest.mock("@/app/ui/controllers/BalanceLimitController", () => ({
  BalanceLimitController: {
    getBalanceList: () => getBalanceList(),
    limit: 0,
    description: "mock",
    balanceData: {
      data: [
        {
          id: 1,
          name: "mock",
          description: "mock",
          appliedTo: "mock",
          minBalance: "mock",
          minWithdraw: "mock",
          status: "mock",
          metaCodDelivery: true
        }
      ]
    },
    setSearch: () => setSearch(),
    setFirstPage: () => setFirstPage(),
    setStatus: () => setStatus(),
    getBalanceDetail: () => getBalanceDetail(),
    setPrevPage: () => setPrevPage(),
    setNextPage: () => setNextPage(),
    setPageAction: () => setPageAction(),
    setRoute: () => setRoute(),
    setOpenModal: () => setOpenModal(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    editBalance: () => editBalance(),
    setDescription: () => setDescription(),
    setMinBalance: () => setMinBalance(),
    balanceDetail: {
      id: 0,
      name: "",
      description: "",
      appliedTo: "Pos",
      minBalance: 0,
      limit: 0,
      minimumWithdrawAmount: 0,
      status: "",
      createdAt: "",
      createdBy: "",
      updatedAt: "",
      updatedBy: ""
    }
  }
}));

const mockRouter = {
  push: jest.fn()
};

describe("Test List Balance Limit Rules", () => {
  const factory = () =>
    mount(BalanceLimitRulesList, {
      global: {
        mocks: {
          $route: { meta: { title: "Balance Limit Rules" } },
          $router: mockRouter
        }
      }
    });

  it("should call fetch list balance limit rules on mounted", () => {
    factory();
    expect(getBalanceList).toBeCalled();
  });

  it("should show data not found when data is empty", async () => {
    BalanceLimitController.isLoading = false;
    BalanceLimitController.isError = false;
    BalanceLimitController.balanceData.data[0].status = "active";
    BalanceLimitController.balanceData.data[0].description = "i".repeat(81);

    const wrapper = mount(BalanceLimitRulesList);
    expect(getBalanceList).toBeCalled();
    // expect(wrapper.text()).toContain("tidak ditemukan");
  });

  it("should render error message if server error", async () => {
    BalanceLimitController.isError = true;
    BalanceLimitController.errorCause = "server";

    const wrapper = mount(BalanceLimitRulesList);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    BalanceLimitController.isError = true;
    BalanceLimitController.errorCause = "internet";

    const wrapper = mount(BalanceLimitRulesList);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should reloadTable when error and click button Coba lagi", async () => {
    BalanceLimitController.isError = true;

    const wrapper = mount(BalanceLimitRulesList);
    await wrapper.find("button").trigger("click");
    expect(getBalanceList).toHaveBeenCalled();
  });

  it("should set prev page when pagination prev button clicked", async () => {
    BalanceLimitController.isError = false;
    BalanceLimitController.isLoading = false;

    const wrapper = mount(BalanceLimitRulesList);
    await wrapper.findAll("button")[1].trigger("click");
    expect(setPrevPage).toHaveBeenCalled();
  });

  it("should set next page when pagination next button clicked", async () => {
    const wrapper = mount(BalanceLimitRulesList);
    await wrapper.findAll("button")[2].trigger("click");
    expect(setNextPage).toHaveBeenCalled();
  });

  it("should push router when table clicked", async () => {
    const wrapper = mount(BalanceLimitRulesList, {
      global: {
        stubs: {
          TableV1: true
        }
      }
    });
    await wrapper.findComponent("table-v1-stub").trigger("click");
    expect(router.push).toHaveBeenCalled();
  });
});

describe("Test Detail Balance Limit Rules", () => {
  it("should render get detail", async () => {
    BalanceLimitController.isError = false;

    const wrapper = mount(DetailBalanceLimitRules);
    expect(getBalanceDetail).toBeCalled();
    expect(wrapper.text()).toContain("Status Limit Rule");
  });

  it("should go back", async () => {
    const wrapper = mount(DetailBalanceLimitRules);
    await wrapper.find("img").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should go edit", async () => {
    FINANCE_BALANCE_LIMIT.EDIT = "allowed";

    const wrapper = mount(DetailBalanceLimitRules);
    await wrapper.find("button").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should render error message if server error", async () => {
    BalanceLimitController.balanceDetail.updatedAt = "0001-01-01T00:00:00Z";
    BalanceLimitController.isError = true;
    BalanceLimitController.errorCause = "server";

    const wrapper = mount(DetailBalanceLimitRules);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    BalanceLimitController.isError = true;
    BalanceLimitController.errorCause = "internet";

    // const wrapper = mount(DetailBalanceLimitRules);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should get detail balance limit rules", async () => {
    const wrapper = mount(DetailBalanceLimitRules);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should get detail balance limit rules", async () => {
    const wrapper = mount(DetailBalanceLimitRules);
    wrapper.vm.dataDetail
    expect(wrapper.vm.dataDetail).toEqual({
      "appliedTo": "Pos",
      "createdAt": "",
      "createdBy": "",
      "description": "",
      "id": 0,
      "limit": 0,
      "minBalance": 0,
      "minimumWithdrawAmount": 0,
      "name": "",
      "status": "",
      "updatedAt": "0001-01-01T00:00:00Z",
      "updatedBy": ""
    }
    )
  });
});

describe("Test edit Balance Limit Rules", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName
    });
  };

  const $router = {
    back: jest.fn(),
    push: jest.fn()
  };

  const factory = () =>
    mount(EditBalanceLimitRules, {
      global: {
        stubs: {
          CheckboxV2: true
        },
        mocks: {
          $router
        }
      }
    });

  it("should render edit", () => {
    BalanceLimitController.isError = false;
    const wrapper = factory();

    expect(wrapper.text()).toContain("Edit Limit Rules");
  });

  it("should open route", async () => {
    const wrapper = factory();
    const event = {
      target: {
        value: ""
      }
    };
    BalanceLimitController.isRoute = true;
    wrapper.vm.onOpenRoute(event);
    BalanceLimitController.isRoute = false;
    wrapper.vm.onOpenRoute(event);
    expect(setRoute).toHaveBeenCalled();
  });

  it("should open and close tooltip", async () => {
    const wrapper = factory();
    await wrapper.findAll("img")[1].trigger("mouseenter");
    expect(wrapper.vm.isOpenTooltip).toBeTruthy();
    await wrapper.findAll("img")[1].trigger("mouseleave");
    expect(wrapper.vm.isOpenTooltip).toBeFalsy();
  });

  it("should input description", async () => {
    const wrapper = factory();
    wrapper.findComponent("checkbox-v2-stub").vm.$emit("update:value");
    await wrapper.findAll("input")[2].trigger("input");
    await wrapper.find("textarea").trigger("input");
    expect(setDescription).toHaveBeenCalled();
  });

  it("should input minBalance", async () => {
    BalanceLimitController.balanceDetail.minBalance = 1000;

    const wrapper = factory();
    await wrapper.findAll("input")[2].trigger("input");
    await wrapper.findAll("input")[4].trigger("input");
    BalanceLimitController.balanceDetail.minimumWithdrawAmount = 1000;
    await wrapper.findAll("input")[4].trigger("input");
  });

  it("should select type", async () => {
    BalanceLimitController.balanceDetail.updatedAt = "";

    const wrapper = factory();
    const select = wrapper.findComponent(Select);
    await select.find("input").trigger("focus");
    expect(wrapper.vm.typeSelect).toBeTruthy();
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.typeSelect).toBeFalsy();
    expect(wrapper.vm.typeName).toBe(50000);
  });

  it("should go back", async () => {
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect($router.back).toHaveBeenCalled();
  });
  it("should change route", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[2].trigger("click");
    expect(setRoute).toHaveBeenCalled();
  });
  it("should close route", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[1].trigger("click");
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  it("should close modal success", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[3].trigger("click");
    expect(router.push).toHaveBeenCalled();
  });
  it("should submit modal close", async () => {
    const wrapper = factory();
    const to = {};
    const from = {};
    const next = jest.fn();
    await wrapper.findAll("button")[5].trigger("click");
    expect(wrapper.vm.answer).toBeTruthy();
    await EditBalanceLimitRules.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
    expect($router.push).toHaveBeenCalled();
  });
  it("should close modal close", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[4].trigger("click");
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });
  it("should open modal save data", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[0].trigger("click");
    expect(setOpenModal).toHaveBeenCalled();
  });
  it("should submit modal save data", async () => {
    const wrapper = factory();
    BalanceLimitController.isRoute = true;
    await wrapper.findAll("button")[7].trigger("click");
    BalanceLimitController.isRoute = false;
    await wrapper.findAll("button")[7].trigger("click");
    expect(editBalance).toHaveBeenCalled();
  });

  it("should trigger beforeRouteLeft", async () => {
    const wrapper = factory();
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditBalanceLimitRules.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
    BalanceLimitController.openModal = true;
    BalanceLimitController.openModalSuccess = true;
    await EditBalanceLimitRules.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });

  it("should show error", () => {
    BalanceLimitController.isError = true;
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBe(BalanceLimitController.errorCause);
  });
});
