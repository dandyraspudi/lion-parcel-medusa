<template>
  <div class="py-3">
    <div class="border-b-2"></div>
  </div>
  <Title label="Informasi Bank Settlement" hint="(Opsional)" />
  <div
    class="flex items-center space-x-8 text-black-lp-300"
    v-if="!!bankDetail.accountName && !isAddBank"
  >
    <div class="w-28" v-if="!!bankDetail.bankName.value && false">
      <img
        :src="
          require(`@/app/ui/assets/images/${bankDetail.bankName.value}.png`)
        "
        class="w-28"
        alt=""
      />
    </div>
    <div class="flex-grow text-16px">
      <p class="text-12px xxl:text-14px">
        {{ bankDetail.bankLabel }}
      </p>
      <p class="font-semibold">{{ bankDetail.accountNo }}</p>
      <p>
        a.n
        <span class="font-semibold uppercase">{{
          bankDetail.accountName
        }}</span>
      </p>
    </div>
    <div style="width: 86px">
      <button-fill
        @click="() => onConfirmDelete(true)"
        title="Hapus"
        font-bold
        class="text-red-lp-300 px-8"
        style="background-color: white"
      />
    </div>
  </div>
  <template v-else>
    <p class="text-black-lp-300 text-12px xxl:text-14px">
      Belum ada rekening bank yang tersimpan.
    </p>
    <LpButton
      @click="onAddBank"
      text-color="red-lp-100"
      outline
      title="Tambah Rekening Bank"
      font-bold
    />
  </template>

  <!-- Bank Information -->
  <BankModal v-if="isAddBank" type="settlement" />

  <!-- Delete data -->
  <Modal
    v-if="isDelete"
    :onSubmit="onDeleteBank"
    :onClose="() => onConfirmDelete(false)"
    title="Konfirmasi Penghapusan"
    message="
      Pastikan kembali, data rekening bank yang sudah dihapus tidak dapat dikembalikan.
    "
    image="are-you-sure"
    textSuccess="Hapus"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import BankModal from "../client-registration/component/bank-modal.vue";
import { BankDetail } from "@/domain/entities/ClientRegistration";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

class Props {
  isClearDefault = prop<boolean>({
    type: Boolean,
    default: true
  });
  type = prop<string>({
    type: String,
    default: "registration"
  });
  formType = prop<string>({
    type: String,
    default: ""
  });
}

@Options({
  components: {
    BankModal,
    Title
  }
})
export default class BankSettlementSection extends Vue.with(Props) {
  created() {
    this.setBankDetailSettlement();
    if (this.isClearDefault) {
      this.onDeleteBank();
    }
  }
  get isAddBank() {
    return ClientRegistrationController.isAddBankSettlement;
  }
  onAddBank() {
    ClientRegistrationController.setAddBankSettlement(true);
  }
  get bankDetail() {
    return ClientRegistrationController.bankDetailSettlement;
  }

  // delete
  isDelete = false;
  onConfirmDelete(value: boolean) {
    this.isDelete = value;
  }
  onDeleteBank() {
    this.onConfirmDelete(false);
    ClientRegistrationController.setBankDetailSettlement(new BankDetail());
  }

  setBankDetailSettlement() {
    ClientRegistrationController.setBankDetailSettlement(
      this.type === "registration"
        ? ClientRegistrationController.clientRegistrationDetail.bankSettlement
        : ClientManagementController.detailClientManagement.bankSettlement
    );
  }
}
</script>
