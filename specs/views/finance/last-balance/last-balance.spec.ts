import LastBalance from "@/app/ui/views/finance/last-balance/index.vue";
import ListLastBalanceClient from "@/app/ui/views/finance/last-balance/client/index.vue";
import ListLastBalancePos from "@/app/ui/views/finance/last-balance/pos/index.vue";
import ListLastBalanceClientCOD from "@/app/ui/views/finance/last-balance/client-cod/index.vue";
import PageListLastBalance from "@/app/ui/views/finance/last-balance/components/page-list-last-balance.vue";
import { setFirstPage } from "../../../mocks/controllers/last-balance-controller";

import { mount } from "@vue/test-utils";
import { LastBalanceController } from "@/app/ui/controllers/LastBalanceController";
import { LastBalanceData } from "@/domain/entities/LastBalance";

describe("Test LastBalance index", () => {
  const wrapper = mount(LastBalance);

  it("should render LastBalance index", () => {
    expect(wrapper).toBeDefined();
  });

  it("should change tab when button tab clicked", async () => {
    await wrapper.find("button").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });
});

describe("Test List Last Balance POS", () => {
  const wrapper = mount(ListLastBalancePos);

  it("should render List Last Balance POS", () => {
    expect(wrapper).toBeDefined();
  });

  it("format balance", () => {
    expect(
      wrapper.vm.formatBalanceStyle(
        new LastBalanceData({
          lastBalance: 1500,
          currency: "IDR"
        })
      )
    ).toBe(
      '<span class="overflow-ellipsis text-green-lp-100"> + Rp1.500</span>'
    );
    expect(
      wrapper.vm.formatBalanceStyle(
        new LastBalanceData({
          lastBalance: -1500,
          currency: "IDR"
        })
      )
    ).toBe('<span class="overflow-ellipsis text-red-lp-750"> - Rp1.500</span>');
  });
});

describe("Test List Last Balance Client", () => {
  const wrapper = mount(ListLastBalanceClient);

  it("should render List Last Balance Client", () => {
    expect(wrapper).toBeDefined();
  });
});

describe("Test List Last Balance Client COD", () => {
  const wrapper = mount(ListLastBalanceClientCOD);

  it("should render List Last Balance Client COD", () => {
    expect(wrapper).toBeDefined();
  });
});

describe("Test Page List Last Balance", () => {
  const wrapper = mount(PageListLastBalance);

  it("should render Page List Last Balance", () => {
    expect(wrapper).toBeDefined();
  });

  it("should search last balance", async () => {
    const inputSearch = wrapper.find("input");
    await inputSearch.trigger("input");
    expect(setFirstPage).toHaveBeenCalled();
  });

  it("should clear search", async () => {
    await wrapper.find(".absolute").trigger("click");
    expect(setFirstPage).toHaveBeenCalled();
  });

  it("should show error message when data is empty", async () => {
    LastBalanceController.lastBalanceList.data = [];
    const wrapper = mount(PageListLastBalance);
    expect(wrapper.text()).toContain("Tidak Ada Saldo Terakhir");
  });
});
