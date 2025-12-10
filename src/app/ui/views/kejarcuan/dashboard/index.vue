<template>
  <PageDetailLazyLoad v-if="detail.loading" />
  <div
    v-else
    class="
      bg-white
      flex flex-col
      text-12px
      xxl:text-14px
      overflow-hidden
      h-screen
      relative
    "
  >
    <Header :currentRoutes="getCurrentRoute" />
    <ErrorMessage
      v-if="detail.error"
      :errorType="detail.errorCause"
      :onTryAgain="getDetail"
    />
    <div v-else class="flex flex-row w-full my-5 overflow-auto">
      <div class="w-14/20 pr-6">
        <div class="w-full py-4 text-3xl">
          <img
            :src="require(`@/app/ui/assets/svg/kejarcuan/kejarcuan-logo.svg`)"
            class="w-8/12"
            alt="kerjarcuan"
          />
          <Progress
            :detail="detail.detailInfo"
            :levels="detail.kejarCuanActiveData"
            :steppers="detail.stepperList"
            :gift="detail.gift"
          />
          <Reward :rewards="detail.rewards" />
        </div>
      </div>
      <div class="w-6/20">
        <Term
          :toc="detail.termAndcondition"
          :status-active="detail.statusActive"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Term from "./components/Term.vue";
import Reward from "./components/Reward.vue";
import Progress from "./components/Progress.vue";
import { KejarCuanConfigurationController } from "@/app/ui/controllers/KejarCuanConfigurationController";
import { AccountController } from "@/app/ui/controllers/AccountController";

@Options({
  components: {
    Term,
    Reward,
    Progress
  },
  computed: {
    getCurrentRoute() {
      return this.$route.meta.title.toUpperCase();
    }
  }
})
export default class Kejarcuan extends Vue {
  created() {
    this.getDetail();
  }

  async getDetail() {
    await KejarCuanConfigurationController.getInformationDetailKejarcuan({
      campaignId: Number(this.$route.params.id),
      posId: AccountController.accountData.account_type_detail.id
    });
  }

  get detail() {
    return {
      loading: KejarCuanConfigurationController.isLoading,
      error: KejarCuanConfigurationController.isError,
      errorCause: KejarCuanConfigurationController.errorCause,
      detailInfo: KejarCuanConfigurationController.kejarCuanDetailDashboard,
      kejarCuanActiveData:
        KejarCuanConfigurationController.kejarCuanConfigurationList.data[0],
      totalActiveMilestone:
        KejarCuanConfigurationController.totalActiveMilestone,
      termAndcondition: KejarCuanConfigurationController.termAndcondition,
      rewards: KejarCuanConfigurationController.activeMilestone,
      stepperList: KejarCuanConfigurationController.stepperList,
      statusActive: KejarCuanConfigurationController.statusActive,
      gift: KejarCuanConfigurationController.gift
    };
  }
}
</script>
