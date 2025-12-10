<template>
  <Title label="Informasi Bank" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Nama Rekening"
      :value="beneficiaryDetail[0]?.bankAccountName"
    />
    <DataWrapper
      class="w-6/12 capitalize"
      label="Nama Bank"
      :value="beneficiaryDetail[0]?.bankName"
    />
  </div>
  <div class="flex">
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
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
class Props {
  detailData = prop<DetailClientManagement>({
    required: true,
    default: new DetailClientManagement()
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

  getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 1,
      bankAccType: "beneficiary",
      actortype: "client",
      actorId: this.detailData.id
    });
  }

  get beneficiaryDetail() {
    return BeneficiaryAccountController.beneficiaryList.data;
  }
}
</script>
