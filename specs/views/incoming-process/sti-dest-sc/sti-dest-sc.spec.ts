import STIDestSCList from "@/app/ui/views/incoming-process/sti-dest-sc/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  fetchStiDestScList,
  setDestinationCityCode,
  setSearch
} from "../../../mocks/controllers/sti-dest-sc-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test STI DEST SC List", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(STIDestSCList, {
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
  test("if mounted/created, call get sti-dest-sc list", () => {
    expect(fetchStiDestScList).toBeCalled();
    expect(wrapper.vm.stiDestScList.length).toBeGreaterThan(0);
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.startDate).toBeDefined();
    expect(wrapper.vm.endDate).toBeDefined();
    expect(wrapper.vm.searchValue).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.stiDestScList).toBeDefined();
  });
  test("on search sti-dest-sc list", () => {
    wrapper.vm.onSearch("test");
    expect(setSearch).toBeCalled();
    expect(fetchStiDestScList).toBeCalled();
  });
  test("on clear search sti-dest-sc list", () => {
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchStiDestScList).toBeCalled();
  });
  test("on click to update page", () => {
    wrapper.vm.goToUpdate();
    expect(mockRouter.push).toHaveBeenCalledWith("/sti-dest-sc/update");
  });
  test("on advance filter sti-dest-sc list", () => {
    wrapper.vm.onChangeAdvancedFilter({ cityDestinationCode: "CGK" });
    debounce(setDestinationCityCode, 500);
    debounce(fetchStiDestScList, 500);
    expect(setDestinationCityCode).toBeCalled();
    expect(fetchStiDestScList).toBeCalled();
  });
  test("on open filter sti-dest-sc list", () => {
    wrapper.vm.onOpenedAdvancedFilter({ cityDestinationCode: "CGK" });
    expect(wrapper.vm.isAdvancedFilterOpened).toStrictEqual({
      cityDestinationCode: "CGK"
    });
  });
  test("on reset advance filter sti-dest-sc list", () => {
    wrapper.vm.onResetAdvancedFilter({ cityDestinationCode: "CGK" });
    debounce(setDestinationCityCode, 500);
    debounce(fetchStiDestScList, 500);
    expect(setDestinationCityCode).toBeCalled();
    expect(fetchStiDestScList).toBeCalled();
  });
});
