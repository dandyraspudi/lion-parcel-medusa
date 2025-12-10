<template>
  <div
    :class="
      `${
        isError ? 'border-red-lp-100' : 'border-gray-lp-400'
      } flex flex-row border rounded items-center w-full`
    "
  >
    <div
      v-if="position === 'left'"
      class="rounded-l bg-gray-lp-700 text-black-lp-300 text-center border-l border-gray-lp-400 outline-none items-center py-2 xxl:py-3 text-12px xxl:text-14px px-2"
    >
      {{ adornment }}
    </div>
    <input
      type="text"
      @input="onChange"
      :value="weightValue"
      :placeholder="placeholder"
      :class="
        `${
          position === 'right' ? 'rounded-l' : 'rounded-r'
        } py-2 xxl:py-3 px-3 focus:outline-none text-black-lp-300 w-full`
      "
      :maxlength="maxLength"
    />
    <div
      v-if="position === 'right'"
      class="rounded-r bg-gray-lp-700 text-black-lp-300 text-center border-l border-gray-lp-400 outline-none items-center py-2 xxl:py-3 text-12px xxl:text-14px px-2"
    >
      {{ adornment }}
    </div>
  </div>
  <div
    v-show="caption || isError"
    :class="
      `text-12px ${errorCaption ? 'text-red-lp-1000' : 'text-gray-lp-500'} mt-2`
    "
  >
    {{ errorCaption || caption }}
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  emits: ["update:modelValue", "change", "update:weight"],
  props: {
    weight: {
      default: 0,
      type: Number
    },
    placeholder: {
      default: "0",
      type: String
    },
    adornment: {
      default: "Kg",
      type: String
    },
    position: {
      default: "right", // left or right
      type: String
    },
    maxLength: {
      default: 255,
      type: Number
    },
    errorCaption: {
      default: "",
      type: String
    },
    caption: {
      default: "",
      type: String
    },
    isError: {
      default: false,
      type: Boolean
    }
  }
})
export default class InputAdornment extends Vue {
  props: any = this.$props;
  onChange(e: any) {
    e.target.value = e.target.value
      .replace(/[^0-9.,]/g, "")
      .replace(/[.]+|[,]+/g, ",")
      .replace(/,(\d+),/g, ",$1")
      .replace(/(,.*?),(.*,)?/, "$1")
      .replace(/^,/, "");

    const value = Number(e.target.value.replace(/,/g, "."));
    this.$emit("change", value);
    this.$emit("update:weight", value);
  }

  get weightValue() {
    return this.props.weight.toString().replace(".", ",");
  }
}
</script>
