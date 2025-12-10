import Login from "@/app/ui/views/login/index.vue";
import { shallowMount, mount, VueWrapper } from "@vue/test-utils";
import Button from "@/app/ui/components/button-fill/index.vue";
import Modal from "@/app/ui/components/modal/index.vue";
import { AuthController } from "@/app/ui/controllers/AuthController";
import { sendLogin, logout } from "../../mocks/controllers/auth-controller";
import { HubController } from "@/app/ui/controllers/HubController";
import { AccountController } from "@/app/ui/controllers/AccountController";


// reset mock after each test
afterEach(() => {
  jest.clearAllMocks();
});

describe("Test login page positive case", () => {
  // positive
  test("IF username & password is not empty, submit login", async () => {
    const wrapper = shallowMount(Login, {
      global: {
        mocks: {
          email: "ihsan",
          password: "ihsan"
        }
      }
    });
    const elButton = wrapper.findComponent(Button);
    await elButton.trigger("click");

    expect(wrapper.vm.invalidEmail).toBe(false);
    expect(wrapper.vm.invalidPassword).toBe(false);
    expect(sendLogin).toBeCalled();
  });

  test("IF username & password is right", async () => {
    const wrapper = mount(Login, {
      global: {
        mocks: {
          email: "ihsan",
          password: "ihsan"
        }
      }
    });
    const elButton = wrapper.findComponent(Button);
    await elButton.trigger("click");

    expect(sendLogin).toHaveBeenCalled();
    expect(sendLogin.mock.results[0].value).toBe(true);
  });
});

describe("Test login page negative case", () => {
  //negative
  test("IF username & password is empty, don't call submit login", async () => {
    const wrapper = shallowMount(Login);
    const elButton = wrapper.findComponent(Button);
    await elButton.trigger("click");

    expect(wrapper.vm.invalidEmail).toBe(true);
    expect(wrapper.vm.invalidPassword).toBe(true);
    expect(sendLogin).not.toHaveBeenCalled();
  });

  test("IF email / username is wrong, show error", async () => {
    AuthController.isErrorWrongEmail = true;
    const wrapper = mount(Login, {
      global: {
        mocks: {
          email: "asdasdasd",
          password: "ihsan",
          isErrorWrongEmail: false
        }
      }
    });
    const elInput = wrapper.find("#email");
    await elInput.trigger("focus");

    expect(wrapper.text()).toContain(
      "Your email or username is incorrect. Check or try again"
    );
  });

  test("IF pasword is wrong, show error", async () => {
    AuthController.isErrorWrongPassword = true;
    const wrapper = shallowMount(Login, {
      global: {
        mocks: {
          email: "ihsan",
          password: "asdasdasd"
        }
      }
    });

    expect(wrapper.text()).toContain("Your password is incorrect. Check or reset");
  });

  test("IF user is inactive, show error", async () => {
    AuthController.isInactiveAccount = true;
    const wrapper = mount(Login, {
      global: {
        mocks: {
          email: "jaka",
          password: "jaka"
        }
      }
    });
    const elModal = wrapper.findComponent(Modal);

    expect(elModal.exists()).toBe(true);
  });
});

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn()
};
describe("Test others login page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Login, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
    });
    HubController.hubList.data = [{
      hubId: 1,
      hubCode: "HUB1",
      hubName: "HUB CGK",
      originCity: "CGK",
      status: "active"
    }]
    AccountController.accountData.username = "conscgksu";
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("on show popup to logout", () => {
    wrapper.vm.showPopupToLogout();
    expect(wrapper.vm.hubList).toBeDefined();
    expect(logout).toBeCalled();
    expect(wrapper.vm.showPopupLogout).toBeFalsy()
    expect(wrapper.vm.showHubList).toBeFalsy();
  });
  test("on click hub", () => {
    wrapper.vm.onClickHub(1);
    expect(mockRouter.push).toHaveBeenCalledWith('/dashboard');
    expect(wrapper.vm.showHubList).toBeFalsy();
    expect(wrapper.vm.username).toStrictEqual("conscgksu");
  });

  test("on un choose hub", () => {
    wrapper.vm.unChooseHub();
    expect(mockRouter.replace).toHaveBeenCalledWith('/dashboard');
    expect(wrapper.vm.showHubList).toBeFalsy();
  });

  test("show popup logout", () => {
    wrapper.vm.showPopupLogout = true;
    expect(wrapper.vm.popupLogout.image).toStrictEqual("are-you-sure");
    expect(wrapper.vm.popupLogout.title).toStrictEqual("Are you sure you want to change your account?");
    expect(wrapper.vm.popupLogout.onClose()).toBeFalsy();
    expect(wrapper.vm.popupLogout.message).toStrictEqual("You will repeat the login process again");
  });


  test("show popup error hub", () => {
    HubController.isError = true;
    expect(wrapper.vm.popupErrorHub.image).toStrictEqual("image-modal-failed");
    expect(wrapper.vm.popupErrorHub.title).toStrictEqual("Failed to get the Hub List!");
    expect(wrapper.vm.popupErrorHub.textSuccess).toStrictEqual("OK");
  });

  test("on Format Email Phone", () => {
    wrapper.vm.onFormatEmailPhone("21432432e");
    expect(wrapper.vm.onFormatEmailPhone("21432432e")).toStrictEqual("21432432e");
  })
})
