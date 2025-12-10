import CargoConfigurationList from "@/app/ui/views/route/cargo-configuration/cargo-configuration-list/index.vue";
import { CargoConfigurationController } from "@/app/ui/controllers/CargoConfigurationController";
import Select from "@/app/ui/components/select/index.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { CARGO_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { Pagination } from "@/domain/entities/Pagination";
import SelectCity from "@/app/ui/components/module-genesis/select-city.vue";

describe("Test Cargo Configuration List", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName,
    });
  };

  const switchConvertTransportName = (vals: any[], element: any) => {
    for (let i = 0; i < vals.length; i++) element.convertTransportName(vals[i]);
  };

  const factory = () =>
    mount(CargoConfigurationList, {
      global: {
        stubs: {
          SelectCity,
        },
      },
    });

  it("should render Cargo Configuration List", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should go to create", async () => {
    CargoConfigurationController.GetListCargoConfig = jest
      .fn()
      .mockResolvedValue({
        pagination: new Pagination(1, 20),
        data: [
          {
            id: "1",
            configName: "mock",
            configCode: "mock",
            configTransport: "Pesawat",
            configStatus: "active",
            totalTransit: 1,
          },
        ],
      });
    CARGO_CONFIGURATION.CREATE = "allowed";
    const wrapper = factory();
    await wrapper.find("button").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should router push on click row", async () => {
    const wrapper = shallowMount(CargoConfigurationList);
    await wrapper.find("table-stub").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should get list when change pagination", () => {
    const wrapper = factory();
    wrapper.vm.onChangePagination(2)
    expect(wrapper.vm.cargoConfigList.pagination.page).toBe(2);
  });
});
