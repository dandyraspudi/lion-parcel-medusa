<template>
  <section>
    <div class="px-3 py-5 rounded-xl border border-gray-lp-1300">
      <Title class="mb-4" :fontSize="20" label="Detail klien cabang" />
      <div class="w-full flex flex-col gap-4">
        <div class="w-full flex flex-row gap-4">
          <div class="w-full flex-1">
            <DataWrapper asterisk label="Nama klien cabang" :fontSize="14">
              <LpInput
                placeholder="Masukkan nama klien"
                v-model="modelValue.companyName"
                :error="error.companyName"
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
          <DataWrapper asterisk label="Alias" :fontSize="14">
            <LpInput
              placeholder="Masukkan alias"
              v-model="modelValue.companyAlias"
              :error="error.alias"
              :errorCaption="modelValue.companyAlias && modelValue.companyAlias.length > 3 ? 'Maksimal 100 karakter' : `Minimum 3 karakter`"
              isUppercase
              @change="validateAlias"
              id="field_client_alias_client_registration_branch"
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
                :error="error.phone"
                maxLength="12"
                errorCaption="Masukan No. Telepon dengan benar"
                v-model="modelValue.phone"
                @change="validatePhone"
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
              placeholder="Masukkan alamat klien cabang"
              v-model="modelValue.address"
              :error="error.address"
            />
          </DataWrapper>
          <div class="flex flex-col w-full flex-1">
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
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
            <DataWrapper
              label="No. registrasi pajak (NPWP)"
              asterisk
              :fontSize="14"
              style="flex: 1"
            >
              <LpInput
                placeholder="Masukkan 16 digit sesuai NPWP sesuai NPWP"
                :showMaxLength="true"
                maxLength="20"
                v-model="modelValue.taxNumber"
                :error="error.taxNumber"
                errorCaption="Masukan No. NPWP dengan benar"
                :format="formatNumber"
                @change="validateTaxNumber"
              />
            </DataWrapper>
          </div>
          </div>

          <div class="w-full flex-1">
            <DataWrapper label="Email" :fontSize="14" asterisk>
              <LpInput
                type="email"
                placeholder="Contoh: nama@email.com"
                v-model="modelValue.email"
                :error="error.email"
                errorCaption="Masukan Email dengan benar"
                @change="validateEmail"
              />
            </DataWrapper>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
  <script lang="ts">
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import debounce from "lodash/debounce";
import { Options, prop, Vue } from "vue-class-component";

export type ClientBranchSectionProp = {
  companyName: string;
  companyAlias: string;
  address: string;
  district: string;
  email: string;
  phone: string;
  taxNumber: string;
};

class Props {
  modelValue = prop<ClientBranchSectionProp>({
    required: true,
    type: Object,
  });
  error = prop<any>({
    required: true,
  });
}

@Options({
  emits: ["update:modelValue", "update:error"],
})

export default class ClientBranchSection extends Vue.with(Props) {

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
    this.error.phone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/[^0-9.-]/g, "");
    return newValue;
  }
  
  validateTaxNumber(value: string) {
    this.error.taxNumber = value.length > 20 || value.length < 15;
  }

  validateEmail(value: string) {
    this.error.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    this.$emit("update:modelValue", {
      ...this.modelValue, email: value
    });
  }

  validateAlias(value: string) {
    this.error.alias = value.length < 3 || value.length > 100
  }
}
</script>
  <style scoped>
:deep(.client-address-input textarea) {
  height: 132px;
}
</style>
  