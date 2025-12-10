<template>
  <div class="bg-white">
    <div
      :class="
        `flex flex-row border rounded items-center w-full ${
          error ? 'border-red-lp-100' : 'border-gray-lp-400 '
        }`
      "
    >
    <template v-if="showViewDisabledInput">
        <div
          @click="onClickInput"
          class="rounded-l text-center px-3 focus:outline-none w-full bg-white text-gray-lp-600 cursor-not-allowed"
          :class="`${customStyle} ${sizeProportional}`"
        >
          {{ lengthValue }}
        </div>
        <div @click="onClickInput">
          <Close class="w-3 text-black-lp-300 cursor-not-allowed" style="opacity:0.4;" />
        </div>
        <div
          @click="onClickInput"
          class="text-center px-3 focus:outline-none w-full bg-white text-gray-lp-600 cursor-not-allowed"
          :class="`${customStyle} ${sizeProportional}`"
        >
          {{ widthValue }}
        </div>
        <div @click="onClickInput">
          <Close class="w-3 text-black-lp-300 cursor-not-allowed" style="opacity:0.4;" />
        </div>
        <div
          @click="onClickInput"
          class="text-center px-3 focus:outline-none w-full bg-white text-gray-lp-600 cursor-not-allowed"
          :class="`${customStyle} ${sizeProportional}`"
        >
          {{ heightValue }}
        </div>
    </template>
   <template v-else>
      <input
        :disabled="disabled"
        type="text"
        name="length"
        @input="setInput"
        :value="lengthValue"
        :placeholder="length"
        class="rounded-l text-center px-3 focus:outline-none w-full"
        :class="
          `${
            disabled
              ? 'bg-white text-gray-lp-600 cursor-not-allowed'
              : 'text-black-lp-300'
          } ${customStyle} ${sizeProportional}`
        "
        :maxlength="maxLength"
      />
      <div>
        <Close class="w-3 text-black-lp-300" />
      </div>
      <input
        :disabled="disabled"
        type="text"
        name="width"
        @input="setInput"
        :value="widthValue"
        :placeholder="width"
        class="text-center px-3 focus:outline-none w-full"
        :class="
          `${
            disabled
              ? 'bg-white text-gray-lp-600 cursor-not-allowed'
              : 'text-black-lp-300'
          } ${customStyle} ${sizeProportional}`
        "
        :maxlength="maxLength"
      />
      <div>
        <Close class="w-3 text-black-lp-300" />
      </div>
      <input
        :disabled="disabled"
        name="height"
        type="text"
        @input="setInput"
        :value="heightValue"
        :placeholder="height"
        class="text-center px-3 focus:outline-none w-full"
        :class="
          `${
            disabled
              ? 'bg-white text-gray-lp-600 cursor-not-allowed'
              : 'text-black-lp-300'
          } ${customStyle} ${sizeProportional}`
        "
        :maxlength="maxLength"
      />
    </template>
      <div
        class="rounded-r bg-gray-lp-700 text-black-lp-300 text-center border-l border-gray-lp-400 outline-none items-center py-2.5 xxl:py-2.5 text-12px xxl:text-14px px-2"
      >
        cm
      </div>
    </div>
    <div
      v-show="error"
      class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2 mt-2"
    >
      <img
        v-if="withIcon"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="warning"
      />
      {{ errorCaption }}
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Close from "@/app/ui/components/icons/modules/close.vue";
@Options({
  emits: ["update:length", "update:width", "update:height", "change", "onClickViewDisabledInput"],
  components: {
    Close
  },
  props: {
    length: {
      default: 10,
      type: Number,
      required: true
    },
    width: {
      default: 20,
      type: Number,
      required: true
    },
    height: {
      default: 30,
      type: Number,
      required: true
    },
    disabled: {
      default: false,
      type: Boolean
    },
    error: {
      default: false,
      type: Boolean
    },
    errorCaption: {
      default: "",
      type: String
    },
    withIcon: {
      default: true,
      type: Boolean
    },
  showViewDisabledInput: {
    default: false,
    type: Boolean
  },
    format: {
      default: null,
      type: Function
    },
    isNumber: {
      default: true,
      type: Boolean
    },
    customStyle: {
      default: "",
      type: String
    },
    maxLength: {
      default: "",
      type: String
    },
    sizeProportional: {
      default: "py-2.5",
      type: String
    },
  },
  watch: {
    length() {
      if (this.maxLength && this.length?.length > Number(this.maxLength)) {
        this.$emit(
          "update:modelValue",
          this.length.slice(0, Number(this.maxLength))
        );
      }
    },
    width() {
      if (this.maxLength && this.width?.length > Number(this.maxLength)) {
        this.$emit(
          "update:modelValue",
          this.width.slice(0, Number(this.maxLength))
        );
      }
    },
    height() {
      if (this.maxLength && this.height?.length > Number(this.maxLength)) {
        this.$emit(
          "update:modelValue",
          this.height.slice(0, Number(this.maxLength))
        );
      }
    }
  }
})
export default class InputDimension extends Vue {
  props: any = this.$props;
  setInput(e: any) {
    if (this.props.format) {
      e.target.value = this.props.format(e.target.value);
    }

    e.target.value = e.target.value
      .replace(/[^0-9.,]/g, "")
      .replace(/[.]+|[,]+/g, ",")
      .replace(/,(\d+),/g, ",$1")
      .replace(/(,.*?),(.*,)?/, "$1")
      .replace(/^,/, "");

    const value = this.props.isNumber
      ? Number(e.target.value.replace(/,/g, "."))
      : e.target.value;
    if (e.target.name === "length") {
      this.$emit("update:length", value);
      this.$emit("change", {
        length: value,
        width: this.props.width,
        height: this.props.height
      });
    } else if (e.target.name === "width") {
      this.$emit("update:width", value);
      this.$emit("change", {
        length: this.props.length,
        width: value,
        height: this.props.height
      });
    } else {
      this.$emit("update:height", value);
      this.$emit("change", {
        length: this.props.length,
        width: this.props.width,
        height: value
      });
    }
  }

  get lengthValue() {
    return this.props.length.toString().replace(".", ",");
  }

  get widthValue() {
    return this.props.width.toString().replace(".", ",");
  }

  get heightValue() {
    return this.props.height.toString().replace(".", ",");
  }

  onClickInput() {
    this.$emit("onClickViewDisabledInput");
  }
}
</script>
