<template>
  <div class="w-full">
    <Accordion
      multiple
      :active-index="[0]"
      id="accordion-weight-summary-stt"
      @tab-open="buttonText = 'Tutup'"
      @tab-close="buttonText = 'Lihat'"
    >
      <AccordionTab>
        <template #header>
          <div
            class="flex items-center w-full ml-auto justify-between gap-x-6 pr-4 font-montserrat"
          >
            <h2 class="text-gray-lp-300 font-semibold">
              Ringkasan berat (STT)
            </h2>
            <button class="text-red-lp-100 text-sm font-bold">
              {{ buttonText }}
            </button>
          </div>
        </template>
        <div
          class="w-full flex items-stretch text-gray-lp-300 metric-container"
        >
          <div class="flex flex-row w-1/3">
            <div class="flex flex-col gap-1 pr-8 flex-1">
              <span class="text-sm tracking-wide">Berat kotor (STT)</span>
              <span class="text-xl font-semibold text-black-lp-100">
                {{ `${convertDecimal(grossWeight)} kg` }}
              </span>
            </div>
          </div>
          <div class="flex flex-row w-1/3">
            <div
              class="flex flex-col gap-1 px-8 flex-1 border-l border-gray-lp-1400"
            >
              <span class="text-sm tracking-wide">Berat volume (STT)</span>
              <span class="text-xl font-semibold text-black-lp-100">
                {{ `${convertDecimal(volumeWeight)} kg` }}
              </span>
            </div>
          </div>
          <div
            class="flex flex-col gap-1 px-8 flex-1 border-l border-gray-lp-1400 w-1/3"
          >
            <span class="text-sm tracking-wide">Chargeable weight (STT)</span>
            <span class="text-xl font-semibold text-black-lp-100">
              {{ `${convertDecimal(chargeableWeight)} kg` }}
            </span>
          </div>
        </div>
      </AccordionTab>
    </Accordion>
  </div>
</template>
<script lang="ts">
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { CargoDetailStt } from "@/domain/entities/Cargo";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import { Options, prop, Vue } from "vue-class-component";

@Options({
  components: {
    Accordion,
    AccordionTab
  }
})
export default class WeightSummaryStt extends Vue {
  buttonText = "Tutup";

  get chargeableWeight() {
    return Math.max(1, this.volumeWeight, this.grossWeight);
  }

  get volumeWeight() {
    return CargoController.totalSttVolumeWeight;
  }

  get grossWeight() {
    return CargoController.totalSttGrossWeight;
  }

  convertDecimal(value: string | number) {
    if (typeof value === "string")
      return convertDecimalWithComma(Number(value.replace(",", ".")), 2);
    return convertDecimalWithComma(Number(value), 2);
  }
}
</script>
<style>
#accordion-weight-summary-stt .p-accordion-header-link {
  padding: 10px 20px;
  display: flex;
  flex-direction: row-reverse;
  border-top-left-radius: 1.25rem; /* rounded-t-xl */
  border-top-right-radius: 1.25rem; /* rounded-t-xl */
  background: #ffffff;
  outline: none;
}

/* When expanded */
#accordion-weight-summary-stt .p-accordion-header-link[aria-expanded="true"] {
  border-bottom-left-radius: 0; /* rounded-b-none */
  border-bottom-right-radius: 0;
  transition: all 0.3s ease-in-out;
}

/* When collapsed */
#accordion-weight-summary-stt .p-accordion-header-link[aria-expanded="false"] {
  border-bottom-left-radius: 1.25rem; /* rounded-b-xl */
  border-bottom-right-radius: 1.25rem;
  transition: all 0.3s ease-in-out;
}

/* Remove outline on focus/active */
#accordion-weight-summary-stt .p-accordion-header-link:focus,
#accordion-weight-summary-stt .p-accordion-header-link:active {
  outline: none;
  box-shadow: none; /* PrimeVue adds box-shadow for focus */
}

#accordion-weight-summary-stt .p-accordion-content {
  padding: 10px 20px;
  border-bottom-left-radius: 1.25rem; /* rounded-b-xl */
  border-bottom-right-radius: 1.25rem;
}

#accordion-weight-summary-stt .pi-chevron-down:before,
#accordion-weight-summary-stt .pi-chevron-right:before {
  color: var(--red-lp-100, #ed1c24);
}

#accordion-weight-summary-stt .pi-chevron-right {
  transition: transform 0.2s ease-in-out;
  transform: rotate(90deg);
}

#accordion-weight-summary-stt .pi-chevron-down {
  transition: transform 0.2s ease-in-out;
  transform: rotate(-180deg);
}

@media (max-width: 640px) {
  #accordion-weight-summary-stt .metric-container {
    flex-direction: column;
    gap: 12px;
  }
  #accordion-weight-summary-stt .metric-container > div {
    border-left: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  #accordion-weight-summary-stt .metric-container > div + div {
    padding-top: 12px;
    border-top: 1px solid var(--gray-lp-1400, #e5e7eb);
  }
}
</style>
