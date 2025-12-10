import { mount } from "@vue/test-utils";
import ClaimDetail from "@/app/ui/views/claim/detail/detail.vue";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";

import { GetDetailClaim } from "../../../mocks/controllers/claim-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test claim detail index", () => {
  const factory = () =>
    mount(ClaimDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("it should mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.fetchDetailClaimData).toBeDefined();
    expect(wrapper.vm.getTitle).toBeDefined();
    expect(wrapper.vm.sttNo).toBeDefined();
  });

  test("it should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/klaim`);
  });

  test("it should fetch claim data", () => {
    const wrapper = factory();
    wrapper.vm.fetchDetailClaimData();
    expect(wrapper.vm.errorCause).toBe("");
    expect(wrapper.vm.isLoading).toBe(true);
    try {
      expect(GetDetailClaim).toBeCalled();
    } catch (error) {
      expect(parsingErrorResponse(error).type).toBe("INTERNAL_SERVER_ERROR");
    }
  });
});
