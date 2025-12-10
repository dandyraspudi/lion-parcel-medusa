import TrackDeliveryClaim from "@/app/ui/views/track-delivery/claim/index.vue";
import {
  claimerData,
  claimerTypeData,
} from "@/app/ui/views/track-delivery/claim/data";
import { mount, VueWrapper } from "@vue/test-utils";
import { ClaimController } from "@/app/ui/controllers/ClaimController";
import { showErrorMessage, showMessageModal } from "../../mocks/controllers/main-app-controller";

const mockRouter = {
  push: jest.fn(),
};
const mockRoute = {
  params: {
    id: 1,
  },
  query: {
    type: "paket-kiriman-anda",
    track: "pengiriman-aktif",
  },
};

describe("Test Track Delivery Claim", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TrackDeliveryClaim, {
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter,
        },
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    mockRoute.query = {
      type: "paket",
      track: "pengiriman-nonaktif",
    };
  });

  it("should go back on close modal", () => {
    wrapper.vm.closeModal();
    expect(mockRouter.push).toHaveBeenCalledWith(`/lacak-pengiriman/${mockRoute.query.track}`)
  });

  it("should set claimer on select claimer", () => {
    wrapper.vm.onSelectClaimer(claimerData[0]);
    expect(JSON.stringify(wrapper.vm.claimer)).toBe(
      JSON.stringify(claimerData[0])
    );
  });

  it("should set claimerType on select claimer type", () => {
    wrapper.vm.refs = {
      defaultCheck: {
        setDefault: jest.fn(),
      },
    };
    wrapper.vm.onSelectClaimerType(claimerTypeData[0]);
    expect(JSON.stringify(wrapper.vm.claimerType)).toBe(
      JSON.stringify(claimerTypeData[0])
    );
    wrapper.vm.onSelectClaimerType(claimerTypeData[2]);
    expect(JSON.stringify(wrapper.vm.claimerType)).toBe(
      JSON.stringify(claimerTypeData[2])
    );
    wrapper.vm.documentModel = ["model1", "model2", "model3"];
  });

  it("should isComplete when onComplete called", () => {
    wrapper.vm.onComplete();
    expect(wrapper.vm.isComplete).toBeTruthy();
    wrapper.vm.onComplete();
    expect(wrapper.vm.isComplete).toBeFalsy();
  });

  it("should reset captcha", () => {
    wrapper.vm.resetCaptcha("captcha");
    expect(wrapper.vm.captcha).toBe("captcha");
    expect(wrapper.vm.captchaInput).toBe("captcha");
  });
  
  it("should check captcha", () => {
    wrapper.vm.resetCaptcha("captcha");
    wrapper.vm.checkCaptcha("abc");
    expect(wrapper.vm.isErrorCaptcha).toBeTruthy();
    wrapper.vm.checkCaptcha("captcha");
    console.log(wrapper.vm.captcha)
    expect(wrapper.vm.isErrorCaptcha).toBeFalsy();
  });

  it("should disabled claim", () => {
    expect(wrapper.vm.isDisabledClaim).toBeTruthy();
    wrapper.vm.refs = {
      defaultCheck: {
        setDefault: jest.fn(),
      },
    };
    wrapper.vm.onSelectClaimerType(claimerTypeData[1]);
    wrapper.vm.documentModel = ["model1", "model2", "model3"];
    wrapper.vm.picModel = ["pic1", "pic2", "pic3", "pic4", "pic5", "pic6"];
    wrapper.vm.resetCaptcha("captcha");
    wrapper.vm.onComplete();
    expect(wrapper.vm.isDisabledClaim).toBeFalsy();

    // set success create claim for next test
    ClaimController.createClaim = jest.fn().mockResolvedValue({});
  });

  it("should success on claim", async () => {
    wrapper.vm.refs = {
      defaultCheck: {
        setDefault: jest.fn(),
      },
    };
    wrapper.vm.onSelectClaimerType(claimerTypeData[1]);
    await wrapper.vm.onClaim()
    expect(showMessageModal).toHaveBeenCalled();

     // set error create claim for next test
    ClaimController.createClaim = jest.fn().mockRejectedValue({});
  });

  it("should error on claim", async () => {
    wrapper.vm.refs = {
      defaultCheck: {
        setDefault: jest.fn(),
      },
    };
    wrapper.vm.onSelectClaimerType(claimerTypeData[2]);
    await wrapper.vm.onClaim()
    expect(showErrorMessage).toHaveBeenCalled();
  });
});
