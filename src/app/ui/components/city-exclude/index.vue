<template>
  <custom-dropdown
    :placeholder="placeholder"
    :value="selectedValueName"
    :isDisabled="false"
    v-model:isExpand="cityExcludeOpened"
  >
    {{ watchModelValue }}
    <div class="w-full flex flex-col gap-y-4 city-exclude-radio">
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="city1"
          name="city-exclude"
          value="No City"
          v-model="radioValue"
        />
        <label for="city1" class="cursor-pointer">No City</label>
      </div>
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="city2"
          name="city-exclude"
          value="Custom City"
          v-model="radioValue"
        />
        <label for="city2" class="cursor-pointer">Custom City</label>
      </div>
      <div
        v-if="radioValue === 'Custom City'"
        class="w-full flex flex-col gap-y-4 pl-8"
      >
        <custom-dropdown
          placeholder="Pilih custom city"
          :value="selectedCustomCity.name"
          v-model:isExpand="customCityOpened"
        >
          <div class="w-full flex flex-col gap-y-4">
            <div
              v-for="(option, index) in customCityOptions"
              :key="`${index}`"
              class="cursor-pointer hover:text-red-lp-100"
              :class="
                selectedCustomCity.code.toLowerCase() ===
                option.code.toLowerCase()
                  ? 'text-red-lp-100'
                  : ''
              "
              @click="() => onSelectCustomCity(option)"
            >
              {{ option.name }}
            </div>
          </div>
        </custom-dropdown>
        <p>Kota FTZ <span class="text-gray-lp-500">(Opsional)</span></p>
        <input
          v-if="selectedCustomCity.code.toLowerCase() === 'non_ftz'"
          style="padding-top: 11px; padding-bottom: 11px;"
          class="w-full border border-gray-lp-400 cursor-not-allowed bg-white rounded-md leading-tight px-3 text-12px xxl:text-14px pr-8 font-normal focus:outline-none text-gray-lp-600"
          value="-"
          :disabled="true"
        />
        <multiple-select-search
          v-else
          @focus="() => onFocusCity('', 'yes')"
          @filter="e => fetchCity(e, 'yes')"
          :options="cityList"
          v-model="selectedFtz"
          keyName="name"
          keyValue="code"
          placeholder="Cari kota"
          :isLoading="isLoadingCity"
          :showSelected="false"
          showReset
          showSelectedInInput
          :key="cityExcludeOpened"
          @change="onChange"
          @reset="onReset('yes')"
        />
        <p>Kota Non-FTZ <span class="text-gray-lp-500">(Opsional)</span></p>
        <input
          v-if="selectedCustomCity.code.toLowerCase() === 'ftz'"
          style="padding-top: 11px; padding-bottom: 11px;"
          class="w-full border border-gray-lp-400 cursor-not-allowed bg-white rounded-md leading-tight px-3 text-12px xxl:text-14px pr-8 font-normal focus:outline-none text-gray-lp-600"
          value="-"
          :disabled="true"
        />
        <multiple-select-search
          v-else
          @focus="() => onFocusCity('', 'no')"
          @filter="e => fetchCity(e, 'no')"
          :options="cityList"
          v-model="selectedNonFtz"
          keyName="name"
          keyValue="code"
          placeholder="Cari kota"
          :isLoading="isLoadingCity"
          :showSelected="false"
          showReset
          showSelectedInInput
          :key="cityExcludeOpened"
          @change="onChange"
          @reset="onReset('no')"
        />
      </div>
    </div>
  </custom-dropdown>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";
import debounce from "lodash/debounce";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

interface OptiosInterface {
  name: string;
  code: string;
}

@Options({
  emits: ["change", "update:modelValue"],
  components: {
    CustomDropdown,
    RadioButton
  },
  props: {
    placeholder: {
      default: "Pilih",
      type: String
    },
    modelValue: {
      default: [],
      required: true
    }
  }
})
export default class CityExclude extends Vue {
  props: any = this.$props;

  cityExcludeOpened = true;

  get selectedValueName() {
    return this.selectedValue
      .filter(item => item.name !== "" && item.name !== "-")
      .map(item => item.name)
      .join(", ");
  }

  get selectedValue() {
    if (this.radioValue === "No City") {
      return [{ name: "No City", code: "no_city", freeTradeZone: "" }];
    } else {
      return [
        {
          name: this.selectedCustomCity.name,
          code: this.selectedCustomCity.code,
          freeTradeZone: ""
        },
        ...this.selectedFtz.filter(
          () => this.selectedCustomCity.code.toLowerCase() !== "non_ftz"
        ),
        ...this.selectedNonFtz.filter(
          () => this.selectedCustomCity.code.toLowerCase() !== "ftz"
        )
      ];
    }
  }

  //selected items
  selectedCustomCity = { name: "-", code: "-" };

  selectedFtz = [];

  selectedNonFtz = [];

  get parseNoCityValue() {
    return this.props.modelValue.find(
      (item: any) => item.code.toLowerCase() === "no_city"
    )
      ? "No City"
      : "Custom City";
  }
  get watchModelValue() {
    this.radioValue =
      this.props.modelValue.length > 0 ? this.parseNoCityValue : "Custom City";

    this.selectedCustomCity =
      this.props.modelValue.length > 0
        ? this.props.modelValue
            .filter((item: any) => item.code.toLowerCase().includes("ftz"))
            .pop() || { name: "-", code: "-" }
        : { name: "-", code: "-" };

    this.selectedFtz =
      this.props.modelValue.length > 0
        ? this.props.modelValue.filter(
            (item: any) =>
              item.freeTradeZone.toLowerCase() === "yes" &&
              !item.code.toLowerCase().includes("ftz")
          ) || []
        : [];

    this.selectedNonFtz =
      this.props.modelValue.length > 0
        ? this.props.modelValue.filter(
            (item: any) =>
              item.freeTradeZone.toLowerCase() === "no" &&
              !item.code.toLowerCase().includes("ftz")
          ) || []
        : [];
    return "";
  }
  //radio
  radioValue = "";

  // custom city options
  customCityOpened = false;
  customCityOptions = [
    { name: "-", code: "-" },
    { name: "Only FTZ City", code: "ftz" },
    { name: "Only Non-FTZ City", code: "non_ftz" }
  ];

  onSelectCustomCity(customCity: OptiosInterface) {
    if (this.selectedCustomCity.code === customCity.code) {
      this.selectedCustomCity = { name: "-", code: "-" };
    } else {
      this.selectedCustomCity = customCity;
    }
    this.customCityOpened = false;
    this.onChange();
  }

  isFtz = false;

  fetchCity = debounce((search: string, ftz: string) => {
    if (search.length > 2 || !search) {
      GoodsTaxController.getCityList({
        search,
        status: "",
        page: 1,
        limit: 10,
        freeTradeZone: ftz
      });
    }
  }, 200);

  onFocusCity(search: string, ftz: string) {
    GoodsTaxController.getCityList({
      search,
      status: "",
      page: 1,
      limit: 10,
      freeTradeZone: ftz
    });
  }

  ftzCityList: any = [];
  nonFtzCityList: any = [];

  get cityList() {
    return GoodsTaxController.cityData.cityData.filter(
      item => item.name !== ""
    );
  }

  get isLoadingCity() {
    return GoodsTaxController.isLoadingAdd;
  }

  onChange() {
    this.$emit("change", this.selectedValue);
    this.$emit("update:modelValue", this.selectedValue);
  }

  onReset(ftz: string) {
    if (ftz === "yes") {
      this.selectedFtz = [];
    } else {
      this.selectedNonFtz = [];
    }
    this.onChange();
  }
}
</script>
<style scoped>
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
