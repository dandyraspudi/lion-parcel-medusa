<template>
  <ModalForm
    :onClose="onClose"
    :onSubmit="onSubmit"
    :isLoading="isLoading"
    :title="'Ubah Periode Harga'"
    :isScroll="false"
    v-show="ModalShow"
  >
    <template #content>
      <div class="space-y-2">
        <div class="text-12px xxl:text-14px pt-4 text-gray-lp-500 w-10/12">
          Harga akan berlaku sesuai dengan tanggal periode yang dipilih. Harga
          Client mencakup harga normal & khusus.
        </div>
      </div>
      <div class="flex w-full mt-8">
        <DataWrapper label="Dimulai Dari" class="w-6/12 mt-4">
          <div
            :class="
              ` mt-2 flex flex-row w-full ${error.priceRateStartDate &&
                'date-error'}`
            "
          >
            <DatePicker
              :modelValue="new Date(priceRateStartDate)"
              @selected="startDateSelected"
              :disabled="true"
            />
          </div>
          <div
            class="text-red-lp-100 text-12px xxl:text-14px"
            v-show="error.priceRateStartDate"
          >
            Tanggal mulai tidak boleh lebih atau sama dengan tanggal akhir
          </div>
        </DataWrapper>
        <DataWrapper label="Sampai" class="w-6/12 mt-4">
          <div
            :class="
              `mt-2 flex flex-row w-full ${error.priceRateEndDate &&
                'date-error'}`
            "
          >
            <DatePicker
              :modelValue="new Date(priceRateEndDate)"
              @selected="endDateSelected"
              :minDate="cachePriceRateEndDate"
            />
          </div>
          <div
            class="text-red-lp-100 text-12px xxl:text-14px"
            v-show="error.priceRateEndDate"
          >
            Tanggal akhir tidak boleh kurang atau sama dengan tanggal mulai
          </div>
        </DataWrapper>
      </div>
    </template>
  </ModalForm>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
@Options({
  components: {
    Title,
    ModalForm
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSubmit: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    ModalShow: {
      default: false,
      type: Boolean
    }
  }
})
export default class extends Vue {
  props: any = this.$props;
  error = {
    priceRateStartDate: false,
    priceRateEndDate: false
  };
  get priceRateStartDate() {
    return ClientManagementController.convertPeriodeStart;
  }
  get priceRateEndDate() {
    return ClientManagementController.convertPeriodeEnd;
  }
  get cachePriceRateEndDate() {
    return ClientManagementController.cachePeriodeEnd;
  }
  // date
  startDateSelected(value: any) {
    ClientManagementController.setPeriodeStart(value);
    this.validateStartEndDate();
  }
  endDateSelected(value: any) {
    ClientManagementController.setPeriodeEnd(value);
    this.validateStartEndDate();
  }
  validateStartEndDate() {
    const endDate = new Date(this.priceRateEndDate);
    const startDate = new Date(this.priceRateStartDate);
    this.error.priceRateStartDate =
      startDate.getTime() > endDate.getTime() ||
      startDate.getTime() === endDate.getTime();
    this.sameDate(endDate)
    this.error.priceRateEndDate =
      endDate.getTime() < startDate.getTime() ||
      endDate.getTime() === startDate.getTime();
  }

  sameDate(endDate: any) {
    return endDate === new Date();
  }
}
</script>
