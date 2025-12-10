<template>
  <div class="flex flex-row text-12px xxl:text-14px relative mt-4 space-x-4">
    <div
      v-for="option in deliveryFeeTypes"
      :key="option.value"
      class="flex flex-col gap-y-4 mx-2 my-4 city-exclude-radio items-center"
    >
      <div
        :class="`p-field-radiobutton gap-x-3 flex flex-row ${
          option.logo ? 'items-center' : 'mt-3'
        }
            ${option.logo === 'dfod-logo' ? 'mt-2' : ''}`"
      >
        <RadioButton
          :id="`radio-${option.value}`"
          name="surcharge-status"
          :value="option.value"
          v-model="deliveryFeeType"
          :disabled="option.disabled"
          @change="setValue(option.value)"
        />
        <label
          :for="`radio-${option.value}`"
          :class="`cursor-pointer flex ${option.logo ? 'items-center' : ''}`"
        >
          <img
            v-if="option.logo"
            :src="require(`@/app/ui/assets/images/${option.logo}.png`)"
            class="max-w-none w-12 mr-2"
            alt="cod-logo"
          />
          <label for="cod">{{ option.name }}</label>
        </label>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import RadioButton from "primevue/radiobutton";

class Props {
  modelValue = prop<string>({
    default: "non-cod",
    type: String,
  });
  isCod = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isDfod = prop<boolean>({
    default: false,
    type: Boolean,
  });
}

@Options({
  components: {
    RadioButton,
  },
})
export default class DeliveryTypeClient extends Vue.with(Props) {
  deliveryFeeType = this.modelValue;

  setValue(value: string) {
    this.deliveryFeeType = value;
    this.$emit("update:modelValue", value);
  }

  get deliveryFeeTypes() {
    return [
      { name: "Non COD", value: "non-cod", disabled: false, logo: "" },
      {
        name: "Cash On Delivery",
        value: "cod",
        disabled: !this.isCod,
        logo: "cod-logo",
      },
      {
        name: "Delivery Fee on Delivery",
        value: "dfod",
        disabled: !this.isDfod,
        logo: "dfod-logo",
      },
    ];
  }
}
</script>
