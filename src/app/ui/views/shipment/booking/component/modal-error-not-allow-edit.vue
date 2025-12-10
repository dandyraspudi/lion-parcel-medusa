<template>
  <Modal
    v-if="show"
    :onSubmit="onSubmit"
    title="Permintaan Gagal !"
    image="image-modal-warning"
    textSuccess="OK"
    class="px-8"
  >
    <template #custom>
      <div class="text-12px">
        Akun Anda tidak dapat melakukan perubahan. Silahkan hubungi
        <span class="underline text-red-lp-400 font-semibold"
          >Customer Service</span
        >
        untuk permintaan perubahan.
      </div>
    </template>
  </Modal>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";

@Options({
  props: {
    show: {
      type: Boolean,
      default: false
    },
    customPath: {
      type: String,
      default: "booking"
    }
  },
  components: {}
})
export default class ModalErrorNotAllowEdit extends Vue {
  props: any = this.$props;
  onSubmit() {
    this.$router.push(`/shipment/${this.props.customPath}`);
  }
}
</script>
