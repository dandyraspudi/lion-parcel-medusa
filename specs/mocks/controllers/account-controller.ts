import { AccountStatus } from "@/domain/entities/Account";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

/* eslint-disable @typescript-eslint/camelcase */
export const dataProfile = jest.fn();
export const logout = jest.fn();
export const setAccountData = jest.fn();
export const getDistrictCode = jest.fn();
export const convertBalance = jest.fn();
export const checkAccountLocation = jest.fn();
export const editEmailAccount = jest.fn();
export const _getDashboardDeliveryData = jest.fn();
export const setIsCollapseSidebar = jest.fn();
export const _getData = jest.fn().mockResolvedValue("getData");
export const handleErrorLogout = jest.fn();
export const getAccountStatus = jest.fn();

jest.mock("@/app/ui/controllers/AccountController", () => ({
  AccountController: {
    dataProfile: () => dataProfile(),
    logout: () => logout(),
    setAccountData: () => setAccountData(),
    getDistrictCode: () => getDistrictCode(),
    convertBalance: () => convertBalance(),
    checkAccountLocation: () => checkAccountLocation(),
    editEmailAccount: () => editEmailAccount(),
    _getDashboardDeliveryData: () => _getDashboardDeliveryData(),
    accountData: {
      account_id: 1,
      username: "",
      name: "",
      role_type: "",
      role_permission: [],
      account_type: "",
      account_type_detail: {
        id: 0,
        company_name: "",
        address: "",
        balance: 0,
        created_at: "",
        updated_at: "",
        type: "pos",
        firstLogin: "",
        hub: {
          hub_id: 0,
          hub_name: "",
          hub_code: "",
          partner_id: 0
        },
        partnerLocation: {
          id: 0,
          partner_id: 0,
          district_code: "",
          city_code: "",
          created_at: "",
          updated_at: "",
          partner_is_pcu: true,
          city: {
            id: 0,
            name: "",
            is_active: "",
            code: "",
            timezone: "",
            free_trade_zone: "",
            country_id: 0,
            origin_transit: "",
            destination_transit: "",
            district_default: "",
            created_by: 0,
            updated_by: 0,
            created_at: "",
            updated_at: ""
          },
          district: {
            id: 0,
            code: "",
            name: "",
            type: "",
            city_id: 0,
            ursa_code: "",
            origin_zip_code: 0,
            destination_zip_code: "",
            vendor_code: "",
            status: "",
            is_cod: "",
            is_ptpos: "",
            created_by: 0,
            updated_by: 1,
            sla_origin: 1,
            sla_destination: 0,
            city: null,
            vendor_origin_code: "",
            vendor_destination_code: "",
            vendor_branch_code: "",
            created_at: "",
            updated_at: ""
          },
          default_location: true,
          partner: {
            id: 0,
            name: "",
            address: "",
            balance: 0,
            code: "",
            partner_external_code: "",
            partner_phone_number: "",
            partner_tax_number: "",
            lat: "",
            long: "",
            type: "",
            partner_is_banned: false,
            partner_banned_reason: "",
            partner_contract_start: "",
            partner_contract_end: "",
            partner_contact_name: "",
            partner_contact_job_title: "",
            partner_contact_email: "",
            partner_contact_phone_number: "",
            parent_id: 0,
            partner_parent_partner_type: "",
            created_at: "",
            created_by: "",
            updated_at: "",
            updated_by: 0
          }
        },
        code: "",
        partnerExternalCode: "",
        isCodDelivery: false,
        isAllPartner: true,
        isInternalAccount: true,
        partnerIsPcu: true,
        countryCode: "id"
      },
      email: "",
      phone_number: "",
      limit_rule_min_balance: 0,
      limit_rule_limit_border: 0,
      account_location: {
        district_id: 0,
        district_code: "",
        district_name: "",
        city_id: 0,
        city_code: "",
        city_name: "",
        city_free_trade_zone: "",
        default_location: true
      },
      account_location_list: []
    },
    dashboardDeliveryData: [],
    isError: false,
    isErrorCause: "",
    isLoading: false,
    isCollapseSidebar: false,
    isFreeTradeZone: false,
    isShowBalance: false,
    isErrorDashboard: false,
    errorCauseDashboard: false,
    accountStatus: new AccountStatus(),
    _getData: () => _getData(),
    setIsCollapseSidebar: () => setIsCollapseSidebar(),
    onResetDashboardDeliveryData: jest.fn(),
    handleErrorLogout: () => handleErrorLogout(),
    getAccountStatus
  }
}));
