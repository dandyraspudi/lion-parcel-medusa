<template>
  <div class="w-full">
    <div class="w-full pt-4">
      <img
        :src="
          require(`@/app/ui/assets/svg/kejarcuan/${
            statusActive ? `active-${statusActive}` : 'inactive-1'
          }.svg`)
        "
        class="w-full"
        alt="status"
      />
    </div>
    <div class="py-4 text-lg text-black-lp-30 flex flex-row">
      <p>Syarat & Ketentuan</p>
    </div>
    <Card>
      <div class="p-4">
        <p
          style="white-space: pre-line"
          v-sanitize-html="ellipsisString(termContent)"
        ></p>
        <button
          v-if="termContent.length > limitChar"
          @click="toDetailTerm(true)"
          class="outline-none text-red-lp-100 text-12px pt-4"
        >
          Lihat detail
        </button>
      </div>
    </Card>
    <Modal
      v-if="term"
      title="Syarat & Ketentuan"
      :showFooter="false"
      width="w-6/12"
      :onClose="onCloseModal"
    >
      <template #content>
        <p class="mb-4" style="white-space:pre-line" v-sanitize-html="termContent"></p>
      </template>
    </Modal>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Modal from "@/app/ui/components/modal-v2/index.vue";
import { ellipsisString } from "@/app/infrastructures/misc/Utils";

@Options({
  props: {
    statusActive: {
      default: "",
      type: String
    },
    toc: {
      default: "",
      type: String
    }
  },
  components: {
    Modal
  }
})
export default class Term extends Vue {
  props: any = this.$props;
  limitChar = 850;
  get termContent() {
    return this.props.toc;
  }
  ellipsisString(text: string) {
    return ellipsisString(text, this.limitChar);
  }
  term = false;
  toDetailTerm(status: boolean) {
    this.term = status;
  }
  onCloseModal() {
    this.term = false;
  }
}
</script>
