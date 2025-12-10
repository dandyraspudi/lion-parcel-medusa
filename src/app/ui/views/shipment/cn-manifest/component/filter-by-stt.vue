<template>
  <DataWrapper class="w-9/12 relative" label="No. STT">
    <multiselect
      class="my-2"
      :modelValue="sttNumbers"
      @update:modelValue="onUpdateSttNumbers"
      :placeholder="$t('cnManifest.placeholderSttNo')"
      tag-placeholder="Press enter to add No. STT"
      label="name"
      track-by="id"
      :options="sttNumbersOptions"
      :maxLength="50"
      :multiple="true"
      :searchable="true"
      :taggable="true"
      :preserve-search="true"
      @keyup="fetchSttNumbersOptions($event.target.value)"
      isTextArea
    ></multiselect>
    <div
      class="absolute right-0 bottom-0 mr-2 mb-2 text-gray-lp-600 text-12px xxl:text-14px"
    >
      {{ sttNumbers.length }}/50
    </div>
  </DataWrapper>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Multiselect from "@/app/ui/components/multiselect-search-tag/index.vue";
import { CnManifestController } from "@/app/ui/controllers/CnManifestController";
import debounce from "lodash/debounce";
import { RequestListBooking } from "@/data/payload/api/BookingRequest";

@Options({
  components: {
    Multiselect
  },
  watch: {
    sttNumbers() {
      if (this.sttNumbers.length === 0) {
        CnManifestController.initCnManifests();
      }
    }
  }
})
export default class FilterByStt extends Vue {
  mounted() {
    this.fetchSttNumbersOptions("");
  }
  // Fetch No. STT
  fetchSttNumbersOptions = debounce((search: string) => {
    CnManifestController.fetchListSttNumbersOptions(
      new RequestListBooking({
        page: 1,
        limit: 7,
        search: search,
        isPaidUnpaid: false,
        paymentStatus: ""
      })
    );
  }, 250);
  get sttNumbersOptions() {
    return CnManifestController.sttNumbersOptions;
  }
  get sttNumbers() {
    return CnManifestController.cnManifestFilter.sttNumbers;
  }
  onUpdateSttNumbers(value: Array<any>) {
    CnManifestController.setCnManifestFilter({
      key: "sttNumbers",
      value: value
    });
  }
}
</script>
