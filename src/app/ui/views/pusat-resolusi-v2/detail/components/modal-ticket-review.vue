<template>
  <Dialog
    id="modal_ticket_preview"
    buttonId="btn_close_modal_ticket_preview"
    v-model="openDialog"
    :title="`No. kendala ${ticketNo}`"
    titleSize="16"
    closeIcon="x-gray-24"
    :onReset="cancelPopup"
    persistent
    textColor="text-gray-lp-300"
  >
    <div class="space-y-4 overflow-auto">
      <section>
        <div
          class="flex rlex-col flex-wrap items-center justify-center px-8 py-3"
        >
          <div class=" text-gray-lp-300 text-base font-bold">
            Kasih penilaian laporan kendala, ya!
          </div>
          <div class=" text-gray-lp-800 text-sm">
            (pilih jempol ke bawah = mengecewakan dan atas = sangat memuaskan)
          </div>
        </div>
        <div class="flex rlex-col flex-nowrap items-center justify-center mt-3">
          <div class="flex rlex-row items-center justify-center gap-2">
            <div
              @click="selectRating('good')"
              :class="[
                ' w-10 h-10 flex items-center rounded-full cursor-pointer',
                selectedType === 'good' ? 'bg-blue-lp-700' : 'bg-gray-lp-200'
              ]"
            >
              <img
                :src="
                  selectedType === 'good'
                    ? require('@/app/ui/assets/svg/ics_f_thumb-good-white.svg')
                    : require('@/app/ui/assets/svg/ics_f_thumb-good.svg')
                "
                class=" w-6 h-6 cursor-pointer block m-auto"
                alt="thumb-good"
              />
            </div>
            <div
              @click="selectRating('neutral')"
              :class="[
                ' w-10 h-10 flex items-center rounded-full cursor-pointer',
                selectedType === 'neutral'
                  ? 'bg-yellow-lp-1500'
                  : 'bg-gray-lp-200'
              ]"
            >
              <img
                :src="
                  selectedType === 'neutral'
                    ? require('@/app/ui/assets/svg/ics_f_thumb-neutral-white.svg')
                    : require('@/app/ui/assets/svg/ics_f_thumb-neutral.svg')
                "
                class=" w-6 h-6 cursor-pointer block m-auto"
                alt="thumb-neutral"
              />
            </div>
            <div
              @click="selectRating('bad')"
              :class="[
                ' w-10 h-10 flex items-center rounded-full cursor-pointer',
                selectedType === 'bad' ? 'bg-red-lp-100' : 'bg-gray-lp-200'
              ]"
            >
              <img
                :src="
                  selectedType === 'bad'
                    ? require('@/app/ui/assets/svg/ics_f_thumb-bad-white.svg')
                    : require('@/app/ui/assets/svg/ics_f_thumb-bad.svg')
                "
                class=" w-6 h-6 cursor-pointer block m-auto"
                alt="thumb-bad"
              />
            </div>
          </div>
        </div>
      </section>
      <DataWrapper
        label="Berikan ulasan Anda"
        :suffix="'Opsional'"
        :optional="true"
        class="w-full px-8"
      >
        <LpInput
          type="textarea"
          maxLength="255"
          textAreaRows="3"
          placeholder="Masukan ulasan terkait penggunaan Genesis"
          :showMaxLength="true"
          v-model="feedback"
        />
      </DataWrapper>
      <section
        class="flex rlex-row px-8 rounded-lg items-end justify-end gap-2 bg-gray-lp-1000 mt-2 p-3"
      >
        <LpButton
          id="button_cancel_modal_review_ticket"
          title="Batal"
          outline
          text-color="red-lp-100"
          @click="cancelPopup"
          medium
        />
        <LpButton
          id="button_submit_modal_review_ticket"
          title="Kirim"
          text-color="white"
          :disabled="disabledSubmitButton"
          @click="onSubmit"
          medium
        />
      </section>
    </div>
  </Dialog>
</template>

<script lang="ts">
import LpInput from "@/app/ui/components/lp-input/index.vue";
import { Options, Vue, prop } from "vue-class-component";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { SubmitFeedbackApiRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

enum ReviewType {
  GOOD = "good",
  NEUTRAL = "neutral",
  BAD = "bad",
  EMPTY = ""
}

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  reviewType = prop<string>({
    default: ReviewType.EMPTY,
    type: String,
    validator: (value: string) => {
      return Object.values(ReviewType).includes(value as ReviewType);
    }
  });
  ticketId = prop<number>({
    default: 0,
    type: Number,
    required: true
  });
  ticketNo = prop<string>({
    default: "-",
    type: String,
    required: true
  });
}

@Options({
  emits: ["update:modelValue", "close", "success"],
  components: { LpInput }
})
export default class ModalTicketReview extends Vue.with(Props) {
  feedback = "";
  selectedType = ReviewType.EMPTY;

  selectRating(type: ReviewType) {
    this.selectedType = type;
  }

  mounted() {
    if (this.reviewType !== ReviewType.EMPTY) {
      this.selectedType = this.reviewType as ReviewType;
    }
  }

  set openDialog(value: boolean) {
    this.$emit("update:modelValue", value);
  }

  get openDialog() {
    return this.modelValue;
  }

  cancelPopup() {
    this.resetForm();
    this.$emit("close");
    this.$emit("update:modelValue");
  }

  async onSubmit() {
    try {
      MainAppController.showLoading();
      const send = await PusatResolusiV2Controller.submitFeedback({
        id: this.ticketId,
        payload: new SubmitFeedbackApiRequest({
          reviewType: this.selectedType,
          reviewMessage: this.feedback
        })
      });
      if (send) {
        this.resetForm();
        this.$toast.add({
          severity: "success",
          detail: `Ulasan tiket <b>no. kendala ${this.ticketNo}</b> berhasil disimpan.`,
          life: 10000,
          closable: false,
          icon: "success-status"
        });
        this.$emit("success");
      }
    } catch (error) {
      this.$toast.add({
        severity: "error",
        detail: `Ulasan tiket <b>no. kendala ${this.ticketNo}</b> gagal disimpan.`,
        life: 5000,
        closable: false,
        editable: false
      });
    } finally {
      MainAppController.closeLoading();
    }
  }

  resetForm() {
    this.feedback = "";
    this.selectedType = ReviewType.EMPTY;
  }

  get disabledSubmitButton() {
    return this.selectedType === ReviewType.EMPTY;
  }
}
</script>

<style>
#modal_ticket_preview > div > div.px-8.py-3.dialog {
  width: 800px;
  padding: 0px;
}
::v-deep(.customSuffix) {
  color: #a7a8aa !important;
}
#modal_cek_kendala
  > div
  > div.px-8.py-3.dialog
  > div
  > div.text-gray-lp-300.text-14px.xxl\:text-142px.w-full
  > div
  > div.inline-block.relative.w-full.flex.flex-row
  > input:focus {
  box-shadow: none;
}
</style>
