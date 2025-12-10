<template>
  <section>
    <div
      class="flex flex-col gap-4 px-3 py-5 rounded-xl border border-gray-lp-1300"
    >
      <div class="w-full flex flex-row gap-4 content-center">
        <div class="flex flex-grow">
          <Title
            class="content-center"
            :fontSize="20"
            label="Pengembalian STT retur"
          />
        </div>
        <div
          class="flex flex-row gap-4 px-6 py-2 rounded-xl bg-gray-lp-1000 content-center"
        >
          <div class="font-semibold text-lp-gray-300 content-center">
            Sama dengan detail klien cabang
          </div>
          <div class="content-center">
            <ToggleV2
              @click="() => autoFill()"
              :model-value="isFill"
              :style-active="toggle - active"
            />
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="w-full flex flex-row gap-4">
          <div class="w-full flex-1">
            <DataWrapper asterisk label="Nama penerima" :fontSize="14">
              <LpInput
                placeholder="Masukkan nama klien"
                v-model="modelValue.receiverName"
                :error="error.codRejClientName"
                :disabled="isFill"
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
            <DataWrapper
              label="No. telepon"
              :fontSize="14"
              asterisk
              style="flex: 1"
            >
              <LpInput
                placeholder="Contoh: 8123456789012"
                prefix="+62"
                :format="formatNumber"
                :debounce="500"
                :error="error.codRejPhone"
                maxLength="12"
                errorCaption="Masukan No. Telepon dengan benar"
                v-model="modelValue.phone"
                @change="validatePhone"
                :disabled="isFill"
              />
            </DataWrapper>
          </div>
        </div>
        <div
          class="w-full flex flex-row gap-4 flex-1 client-address-input"
          style="flex: 1"
        >
          <DataWrapper label="Alamat" :fontSize="14" asterisk style="flex: 1">
            <LpInput
              class="w-full"
              type="textarea"
              placeholder="Masukkan alamat klien induk"
              v-model="modelValue.receiverAddress"
              :disabled="isFill"
            />
          </DataWrapper>
          <div class="flex flex-col gap-3" style="flex: 1">
            <DataWrapper label="Kecamatan, kota" :fontSize="14" asterisk>
              <SelectSearch
                class="mt-2"
                placeholder="Masukkan & pilih kecamatan, kota"
                customValueStyle="text-sm"
                keyValue="id"
                :isLoading="loadingDistrictList"
                :options="districtList"
                v-model="modelValue.district"
                @filter="fetchDistrictList"
                :error="error.codRejDistrict"
                :isDisabled="isFill"
              />
            </DataWrapper>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import debounce from "lodash/debounce";
import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";

export type SttReturnErrorSectionProp = {
  phone: boolean;
};

// codRej: {
//       receiverName: "",
//       receiverAddress: "",
//       district: "",
//       commision: "",
//       padCommision: "",
//       phone: "",
//       codAmountType: "",
//       codShipmentDiscount: ""
//     }

class Props {
  modelValue = prop<any>({
    required: true,
    type: Object,
  });
  form = prop<any>({
    required: true,
    type: Object,
  });
  error = prop<any>({
    default: {
      phone: false,
    },
  });
  isEdit = prop<boolean>({
    default: false,
  });
  cacheEdit = prop<any>({
    type: Object,
    default: {
      receiverName: "",
      receiverAddress: "",
      district: "",
      phone: "",
    },
  });
}

@Options({
  components: {
    ToggleV2,
  },
})
export default class ClientBranchSection extends Vue.with(Props) {
  autoFillColumnDisabled = false;
  isFill = false;
  openFill = false;

  mounted(): void {
    this.fetchDistrictList("");
  }

  // district list
  fetchDistrictList = debounce((search: string) => {
    ClientRegistrationController.getDistrictList({
      search: search,
    });
  }, 250);

  get districtList() {
    return ClientRegistrationController.districtList;
  }

  get loadingDistrictList() {
    return ClientRegistrationController.loadingDistrictList;
  }

  validatePhone(value: string) {
    this.error.codRejPhone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }

  autoFill() {
    this.error.codRejPhone = false;
    this.openFill = false;
    this.isFill = !this.isFill;
    if (this.isFill) {
      this.autoFillColumnDisabled = true;
      this.modelValue.receiverName = this.form.companyName;
      this.modelValue.receiverAddress = this.form.address;
      this.modelValue.district = this.form.district;
      this.modelValue.phone = this.form.phone;
      this.$emit("update:modelValue", { ...this.modelValue });
    } else {
      if (this.isEdit) {
        this.modelValue.receiverName = this.cacheEdit.receiverName;
        this.modelValue.receiverAddress = this.cacheEdit.receiverAddress;
        this.modelValue.district = this.cacheEdit.district;
        this.modelValue.phone = this.cacheEdit.phone;
      } else {
        this.modelValue.receiverName = "";
        this.modelValue.receiverAddress = "";
        this.modelValue.district = "";
        this.modelValue.phone = "";
      }
      this.autoFillColumnDisabled = false;
      this.$emit("update:modelValue", { ...this.modelValue });
    }
  }
}
</script>

<style scoped>
:deep(.client-address-input textarea) {
  height: 132px;
}
</style>
