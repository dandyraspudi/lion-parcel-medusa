<template>
  <Loading v-model="isLoadingShipmentDetail" />
  <Dialog
    v-if="!isLoadingShipmentDetail && !isErrorShipmentDetail"
    :modelValue="modelValue"
    @update:modelValue="onCloseDialog"
    title="Ajukan Klaim"
    footer
  >
    <div class="w-600px grid grid-cols-6 gap-6 py-6">
      <DataWrapper
        label="No. STT"
        class="col-span-6"
        :value="shipmentDetail.sttNo"
      />
      <DataWrapper
        label="Email"
        class="col-span-3"
        value="claim@thelionparcel.com"
      />
      <DataWrapper
        label="No. Handphone"
        class="col-span-3"
        :value="numberPhone"
      />
      <DataWrapper label="Klaimer" class="col-span-3 py-2" asterisk>
        <div class="py-2">
          <CustomDropdown
            v-model:isExpand="isOpenClaimer"
            :options="claimerData"
            @select="onSelectClaimer"
            placeholder="Pilih klaimer"
            :selectedItem="claimer"
            isDisabled
          />
        </div>
      </DataWrapper>
      <DataWrapper label="Tipe Klaim" class="col-span-3 py-2" asterisk>
        <div class="py-2">
          <CustomDropdown
            v-model:isExpand="isOpenTypeClaimer"
            :options="claimerTypeData"
            @select="onSelectClaimerType"
            placeholder="Pilih tipe klaim"
            :selectedItem="claimerType"
            isDisabled
          />
        </div>
      </DataWrapper>
      <CheckboxV2
        :value="isComplete"
        @update:value="onComplete"
        label="Data yang dikirim sudah sesuai? Pastikan data yang Anda kirim telah benar dan mengikuti syarat & ketentuan klaim"
        labelWeight="normal"
        class="col-span-6"
      />
    </div>

    <template #footer>
      <div class="flex justify-end">
        <LpButton
          title="Ajukan Klaim"
          textColor="white"
          :disabled="isDisabledClaim"
          @click="onClaim"
        />
      </div>
    </template>
  </Dialog>

  <Modal
    v-show="isSuccess || isFailed"
    :onSubmit="onClose"
    :title="
      isSuccess ? 'Pengajuan Klaim Berhasil !' : 'Pengajuan Klaim Gagal !'
    "
    :message="
      isSuccess
        ? 'Cek detail status klaim di menu klaim'
        : 'Klaim yang anda ajukan gagal'
    "
    :image="isSuccess ? 'image-modal-success' : 'image-modal-failed'"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { Vue, Options, prop } from "vue-class-component";
import Loading from "@/app/ui/components/loading/index.vue";
import { convertPhoneNumber } from "@/app/infrastructures/misc/Utils";
import { ClaimController } from "@/app/ui/controllers/ClaimController";
import { CreateClaimRequest } from "@/data/payload/api/ClaimRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

class Prop {
  modelValue = prop<boolean>({
    required: true
  });
  type = prop<string>({
    default: ""
  });
}

@Options({
  emits: ["update:modelValue", "refresh"],
  components: {
    Loading
  }
})
export default class FormClaim extends Vue.with(Prop) {
  mounted() {
    if (this.type === "paket-kiriman-anda") {
      this.claimer = {
        name: "Pengirim",
        value: "sender"
      };
    } else {
      this.claimer = {
        name: "Penerima",
        value: "receiver"
      };
    }
  }
  // make a claim
  isOpenClaimer = false;
  claimer: any = null;
  claimerData = [
    {
      name: "Pengirim",
      value: "sender"
    },
    {
      name: "Penerima",
      value: "receiver"
    }
  ];
  onSelectClaimer(value: any) {
    this.claimer = value;
  }

  isOpenTypeClaimer = false;
  claimerType = {
    name: "Keterlambatan",
    value: "OVERDUE"
  };
  claimerTypeData = [
    {
      name: "Keterlambatan",
      value: "OVERDUE"
    }
  ];
  onSelectClaimerType(value: any) {
    this.claimerType = value;
  }

  isComplete = false;
  onComplete() {
    this.isComplete = !this.isComplete;
  }

  get isDisabledClaim() {
    return !this.claimer || !this.claimer?.value || !this.isComplete;
  }

  isSuccess = false;
  isFailed = false;
  async onClaim() {
    MainAppController.showLoading();
    await ClaimController.createClaim(
      new CreateClaimRequest({
        packageId: this.shipmentDetail.sttNo,
        customerEmail: "claim@thelionparcel.com",
        claimType: this.claimerType.value,
        customerPhoneNumber: this.numberPhone,
        claimerType: this.claimer?.name
      })
    )
      .then(() => {
        this.$emit("update:modelValue", false);
        this.isSuccess = true;
        this.isFailed = false;
      })
      .catch(() => {
        this.isSuccess = false;
        this.isFailed = true;
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }
  onClose() {
    if (this.isSuccess) {
      this.isSuccess = false;
      this.onCloseDialog();
      this.$emit("refresh");
      return;
    }
    this.isFailed = false;
  }

  onCloseDialog() {
    this.$emit("update:modelValue", false);
    this.isComplete = false;
  }

  get isLoadingShipmentDetail() {
    return ShipmentBookingController.isLoading;
  }

  get isErrorShipmentDetail() {
    return ShipmentBookingController.isError;
  }

  get shipmentDetail() {
    return ShipmentBookingController.shipmentBookingDetail;
  }

  get numberPhone() {
    const result =
      this.type === "paket-kiriman-anda"
        ? this.shipmentDetail.sttSenderPhone
        : this.shipmentDetail.sttRecipientPhone;
    return convertPhoneNumber(result);
  }
}
</script>
