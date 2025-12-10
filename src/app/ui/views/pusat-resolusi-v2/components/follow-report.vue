<template>
  <div class="flex flex-row shadow-md rounded-xl border border-gray-lp-1600 py-2.5 px-4 gap-2 items-center">
    <div class="w-full text-sm text-gray-lp-300">Ikuti laporan kendala ini untuk mendapatkan update dan beri komentar!</div>
    <div class="justify-end">
      <LpButton
        color="red-lp-100"
        textColor="white"
        title="Ikuti laporan"
        :textSize="14"
        fontWeight="semibold"
        isWidthFull
        @click="followReport"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop, } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { FollowTicketApiRequest } from '@/data/payload/api/PusatResolusiV2ApiRequest';

class Props {
  modelValue = prop<number>({
    type: Number,
    default: 0
  });
}

@Options({
  emits: ["followed"],
  components: { }
})

export default class FollowReport extends Vue.with(Props) {

  async followReport() {
    try {
      MainAppController.showLoading();
      await PusatResolusiV2Controller.followTicket(new FollowTicketApiRequest(this.modelValue || Number(this.$route.params.id) as number));
      this.$emit("followed");
    } catch(error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error, 
          "Gagal Mengikuti !", 
          () => {
            MainAppController.closeErrorMessage();
            this.followReport();
          }
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
