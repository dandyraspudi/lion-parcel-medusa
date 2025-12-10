<template>
  <div>
    <ModalV3
      v-model="modelValue"
      customWidth="735px"
      customTitleMessagePadding="px-6"
    >
      <template #title>
        <div class="flex items-center justify-between mb-2">
          <h2 class="text-base text-black-lp-200 font-bold -mt-2 text-left">
            Template Teks
          </h2>
          <img
            src="@/app/ui/assets/svg/x.svg"
            class=" w-6 cursor-pointer"
            @click="onCloseModal()"
            alt="x"
          />
        </div>
      </template>
      <template #custom>
        <div>
          <div class="text-left text-sm text-black-lp-200 bg-gray-lp-200 p-4">
            <div id="copy-text">
              <slot>
                <p v-if="awb?.length">
                  Halo, saya dari Konsolidator Lion Parcel {{ accountData.account_type_detail.partnerLocation?.city?.code }}. <br />
                  Saya ingin follow up AWB dengan status hanging lebih dari 3 hari. <br />
                  Total ada {{ awb.length }} AWB dengan {{ getTotalPiece }} koli, yaitu: <br />
                  <ol>
                    <li v-for="(item, index) in awb" :key="index">
                      {{ item.awbNo + ' - Asal ' + item.origin3lc }}
                    </li>
                  </ol>
                  Apakah AWB di atas ada di sana? Mohon bantuannya, terima kasih
                </p>
              </slot>
            </div>
            <div class="mt-4">
              <!-- copy text button -->
              <lp-button
                textColor="black-lp-200"
                color="white"
                iconLeft="ics_f_copy"
                title="Salin teks"
                @click="copyText"
              />
            </div>
          </div>
        </div>
        <Snackbar
        v-model="showToast"
        iconLeft="ics_f_check_circle"
        message="Berhail disalin"
        :is-positive="true"
        :timeout="3"
        :autoClose="true"
        snackbarBackgroundColor="white"
        textColor="green-lp-100"
        class=" absolute -top-1/2 -right-1"
        />
      </template>
    </ModalV3>
  </div>
</template>
<script lang="ts">
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import { Options, prop, Vue } from "vue-class-component";
import { AWB, FollowUpGroup } from "@/domain/entities/HangingIncoming";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  awb = prop<AWB[]>({
    default: [],
    type: Array
  });
  group = prop<FollowUpGroup[]>({
    default: [],
    type: Array
  });
}

@Options({
  components: {
    ModalV3,
  }
})


export default class CopyTemplate extends Vue.with(Props) {
  copyText() {
    const el = document.getElementById("copy-text")
    if (el) {
      navigator.clipboard.writeText(el.innerText)
      this.setNotification();
    }
  }

  onCloseModal() {
    this.$emit("update:modelValue", false);
  }

  get companyName() {
    return AccountController.accountData.account_type_detail.company_name;
  }

  get getTotalPiece() {
    return this.group.reduce((sum, item) => sum + item.summary.totalPiece, 0)
  }

  get accountData() {
    return AccountController.accountData;
  }

  showToast = false;
  setNotification() {
    this.showToast = false;

    setTimeout(() => {
      this.showToast = true;
    }, 10);
  }

}
</script>
