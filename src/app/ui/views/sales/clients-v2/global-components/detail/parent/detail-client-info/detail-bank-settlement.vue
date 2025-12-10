<template>
  <Title label="Informasi bank settlement" />
  <div class="text-gray-lp-800 text-10px italic mb-6">{{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}</div>
  <div v-if="!!bankDetail.accountName" class="border border-gray-lp-1400 rounded-lg px-3.5 py-2">
    <div
      v-if="!!bankDetail.accountName && !isAddBank"
      class="flex flex-row justify-center items-center gap-2"
    >
      <div class="w-28 mr-5" v-if="!!bankDetail.bankName && isShowBankLogo">
        <img
          :src="
            require(`@/app/ui/assets/images/${bankDetail.bankName}.png`)
          "
          class="w-28"
          alt=""
        />
      </div>
      <div class="w-28" v-else></div>
      <div class="flex flex-col">
        <div class="flex-grow text-16px text-gray-lp-300">
          <p class="text-sm">
            {{ bankDetail.bankLabel }}
          </p>
          <p class="font-semibold">{{ bankDetail.accountNo }}</p>
          <p>
            a.n
            <span class="font-semibold">{{ bankDetail.accountName }}</span>
          </p>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    -
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { formatDate } from '@/app/infrastructures/misc/Utils';
import { ClientDetailUpdateItem } from '@/domain/entities/ClientManagement';

class Props {
  isManagement = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
}
@Options({
  components: {
    Title
  }
})
export default class DetailBankSettlementInformation extends Vue.with(Props) {
  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }
    return ClientRegistrationController.clientRegistrationDetail;
  }

  get bankDetail() {
    return this.detailData.bankSettlement
  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedBankSettlement.length) {
      return this.detailData.detailUpdate.newestUpdatedBankSettlement[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }

  get isShowBankLogo() {
    return ["bni", "bca", "bri"].includes(this.bankDetail.bankName);
  }
}
</script>
