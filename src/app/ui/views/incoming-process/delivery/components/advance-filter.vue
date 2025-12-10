<template>
  <div
    class="inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 w-64"
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          openFilter = false;
          $emit('opened', false);
        }
      }
    "
  >
    <div
      :class="
        `bg-white ${
          openFilter ? 'rounded-t' : 'rounded'
        } border text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
      "
      style="cursor: pointer"
      @click="
        () => {
          openFilter = !openFilter;
          $emit('opened', openFilter);
        }
      "
    >
      <div class="flex flex-row space-x-1">
        <span>Filter</span>
        <span class="text-red-lp-100">
          {{ sumFilter ? `(${sumFilter})` : "" }}
        </span>
      </div>
      <div
        class="absolute inset-y-0 right-0 flex items-center px-2"
        style="cursor: pointer"
      >
        <img
          v-if="openFilter"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4  ${sumFilter ? 'arrow-red' : ''}`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4  ${sumFilter ? 'arrow-red' : ''}`"
          @click="
            () => {
              isChevron = true;
            }
          "
          alt="down"
        />
      </div>
    </div>
    <div
      class="select w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md px-2 z-50 overflow-x-show space-y-4 py-4"
      style="max-height: 80vh"
      v-if="openFilter"
    >
      <div
        v-if="sumFilter"
        @click="resetFilter"
        class="relative cursor-pointer w-full mb-4"
      >
        <span class="text-red-lp-100 absolute top-0 right-0 mr-2">
          Reset
        </span>
      </div>
      <DataWrapper label="Tipe STT">
        <CustomDropdown
          v-model:isExpand="customDropdownOpened.sttType"
          :options="customDropdownOptions.sttType"
          @select="e => onSelectCustomDropdown(e, 'sttType')"
          placeholder="Pilih tipe STT"
          class="w-full mt-2"
          isCustomWidth
          :selectedItem="filterData.sttType"
        />
      </DataWrapper>
      <DataWrapper
        v-if="filterData.sttType?.value === 'cod'"
        label="Tipe Pembayaran COD"
      >
        <CustomDropdown
          v-model:isExpand="customDropdownOpened.paymentMethod"
          :options="customDropdownOptions.paymentMethod"
          @select="e => onSelectCustomDropdown(e, 'paymentMethod')"
          placeholder="Pilih tipe pembayaran COD"
          class="w-full mt-2"
          isCustomWidth
          :selectedItem="filterData.paymentMethod"
        />
      </DataWrapper>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { OptionsClass } from "@/domain/entities/MainApp";

class Prop {
  modelValue = prop<any>({
    required: true
  });
}

@Options({
  emits: ["change"]
})
export default class AdvanceFilter extends Vue.with(Prop) {
  filterData: any = {
    sttType: new OptionsClass(),
    paymentMethod: new OptionsClass()
  };
  isChevron = false;
  openFilter = false;

  resetFilter() {
    this.filterData = {
      sttType: "",
      paymentMethod: ""
    };
    this.onChange();
  }

  get sumFilter() {
    return (
      ((this.filterData.sttType as OptionsClass)?.value ? 1 : 0) +
      ((this.filterData.paymentMethod as OptionsClass)?.value ? 1 : 0)
    );
  }

  // customDropdown
  customDropdownOpened: any = {
    sttType: false,
    paymentMethod: false
  };
  get customDropdownOptions() {
    return {
      sttType: [
        new OptionsClass({
          value: "",
          name: "Semua"
        }),
        new OptionsClass({
          value: "cod",
          name: "COD"
        }),
        new OptionsClass({
          value: "non-cod",
          name: "Non COD"
        })
      ],
      paymentMethod: [
        new OptionsClass({
          value: "",
          name: "Semua"
        }),
        new OptionsClass({
          value: "cash",
          name: "Cash"
        }),
        new OptionsClass({
          value: "qris",
          name: "QRIS"
        }),
        new OptionsClass({
          value: "free",
          name: "GRATIS"
        })
      ]
    };
  }
  onSelectCustomDropdown(data: OptionsClass, key: string) {
    if (key === "sttType") {
      this.filterData.paymentMethod = new OptionsClass();
    }
    if ((this.filterData[key] as OptionsClass)?.value === data.value) {
      this.filterData[key] = new OptionsClass();
    } else {
      this.filterData[key] = data;
    }
    this.customDropdownOpened[key] = false;
    this.isChevron = true;
    this.onChange();
  }
  onChange() {
    this.$emit("change", this.filterData);
  }
}
</script>
