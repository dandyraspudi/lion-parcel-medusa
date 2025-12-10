<template>
  <section>
    <div class="px-3 py-5 rounded-xl border border-gray-lp-1300">
      <Title class="mb-4" :fontSize="20" label="Informasi kontak" />
      <div class="w-full flex flex-row gap-4">
          <div class="w-full flex-1">
            <DataWrapper asterisk label="Nama" :fontSize="14">
              <LpInput
                placeholder="Masukkan nama"
                v-model="modelValue.name"
                :error="error.contactName"
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
            <DataWrapper asterisk label="Jabatan" :fontSize="14">
              <LpInput
                placeholder="Masukkan jabatan"
                v-model="modelValue.position"
                :error="error.position"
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
                :error="error.contactPhone"
                maxLength="12"
                errorCaption="Masukan No. Telepon dengan benar"
                v-model="modelValue.phone"
                @change="validatePhone"
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
            <DataWrapper label="Email" :fontSize="14" asterisk>
              <LpInput
                type="email"
                placeholder="Contoh: nama@email.com"
                v-model="modelValue.email"
                :error="error.contactEmail"
                errorCaption="Masukan Email dengan benar"
                @change="validateEmail"
              />
            </DataWrapper>
          </div>
        </div>
    </div>
  </section>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

export type ContactInfoSectionProp = {
  name: string;
  position: string;
  phone: string;
  email: string;
};

class Props {
  modelValue = prop<ContactInfoSectionProp>({
    default: {
      name: "",
      position: "",
      phone: "",
      email: "",
    },
    required: true,
    type: Object,
  });
  error = prop<any>({
    required: true,
  });
}

export default class ClientBranchSection extends Vue.with(Props) {

  validateEmail(value: string) {
    this.error.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validatePhone(value: string) {
    this.error.contactPhone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }
}
</script>
    