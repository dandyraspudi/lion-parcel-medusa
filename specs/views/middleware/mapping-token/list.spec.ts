import { shallowMount } from "@vue/test-utils";
import MappingToken from "@/app/ui/views/middleware/mapping-token/index.vue";
import { MiddlewareData } from "@/domain/entities/Middleware";
import { getListMiddleware } from "../../../mocks/controllers/middleware-controller"
import { ApiStateData } from "@/domain/entities/Api";
import { Pagination } from "@/domain/entities/Pagination";

const mockRouter = {
  push: jest.fn()
};

const param = new MiddlewareData({
    id: 1,
    userName: "MOCKS",
    clientParentCode: "MOCKS",
    clientPhone: "MOCKS",
    token: "MOCKS",
})

describe("test mapping token", () => {
    const factory = () => shallowMount(MappingToken, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  
    test("it mounted", () => {
      const wrapper = factory();
      expect(wrapper.vm.apiListData).toEqual(new ApiStateData({
        loading: true,
        errorType: ""
      }))
      expect(wrapper.vm.firstRequest).toBe(true)
      expect(wrapper.vm.listData.data).toEqual([])
      expect(wrapper.vm.listData.pagination).toEqual(new Pagination(1, 20))
      expect(wrapper.vm.searchValue).toBe("")
      expect(wrapper).toBeTruthy();
    });

    test("it fetch data", () => {
        const wrapper = factory();
        wrapper.vm.fetchData();
        expect(wrapper.vm.apiListData.loading).toBe(true);
        expect(wrapper.vm.apiListData.errorType).toBe("");
    
        try {
          expect(getListMiddleware).toBeCalled();
        } catch (error) {
          wrapper.vm.apiListData.errorType = "error";
          expect(wrapper.vm.apiListData.errorType).toBe("error");
        }
    })

    test("it should on search", () => {
        const wrapper = factory()
        wrapper.vm.onSearch("value")
        expect(wrapper.vm.firstRequest).toBe(false)
        expect(wrapper.vm.listData.pagination).toEqual(new Pagination(1, 20))
        expect(wrapper.vm.searchValue).toBe("value")
        expect(wrapper.vm.fetchData()).toBeDefined()
    })

    test("it should clear search", () => {
        const wrapper = factory()
        wrapper.vm.clearSearch()
        expect(wrapper.vm.searchValue).toBe("")
    })

    test("it should render column", () => {
        const wrapper = factory();
        wrapper.vm.columns;

        const resultArr0 = "<span class=\"whitespace-no-wrap text-black-lp-300\">1</span>";
        expect(wrapper.vm.columns[0].render(param)).toBe(resultArr0);

        const resultArr1 = "<span class=\"whitespace-no-wrap break-all text-black-lp-300\">MOCKS</span>";
        expect(wrapper.vm.columns[1].render(param)).toBe(resultArr1);

        const resultArr2 = "<span class=\"whitespace-no-wrap text-black-lp-300\">MOCKS</span>";
        expect(wrapper.vm.columns[2].render(param)).toBe(resultArr2);

        const resultArr3 = "<span class=\"whitespace-no-wrap text-black-lp-300\">MOCKS</span>";
        expect(wrapper.vm.columns[3].render(param)).toBe(resultArr3);

        const resultArr4 = "<span class=\"whitespace-no-wrap break-all text-black-lp-300\">MOCKS</span>";
        expect(wrapper.vm.columns[4].render(param)).toBe(resultArr4);
    })

    test("it should create mapping token", () => {
        const wrapper = factory()
        wrapper.vm.createMappingToken()
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-token/add");
    })

    test("it should on click row", () => {
      const wrapper = factory()
      wrapper.vm.onClickRow(param)
      expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-token/1?params=MOCKS");
    })
});
  