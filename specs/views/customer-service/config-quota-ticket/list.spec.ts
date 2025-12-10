/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/customer-service/config-quota-ticket/index.vue";
import { mockRouter } from "../../../mocks/general";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { OptionsClass } from "@/domain/entities/MainApp";
import Rox from "rox-browser";
import { ConfigQuotaTicketController } from "@/app/ui/controllers/ConfigQuotaTicketController";
import { PaginationV2 } from "@/domain/entities/Pagination";
import { ConfigQuotaTicketDetail } from "@/domain/entities/ConfigQuotaTicket";
import { FlagsPermissionConfigQuotaTicket } from "@/feature-flags/flags-permission-config-quota-ticket";
import { getList } from "../../../mocks/controllers/config-quota-ticket-controller";

FlagsPermissionConfigQuotaTicket.permission_config_quota_ticket_enable = new Rox.Flag(
  true
);

const detailData = new ConfigQuotaTicketDetail({
  dbtcId: "XXXXXXX",
  dbtcName: "Dex Assesmen",
  dbtcDescription: "Kuota tiket DEX untuk CS L1 & L2",
  dbtcCreatedAt: "2023-09-21T18:33:38+07:00",
  dbtcCreatedBy: "admin",
  dbtcUpdatedAt: "2023-09-21T18:33:38+07:00",
  dbtcUpdatedBy: "admin",
  dbtcStatus: "active"
});

describe("Test Config Quota Ticket List", () => {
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
    ConfigQuotaTicketController.getList = jest.fn().mockResolvedValue(listData);

    wrapper.vm.params.status = new OptionsClass({
      value: "active",
      name: "Tidak Aktif"
    });
    wrapper.vm.onSelectStatus();
    expect(getList).toHaveBeenCalled();

    // error get list
    ConfigQuotaTicketController.getList = jest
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
