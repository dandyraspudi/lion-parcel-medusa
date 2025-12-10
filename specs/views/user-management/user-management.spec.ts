/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ListUserManagement from "@/app/ui/views/user-management/index.vue";
import { UserController } from "@/app/ui/controllers/UserController";
import {
  setPageAction,
  fetchUserList,
  searchAction,
  setFirstPage,
  clear,
  setNextPage,
  setPrevPage
} from "../../mocks/controllers/user-controller";
const $route = {
  params: {
    id: 1
  }
};

const mockRouter = {
  push: jest.fn()
};

describe("Test user management list page", () => {
  describe("Positive case", () => {
    test("If mounted / created, call getUserList", () => {
      const wrapper = mount(ListUserManagement);
      expect(fetchUserList).toBeCalled();
    });

    test("should show data if data is not empty", () => {
      UserController.userData.data = [
        {
          account_id: 32789,
          username: "ClientAutoInduk1673262188c",
          account_name: "ClientAutoInduk1673262188c",
          account_email: "clientautoinduk1673262188c@yopmail.com",
          account_phone_number: "628990020111",
          status: "ACTIVE",
          created_at: "2023-01-09T18:03:28+07:00",
          created_by: 1,
          updated_at: "2023-01-09T18:03:28+07:00",
          updated_by: 0,
          first_login: "",
          password: "",
          account_type: "client",
          role_id: 51,
          account_role: "admin_client_branch",
          account_client: {
            id: 14190,
            code: "CL14190",
            company_name: "ClientAutoInduk1673262188c",
            phone: "628998516669",
            email: "clientautoinduk1673262188c@yopmail.com",
            tax_number: "",
            status: "approved",
            address: "Jl. Automation No 100",
            balance: 0,
            status_updated_at: "2023-01-09T18:03:27+07:00",
            status_updated_by: 1,
            status_updated_reason: "-",
            district_code: "DKI00102",
            is_do: false,
            is_mixpack: false,
            created_at: "2023-01-09T18:03:26+07:00",
            updated_at: "2023-01-09T18:03:27+07:00",
            created_by: 1,
            updated_by: 1,
            client_category: "C2C",
            client_bank_name: "",
            client_bank_account_name: "",
            client_bank_account_number: "",
            client_bank_account_email: "",
            client_is_cod: false,
            client_contact_name: "Mr.ClientAutoInduk1673262188c",
            client_contact_job_title: "CEO",
            client_contact_email: "clientautoinduk1673262188c@yopmail.com",
            client_contact_phone: "628998516669",
            client_partner_pos_id: 10308,
            client_partner_pos_commission: 5,
            client_partner_pos_quantifier_commission: "publish_rate",
            client_partner_pos_numerator_commission: "retail-rate",
            client_is_banned: false,
            client_banned_reason: "",
            client_code_elexys: "",
            client_parent_id: 14189,
            client_cod_fee: 0,
            client_cod_return_receiver_name: "",
            client_cod_return_receiver_phone: "",
            client_cod_return_receiver_address: "",
            client_cod_return_receiver_district_id: 0,
            client_cod_return_receiver_district_code: "",
            client_cod_return_receiver_district_name: "",
            client_cod_return_receiver_city_id: 0,
            client_cod_return_receiver_city_code: "",
            client_cod_return_receiver_city_name: "",
            Type: "",
            client_odoo_id: 0,
            client_company_size: null,
            client_efaktur_with_nik: false,
            client_nik_id: "",
            client_nik_name: "",
            client_nik_address: "",
            client_taxpayer_name: "",
            client_taxpayer_address: "",
            client_tax_transaction_no: "",
            client_billing_wa_number: "",
            client_billing_email: "",
            client_billing_schedule_so: null,
            client_billing_payment_period: null,
            client_contract_start_date: null,
            client_contract_end_date: null,
            client_contract_attachment_url: ""
          }
        }
      ];
      const wrapper = mount(ListUserManagement);
      expect(wrapper.text()).toContain("User ID");
      expect(wrapper.text()).toContain("Username");
      expect(wrapper.text()).toContain("Email");
    });

    test("should change search value, call searchAction and firstPage when call onSearch", () => {
      const wrapper = mount(ListUserManagement);
      wrapper.vm.onSearch("user");
      expect(wrapper.vm.search).toBe("user");
      expect(searchAction).toBeCalled();
      expect(setFirstPage).toBeCalled();
    });

    test("should change search value to empty string, call clear and firstPage when call clearSearch", () => {
      const wrapper = mount(ListUserManagement);
      wrapper.vm.clearSearch();
      expect(wrapper.vm.search).toBe("");
      expect(clear).toBeCalled();
      expect(setFirstPage).toBeCalled();
    });

    test("should call setNextPage in usercontroller when call nextpage", () => {
      const wrapper = mount(ListUserManagement);
      wrapper.vm.nextPage();
      expect(setNextPage).toBeCalled();
    });

    test("should call setPrevPage in usercontroller when call nextpage", () => {
      const wrapper = mount(ListUserManagement);
      wrapper.vm.prevPage();
      expect(setPrevPage).toBeCalled();
    });

    test("should go to create page", () => {
      const wrapper = mount(ListUserManagement, {
        global: {
          mocks: {
            $router: mockRouter
          }
        }
      });
      wrapper.vm.goAdd();
      expect(mockRouter.push).toHaveBeenCalledWith(`/user-management/add`);
    });

    test("should go to edit page", () => {
      const wrapper = mount(ListUserManagement);
      wrapper.vm.onClickRow({
        id: 1,
        account_id: 1,
        name: "mock",
        cityCode: "mock"
      });
      expect(wrapper.vm.breadcrumb.length).toBe(1);
    });

    test("should go to page", async () => {
      const wrapper = mount(ListUserManagement);
      await wrapper.vm.toPage("action");
      expect(setPageAction).toHaveBeenCalledWith("action");
    });

    test("should mapping reference", () => {
      const wrapper = mount(ListUserManagement);
      expect(
        wrapper.vm.mappingReference({
          account_vendor: {
            name: "vendor name"
          }
        })
      ).toEqual("vendor name");
      expect(
        wrapper.vm.mappingReference({
          account_partner: {
            name: "partner name"
          }
        })
      ).toEqual("partner name");
      expect(
        wrapper.vm.mappingReference({
          account_role: "internal"
        })
      ).toEqual("internal");
      expect(wrapper.vm.mappingReference({})).toEqual("-");
    });
  });

  describe("Negative case", () => {
    test("If offline, show error message", () => {
      UserController.isError = true;
      UserController.errorCause = "internet";
      const wrapper = mount(ListUserManagement);
      // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
    });

    test("If server error, show error message", () => {
      UserController.isError = true;
      UserController.errorCause = "server";
      const wrapper = mount(ListUserManagement);
      expect(wrapper.text()).toContain("Oops, System Error");
    });
  });
});
