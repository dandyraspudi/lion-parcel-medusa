<template>
  <section id="filter-wrapper" class="w-full">
    <div class="flex flex-row items-start gap-3">
      <button
        class="flex flex-row items-center gap-2 p-4 py-2.5 rounded-md w-auto flex-shrink-0"
        :class="[
          isFilterOpen ? 'border-gray-lp-600' : '',
          isDisabled
            ? 'text-gray-lp-600 cursor-not-allowed bg-gray-lp-1500'
            : 'border-gray-lp-2100',
          'border'
        ]"
        style="min-width: 95px;"
        @click="openFilter"
        :disabled="isDisabled"
        ref="filterClientButton"
      >
        <img
          v-if="!filterValues.length"
          src="@/app/ui/assets/svg/ics_o_filter.svg"
          :class="{ 'text-gray-lp-600 opacity-60': isDisabled }"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/ics_o_filter_red.svg"
          :class="{ 'text-gray-lp-600 opacity-60': isDisabled }"
        />
        <div class="text-sm font-semibold">Filter</div>
      </button>
      <LpInput
        v-if="!showButtonOpenList"
        id="filter-client-input-search"
        class="filter-client-input-search"
        :placeholder="$t('bookingV3.filterClient.list.searchPlaceholder')"
        v-model="clientSearchValueModel"
        @update:modelValue="fetchClientsDebounced"
        @focus="setDirty"
        :disabled="isDisabled"
        :disableBackground="isDisabled"
      >
        <template #suffix>
          <img
            class="absolute top-4 right-4"
            src="@/app/ui/assets/svg/ics_o_search.svg"
            alt="search"
          />
        </template>
      </LpInput>
      <SelectSearch
        v-else
        :class="{ 'filter-client-select': !!clientOptions.length }"
        :placeholder="$t('bookingV3.filterClient.clientPlaceholder')"
        v-model="clientValueModel"
        maxHeight="193px"
        useInfiniteScroll
        :options="clientOptions"
        :isLoading="clientLoading"
        keyName="label"
        keyValue="value"
        :isShowErrorIndicator="!!error.client"
        :errorCaption="error.client"
        @filter="fetchClientsDebounced"
        @focus="fetchClients"
        @scrolled="fetchClientsInfiniteScroll"
        :isDisabled="isDisabled"
        :disabledBackground="isDisabled"
      />
      <button
        v-if="showButtonOpenList"
        id="filter-client-open-list-btn"
        class="flex flex-row items-center gap-2 p-4 py-2.5 rounded-md w-auto flex-shrink-0"
        :class="[
          isDisabled
            ? 'text-gray-lp-600 cursor-not-allowed bg-gray-lp-1500'
            : 'border-gray-lp-2100',
          'border'
        ]"
        style="min-width: 140px;"
        @click="$emit('open-list')"
        :disabled="isDisabled"
      >
        <img
          src="@/app/ui/assets/svg/ics_o_contactNote.svg"
          alt="contact-note"
          :class="{ 'text-gray-lp-600 opacity-60': isDisabled }"
        />
        <div class="text-sm font-semibold">
          {{ $t("bookingV3.filterClient.list.title") }}
        </div>
      </button>
    </div>
  </section>
  <OverlayPanel
    ref="op"
    :style="tooltipStyle"
    class="client-filter-op"
    id="client-filter-op"
  >
    <section class="w-full text-gray-lp-300">
      <div
        class="flex flex-row justify-between items-center border-b border-gray-lp-400 px-4 py-2"
      >
        {{ $t("bookingV3.filterClient.filter.title") }}
        <img src="@/app/ui/assets/svg/chevron-up-light.svg" class="w-4 h-4" />
      </div>
      <div class="px-4 py-2 border-b border-gray-lp-400">
        <DataWrapper
          id="filter-client-select-wrapper"
          :label="$t('bookingV3.filterClient.filter.originLabel')"
        >
          <SelectSearch
            :class="{ 'filter-client-select': !!cityOptions.length }"
            :placeholder="$t('bookingV3.filterClient.filter.originPlaceholder')"
            useInfiniteScroll
            maxHeight="214px"
            v-model="originValueModel"
            :options="cityOptions"
            :isLoading="originLoading"
            @focus="fetchOrigins"
            @filter="fetchOriginsDebounced"
            @scrolled="fetchOriginsInfiniteScroll"
            @change="onChangeFilter"
          />
        </DataWrapper>
      </div>
      <div class="px-4 py-2" style="height: 81px;">
        <DataWrapper
          id="filter-client-select-wrapper"
          :label="$t('bookingV3.filterClient.filter.serviceTypeLabel')"
        >
          <MultipleSelectSearch
            id="filter-client-select"
            :placeholder="
              $t('bookingV3.filterClient.filter.serviceTypePlaceholder')
            "
            v-model="deliveryServiceValuesModel"
            :options="deliveryServiceOptions"
            @change="onChangeFilter"
          />
        </DataWrapper>
      </div>
    </section>
  </OverlayPanel>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { debounce } from "lodash";
import { OptionsClass } from "@/domain/entities/MainApp";
import absolutePosition from "@/app/infrastructures/misc/common-library/dom/absolutePosition";
import { ErrorBookingV3 } from "@/domain/entities/CreateBookingV3";
import { createFocusTrap } from 'focus-trap';

class Props {
  showButtonOpenList = prop<boolean>({
    default: false
  });
  originValue = prop<OptionsClass>({
    default: () => new OptionsClass(),
    required: true
  });
  deliveryServiceValues = prop<string[]>({
    default: () => [],
    required: true
  });
  clientSearchValue = prop<string>({
    default: "",
    required: true
  });
  clientOptions = prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
  cityOptions = prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
  clientValue = prop<OptionsClass>({
    default: () => new OptionsClass(),
    required: true
  });
  clientLoading = prop<boolean>({
    default: false,
    required: true
  });
  originLoading = prop<boolean>({
    default: false,
    required: true
  });
  deliveryServiceOptions = prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
  isDisabled = prop<boolean>({
    default: false
  });
  error = prop<ErrorBookingV3>({
    default: () => new ErrorBookingV3(),
    required: true
  });
  currentIndex = prop<number>({
    default: 0,
    required: true
  });
  clientIndex = prop<number>({
    default: 1,
    required: true
  });
  filterValues = prop<OptionsClass[]>({
    default: () => [],
    required: true
  });
}
@Options({
  name: "filter-client",
  components: {
    OverlayPanel
  }
})
export default class Filter extends Vue.with(Props) {
  isFilterOpen = false;
  focusTrap: any = null;

  get tooltipStyle() {
    return {
      fontFamily: "Montserrat",
      width: "419px",
      height: this.deliveryServiceValues.length ? "250px" : "200px",
      radius: "5px",
      border: "1px",
      borderColor: "#EAECF0",
      boxShadow: "0px 1px 2px 0px #00000014",
      backgroundColor: "#FFFFFF",
      color: "#4D4D4D",
      fontSize: "14px",
      marginTop: "3px"
    };
  }

  get clientSearchValueModel() {
    return this.clientSearchValue;
  }

  set clientSearchValueModel(searchValue: string) {
    this.$emit("update:clientSearchValue", searchValue);
  }

  get clientValueModel() {
    return this.clientValue;
  }

  set clientValueModel(clientValue: OptionsClass) {
    this.$emit("update:clientValue", clientValue);
  }

  get originValueModel() {
    return this.originValue;
  }

  set originValueModel(originValue: OptionsClass) {
    this.$emit("update:originValue", originValue);
  }

  get deliveryServiceValuesModel() {
    return this.deliveryServiceValues;
  }

  set deliveryServiceValuesModel(deliveryServiceValue: string[]) {
    this.$emit("update:deliveryServiceValues", deliveryServiceValue);
  }

  async openFilter(event: any) {
    const $refs: any = this.$refs;

    if ($refs.op.visible) return;
    $refs.op.show(event);
    await this.$nextTick();
    const container = document.getElementById("client-filter-op");
    if (!container) return;
    absolutePosition(container, event.currentTarget, $refs.op.visible);
    this.isFilterOpen = true;
    if (event.pointerType) return
    await this.$nextTick();
    this.focusTrap = createFocusTrap(container, {
      escapeDeactivates: true,
      allowOutsideClick: true,
      returnFocusOnDeactivate: true,
      clickOutsideDeactivates: false,
      onDeactivate: () => {
        $refs.op.hide();
        this.focusTrap.deactivate();
        this.focusTrap = null;
      }
    })
    this.focusTrap.activate();
  }

  async fetchOrigins(search = "", firstFetch = true) {
    if (this.originValue.name) return;
    this.$emit("fetchOrigins", { search, firstFetch });
  }

  fetchOriginsDebounced = debounce(async (search) => {
    this.fetchOrigins(search, true);
  }, 500);

  async fetchOriginsInfiniteScroll(search = "") {
    this.fetchOrigins(search, false);
  }

  deleteOriginValue() {
    this.$emit("deleteOriginValue");
  }

  deleteDeliveryService(index = 0) {
    this.$emit("deleteDeliveryService", index);
  }

  async fetchClients(search = "", isFirstFetch = true) {
    if (
      this.clientValue.name &&
      this.clientSearchValue !== this.clientValue.name
    )
      return;
    this.$emit("fetchClients", { search, isFirstFetch });
  }

  fetchClientsDebounced = debounce(async (search) => {
    this.fetchClients(search, true);
  }, 500);

  fetchClientsInfiniteScroll(search = "") {
    this.fetchClients(search, false);
  }

  onChangeFilter() {
    this.fetchClients(this.clientSearchValue);
  }
}
</script>
<style>
body > div.p-overlaypanel.p-component.p-ripple-disabled.client-filter-op > div {
  padding: 0px !important;
}
#filter-client-select-wrapper {
  @apply text-sm text-gray-lp-300 font-normal;
}

/* #filter-client-select-wrapper
  > div
  > div.font-semibold.flex.flex-row.items-center {
  @apply font-normal mb-2;

  line-height: 100%;
  height: 17px;
} */

#filter-client-select,
#filter-client-select input,
#dropdown-input-.filter-client-select {
  @apply h-auto text-sm;
}

#dropdown-input-.filter-client-select #dropdown-content #infinite-list {
  @apply py-2 border border-t border-gray-lp-400;
}

#dropdown-input-.filter-client-select
  #dropdown-content
  #infinite-list
  div:not(#dropdown-input-.filter-client-select
    #dropdown-content
    #infinite-list
    div.text-red-lp-100) {
  @apply text-gray-lp-300;
}

#dropdown-input-.filter-client-select #dropdown-content #infinite-list > div {
  height: 33px;
}
/* #filter-client-select
  > div.py-1.px-3.text-gray-lp-300.border-b.border-l.border-r.rounded-b-md.overflow-y-auto.scroll {
  display: none;
} */
#filter-wrapper #dropdown-input- {
  @apply text-sm;
}

.client-filter-op.p-overlaypanel::after,
.client-filter-op.p-overlaypanel::before {
  display: none;
}

#filter-wrapper > div > div.inline-block.relative.w-full.flex.flex-row > input {
  margin: 0;
}
</style>
