<template>
  <div class="space-y-6 relative">
    <Title label="Informasi Pesan" />
    <div v-if="isFormTypeEdit" class="grid grid-cols-2 gap-x-6 px-2">
      <DataWrapper label="Config. ID">
        <LpInput :disabled="true" :model-value="form.configId" />
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-x-6 px-2">
      <DataWrapper label="Judul Pesan">
        <LpInput :disabled="true" :model-value="form.messageTitle" />
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6 px-2">
      <DataWrapper label="Tipe Pesan" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Tipe pesan memiliki harga & layanan yang berbeda.
        </div>
        <div class="w-full flex py-3 flex-col gap-y-3">
          <div
            v-for="option in messageTypeOptions"
            :key="option.value"
            class="p-field-radiobutton gap-x-3 flex flex-row"
            :class="isFormTypeEdit ? 'lp-radio-disabled' : 'lp-radio'"
          >
            <RadioButton
              :disabled="isFormTypeEdit"
              :id="`radio-${option.value}`"
              name="message-type"
              :value="option.value"
              v-model="form.messageType"
              @change="onChangeEventMessageType(option.value)"
            />
            <label :for="`radio-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="Status Berita" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Pilih informasi status STT.
        </div>
        <div class="w-full flex py-3 flex-col gap-y-3 flex-wrap max-h-64">
          <div
            v-for="option in eventStatusOptions"
            :key="option.value"
            class="p-field-radiobutton gap-x-3 flex flex-row lp-radio"
          >
            <RadioButton
              :id="`radio-${option.value}`"
              name="event-status"
              :value="option.value"
              v-model="form.eventStatus"
              @change="onChangeEventStatus(option.value)"
            />
            <label :for="`radio-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <template v-if="displayReasonField">
        <div />
        <DataWrapper label="Alasan dari status berita" asterisk>
          <div class="mt-1.5">
            <MultipleSelectSearch
              ref="reasonField"
              modal-title="Alasan dari status berita terpilih"
              option-name="kota"
              @focus="fetchReason"
              :options="reasonData"
              v-model="form.reasons"
              keyName="name"
              keyValue="value"
              placeholder="Pilih alasan status berita"
              :isLoading="loadingReason"
              showReset
              able-to-delete-in-modal
            />
          </div>
        </DataWrapper>
      </template>
      <DataWrapper label="Tipe Paket" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Pilih layanan paket yang akan menerima pesan.
        </div>
        <div class="w-full flex py-3 flex-col gap-y-3">
          <div
            v-for="option in packageTypeOptions"
            :key="option.value"
            class="p-field-radiobutton gap-x-3 flex flex-row"
            :class="
              form.eventStatus === 'CODREJ' && option.value === 'non_cod'
                ? 'lp-radio-disabled'
                : 'lp-radio'
            "
          >
            <RadioButton
              :disabled="
                form.eventStatus === 'CODREJ' && option.value === 'non_cod'
              "
              :id="`radio-${option.value}`"
              name="package-type"
              :value="option.value"
              v-model="form.packageType"
            />
            <label :for="`radio-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="Target" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Pilih target yang akan menerima pesan.
        </div>
        <div class="py-3 flex flex-col gap-y-3">
          <div
            v-for="option in targetOptions"
            :key="option.value"
            class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox"
          >
            <Checkbox
              :id="`checkbox-${option.value}`"
              name="target-message"
              :value="option.value"
              v-model="form.target"
            />
            <label :for="`checkbox-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="STT Dibuat Untuk" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Pilih Client/Partner atas kepemilikan STT.
        </div>
        <div class="py-3 flex flex-col gap-y-3">
          <div
            v-for="option in appliedToOptions"
            :key="option.value"
            class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox"
          >
            <Checkbox
              :id="`checkbox-${option.value}`"
              name="applied-to-message"
              :value="option.value"
              v-model="form.appliedTo"
              @change="onCheckSTTCreatedFor(option.value)"
            />
            <label :for="`checkbox-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="Produk" :asterisk="true">
        <div class="text-12px text-gray-lp-500 py-2">
          Pilih produk pengiriman yang akan menerima pesan.
        </div>
        <div class="grid grid-cols-2 gap-2 py-3">
          <div
            v-for="option in productOptions"
            :key="option.value"
            class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox"
          >
            <Checkbox
              :id="`checkbox-${option.value}`"
              name="product-message"
              :value="option.value"
              v-model="form.product"
            />
            <label :for="`checkbox-${option.value}`">{{ option.name }}</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="Rute" :asterisk="true">
        <div class="py-3 flex flex-row gap-x-3">
          <div class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-intracity"
              name="route-message"
              v-model="form.msgConfIntracity"
              :binary="true"
            />
            <label for="checkbox-intracity">INTRACITY</label>
          </div>
          <div class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-intercity"
              name="route-message"
              v-model="form.msgConfIntercity"
              :binary="true"
            />
            <label for="checkbox-intercity">INTERCITY</label>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="SLA" asterisk>
        <div class="py-3 flex flex-row gap-x-3">
          <div class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-intracity"
              name="route-message"
              v-model="form.msgConfOnSla"
              :binary="true"
            />
            <label for="checkbox-intracity">On SLA</label>
          </div>
          <div class="gap-x-3 flex flex-row lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-intercity"
              name="route-message"
              v-model="form.msgConfOverSla"
              :binary="true"
            />
            <label for="checkbox-intercity">Over SLA</label>
          </div>
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import RadioButton from "primevue/radiobutton";
import Checkbox from "primevue/checkbox";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import { ProductController } from "@/app/ui/controllers/ProductController";
import {
  APPLIED_TO_MESSAGE_OPTIONS,
  MESSAGE_TYPE_OPTIONS,
  EVENT_STATUS_OPTIONS,
  TARGET_MESSAGE_OPTIONS,
  PACKAGE_TYPE_OPTIONS
} from "@/app/ui/views/messaging-service-configuration/MessagingServiceConfigurationUtils";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { OptionsClass } from "@/domain/entities/MainApp";
import { ReasonData } from "@/domain/entities/PodDex";

@Options({
  components: {
    Title,
    RadioButton,
    Checkbox
  }
})
export default class MessagingServiceConfigurationFormMessageInformationSection extends Vue {
  mounted() {
    this.fetchProducts();
    if (this.isEditPage) {
      this.tempData = JSON.parse(
        JSON.stringify({
          posPartners: this.form.posPartners,
          posPartnersExclude: this.form.posPartnersExclude,
          clientBranches: this.form.clientBranches,
          clientBranchesExclude: this.form.clientBranchesExclude
        })
      );
    }
  }
  get isFormTypeEdit() {
    return this.$route.meta.formType === "edit";
  }
  get form() {
    return MessagingServiceConfigurationController.messageServiceForm;
  }
  get showSelectPOS() {
    return this.form.appliedTo.includes("pos");
  }
  get showSelectClientBranch() {
    return this.form.appliedTo.includes("client");
  }

  tempData: any = {};

  get isEditPage() {
    return this.$route.path?.includes("edit");
  }
  onCheckSTTCreatedFor(val: string) {
    if (!this.showSelectPOS) {
      this.form.posPartners = [];
      this.form.posPartnersExclude = [];
      return;
    }
    if (!this.showSelectClientBranch) {
      this.form.clientBranches = [];
      this.form.clientBranchesExclude = [];
      return;
    }
    if (this.isEditPage) {
      if (this.showSelectPOS && val === "pos") {
        this.form.posPartners = JSON.parse(
          JSON.stringify(this.tempData.posPartners)
        );
        this.form.posPartnersExclude = JSON.parse(
          JSON.stringify(this.tempData.posPartnersExclude)
        );
        return;
      } else {
        this.form.clientBranches = JSON.parse(
          JSON.stringify(this.tempData.clientBranches)
        );
        this.form.clientBranchesExclude = JSON.parse(
          JSON.stringify(this.tempData.clientBranchesExclude)
        );
      }
    }
  }

  // tipe pesan
  get messageTypeOptions() {
    return MESSAGE_TYPE_OPTIONS;
  }

  // status berita
  get eventStatusOptions() {
    return EVENT_STATUS_OPTIONS;
  }
  onChangeEventStatus(val: string) {
    if (val === "CODREJ") {
      this.form.packageType = "cod";
    }

    this.form.reasons = [];
  }

  onChangeEventMessageType(val: string) {
    if (val !== "wa_premium") {
      this.form.templateName = "";
    }
  }

  // reason
  get displayReasonField(): boolean {
    return !!this.form.eventStatus?.toLowerCase().match(/cnx|dex|codrej/);
  }
  async fetchReason() {
    await PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: this.form.eventStatus,
        reasonStatus: "active"
      })
    );
  }
  get reasonData(): OptionsClass[] {
    const data = PodDexController.reasonList.map(
      (key: ReasonData) =>
        new OptionsClass({
          name: key.reasonDescription,
          value: key.reasonDescription
        })
    );

    return [
      new OptionsClass({
        name: "All Reason Status",
        value: "All"
      }),
      ...data
    ];
  }
  get loadingReason() {
    return PodDexController.isLoadingDex;
  }

  // tipe paket
  get packageTypeOptions() {
    return PACKAGE_TYPE_OPTIONS;
  }

  // target
  get targetOptions() {
    return TARGET_MESSAGE_OPTIONS;
  }

  // dibuat untuk
  get appliedToOptions() {
    return APPLIED_TO_MESSAGE_OPTIONS;
  }

  // product
  listProduct: any = [];
  async fetchProducts() {
    this.listProduct = await ProductController.fetchProductApi({
      page: 1,
      limit: 99,
      status: "active",
      isNoLimit: true
    });
  }
  get productOptions() {
    return this.listProduct.map((e: any) => ({
      name: e.name,
      value: e.name
    }));
  }
}
</script>
<style scoped>
.lp-radio-disabled ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #a7a8aa;
  background: #fff;
}
.lp-radio-disabled
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #a7a8aa;
}
.lp-radio-disabled ::v-deep(.p-radiobutton-box) {
  border-color: #d4d5d8;
  background: #a7a8aa;
}

.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.lp-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}

.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #B82025 !important;
  border-color: #B82025 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
  border-color: #d4d5d8;
}
.lp-checkbox
  ::v-deep(.p-checkbox
    .p-checkbox-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025 !important;
}
</style>
