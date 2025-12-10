<template>
  <Card
    rounded="xl"
    class="w-full flex flex-col p-2 mb-2"
    :style="{
      backgroundImage: `url(${require('@/app/ui/assets/svg/bg-scan-shipment.svg')})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'top right',
      backgroundSize: 'contain'
    }"
  >
    <div class="flex flex-row text-sm font-semibold">
      <div class="text-black-lp-100 pr-2 flex items-center">
        Shipment/booking ID
      </div>
      <div class="text-blue-lp-300 border-l-2 pl-2 flex flex-row items-center">
        <img
          src="@/app/ui/assets/svg/instant-booking-logo.svg"
          class="w-4 h-4 mr-1"
        />
        <p>Aktifkan booking Instan</p>
        <div class="relative">
          <img
            :src="require(`@/app/ui/assets/svg/info.svg`)"
            class="ml-1 mr-2 h-4 xxl:h-5 cursor-pointer"
            alt="info"
            @mouseenter="toggleTooltip($event)"
            @mouseleave="toggleTooltip($event)"
          />
          <OverlayPanel
            ref="opTooltip"
            appendTo="body"
            :style="{
              backgroundColor: '#ffffff',
              color: '#4D4D4D',
              transform:
                'scale(var(--viewport-scale)) translateX(calc((var(--viewport-scale) - 1) * 600px)) translateY(calc((var(--viewport-scale) - 1) * 100px))'
            }"
          >
            <div class="w-full flex flex-col text-12px">
              <div class="font-normal">
                Proses scan langsung berhasil booking
              </div>
            </div>
          </OverlayPanel>
        </div>
        <div
          id="toggle_booking_instant_create_shipment"
          @click="onChangeToggle"
          :class="
            `toggle-switch inline-block cursor-pointer ${
              isInstantBooking
                ? `toggle-active ${'bg-red-lp-100'}`
                : `${'bg-gray-lp-200'}`
            }`
          "
        >
          <div class="toggle-knob bg-white inline-block"></div>
        </div>
      </div>
    </div>
    <div class="flex flex-row mt-1">
      <input
        id="input_shipment_id_create_shipment"
        ref="input_shipment_id_create_shipment"
        v-model="modelValue"
        @input="parseInputShipmentId"
        @paste="onPasteUppercase"
        type="text"
        @keyup.enter="fetchShipmentId()"
        placeholder="Masukkan atau scan shipment/booking ID"
        class="input-with-icon flex-grow mr-4 py-1.5 xxl:py-2 px-3 rounded-r-md border-r rounded-l-md border-l border-t border-b false focus:outline-none focus:shadow text-black-lp-300"
      />
      <lp-button
        id="button_tambah_shipment_create_shipment"
        :class="
          `px-8 rounded-md flex flex-row justify-center align-middle ${
            !modelValue || isLoading ? `bg-gray-lp-600` : `bg-red-lp-100`
          }`
        "
        text-color="white"
        title="Tambah"
        flat
        @click="() => (modelValue ? fetchShipmentId() : null)"
      />
    </div>
  </Card>

  <ModalTermCondition
    v-model:isOpen="isShowModalTermCondition"
    @confirm="onConfirm"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import ModalTermCondition from "../terms-condition/index.vue";

class Props {
  modelValue = prop<string>({
    default: "",
    required: true
  });
  isLoading = prop<boolean>({
    default: false
  });
}
@Options({
  emits: ["update:modelValue", "scanInstant", "scanShipment"],
  components: {
    OverlayPanel,
    ModalTermCondition
  }
})
export default class ScanBookingShipment extends Vue.with(Props) {
  isShowModalTermCondition = false;
  isInstantBooking = false;
  onChangeToggle() {
    if (!this.isInstantBooking) {
      this.isShowModalTermCondition = true;
      return;
    }
    this.isInstantBooking = !this.isInstantBooking;
  }
  onConfirm() {
    this.isShowModalTermCondition = false;
    this.isInstantBooking = true;
  }
  parseInputShipmentId(e: any) {
    const value = e.target.value?.toUpperCase();
    let val = value;

    if (val.includes("#")) {
      val = val.split("#")[0];
    }

    this.$emit("update:modelValue", val);
    return val;
  }

  onPasteUppercase(e: ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData?.getData("text") ?? "";
    const upper = pasted.toUpperCase();

    this.parseInputShipmentId({ target: { value: upper } });
  }

  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  async fetchShipmentId() {
    MainAppController.closeErrorMessage();
    if (this.isLoading) return;
    try {
      const callback = (error?: any) => {
        if (error) {
          playNotification("error");
          MainAppController.showErrorMessage(
            parsingErrorResponse(error, "Penambahan shipment ID gagal !", () =>
              this.fetchShipmentId()
            )
          );
          return;
        }
        playNotification("success");
      };
      if (this.isInstantBooking) {
        this.$emit("scanInstant", this.modelValue, callback);
      } else {
        this.$emit("scanShipment", this.modelValue, callback);
      }
    } catch (error) {
      playNotification("error");
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Penambahan shipment ID gagal !", () =>
          this.fetchShipmentId()
        )
      );
    }
  }
}
</script>
<style scoped>
.input-with-icon {
  background-image: url("../../../../../../assets/svg/scan-qrcode.svg");
  background-repeat: no-repeat;
  background-position: 10px center;
  width: 16;
  height: 16;
  padding-left: 40px;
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
  height: 23px;
  width: 45px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 18px;
  height: 19px;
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
