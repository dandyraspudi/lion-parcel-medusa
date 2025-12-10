import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/pricing/cod-retail-configuration/index.vue";
import { getList } from "../../../mocks/controllers/cod-configuration-controller";
import { OptionsClass } from "@/domain/entities/MainApp";
import { mockRouter } from "../../../mocks/general";
import { COD_RETAIL_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";

COD_RETAIL_CONFIGURATION.ENABLE = "allowed";

describe("Test Konfigurasi COD List", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(List, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    expect(wrapper.vm.title).toEqual("MOCK");
    expect(wrapper.vm.statusData.length).toEqual(2);
    expect(wrapper.vm.columns.length).toEqual(7);
    for (const column of wrapper.vm.columns) {
      column.render(new DetailCodConfigurationRetail());
    }
  });

  it("should render on mounted", async () => {
    expect(getList).toHaveBeenCalled();

    // failed
    wrapper.vm.listData = new ResponsePayloadV2();
    CodConfigurationController.getList = jest
      .fn()
      .mockRejectedValue(new Error());
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();

    // success
    const listData = new ResponsePayloadV2({
      data: [new DetailCodConfigurationRetail()]
    });
    wrapper.vm.listData = new ResponsePayloadV2();
    CodConfigurationController.getList = jest.fn().mockResolvedValue(listData);
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.listData).toMatchObject(listData);
    expect(wrapper.vm.listData.data.length).toEqual(1);
  });

  it("should select status", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.onSelectStatus(
      new OptionsClass({ value: "active", name: "Tidak Aktif" })
    );
    expect(wrapper.vm.requestData.statusData).toMatchObject(
      new OptionsClass({ value: "active", name: "Tidak Aktif" })
    );
    expect(getList).toHaveBeenCalled();
  });
});
