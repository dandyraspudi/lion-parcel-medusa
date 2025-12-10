import { AxiosResponse } from "axios";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  KejarCuanConfigurationList,
  KejarCuanConfigurationListData,
  KejarCuanConfigurationDetail,
  KejarCuanProgress,
  KejarCuanDetailDashboard,
  MileStoneData,
  MileStonePrizeTypes
} from "@/domain/entities/KejarCuan";
import { Pagination } from "@/domain/entities/Pagination";

export class KejarCuanConfigurationMapper {
  public convertKejarCuanConfigurationListFromApi(
    res: AxiosResponse<any>
  ): KejarCuanConfigurationList {
    const { data } = res;
    return new KejarCuanConfigurationList(
      new Pagination(data.meta.page, data.meta.limit),
      data.data
        ? data.data.map(
            (item: any) =>
              new KejarCuanConfigurationListData({
                id: item.ck_id,
                name: item.ck_name,
                status: item.ck_status.toLowerCase(),
                startDate: item.ck_valid_date_start,
                endDate: item.ck_valid_date_end,
                createdAt: item.ck_created_at,
                createdBy: item.ck_created_by_name,
                minIncome: item.ck_min_income,
                maxIncome: item.ck_max_income,
                milestones: item.ck_milestones.length
                  ? item.ck_milestones.map(
                      (milestone: any) =>
                        new MileStoneData({
                          mileStoneId: milestone.ckm_id,
                          mileStoneName: milestone.ckm_name,
                          mileStoneLimitReach: milestone.ckm_limit_income,
                          mileStonePrizeType: milestone.ckm_bonus_type,
                          mileStonePrizeDescription: milestone.ckm_bonus_detail
                        })
                    )
                  : [],
                toc: item.ck_toc,
                type: item.ck_type,
                validDateStart: item.ck_valid_date_start,
                validDateEnd: item.ck_valid_date_end
              })
          )
        : []
    );
  }

  public convertKejarCuanConfigurationDetailFromApi(
    res: AxiosResponse
  ): KejarCuanConfigurationDetail {
    const {
      data: { data }
    } = res;
    return new KejarCuanConfigurationDetail({
      id: data.ck_id,
      name: data.ck_name,
      minimumRevenue: data.ck_min_income.toString().replace(".", ","),
      maximumRevenue: data.ck_max_income.toString().replace(".", ","),
      appliedTo: data.ck_type === "All Pos" ? "All POS" : "-",
      validStartDate: new Date(data.ck_valid_date_start),
      validEndDate: new Date(data.ck_valid_date_end),
      termsAndConditions: data.ck_toc.replaceAll("\r\n", "\n"),
      status: data.ck_status.toLowerCase(),
      createdBy: data.ck_created_by_name,
      createdAt: data.ck_created_at,
      updatedBy: data.ck_updated_by_name,
      updatedAt: data.ck_updated_at,
      milestones: data.ck_milestones
        ? data.ck_milestones.map(
            (key: any) =>
              new MileStoneData({
                mileStoneId: key.ckm_id,
                mileStoneName: key.ckm_name,
                mileStoneLimitReach: key.ckm_limit_income
                  .toString()
                  .replace(".", ","),
                mileStonePrizeType:
                  key.ckm_bonus_type === "cash"
                    ? MileStonePrizeTypes.money
                    : MileStonePrizeTypes.gift,
                mileStonePrizeDescription:
                  key.ckm_bonus_type === "cash"
                    ? key.ckm_bonus_detail.toString().replace(".", ",")
                    : key.ckm_bonus_detail
              })
          )
        : []
    });
  }

  public convertKejarCuanProgressFromApi(
    res: AxiosResponse
  ): KejarCuanProgress {
    const {
      data: { data }
    } = res;
    return new KejarCuanProgress({
      totalStt: data.total_stt,
      totalRevenue: data.total_revenue
    });
  }

  public convertPayloadData(res: AxiosResponse<any>): ResponsePayload {
    const { data } = res;
    return new ResponsePayload({
      success: data.success,
      message: data.message
    });
  }

  public convertKejarCuanDetailDashboardFromApi(
    res: AxiosResponse
  ): KejarCuanDetailDashboard {
    const {
      data: { data }
    } = res;
    return new KejarCuanDetailDashboard({
      krId: data.kr_id,
      krPosId: data.kr_pos_id,
      krPosName: data.kr_pos_name,
      krPosCode: data.kr_pos_code,
      krPosLocation: data.kr_pos_location,
      krPosAddress: data.kr_pos_address,
      krTotalRevenue: data.kr_total_revenue,
      krTotalStt: data.kr_total_stt,
      krMilestoneReachId: data.kr_milestone_reach_id,
      krMilestoneReachName: data.kr_milestone_reach_name,
      krCampaignId: data.kr_campaign_id,
      krCampaignName: data.kr_campaign_name,
      krCreatedAt: data.kr_created_at,
      krUpdatedAt: data.kr_updated_at
    });
  }
}
