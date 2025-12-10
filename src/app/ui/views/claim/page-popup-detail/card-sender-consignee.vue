<template>
  <div class="px-4 py-2 border border-text-gray-lp-200 rounded-md">
    <div class="grid grid-cols-2 gap-x-4">
      <div class="border-r border-text-gray-lp-200">
        <div class="py-2">
          <div class="flex items-start text-12px text-gray-lp-600">
            <icon-profile
              class="text-gray-lp-600 w-3 mr-3"
              style="margin-top: 2px"
            />
            <div class="space-y-1">
              Pengirim
              <div class="font-semibold text-14px text-black-lp-300 mt-0.5">
                {{ dataDetailClaim.sttSenderName }},
                {{ dataDetailClaim.normalizedSenderPhone }}
              </div>
              <div class="text-14px text-black-lp-300">
                {{ dataDetailClaim.sttSenderAddress }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="py-2">
        <div class="flex items-start text-12px text-gray-lp-600">
          <icon-location-pin
            class="text-gray-lp-600 w-3 mr-3"
            style="margin-top: 2px"
          />
          <div class="space-y-1">
            Penerima
            <div class="font-semibold text-14px text-black-lp-300">
              {{ dataDetailClaim.sttRecipientName }},
              {{ dataDetailClaim.normalizedRecipientPhone }}
            </div>
            <div class="text-14px text-black-lp-300">
              {{ dataDetailClaim.sttRecipientAddress }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { ClaimDetailData } from "@/domain/entities/Claim";
import IconProfile from "@/app/ui/components/icons/modules/icon-profile.vue";
import IconLocationPin from "@/app/ui/components/icons/modules/icon-location-pin.vue";
class Props {
  dataDetailClaim = prop<ClaimDetailData>({
    type: ClaimDetailData,
    required: true
  });
}
@Options({
  components: { IconLocationPin, IconProfile }
})
export default class CardSenderConsignee extends Vue.with(Props) {}
</script>
