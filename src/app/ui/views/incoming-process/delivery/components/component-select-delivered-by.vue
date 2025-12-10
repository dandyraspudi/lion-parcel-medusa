<template>
  <div>
    <custom-dropdown
      :value="modelValue.name"
      placeholder="Pilih partner"
      :isDisabled="disabled"
      v-model:isExpand="isExpand"
    >
      <div class="w-full flex py-3 flex-col gap-y-4 city-exclude-radio">
        <div
          v-if="role === 'console'"
          class="p-field-radiobutton gap-x-3 flex flex-row"
        >
          <RadioButton
            @change="onChangeRadioValue"
            id="radio-console"
            name="console"
            value="console"
            v-model="radioValue"
          />
          <label for="radio-console" class="cursor-pointer">Consolidator</label>
        </div>
        <div
          v-if="radioValue === 'console'"
          class="w-full flex flex-col gap-y-4 pl-8"
        >
          <select-search
            :server-side="false"
            keyValue="code"
            keyName="name"
            :options="deliveredByConsoleSubConsoleOptions"
            placeholder="Pilih consolidator"
            :modelValue="modelValue"
            @update:modelValue="onUpdateDeliveredBy"
          />
        </div>
        <div
          v-if="role === 'sub-console'"
          class="p-field-radiobutton gap-x-3 flex flex-row"
        >
          <RadioButton
            @change="onChangeRadioValue"
            id="radio-sub-console"
            name="sub-console"
            value="sub-console"
            v-model="radioValue"
          />
          <label for="radio-sub-console" class="cursor-pointer"
            >Subconsolidator</label
          >
        </div>
        <div
          v-if="radioValue === 'sub-console'"
          class="w-full flex flex-col gap-y-4 pl-8"
        >
          <select-search
            :server-side="false"
            keyValue="code"
            keyName="name"
            :options="deliveredByConsoleSubConsoleOptions"
            placeholder="Pilih subconsolidator"
            :modelValue="modelValue"
            @update:modelValue="onUpdateDeliveredBy"
          />
        </div>
        <div class="p-field-radiobutton gap-x-3 flex flex-row">
          <RadioButton
            @change="onChangeRadioValue"
            id="radio-vendor"
            name="vendor"
            value="vendor"
            v-model="radioValue"
          />
          <label for="radio-vendor" class="cursor-pointer">Vendor</label>
        </div>
        <div
          v-if="radioValue === 'vendor'"
          class="w-full flex flex-col gap-y-4 pl-8"
        >
          <select-search
            ref="selectSearchVendor"
            :server-side="true"
            :is-loading="loadingVendorList"
            @focus="fetchDeliveryVendorOptions"
            @filter="fetchDeliveryVendorOptions"
            keyValue="id"
            keyName="name"
            :options="deliveredByVendorOptions"
            placeholder="Pilih vendor"
            :modelValue="modelValue"
            @update:modelValue="onUpdateDeliveredBy"
          >
            <template #footer-select>
              <div v-if="!loadingVendorList" class="px-4 py-3 border-t">
                <div v-show="!openAddVendor">
                  <button
                    @click="handleOpenAddVendor(true)"
                    style="border-color: #d4d5d8"
                    class="border rounded-lg py-2 px-3 text-black-lp-300 cursor-pointer focus:outline-none"
                  >
                    <span class="gap-x-2 justify-center items-center flex">
                      <img alt="plus" src="@/app/ui/assets/svg/plus.svg" />
                      Tambah Vendor
                    </span>
                  </button>
                </div>
                <div v-show="openAddVendor">
                  <div class="flex items-center justify-between">
                    <span class="w-2/12">Tambah</span>
                    <input
                      v-model="newVendorName"
                      class="text-gray-lp-500 w-8/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                      placeholder="Masukan nama vendor"
                      type="text"
                    />
                    <div class="inline-flex gap-x-2 ml-2 w-1/12">
                      <img
                        alt="clear"
                        @click="clearNewVendorName"
                        class="cursor-pointer"
                        style="height: 20px; width: 20px"
                        src="@/app/ui/assets/svg/x-circle-outline.svg"
                      />
                      <img
                        alt="check"
                        @click="submitNewVendorName"
                        class="cursor-pointer"
                        style="height: 20px; width: 20px"
                        src="@/app/ui/assets/svg/check-circle-border-green.svg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </select-search>
        </div>
      </div>
    </custom-dropdown>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { VendorController } from "@/app/ui/controllers/VendorController";
import { DeliveryVendor } from "@/domain/entities/Vendor";
import debounce from "lodash/debounce";

@Options({
  emits: ["change", "update:modelValue", 'onChangeRadiobutton'],
  components: {
    CustomDropdown,
    RadioButton
  },
  props: {
    modelValue: {
      default: "",
      required: true
    },
    disabled: {
      default: false,
      type: Boolean
    }
  }
})
export default class ComponentSelectDeliveredBy extends Vue {
  props: any = this.$props;
  isExpand = true;

  radioValue = "";
  onChangeRadioValue() {
    this.$emit("update:modelValue", "");
    this.$emit("onChangeRadiobutton", this.radioValue);
  }

  // account profile for console & sub console
  get profileData() {
    return AccountController.accountData;
  }
  get role() {
    return AccountController.accountData.account_type_detail.type;
  }

  // select delivered by
  get deliveredByConsoleSubConsoleOptions() {
    // id & type is mandatory
    return [
      {
        id: AccountController.accountData.account_type_detail.id,
        code: AccountController.accountData.account_type_detail.code,
        name: AccountController.accountData.account_type_detail.company_name,
        type: AccountController.accountData.account_type_detail.type
      }
    ];
  }
  deliveredByVendorList: DeliveryVendor[] = [];
  loadingVendorList = true;
  get deliveredByVendorOptions() {
    return this.deliveredByVendorList.map((item: DeliveryVendor) => {
      // id & type is mandatory
      return {
        id: item.deliveryVendorId,
        code: item.deliveryVendorName,
        name: item.deliveryVendorName,
        type: "vendor"
      };
    });
  }
  fetchDeliveryVendorOptions = debounce(async (search: string) => {
    this.loadingVendorList = true;
    this.deliveredByVendorList = await VendorController.getDeliveryVendorList({
      page: 1,
      limit: 7,
      search: search
    });
    this.loadingVendorList = false;
  }, 500);
  onUpdateDeliveredBy(value: any) {
    this.$emit("update:modelValue", value);
    this.$emit("onChangeRadiobutton");
  }

  // post new vendor
  openAddVendor = false;
  newVendorName = "";
  handleOpenAddVendor(bool: boolean) {
    this.openAddVendor = bool;
  }
  clearNewVendorName() {
    this.newVendorName = "";
    this.handleOpenAddVendor(false);
  }
  async submitNewVendorName() {
    if (this.newVendorName) {
      // to do submit new vendor
      const resp = await VendorController.addDeliveryVendor({
        deliveryVendorName: this.newVendorName
      });
      if (resp.success) {
        const refs: any = this.$refs;
        refs.selectSearchVendor.filterSearch = "";
        this.fetchDeliveryVendorOptions("");
      }
      this.clearNewVendorName();
    }
  }
}
</script>
<style scoped>
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
