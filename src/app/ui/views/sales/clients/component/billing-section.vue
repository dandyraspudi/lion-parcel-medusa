<template>
  <div class="py-3">
    <div class="border-b-2"></div>
  </div>
  <Title label="Informasi Billing" />
  <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
    <DataWrapper label="No. WhatsApp" class="w-1/2" asterisk>
      <lp-input
        prefix="+62"
        :format="formatNumber"
        :debounce="500"
        v-model="form.noWhatsApp"
        @change="validateContactWhatsApp"
        :error="error.contactWhatsApp"
        errorCaption="Masukan No. WhatsApp dengan benar"
        maxLength="12"
        placeholder="81119600999"
      />
    </DataWrapper>
    <DataWrapper label="Jadwal Penagihan" class="w-1/2" asterisk>
      <Select
        :onOpenSelect="onOpenSelectBillingSchedule"
        :onCloseSelect="onCloseSelectBillingSchedule"
        :isOpenMenu="isOpenBillingSchedule"
        :value="form.billingSchedule"
        :onChooseSelect="onSelectBillingSchedule"
        :dataSelect="billingScheduleList"
        class="w-full whitespace-no-wrap my-2"
      />
    </DataWrapper>
  </div>
  <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
    <DataWrapper label="Jangka Waktu Pembayaran" class="w-1/2" asterisk>
      <Select
        :onOpenSelect="onOpenSelectRangeTimePayment"
        :onCloseSelect="onCloseSelectRangeTimePayment"
        :isOpenMenu="isOpenRangeTimePayment"
        :value="form.timeRangePayment"
        :onChooseSelect="onSelectRangeTimePayment"
        :dataSelect="rangeTimePaymentList"
        class="w-full whitespace-no-wrap my-2"
      />
    </DataWrapper>
    <div class="w-1/2" />
  </div>
  <DataWrapper label="Email" :class="styleWrapper" asterisk>
    <div class=" mt-4 w-full inline-block relative">
      <Multiselect
        v-model="form.email"
        tag-placeholder="Tekan enter untuk menambah Email"
        placeholder="Masukan Email"
        :options="options"
        :maxLength="20"
        :multiple="true"
        :taggable="true"
        isTextArea
        open-direction="below"
        :showNoOptions="false"
        customNoResult="Email ini telah dimasukan"
        :isError="errorEmail"
      />
      <div
        class="absolute right-0 bottom-0 mr-2 mb-2 text-gray-lp-600 text-12px xxl:text-14px"
      >
        {{ form.email?.length }}/20
      </div>
    </div>
    <p
      v-if="error.emailBilling"
      class="pt-3 text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
    >
      Masukan Email dengan benar
    </p>
    <p class="text-gray-lp-500 mt-2">
      *Anda bisa menambahkan email lebih dari satu
    </p>
  </DataWrapper>
  <div class="py-1" />
  <Title label="Perjanjian Kerjasama" />
  <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
    <DataWrapper label="Dimulai Dari" class="w-1/2" asterisk>
      <DatePickers
        placeholder="Tanggal mulai"
        :modelValue="form.startDate"
        @selected="setPeriodeStart"
        class="my-2"
      />
      <div
        v-if="error.invalidDate"
        class="text-red-lp-100 text-12px xxl:text-14px"
      >
        Tanggal mulai tidak boleh lebih dari tanggal akhir
      </div>
    </DataWrapper>
    <DataWrapper label="Sampai" class="w-1/2" asterisk>
      <DatePickers
        placeholder="Tanggal berakhir"
        :modelValue="form.endDate"
        @selected="setPeriodeEnd"
        :minDate="new Date(form.startDate)"
        class="my-2"
        :disabled="!form.startDate"
      />
    </DataWrapper>
  </div>
  <div class="py-3 w-full mr-4 space-y-4">
    <DataWrapper label="Berkas Lampiran" class="w-full" asterisk>
      <div class="flex flex-row items-center gap-8">
        <UploadFile
          titleChange="Ubah Berkas"
          @change="onChangeAttachment"
          :name="form.fileNameAttachment"
          :url="form.attachmentUrl"
          v-model:modelValue="form.attachment"
          caption=".pdf up to 15 MB"
          allowed=".pdf"
          :class="`${styleWrapper} my-2`"
          :maxSize="15"
          type=""
          :isDraggable="false"
        />
      </div>
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Multiselect from "@/app/ui/components/multiselect-search-tag/index.vue";

class Props {
  form = prop<any>({
    type: Object,
    default: {}
  });
  back = prop<boolean>({
    type: Boolean,
    default: false
  });
  error = prop<any>({
    type: Object,
    default: {}
  });
  type = prop<string>({
    type: String,
    default: "create"
  });
  styleWrapper = prop<string>({
    type: String,
    default: "w-10/12"
  });
}
@Options({
  components: {
    Title,
    UploadFile,
    Multiselect
  }
})
export default class BillingSection extends Vue.with(Props) {
  mounted() {
    if (!this.back) {
      this.setObject();
    }
  }

  value = [];
  options = [];

  //billing schedule
  billingScheduleList = [
    {
      name: "Pilih Jadwal Penagihan",
      value: ""
    },
    {
      name: "Daily",
      value: "daily"
    },
    {
      name: "Weekly",
      value: "weekly"
    },
    {
      name: "Bi-Weekly",
      value: "bi-weekly"
    },
    {
      name: "Monthly",
      value: "monthly"
    }
  ];

  isOpenBillingSchedule = false;
  onOpenSelectBillingSchedule() {
    this.isOpenBillingSchedule = true;
  }

  onCloseSelectBillingSchedule() {
    this.isOpenBillingSchedule = false;
  }

  onSelectBillingSchedule(key: string, value: string) {
    this.onCloseSelectBillingSchedule();
    this.form.billingSchedule = value;
  }

  //range time payment
  rangeTimePaymentList = [
    {
      name: "Pilih jangka waktu",
      value: ""
    },
    {
      name: " 7 Hari",
      value: "07"
    },
    {
      name: "14 Hari",
      value: "14"
    },
    {
      name: "30 Hari",
      value: "30"
    },
    {
      name: "40 Hari",
      value: "40"
    },
    {
      name: "45 Hari",
      value: "45"
    },
    {
      name: "60 Hari",
      value: "60"
    }
  ];

  isOpenRangeTimePayment = false;
  onOpenSelectRangeTimePayment() {
    this.isOpenRangeTimePayment = true;
  }

  onCloseSelectRangeTimePayment() {
    this.isOpenRangeTimePayment = false;
  }

  onSelectRangeTimePayment(key: string, value: string) {
    this.onCloseSelectRangeTimePayment();
    this.form.timeRangePayment = value;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue?.length)
      : newValue;
  }

  validateContactWhatsApp(value: string) {
    this.error.contactWhatsApp = !/^\d+$/.test(value) || value?.length < 8;
  }

  validateDateStartEnd() {
    const dateStart = new Date(this.form.startDate);
    const dateEnd = new Date(this.form.endDate);
    this.error.invalidDate = dateStart.getTime() > dateEnd.getTime();
  }

  public setPeriodeStart(date: Date) {
    this.form.startDate = new Date(
      date?.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    this.validateDateStartEnd();
  }

  public setPeriodeEnd(date: any) {
    this.form.endDate = new Date(
      date?.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    this.validateDateStartEnd();
  }

  setObject() {
    const tempData = this.form.email;
    if (this.form.email?.length && this.type === "edit") {
      this.form.email = [];
      tempData.forEach((key: any) => {
        this.form.email.push({
          name: key?.trim(),
          id: key?.trim(),
          isError: false
        });
      });
    }
    if (this.form.startDate && this.form.endDate) {
      this.form.startDate = new Date(this.form.startDate);
      this.form.endDate = new Date(this.form.endDate);
    }
  }

  get errorEmail() {
    const res = this.form.email?.map((key: any) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key.name);
    });
    this.error.emailBilling = res?.includes(false);
    return this.form.email?.length && this.error.emailBilling;
  }
  onChangeAttachment() {
    this.form.attachmentUrl = "";
  }
}
</script>

<style>
.p-hidden-accessible {
  position: relative;
}
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #B82025 !important;
  border-color: #B82025 !important;
}
.p-focus {
  border-color: #B82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
</style>
