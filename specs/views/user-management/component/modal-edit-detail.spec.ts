import { mount, VueWrapper } from "@vue/test-utils";
import ModalEditDetail from "@/app/ui/views/user-management/component/modal-edit-detail.vue";
import { UserController } from "@/app/ui/controllers/UserController";

import {
  showErrorMessage,
  showMessageModal
} from "../../../mocks/controllers/main-app-controller";
import { _onEditUser } from "../../../mocks/controllers/user-controller";
import { ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { RoleEntities } from "@/domain/entities/User";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

describe("Test component Modal Edit Detail", () => {
  let wrapper: VueWrapper<any>;
  const props = {
    modelValue: true,
    type: ""
  };

  const factory = () =>
    mount(ModalEditDetail, {
      props
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();

    // set status for next test
    wrapper.vm.submitConfirmation();
    props.type = "status";
  });

  it("should confirm edit status by submit confirmation", () => {
    wrapper.vm.submitConfirmation();
    const emitModelValue: any = wrapper.emitted()["update:modelValue"][0];
    expect(emitModelValue[0]).toBeFalsy();
    expect(showMessageModal).toHaveBeenCalled();

    // set status for next test
    props.type = "email";
  });

  it("should confirm edit email by submit confirmation", () => {
    wrapper.vm.submitConfirmation();
    const emitModelValue: any = wrapper.emitted()["update:modelValue"][0];
    expect(emitModelValue[0]).toBeFalsy();
    expect(showMessageModal).toHaveBeenCalled();

    // set account status for next test
    UserController.userDetail.status = "active";
  });

  it("should submit edit status", async () => {
    wrapper.vm.confirmationEditStatus();
    await wrapper.vm.submitEditStatus();
    expect(wrapper.emitted().success).toBeDefined();
    expect(_onEditUser).toHaveBeenCalled();

    // set account status for next test
    UserController.userDetail.status = "nonactive";
  });

  it("should submit edit email", async () => {
    props.type = "email";
    wrapper = factory();
    wrapper.vm.submitConfirmation();

    await wrapper.vm.submitEditStatus();
    await wrapper.vm.submitEditEmail();
    expect(wrapper.emitted().success).toBeDefined();
    expect(_onEditUser).toHaveBeenCalled();
  });

  it("edit role", async () => {
    const roleData = [
      new RoleEntities(1, "Mock Role"),
      new RoleEntities(2, "Mock Role 2")
    ];
    UserController.roleData = roleData;

    let roleDefault = new OptionsClass({
      name: roleData[0].name,
      value: String(roleData[0].id)
    });
    UserController.roleDefault = roleDefault;
    UserController.userDetail.username = "mock-username";

    props.type = "role";
    wrapper = factory();

    // static data
    expect(wrapper.vm.title).toBe("Ubah Role");
    expect(wrapper.vm.isFormValid).toBeTruthy();
    expect(wrapper.vm.roleData.length).toBe(2);
    // end static data

    // role default
    expect(wrapper.vm.roleDefault).toMatchObject(roleDefault);
    roleDefault = new OptionsClass({
      name: "Mock Role 2",
      value: "2"
    });
    wrapper.vm.setRoleDefault(roleDefault);
    // end role default

    // on save
    /*UserController.editRole = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper.vm.submitConfirmation();
    expect(showMessageModal).toHaveBeenCalledWith(
      new ModalMessageEntities({
        title: "Konfirmasi Perubahan",
        message: `Anda yakin akan menyimpan perubahan detail Akun dengan username “mock-username” ?`,
        textCancel: "Kembali",
        textSuccess: "Simpan",
        onSubmit: expect.any(Function),
        onClose: expect.any(Function),
        image: "are-you-sure"
      })
    );*/

    UserController.editRole = jest.fn().mockRejectedValue(new Error(""));
    wrapper.vm.submitConfirmation();
  });
});
