<template>
  <ModalV2
    v-if="isOpen"
    isCustomTitle
    width="instant-booking-popup"
    :onClose="
      () => {
        $emit('close');
        agreements = [false, false, false];
      }
    "
  >
    <template #custom-title>
      <h4 class="text-gray-lp-300 font-semibold text-xl">Informasi Penting</h4>
    </template>
    <template #content>
      <section class="text-gray-lp-300">
        <div class="flex flex-row items-center justify-center">
          <img
            src="@/app/ui/assets/svg/ill_spot_info_tnc.svg"
            width="287.66"
            alt="info"
          />
        </div>
        <div class="flex flex-col">
          <div
            class="flex flex-row items-center gap-2 py-4 border-t border-gray-lp-1600"
          >
            <Checkbox v-model="agreements[0]" binary />
            <div class="text-sm" style="line-height: 17.07px">
              Saya setuju komoditas dalam paket sudah sesuai dengan komoditas
              yang ada pada informasi detail shipment di sistem.
            </div>
          </div>
          <div
            class="flex flex-row items-center gap-2 py-4 border-t border-gray-lp-1600"
          >
            <Checkbox v-model="agreements[1]" binary />
            <div class="text-sm" style="line-height: 17.07px">
              Saya setuju apabila tidak ada komoditas yang tertera pada
              informasi detail di sistem, maka akan dikategorikan sebagai
              komoditas General.
            </div>
          </div>
          <div
            class="flex flex-row items-center gap-2 py-4 border-t border-b border-gray-lp-1600"
          >
            <Checkbox v-model="agreements[2]" binary />
            <div class="text-sm" style="line-height: 17.07px">
              Saya setuju bahwa komoditas yang dikirim, bukan komoditas yang
              dilarang untuk dilakukan pengiriman.
              <a
                href="https://bit.ly/SKCommodityLionParcel"
                target="_blank"
                class="text-red-lp-200 font-bold"
              >
                Lihat detailnya.
              </a>
            </div>
          </div>
        </div>
      </section>
    </template>
    <template #footer>
      <div class="flex flex-col gap-6">
        <div class="flex flex-row items-center">
          <Checkbox :binary="true" v-model="isAgree" :disabled="isNotValid" />
          <div
            class="text-xs text-gray-lp-300 font-semibold"
            style="margin-left: 2.5px"
          >
            Dengan ini saya menyetujui dan ingin melanjutkan proses booking.
          </div>
        </div>
        <LpButton
          :disabled="!isAgree || controller.isLoading"
          isWidthFull
          title="Lanjutkan booking"
          textColor="white"
          customClass="py-3"
          @click="onConfirm"
        />
      </div>
    </template>
  </ModalV2>
</template>
<script lang="ts">
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import Checkbox from "primevue/checkbox";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  isOpen = prop<boolean>({
    default: false,
    required: true,
    type: Boolean
  });
  onClose = prop<Function>({
    default: Function,
    type: Function
  });
}

@Options({
  components: {
    Checkbox
  }
})
export default class ModalInstantBoookingConfirmation extends Vue.with(Props) {
  controller = InstantBookingController;
  agreements = [false, false, false];
  isAgree = false;

  get isNotValid() {
    if (this.agreements.includes(false)) {
      this.isAgree = false;
    }
    return this.agreements.includes(false);
  }

  onConfirm() {
    this.controller.saveUserConsent();
    this.$emit("action");
    this.agreements = [false, false, false];
  }
}
</script>
<style scoped>
::v-deep .instant-booking-popup {
  width: 480px !important;
}

::v-deep .instant-booking-popup > div {
  padding: 24px !important;
}

::v-deep .p-disabled {
  @apply cursor-not-allowed;

  background: #ebecf0;
}
</style>
