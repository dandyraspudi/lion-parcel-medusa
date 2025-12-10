/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/customer-service/config-fake-dex-indication/index.vue";
import { mockRouter } from "../../../mocks/general";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";
import Rox from "rox-browser";
import { getList } from "../../../mocks/controllers/config-fake-dex-indication-controller";
import { ConfigFakeDexIndicationDetail } from "@/domain/entities/ConfigFakeDexIndication";
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import { PaginationV2 } from "@/domain/entities/Pagination";

FlagsPermissionConfigFakeDexIndication.permission_config_fake_dex_indication_enable = new Rox.Flag(
  true
);

const detailData = new ConfigFakeDexIndicationDetail({
  dfdcId: 1,
  dfdcName: "Alamat Tutup",
  dfdcDescription: "Otomasi Ketika alasan DEX adalah alamat palsu",
  dfdcCreatedAt: "2023-09-21T18:33:38+07:00",
  dfdcCreatedBy: "admin",
  dfdcUpdatedAt: "2023-09-21T18:33:38+07:00",
  dfdcUpdatedBy: "admin",
  dfdcStatus: "active"
});

describe("Test Config Fake DEX Indication List", () => {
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
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.title).toEqual("MOCK");
    expect(wrapper.vm.params).toMatchObject({
      status: new OptionsClass()
    });
    expect(wrapper.vm.statusData.length).toEqual(2);
    expect(wrapper.vm.columns.length).toEqual(6);

    for (const item of wrapper.vm.columns) {
      item.render(detailData);
    }
  });

  it("should render on mounted", () => {
    expect(getList).toHaveBeenCalled();
  });

  it("should select status", () => {
    const listData = new ResponsePayloadV2({
      pagination: new PaginationV2({
        page: 1,
        limit: 20,
        totalData: 90
      }),
      data: Array(22).fill(detailData)
    });
    ConfigFakeDexIndicationController.getList = jest
      .fn()
      .mockResolvedValue(listData);

    wrapper.vm.params.status = new OptionsClass({
      value: "active",
      name: "Tidak Aktif"
    });
    wrapper.vm.onSelectStatus();
    expect(getList).toHaveBeenCalled();

    // error get list
    ConfigFakeDexIndicationController.getList = jest
      .fn()
      .mockRejectedValueOnce(new Error(""));
    wrapper.vm.params.status = new OptionsClass({
      value: "active",
      name: "Tidak Aktif"
    });
    wrapper.vm.onSelectStatus();
    expect(getList).toHaveBeenCalled();
  });

  it("should to router", () => {
    expect(wrapper.vm.isDetailAble).toBeTruthy();
    wrapper.vm.onClickRow(detailData);
  });
});
