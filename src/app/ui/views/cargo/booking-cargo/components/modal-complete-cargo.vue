<template>
  <Dialog
    class="dialog-airport"
    v-model="showModalComplete"
    title="Lengkapi data booking"
    persistent
    customBody="py-3"
    :onReset="onReset"
    showOverflow
  >
    <div
      style="width: 33rem; max-width: 80vw; max-height: 22rem"
      class="relative edit-body overflow-y-auto"
    >
      <!-- Form -->
      <div class="gap-x-3 px-6 flex justify-center flex-col">
        <div
          class="px-4 py-3 mb-6 bg-blue-lp-600 rounded-lg flex-col justify-center items-start gap-2.5 inline-flex"
        >
          <div class="justify-start items-center gap-3 inline-flex">
            <Icons name="info" class="w-5 text-blue-lp-500" />
            <div class="grow shrink basis-0">
              <span
                class="text-blue-lp-500 text-xs font-normal font-['Montserrat']"
              >
                Estimasi keberangkatan :
              </span>
              <span
                class="text-blue-lp-500 text-xs font-bold font-['Montserrat']"
              >
                {{ displayNextCotHour }}
              </span>
            </div>
          </div>
        </div>
        <DataWrapper class="my-2" label="Komoditas Group (Kargo)" asterisk>
          <CustomDropdown
            class="w-full"
            placeholder="Pilih komoditas"
            :options="commodityOptions"
            @select="onSelectCommodity"
            :selectedItem="commodityItem"
            isCustomWidth
            :isDisabled="disableCommodityGroup"
          />
        </DataWrapper>
        <DataWrapper label="NOG" optional class="w-full">
          <LpInput
            @change="onChangeNog"
            v-model="formBooking.nog"
            placeholder="Masukan NOG"
          />
        </DataWrapper>
        <DataWrapper label="SHC" optional>
          <LpInput disabled v-model="shcValue" placeholder="Masukan SHC" />
        </DataWrapper>
        <div class="my-2" />
        <lp-button
          textColor="white"
          title="Lanjutkan Booking Cargo"
          fontWeight="semibold"
          color="red-lp-100"
          isWidthFull
          customClass="py-2 px-8"
          @click="showModalConfirmationBookCargo"
        />
      </div>
      <!-- Form -->
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { CargoController } from '@/app/ui/controllers/CargoController';
import { OptionsClass } from '@/domain/entities/MainApp';
import {
  formatDate,
  formatDateWithoutTime,
} from '@/app/infrastructures/misc/Utils';

@Options({
  emits: ['onSubmit'],
})
export default class ModalCompleteCargo extends Vue {
  get showModalComplete() {
    return CargoController.showModalComplete;
  }

  onReset() {
    CargoController.setShowModalCompleteCargo(false);
  }

  get formBooking() {
    return CargoController.form;
  }

  get commodityOptions(): OptionsClass[] {
    return CargoController.commodityOptions;
  }

  get commodityItem() {
    return CargoController.commodityItem;
  }

  onSelectCommodity(val: any) {
    if (val.value === this.commodityItem.value) {
      CargoController.setCommodityItem({
        value: '',
        name: '',
      });
      this.formBooking.cargoCommodityName = '';
      this.formBooking.cargoCommodityCode = '';
      this.formBooking.shcCode = '';
      this.formBooking.shcName = '';
      return;
    }
    CargoController.setCommodityItem(val);
    this.formBooking.cargoCommodityName = val.name;
    this.formBooking.cargoCommodityCode = val.value;
    this.formBooking.shcName = val.shcName;
    this.formBooking.shcCode = val.shcCode;
    const comodity = new OptionsClass({
      name: val.name,
      value: val.value,
      shcCode: val.shcCode,
      shcName: val.shcName,
    });
    this.setCargoComodity(comodity);
  }

  setCargoComodity(value: OptionsClass) {
    CargoController.setCargoComodity(value);
  }

  get disableCommodityGroup(): boolean {
    return CargoController.disableCommodityGroup;
  }

  onChangeNog(value: string) {
    CargoController.setOnChangeNog(value);
  }

  get shcValue() {
    return this.formBooking.shcCode && this.formBooking.shcName
      ? `${this.formBooking.shcCode} - ${this.formBooking.shcName}`
      : '-';
  }
  showModalConfirmationBookCargo() {
    this.$emit('onSubmit');
  }

  get nextCotHour() {
    return this.formBooking.nextFlightsData[0]?.departureHour;
  }

  get displayNextCotHour() {
    if (this.formBooking.cargoType !== 'plane') return '';
    return this.formatCotHour(
      this.formBooking.nextFlightsData[0]?.DepartureDateTime
    );
  }

  formatCotHour(dateTime: any, dayOffset = 0) {
    const date = formatDateWithoutTime(this.$moment().add(dayOffset, 'days'));
    const time = formatDate(dateTime)?.split(',')[1];
    return `${date} , ${time}`;
  }

  get hasNoCotOrNextSchedule() {
    return !this.nextCotHour && this.formBooking.cargoType === 'plane';
  }
}
</script>
