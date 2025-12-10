import { AuthController } from "@/app/ui/controllers/AuthController";
import { UserController } from "@/app/ui/controllers/UserController";
import DetailUserManagement from "@/app/ui/views/user-management/component/detail-user.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  setSnackbarMessage,
  showErrorMessage,
  showMessageModal
} from "../../../mocks/controllers/main-app-controller";
import { USER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

USER_MANAGEMENT.CHANGE_ROLE = "ALLOWED";

describe("Test detail user management", () => {
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    push: jest.fn()
  };
  let mockTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  UserController.isLoadingDetail = false;
  beforeEach(() => {
    global.Intl = {
      DateTimeFormat: () => ({
        resolvedOptions: jest
          .fn()
          .mockImplementation(() => ({ timeZone: mockTimeZone }))
      })
    } as any;
    wrapper = mount(DetailUserManagement, {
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

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();

    // set timezone for next test
    mockTimeZone = "Asia/Pontianak";
  });

  it("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/user-management");

    // set timezone for next test
    mockTimeZone = "Asia/Jayapura";
  });

  it("should show confirm when reset password", () => {
    wrapper.vm.confirmationResetPassword();
    expect(showMessageModal).toHaveBeenCalled();
    AuthController.sendEmail = jest.fn().mockResolvedValue({
      success: false,
      resp: "error"
    });
  });

  it("should failed submit reset password", async () => {
    await wrapper.vm.submitResetPassword();
    expect(showErrorMessage).toHaveBeenCalled();
    AuthController.sendEmail = jest.fn().mockResolvedValue({
      success: true
    });
  });

  it("should success submit reset password", async () => {
    await wrapper.vm.submitResetPassword();
    expect(setSnackbarMessage).toHaveBeenCalled();
  });

  it("should open modal edit detail", () => {
    wrapper.vm.openModalEditDetail("email");
    expect(wrapper.vm.modalEditDetail).toBeTruthy();
    expect(wrapper.vm.typeEdit).toBe("email");
  });

  it("should go to edit", () => {
    wrapper.vm.goEdit(1);
    expect(mockRouter.push).toHaveBeenCalledWith("/user-management/edit/1");

    // set error for next test
    UserController.isError = true;
    UserController.errorCause = "internet";
  });

  it("should show error", () => {
    expect(wrapper.vm.isError).toBeTruthy();
    expect(wrapper.vm.errorCause).toBe("internet");
  });
});
