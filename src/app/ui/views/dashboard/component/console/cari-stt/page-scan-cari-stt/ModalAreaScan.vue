<template>
  <Dialog v-model="modelValue">
    <template #header>
      <div class="border-b border-gray-lp-1400 p-4">
        <div>
          <div class="flex flex-row gap-5 justify-between">
            <span class="font-bold text-black-lp-200 text-xl">
              Pilih lokasi area scan
            </span>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class=" w-5 cursor-pointer"
               @click="cancelArea()"
              alt="x"
              />
          </div>
          <div class="flex items-center gap-3 mt-1">
            <img
              :src="require(`@/app/ui/assets/svg/icon-area-scan.svg`)"
              class="w-6"
            />
            <span class="text-sm">
              Silahkan pilih area scan dibawah ini sesuai dengan area Anda
              berada
            </span>
          </div>
        </div>
      </div>
    </template>
    <div class="px-4 pb-4 pt-1" style="width: 60vw;">
      <div class="flex flex-wrap items-center gap-2">
        <div
          v-for="(item, idx) in data"
          :key="idx"
          :class="
            `flex items-center gap-1 border ${
              dataArea.radioLocationArea === item.value ? 'bg-red-lp-1500 text-white' : ''
            } border-gray-lp-1400 p-3 rounded-full cursor-pointer`
          "
          @click="onChangeRadioValue(item)"
        >
          <RadioButton id="rb-area-scan" :value="item.value" v-model="dataArea.radioLocationArea" name="flight-time w-5" />
          <span class="text-base font-semibold">{{ item.name }}</span>
        </div>
      </div>
      <div v-if="dataArea.radioLocationArea === 'OTHERS'">
        <LpInput
          type="textarea"
          maxLength="255"
          placeholder="Silahkan masukkan lokasi area scan Anda"
          :showMaxLength="true"
          v-model="dataArea.locationArea"
        />
      </div>
      <div class="flex items-center gap-2.5 mt-3">
        <LpButton
          customClass="px-10 py-2.5"
          textColor="red-lp-100"
          outline
          title="Batalkan"
          isWidthFull
          @click="cancelArea()"
        />
        <LpButton
          customClass="px-10 py-2.5"
          textColor="white"
          title="Konfirmasi Lokasi"
          isWidthFull
          @click="confirmArea()"
          :disabled="disabledBtn"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { prop, Options, Vue } from "vue-class-component";
import RadioButton from "primevue/radiobutton";
import { LOCATION_AREA } from "../misc";

class Props {
  data = prop<Array<any>>({
    type: Array,
    default: LOCATION_AREA,
  });
  modelValue = prop<boolean>({
    type: Boolean,
    default: false,
  });
}
@Options({
  emits: ["confirmArea", "update:modelValue"],
  components: {
    RadioButton,
  },
})
export default class ModalAreaScan extends Vue.with(Props) {
  dataArea = {
    locationArea: "",
    radioLocationArea: ""
  };

  onChangeRadioValue(data: any) {
    this.dataArea.radioLocationArea = data.value;

    if (this.dataArea.radioLocationArea !== 'OTHERS') {
      this.dataArea.locationArea = "";
    }
  }

  cancelArea() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
  }

  confirmArea() {
    this.$emit("confirmArea", this.dataArea);
    this.cancelArea();
  }

  get disabledBtn() {
    return !this.dataArea.radioLocationArea || (this.dataArea.radioLocationArea === 'OTHERS' && !this.dataArea.locationArea)
  }
}
</script>
<style scoped>
:deep(.p-radiobutton-box) {
  @apply bg-white border border-white transition-all;
}

/* focus state */
:deep(.p-radiobutton-input:focus + .p-radiobutton-box) {
  @apply ring-2 ring-white border-white bg-white;
}

/* highlight */
:deep(.p-radiobutton-box.p-highlight) {
  @apply bg-white border-white; 
}


:deep(.p-radiobutton-icon) {
  @apply bg-white;
}
</style>

