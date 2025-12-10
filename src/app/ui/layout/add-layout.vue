<template>
  <!-- Popup Error On Save -->
  <ErrorMessage
    v-if="isError"
    :onCancel="handleErrorClose"
    :errorType="errorType"
    :onTryAgain="onTryAgain"
    :isLoading="isLoading"
    modal
  />

  <!-- No Error -->
  <PageAddLazyload v-if="isLoading" :onBack="onBack" />
  <template v-else>
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4 w-3/5">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="onBack"
          class="w-5 mr-3 cursor-pointer"
          alt="left"
        />
        <div
          class="font-semibold text-20px mr-4 text-black-lp-200 title-layout"
        >
          {{ getTitle }}
        </div>
      </div>
      <div>
        <ButtonFill
          title="Simpan"
          @click="() => onConfirmSave(true)"
          class="px-8"
          :isDisabled="isDisabled"
        />
      </div>
    </div>
    <div class="flex flex-row py-6 h-full">
      <div class="w-full px-4 text-12px xxl:text-14px overflow-y-auto pb-28">
        <div class="w-3/5 space-y-6">
          <slot name="data"></slot>
        </div>
      </div>
    </div>
  </template>

  <!-- Modal Success -->
  <Modal
    v-show="isSuccess"
    :onSubmit="onBack"
    :title="`Buat ${getParent} Selesai`"
    :message="`${getParent} “${keyName}” berhasil dibuat`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="isConfirm"
    :onSubmit="onSave"
    :onClose="() => onConfirmSave(false)"
    :title="`Konfirmasi Pembuatan ${getParent} baru`"
    :message="`Anda yakin akan menyimpan ${getParent} baru “${keyName}”`"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
    :isLoading="isLoading"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import PageAddLazyload from "@/app/ui/components/lazy-load/page-add-lazy-load.vue";
import { PropType } from "vue";

@Options({
  components: {
    PageAddLazyload
  },
  props: {
    onBack: {
      type: Function,
      required: true
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    isError: {
      type: Boolean,
      default: false
    },
    errorType: {
      default: "",
      type: String
    },
    keyName: {
      default: "",
      type: String
    },
    onTryAgain: {
      type: Function,
      required: true
    },
    isConfirm: {
      type: Boolean,
      default: true
    },
    isSuccess: {
      type: Boolean,
      default: true
    },
    onSave: {
      default: Function as PropType<() => void>,
      type: Function
    },
    handleErrorClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onConfirmSave: {
      default: Function as PropType<() => void>,
      type: Function
    }
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
    getParent() {
      return this.$route.meta.parent;
    }
  }
})
export default class AddLayout extends Vue {}
</script>
