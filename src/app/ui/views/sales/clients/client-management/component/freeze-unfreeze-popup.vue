<template>
  <Dialog
    v-show="showingDialog"
    :model-value="modelValue"
    :persistent="true"
    title="Ubah Status Client"
    @update:modelValue="togglePopup"
  >
    <div style="width: 31rem;" class="relative overflow-y-auto">
      <div class="p-field-radiobutton gap-x-3 pt-3 flex flex-row lp-radio">
        <RadioButton
          id="active-client-status"
          name="status-client"
          value="active"
          v-model="statusClient"
          @change="onChangeStatus('active')"
        />
        <label for="active-client-status">Unfreeze</label>
      </div>
      <div class="p-field-radiobutton gap-x-3 pt-3 flex flex-row lp-radio">
        <RadioButton
          id="freeze-client-status"
          name="status-client"
          value="freeze"
          v-model="statusClient"
          @change="onChangeStatus('freeze')"
        />
        <label for="freeze-client-status">Freeze</label>
      </div>
      <DataWrapper class="pt-1">
        <lp-input
          :disabled="statusClient === 'active'"
          :disable-background="true"
          v-model="freezeReason"
          placeholder="Masukan alasan pembekuan"
        />
      </DataWrapper>
      <div class="bg-gray-lp-200 p-3 rounded-md mt-6">
        <div class="flex items-start gap-x-3">
          <img
            :src="require(`@/app/ui/assets/svg/info-red.svg`)"
            class="ml-2 w-5"
            alt="info"
          />
          <div class="text-12px xxl:text-14px font-normal text-gray-lp-800">
            Akun yang dibekukan tidak dapat melakukan aktivitas apapun sampai
            akun diaktifkan kembali. Anda dapat mengubah status kapan saja.
          </div>
        </div>
      </div>
      <div class="flex justify-end mt-16">
        <lp-button
          :disabled="!isFormValid"
          text-color="white"
          custom-class="px-10"
          title="Simpan"
          @click="confirmationChangeStatus"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import RadioButton from "primevue/radiobutton";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

class Props {
  modelValue = prop<boolean>({
    default: false
  });
  name = prop<string>({
    default: ""
  });
  id = prop<number>({
    default: 0
  });
  type = prop<string>({
    default: "Client Induk"
  });
  status = prop<boolean>({
    default: false
  });
}

@Options({
  emits: ["update:modelValue", "success"],
  components: {
    RadioButton
  }
})
export default class FreezeUnfreezePopup extends Vue.with(Props) {
  mounted() {
    this.statusClient = this.typeModal;
  }

  get isFormValid() {
    if (this.statusClient === "freeze") {
      return !!this.freezeReason;
    }
    return true;
  }

  // client data
  get clientName() {
    return this.name;
  }
  get clientId() {
    return this.id;
  }
  get clientType() {
    return this.type === "Client Induk" ? "induk" : "cabang";
  }
  get typeModal() {
    return this.status ? "active" : "freeze";
  }

  freezeReason = "";

  showingDialog = true;
  toggleSoftShow(bool: boolean) {
    this.showingDialog = bool;
  }
  togglePopup(bool: boolean) {
    this.$emit("update:modelValue", bool);
  }

  statusClient = "";
  onChangeStatus(val: string) {
    if (val === "active") {
      this.freezeReason = "";
    }
  }

  confirmationChangeStatus() {
    this.toggleSoftShow(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: `Konfirmasi ${
          this.statusClient === "active" ? "Pengaktifan" : "Pembekuan"
        }`,
        message: `Anda yakin ingin melakukan ${
          this.statusClient === "active" ? "pengaktifan" : "pembekuan"
        } Client “${this.clientName}” ?`,
        textCancel: "Kembali",
        textSuccess: `${
          this.statusClient === "active" ? "Unfreeze" : "Freeze"
        }`,
        onSubmit: () => this.submitChangeStatus(),
        onClose: () => {
          this.toggleSoftShow(true);
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }

  async submitChangeStatus() {
    MainAppController.closeMessageModal();
    MainAppController.showLoading();
    this.toggleSoftShow(false);
    const resp = await ClientManagementController.freezeUnfreezeClient({
      id: this.clientId,
      reason: this.freezeReason,
      type: this.statusClient === "freeze" ? "freeze" : "unfreeze"
    });
    MainAppController.closeLoading();
    if (resp) {
      MainAppController.setSnackbarMessage(
        `${
          this.statusClient === "active" ? "Pengaktifan" : "Pembekuan"
        } Client “${this.clientName}” berhasil !`
      );
      MainAppController.setSnackbar(true);
      this.togglePopup(false);
      this.$emit("success");
    } else {
      this.toggleSoftShow(true);
    }
  }
}
</script>
<style scoped>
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
</style>
