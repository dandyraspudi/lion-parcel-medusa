<template>
  <DetailLayout :display-back="false" scrollSidebar noSpaceHeader>
    <template #data>
      <Search
        :onInput="onSearch"
        :onClear="onClearSearch"
        :value="searchValue"
        placeholder="Cari template"
        class="w-full"
      />
      <div class="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-6">
        <div
          v-for="(e, i) in filteredStepFillTemplate"
          :key="i"
          class="py-2 px-4 rounded-md border border-gray-lp-400"
        >
          <div class="text-red-lp-100 py-2 text-12px">
            Download {{ e.extension }}
          </div>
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
              @click="onDownload(e.url, e.title, '.' + e.extension)"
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
        <div
          class="pb-2 font-bold text-black-lp-300 text-12px xxl:text-14px w-2/3"
        >
          Pelajari cara mengisi template dengan mendownload berkas dibawah ini.
        </div>
        <ul v-for="(e, i) in tempList" :key="i" class="list-dash px-4">
          <li
            @click="onDownload(e.url, e.title, `.${e.extension}`)"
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
import { downloadFile } from "@/app/infrastructures/misc/Utils";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ConfigBucketStorage } from "@/feature-flags/flags-config-bucket-storage";

@Options({
  components: {
    DetailLayout
  }
})
export default class TabTemplate extends Vue {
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

  stepFillTemplate = [
    {
      title: "List of Permission",
      description: "Template List of Permission",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/template-role-20210628.csv`,
      extension: "csv"
    },
    {
      title: "Role",
      description: "Template role",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/role1608520351.csv`,
      extension: "csv"
    },
    {
      title: "Account",
      description: "Template account",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/account1608519849.csv`,
      extension: "csv"
    },
    {
      title: "Manajemen Pelanggan",
      description: "Template manajemen pelanggan",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/manajemen-pelanggan-122024.csv`,
      extension: "csv"
    },
    {
      title: "Create Kategori Komoditas",
      description: "Template Create Kategori Komoditas",
      url: `https://dev-genesis.s3.ap-southeast-1.amazonaws.com/create_kategori_komoditas_01_2025.csv`,
      extension: "csv"
    }
  ];

  internalTemplate = [
    {
      title: "Syarat dokumen internasional",
      description: "Template syarat dokumen internasional.  ",
      url: `https://dev-genesis.s3.ap-southeast-1.amazonaws.com/add_document_international_122024.csv`,
      extension: "csv"
    },
    {
      title: "Route Mapping",
      description: "Template route mapping",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/route1608520197.csv`,
      extension: "csv"
    },
    {
      title: "Commodity",
      description: "Template commodity",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/commodity_01_2025.csv`,
      extension: "csv"
    },
    {
      title: "Create Commodity Surcharge",
      description: "Template for create commodity surcharge",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template_create_commodity_surcharge_2023-11-13.csv`,
      extension: "csv"
    },
    {
      title: "Update Commodity Surcharge",
      description: "Template for update commodity surcharge",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template-commodity-surcharge-2023-10-31.csv`,
      extension: "csv"
    },
    {
      title: "Leg",
      description: "Template leg",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/leg1608520110.csv`,
      extension: "csv"
    },
    {
      title: "Route Leg",
      description: "Template route leg",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/TemplateBulkRouteLeg24072023.csv`,
      extension: "csv"
    },
    {
      title: "Route",
      description: "Template route",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/template-route-20210628.csv`,
      extension: "csv"
    },
    {
      title: "Transport Vendor",
      description: "Template transport vendor",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/transport1608520423.csv`,
      extension: "csv"
    },
    {
      title: "Vendor",
      description: "Template vendor",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/vendor1608520494.csv`,
      extension: "csv"
    },
    {
      title: "Mapping Client Location",
      description: "Template mapping client location",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/template-client-location-mapping-20210628.xlsx`,
      extension: "xlsx"
    },
    {
      title: "Genesis Commodity & Mapping to ECARGO Commodity",
      description: "Template Genesis Commodity & Mapping to ECARGO Commodity",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/template-commodity-20210628.csv`,
      extension: "csv"
    },
    {
      title: "Add new retail base rate",
      description: "Template Add new retail base rate",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/add-new-retail-base-rate-2021-08-04.xlsx`,
      extension: "xlsx"
    },
    {
      title: "Bagging Group Location",
      description: "Template Bagging Group Location",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template/template_bagging_grouping.csv`,
      extension: "csv"
    },
    {
      title: "SLA District",
      description: "Template SLA District",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template/update_sla_district.csv`,
      extension: "csv"
    },
    {
      title: "Create SLA City",
      description: "Template Create SLA City",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template/create_sla_city.csv`,
      extension: "csv"
    },
    {
      title: "Update SLA City",
      description: "Template Update SLA City",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/template/update_sla_city.csv`,
      extension: "csv"
    },
    {
      title: "Add Embargo",
      description: "Template Add Embargo",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_embargo_1674101951.csv`,
      extension: "csv"
    },
    {
      title: "Update Embargo",
      description: "Template Update Embargo",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/update_embargo_1674102029.csv`,
      extension: "csv"
    },
    {
      title: "Update Country",
      description: "Template Update Country",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/update_country_1674102229.csv`,
      extension: "csv"
    },
    {
      title: "Add Country",
      description: "Template Add Country",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_country_1674102317.csv`,
      extension: "csv"
    },
    {
      title: "Update City",
      description: "Template Update City",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/update_city_1674102392.csv`,
      extension: "csv"
    },
    {
      title: "Add City",
      description: "Template Add City",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_city_1674102441.csv`,
      extension: "csv"
    },
    {
      title: "Update District",
      description: "Template Update District",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/update_district_1674102609.csv`,
      extension: "csv"
    },
    {
      title: "Add District",
      description: "Template Add District",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_district_1686122909.csv`,
      extension: "csv"
    },
    {
      title: "Config Cargo",
      description: "Template Config Cargo",
      url: `https://prd-genesis.s3.ap-southeast-1.amazonaws.com/bulk/template/config_cargo_102025.csv`,
      extension: "csv"
    },
    {
      title: "AWB Reserve",
      description: "Template AWB Reserve",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/Upload-Reserve-AWB-Number.csv`,
      extension: "csv"
    },
    {
      title: "Region",
      description: "Template Region",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_region.csv`,
      extension: "csv"
    },
    {
      title: "Region City",
      description: "Template Region City",
      url: `${ConfigBucketStorage.config_bucket_dev_genesis.getValue()}/add_region_city.csv`,
      extension: "csv"
    },
    {
      title: "Kargo Grouping",
      description: "Template Kargo Grouping",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/rtc_city_group_1686634062.csv`,
      extension: "csv"
    },
    {
      title: "Create Promo Discount",
      description: "Template Create Promo Discount",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/Add%20Promo%20Discount.xlsx`,
      extension: "xlsx"
    },
    {
      title: "Update Promo Discount",
      description: "Template Update Promo Discount",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/update_promo_discount_20230808.xlsx`,
      extension: "xlsx"
    },
    {
      title: "Update Commodity",
      description: "Template Update Commodity",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/update_commodity_01_2025.csv`,
      extension: "csv"
    },
    {
      title: "Custom Status",
      description: "Update Custom Status HALCD & CNXCD",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/custom_status/update_custom_status_halcd_and_cnxcd.csv`,
      extension: "csv"
    },
    {
      title: "District Code Vendor Interpack",
      description: "Template District Code Vendor Interpack",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/district_vendor.csv`,
      extension: "csv"
    },
    {
      title: "Area Keterlambatan",
      description: "Template Area Keterlambatan",
      url: `${ConfigBucketStorage.config_bucket_prd_genesis.getValue()}/bulk/template/area_keterlambatan_022025.csv`,
      extension: "csv"
    }
  ];

  get tempList() {
    if (this.accountType) {
      if (this.accountType === "internal") {
        return [...this.stepFillTemplate, ...this.internalTemplate];
      }
      return this.stepFillTemplate;
    }
    return [];
  }

  onDownload(url: string, filename: string, extension: string) {
    downloadFile(url, filename, extension);
  }
}
</script>
