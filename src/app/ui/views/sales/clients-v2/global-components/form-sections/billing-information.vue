<template>
  <section>
    <Title class="mb-4" label="Informasi penagihan" :fontSize="20" />
    <div class="flex flex-col" style="gap: 20px;">
      <div class="flex flex-row gap-4">
        <DataWrapper
          label="No. WhatsApp"
          asterisk
          style="flex: 1;"
          :fontSize="14"
        >
          <LpInput
            prefix="+62"
            placeholder="Contoh: 8123456789012"
            v-model="formModel.noWhatsApp"
            errorCaption="Masukan No. WhatsApp dengan benar"
            :error="formErrorModel.contactWhatsApp"
            :format="formatNumber"
            @change="validatePhone"
          />
        </DataWrapper>
        <DataWrapper
          label="Jadwal penagihan"
          asterisk
          style="flex: 1;"
          :fontSize="14"
        >
          <CustomDropdown
            class="mt-2"
            placeholder="Pilih jadwal penagihan"
            customValueStyle="text-sm"
            customOptionStyle="text-sm"
            :options="billingScheduleList"
            :selectedItem="formModel.billingSchedule"
            v-model="formModel.billingSchedule"
          />
        </DataWrapper>
        <DataWrapper
          label="Jangka waktu pembayaran"
          asterisk
          style="flex: 1;"
          :fontSize="14"
        >
          <CustomDropdown
            class="mt-2"
            placeholder="Pilih jangka waktu pembayaran"
            customValueStyle="text-sm"
            customOptionStyle="text-sm"
            :options="rangeTimePaymentList"
            :selectedItem="formModel.timeRangePayment"
            v-model="formModel.timeRangePayment"
          />
        </DataWrapper>
      </div>
      <DataWrapper label="Email" asterisk :fontSize="16">
        <div class="mt-2 w-full inline-block relative">
          <Multiselect
            tag-placeholder="Tekan enter untuk menambah Email"
            placeholder="Masukan Email"
            isTextArea
            open-direction="below"
            customNoResult="Email ini telah dimasukan"
            :showNoOptions="false"
            :options="emailOptions"
            :multiple="true"
            :taggable="true"
            :maxLength="20"
            :isError="errorEmail"
            v-model="formModel.email"
          />
          <div
            class="absolute right-0 bottom-0 mr-2 mb-2 text-gray-lp-600 text-12px xxl:text-14px"
          >
            {{ formModel.email?.length }}/20
          </div>
        </div>
        <p
          v-if="formErrorModel.emailBilling"
          class="pt-3 text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
        >
          Masukan Email dengan benar
        </p>
        <p class="text-gray-lp-500 mt-2 text-sm">
          *Anda bisa menambahkan lebih dari satu email.
        </p>
      </DataWrapper>
    </div>
  </section>
</template>
<script lang="ts">
import { OptionsClass } from "@/domain/entities/MainApp";
import { Options, prop, Vue } from "vue-class-component";
import Multiselect from "@/app/ui/components/multiselect-search-tag/index.vue";
import {
  optionBillingSchedule,
  optionRangeTimePayment
} from "@/app/infrastructures/misc/Constants";

export type BillingInformationSectionProp = {
  noWhatsApp: string;
  billingSchedule: OptionsClass;
  timeRangePayment: OptionsClass;
  email: string[];
};

export type BillingInformationSectionErrorProp = {
  contactWhatsApp: boolean;
  emailBilling: boolean;
};

class Props {
  modelValue = prop<BillingInformationSectionProp>({
    default: {
      billingSchedule: new OptionsClass(),
      email: [],
      noWhatsApp: "",
      timeRangePayment: new OptionsClass()
    },
    required: true,
    type: Object
  });
  error = prop<BillingInformationSectionErrorProp>({
    default: {
      contactWhatsApp: false,
      emailBilling: false
    },
    required: true,
    type: Object
  });
}

@Options({
  components: {
    Multiselect
  }
})
export default class BillingInformationSection extends Vue.with(Props) {
  //billing schedule
  billingScheduleList = optionBillingSchedule;

  //range time payment
  rangeTimePaymentList = optionRangeTimePayment;

  emailOptions = [];

  get formModel() {
    return this.modelValue;
  }

  set formModel(val) {
    this.$emit("update:modelValue", { ...val });
  }

  get formErrorModel() {
    return this.error;
  }

  set formErrorModel(val) {
    this.$emit("update:error", { ...val });
  }

  get errorEmail() {
    const res = this.formModel.email?.map((key: any) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key.name);
    });
    this.formErrorModel.emailBilling = res?.includes(false);
    return this.formModel.email?.length && this.formErrorModel.emailBilling;
  }

  validatePhone(value: string) {
    this.formErrorModel.contactWhatsApp =
      !/^\d+$/.test(value) || value.length < 8;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }
}
</script>
