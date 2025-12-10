<template>
  <div class="filter-section flex flex-row justify-between">
    <div>
      <LpButton
        v-if="!isConsole"
        textColor="white"
        title="Ambil Tiket DEX"
        fontWeight="semibold"
        @click="takeTicketDex"
      />
    </div>
    <div
      :class="
        `w-1/2 flex flex-row items-center ${isAgentDexL2 ? '' : 'justify-end'}`
      "
    >
      <Search
        v-if="!isAgentDexL1"
        :onInput="onSearch"
        :onClear="clearSearch"
        :value="searchValue"
        class="w-full mt-2"
        placeholder="Cari Tiket / No. STT"
      />
      <div v-if="isConsole" class="w-full mt-2">
        <time-range-picker
          :startDate="startDate"
          :endDate="endDate"
          @select="setDateRange"
          default="hari ini"
          showOptions="custom, hari ini, 7 hari terakhir, 14 hari terakhir"
          :minDate="minDate"
          :maxDate="maxDate"
          @dayClick="setDay"
          :positionX="-200"
        />
      </div>
      <div
        v-if="!isConsole"
        :class="`mt-2 ${isAgentDexL2 ? 'w-full' : 'w-1/2'}`"
      >
        <MultipleSelectSearch
          @filter="getReasonList"
          @change="onSelectReasonType"
          @blur="onBlur"
          :options="reasonList"
          v-model="reasonValue"
          :placeholder="
            !reasonValue.length
              ? 'Pilih Alasan'
              : `${reasonValue[0]?.name},${reasonValue[1]?.name || ''}...`
          "
          keyName="name"
          keyValue="value"
          :isLoading="isLoadingDex"
          showReset
          ableToDeleteInModal
          :showSelected="false"
        />
      </div>
      <div class="p-field-checkbox flex flex-row ml-4" v-if="isAgentDexL2">
        <Checkbox
          class="pt-4"
          id="dispute"
          @change="onCheckbox"
          v-model="isDispute"
          :binary="true"
        />
        <label
          for="mixpack"
          class="ml-3 pt-4 font-montserrat text-gray-lp-300 text-12px xxl:text-14px"
          >Sanggah</label
        >
      </div>
      <div class="p-field-checkbox flex flex-row ml-4" v-if="isAgentDexL2">
        <Checkbox
          class="pt-4"
          id="L1"
          @change="onCheckbox"
          v-model="isL1"
          :binary="true"
        />
        <label
          for="mixpack"
          class="ml-3 pt-4 font-montserrat text-gray-lp-300 text-12px xxl:text-14px"
          >L1</label
        >
      </div>
      <div class="p-field-checkbox flex flex-row ml-4" v-if="isConsole">
        <Checkbox
          class="pt-4"
          id="dispute"
          @change="onCheckbox"
          v-model="isDEL"
          :binary="true"
        />
        <label
          for="mixpack"
          class="ml-3 pt-4 font-montserrat text-gray-lp-300 text-12px xxl:text-14px"
          >DEL</label
        >
      </div>
      <div class="p-field-checkbox flex flex-row ml-4" v-if="isConsole">
        <Checkbox
          class="pt-4"
          id="L1"
          @change="onCheckRTS"
          v-model="isRTS"
          :binary="true"
        />
        <label
          for="mixpack"
          class="ml-3 pt-4 font-montserrat text-gray-lp-300 text-12px xxl:text-14px"
          >RTS</label
        >
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { RequestDexAssessmentL1, RequestDexAssessmentSummary } from "@/domain/entities/DexAssessment";
import { ReasonData } from "@/domain/entities/PodDex";
import { Vue, prop, Options } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  data = prop<any>({
    default: []
  });
  roleType = prop<string>({
    default: ""
  });
}
@Options({
  components: { Checkbox }
})
export default class FilterSection extends Vue.with(Props) {
  mounted() {
    this.getReasonList();
  }
  isDispute = false;
  isL1 = false;
  isDEL = false;
  isRTS = false;

  get isAgentDexL1() {
    return this.roleType === "Agent DEX L1";
  }
  get isAgentDexL2() {
    return this.roleType === "Agent DEX L2";
  }

  get isConsole() {
    return AccountController.accountData.isConsoleAccount;
  }

  get isLoadingReasonDex() {
    return PodDexController.isLoadingDex;
  }
  getReasonList() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "DEX",
        reasonStatus: "active"
      })
    );
  }
  get reasonList() {
    const res: any = [];
    PodDexController.reasonList.forEach((key: ReasonData) => {
      res.push({
        name: `${key.reasonCode} - ${key.reasonDescription}`,
        value: key.reasonCode
      });
    });
    return res;
  }

  reasonValue = [];
  async onCheckRTS() {
    let statusFollowup = "";
    if (this.isRTS) {
      statusFollowup = "rts";
      this.isDEL = false;
    }
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setInfiniteScroll(false);
    await DexAssessmentController.setStatusFollowup(statusFollowup);
    await DexAssessmentController.fetchData();
  }

  async onCheckbox() {
    const result: any = [];
    let statusFollowup = "";
    if (this.isDispute) {
      result.push("dispute");
    }
    if (this.isL1) {
      result.push("l2");
    }
    if (this.isDEL) {
      statusFollowup = "del";
      this.isRTS = false;
    }
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setInfiniteScroll(false);
    await DexAssessmentController.setTicketTypes(result);
    await DexAssessmentController.setStatusFollowup(statusFollowup);
    await DexAssessmentController.fetchData();
  }
  onSelectReasonType(value: any) {
    const mappingValue = value.map((key: any) => key.value);
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setInfiniteScroll(false);
    DexAssessmentController.setFilterReasonCode(mappingValue.toString());
    DexAssessmentController.fetchData();
  }
  async takeTicketDex() {
    DexAssessmentController.setIsFirstLanding(true);
    await DexAssessmentController.assignDexAssessment();
    await DexAssessmentController.getDexAssessmentSummary(
      new RequestDexAssessmentSummary({
        startDate: DexAssessmentController.filter.startDate
          ? new Date(DexAssessmentController.filter.startDate).toLocaleDateString("fr-CA")
          : "",
        endDate: DexAssessmentController.filter.endDate
          ? new Date(DexAssessmentController.filter.endDate).toLocaleDateString("fr-CA")
          : ""
    }));
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setInfiniteScroll(false);
    await DexAssessmentController.getDexAssessmentList(
      new RequestDexAssessmentL1({
        page: 1,
        limit: DexAssessmentController.dexAssessmentList.pagination.limit,
        reasonCode: DexAssessmentController.filter.reasonCode
      })
    );
    DexAssessmentController.setIsFirstLanding(false);
  }
  //Filter Search
  search = "";
  onSearch(value: string) {
    DexAssessmentController.setInfiniteScroll(false);
    DexAssessmentController.searchAction(value);
  }
  get searchValue() {
    return DexAssessmentController.search;
  }
  clearSearch() {
    DexAssessmentController.clear();
    DexAssessmentController.setInfiniteScroll(false);
    this.search = "";
  }
  onBlur() {
    PodDexController.setLoadingDex(true);
  }
  // filter date
  minDate: any = null;
  maxDate: any = null;
  isStartDate = true;
  setDay(day: any) {
    if (this.isStartDate) {
      DexAssessmentController.setStartDate(null);
      DexAssessmentController.setEndDate(null);
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - 13)
      );
      this.maxDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() + 13)
      );
      this.isStartDate = false;
    } else {
      this.endDate && (this.isStartDate = true);
    }
  }

  get startDate() {
    return DexAssessmentController.filter.startDate;
  }

  get endDate() {
    return DexAssessmentController.filter.endDate;
  }

  setDateRange(value: Array<any>) {
    DexAssessmentController.setStartDate(value[0]);
    DexAssessmentController.setEndDate(value[1]);
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setInfiniteScroll(false);
    DexAssessmentController.getDexAssessmentSummary(
      new RequestDexAssessmentSummary({
        startDate: DexAssessmentController.filter.startDate
          ? new Date(DexAssessmentController.filter.startDate).toLocaleDateString("fr-CA")
          : "",
        endDate: DexAssessmentController.filter.endDate
          ? new Date(DexAssessmentController.filter.endDate).toLocaleDateString("fr-CA")
          : ""
    }));
    value[0] && value[1] && DexAssessmentController.fetchData();
  }
}
</script>
<style>
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.filter-section ::v-deep(.time-range-picker-content) {
  transform: scale(0.8);
  top: 20px;
  left: -63px;
}

.filter-section ::v-deep(#time-range-picker) {
  width: 269px;
}
</style>
