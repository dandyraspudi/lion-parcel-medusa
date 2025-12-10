<template>
  <ModalV3
    v-model="modelValue"
    image="badge-confirmation-general"
    imageWidth="24"
    imageHeight="24"
    title="Konfirmasi update pesanan?"
    customWidth="520px"
  >
    <template #custom>
      <div class="flex flex-col">
        <span class="text-gray-lp-800 mb-2 text-12px"
          >Pastikan pesanan telah sesuai, karena pesanan tidak dapat diubah
          setelah diupdate</span
        >
        <div
          class="text-gray-lp-300 text-14px bg-gray-lp-200 justify-center items-center rounded-xl px-4 py-2"
        >
          <bold class="font-bold">{{ merchantData.name }}</bold> ({{
            merchantData.phoneNumber
          }})
        </div>
        <div class="grid grid-cols-3 pt-2 gap-2">
          <div
            class="col-span-1 flex flex-row bg-gradient-to-r from-blue-100 via-gray-lp-100 to-gray-lp-100 p-4 rounded-xl border border-blue-lp-100 border-opacity-20 items-center"
          >
            <img
              src="@/app/ui/assets/svg/kulioner-must-buy.svg"
              class="w-8 h-8 mr-2"
              alt=""
            />
            <div class="flex flex-col">
              <span class="text-gray-lp-800 text-12px whitespace-nowrap"
                >Harus Dibeli</span
              >
              <span class="text-left font-semibold text-20px">{{
                summaryData.mustBuy
              }}</span>
            </div>
          </div>
          <div
            class="col-span-1 flex flex-row bg-gradient-to-r from-green-100 via-gray-lp-100 to-gray-lp-100 p-4 rounded-xl border border-green-lp-100 border-opacity-20 items-center"
          >
            <img
              src="@/app/ui/assets/svg/kulioner-was-buy.svg"
              class="w-8 h-8 mr-2"
              alt=""
            />
            <div class="flex flex-col">
              <span class="text-gray-lp-800 text-12px whitespace-nowrap"
                >Sudah Dibeli</span
              >
              <span class="text-left font-semibold text-20px">{{
                summaryData.wasBuy
              }}</span>
            </div>
          </div>
          <div
            class="col-span-1 flex flex-row bg-gradient-to-r from-red-100 via-gray-lp-100 to-gray-lp-100 p-4 rounded-xl border border-red-lp-100 border-opacity-20 items-center"
          >
            <img
              src="@/app/ui/assets/svg/kulioner-not-buy.svg"
              class="w-8 h-8 mr-2"
              alt=""
            />
            <div class="flex flex-col">
              <span class="text-gray-lp-800 text-12px whitespace-nowrap"
                >kurang beli</span
              >
              <span class="text-left font-semibold text-20px">{{
                summaryData.notBuy
              }}</span>
            </div>
          </div>
        </div>
        <div v-if="!!summaryData.notBuy" class="flex flex-row items-center mt-2">
          <img
            src="@/app/ui/assets/svg/exclamation-triangle.svg"
            class="w-6 h-6 mr-2"
            alt=""
          />
          <p class="text-red-lp-100 text-12px text-left">
            Status <bold class="font-bold">kurang beli</bold> akan masuk ke hari besok
          </p>
        </div>

        <div class="flex flex-row items-center">
          <div class="p-field-checkbox mt-3">
            <Checkbox id="sender" v-model="isCheck" :binary="true" />
          </div>
          <div class="ml-2.5 text-12px text-left mt-2.5">
            Saya setuju bahwa detail yang diperbarui sudah benar dan saya
            bertanggung jawab atas segala kesalahan
          </div>
        </div>
      </div>
    </template>

    <template #custom-button>
      <lp-button
        title="Cek Kembali"
        textColor="red-lp-100"
        color="red-lp-100"
        outline
        @click="close"
        isWidthFull
      />
      <lp-button
        title="Ya, Update"
        textColor="white"
        color="red-lp-100"
        @click="confirm"
        :disabled="!isCheck"
        isWidthFull
      />
    </template>
  </ModalV3>
</template>

<script lang="ts">
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import { Options, Vue, prop } from "vue-class-component";
import Checkbox from "primevue/checkbox";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  merchantData = prop<any>({
    default: {},
    type: Object
  });
  summaryData = prop<any>({
    default: {},
    type: Object
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    ModalV3,
    Checkbox
  },
  emits: ["close", "confirm"]
})
export default class ModalUpdateOrder extends Vue.with(Props) {
  isDisabled = false;
  isCheck = false;
  close() {
    this.isCheck = false;
    this.$emit("close");
  }
  confirm() {
    this.isCheck = false;
    this.$emit("action");
  }
}
</script>

<style scoped>
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
</style>
