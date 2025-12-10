<template>
  <div class="space-y-6">
    <div class="px-4 space-y-6">
      <DataWrapper label="Digunakan untuk" class="w-10/12">
        <div class="my-2">
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-forward-commission-detail-shipment-label"
              name="commission-applied-to-label"
              value="shipment"
              v-model="commissionAppliedTo"
              @change="onChangeCommissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Shipment</label
            >
          </div>
          <div class="grid grid-cols-4 gap-4 py-3 pl-8">
            <div
              v-for="(option, index) in availableShipmentPrefix"
              :key="option"
              class="gap-x-2 flex flex-row lp-checkbox p-field-checkbox"
              :class="`${index > 13 && index % 3 === 2 && 'col-span-2'}`"
            >
              <Checkbox
                :id="`checkbox-forward-commission-detail-${option}`"
                name="commission-applied-to"
                :value="option"
                :disabled="isShipmentPrefixDisabled(option)"
                v-model="commissionShipmentPrefix"
              />
              <label :for="`checkbox-forward-commission-detail-${option}`">{{
                option
              }}</label>
            </div>
          </div>
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3">
            <Checkbox
              id="checkbox-forward-commission-detail-retail-label"
              name="commission-applied-to-label"
              value="retail"
              v-model="commissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Retail</label
            >
          </div>
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3">
            <Checkbox
              id="checkbox-forward-commission-detail-client-label"
              name="commission-applied-to-label"
              value="client"
              v-model="commissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Client</label
            >
          </div>
        </div>
      </DataWrapper>
      <div
        class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Configurable Price
          </div>
          <div class="my-1 text-gray-lp-500 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </div>
        </div>
        <div
          class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
        >
          <div
            @click="() => onOpenStatus()"
            :class="
              `toggle-switch inline-block cursor-pointer ${
                isStatus ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
              }`
            "
          >
            <div class="toggle-knob bg-white inline-block"></div>
          </div>
          <div class="ml-4">
            Configurable Price {{ isStatus ? "Aktif" : "Tidak Aktif" }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Confirmation Inactive -->
  <Modal
    v-show="openStatus"
    :onClose="onCloseStatus"
    :onSubmit="changeStatus"
    title="Non-aktifkan Configurable Price"
    message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod."
    image="warning"
    textSuccess="Non-aktifkan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";

@Options({
  components: {
    Checkbox
  }
})
export default class ForwardBookingCommissionEditSectionAppliedTo extends Vue {
  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
  get commissionAppliedTo() {
    if (
      !this.detailData.configurablePriceForwardBookingCommission
        .commissionAppliedTo
    ) {
      return [];
    }
    return this.detailData.configurablePriceForwardBookingCommission.commissionAppliedTo.split(
      ","
    );
  }
  set commissionAppliedTo(newValue: Array<string>) {
    ForwardBookingCommissionController.setCommissionAppliedTo(
      newValue.toString()
    );
  }
  onChangeCommissionAppliedTo() {
    if (this.commissionAppliedTo.includes("shipment")) {
      this.commissionShipmentPrefix = this.availableShipmentPrefix.filter(
        (prefix: string) => !this.disabledShipmentPrefix.includes(prefix)
      );
    } else {
      this.commissionShipmentPrefix = [];
    }
  }

  get commissionShipmentPrefix() {
    if (
      !this.detailData.configurablePriceForwardBookingCommission
        .commissionPrefix
    ) {
      return [];
    }
    return this.detailData.configurablePriceForwardBookingCommission.commissionPrefix.split(
      ","
    );
  }
  set commissionShipmentPrefix(newValue: Array<string>) {
    ForwardBookingCommissionController.setCommissionShipmentPrefix(
      newValue.toString()
    );
    if (newValue.length) {
      if (!this.commissionAppliedTo.includes("shipment")) {
        this.commissionAppliedTo = ["shipment", ...this.commissionAppliedTo];
      }
    } else {
      this.commissionAppliedTo = this.commissionAppliedTo.filter(
        (appliedTo: string) => appliedTo !== "shipment"
      );
    }
  }
  get availableShipmentPrefix() {
    return ForwardBookingCommissionController.availableShipmentPrefix;
  }
  get disabledShipmentPrefix() {
    return ForwardBookingCommissionController.disabledShipmentPrefix;
  }
  isShipmentPrefixDisabled(option: string) {
    return this.disabledShipmentPrefix.includes(option);
  }

  // Toggle Status
  openStatus = false;
  onOpenStatus() {
    if (this.isStatus) {
      this.openStatus = true;
    } else {
      this.changeStatus();
    }
  }
  onCloseStatus() {
    this.openStatus = false;
  }
  get isStatus() {
    return this.detailData.configurablePriceStatus.toLowerCase() === "active";
  }
  changeStatus() {
    if (this.isStatus) {
      this.onCloseStatus();
      this.detailData.configurablePriceStatus = "Inactive";
    } else {
      this.detailData.configurablePriceStatus = "Active";
    }
  }
}
</script>
<style scoped>
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box) {
  border-color: #e0e0e0 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #B82025 !important;
  border-color: #B82025 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-disabled) {
  background-color: #a7a8aa !important;
  /*border-color: #e0e0e0 !important;*/
}

/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
