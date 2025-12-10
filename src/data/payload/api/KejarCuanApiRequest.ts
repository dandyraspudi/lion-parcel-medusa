/* eslint-disable @typescript-eslint/camelcase */
import {
  EditKejarCuanRequestInterface,
  KejarCuanRequestInterface
} from "@/data/payload/contracts/KejarCuanRequest";
import { MileStoneData } from "@/domain/entities/KejarCuan";
import {
  parseInputFloatToFloat,
  toFormDataUtils
} from "@/app/infrastructures/misc/Utils";
import moment from "moment";

export class AddKejarCuanConfigurationApiRequest
  implements KejarCuanRequestInterface {
  name = "";
  startDate = new Date();
  endDate = new Date();
  minimumRevenue = "";
  maximumRevenue = "";
  termsAndConditions = "";
  milestones: MileStoneData[] = [];

  constructor(fields?: Partial<AddKejarCuanConfigurationApiRequest>) {
    Object.assign(this, fields);
  }

  public toJSON() {
    return JSON.stringify({
      name: this.name,
      min_income: parseInputFloatToFloat(this.minimumRevenue),
      max_income: parseInputFloatToFloat(this.maximumRevenue),
      valid_date_start: moment(this.startDate)
        .format("YYYY-MM-DD")
        .concat(" 00:00:01"),
      valid_date_end: moment(this.endDate)
        .format("YYYY-MM-DD")
        .concat(" 23:59:59"),
      toc: this.termsAndConditions,
      type: "All Pos",
      milestone: this.milestones.map((e: MileStoneData) => {
        return {
          name: e.mileStoneName,
          limit_income: parseInputFloatToFloat(e.mileStoneLimitReach),
          bonus_type: e.mileStonePrizeType?.value === "uang" ? "cash" : "item",
          bonus_detail:
            e.mileStonePrizeType?.value === "uang"
              ? parseInputFloatToFloat(e.mileStonePrizeDescription).toString()
              : e.mileStonePrizeDescription
        };
      })
    });
  }
}

export class ForceStopKejarCuanApiRequest implements KejarCuanRequestInterface {
  id = 0;

  constructor(fields?: Partial<ForceStopKejarCuanApiRequest>) {
    Object.assign(this, fields);
  }
  public toJSON() {
    return JSON.stringify({
      id: this.id
    });
  }
}

export class EditKejarCuanConfigurationApiRequest
  implements EditKejarCuanRequestInterface {
  startDate = new Date();
  endDate = new Date();
  termsAndConditions = "";
  milestonesUpdate: MileStoneData[] = [];
  milestonesInsert: MileStoneData[] = [];

  constructor(fields?: Partial<EditKejarCuanConfigurationApiRequest>) {
    Object.assign(this, fields);
  }

  public toFormData(): FormData {
    return toFormDataUtils({
      startdate: moment(this.startDate).format("YYYY-MM-DD"),
      enddate: moment(this.endDate).format("YYYY-MM-DD"),
      toc: this.termsAndConditions,
      milestone_update: JSON.stringify(
        this.milestonesUpdate.map((e: MileStoneData) => ({
          milestone_id: e.mileStoneId,
          milestone_name: e.mileStoneName,
          milestone_limit_reach: parseInputFloatToFloat(e.mileStoneLimitReach),
          milestone_prize_type:
            e.mileStonePrizeType?.value === "uang" ? "cash" : "item",
          milestone_prize:
            e.mileStonePrizeType?.value === "uang"
              ? parseInputFloatToFloat(e.mileStonePrizeDescription).toString()
              : e.mileStonePrizeDescription
        }))
      ),
      milestone_insert: JSON.stringify(
        this.milestonesInsert.map((e: MileStoneData) => ({
          milestone_id: e.mileStoneId,
          milestone_name: e.mileStoneName,
          milestone_limit_reach: parseInputFloatToFloat(e.mileStoneLimitReach),
          milestone_prize_type:
            e.mileStonePrizeType?.value === "uang" ? "cash" : "item",
          milestone_prize:
            e.mileStonePrizeType?.value === "uang"
              ? parseInputFloatToFloat(e.mileStonePrizeDescription).toString()
              : e.mileStonePrizeDescription
        }))
      )
    });
  }
}
