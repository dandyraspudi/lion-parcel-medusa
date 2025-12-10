<template>
  <section>
    <Title class="mb-4" :fontSize="20" label="Detail klien induk" />
    <div class="w-full flex flex-col gap-4">
      <div class="w-full flex flex-row gap-4">
        <div class="w-full flex-1">
          <DataWrapper asterisk label="Nama klien induk" :fontSize="14">
            <LpInput
              placeholder="Masukkan nama klien"
              v-model="formModel.companyName"
            />
          </DataWrapper>
        </div>
        <div class="w-full flex-1">
          <DataWrapper asterisk label="Alias" :fontSize="14">
            <LpInput
              placeholder="Masukkan alias"
              v-model="formModel.companyAlias"
              :error="formErrorModel.alias"
              :errorCaption="formModel.companyAlias && formModel.companyAlias.length > 3 ? 'Maksimal 100 karakter' : `Minimum 3 karakter`"
              isUppercase
              @change="validateAlias"
              id="field_client_alias_client_registration_parent"
            />
          </DataWrapper>
        </div>
        <div class="w-full flex-1">
          <DataWrapper asterisk label="Kategori klien" :fontSize="14">
            <CustomDropdown
              class="mt-2"
              placeholder="Pilih kategori klien induk"
              customValueStyle="text-sm"
              customOptionStyle="text-sm"
              :options="clientCategoryList"
              :selectedItem="formModel.clientCategory.name"
              v-model="formModel.clientCategory"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="w-full flex flex-row gap-4">
        <div class="w-full flex-1">
          <DataWrapper asterisk label="Ukuran perusahaan" :fontSize="14">
            <CustomDropdown
              class="mt-2"
              placeholder="Pilih ukuran perusahaan klien induk"
              customValueStyle="text-sm"
              customOptionStyle="text-sm"
              :options="companySizeList"
              :selectedItem="formModel.companySize"
              v-model="formModel.companySize"
            />
          </DataWrapper>
        </div>
        <div class="w-full flex-1">
        <DataWrapper
            label="No. telepon"
            :fontSize="14"
            asterisk
            style="flex: 1;"
          >
            <LpInput
              placeholder="Contoh: 8123456789012"
              prefix="+62"
              :format="formatNumber"
              :debounce="500"
              :error="formErrorModel.phone"
              maxLength="12"
              errorCaption="Masukan No. Telepon dengan benar"
              v-model="formModel.phone"
              @change="validatePhone"
            />
          </DataWrapper>
          </div>
        <div class="w-full flex-1">
          <DataWrapper label="Email" :fontSize="14" asterisk>
            <LpInput
              placeholder="Contoh: nama@email.com"
              v-model="formModel.email"
              :error="formErrorModel.email"
              errorCaption="Masukan Email dengan benar"
              @change="validateEmail"
            />
          </DataWrapper>
          </div>
      </div>
      <div
        class="w-full flex flex-row gap-4 flex-1 client-address-input"
        style="flex: 1;"
      >
        <DataWrapper label="Alamat" :fontSize="14" asterisk style="flex: 1;">
          <LpInput
            class="w-full"
            type="textarea"
            placeholder="Masukkan alamat klien induk"
            v-model="formModel.address"
          />
        </DataWrapper>
        <div class="flex flex-col gap-3" style="flex: 1;">
          <DataWrapper label="Kecamatan, kota" :fontSize="14" asterisk>
            <SelectSearch
              class="mt-2"
              placeholder="Ketik & pilih kecamatan, kota klien induk"
              customValueStyle="text-sm"
              keyValue="id"
              :isLoading="loadingDistrictList"
              :options="districtList"
              v-model="formModel.district"
              @filter="fetchDistrictList"
            />
          </DataWrapper>
          <DataWrapper
            label="Perlu assessment perubahan?"
            asterisk
            :fontSize="14"
            style="flex: 1;"
          >
            <div class="mt-3">
              <Toggle :id="routeTypeName === 'edit-client-parent' ? 'checkbox_assesment_edit_client_parent' : 'checkbox_assesment_create_client_parent'" v-model="formModel.isNeedAssessment" :customLabel="true">
                <template #custom-label>
                  <div class="text-gray-lp-300 font-semibold ml-2">
                    {{ formModel.isNeedAssessment ? "Ya" : "Tidak" }}
                  </div>
                </template>
              </Toggle>
            </div>
          </DataWrapper>
        </div>
        <div class="flex flex-col" style="flex: 1;">
        </div>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import {
  optionClientCategory,
  optionCompanySize
} from "@/app/infrastructures/misc/Constants";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { OptionsClass } from "@/domain/entities/MainApp";
import debounce from "lodash/debounce";
import { prop, Vue } from "vue-class-component";

export type ClientParentSectionProp = {
  companyName: string;
  companyAlias: string;
  clientCategory: OptionsClass;
  companySize: OptionsClass;
  address: string;
  district: string;
  email: string;
  phone: string;
  isNeedAssessment: boolean;
};

export type ClientParentErrorSectionProp = {
  email: boolean;
  phone: boolean;
  alias: boolean;
};

class Props {
  modelValue = prop<ClientParentSectionProp>({
    default: {
      address: "",
      clientCategory: new OptionsClass(),
      companyName: "",
      companyAlias: "",
      companySize: new OptionsClass(),
      district: "",
      email: "",
      phone: "",
      isNeedAssessment: true
    },
    required: true,
    type: Object
  });
  error = prop<ClientParentErrorSectionProp>({
    default: {
      email: false,
      phone: false,
      alias: false
    }
  });
}

export default class ClientParentSection extends Vue.with(Props) {
  // client category
  clientCategoryList = optionClientCategory;

  //company size
  companySizeList = optionCompanySize;

  get routeTypeName() {
    return this.$route.meta.form;
  }

  get formModel() {
    return this.modelValue;
  }

  set formModel(val) {
    this.$emit("update:modelValue", val);
  }

  get formErrorModel() {
    return this.error;
  }

  set formErrorModel(val) {
    this.$emit("update:error", val);
  }

  mounted(): void {
    this.fetchDistrictList("");
  }

  // district list
  fetchDistrictList = debounce((search: string) => {
    ClientRegistrationController.getDistrictList({
      search: search
    });
  }, 250);

  get districtList() {
    return ClientRegistrationController.districtList;
  }

  get loadingDistrictList() {
    return ClientRegistrationController.loadingDistrictList;
  }

  validatePhone(value: string) {
    this.formErrorModel.phone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }

  validateEmail(value: string) {
    this.formErrorModel.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validateAlias(value: string) {
    this.formErrorModel.alias = value.length < 3 || value.length > 100
  }
}
</script>
<style scoped>
:deep(.client-address-input textarea) {
  height: 132px;
}
</style>
