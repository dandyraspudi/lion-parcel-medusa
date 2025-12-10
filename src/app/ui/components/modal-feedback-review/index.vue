<template>
  <ModalV2
    v-if="isShowModal"
    title="Beri penilaian"
    :isCustomTitle="true"
    width="w-667px"
    :onClose="closeModal"
  >
    <template #custom-title>
      <h1 class="text-gray-lp-300 text-xl font-semibold">Beri penilaian</h1>
    </template>
    <template #content>
      <section class="flex flex-col justify-center items-center">
        <h2 class="text-gray-lp-300 text-2xl font-bold">
          Silahkan berikan penilaian untuk Genesis
        </h2>
        <p class="text-sm text-gray-lp-800 mt-1">
          <template v-if="rating === 0">
            (1 mengecewakan, 5 sangat memuaskan)
          </template>
          <template v-if="rating === 1">
            (Mengecewakan)
          </template>
          <template v-if="rating === 2">
            (Sedikit Mengecewakan)
          </template>
          <template v-if="rating === 3">
            (Cukup)
          </template>
          <template v-if="rating === 4">
            (Memuaskan)
          </template>
          <template v-if="rating === 5">
            (Sangat Memuaskan)
          </template>
        </p>
        <div class="flex flex-row items-start mt-4 mb-6">
          <button @click="() => (rating = 1)">
            <img
              v-if="rating >= 1"
              src="@/app/ui/assets/svg/ics_f_star.svg"
              alt="star"
            />
            <img v-else src="@/app/ui/assets/svg/ics_o_star.svg" alt="star" />
          </button>
          <button @click="() => (rating = 2)">
            <img
              v-if="rating >= 2"
              src="@/app/ui/assets/svg/ics_f_star.svg"
              alt="star"
            />
            <img v-else src="@/app/ui/assets/svg/ics_o_star.svg" alt="star" />
          </button>
          <button @click="() => (rating = 3)">
            <img
              v-if="rating >= 3"
              src="@/app/ui/assets/svg/ics_f_star.svg"
              alt="star"
            />
            <img v-else src="@/app/ui/assets/svg/ics_o_star.svg" alt="star" />
          </button>
          <button @click="() => (rating = 4)">
            <img
              v-if="rating >= 4"
              src="@/app/ui/assets/svg/ics_f_star.svg"
              alt="star"
            />
            <img v-else src="@/app/ui/assets/svg/ics_o_star.svg" alt="star" />
          </button>
          <button @click="() => (rating = 5) || rating >= 5">
            <img
              v-if="rating >= 5"
              src="@/app/ui/assets/svg/ics_f_star.svg"
              alt="star"
            />
            <img v-else src="@/app/ui/assets/svg/ics_o_star.svg" alt="star" />
          </button>
        </div>
        <DataWrapper label="Berikan ulasan anda" asterisk class="w-full">
          <LpInput
            type="textarea"
            maxLength="255"
            placeholder="Masukan ulasan terkait penggunaan Genesis"
            :showMaxLength="true"
            v-model="feedback"
          />
        </DataWrapper>
      </section>
    </template>
    <template #footer>
      <section class="flex rlex-row items-end justify-end gap-2">
        <LpButton
          title="Batal"
          outline
          text-color="red-lp-100"
          @click="closeModal"
        />
        <LpButton
          title="Kirim"
          text-color="white"
          :disabled="disabledSubmitButton"
          @click="onSubmit"
        />
      </section>
    </template>
  </ModalV2>
</template>
<script lang="ts">
import { SubmitFeedbackApiRequest } from "@/data/payload/api/FeedbackApiRequest";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import Cookies from "js-cookie";
import moment from "moment";
import { Vue } from "vue-class-component";
import { AccountController } from "../../controllers/AccountController";
import { FeedbackController } from "../../controllers/FeedbackController";
import { MainAppController } from "../../controllers/MainAppController";

export default class ModalFeedbackReview extends Vue {
  rating = 0;
  highlightRating = 0;
  feedback = "";
  showRatingModal = false;

  get disabledSubmitButton() {
    return !this.rating || !this.feedback.length;
  }

  get isShowModal() {
    return (
      FeedbackController.isShowModalFeedback
    );
  }

  get username() {
    return AccountController.accountData.username;
  }

  get userFeedbackCookiesName() {
    return `${process.env.NODE_ENV}_feedback_session_${this.username}`;
  }

  get userFeedbackCookiesValueSubmit() {
    const currentDate = moment()
      .add(-1, "days")
      .format("YYYY/MM/DD");

    return `${currentDate}-${currentDate}`;
  }

  get configDaysAppearFeedback() {
    return FlagsMedusa.config_days_appear_feedback;
  }

  get userFeedbackCookiesStartDateValueOnClose() {
    return moment()
      .add(1, "days")
      .format("YYYY/MM/DD");
  }

  get userFeedbackCookiesEndDateValueOnClose() {
    return moment()
      .add(this.configDaysAppearFeedback.getValue(), "days")
      .format("YYYY/MM/DD");
  }

  get dateEndOfMonth() {
    return new Date(
      moment()
        .endOf("month")
        .toISOString()
    );
  }

  async onSubmit() {
    const payload = new SubmitFeedbackApiRequest({
      feedback: this.feedback,
      rating: this.rating
    });
    this.resetForm();
    FeedbackController.setShowModalFeedback(false);
    await FeedbackController.submitFeedback(payload);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-success-task",
        title: "Terima kasih untuk penilaian Anda",
        message: "Lion Parcel akan memberikan yang terbaik untuk Anda",
        textSuccess: "Selesai",
        customButton: "px-8 w-300px",
        onSubmit: () => {
          MainAppController.closeMessageModal();
        }
      })
    );
  }

  closeModal() {
    FeedbackController.setShowModalFeedback(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "ics_o_warning_triangles",
        title: "Anda belum memberikan penilaian",
        message:
          "Silakan berikan penilaian serta ulasan Anda terkait penggunaan sistem Genesis",
        textCancel: "Keluar",
        textSuccess: "Berikan Penilaian",
        onClose: () => {
          this.resetForm();
          MainAppController.closeMessageModal();
        },
        onSubmit: () => {
          MainAppController.closeMessageModal();
          FeedbackController.setShowModalFeedback(true);
        }
      })
    );
  }
  resetForm() {
    this.rating = 0;
    this.feedback = "";
  }
}
</script>
