<template>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          $emit('opened', false);
          openFilter = false;
        }
      }
    "
  >
    <div
      class="bg-white rounded-md border border-gray-lp-400 text-black-lp-300 leading-tight px-4 py-2.5 xxl:py-2.5 pr-8 font-normal relative"
      style="cursor: pointer; width: 120px;"
      @click="
        () => {
          openFilter = !openFilter;
          $emit('opened', openFilter);
        }
      "
    >
      <div class="flex flex-row">
        <span>
          Filter
        </span>
      </div>
      <div
        class="absolute inset-y-0 right-0 flex items-center px-4"
        style="cursor: pointer"
      >
        <Icons
          v-if="openFilter"
          width="16"
          height="16"
          name="chevron-up-new"
          color="#4D4D4D"
        />
        <Icons
          v-else
          width="16"
          height="16"
          name="chevron-down-new"
          color="#4D4D4D"
          @click="
            () => {
              isChevron = true;
            }
          "
        />
      </div>
    </div>
    <div
      v-show="openFilter"
      class="absolute z-50 mt-2 right-0 bg-white"
      style="width: 300px;"
    >
      <div
        :class="
          `select w-full bg-white absolute border border-gray-lp-400 rounded-lg overflow-x-show pt-1`
        "
        style="max-height: 80vh"
        v-show="openFilter"
      >
        <div
          class="px-1 py-3 mx-4"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status upload
          </div>
          <Select
            :dataSelect="uploadStatusOptions"
            :onOpenSelect="onOpenUploadStatus"
            :onCloseSelect="onCloseUploadStatus"
            :onChooseSelect="onSelectUploadStatus"
            :value="filterData.uploadStatus.value"
            :isOpenMenu="uploadStatusSelect"
            class="w-full text-12px xxl:text-14px"
          />
        </div>
        <div
          class="px-1 py-3 mx-4"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Tipe berkas
          </div>
          <Select
            :dataSelect="formTypeOptions"
            :onOpenSelect="onOpenFormType"
            :onCloseSelect="onCloseFormType"
            :onChooseSelect="onSelectFormType"
            :value="filterData.formType.value"
            :isOpenMenu="formTypeSelect"
            class="w-full text-12px xxl:text-14px"
            :isDisabled="isClient"
          />
        </div>
        <div
          class="px-1 py-3 mx-4"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Dibuat untuk
          </div>
          <SelectSearchV2
            @chevron="(e: any) => (isChevron = e)"
            :options="posClientList"
            @filter="fetchPosClient"
            @focus="() => fetchPosClient('')"
            :isLoading="isLoadingPosClient"
            @change="onSelectCreatedFor"
            keyName="name"
            keyValue="id"
            v-model="filterData.createdFor"
            placeholder="Pilih klien/pos"
            :key="resetSelectSearch"
            :isDisabled="isClient"
            inputStyling="text-12px xxl:text-14px"
          />
        </div>
        <div class="flex sticky bottom-0 px-4 pt-1 pb-2 rounded-b-md border-t border-gray-lp-400 bg-white">
          <div class="w-6/12 pl-2 pr-1 mt-2">
            <LpButton
              color="white"
              textColor="red-lp-100"
              title="Reset"
              customClass="border border-white"
              outline
              fontWeight="semibold"
              @click="resetToDefaultFilter"
              isWidthFull
            />
          </div>
          <div class="w-6/12 pr-2 pl-1 mt-2">
            <LpButton
              color="red-lp-100"
              textColor="white"
              title="Terapkan"
              fontWeight="semibold"
              @click="applyFilter"
              isWidthFull
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, prop, Vue } from "vue-class-component";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import { PosClientController } from "@/app/ui/controllers/PosClientController";
import { debounce } from "lodash";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PosClientList } from '@/domain/entities/PosClient';

class Props {
  title = prop<string>({
    default: "Filter",
    type: String
  });
}

@Options({
  emits: ["opened", "change", "reset", "update:modelValue", "changeFilter", "resetFilter"],
  components: {
    SelectSearchV2,
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  },
})


export default class Filter extends Vue.with(Props) {

  mounted() {
    if (this.isClient) {
      this.filterData.createdFor = {
        id: this.dataProfile.account_type_detail.id,
        type: this.dataProfile.account_type,
        name: this.dataProfile.account_type_detail.company_name,
        code: this.dataProfile.account_type_detail.code
      }
      this.filterData.formType = { name: "Klien", value: "client" }
    }
  }

  isChevron = false;
  openFilter = false;
  resetSelectSearch = 0;

  resetfilter(value = true) {
    if (this.isClient) {
      this.filterData.uploadStatus = { name: "", value: "" }
    } else {
      this.filterData = {
        uploadStatus: { name: "", value: "" },
        formType: { name: "", value: "" },
        createdFor: ""
      };
      this.resetSelectSearch++;
    }
    this.$emit("reset", value);
  }

  // filter data to be sent
  // important!! if modify this property, please update resetFilter() as well
  filterData: any = {
    uploadStatus: { name: "", value: "" },
    formType: { name: "", value: "" },
    createdFor: ""
  };

  applyFilter() {
    this.$emit("changeFilter", this.filterData);
    this.openFilter = false;
  }

  resetToDefaultFilter() {
    this.resetfilter()
    this.$emit("resetFilter");
    this.openFilter = false;
  }

  get uploadStatusOptions() {
    return [
      { name: "Pilih status upload", value: ""},
      { name: "Berhasil", value: "success" },
      { name: "Sebagian", value: "partially" },
      { name: "Gagal", value: "failed" },
      { name: "Mengupload", value: "uploading" }
    ];
  }

  uploadStatusSelect = false;
  onOpenUploadStatus() {
    this.uploadStatusSelect = true;
  }

  onCloseUploadStatus() {
    this.uploadStatusSelect = false;
  }

  onSelectUploadStatus(name: string, value: string) {
    if (this.filterData.uploadStatus.value === value) {
      this.filterData.uploadStatus = { name: "", value: "" };
    } else {
      this.filterData.uploadStatus = { name: name, value: value };
    }
  }

  get formTypeOptions() {
    return [
      { name: "Pilih tipe berkas", value: ""},
      { name: "Klien", value: "client" },
      { name: "Retail", value: "pos" }
    ];
  }

  formTypeSelect = false
  onOpenFormType() {
    this.formTypeSelect = true;
  }

  onCloseFormType() {
    this.formTypeSelect = false;
  }

  onSelectFormType(name: string, value: string) {
    PosClientController.setPosClientList(new PosClientList([]))
    this.filterData.createdFor = "";
    if (this.filterData.formType.value === value) {
      this.filterData.formType = { name: "", value: "" };
    } else {
      this.filterData.formType = { name: name, value: value };
    }
  }

  onSelectCreatedFor(value: any) {
    if (this.filterData.formType.createdFor === value) {
      this.filterData.createdFor = "";
    } else {
      this.filterData.createdFor = value;
    }
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  get posClientList() {
    const list = PosClientController.posList.list.map(item => {
      return {
        id: item.id,
        name: item.name,
        status: item.status,
        isBanned: item.isBanned,
        type: item.type
      };
    });
    list.length > 0 &&
      list.splice(0, 0, {
        id: 0,
        name: " ",
        status: "",
        isBanned: false,
        type: ""
      });
    return list;
  }

  fetchPosClient = debounce(search => {
    if (search.length > 2 || !search) {
      const params = {
        search,
        accountType: this.filterData.formType.value || ""
      };
      PosClientController.getPosClientListV2(params);
    }
  });

  get isLoadingPosClient() {
    return PosClientController.isLoading;
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get isClient() {
    return this.dataProfile.account_type === "client";
  }

  get isInternal() {
    return this.dataProfile.account_type === "internal";
  }
}
</script>
