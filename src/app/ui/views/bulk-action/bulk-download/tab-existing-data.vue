<template>
  <DetailLayout :display-back="false" scrollSidebar noSpaceHeader>
    <template #data>
      <Search
        :onInput="onSearch"
        :onClear="onClearSearch"
        :value="searchValue"
        placeholder="Cari berkas"
        class="w-full"
      />
      <div class="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-6">
        <div
          v-for="(e, i) in filteredStepFillTemplate"
          :key="i"
          class="py-2 px-4 rounded-md border border-gray-lp-400"
        >
          <div class="text-red-lp-100 py-2 text-12px">Download csv</div>
          <div
            class="text-black-lp-200 py-2 text-12px xxl:text-14px font-semibold"
          >
            {{ e.title }}
          </div>
          <div class="flex flex-row items-center justify-between">
            <div class="text-gray-lp-300 py-2 text-12px">
              {{ e.description }}
            </div>
            <svg
              class="w-5 ml-4 cursor-pointer"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              @click="downloadExisting(e.service, e.type, e.title)"
            >
              <path
                fill="#A7A8AA"
                fill-rule="evenodd"
                d="M12 3c.552 0 1 .448 1 1v9.586l2.293-2.293c.39-.39 1.024-.39 1.414 0 .39.39.39 1.024 0 1.414l-4 4c-.39.39-1.024.39-1.414 0l-4-4c-.39-.39-.39-1.024 0-1.414.39-.39 1.024-.39 1.414 0L11 13.586V4c0-.552.448-1 1-1zM4 15c.552 0 1 .448 1 1v1c0 .53.21 1.04.586 1.414C5.96 18.79 6.47 19 7 19h10c.53 0 1.04-.21 1.414-.586C18.79 18.04 19 17.53 19 17v-1c0-.552.448-1 1-1s1 .448 1 1v1c0 1.06-.421 2.078-1.172 2.828C19.078 20.578 18.061 21 17 21H7c-1.06 0-2.078-.421-2.828-1.172C3.422 19.078 3 18.061 3 17v-1c0-.552.448-1 1-1z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    </template>
    <template #sub-data>
      <div>
        <ul v-for="(e, i) in tempList" :key="i" class="list-dash px-4">
          <li
            @click="downloadExisting(e.service, e.type, e.title)"
            class="text-red-lp-100 text-13px my-2 cursor-pointer"
          >
            {{ e.description }}
          </li>
        </ul>
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { downloadCsvFromCsvContent } from "@/app/infrastructures/misc/Utils";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { BulkDownloadController } from "@/app/ui/controllers/BulkDownloadController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { ReasonData } from "@/domain/entities/PodDex";

@Options({
  components: {
    DetailLayout
  }
})
export default class TabExistingData extends Vue {
  //   Search
  searchValue = "";
  onSearch(value: string) {
    this.searchValue = value;
  }
  onClearSearch() {
    this.searchValue = "";
  }

  get filteredStepFillTemplate() {
    return this.tempList.filter(item =>
      this.searchValue
        ? item.title.toLowerCase().includes(this.searchValue.toLowerCase())
        : true
    );
  }

  get accountType() {
    return AccountController.accountData.account_type;
  }
  get detailAccountType() {
    return AccountController.accountData.account_type_detail.type;
  }

  stepFillTemplate = [
    {
      title: "Permission List",
      description: "Data Permision List",
      service: "horde/v1",
      type: "account/role/permission/list/export_csv"
    },
    {
      title: "Role",
      description: "Data Role",
      service: "horde/v1",
      type: "account/role/list/export_csv"
    }
  ];

  internalTemplate = [
    {
      title: "eCargo Commodity",
      description: "Data eCargo Commodity",
      service: "horde/v1",
      type: "commodity/group/export_csv"
    },
    {
      title: "Commodity",
      description: "Data commodity",
      service: "horde/v1",
      type: "commodity/export_csv"
    },
    {
      title: "Location Country",
      description: "Data location country",
      service: "horde/v1",
      type: "country/export_csv"
    },
    {
      title: "Location City",
      description: "Data location city",
      service: "horde/v1",
      type: "city/export_csv"
    },
    {
      title: "Location District",
      description: "Data location district",
      service: "horde/v1",
      type: "district/export_csv"
    },
    {
      title: "Vendor",
      description: "Data vendor",
      service: "horde/v1",
      type: "vendor/export_csv"
    },
    {
      title: "Transport Vendor",
      description: "Data Transaport Vendor",
      service: "horde/v1",
      type: "transport/export_csv"
    },
    {
      title: "Leg",
      description: "Data Leg",
      service: "horde/v1",
      type: "leg/export_csv"
    },
    {
      title: "Route",
      description: "Data Route",
      service: "horde/v1",
      type: "route/export_csv"
    },
    {
      title: "Route Leg",
      description: "Data Route Leg",
      service: "horde/v1",
      type: "route/route-leg/export_csv"
    },
    {
      title: "SLA District",
      description: "Data SLA District",
      service: "horde/v1",
      type: "district/export_csv/sla"
    },
    {
      title: "SLA City",
      description: "Data SLA City",
      service: "horde/v1",
      type: "estimate/export_csv"
    },
    {
      title: "Cargo Config",
      description: "Data Cargo Config",
      service: "horde/v1",
      type: "cargo-configuration/export_csv"
    },
    {
      title: "AWB Reserve",
      description: "Data AWB Reserve",
      service: "hydra/v1",
      type: "cargo-reserve/export_csv"
    },
    {
      title: "Region",
      description: "Data Region",
      service: "horde/v1",
      type: "region/export-csv"
    },
    {
      title: "Region City",
      description: "Data Region City",
      service: "horde/v1",
      type: "region/region-city/export-csv"
    },
    {
      title: "Kargo Grouping",
      description: "Data Kargo Grouping",
      service: "horde/v1",
      type: "rtc_city_group/export_csv"
    },
    {
      title: "Reason HALCD",
      description: "Data Reason HALCD",
      service: "hydra/v1/reason",
      type: ""
    }
  ];

  get tempList() {
    if (this.accountType) {
      if (this.accountType === "internal") {
        return [...this.stepFillTemplate, ...this.internalTemplate];
      }
      if (this.accountType === "client" || this.detailAccountType === "pos") {
        return [
          ...this.stepFillTemplate,
          this.internalTemplate[1],
          this.internalTemplate[4]
        ];
      }
      return this.stepFillTemplate;
    }
    return [];
  }

  errorExport = false;
  async downloadExisting(service: string, type: string, title: string) {
    MainAppController.showLoading();

    let resp = {
      success: false,
      data: ""
    };
    if (title === "Reason HALCD") {
      await PodDexController.getReasonList(
        new ReasonListDex({
          statusCode: "HALCD",
          reasonStatus: "active"
        })
      );
      const header = "reason_code,reason_description";
      const data = PodDexController.reasonList.map(
        (item: ReasonData) => `${item.reasonCode},${item.reasonDescription}`
      );

      resp = {
        success: true,
        data: [header, ...data].join("\n")
      };
    } else {
      resp = await BulkDownloadController.getExistingData({
        service: service,
        type: type
      });
    }
    MainAppController.closeLoading();
    this.errorExport = !resp.success;
    if (resp.success) {
      downloadCsvFromCsvContent({
        fileName: `${title}.csv`,
        csvContent: resp.data
      });
    }
  }
}
</script>
