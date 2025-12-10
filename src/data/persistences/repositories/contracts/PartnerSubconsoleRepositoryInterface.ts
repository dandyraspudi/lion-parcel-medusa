import { PartnerSubconsoleEntities } from "@/domain/entities/PartnerSubconsole";

export interface PartnerSubconsoleRepositoryInterface {
  getPartnerSubconsoleList(
    search: string,
    page: number,
    limit: number,
    useLocation: boolean,
    isDefaultLocation: boolean,
    cityCode: string,
    districtCode: string,
    status: string,
    contractStatus: string
  ): Promise<PartnerSubconsoleEntities>;
}
