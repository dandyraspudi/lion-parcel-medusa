<template>
  <div class="p-2">
    <!-- SCAN STT -->
    <div v-if="isSTT">
      <div v-if="flag">
        <POD v-if="isPOD" :flag="flag" />
        <RTS v-else-if="isRTS" :flag="flag" />
        <TakenByRecipient v-else-if="isTakenByRecipient" />
        <HAL v-else />
      </div>
      <div v-else>
        <Transit v-if="isTransit" :cityCode="cityCode" />
        <Misroute v-else-if="isMisroute" :cityCode="cityCode" />
        <RelabelIcon v-else-if="isRelabel" />
        <STIDest v-else />
      </div>
    </div>
    <!-- SCAN STT -->

    <!-- SCAN BAG -->
    <div v-else>
      <UnloadingLoading v-if="flag" :flag="flag" />
      <div v-else>
        <div v-if="isPartial">
          <UnloadingLoading v-if="isTransit" :isTransit="isTransit" />
          <UnloadingLoading v-if="isMisroute" :isMisroute="isMisroute" />
        </div>
        <div v-else>
          <Transit v-if="isTransit" isBag />
          <Misroute v-else-if="isMisroute" isBag />
          <RelabelIcon v-else-if="isRelabel" />
          <STIDest v-else />
        </div>
      </div>
    </div>
    <!-- SCAN BAG -->
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Transit from "./image/transit.vue";
import Misroute from "./image/misroute.vue";
import POD from "./image/pod.vue";
import HAL from "./image/hal.vue";
import RTS from "./image/rts.vue";
import STIDest from "./image/stidest.vue";
import Invalid from "./image/invalid.vue";
import UnloadingLoading from "./image/unloading-loading.vue";
import TakenByRecipient from "./image/taken-by-recipient.vue";
import RelabelIcon from "./image/relabel.vue";

class Props {
  cityCode = prop<string>({
    type: String,
    default: "",
  });
  flag = prop<string>({
    type: String,
    default: "",
  });
  isSTT = prop<boolean>({
    type: Boolean,
    default: false,
  });
  isTransit = prop<boolean>({
    type: Boolean,
    default: false,
  });
  isMisroute = prop<boolean>({
    type: Boolean,
    default: false,
  });
  isPartial = prop<boolean>({
    type: Boolean,
    default: false,
  });
  isRelabel = prop<boolean>({
    type: Boolean,
    default: false
  });
}
@Options({
  components: {
    Transit,
    Misroute,
    POD,
    HAL,
    RTS,
    STIDest,
    Invalid,
    UnloadingLoading,
    TakenByRecipient,
    RelabelIcon
  },
})
export default class Illustration extends Vue.with(Props) {
  get isPOD() {
    return (
      this.flag.toLowerCase() === "kiriman penting" ||
      this.flag.toLowerCase() === "lewat batas sla" ||
      this.flag.toLowerCase() === "sla hari ini" ||
      this.flag.toLowerCase() === "delivery ulang"
    );
  }

  get isRTS() {
    return (
      this.flag.toLowerCase() === "lewat batas rts" ||
      this.flag.toLowerCase() === "rts sekarang" ||
      this.flag.toLowerCase() === "rts besok"
    );
  }

  get isTakenByRecipient() {
    return (
      this.flag.toLowerCase() === "diambil penerima"
    );
  }
}
</script>
