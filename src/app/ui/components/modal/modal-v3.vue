<template>
  <Dialog
    id="modal-v3"
    v-model:visible="visible"
    modal
    closeOnEscape
    blockScroll
    :showHeader="false"
    :style="{ width: customWidth || '380px' }"
  >
    <div class="font-montserrat py-6 flex flex-col">
      <slot>
        <div v-if="image" class="inline-flex justify-center">
          <img
            :src="require(`@/app/ui/assets/svg/${image}.svg`)"
            alt="popup"
            :class="`w-${imageWidth} h-${imageHeight}`"
          />
        </div>

        <div
          class="popup-message text-center"
          :class="`${customTitleMessagePadding}`"
        >
          <slot name="title">
            <div
              class="font-semibold text-gray-lp-300 mb-2 text-14px xxl:text-14px"
              v-sanitize-html="title"
            />
          </slot>

          <div class="leading-tight">
            <span
              v-sanitize-html="message"
              class="text-12px text-gray-lp-800 break-words"
            />
            <slot name="custom" />
          </div>
        </div>

        <div
          class="px-8 items-center mx-auto flex flex-row rounded-b-md text-xs gap-x-4"
          :class="[
            customWrapperButton,
            (reverseButton ? textSuccess : textCancel) ? '' : 'w-full'
          ]"
        >
          <lp-button
            v-if="reverseButton ? textSuccess : textCancel"
            :id="idButtonSubmit"
            :title="reverseButton ? textSuccess : textCancel"
            textColor="red-lp-100"
            color="red-lp-100"
            outline
            :class="customParentButton"
            :customClass="customButton"
            @click="reverseButton ? onSubmit() : onClose()"
            :fontWeight="buttonFontWeight"
            :isWidthFull="isButtonFull"
          />
          <lp-button
            v-if="isButtonSuccess"
            :id="idButtonSubmit"
            :title="reverseButton ? textCancel : textSuccess"
            textColor="white"
            color="red-lp-100"
            @click="reverseButton ? onClose() : onSubmit && onSubmit()"
            :iconLeft="textSuccess == 'Muat ulang' ? 'ics_o_sync_white' : ''"
            :disabled="isDisabled"
            :class="customParentButton"
            :customClass="customButton"
            :fontWeight="buttonFontWeight"
            :isWidthFull="
              !(reverseButton ? textSuccess : textCancel) || isButtonFull
            "
          />
          <slot name="custom-button" />
        </div>
      </slot>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Dialog from "primevue/dialog";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
    required: true
  });
  idButtonSubmit = prop<string>({
    default: "",
    type: String
  });
  idButtonCancel = prop<string>({
    default: "",
    type: String
  });
  message = prop<string>({
    default: "",
    type: String
  });
  onClose = prop<Function>({
    default: null,
    type: Function
  });
  onSubmit = prop<Function>({
    default: null,
    type: Function
  });
  title = prop<string>({
    default: "",
    type: String
  });
  image = prop<string>({
    default: "",
    type: String
  });
  textSuccess = prop<string>({
    default: "",
    type: String
  });
  textCancel = prop<string>({
    default: "",
    type: String
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  customButton = prop<string>({
    default: "px-8",
    type: String
  });
  customWidth = prop<string>({
    default: "380px",
    type: String
  });
  reverseButton = prop<boolean>({
    default: false,
    type: Boolean
  });
  buttonFontWeight = prop<string>({
    default: "",
    type: String
  });
  imageWidth = prop<string>({
    default: "32",
    type: String
  });
  imageHeight = prop<string>({
    default: "32",
    type: String
  });
  customParentButton = prop<string>({
    default: "",
    type: String
  });
  customWrapperButton = prop<string>({
    default: "",
    type: String
  });
  isButtonFull = prop<boolean>({
    default: false,
    type: Boolean
  });
  customTitleMessagePadding = prop<string>({
    default: "pt-4 pb-6 px-8",
    type: String
  });
}

@Options({
  name: "ModalV3",
  components: {
    Dialog
  }
})
export default class ModalV3 extends Vue.with(Props) {
  get visible() {
    return this.modelValue;
  }
  set visible(val: boolean) {
    this.$emit("update:modelValue", val);
  }

  get hasCustomButtonSlots() {
    return !!this.$slots["custom-button"];
  }

  get isButtonSuccess() {
    if (!this.hasCustomButtonSlots) {
      return this.reverseButton ? !!this.textCancel : !!this.textSuccess;
    }
    return false;
  }
}
</script>

<style>
#modal-v3.p-dialog {
  @apply rounded-xl;
}
#modal-v3 .p-dialog-content {
  @apply p-0 rounded-xl;
}
</style>
