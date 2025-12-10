import { Pagination } from "./Pagination";

export enum Status {
  active = "active",
  waiting = "waiting",
  expired = "expired"
}

export enum MileStonePrizeTypes {
  money = "uang",
  gift = "barang"
}

export class KejarCuanConfigurationList {
  pagination: Pagination;
  data: KejarCuanConfigurationListData[];
  constructor(pagination: Pagination, data: KejarCuanConfigurationListData[]) {
    this.pagination = pagination;
    this.data = data;
  }
}

export class KejarCuanConfigurationListData {
  id = 0;
  name = "";
  startDate = "";
  endDate = "";
  createdAt = "";
  createdBy = "";
  status = "";
  minIncome = 0;
  maxIncome = 0;
  milestones: MileStoneData[] = [];
  toc = "";
  type = "";
  updated_at = "";
  updated_by = 0;
  validDateEnd = "";
  validDateStart = "";
  constructor(fields?: Partial<KejarCuanConfigurationListData>) {
    Object.assign(this, fields);
  }
}

export class KejarCuanConfigurationDetail {
  id = 0;
  name = "";
  validStartDate = new Date();
  validEndDate = new Date();
  minimumRevenue = "";
  maximumRevenue = "";
  appliedTo = "All POS";
  milestones: MileStoneData[] = [];
  termsAndConditions = "";
  status = "";
  createdAt = "";
  updatedAt = "";
  createdBy = "";
  updatedBy = "";
  constructor(fields?: Partial<KejarCuanConfigurationDetail>) {
    Object.assign(this, fields);
  }
}

export class MileStoneData {
  mileStoneId = 0;
  mileStoneName = "";
  mileStoneLimitReach = "";
  mileStonePrizeType: any = "";
  mileStonePrizeDescription = "";
  isNewMileStone = false;
  constructor(fields?: Partial<MileStoneData>) {
    Object.assign(this, fields);
  }
}

export class KejarCuanProgress {
  totalStt = 0;
  totalRevenue = 0;
  constructor(fields?: Partial<KejarCuanProgress>) {
    Object.assign(this, fields);
  }
}

export class KejarCuanConfigurationForm {
  id = 0;
  name = "";
  minimumRevenue = "";
  maximumRevenue = "";
  validStartDate = new Date(new Date().setDate(new Date().getDate() + 1));
  validEndDate = new Date(new Date().setDate(new Date().getDate() + 2));
  appliedTo = "All POS";
  milestones: MileStoneData[] = [
    {
      mileStoneId: 0,
      mileStoneName: "",
      mileStoneLimitReach: "",
      mileStonePrizeType: "",
      mileStonePrizeDescription: "",
      isNewMileStone: false
    }
  ];
  termsAndConditions = "";
  status = "";
  constructor(fields?: Partial<KejarCuanConfigurationForm>) {
    Object.assign(this, fields);
  }
}

export class KejarCuanDetailDashboard {
  krId = 0;
  krPosId = 0;
  krPosName = "";
  krPosCode = "";
  krPosLocation = "";
  krPosAddress = "";
  krTotalRevenue = 0;
  krTotalStt = 0;
  krMilestoneReachId = 0;
  krMilestoneReachName = "";
  krCampaignId = 0;
  krCampaignName = "";
  krCreatedAt = "";
  krUpdatedAt = "";
  constructor(fields?: Partial<KejarCuanDetailDashboard>) {
    Object.assign(this, fields);
  }
}
