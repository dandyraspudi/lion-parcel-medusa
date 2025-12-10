<template>
  <div class="font-montserrat">
    <!-- skeleton -->
    <div v-if="loading" class="flex flex-col gap-3">
      <div v-for="n in skeletonCount" :key="n"
        class="rounded-xl border border-gray-lp-1400 bg-white p-4 flex flex-col gap-4 animate-pulse">
        <div class="flex justify-between items-start gap-6">
          <div class="flex flex-col gap-2 w-full">
            <Skeleton height="18px" width="35%" />
            <Skeleton height="14px" width="55%" />
          </div>
          <div class="flex flex-col items-end gap-2 w-40">
            <Skeleton height="16px" width="80%" />
            <Skeleton height="16px" width="60%" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton v-for="i in 3" :key="i" height="32px" width="100%" />
        </div>
      </div>
    </div>
    <!-- end of skeleton -->

    <!-- data -->
    <div v-else>
      <Accordion
        id="accordion-reconcile-summary"
        :activeIndex="displayType === 'money' ? null : 0" 
        :class="displayType !== 'money' && 'hidden-icon'"
      >
        <AccordionTab>
          <template #header>
            <div class="gradient font-semibold text-xl flex items-center justify-between w-full text-red-lp-100 font-montserrat">
              <span>{{ title }}</span>
              <span>
                {{ totalString }}
                <span v-if="subtotalString" class="text-base">{{ subtotalString }}</span>
              </span>
            </div>
          </template>
          <!-- table is conditionally rendered to accomodate the 'money' or 'stt' count -->
          <div class="table-content-scrollable font-montserrat flex flex-col gap-2.5">
            <template v-if="displayType === 'money'">
              <!-- table header of money count-->
              <div class="flex items-center justify-between w-full text-sm font-semibold text-gray-lp-2700">
                <div class="flex items-center gap-2 flex-1">
                  <div class="flex-1">No. STT</div>
                  <div class="flex-1 flex items-center gap-2 justify-between">
                    <div>Jenis layanan</div>
                    <div>Nominal</div>
                  </div>
                </div>
              </div>
              <!-- end of header -->
              <!-- table body of money count-->
              <div 
                v-for="item in data"
                :key="item"
                class="flex items-center justify-between w-full text-sm pt-2.5 border-t border-gray-lp-1400"
              >
                <div class="flex items-center gap-2 flex-1">
                  <div class="flex-1 font-bold text-black-lp-200">{{ item.sttNo }}</div>
                  <div class="flex-1 flex items-center gap-2 justify-between">
                    <div class="font-light text-black-lp-200">{{ item.serviceType }}</div>
                    <div class="font-bold text-red-lp-100">{{ item.amount }}</div>
                  </div>
                </div>
              </div>
              <!-- end of body -->
            </template>

            <div  v-else class="w-full text-sm border-gray-lp-1400 grid grid-cols-2 gap-4">
              <!-- table body of stt count-->
              <div 
                v-for="item, index in data"
                :key="item"
              >
                <div 
                  class="flex items-center gap-2 flex-1 "
                  :class="`${index % 2 === 0 ? '' : ' border-l border-gray-lp-1400 pl-4'}`"
                >
                  <div class="flex-1 text-black-lp-100 font-light">{{ item.sttStatus }}</div>
                  <div class="flex-1 flex items-center gap-2 text-black-lp-200 justify-end font-semibold">
                    <div>{{ item.sttAmount }} STT</div>
                    <div>({{ item.koliAmount }} koli) </div>
                  </div>
                </div>
              </div>
              <!-- end of body -->
            </div>
          </div>
        </AccordionTab>
      </Accordion>
    </div>
    <!-- end of data -->

  </div>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import { display } from "html2canvas/dist/types/css/property-descriptors/display";

class Props {
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });

  skeletonCount = prop<number>({
    default: 1,
    type: Number
  });

  title = prop<string>({
    default: '',
    type: String
  });

  totalString = prop<string>({
    default: '',
    type: String
  });

  subtotalString = prop<string>({
    default: '',
    type: String
  });

  data = prop<any>({
    default: [],
    type: Array
  });

  displayType = prop<string>({
    default: 'money',
    type: String
  });
}

@Options({
  components: {
    Accordion,
    AccordionTab,
  },
})

class SummaryCodCourier extends Vue.with(Props) {
}

export default SummaryCodCourier;
</script>

<style scoped>
:deep(#accordion-reconcile-summary) {
  border: 1px solid EBEBEB;
  border-radius: 17px;
  overflow: hidden;
}

:deep(#accordion-reconcile-summary .p-accordion-header-link) {
  background: linear-gradient(90deg, #FFF9D9 0%, #FFF1F1 100%);
  display: flex;
  flex-direction: row-reverse;
  gap: 1rem;
  border-radius: 16px;
  border: none;
}

:deep(#accordion-reconcile-summary .p-accordion-header-link:focus) {
  outline: none;
  box-shadow: none;
}

:deep(#accordion-reconcile-summary .p-toggleable-content) {
  border: none;
}

:deep(#accordion-reconcile-summary .p-accordion-content) {
  border: none;
  padding: 12px;
}

:deep(.hidden-icon .p-accordion-toggle-icon) {
  display: none;
}

:deep(.table-content-scrollable) {
  max-height: 175px;
  overflow-y: auto;
  scrollbar-width: thin;
  padding-right: 12px;
}

:deep(.table-content-scrollable::-webkit-scrollbar) {
  width: 8px;
}

:deep(.table-content-scrollable::-webkit-scrollbar-track) {
  background: #f1f1f1;
}

:deep(.table-content-scrollable::-webkit-scrollbar-thumb) {
  background: #888;
  border-radius: 5px;
}

:deep(.table-content-scrollable::-webkit-scrollbar-thumb:hover) {
  background: #555;
}
</style>