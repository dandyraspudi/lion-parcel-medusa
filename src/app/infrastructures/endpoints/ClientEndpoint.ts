import { RequestApiClientMappingList } from "@/domain/entities/Client";
import { QueryParamsEntities } from "@/domain/entities/MainApp";

export class ClientEndpoints {
  getClient(
    page: number,
    limit: number,
    search: string,
    status: string,
    clientParentId?: number
  ) {
    return `/horde/v1/client?page=${page}&limit=${limit}&search=${encodeURIComponent(
      search
    )}&status=${status}${
      clientParentId ? `&client_parent_id=${clientParentId}` : ""
    }`;
  }
  getListClientRegistration(
    page: number,
    limit: number,
    search: string,
    status: string,
    type: string
  ) {
    return `/horde/v1/client/registration?page=${page}&limit=${limit}&search=${encodeURIComponent(
      search
    )}&status=${status}&sort_by=desc&type=${type}`;
  }
  getClientRegistrationDetail(id: number) {
    return `/horde/v1/client/registration/${id}`;
  }
  editClientRegistration() {
    return `/horde/v1/client/resubmit`;
  }
  editClientManagemetBasic() {
    return `/horde/v1/client`;
  }

  addClientRegistration() {
    return `/horde/v1/client`;
  }
  createClientBranch() {
    return `/horde/v1/client/branch`;
  }
  getListClientManagement(
    page: number,
    limit: number,
    search: string,
    searchCode: string,
    statusRates: string,
    statusClient: string,
    type: string
  ) {
    return `/horde/v1/client/management?search=${encodeURIComponent(
      search
    )}&search_code=${encodeURIComponent(
      searchCode
    )}&status_rates=${statusRates}&status_client=${statusClient}&page=${page}&limit=${limit}&type=${type}`;
  }
  getClientManagementDetail(id: number) {
    return `/horde/v1/client/management/${id}`;
  }
  editRenewRateClientManagement() {
    return "/horde/v1/client/management/renew-rate";
  }
  updateCurrentRates(): string {
    return "horde/v1/client/management/update-live-rate";
  }
  editCurrentRatePeriode() {
    return `/horde/v1/client/period`;
  }
  approveClientRegistration() {
    return `horde/v1/client/approve`;
  }
  rejectClientRegistration() {
    return `horde/v1/client/reject`;
  }
  addRenewRates() {
    return `horde/v1/client/management/renew-rate`;
  }
  approveRenewRates() {
    return `horde/v1/client/management/renew-rate/approve`;
  }
  rejectRenewRates() {
    return `horde/v1/client/management/renew-rate/reject`;
  }
  getListClientMapping(params: RequestApiClientMappingList): string {
    return `/horde/v1/client/name?search=${encodeURIComponent(
      params.search
    )}&limit=${params.limit}&page=${params.page}&is_branch=${
      params.isBranch
    }&is_parent=${params.isParent}`;
  }

  freezeUnfreezeClient(status: string) {
    return `/horde/v1/client/${status}`;
  }
  retryUploadClientRate() {
    return `/horde/v1/client/retry-upload-rate`;
  }

  getListClientPartner(
    page: number,
    limit: number,
    search: string,
    partnerType: string,
    type = "",
    isBranch = false,
    isParent = false,
    orderBy = "",
    sortBy = ""
  ) {
    return `/horde/v1/partner/client?page=${page}&limit=${limit}&search=${encodeURIComponent(
      search
    )}&partner_type=${partnerType}&type=${type}&is_branch=${isBranch}&is_parent=${isParent}&order_by=${orderBy}&sort_by=${sortBy}`;
  }
  getListClientParent() {
    return `/horde/v1/cargo-configuration/list-client-parent`;
  }
  getListOfActors(search: string) {
    return `/gober/v1/saldo_adjustment/actor_created?search=${encodeURIComponent(
      search
    )}&page=1&limit=10`;
  }
  clientManagementApi(params: any) {
    const query = new QueryParamsEntities(params);
    return `/horde/v1/client/management?${query.queryString}`;
  }
}
