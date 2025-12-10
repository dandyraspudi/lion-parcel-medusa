<template>
  <PageDetailLazyLoad v-if="loading" :fullPage="fullPage" :onBack="onBack" />
  <template v-else>
    <div
      :class="
        `flex flex-row justify-between items-center ${
          noSpaceHeader || isTab ? '' : 'border-b'
        } border-gray-lp-400  ${headerNewLayout ? 'px-8' : ''}`
      "
    >
      <div :class="`flex flex-col ${noSpaceHeader ? '' : 'py-4'} w-3/5`">
        <div class="flex flex-row">
          <img
            v-if="displayBack"
            src="@/app/ui/assets/svg/arrow-left.svg"
            @click="onBack"
            class="w-5 mr-3 cursor-pointer"
            alt="back"
          />
          <div
            class="flex flex-row items-center font-semibold text-20px mr-4 text-black-lp-200 title-layout"
          >
           <p class="mr-1"> {{ error ? "" : firstCapitalizeString(title.toString()) }}</p>
           <slot name="title"/>
          </div>
        </div>
        <div
          class="flex text-gray-lp-600 xxl:text-14px text-12px"
          :class="!!$slots.description ? 'mt-3' : ''"
        >
          <div class="w-5 mr-3" style="flex-shrink: 0"></div>
          <slot name="description"></slot>
        </div>
      </div>
      <slot name="top-right"></slot>
    </div>
    <div v-if="isTab">
      <slot name="custom-tab"></slot>
    </div>
    <ErrorMessage
      v-if="error"
      :errorType="errorType"
      :onTryAgain="onTryAgain"
    />
    <div
      v-else
      v-show="showContent"
      :class="`detail-parent flex flex-row h-full ${usePaddingVertical} relative overflow-auto`"
    >
      <div
        id="detailLayoutData"
        class="text-12px xxl:text-14px space-y-6"
        :class="`${customClass} ${fullPage ? 'w-full' : 'w-2/4 sm:w-3/4'}`"
        ref="detailLayoutData"
        @scroll.passive="onScroll"
      >
        <slot name="data"></slot>
      </div>
      <div
        :class="
          `${fullPage ? '' : 'w-2/4 sm:w-1/4 pl-4'} text-12px xxl:text-14px ${
            verticalSeparator ? 'border-l' : ''
          } ${scrollSidebar &&
            'overflow-y-auto h-full pb-20'} border-gray-lp-400 space-y-6`
        "
      >
        <slot name="sub-data">
          <DataWrapper v-if="subData.status" label="Status">
            <ChipsV2 class="my-2" :label="subData.status" />
          </DataWrapper>
          <DataWrapper
            v-if="subData.createdAt && subData.createdBy"
            label="Tanggal Dibuat"
            :value="formatDate(subData.createdAt)"
            :caption="subData.createdBy"
          />
          <DataWrapper
            v-if="subData.updatedAt && subData.updatedBy"
            label="Tanggal Diubah"
            :value="formatDate(subData.updatedAt)"
            :caption="subData.updatedBy"
          />
          <LpButton
            v-if="subData.isEditable"
            title="Ubah"
            @click="subData.goEdit"
            custom-class="w-44"
            textColor="red-lp-100"
            outline
          />
        </slot>
      </div>
    </div>
    <div class="w-full absolute bottom-0 left-0 px-8">
      <slot name="floating-footer"></slot>
    </div>
  </template>

  <FloatingAction
    v-if="isFloatingAction"
    :targetRef="dataRef"
    :scrollPercent="scrollPercent"
  />

  <!-- Save data -->
  <Modal
    v-if="isConfirm"
    :onSubmit="onDelete"
    :onClose="() => onConfirm(false)"
    title="Yakin ingin menghapus aktivitas ini?"
    message="Pastikan kembali, Anda akan kehilangan data aktivitas ketika Anda hapus aktivitas ini"
    image="delete-confirm"
    textSuccess="Hapus"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-if="leavePageConfirmation"
    :on-submit="onSubmitLeavePage"
    :on-close="onCloseLeavePage"
    :title="$t('Yakin Meninggalkan Halaman?')"
    :message="$t('Perubahan yang Anda tambahkan akan terhapus')"
    image="leaving-page-illustration"
    textSuccess="Ya"
    textCancel="Tidak"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import FloatingAction from "@/app/ui/components/floating-action/index.vue";
import {
  firstCapitalize,
  formatDate,
  scrollHeightPercent
} from "@/app/infrastructures/misc/Utils";
import { PropType } from "vue";
import { SubData } from "@/domain/entities/MainApp";

class Props {
  onBack = prop<Function>({
    type: Function,
    required: false,
    default: Function as PropType<() => void>
  });
  title = prop<string>({
    type: String,
    default: ""
  });
  subData = prop<SubData>({
    type: Object,
    default: new SubData()
  });
  loading = prop<boolean>({
    type: Boolean,
    default: false
  });
  error = prop<boolean>({
    type: Boolean,
    default: false
  });
  errorType = prop<string>({
    type: String,
    default: ""
  });
  onTryAgain = prop<Function>({
    type: Function,
    required: false,
    default: Function as PropType<() => void>
  });
  verticalSeparator = prop<boolean>({
    type: Boolean,
    default: true
  });
  isConfirm = prop<boolean>({
    default: false,
    type: Boolean
  });
  onDelete = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onConfirm = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  scrollSidebar = prop<boolean>({
    default: false,
    type: Boolean
  });
  customClass = prop<string>({
    default: "pr-4 overflow-y-auto",
    type: String
  });
  fullPage = prop<boolean>({
    default: false,
    type: Boolean
  });
  displayBack = prop<boolean>({
    default: true,
    type: Boolean
  });
  leavePageConfirmation = prop<boolean>({
    default: false,
    type: Boolean
  });
  noSpaceHeader = prop<boolean>({
    default: false,
    type: Boolean
  });
  isTab = prop<boolean>({
    default: false,
    type: Boolean
  });
  showContent = prop<boolean>({
    default: true,
    type: Boolean
  });
  isFloatingAction = prop<boolean>({
    default: false,
    type: Boolean
  });
  usePaddingVertical = prop<string>({
    default: 'py-6',
    type: String
  });
  headerNewLayout = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    FloatingAction
  },
  emits: ["update:leavePageConfirmation", "leave-page"]
})
export default class DetailLayout extends Vue.with(Props) {
  mounted() {
    this.dataRef = this.$refs.detailLayoutData;
  }

  // floating action
  dataRef: any = null;
  scrollPercent = 0;
  onScroll(e: any) {
    this.scrollPercent = scrollHeightPercent(e);
  }

  firstCapitalizeString(text: string) {
    return firstCapitalize(text);
  }

  onSubmitLeavePage() {
    this.$emit("update:leavePageConfirmation", false);
    this.$emit("leave-page");
  }

  onCloseLeavePage() {
    this.$emit("update:leavePageConfirmation", false);
    this.$emit("cancel-leave-page");
  }

  formatDate(date: string): string {
    return date ? formatDate(date) : "";
  }
}
</script>

<style scoped>
.title-layout {
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
