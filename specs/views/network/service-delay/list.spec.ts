import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/route/service-delay/index.vue";
import { getList } from "../../../mocks/controllers/service-delay-controller";
import { OptionsClass } from "@/domain/entities/MainApp";
import { mockRouter } from "../../../mocks/general";
import { SERVICE_DELAY } from "@/app/infrastructures/misc/RolePermission";
import { ServiceDelayDetail } from "@/domain/entities/ServiceDelay";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

SERVICE_DELAY.ENABLE = "allowed";
SERVICE_DELAY.DETAIL = "allowed";
SERVICE_DELAY.CREATE = "allowed";

const detailData = new ServiceDelayDetail({
  id: 1
});

describe("Test Service Delay List", () => {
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
    expect(wrapper.vm.params).toMatchObject({
      search: "",
      status: ""
    });
    expect(wrapper.vm.statusData.length).toEqual(2);
    expect(wrapper.vm.columns.length).toEqual(7);
  });

  it("should render on mounted", () => {
    expect(getList).toHaveBeenCalled();
  });

  it("should search", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.onSearch("MOCK");
    expect(wrapper.vm.params.search).toBe("MOCK");
    expect(getList).toHaveBeenCalled();
    wrapper.vm.clearSearch();
  });

  it("should select status", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.onSelectStatus(
      new OptionsClass({ value: "active", name: "Tidak Aktif" })
    );
    expect(wrapper.vm.params.status).toBe("active");
    expect(getList).toHaveBeenCalled();
  });

  it("should to router", () => {
    expect(wrapper.vm.isCreateAble).toBeTruthy();
    expect(wrapper.vm.isDetailAble).toBeTruthy();
    wrapper.vm.goToCreate();
    wrapper.vm.onClickRow(detailData);
  });
});
