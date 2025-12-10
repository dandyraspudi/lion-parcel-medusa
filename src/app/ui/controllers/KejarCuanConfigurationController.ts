/* eslint-disable @typescript-eslint/camelcase */
import {
  Action,
  getModule,
  Module,
  Mutation,
  VuexModule
} from "vuex-module-decorators";
import store from "@/store";
import { Pagination } from "@/domain/entities/Pagination";
import {
  KejarCuanConfigurationForm,
  KejarCuanConfigurationDetail,
  KejarCuanConfigurationList,
  KejarCuanDetailDashboard,
  MileStoneData
} from "@/domain/entities/KejarCuan";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { KejarCuanConfigurationPresenter } from "@/app/ui/presenters/KejarCuanConfigurationPresenter";
import { container } from "tsyringe";
import {
  AddKejarCuanConfigurationApiRequest,
  EditKejarCuanConfigurationApiRequest,
  ForceStopKejarCuanApiRequest
} from "@/data/payload/api/KejarCuanApiRequest";
import {
  dateToDateString,
  parsingErrorResponse,
  formatPrice
} from "@/app/infrastructures/misc/Utils";

export interface KejarCuanConfigurationState {
  isLoading: boolean;
  isError: boolean;
  errorCause: string;
  kejarCuanConfigurationList: KejarCuanConfigurationList;
  kejarCuanDetailDashboard: KejarCuanDetailDashboard;
  totalActiveMilestone: number;
  activeMilestone: MileStoneData;
  stepperList: MileStoneData;
  termAndcondition: string;
  statusActive: number;
  gift: string;
  currentLevel: string;
  descriptionLevel: string;
  campaignId: number;
}
@Module({
  namespaced: true,
  dynamic: true,
  store,
  name: "kejar-cuan-configuration"
})
class KejarCuanConfigurationStore extends VuexModule
  implements KejarCuanConfigurationState {
  public isLoading = false;
  public isLoadingDetail = false;
  public isErrorDetail = false;
  public isError = false;
  public errorCause = "";
  public kejarCuanConfigurationForm = new KejarCuanConfigurationForm();
  public errorCauseDetail = "";
  public detailKejarCuan = new KejarCuanConfigurationDetail();
  public kejarCuanConfigurationList = new KejarCuanConfigurationList(
    new Pagination(1, 10),
    []
  );
  public totalActiveMilestone = 0;
  public activeMilestone = new MileStoneData();
  public stepperList = new MileStoneData();
  public termAndcondition = "";
  public statusActive = 0;
  public gift = "";
  public currentLevel = "";
  public descriptionLevel = "";
  public campaignId = 0;

  @Action
  forceStopKejarCuanConfiguration(params: { id: number }) {
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    const presenter = container.resolve(KejarCuanConfigurationPresenter);
    const payload = new ForceStopKejarCuanApiRequest({ id: params.id });
    return presenter
      .forceStopKejarCuanConfiguration(payload)
      .then(() => {
        return true;
      })
      .catch((err: any) => {
        MainAppController.showErrorMessage(
          parsingErrorResponse(err, "Pemberhentian Gagal !", () =>
            this.forceStopKejarCuanConfiguration(payload)
          )
        );
        return false;
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }
  public kejarCuanDetailDashboard = new KejarCuanDetailDashboard();

  @Action
  public async getInformationDetailKejarcuan(params: {
    campaignId: number;
    posId: number;
  }) {
    this.setLoading(true);
    const presenter = container.resolve(KejarCuanConfigurationPresenter);
    presenter
      .getInformationDetailKejarcuan(params.campaignId, params.posId)
      .then((res: KejarCuanDetailDashboard) => {
        this.setKejarcuanDetailDashboard(res);
        this.getKejarCuanConfigurationList({
          page: 1,
          limit: 1,
          status: "ACTIVE",
          search: ""
        });
        this.setError(false);
        this.setErrorCause("");
      })
      .catch(error => {
        this.setError(true);
        this.setErrorCause(error.response ? "server" : "internet");
      })
      .finally(() => {
        this.setLoading(false);
      });
  }

  // get list
  @Action
  public async getKejarCuanConfigurationList(params: {
    page: number;
    limit: number;
    status: string;
    search: string;
  }): Promise<boolean> {
    this.setLoading(true);
    const presenter = container.resolve(KejarCuanConfigurationPresenter);
    return await presenter
      .getListKejarCuanConfiguration(
        params.page,
        params.limit,
        params.status,
        params.search
      )
      .then((res: KejarCuanConfigurationList) => {
        this.setKejarCuanConfigList(res);
        if (res.data.length > 0) {
          this.setCampaignId(res.data[0].id);
          this.setTermAndcondition(res.data[0].toc);
          this.setActiveMileStone(res.data[0].milestones);
          this.setTotalActiveMileStone(res.data[0].milestones.length);
        }
        this.setError(false);
        this.setErrorCause("");
        return !!res.data.length;
      })
      .catch((err: any) => {
        this.setError(true);
        this.setErrorCause(err.response ? "server" : "internet");
        return false;
      })
      .finally(() => {
        this.setLoading(false);
      });
  }

  @Action
  public initKejarCuanConfigurationList() {
    this.setFirst();
    this.getKejarCuanConfigurationList({
      page: this.kejarCuanConfigurationList.pagination.page,
      limit: this.kejarCuanConfigurationList.pagination.limit,
      status: "",
      search: ""
    });
  }

  @Mutation
  public setKejarCuanConfigList(params: KejarCuanConfigurationList) {
    this.kejarCuanConfigurationList = params;
  }

  @Mutation
  public setCampaignId(id: number) {
    this.campaignId = id;
  }

  @Mutation
  setTotalActiveMileStone(total: number) {
    this.totalActiveMilestone = total;
  }

  @Mutation
  public setActiveMileStone(sources: any) {
    const data = sources.slice(0, 30);
    const reachMileStoneId = this.kejarCuanDetailDashboard.krMilestoneReachId;
    this.statusActive =
      data.findIndex((item: any) => item.mileStoneId === reachMileStoneId) + 1;
    this.gift =
      this.statusActive > 0
        ? data[this.statusActive - 1].mileStonePrizeDescription
        : "";
    this.currentLevel = this.kejarCuanDetailDashboard.krMilestoneReachName;

    // steppers
    this.stepperList = data.map((item: any, index: any) => ({
      chip: item.mileStoneName,
      tooltip: `Kejarcuan sebesar ${formatPrice(
        item.mileStoneLimitReach
      )} untuk mendapatkan hadiah pada level ${index + 1}`,
      progress: item.mileStoneLimitReach
    }));

    // cards
    this.activeMilestone = data.map((item: any, index: number) => {
      return {
        icon: index + 1,
        level: item.mileStoneName,
        active: this.statusActive >= index + 1 ? true : false,
        description: item.mileStonePrizeDescription
      };
    });

    this.descriptionLevel =
      this.statusActive === data.length
        ? "Anda sudah di level teratas"
        : `${formatPrice(
            data[this.statusActive].mileStoneLimitReach -
              this.kejarCuanDetailDashboard.krTotalRevenue
          )} lagi menuju ${
            data[this.statusActive].mileStoneName
          } & hadiah selanjutnya. Periode ${dateToDateString(
            this.kejarCuanConfigurationList.data[0].validDateStart
          )} - ${dateToDateString(
            this.kejarCuanConfigurationList.data[0].validDateEnd
          )}`;
  }
  @Mutation
  setTermAndcondition(content: string) {
    this.termAndcondition = content;
  }

  //get detail
  @Action
  getDetailKejarCuanConfiguration(id: number) {
    this.setLoadingDetail(true);
    const presenter = container.resolve(KejarCuanConfigurationPresenter);
    return presenter
      .getDetailKejarCuanConfiguration(id)
      .then((res: KejarCuanConfigurationDetail) => {
        this.setDetailKejarCuanConfig(res);
        this.setErrorDetail(false);
        this.setErrorCauseDetail("");
      })
      .catch((err: any) => {
        this.setErrorDetail(true);
        this.setErrorCauseDetail(err.response ? "server" : "internet");
      })
      .finally(() => {
        this.setLoadingDetail(false);
      });
  }

  @Mutation
  setLoadingDetail(bool: boolean) {
    this.isLoadingDetail = bool;
  }
  @Mutation
  setErrorCauseDetail(val: string) {
    this.errorCauseDetail = val;
  }
  @Mutation
  setErrorDetail(bool: boolean) {
    this.isErrorDetail = bool;
  }

  @Mutation
  setDetailKejarCuanConfig(obj: KejarCuanConfigurationDetail) {
    this.detailKejarCuan = obj;
  }

  @Mutation
  private async setFirst() {
    this.kejarCuanConfigurationList.pagination.page = 1;
    this.kejarCuanConfigurationList.pagination.limit = 10;
  }

  @Mutation
  setLoading(bool: boolean) {
    this.isLoading = bool;
  }
  @Mutation
  setErrorCause(val: string) {
    this.errorCause = val;
  }
  @Mutation
  setError(bool: boolean) {
    this.isError = bool;
  }

  @Mutation
  mutateKejarCuanConfigurationForm(model: KejarCuanConfigurationForm) {
    this.kejarCuanConfigurationForm = new KejarCuanConfigurationForm(model);
  }

  @Mutation
  setKejarcuanDetailDashboard(data: KejarCuanDetailDashboard) {
    this.kejarCuanDetailDashboard = data;
  }

  @Action
  public addKejarCuanConfiguration() {
    MainAppController.showLoading();
    MainAppController.closeErrorMessage();
    const presenter = container.resolve(KejarCuanConfigurationPresenter);
    const payload = new AddKejarCuanConfigurationApiRequest({
      name: this.kejarCuanConfigurationForm.name,
      startDate: this.kejarCuanConfigurationForm.validStartDate,
      endDate: this.kejarCuanConfigurationForm.validEndDate,
      minimumRevenue: this.kejarCuanConfigurationForm.minimumRevenue,
      maximumRevenue: this.kejarCuanConfigurationForm.maximumRevenue,
      termsAndConditions: this.kejarCuanConfigurationForm.termsAndConditions,
      milestones: this.kejarCuanConfigurationForm.milestones
    });
    return presenter
      .addKejarCuanConfiguration(payload)
      .then(() => {
        return true;
      })
      .catch((err: any) => {
        MainAppController.showErrorMessage(
          parsingErrorResponse(err, "Pembuatan Gagal !", () =>
            this.addKejarCuanConfiguration()
          )
        );
        return false;
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }

  @Action
  public editKejarCuanConfiguration(id: number) {
    MainAppController.showLoading();
    MainAppController.closeErrorMessage();
    const presenter = container.resolve(KejarCuanConfigurationPresenter);

    const payload = new EditKejarCuanConfigurationApiRequest({
      startDate: this.kejarCuanConfigurationForm.validStartDate,
      endDate: this.kejarCuanConfigurationForm.validEndDate,
      termsAndConditions: this.kejarCuanConfigurationForm.termsAndConditions,
      milestonesUpdate: this.kejarCuanConfigurationForm.milestones.filter(
        milestone => milestone.isNewMileStone === false
      ),
      milestonesInsert: this.kejarCuanConfigurationForm.milestones.filter(
        milestone => milestone.isNewMileStone === true
      )
    });
    return presenter
      .editKejarCuanConfiguration(id, payload)
      .then(() => {
        return true;
      })
      .catch((err: any) => {
        MainAppController.showErrorMessage(
          parsingErrorResponse(err, "Perubahan Gagal !", () =>
            this.addKejarCuanConfiguration()
          )
        );
        return false;
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }
}

export const KejarCuanConfigurationController = getModule(
  KejarCuanConfigurationStore
);
