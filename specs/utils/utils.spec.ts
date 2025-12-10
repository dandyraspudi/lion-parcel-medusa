/* eslint-disable @typescript-eslint/camelcase */
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";
import normalizePhoneNumber from "@/app/infrastructures/misc/common-library/NormalizePhoneNumber";
import PrimeVueLocaleConfig from "@/app/infrastructures/misc/common-library/PrimeVueLocaleConfig";
import sikatCampaignRules from "@/app/infrastructures/misc/common-library/SikatCampaignRules";
import toFormDataUtils from "@/app/infrastructures/misc/common-library/ToFormDataUtils";
import calculationVolumeWeight, {
  VolumeWeight
} from "@/app/infrastructures/misc/common-library/CalculationVolumeWeight";
import getDayName from "@/app/infrastructures/misc/common-library/GetDayName";
import handleInsuranceFromEstimationPrice from "@/app/infrastructures/misc/common-library/HandleInsuranceFromEstimationPrice";
import convertPhoneNumberV2 from "@/app/infrastructures/misc/common-library/ConvertPhoneNumberV2";
import dateTimeLabelPlane from "@/app/infrastructures/misc/common-library/DateTimeLabelPlane";
import formatTimeHoursMinutes from "@/app/infrastructures/misc/common-library/FormatTimeHoursMinutes";
import {
  ValidateInputPhoneNumber,
  ValidateRepeatingDigit
} from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import initialName from "@/app/infrastructures/misc/common-library/InitialName";
import downloadFromBlob from "@/app/infrastructures/misc/common-library/DownloadFromBlob";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import { flushPromises } from "@vue/test-utils";
import checkEnablePaymentQris from "@/app/infrastructures/misc/common-library/CheckEnablePaymentQris";
import { AccountController } from "@/app/ui/controllers/AccountController";
import getFormattedDate from "@/app/infrastructures/misc/common-library/GetFormattedDate";
import isUrlUpdateVersion from "@/app/infrastructures/misc/common-library/IsUrlUpdateVersion";
import rolePermissionForClient from "@/app/infrastructures/misc/common-library/RolePermissionForClient";
import { AccountTypeDetail } from "@/domain/entities/Account";
import countdownTimer from "@/app/infrastructures/misc/common-library/CountdownTImer";
import CalculateDaysBetween2Dates from "@/app/infrastructures/misc/common-library/CalculateDaysBetween2Dates";
import directDownloadFile from "@/app/infrastructures/misc/common-library/DirectDownloadFile";
import splitNumber from "@/app/infrastructures/misc/common-library/SplitNumber";
import uuid from "@/app/infrastructures/misc/common-library/Uuid";
import validatePhoneNumberAdvanced from "@/app/infrastructures/misc/common-library/ValidatePhoneNumberAdvanced";
import parsingErrorResponse, {
  ERROR_SPESIFICATION
} from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import parseQRCode from "@/app/infrastructures/misc/common-library/ParseQRcode";
import { downloadCsvFromCsvContent } from "@/app/infrastructures/misc/Utils";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";
import replaceDoubleBraces from "@/app/infrastructures/misc/common-library/ReplaceDoubleBraches";
import parsingLinkGcpToAws from "@/app/infrastructures/misc/common-library/ParsingLinkGcpToAws";
import { ConfigBucketStorage } from "@/feature-flags/flags-config-bucket-storage";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { RoxNumber } from "rox-browser";
import formatValueNumber from "@/app/infrastructures/misc/common-library/FormatValueNumber";
import convertMinutesToHoursAndMinutes from "@/app/infrastructures/misc/common-library/ConvertMinutesToHoursAndMinutes";
import formatDateBasedTimezoneValue from "@/app/infrastructures/misc/common-library/FormatDateBasedTimezoneValue";

jest.useFakeTimers();
let saveBlob: any = undefined;
AccountController.accountData.account_type_detail.id = 1;
const urlFile =
  "https://file-examples.com/wp-content/uploads/2017/02/file_example_XLSX_10.xlsx";

test("Format Price menjadi akan merubah format rupiah", () => {
  expect(formatPrice(0)).toBe("Rp0");
  expect(formatPrice(100)).toBe("Rp100");
  expect(formatPrice(1000)).toBe("Rp1.000");
  expect(formatPrice(1000000)).toBe("Rp1.000.000");
  expect(formatPrice(1000.5)).toBe("Rp1.000,5");
});

test("Format Price IDR menjadi akan merubah format IDR", () => {
  expect(formatPriceIDR(0)).toBe("0 IDR");
  expect(formatPriceIDR(100)).toBe("100 IDR");
  expect(formatPriceIDR(1000)).toBe("1.000 IDR");
  expect(formatPriceIDR(1000000)).toBe("1.000.000 IDR");
  expect(formatPriceIDR(1000.5)).toBe("1.000,5 IDR");
});

test("Format Price Rupiah menjadi akan merubah format Rupiah", () => {
  expect(formatPriceRP(0)).toBe("Rp0");
  expect(formatPriceRP(100)).toBe("Rp100");
  expect(formatPriceRP(1000)).toBe("Rp1.000");
  expect(formatPriceRP(1000000)).toBe("Rp1.000.000");
  expect(formatPriceRP(1000.5)).toBe("Rp1.000,5");
});

test("Format Price tanpa currency", () => {
  expect(formatPriceWithoutCurrency(0)).toBe("0");
  expect(formatPriceWithoutCurrency(100)).toBe("100");
  expect(formatPriceWithoutCurrency(1000)).toBe("1.000");
  expect(formatPriceWithoutCurrency(1000000)).toBe("1.000.000");
  expect(formatPriceWithoutCurrency(1000.5)).toBe("1.000,5");
});

test("Normalize Phone Number", () => {
  expect(normalizePhoneNumber("62878220519925")).toBe("0878-2205-19925");
  expect(normalizePhoneNumber("6287822051992")).toBe("0878-2205-1992");
  expect(normalizePhoneNumber("628782205199")).toBe("0878-2205-199");
  expect(normalizePhoneNumber("62878220519")).toBe("0878-2205-19");
  expect(normalizePhoneNumber("6287822051")).toBe("0878-2205-1");
  expect(normalizePhoneNumber("628782205")).toBe("0878-2205");
});

test("should be get Prime Vue local config", () => {
  expect(PrimeVueLocaleConfig).toMatchObject({
    startsWith: "Starts with",
    contains: "Contains",
    notContains: "Not contains",
    endsWith: "Ends with",
    equals: "Equals",
    notEquals: "Not equals",
    noFilter: "No Filter",
    lt: "Less than",
    lte: "Less than or equal to",
    gt: "Greater than",
    gte: "Greater than or equal to",
    dateIs: "Date is",
    dateIsNot: "Date is not",
    dateBefore: "Date is before",
    dateAfter: "Date is after",
    clear: "Clear",
    apply: "Apply",
    matchAll: "Match All",
    matchAny: "Match Any",
    addRule: "Add Rule",
    removeRule: "Remove Rule",
    accept: "Yes",
    reject: "No",
    choose: "Choose",
    upload: "Upload",
    cancel: "Cancel",
    dayNames: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
    dayNamesShort: ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
    dayNamesMin: ["Min", "Sen", "Sel", "Ra", "Ka", "Ju", "Sa"],
    monthNames: [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember"
    ],
    monthNamesShort: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agu",
      "Sep",
      "Okt",
      "Nov",
      "Des"
    ],
    today: "Hari ini",
    weekHeader: "Wk",
    firstDayOfWeek: 0,
    dateFormat: "mm/dd/yy",
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
    passwordPrompt: "Enter a password",
    emptyFilterMessage: "No results found",
    emptyMessage: "No available options"
  });
});

test("should be get sikat Campaign Rules", () => {
  FlagsMedusa.config_volumetric_weight_sikat = new RoxNumber(10);

  expect(sikatCampaignRules(0.823, 1, "0.101,3", "10")).toEqual(1);
  expect(sikatCampaignRules(4.433, 1, "4.123,3", "10")).toEqual(4.5);
  expect(sikatCampaignRules(4.101, 1, "4,3", "10,11")).toEqual(4);

  FlagsMedusa.config_volumetric_weight_sikat = new RoxNumber(0.055);
  expect(sikatCampaignRules(0.101, 0.499, "4,3", "0.111,11")).toEqual(1);
  expect(sikatCampaignRules(15, 20.499, "4,3", "20.189,11")).toEqual(20.5);
  expect(sikatCampaignRules(15, 20.499, "4,3", "20.289,11")).toEqual(20);
});

test("should be to form data utils", () => {
  expect(toFormDataUtils({ image: null })).toMatchObject({});
  expect(toFormDataUtils({ image: "" })).toMatchObject({});
  expect(toFormDataUtils({ image: new Blob() })).toMatchObject({});
  expect(toFormDataUtils({ data: [1, 2] })).toMatchObject({});
  expect(toFormDataUtils({ data: "" })).toMatchObject({});
});

test("should be calculation volume weight", () => {
  const data: VolumeWeight = {
    length: 10,
    width: 20,
    height: 30,
    product: "LANDPACK",
    isConvertToString: true
  };
  expect(calculationVolumeWeight(data)).toEqual("1,5");

  data.product = "BIGPACK";
  expect(calculationVolumeWeight(data)).toEqual("1,5");

  data.product = "INTERPACK";
  expect(calculationVolumeWeight(data)).toEqual("1,2");

  data.product = "REGPACK";
  expect(calculationVolumeWeight(data)).toEqual("1");

  data.isConvertToString = false;
  expect(calculationVolumeWeight(data)).toEqual(1);
});

test("should be get day name", () => {
  expect(
    getDayName(
      new Date(new Date().setDate(new Date().getDate() - 1)).toString()
    )
  ).toEqual("Kemarin");
  expect(getDayName(new Date().toString())).toEqual("Hari ini");
});

test("should be handle insurance from estimation price", () => {
  expect(handleInsuranceFromEstimationPrice("20000.55", false)).toBe("");
  expect(handleInsuranceFromEstimationPrice("50000.55", false)).toBe("");
  expect(handleInsuranceFromEstimationPrice("10.55", false)).toBe("");
});

test("should be convert phone number", () => {
  expect(convertPhoneNumberV2("628123123")).toBe("8123123");
  expect(convertPhoneNumberV2("08123123")).toBe("8123123");
  expect(convertPhoneNumberV2("+08123123")).toBe("8123123");
});

test("should be get date time label plane", () => {
  expect(dateTimeLabelPlane("")).toBe("");
  expect(
    dateTimeLabelPlane(new Date("2023/03/14 12:30:00:000").toString())
  ).toBe("14-Mar-2023 ETD:12:30");
});

test("should be format time hours minutes", () => {
  const newDate = new Date().toISOString();
  expect(
    formatTimeHoursMinutes(new Date(newDate).toString()).toISOString()
  ).toBeTruthy();
});

test("should be validate input phone number", () => {
  expect(ValidateInputPhoneNumber("")).toMatchObject({
    error: false,
    success: false,
    message: ""
  });

  expect(ValidateRepeatingDigit("")).toBeFalsy();
  expect(ValidateRepeatingDigit("62825555555")).toBeFalsy();

  expect(ValidateInputPhoneNumber("62821231234")).toMatchObject({
    error: false,
    success: true,
    message: "Nomor telepon valid dengan tipe MSISDN"
  });
  expect(ValidateInputPhoneNumber("+6281231231")).toMatchObject({
    error: true,
    message: "Nomor telepon tidak valid, mohon ulangi kembali",
    success: false
  });

  expect(ValidateInputPhoneNumber("622212312346")).toMatchObject({
    error: false,
    success: true,
    message: "Nomor telepon valid dengan tipe PSTN"
  });
  expect(ValidateInputPhoneNumber("+6221231231")).toMatchObject({
    error: true,
    success: false,
    message: "Nomor telepon tidak valid, mohon ulangi kembali"
  });

  expect(ValidateInputPhoneNumber("62123123123")).toMatchObject({
    error: true,
    message: "Nomor telepon tidak valid, mohon ulangi kembali",
    success: false
  });
  expect(ValidateInputPhoneNumber("6031231231")).toMatchObject({
    error: false,
    success: true,
    message: ""
  });
  expect(ValidateInputPhoneNumber("60331")).toMatchObject({
    error: true,
    success: false,
    message: "Nomor telepon tidak valid, mohon ulangi kembali"
  });
});

test("should be get initital name", () => {
  expect(initialName("")).toBe("");
  expect(initialName("mock testing")).toMatchObject({
    initial: "MT",
    color: "bg-blue-500"
  });
});

test("should be download form blob", () => {
  downloadFromBlob(new Blob(), "testing-file");

  saveBlob = global.navigator.msSaveBlob = jest.fn();
  downloadFromBlob(new Blob(), "testing-file");
  expect(saveBlob).toHaveBeenCalled();
});

test("should be download form csv content", () => {
  downloadCsvFromCsvContent({
    fileName: "testing-file",
    csvContent: "No,Name,Status\n1,Test Name,ACTIVE"
  });
});

test("should be download file", () => {
  flushPromises();
  downloadFile(urlFile, "testing-file", "xlsx", false);
});

test("should be check enable payment qris", () => {
  (FlagsMedusa as any) = {
    config_enable_payment_qris: {
      isEnabled: () => true
    },
    config_id_whitelist_payment_qris_booking: {
      getValue: () => "ALL"
    },
    config_id_whitelist_payment_qris_tagihan: {
      getValue: () => "ALL"
    }
  };

  expect(checkEnablePaymentQris("")).toBeFalsy();
  expect(checkEnablePaymentQris("booking")).toBeTruthy();
  expect(checkEnablePaymentQris("tagihan")).toBeTruthy();
});

test("should be get format date", () => {
  expect(
    getFormattedDate(new Date("2023-03-14 17:00:00"), false, false, false)
  ).toBe("14 Maret 2023 17:00");

  expect(
    getFormattedDate(new Date("2023-03-14 17:00:00"), true, false, false)
  ).toBe("true 17:00");

  expect(
    getFormattedDate(new Date("2023-03-14 17:00:00"), false, true, false)
  ).toBe("14 Maret 17:00");

  expect(
    getFormattedDate(new Date("2023-03-14 17:00:00"), false, false, true)
  ).toBe("14 Maret 2023 ");
});

test("should be url update version", () => {
  expect(isUrlUpdateVersion("test")).toBe("v1");

  localStorage.setItem("FeatureFlag", JSON.stringify([{ keyName: "mock" }]));
  expect(isUrlUpdateVersion("test")).toBe("v1");
  localStorage.clear();

  localStorage.setItem(
    "FeatureFlag",
    JSON.stringify([{ keyName: "test", keyValue: "" }])
  );
  expect(isUrlUpdateVersion("test")).toBe("v1");
  localStorage.clear();

  localStorage.setItem(
    "FeatureFlag",
    JSON.stringify([{ keyName: "test", keyValue: "test" }])
  );
  expect(isUrlUpdateVersion("test")).toBe("te");
  localStorage.clear();
});

test("should be get role permission for client", () => {
  expect(
    rolePermissionForClient(
      new AccountTypeDetail({
        isDO: false
      }),
      "valid"
    )
  ).toBe("valid");
  expect(
    JSON.stringify(
      rolePermissionForClient(
        new AccountTypeDetail({
          isDO: false
        }),
        [{ name: "valid" }]
      )
    )
  ).toBe(JSON.stringify([{ name: "valid" }]));
});

test("should be get countdown timer invalid", () => {
  AccountController.accountData.account_type_detail.partnerLocation.city.timezone =
    "GMT+7:00";

  let timer = "";
  jest.useFakeTimers();
  countdownTimer({
    startDate: new Date(new Date().setHours(0, 0, 0, 0)).toString(),
    endDate: new Date(
      new Date().setHours(
        new Date().getHours(),
        new Date().getMinutes() - 10,
        0,
        0
      )
    ).toString(),
    format: "HH:mm",
    callback: (value: string) => {
      timer = value;
    }
  });
  jest.runOnlyPendingTimers();
  expect(timer).toEqual("-- : --");
  jest.useRealTimers();
});

test("should be get day between 2 dates", () => {
  expect(
    CalculateDaysBetween2Dates(
      new Date(),
      new Date(new Date().setDate(new Date().getDate() + 2))
    )
  ).toEqual(2);
});

test("should be direct download file", () => {
  directDownloadFile(urlFile, "testing-file");
});

test("should be split number", () => {
  expect(splitNumber(1000.2115)).toEqual("1000.21");

  expect(splitNumber(1000)).toEqual("1000");
});

test("should be get uuid", () => {
  expect(uuid().length).toEqual(36);
});

test("should be validate phone number advanced", () => {
  expect(validatePhoneNumberAdvanced("08123123123")).toBeTruthy();
});

test("should be get error spesification", () => {
  expect(
    ERROR_SPESIFICATION(
      "Destination Forward Rate price for selected route is not available"
    )
  ).toMatchObject({
    headerError: "Harga Tidak Ditemukan !",
    errorMsg: "Kota tujuan yang Anda pilih belum memiliki harga.",
    statusError: true,
    errorDestination: false,
    isErrorEmbargo: false
  });
  expect(
    ERROR_SPESIFICATION("Tidak dapat diproses karena embargo")
  ).toMatchObject({
    headerError: "EMBARGO !",
    errorMsg: "Sistem tidak dapat memproses permintaan Anda.",
    statusError: true,
    errorDestination: false,
    isErrorEmbargo: true
  });
  expect(
    ERROR_SPESIFICATION(
      "Tidak bisa booking. Saldo dibawah minimum balance saldo yang ditentukan"
    )
  ).toMatchObject({
    headerError: "Saldo Anda Dibawah Limit !",
    errorMsg:
      "Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman.",
    statusError: true,
    errorDestination: false,
    isErrorEmbargo: false
  });
  expect(ERROR_SPESIFICATION("mock")).toMatchObject({
    headerError: "Permintaan Gagal !",
    errorMsg: "mock",
    statusError: false,
    errorDestination: false,
    isErrorEmbargo: false
  });
});

test("should be parsing error response", () => {
  expect(
    parsingErrorResponse(
      {},
      "Title Mock!",
      () => ({}),
      () => ({})
    ).type
  ).toEqual("internet-error");

  const err = {
    response: {
      status: 400,
      data: {
        message: {
          id: ""
        }
      }
    }
  };
  expect(
    parsingErrorResponse(
      err,
      "Title Mock!",
      () => ({}),
      () => ({})
    ).type
  ).toEqual("client-error");

  err.response.status = 501;
  expect(
    parsingErrorResponse(
      err,
      "Title Mock!",
      () => ({}),
      () => ({})
    ).type
  ).toEqual("internal-server-error");
});

test("should test parse qr code", () => {
  const shipmentId = "";
  const param =
    '{"partner_name":"tokopedia","booking_id":["TKP01-4GXWPXJ","SC-4GXWPXJ-1","TKP01-4GXWPXJ"]}';
  const tempValue = param.toUpperCase().trim();
  parseQRCode(param);
  try {
    JSON.parse(tempValue);
    expect(shipmentId).toBe("TKP01-4GXWPXJ");
  } catch (error) {
    expect(shipmentId).toBe("");
  }
});

test("Format format input decimal", () => {
  expect(formatInputDecimal("34,89")).toBe("34.89");
});

test("should replace double braches", () => {
  const str = "Mock {{mock}}";
  const result = {
    mock: "mock instead"
  };
  expect(replaceDoubleBraces(str, result)).toBe("Mock mock instead");
});
test("parsing link gcp to aws", () => {
  (ConfigBucketStorage.config_migrate_bucket as any) = {
    isEnabled: () => true
  };
  expect(parsingLinkGcpToAws("")).toBe("");
  expect(parsingLinkGcpToAws("mockFile")).toBe("mockFile");
  expect(
    parsingLinkGcpToAws(
      "https://storage.googleapis.com/dev-genesis/examplefile.csv"
    )
  ).toBe("https://dev-genesis.s3.ap-southeast-1.amazonaws.com/examplefile.csv");
  expect(
    parsingLinkGcpToAws(
      "https://storage.googleapis.com/dev-genesis/template/examplefile.csv"
    )
  ).toBe(
    "https://dev-genesis.s3.ap-southeast-1.amazonaws.com/template/examplefile.csv"
  );
  expect(
    parsingLinkGcpToAws(
      "https://dev-genesis.s3.ap-southeast-1.amazonaws.com/template/examplefile.csv"
    )
  ).toBe(
    "https://dev-genesis.s3.ap-southeast-1.amazonaws.com/template/examplefile.csv"
  );
});

test("not parsing link gcp to aws", () => {
  (ConfigBucketStorage.config_migrate_bucket as any) = {
    isEnabled: () => false
  };
  expect(parsingLinkGcpToAws("")).toBe("");
  expect(parsingLinkGcpToAws("mockFile")).toBe("mockFile");
  expect(
    parsingLinkGcpToAws(
      "https://storage.googleapis.com/dev-genesis/examplefile.csv"
    )
  ).toBe("https://storage.googleapis.com/dev-genesis/examplefile.csv");
  expect(
    parsingLinkGcpToAws(
      "https://storage.googleapis.com/dev-genesis/template/examplefile.csv"
    )
  ).toBe("https://storage.googleapis.com/dev-genesis/template/examplefile.csv");
  expect(
    parsingLinkGcpToAws(
      "https://dev-genesis.s3.ap-southeast-1.amazonaws.com/template/examplefile.csv"
    )
  ).toBe(
    "https://dev-genesis.s3.ap-southeast-1.amazonaws.com/template/examplefile.csv"
  );
});

test("on formatValueNumber", () => {
  expect(formatValueNumber(22.3)).toBe("22,30");
  expect(formatValueNumber(44.0)).toBe("44");
  expect(formatValueNumber(12.456)).toBe("12,46");
});

test("convertMinutesToHoursAndMinutes", () => {
  expect(convertMinutesToHoursAndMinutes(0)).toBe("0 Menit");
  expect(convertMinutesToHoursAndMinutes(24)).toBe("24 Menit");
  expect(convertMinutesToHoursAndMinutes(73)).toBe("1 Jam 13 Menit");
});

test("formatDateBasedTimezoneValue", () => {
  expect(formatDateBasedTimezoneValue("")).toBe("");
  expect(formatDateBasedTimezoneValue("2024-01-15T10:19:05+07:00")).toBe(
    "15 January 2024, 10:19 WIB"
  );
  expect(formatDateBasedTimezoneValue("2024-01-15T10:19:05+08:00")).toBe(
    "15 January 2024, 10:19 WITA"
  );
  expect(formatDateBasedTimezoneValue("2024-01-15T10:19:05+09:00")).toBe(
    "15 January 2024, 10:19 WIT"
  );
  expect(formatDateBasedTimezoneValue("2024-01-15T10:19:05+02:00")).toBe(
    "15 January 2024, 10:19"
  );
});
