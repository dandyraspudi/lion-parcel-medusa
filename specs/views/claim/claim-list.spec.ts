import { mount } from "@vue/test-utils";
import ClaimList from "@/app/ui/views/claim/index.vue";
import { ClaimController } from "@/app/ui/controllers/ClaimController";

import {
  onSearchValue,
  onClearSearch,
  initDataClaimList,
  loadDataClaimList,
  GetDetailClaim
} from "../../mocks/controllers/claim-controller";
import { showErrorMessage } from "../../mocks/controllers/main-app-controller";

const row = {
  noResi: "66LP1663901246315",
  shipmentId: "",
  sttId: 24242743,
  productType: "JAGOPACK",
  category: "Lost",
  status: "Rejected",
  statusDate: "2022-09-24T12:39:50+07:00",
  statusName: "",
  categoryName: ""
};
describe("test claim list", () => {
  const factory = () => mount(ClaimList);

  test("it should search", () => {
    const value = "11LP";
    const wrapper = factory();
    wrapper.vm.onSearch(value);
    expect(onSearchValue).toBeCalled();
  });

  test("it should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(onClearSearch).toBeCalled();
  });

  test("it mounted", () => {
    const wrapper = factory();
    expect(initDataClaimList).toBeCalled();
    expect(wrapper.vm.columns).toBeDefined();
  });

  test("it should init claim", () => {
    const wrapper = factory();
    wrapper.vm.initClaim();
    expect(initDataClaimList).toBeCalled();
  });

  test("it return first init", () => {
    ClaimController.firstRequest = true;
    const wrapper = factory();
    expect(wrapper.vm.firstRequest).toBe(true);
  });

  test("it return loading", () => {
    ClaimController.isLoading = true;
    const wrapper = factory();
    expect(wrapper.vm.isLoading).toBe(true);
  });

  test("it return error", () => {
    ClaimController.isError = true;
    const wrapper = factory();
    expect(wrapper.vm.isError).toBe(true);
  });

  test("it return error cause", () => {
    ClaimController.errorCause = "Error";
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBe("Error");
  });

  test("it return data", () => {
    const data = [row];
    ClaimController.claimData.data = data;
    const wrapper = factory();
    expect(wrapper.vm.dataClaims).toEqual(data);
  });

  test("it on request", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(loadDataClaimList).toBeCalled();
  });

  test("it should click row", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow(row);

    try {
      expect(GetDetailClaim).toBeCalled();
    } catch (error) {
      expect(showErrorMessage).toBeCalled();
    }
  });

  test("it return pagination", () => {
    ClaimController.claimData.pagination = {
      page: 1,
      limit: 10
    };
    const wrapper = factory();
    expect(wrapper.vm.pagination).toStrictEqual({
      page: 1,
      limit: 10
    });
  });
});
