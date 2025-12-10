import { VueWrapper, mount } from "@vue/test-utils";
import Detail from "@/app/ui/views/route/service-delay/detail/index.vue";
import { mockRouter } from "../../../mocks/general";
import { getDetail } from "../../../mocks/controllers/service-delay-controller";
import { SERVICE_DELAY } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ServiceDelayDetail } from "@/domain/entities/ServiceDelay";
import { CityData } from "@/domain/entities/Location";

SERVICE_DELAY.EDIT = "allowed";

describe("Test Cargo Configuration Detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            }
          }
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    expect(wrapper.vm.id).toEqual(1);
    expect(wrapper.vm.detailEntities).toMatchObject(
      new ResponsePayloadV2({
        loading: false,
        success: false,
        code: 0,
        message: "",
        data: new ServiceDelayDetail({
          id: 0,
          name: "",
          cityData: new CityData({
            id: 0,
            name: "",
            isActive: "",
            code: "",
            timezone: "",
            freeTradeZone: "",
            countryId: 0,
            originTransit: "",
            destinationTransit: "",
            createdBy: "",
            updatedBy: "",
            createdAt: "",
            updateAt: "",
            originCodeTransit: "",
            destinationCodeTransit: "",
            minimalSla: 0,
            maximalSla: 0,
            sundayDelivery: "",
            codeNameCity: " - "
          }),
          cityCode: "",
          districts: "",
          districtData: [],
          remarks: "",
          startDate: "",
          endDate: "",
          statusData: "",
          status: false,
          createdAt: "",
          createdBy: "",
          updatedAt: "",
          updatedBy: ""
        })
      })
    );
    expect(wrapper.vm.detailData).toMatchObject({
      name: ""
    });
    expect(wrapper.vm.isEditable).toBeTruthy();
  });

  it("should fetch detail", () => {
    expect(getDetail).toHaveBeenCalled();
    expect(wrapper.vm.detailEntities.loading).toBeFalsy();
  });

  it("should go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});
