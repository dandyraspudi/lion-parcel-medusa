<template>
  <section>
    <Title class="mb-4" label="Informasi bank" hint="(Opsional)" />
    <div class="flex flex-row gap-4">
      <Card
        rounded="md"
        class="flex-1  px-6 py-3"
        :class="{
          'flex justify-center': !!bankDetail.accountName && !isAddBank
        }"
        :fontSize="14"
      >
        <div
          v-if="!!bankDetail.accountName && !isAddBank"
          class="flex flex-row justify-center items-center gap-2"
        >
          <div class="w-28 mr-5" v-if="!!bankDetail.bankName && isShowBankLogo">
            <img
              :src="
                require(`@/app/ui/assets/images/${bankDetail.bankName}.png`)
              "
              class="w-28"
              alt=""
            />
          </div>
          <div class="w-28" v-else></div>
          <div class="flex flex-col">
            <div class="flex-grow text-16px text-gray-lp-300">
              <p class="text-12px xxl:text-14px">
                {{ bankDetail.bankLabel }}
              </p>
              <p class="font-semibold">{{ bankDetail.accountNo }}</p>
              <p>
                a.n
                <span class="font-semibold">{{ bankDetail.accountName }}</span>
              </p>
              <p>{{ bankDetail.email }}</p>
            </div>
          </div>
          <div style="width: 118px">
            <button-fill
              v-if="isAbleToAdjustBank"
              title="Hapus"
              icon="delete"
              font-bold
              class="text-red-lp-300 px-8"
              style="background-color: white"
              @click="() => onConfirmDelete(true)"
            />
          </div>
        </div>
        <DataWrapper v-else label="Informasi rekening bank">
          <p class="text-sm mb-2">Belum ada rekening bank yang tersimpan.</p>
          <LpButton
            v-if="isAbleToAdjustBank"
            outline
            title="Tambah rekening Bank"
            textColor="red-lp-100 font-semibold"
            @click="onAddBank"
          />
        </DataWrapper>
      </Card>
      <Card
        rounded="md"
        class="flex-1 px-6 py-3"
        :fontSize="14"
        :class="{
          'flex justify-center': !!settlementDetail.accountName && !isAddSettlement
        }"
      >
        <div
          v-if="!!settlementDetail.accountName && !isAddSettlement"
          class="flex flex-row justify-center items-center gap-2"
        >
          <div
            class="w-28 mr-5"
            v-if="!!settlementDetail.bankName && isShowSettlemenBankLogo"
          >
            <img
              :src="
                require(`@/app/ui/assets/images/${settlementDetail.bankName}.png`)
              "
              class="w-28"
              alt=""
            />
          </div>
          <div class="w-28" v-else></div>
          <div class="flex flex-col">
            <div class="flex-grow text-16px text-gray-lp-300">
              <p class="text-12px xxl:text-14px">
                {{ settlementDetail.bankLabel }}
              </p>
              <p class="font-semibold">{{ settlementDetail.accountNo }}</p>
              <p>
                a.n
                <span class="font-semibold">{{
                  settlementDetail.accountName
                }}</span>
              </p>
              <p>{{ settlementDetail.email }}</p>
            </div>
          </div>
          <div style="width: 118px">
            <button-fill
              v-if="isAbleToAdjustBank"
              title="Hapus"
              icon="delete"
              font-bold
              class="text-red-lp-300 px-8"
              style="background-color: white"
              @click="() => onConfirmDeleteSettlement(true)"
            />
          </div>
        </div>
        <DataWrapper v-else label="Informasi bank settlement">
          <p class="text-sm mb-2">Belum ada rekening bank yang tersimpan.</p>
          <LpButton
            v-if="isAbleToAdjustBank"
            outline
            title="Tambah rekening Bank"
            textColor="red-lp-100 font-semibold"
            @click="onAddSettlement"
          />
        </DataWrapper>
      </Card>
    </div>

    <!-- Bank Information -->
    <BankModal v-if="isAddBank" type="bank" />

    <!-- Bank Settlement -->
    <BankModal v-if="isAddSettlement" type="settlement" />

    <!-- Delete bank data -->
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

    <!-- Delete settlement data -->
    <Modal
      v-if="isDeleteSettlement"
      :onSubmit="onDeleteSettlement"
      :onClose="() => onConfirmDeleteSettlement(false)"
      title="Konfirmasi Penghapusan"
      message="
      Pastikan kembali, data rekening bank yang sudah dihapus tidak dapat dikembalikan.
    "
      image="are-you-sure"
      textSuccess="Hapus"
      textCancel="Kembali"
      class="px-8"
    />
  </section>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import BankModal from "../../../clients/client-registration/component/bank-modal.vue";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { BankDetail } from "@/domain/entities/ClientRegistration";
import {FlagsPermissionClient} from "@/feature-flags/flags-permission-client";

class Props {
  isClearDefault = prop<boolean>({
    default: false
  });
  type = prop<string>({
    default: "registration"
  });
}

@Options({
  components: {
    BankModal
  }
})
export default class BankInformationSection extends Vue.with(Props) {
  created() {
    this.setBankDetail();
    if (this.isClearDefault) {
      this.onDeleteBank();
    }
  }
  get isAddBank() {
    return ClientRegistrationController.isAddBank;
  }

  get isAddSettlement() {
    return ClientRegistrationController.isAddBankSettlement;
  }

  onAddBank() {
    ClientRegistrationController.setAddBank(true);
  }

  onAddSettlement() {
    ClientRegistrationController.setAddBankSettlement(true);
  }

  get bankDetail() {
    return ClientRegistrationController.bankDetail;
  }

  get settlementDetail() {
    return ClientRegistrationController.bankDetailSettlement;
  }

  get isShowBankLogo() {
    return ["bni", "bca", "bri"].includes(this.bankDetail.bankName);
  }

  get isShowSettlemenBankLogo() {
    return this.settlementDetail.bankName === "bca";
  }

  // delete
  isDelete = false;
  isDeleteSettlement = false;

  onConfirmDelete(value: boolean) {
    this.isDelete = value;
  }

  onConfirmDeleteSettlement(value: boolean) {
    this.isDeleteSettlement = value;
  }

  onDeleteBank() {
    this.onConfirmDelete(false);
    ClientRegistrationController.setBankDetail(new BankDetail());
  }

  onDeleteSettlement() {
    this.onConfirmDeleteSettlement(false);
    ClientRegistrationController.setBankDetailSettlement(new BankDetail());
  }

  setBankDetail() {
    ClientRegistrationController.setBankDetail(
      this.type === "registration"
        ? ClientRegistrationController.bankDetail
        : ClientManagementController.detailClientManagement.bankDetail
    );
  }

  setBankDetailSettlement() {
    ClientRegistrationController.setBankDetailSettlement(
      this.type === "registration"
        ? ClientRegistrationController.clientRegistrationDetail.bankSettlement
        : ClientManagementController.detailClientManagement.bankSettlement
    );
  }

  get isAbleToAdjustBank() {
    return FlagsPermissionClient.permission_client_management_edit_bank_account.isEnabled();
  }
}
</script>
