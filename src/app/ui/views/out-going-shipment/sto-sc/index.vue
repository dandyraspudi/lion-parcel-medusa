<template>
  <div
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div
      class="flex flex-col justify-between items-start border-b border-gray-lp-400 z-20 relative py-6"
    >
      <div class="flex flex-row align-middle items-center justify-between w-full">
        <div
          class="text-20px text-black-lp-200 flex flex-row items-center flex-no-wrap relative"
        >
          <span class="mr-8 font-semibold" style="align-self: center">{{
            getTitle
          }}</span>
          <time-range-picker
            :startDate="periodeStart"
            :endDate="periodeEnd"
            @select="setPeriode"
            default="7 hari terakhir"
            class="ml-2"
            ref="datePicker"
          />
        </div>
      </div>
    </div>
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400 pt-6">
      <div
        v-for="(tab, index) in tabs"
        :key="tab.name"
        :class="`flex flex-row items-center justify-center self-center
        ${
          isTabActive(tab.name)
            ? 'text-red-lp-100 border-b-2 border-red-lp-100'
            : 'text-gray-lp-600'
        }`"
      >
        <button
          @click="changeTabs(tab.name)"
          :class="`pb-4 font-semibold hover:text-red-lp-100 focus:outline-none`"
        >
          {{ tab.title }}
        </button>
        <img
          :src="
            require(`@/app/ui/assets/svg/${
              tab.isActiveTooltip ? 'info-red' : 'info'
            }.svg`)
          "
          class="ml-3 mb-4 h-auto xxl:h-5 cursor-pointer"
          alt="info"
          @mouseenter="toggleTooltip($event, index)"
          @mouseleave="toggleTooltip($event, index)"
        />
      </div>
      <OverlayPanel
        ref="opTooltip"
        v-for="(tab, index) in tabs"
        :key="tab.name"
        appendTo="body"
        class="w-1/5"
      >
        <div
          class="py-2 font-normal text-gray-lp-300 font-montserrat w-full flex flex-col text-12px"
        >
          {{
            !tabs[index].isActiveTooltip
              ? "Daftar paket dengan status STI-SC yang siap di proses ke STO-SC"
              : "Paket telah diserahkan oleh POS Cabang Utama/Sub consolidator ke Shuttle"
          }}
        </div>
      </OverlayPanel>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options } from "vue-class-component";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import { CARGO } from "@/app/infrastructures/misc/RolePermission";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { StiSCController } from "@/app/ui/controllers/StiSCController";
import { StoSCController } from "@/app/ui/controllers/StoSCController";
import { RequestListStoSC } from "@/domain/entities/StoSC";
@Options({
  components: {
    EmptyState,
    OverlayPanel,
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
    ableToCreate() {
      return checkRolePermission(CARGO.CREATE);
    },
    ableToViewDetail() {
      return checkRolePermission(CARGO.DETAIL);
    },
  },
})
export default class Cargo extends Vue {
  // Tabs
  tabs = [
    {
      name: "process-to-sto-sc",
      title: "Proses ke STO-SC",
      isActiveTooltip: false,
      tooltip: "",
    },
    { name: "list-sto-sc", title: "STO-SC", isActiveTooltip: false, tooltip: "" },
  ];

  changeTabs(value: string) {
    (this.$refs.datePicker as any)?.onSelectOption("7 hari terakhir", false);
    this.$router.push({
      name: value,
    });
    if (value.includes("process-to-sto-sc")) {
      StiSCController.setPeriodeStart(this.periodeStart);
      StiSCController.setPeriodeEnd(this.periodeEnd);
      StiSCController.setFirstPage();
      StiSCController.fetchStiSCList({isStoSc: true});
    } else {
      StoSCController.setFilterSTOSCList(
        new RequestListStoSC({
          startDate: this.periodeStart,
          endDate: this.periodeEnd,
          stoScNo: StoSCController.filterSTOSC.stoScNo,
        })
      );
      StoSCController.setFirstPage();
      StoSCController.fetchSTOSCList();
    }
  }

  isActiveTooltip = false;
  toggleTooltip(event: any, index: number) {
    this.tabs[index].isActiveTooltip = !this.tabs[index].isActiveTooltip;
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  unmounted() {
    this.periodeStart = "";
    this.periodeEnd = "";
    StiSCController.setPeriodeStart("" as any);
    StiSCController.setPeriodeEnd("" as any);
    StoSCController.setSearch("");
    StiSCController.setFirstPage();
  }

  fetchSTISC(name: string) {
    if (name.includes("process-to-sto-sc")) {
      StiSCController.setPeriodeStart(this.periodeStart);
      StiSCController.setPeriodeEnd(this.periodeEnd);
      StiSCController.setFirstPage();
      StiSCController.fetchStiSCList({isStoSc: true});
      return;
    }
    StoSCController.setFilterSTOSCList(
      new RequestListStoSC({
        page: StoSCController.stoSCList.pagination.page,
        limit: StoSCController.stoSCList.pagination.limit,
        startDate: this.periodeStart,
        endDate: this.periodeEnd,
        stoScNo: StoSCController.filterSTOSC.stoScNo,
      })
    );
    StoSCController.setFirstPage();
    StoSCController.fetchSTOSCList();
  }

  // filter date
  periodeStart: any = "";
  periodeEnd: any = "";

  setPeriode(value: Array<any>, isFetch: boolean) {
    this.periodeStart = value[0];
    this.periodeEnd = value[1];
    if (value[0] && value[1] && isFetch) {
      this.fetchSTISC(this.$route.path);
    }
  }
}
</script>
