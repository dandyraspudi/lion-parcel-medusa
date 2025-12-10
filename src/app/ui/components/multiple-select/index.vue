<template>
  <div
    id="multiple-select"
    style="min-width: 220px; height: max-content;"
    tabindex="1"
    v-click-outside="onBlur"
  >
    <div class="relative" @click="onClick">
      <div class="h-10 rounded-lg bg-white px-3 py-2.5 border border-gray-lp-400 w-full flex">
        <div class="flex flex-row items-center justify-between w-full">
          <div v-if="!modelValue.length" class="w-full align-middle text-sm text-gray-lp-600" style="line-height: 100%;">
            Pilih hub
          </div>
          <div v-else class="flex flex-row gap-2 items-center text-sm px-2 font-medium text-gray-lp-300 bg-gray-lp-2500">
            <div style="line-height: 100%;" class="align-middle">
              {{ modelValue.length }} Terpilih
            </div>
            <button id="multiple-select-clear" class="flex" @click="clear">
              <Icons name="close" class="text-gray-lp-600 w-4 h-4" />
            </button>
          </div>
          <Icons
            name="chevron-down-new"
            class="text-gray-lp-600 w-4 h-4 transition-transform duration-75"
            :class="[{'transform rotate-180': isOpen}]"
          />
        </div>
      </div>

      <!-- drawer -->
      <div
        v-if="isOpen"
        class="rounded-lg bg-white px-4 py-2.5 border border-gray-lp-2100 w-full absolute top-full mt-2 overflow-auto"
        style="max-height: 199px;"
      >
        <div
          v-for="(option, index) of options"
          :id="`multiple-select-option-${option.label}`"
          :key="index"
          class="py-2 flex flex-row items-center gap-2.5 text-sm text-gray-lp-300 w-full cursor-pointer"
          style="height: 37px;"
          @click="onSelectHub(option)"
        >
          <Checkbox :modelValue="isOptionChecked(option)" binary />
          <div class="overflow-hidden overflow-ellipsis whitespace-nowrap">
            {{ option.label }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from 'vue-class-component';
import { OptionsClass } from '@/domain/entities/MainApp';
import Checkbox from 'primevue/checkbox';

class Props {
  modelValue = prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
  options= prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
}


@Options({
  emits: ["change", "clear"],
  components: {
    Checkbox
  }
})
export default class MultipleSelect extends Vue.with(Props) {
  isOpen = false

  isOptionChecked(hubOption = new OptionsClass()) {
    return this.modelValue.map(value => value.value).includes(hubOption.value);
  }

  onClick(event: any) {
    this.isOpen = true;
  }

  onBlur(event: any) {
    this.isOpen = false;
  }

  async onSelectHub(hubValue = new OptionsClass()) {
    const isExist = !!this.modelValue.find(hub => hub.value === hubValue.value)?.value;
    if (isExist) {
     this.$emit("update:modelValue", this.modelValue.filter(hub => hub.value != hubValue.value));
    } else {
      this.modelValue.push(hubValue);
    }
    await this.$nextTick();

    this.$emit("change", this.modelValue.find(value => value.value === hubValue.value));
  }

  clear(event: any) {
    event.stopPropagation();
    this.$emit("update:modelValue", []);
    this.$emit("clear");
  }
}
</script>
