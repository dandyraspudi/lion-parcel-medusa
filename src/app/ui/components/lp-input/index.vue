<template>
  <div
    v-click-outside="() => $emit('click-outside')"
    :class="
      labelStackedCenter
        ? 'inline-block relative w-full'
        : 'inline-block relative w-full flex flex-row'
    "
  >
    <input
      v-if="isFirstInput"
      ref="pseudoInput"
      class="absolute pointer-events-none"
      style="opacity: 0"
    />
    <template v-if="type !== 'textarea'">
      <div 
        v-if="iconLeft"
        :class="`border-l border-t border-b border-r-none rounded-l-md flex items-center ${marginVertical} pl-4 ${
            error || errorMaxValueNumber || errorMandatory
              ? 'border-red-lp-100'
              : 'border-gray-lp-400'
          }`"
      >
        <img
          :alt="iconLeft"
          :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
        />
      </div>
      <div
        v-if="prefix"
        :class="
          `${prefixBackground} rounded-l-md text-center ${marginVertical} ${
            error || errorMaxValueNumber || errorMandatory
              ? 'border-red-lp-100'
              : 'border-gray-lp-400'
          } border outline-none focus:shadow flex items-center gap-x-1 text-12px xxl:text-14px ${prefixPadding} ${
            disabled && disableBackground
              ? 'bg-gray-lp-1500 text-gray-lp-600'
              : 'text-black-lp-300'
          }`
        "
      >
        <img
          v-if="flag"
          :alt="flag"
          :src="require(`@/app/ui/assets/svg/flag/${flag}.svg`)"
        />
        {{ prefix }}
      </div>
      <div
        v-if="isFloatingPrefixNumber"
        style="top: 1rem; margin-top: 0.5px;"
        :class="`absolute text-gray-lp-600 text-${sizeInput} pl-4`"
      >
        0,
      </div>
      <div
        v-if="showViewDisabledInput && disabled"
        @click="onClickInput"
        class="py-2.5 px-3 rounded border focus:outline-none focus:shadow text-${sizeInput} bg-white text-gray-lp-600 cursor-not-allowed w-full"
        :class="`${marginVertical}`"
      >
        {{ modelValue }}
      </div>
      <input
        v-else
        :id="id"
        ref="inputForm"
        :autocomplete="autocomplete"
        :value="modelValue"
        @input="updateValue($event)"
        @keydown.enter="$emit('enter', $event.target.value)"
        @blur="$emit('blur', $event.target.value)"
        @focus="onFocus"
        @paste="$emit('paste', $event)"
        @keydown="$emit('keydown', $event)"
        :type="type"
        :placeholder="$t(placeholder)"
        :minlength="minLength"
        :maxlength="maxLength"
        :min="min"
        :max="max"
        :disabled="disabled"
        :class="
          `${
            labelStacked ? `pt-10 pb-4 ${labelStackedCenter ? 'text-center' : ''}` : sizeProportional
    } ${isFloatingPrefixNumber ? 'px-8' : 'px-3'} text-${sizeInput}
        ${!suffix ? 'rounded-r-md border-r' : 'rounded-r-none border-r-none'}
        ${
          !prefix && !iconLeft ? 'rounded-l-md border-l' : 'rounded-l-none border-l-none'
        } border-t border-b
        ${
          error || errorMaxValueNumber || errorMandatory
            ? 'border-red-lp-100'
            : 'border-gray-lp-400'
        }

        ${
          disabled && disableBackground
            ? `bg-gray-lp-1500 ${isInputBlack ? 'text-gray-lp-300' : 'text-gray-lp-600'} cursor-not-allowed`
            : disabled && !disableBackground
            ? 'bg-white text-gray-lp-600 cursor-not-allowed'
            : 'bg-white text-black-lp-300'
        }

        ${uppercase && 'uppercase'}
        ${bold && 'font-bold'}
        focus:outline-none focus:shadow ${marginVertical} w-full ${isCapitalize &&
          'capitalize'}`
        "
        @keyup.enter="submit"
        :style="customStyle"
      />
      <div v-if="labelStacked"
      :style="labelStackedCenter ?  'top: 1rem;' : ''"
       :class="`absolute text-gray-lp-600 ${!labelStackedCenter ? 'pt-5 px-3' : 'flex items-center justify-center w-full pt-2' }`">
        {{ labelStacked }}
      </div>
      <div
        v-if="maxLength && showMaxLength && !error"
        :class="`pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 ${disabled && disableBackground ? 'text-gray-lp-600 cursor-not-allowed' : 'text-gray-700'}`"
      >
        <p :class="`text-12px text-gray-lp-500 ${disabled && disableBackground ? 'bg-gray-lp-1500' :' bg-white'} py-1 px-1`">
          {{ modelValue?.length || 0 }}/{{ maxLength }}
        </p>
      </div>
      <div
        @click="$emit('onClickSuffix')"
        v-if="suffix"
        :class="
          `${customClassSuffix} bg-gray-lp-1000 text-black-lp-300 rounded-r-md text-center ${marginVertical} ${
            error || errorMaxValueNumber || errorMandatory
              ? 'border-red-lp-100'
              : 'border-gray-lp-400'
          } border outline-none focus:shadow flex items-center text-12px xxl:text-14px px-3`
        "
      >
        {{ suffix }}
      </div>
      <div
        v-show="(error || errorMaxValueNumber || errorMandatory) && errorIcon"
        :class="`${suffix && 'mr-12'}`"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
      >
        <img
          v-show="isErrorIconInput"
          src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
          class="w-5 mr-3"
          alt="exclamation circle solid"
        />
      </div>
      <div
        v-show="inputChecked"
        :class="`${suffix && 'mr-12'}`"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center text-gray-700"
      >
        <img
          src="@/app/ui/assets/svg/check-circle.svg"
          class="w-5 mr-3"
          alt="check"
        />
      </div>

      <slot name="suffix" />
    </template>
    <template v-else-if="type === 'textarea'">
      <textarea
        :id="id"
        ref="inputForm"
        :value="modelValue"
        @input="updateValue($event)"
        @focus="onFocus"
        @blur="$emit('blur', $event.target.value)"
        :rows="textAreaRows"
        :minlength="minLength"
        :maxlength="maxLength"
        :placeholder="$t(placeholder)"
        @keydown.enter="onEnterTextArea($event)"
        :class="
          `pt-2 px-4 rounded border focus:outline-none focus:shadow ${marginVertical} text-${sizeInput}
          ${showMaxLength ? `${pbTextAreaWithLength}` : 'pb-2'}
            ${error || !!errorMinLength ? 'border-red-lp-100' : ''}
                   ${
                     disabled && disableBackground
                       ? 'bg-gray-lp-1500 text-gray-lp-600 cursor-not-allowed'
                       : disabled && !disableBackground
                       ? 'bg-white text-gray-lp-600 cursor-not-allowed'
                       : 'bg-white text-black-lp-300'
                   } w-full ${!resizableTextarea ? 'resize-none' : 'resize-y'}`
        "
        :disabled="disabled"
      />
      <div class="absolute left-0 bottom-0 px-4 py-4">
        <slot name="footer-textarea" />
      </div>
      <div
        v-if="maxLength && showMaxLength"
        :class="`pointer-events-none absolute inset-y-0 right-0 flex items-end px-2 py-4 ${disabled && disableBackground ? ' text-gray-lp-600 cursor-not-allowed' : ' text-gray-700'}`"
      >
        <slot name="counter">
          <p class="text-12px ">
            {{ modelValue?.length || 0 }}/{{ maxLength }}
          </p>
        </slot>
      </div>
    </template>
  </div>
  <div
    v-show="error || errorMaxValueNumber || errorMandatory || !!errorMinLength"
    class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
  >
    <img
      v-show="isErrorIconCaption"
      src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
      class="w-4.5 max-w-none"
      alt="exclamation tiangle red"
    />
    <span v-html="$t(errorMessage)" />
  </div>
  <div
    v-show="hint"
    class="text-gray-lp-500 text-12px"
    style="white-space: nowrap;"
  >
    {{ hint }}
  </div>
</template>

<script lang="ts">
import commaDecimalToDecimal from "@/app/infrastructures/misc/common-library/CommaDecimalToDecimal";
import numberOnly from "@/app/infrastructures/misc/common-library/NumberOnly";
import { Options, Vue, prop } from "vue-class-component";

class Props {
  id = prop<string>({
    type: String,
    default: ""
  });
  error = prop<boolean>({
    type: Boolean,
    default: false
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  modelValue = prop<any>({
    required: true
  });
  placeholder = prop<string>({
    default: "",
    type: String
  });
  autocomplete = prop<string>({
    default: "off",
    type: String
  });
  type = prop<string>({
    default: "text",
    type: String
  });
  prefix = prop<string>({
    default: "",
    type: String
  });
  suffix = prop<string>({
    default: "",
    type: String
  });
  minLength = prop<string>({
    default: ""
  });
  maxLength = prop<string>({
    default: ""
  });
  min = prop<string>({
    default: "",
    type: String
  });
  max = prop<string>({
    default: "",
    type: String
  });
  format = prop<any>({
    default: null,
    type: Function
  });
  showMaxLength = prop<boolean>({
    default: false,
    type: Boolean
  });
  hint = prop<string>({
    default: "",
    type: String
  });
  debounce = prop<number>({
    default: 0,
    type: Number
  });
  disableSpace = prop<boolean>({
    default: false,
    type: Boolean
  });
  uppercase = prop<boolean>({
    default: false,
    type: Boolean
  });
  bold = prop<boolean>({
    default: false,
    type: Boolean
  });
  submit = prop<any>({
    default: null,
    type: Function
  });
  sizeInput = prop<string>({
    default: "14px",
    type: String
  });
  labelStacked = prop<string>({
    default: "",
    type: String
  });
  errorIcon = prop<boolean>({
    default: true,
    type: Boolean
  });
  textAreaRows = prop<string>({
    default: "5",
    type: String
  });
  maxValueNumber = prop<number>({
    default: 0,
    type: Number
  });
  isMandatory = prop<boolean>({
    default: false,
    type: Boolean
  });
  disableBackground = prop<boolean>({
    default: false,
    type: Boolean
  });
  isModelUpdated = prop<boolean>({
    default: true,
    type: Boolean
  });
  isFirstInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  resizableTextarea = prop<boolean>({
    default: false,
    type: Boolean
  });
  preventEnterTextArea = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCapitalize = prop<boolean>({
    default: false,
    type: Boolean
  });
  isErrorIconInput = prop<boolean>({
    default: true,
    type: Boolean
  });
  isErrorIconCaption = prop<boolean>({
    default: true,
    type: Boolean
  });
  inputChecked = prop<boolean>({
    default: false,
    type: Boolean
  });
  customClassSuffix = prop<string>({
    default: "",
    type: String
  });
  sizeProportional = prop<string>({
    default: "py-2.5",
    type: String
  });
  isError = prop<boolean>({
    default: false,
    type: Boolean
  });
  flag = prop<string>({
    default: "",
    type: String
  });
  showViewDisabledInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  isInputBlack = prop<boolean>({
    default: false,
    type: Boolean
  });
  labelStackedCenter = prop<boolean>({
    default: false,
    type: Boolean
  });
  isFloatingPrefixNumber = prop<boolean>({
    default: false,
    type: Boolean
  });
  isUppercase = prop<boolean>({
    default: false,
    type: Boolean
  })
  alphanumeric = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorMessageMinLength = prop<string>({
    default: "",
    type: String
  });
  customStyle = prop<string>({
    default: "",
    type: String
  });
  iconLeft = prop<string>({
    default: "",
    type: String
  });
  prefixBackground = prop<string>({
    default: "bg-gray-lp-1000",
    type: String
  });
  prefixPadding = prop<string>({
    default: "px-4 pl-2",
    type: String
  });
  marginVertical = prop<string>({
    default: "my-1.5",
    type: String
  });
  pbTextAreaWithLength = prop<string>({
    default: "pb-12",
    type: String
  });
}

@Options({
  inheritAttrs: false,
  emits: [
    "update:modelValue",
    "update:isError",
    "change",
    "enter",
    "blur",
    "focus",
    "onClickSuffix",
    "onClickViewDisabledInput",
    "click-outside",
    "shiftEnter"
  ],
  watch: {
    modelValue() {
      this.$emit("update:isError", !this.modelValue || !!this.errorMessage);
      if (this.maxLength && this.modelValue?.length > Number(this.maxLength)) {
        this.$emit(
          "update:modelValue",
          this.modelValue.slice(0, Number(this.maxLength))
        );
      }
    }
  }
})
export default class LpInput extends Vue.with(Props) {
  mounted() {
    if (this.isFirstInput) {
      const pseudoInput: any = this.$refs.pseudoInput;
      pseudoInput?.focus();
    }
  }

  updateValue(e: any) {
    if (this.type === "number") {
      e.target.value = numberOnly(e.target.value);
    }
    if (this.format) {
      e.target.value = this.format(e.target.value);
    }
    this.$emit("event", e)
    this.$emit("change", e.target.value);

    if (this.alphanumeric) {
      e.target.value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
      this.$emit("update:modelValue", e.target.value);
      return;
    }

    if (this.isModelUpdated) {
      this.$emit("update:modelValue", e.target.value);
    }
    if (this.isUppercase) {
      this.$emit("update:modelValue", e.target.value.toUpperCase())
    }
  }

  get maxValueNumberMessage() {
    if (this.format) {
      return this.format(parseFloat(`${this.maxValueNumber}`));
    } else return this.maxValueNumber;
  }

  get errorMaxValueNumber() {
    return (
      this.modelValue &&
      this.maxValueNumber &&
      !isNaN(commaDecimalToDecimal(this.modelValue.replace(/\./g, ""))) &&
      commaDecimalToDecimal(this.modelValue.replace(/\./g, "")) >
        this.maxValueNumber
    );
  }
  isFocused = false;
  onFocus(e: any) {
    this.isFocused = true;
    this.$emit("focus", e);
  }

  get errorMandatory() {
    return this.isFocused && this.isMandatory && !this.modelValue;
  }

  // method to refocus input element
  focus() {
    const inputForm: any = this.$refs.inputForm;
    inputForm?.focus();
  }

  blur() {
    const inputForm: any = this.$refs.inputForm;
    inputForm?.blur();
  }

  onEnterTextArea(event: any) {
    if (event.shiftKey) {
      this.$emit("shiftEnter");
      return;
    } else {
      this.$emit("enter");
    }
    if (this.preventEnterTextArea) {
      event.preventDefault();
    }
  }

  get errorMinLength() {
    return (this.modelValue &&
      this.modelValue.length < Number(this.minLength)) ||
      (this.type === "number" && +this.modelValue < +this.min)
      ? `Min. ${this.minLength || this.min} ${this.errorMessageMinLength}`
      : "";
  }
  get errorMessage() {
    const errorMax =
      this.errorMaxValueNumber ||
      (this.type === "number" && +this.modelValue > +this.max)
        ? `Maks. ${this.maxValueNumberMessage || this.max}`
        : "";
    return this.errorCaption || this.errorMinLength || errorMax;
  }

  onClickInput() {
    this.$emit("onClickViewDisabledInput");
  }
}
</script>

<style scoped>
::-webkit-input-placeholder {
  font-weight: normal;
}
::-moz-placeholder {
  font-weight: normal;
}
:-ms-input-placeholder {
  font-weight: normal;
}
::placeholder {
  font-weight: normal;
}
</style>
