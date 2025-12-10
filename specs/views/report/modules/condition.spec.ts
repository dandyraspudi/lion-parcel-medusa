/* eslint-disable @typescript-eslint/camelcase */
import { 
    commissionClientPartnerCondition,
    showClientPartner,
    sttPartnerCondition,
    showPartner,
    commissionReportType,
    showReportType,
    customConditionOrigincity,
    showOriginCity,
    clientPartnerTitle,
    validationDate,
    validationMonth,
    validationYear,
    validationMonthlySelected,
    disableBasedOnDescription,
    commissionDateRangecondition,
    sttDateRangeCondition,
    usingDateRange
 } from "@/app/ui/views/report/component/modules/conditions";

test("function modules repprt test", () => {
  expect(commissionClientPartnerCondition("Komisi Pengiriman")).toBe(true);
  expect(commissionClientPartnerCondition("Referral POS")).toBe(true);
  expect(commissionClientPartnerCondition("Bonus Komisi")).toBe(true);
  expect(commissionClientPartnerCondition("Komisi Affiliate")).toBe(true);
  expect(commissionClientPartnerCondition("Komisi POS Induk")).toBe(true);

  expect(showClientPartner("Shortland")).toBe(true);
  expect(showClientPartner("Pembatalan STT")).toBe(true);
  expect(showClientPartner("Misroute")).toBe(true);
  expect(showClientPartner("Scrap")).toBe(true);
  expect(showClientPartner("Top Up")).toBe(true);
  expect(showClientPartner("DTPOL Tier X")).toBe(true);

  expect(sttPartnerCondition("STT Manual")).toBe(true);
  expect(sttPartnerCondition("Pembatalan STT")).toBe(true);
  expect(sttPartnerCondition("STT")).toBe(true);
  expect(sttPartnerCondition("STT Client")).toBe(true);
  expect(sttPartnerCondition("Pengiriman")).toBe(true);

  expect(showPartner("Shortland")).toBe(true);
  expect(showPartner("Misroute")).toBe(true);
  expect(showPartner("Scrap")).toBe(true);
  expect(showPartner("Komisi Pengiriman")).toBe(true);
  expect(showPartner("DTPOL Tier X")).toBe(true);
  expect(showPartner("Referral POS")).toBe(true);
  expect(showPartner("Komisi POS Induk")).toBe(true);

  expect(commissionReportType("Komisi Pengiriman")).toBe(true);
  expect(commissionReportType("Referral POS")).toBe(true);
  expect(commissionReportType("Bonus Komisi")).toBe(true);
  expect(commissionReportType("Komisi Affiliate")).toBe(true);
  expect(commissionReportType("Komisi POS Induk")).toBe(true);
  expect(commissionReportType("Pengiriman")).toBe(true);

  expect(showReportType("Shortland")).toBe(true);
  expect(showReportType("STT Manual")).toBe(true);
  expect(showReportType("Pembatalan STT")).toBe(true);
  expect(showReportType("Misroute")).toBe(true);
  expect(showReportType("Scrap")).toBe(true);
  expect(showReportType("Top Up")).toBe(true);
  expect(showReportType("DTPOL Tier X")).toBe(true);

  expect(customConditionOrigincity("(Kota Tujuan)", true, false)).toBe(true);
  expect(customConditionOrigincity("Komisi Pengiriman", true, false)).toBe(true);
  expect(customConditionOrigincity("Komisi Pengiriman", false, false)).toBe(true);

  expect(showOriginCity("STT Manual", false, false)).toBe(true);
  expect(showOriginCity("Top Up", false, false)).toBe(true);
  expect(showOriginCity("Referral POS", false, false)).toBe(true);
  expect(showOriginCity("Bonus Komisi", false, false)).toBe(true);
  expect(showOriginCity("Komisi Affiliate", false, false)).toBe(true);
  expect(showOriginCity("Komisi POS Induk", false, false)).toBe(true);

  expect(clientPartnerTitle("", false, true)).toBe(true);
  expect(clientPartnerTitle("", true, false)).toBe(true);
  expect(clientPartnerTitle("Top Up", false, false)).toBe(true);
  expect(clientPartnerTitle("Bonus Komisi", false, false)).toBe(true);
  expect(clientPartnerTitle("Komisi Affiliate", false, false)).toBe(true);
  expect(clientPartnerTitle("Komisi POS Induk", false, false)).toBe(true);

  expect(validationDate(1, 2, 2)).toBe(true);
  expect(validationMonth(12, 12)).toBe(true);
  expect(validationYear(2000, 2000)).toBe(true);

  expect(validationMonthlySelected({
    startDate: 1,
    endDate: 2,
    lastDateOfTheMonth: 2,
    startMonth: 1,
    endMonth: 1,
    startYear: 2000,
    endYear: 2000
  })).toBe(true);

  expect(disableBasedOnDescription("shortland")).toBe(true);
  expect(disableBasedOnDescription("pembatalan stt")).toBe(true);
  expect(disableBasedOnDescription("scrap")).toBe(true);

  expect(commissionDateRangecondition("Komisi Pengiriman")).toBe(true);
  expect(commissionDateRangecondition("DTPOL Tier X")).toBe(true);
  expect(commissionDateRangecondition("Referral POS")).toBe(true);
  expect(commissionDateRangecondition("Bonus Komisi")).toBe(true);
  expect(commissionDateRangecondition("Komisi Affiliate")).toBe(true);
  expect(commissionDateRangecondition("Komisi POS Induk")).toBe(true);

  expect(sttDateRangeCondition("STT")).toBe(true);
  expect(sttDateRangeCondition("STT Client")).toBe(true);
  expect(sttDateRangeCondition("STT Manual")).toBe(true);
  expect(sttDateRangeCondition("Pengiriman")).toBe(true);

  expect(usingDateRange("Misroute")).toBe(true);
  expect(usingDateRange("Shortland")).toBe(true);
  expect(usingDateRange("Scrap")).toBe(true);
  expect(usingDateRange("Pengiriman Keluar (Kota Asal)")).toBe(true);
  expect(usingDateRange("Pengiriman Masuk (Kota Tujuan)")).toBe(true);
  expect(usingDateRange("Pembatalan STT")).toBe(true);
});

