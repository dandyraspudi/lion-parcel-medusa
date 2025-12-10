<template>
  <section>
    <Title class="mb-4" label="Informasi kontak" :fontSize="20" />
    <div class="flex flex-row gap-4">
      <DataWrapper label="Nama" asterisk :fontSize="14" style="flex: 1;">
        <LpInput placeholder="Masukkan nama" v-model="formModel.name" />
      </DataWrapper>
      <DataWrapper label="Jabatan" asterisk :fontSize="14" style="flex: 1;">
        <LpInput placeholder="Masukkan jabatan" v-model="formModel.level" />
      </DataWrapper>
      <DataWrapper label="No. telepon" asterisk :fontSize="14" style="flex: 1;">
        <LpInput
          placeholder="Contoh: 8123456789012"
          errorCaption="Masukan No. telepon dengan benar"
          prefix="+62"
          :format="formatNumber"
          :error="formErrorModel.contactPhone"
          v-model="formModel.phone"
          @change="validatePhone"
        />
      </DataWrapper>
      <DataWrapper label="Email" asterisk :fontSize="14" style="flex: 1;">
        <LpInput
          placeholder="Contoh: nama@email.com"
          errorCaption="Masukan Email dengan benar"
          :error="formErrorModel.contactEmail"
          v-model="formModel.email"
          @change="validateEmail"
        />
      </DataWrapper>
    </div>
  </section>
</template>
<script lang="ts">
import { prop, Vue } from "vue-class-component";

export type ContactInformationSectionProp = {
  name: string;
  level: string;
  phone: string;
  email: string;
};

export type ContactInformationSectionErrorProp = {
  contactPhone: boolean;
  contactEmail: boolean;
};

class Props {
  modelValue = prop<ContactInformationSectionProp>({
    default: {
      email: "",
      level: "",
      name: "",
      phone: ""
    }
  });
  error = prop<ContactInformationSectionErrorProp>({
    default: {
      contactEmail: false,
      contactPhone: false
    }
  });
}

export default class ContactInformationSection extends Vue.with(Props) {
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

  validatePhone(value: string) {
    this.formErrorModel.contactPhone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }

  validateEmail(value: string) {
    this.formErrorModel.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value
    );
  }
}
</script>
