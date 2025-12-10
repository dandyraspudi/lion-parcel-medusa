<template>
  <!--    modal message   -->
  <ModalV3 v-model="modelValue" v-bind="messageEntities">
    <template #custom>
      <div class="flex flex-col gap-2 w-full">
        <span
          v-sanitize-html="error"
          class="text-12px text-gray-lp-800 break-words"
        />
        <div class="flex flex-col border border-gray-lp-1400 w-full text-gray-lp-300 text-xs">
          <div class="w-full flex flex-row py-2 px-2">
            <div class="w-1/2 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.recipient') }}</div>
              <div class="font-semibold text-sm">{{ recipientName }}</div>
            </div>
            <div class="w-1/2 border-l border-gray-lp-1400 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.destination') }}</div>
              <div class="font-semibold text-sm">{{ destinationDistrictName }}</div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </ModalV3>
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { Vue, Options, prop } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    required: true,
    default: false,
    type: Boolean
  });
  error = prop<string>({
    default: "",
    required: true
  });
  destinationDistrictName = prop<string>({
    default: ""
  });
  recipient = prop<string>({
    default: ""
  });
}

@Options({
  components: {
    ModalV3
  }
})

export default class ModalFailedShipment extends Vue.with(Props) {
  messageEntities = new ModalMessageEntities();

  mounted() {
    this.setBookingFailedModal();
  }

  get detailData() {
    return this.data;
  }

  setBookingFailedModal() {
    this.messageEntities = new ModalMessageEntities({
      customWidth: "640px",
      image: "circle-error",
      imageWidth: "28",
      imageheight: "28",
      title: "Booking gagal!",
      textSuccess: "OKE",
      onSubmit: () => {
        this.$emit("close");
      },
      customButton: "w-full text-sm",
      customParentButton: "w-full",
      customWrapperButton: "w-full px-6",
    })
  }

  get recipientName() {
    return ellipsisString(this.recipient, 10);
  }
}
</script>

<style>
#create-booking-shipment > div.font-montserrat > div.justify-center.items-center.flex.overflow-hidden.fixed.inset-0.z-60.outline-none.focus\:outline-none > div > div > div.popup-message.text-center.pt-4.pb-6.px-8 > div.font-semibold.text-gray-lp-300.mb-2.text-14px.xxl\:text-14px {
  margin-bottom: 0px;
}
</style>