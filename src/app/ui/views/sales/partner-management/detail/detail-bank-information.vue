<template>
  <div class="space-y-6 ml-4">
    <Title label="Informasi Bank" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper
        class="w-6/12"
        label="Nama Rekening"
        :value="beneficiaryDetail[0]?.bankAccountName"
      />
      <DataWrapper
        class="w-6/12"
        label="Nama Bank"
        :value="beneficiaryDetail[0]?.bankName"
      />
      <DataWrapper
        class="w-6/12"
        label="No. Rekening"
        :value="beneficiaryDetail[0]?.bankAccountNumber"
      />
      <DataWrapper
        class="w-6/12"
        label="Email"
        :value="beneficiaryDetail[0]?.bankAccountEmail"
      />
    </div>
    <div v-if="partnerType === 'pos'" class="flex gap-y-3 flex-row flex-wrap">
      <div
        class="font-semibold flex flex-row items-center w-full text-black-lp-300"
      >
        Virtual Account
      </div>
      <div
        v-for="(vaNumber, index) of detailData.vaNumbers"
        :key="`${index}`"
        class="flex w-full items-center"
      >
        <div class="w-1/2">
          <img
            :src="vaNumber.bankAccountBankLogo"
            style="max-height: 27px"
            alt="bank"
          />
        </div>
        <DataWrapper
          class="w-1/2"
          :label="vaNumber.bankAccountLabel"
          :value="vaNumber.bankAccountAccountNumber"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true
  });
}

@Options({
  components: {
    Title
  }
})
export default class DetailBankInformation extends Vue.with(Props) {
  created() {
    this.getBeneficiaryAccount();
  }

  get partnerType() {
    const type = this.$route.meta.type as string;
    const accountType: any = {
      "consolidator": "console",
      "sub-consolidator": "sub-console"
    }

    return accountType[type] ?? "pos";
  }

  getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 1,
      bankAccType: "beneficiary",
      actortype: this.partnerType,
      actorId: this.detailData.partnerId
    });
  }

  get beneficiaryDetail() {
    return BeneficiaryAccountController.beneficiaryList.data;
  }
}
</script>
