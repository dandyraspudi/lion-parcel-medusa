import BalanceMinusPenalty from "@/app/ui/views/finance/balance-minus-penalty/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { getList } from "../../../mocks/controllers/balance-minus-penalty-controller";
import { mockRouter } from "../../../mocks/general";
import { OptionsClass } from "@/domain/entities/MainApp";
import { BalanceMinusPenaltyDetail } from "@/domain/entities/BalanceMinusPenalty";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";

describe("Minus balance fine list page", () => {
  let mockRoute: any = undefined;
  const factory = () =>
    mount(BalanceMinusPenalty, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute,
        },
      },
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should mounted minus balance fine", () => {
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.title).toBeUndefined();

    mockRoute = { meta: {} };
    wrapper = factory();
    expect(wrapper.vm.title).toBeUndefined();

    mockRoute = { meta: { title: "Denda Saldo Minus" } };
    wrapper = factory();
    expect(wrapper.vm.title).toEqual("Denda Saldo Minus");
  });

  test("should select filter status", () => {
    wrapper.vm.onSelectStatus(
      new OptionsClass({
        value: "active",
      })
    );
    expect(wrapper.vm.params.statusData.value).toEqual("active");
    expect(getList).toHaveBeenCalled();
  });

  test("should go to detail", () => {
    wrapper.vm.goToDetail(new BalanceMinusPenaltyDetail({ id: 55 }));
    expect(mockRouter.push).toHaveBeenCalled();
  });

  test("should test on error fetch list", async () => {
    BalanceMinusPenaltyController.getList = jest
      .fn()
      .mockRejectedValueOnce(new Error("internet"));
    await wrapper.vm.fetchList();
    expect(wrapper.vm.listData.message).toEqual("internet-error");
  });
});
