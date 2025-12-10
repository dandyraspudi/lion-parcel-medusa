<template>
  <!-- Generate Logo -->
  <div></div>
</template>
<script lang="ts">
import {
  convertDecimalWithComma,
  dateToDateString
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { HandoverController } from "@/app/ui/controllers/HandoverController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { HandoverDetail, HandoverSttResult } from "@/domain/entities/Handover";
import { Vue } from "vue-class-component";
import generateHandoverManifest from "./manifest-handover";
import generateSummaryPdf from "@/app/ui/modules/summary";

export default class Print extends Vue {
  async print(accountType: string, id = 0) {
    MainAppController.showLoading();
    // logo
    const logo = await import(`@/app/ui/assets/images/logo-${accountType}.png`);
    const printManifest =
      !id || (await HandoverController.getDetailHandover(id));

    if (printManifest) {
      const detailHandover = HandoverController.detailHandover;

      const data = detailHandover.stt.map(
        (item: HandoverSttResult, index: number) => ({
          no: index + 1,
          sttNo: item.sttNo,
          product: item.sttProductType,
          commodity:
            AccountController.accountData.account_type_detail.countryCode.toLowerCase() ===
            "id"
              ? item.sttCommodityName
              : item.sttCommodityNameEn,
          koli: item.sttTotalPiece,
          grossWeight: convertDecimalWithComma(item.sttGrossWeight, 2),
          volumeWeight: convertDecimalWithComma(item.sttVolumeWeight, 2),
          origin: item.sttOriginCityId,
          destination: item.sttDestinationCityId,
          notes: ""
        })
      );
      await generateHandoverManifest(detailHandover, data, logo.default);
    }
    MainAppController.closeLoading();
  }

  async printSummary(accountType: string, id = 0) {
    MainAppController.showLoading();
    // logo
    const logo = await import(`@/app/ui/assets/images/logo-${accountType}.png`);
    const printManifest =
      !id || (await HandoverController.getDetailHandover(id));
    if (printManifest) {
      const detail: HandoverDetail = HandoverController.detailHandover;

      const data: Array<any> = [
        {
          name: "handover.manifest.destinationCity",
          value: `${detail.handoverArrivalCitycode} - ${detail.handoverArrivalCityName}`
        },
        {
          name: "handover.manifest.consolidatorName",
          value: AccountController.accountData.name
        },
        {
          name: "handover.manifest.handoverTo",
          value: detail.handoverDestinationPartnerName
        },
        {
          name: "handover.manifest.handoverDate",
          value: dateToDateString(detail.handoverCreatedAt)
        },
        {
          name: "handover.manifest.totalStt",
          value: detail.handoverManifestTotalStt
        },
        {
          name: "handover.manifest.totalPieces",
          value: detail.handoverTotalPiece
        },
        {
          name: "handover.manifest.totalGrossWeight",
          value: `${convertDecimalWithComma(
            detail.handoverManifestTotalGrossWeight,
            2
          )} Kg`
        },
        {
          name: "handover.manifest.totalDimensionWeight",
          value: `${convertDecimalWithComma(
            detail.handoverManifestTotalVolumeWeight,
            2
          )} Kg`
        }
      ];

      await generateSummaryPdf(
        `Handover Manifest - ${detail.handoverManifestId}`,
        data,
        logo.default
      );
    }
    MainAppController.closeLoading();
  }
}
</script>
