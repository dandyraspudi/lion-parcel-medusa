<template>
  <div>
    <div class="flex flex-row">
      <img
        :src="
          require(`@/app/ui/assets/svg/${
            sttNumberSuccessDelete ? 'delete-success' : 'delete-confirm'
          }.svg`)
        "
        class="w-40 mr-12"
        alt="del"
      />
      <div class="flex flex-col space-y-3">
        <div class="text-20px font-semibold text-black-lp-200">
          Hapus Barang
        </div>
        <div class="space-y-1">
          <div class="text-12px xxl:text-14px text-gray-lp-600 pr-12">
            Masukan No. STT atau Scan Barcode/QR Code<br />
            untuk barang yang ingin dihapus dari daftar DEL.
          </div>
          <LpInput
            ref="deleteStt"
            :error="errorSttNumberDelete !== ''"
            :errorCaption="errorSttNumberDelete"
            v-model="sttNumberToDelete"
            @change="errorSttNumberDelete = ''"
            @enter="onDeleteSttNumber"
          />
        </div>
        <div v-if="sttNumberListTrash.length > 0" class="space-y-2">
          <div class="text-gray-lp-600 text-12px xxl:text-14px">Terhapus</div>
          <div
            class="flex flex-row"
            v-for="item of sttNumberListTrash"
            :key="item"
          >
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5 mr-2"
              alt="ok"
            />
            <div class="text-gray-lp-300 text-12px xxl:text-14px">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-end space-x-3">
      <LpButton
        @click="$emit('close')"
        customClass="px-10 py-2"
        textColor="red-lp-100"
        outline
        title="Batal"
        class="mt-10"
      />
      <LpButton
        :disabled="sttNumberToDelete === ''"
        @click="onDeleteSttNumber"
        customClass="px-10 py-2"
        textColor="white"
        title="Hapus"
        class="mt-10"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { UpdateDeliveryController } from "@/app/ui/controllers/UpdateDeliveryController";

@Options({
  components: {},
  emits: ["close"]
})
export default class UpdateDeliveryFormDeleteStt extends Vue {
  // delete stt pieces
  sttNumberListTrash: Array<string> = [];
  sttNumberToDelete = "";
  sttNumberSuccessDelete = false;
  errorSttNumberDelete = "";
  async onDeleteSttNumber() {
    if (this.sttNumberToDelete) {
      this.errorSttNumberDelete = "";
      const sttNo = this.sttNumberToDelete.split("#")[0];
      const resultDelete = await UpdateDeliveryController.removeSttListNoToUpdate(
        sttNo
      );
      if (!resultDelete) {
        this.errorSttNumberDelete =
          "No. STT tidak ditemukan atau sudah terhapus";
        return;
      }
      this.sttNumberListTrash.push(sttNo);
      this.sttNumberSuccessDelete = true;
      this.sttNumberToDelete = "";
    }
    const deleteStt: any = this.$refs.deleteStt;
    deleteStt.focus();
  }
  onShowDelete() {
    this.errorSttNumberDelete = "";
    this.sttNumberToDelete = "";
    this.sttNumberSuccessDelete = false;
    this.sttNumberListTrash = [];
  }
}
</script>
