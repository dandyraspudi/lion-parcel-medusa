import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export const _onAddUser = jest.fn();
export const _onEditUser = jest.fn().mockResolvedValue(true);
export const setOpenModal = jest.fn();
export const getReference = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const getDetailUser = jest.fn();
export const setRoute = jest.fn();
export const resetFilter = jest.fn();
export const selectTypeAction = jest.fn();
export const selectStatusAction = jest.fn();
export const selectReferenceAction = jest.fn();
export const setPageAction = jest.fn();
export const getUserList = jest.fn();
export const fetchUserList = jest.fn();
export const searchAction = jest.fn();
export const setFirstPage = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const clear = jest.fn();
export const selectStatus = jest.fn();
export const getRole = jest.fn();
export const editRole = jest.fn().mockResolvedValue(new ResponsePayloadV2());
export const setRoleDefault = jest.fn(x => x);

const UserControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/UserController"
);
jest.mock("@/app/ui/controllers/UserController", () => ({
  UserController: {
    ...UserControllerOriginalState.UserController,
    ...UserControllerOriginalState.UserController.store._state.data["user"],
    referenceDataList: [
      {
        id: 1,
        name: "reference",
        isStatusClientActive: true
      }
    ],
    roleDataList: [],
    userData: {
      data: []
    },
    userDetail: {
      id: "",
      name: "",
      email: "",
      phone_number: "",
      status: "",
      created_at: "",
      created_by: "",
      updated_at: "",
      updated_by: "",
      account_type: "",
      account_hub_code: "",
      role_name: ""
    },
    isLoading: false,
    isError: false,
    isErrorCause: "",
    getUserList: () => getUserList(),
    fetchUserList: () => fetchUserList(),
    searchAction: () => searchAction(),
    setFirstPage: () => setFirstPage(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    clear: () => clear(),
    selectStatus: () => selectStatus(),
    _onAddUser: () => _onAddUser(),
    _onEditUser: () => _onEditUser(),
    resetFilter: () => resetFilter(),
    getDetailUser: (params: any) => getDetailUser(params),
    getReference: (value: string) => getReference(value),
    setOpenModal: (value: boolean) => setOpenModal(value),
    setRoute: (value: boolean) => setRoute(value),
    setOpenModalSuccess: (value: boolean) => setOpenModalSuccess(value),
    selectTypeAction: (value: string) => selectTypeAction(value),
    selectStatusAction: (value: string) => selectStatusAction(value),
    selectReferenceAction: (value: string) => selectReferenceAction(value),
    setPageAction: (value: any) => setPageAction(value),
    editRole: () => editRole(),
    setRoleDefault: (x: any) => setRoleDefault(x)
  }
}));
