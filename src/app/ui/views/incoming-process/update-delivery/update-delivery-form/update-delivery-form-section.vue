<template>
  <div class="grid gap-6 grid-cols-2">
    <DataWrapper label="Nama Partner">
      <lp-input v-model="partnerName" disabled />
    </DataWrapper>
    <DataWrapper label="Tipe User">
      <lp-input v-model="typeUser" disabled />
    </DataWrapper>
    <DataWrapper label="Kota Asal">
      <lp-input v-model="originCity" placeholder="-" disabled />
    </DataWrapper>
    <DataWrapper label="Tanggal Dibuat">
      <Datepicker
        class="mt-1.5"
        disabled
        v-model="form.dateCreated"
        placeholder="Pilih atau masukkan No. seri kendaraan"
      />
    </DataWrapper>
    <DataWrapper label="Dikirim Oleh">
      <component-select-delivered-by
        class="mt-1.5"
        v-model="form.deliveredBy"
        @onChangeRadiobutton="onChangeDeliveryType"
      />
    </DataWrapper>
    <div class="flex flex-col" v-if="isAccountConsoleOrSubconsole">
      <p class="font-semibold text-14px"> 
        Apakah kurir menggunakan aplikasi Driver?
      </p>
    <div class="flex flex-row py-4">
      <div
        v-for="(item, index) in dataTypes"
        :key="index"
        class="w-1/6 p-field-radiobutton gap-x-3 flex flex-row lp-radio"
      >
        <RadioButton
          :id="`radio-${item.value}`"
          name="report-type"
          :value="item.value"
          v-model="form.dataType"
          @change="form.courier = ''"
        />
        <label :for="`radio-${item.value}`">{{ item.name }}</label>
      </div>
    </div>
    </div>
    <DataWrapper label="Nama Kurir">
      <SelectSearch
        v-if="form.dataType === 'Tidak'"
        :is-loading="loadingDriver"
        @focus="fetchDrivers"
        :serverSide="false"
        @submit:driver="onCreatedDriver"
        :addDriver="true"
        class="mt-1.5"
        :options="driverOptions"
        keyName="driverInfo"
        keyValue="driverId"
        v-model="form.courier"
        placeholder="Pilih Kurir"
      />
      <SelectSearchV2
        v-else
        :key="form.courier"
        @filter="onFilterCourierAlgo"
        @focus="fetchDrivers"
        :isLoading="loadingDriver"
        :options="driverOptions"
        keyName="driverInfo"
        keyValue="driverId"
        placeholder="Ketik atau pilih client/partner"
        v-model="form.courier"
      />
    </DataWrapper>
    <div v-if="form.dataType === 'Tidak'">
      <div style="background-color:#D8EEFB;" class="flex rounded-md flex-row gap-x-3 py-3 px-4 items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M18.3642 18.3641C16.6764 20.0519 14.3872 21.0001 12.0002 21.0001C9.6133 21.0001 7.32411 20.0519 5.63628 18.3641C3.94846 16.6763 3.00024 14.3871 3.00024 12.0001C3.00024 10.8182 3.23304 9.6479 3.68533 8.55597C4.13762 7.46404 4.80056 6.47189 5.63628 5.63616C6.47201 4.80043 7.46416 4.1375 8.55609 3.68521C9.64802 3.23291 10.8183 3.00012 12.0002 3.00012C13.1821 3.00012 14.3525 3.23291 15.4444 3.68521C16.5363 4.1375 17.5285 4.80043 18.3642 5.63616C19.1999 6.47189 19.8629 7.46404 20.3152 8.55597C20.7675 9.6479 21.0002 10.8182 21.0002 12.0001C21.0002 14.3871 20.052 16.6763 18.3642 18.3641ZM12.0002 16.5001C11.5032 16.5001 11.1002 16.0972 11.1002 15.6001L11.1002 12.0001C11.1002 11.5031 11.5032 11.1001 12.0002 11.1001C12.4973 11.1001 12.9002 11.5031 12.9002 12.0001L12.9002 15.6001C12.9002 16.0972 12.4973 16.5001 12.0002 16.5001ZM12.9002 8.40012C12.9002 8.89718 12.4973 9.30012 12.0002 9.30012H11.9912C11.4942 9.30012 11.0912 8.89718 11.0912 8.40012C11.0912 7.90307 11.4942 7.50012 11.9912 7.50012H12.0002C12.4973 7.50012 12.9002 7.90307 12.9002 8.40012Z"
            fill="#2468F6"
          />
        </svg>
        <p class="text-14px font-normal" style="color: #2468F6;">Data pengiriman dari kurir ini tidak akan tercatat di rekonsiliasi.</p>
      </div>
    </div>
    <DataWrapper class="col-span-2" label="No. STT">
      <lp-input
        ref="inputStt"
        @enter="validateSttNoToUpdate"
        sizeInput="24px"
        labelStacked="Contoh : 99LP1234567890123/88-22-12345678"
        v-model="scanSttNumber"
        placeholder="Masukan No. STT atau Scan Barcode/QR Code"
        :bold="!!scanSttNumber"
        :error="!isPaid"
        @change="setIsPaid(true)"
        :errorCaption="
          !isPaid
            ? 'Terjadi kelebihan berat sehingga status tidak dapat diupdate ke DEL'
            : ''
        "
      />
    </DataWrapper>
    <div class="w-32">
      <lp-button
        @click="validateSttNoToUpdate"
        customClass="px-12 py-2.5 w-full"
        title="Tambah"
        textColor="white"
        :disabled="isDisabledAdd"
      />
    </div>
  </div>

  <!-- Notification -->
  <Notification
    v-model="notification"
    @close="onCloseNotification"
    :data="sttNotification"
    :status="isUnpaidNotification ? 'error' : 'success'"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import ComponentSelectDeliveredBy from "@/app/ui/views/incoming-process/delivery/components/component-select-delivered-by.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { UpdateDeliveryController } from "@/app/ui/controllers/UpdateDeliveryController";
import { capitalize } from "vue";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import { SttDetail } from "@/domain/entities/UpdateDelivery";
import RadioButton from "primevue/radiobutton";
import { CourierManagementController } from "@/app/ui/controllers/CourierManagementController";
import { ApiRequestCourierManagementList } from "@/data/payload/api/CourierManagementApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { Drivers } from "@/domain/entities/PickupManifest";
import debounce from "lodash/debounce";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";

@Options({
  components: {
    ComponentSelectDeliveredBy,
    RadioButton,
    SelectSearchV2
  },
})
export default class UpdateDeliveryFormSection extends Vue {
  mounted() {
    AccountController.checkAccountLocation();
  }
  // get data for form
  get dataProfile() {
    return AccountController.accountData;
  }
  get partnerName() {
    return this.dataProfile.account_type_detail.company_name;
  }
  get detailDistrict() {
    return LocationController.districtDetail;
  }
  get typeUser() {
    return capitalize(this.dataProfile.account_type_detail.type);
  }
  get originCity() {
    return `${this.dataProfile.account_location.city_code} - ${this.dataProfile.account_location.city_name}`;
  }
  get isAccountConsoleOrSubconsole() {
    return ["console", "sub-console"].includes(this.form.deliveredBy.type)
  }

  onChangeDeliveryType(type: any) {
    this.form.dataType = this.form.deliveredBy.type === 'vendor' || type === 'vendor' ? 'Tidak' : 'Ya';
    this.form.courier = ''
  }

  // driver
  loadingDriver = true;
  get driverOptions() {
    return PickupManifestController.driverList;
  }

  onCreatedDriver() {
    this.fetchDrivers();
  }
  async fetchDrivers() {
    if (this.form.dataType === "Tidak") {
      this.loadingDriver = true;
      await PickupManifestController.getDrivers();
      this.loadingDriver = false;
    } else {
      this.fetchListAlgo('');
    }
  }

  async fetchListAlgo(search = '') {
    this.loadingDriver = true;
    try {
      const resp = await CourierManagementController.getList(
        new ApiRequestCourierManagementList({
          page: 1,
          perPage: 10,
          q: search,
          courierStatus: { name: "ACTIVE", value: "ACTIVE" },
          driverType: { name: "KVP;POS", value: "KVP;POS" }
        })
      );
      const mappingResp = resp.data.map((data: any) => (new Drivers(data.courierId, data.name, data.phoneNumber, `[${data.courierId}] ${data.fullname} (${data.announcementCourierType}) ${data.phoneNumber}`))) 
      PickupManifestController.setGetDrivers(mappingResp);
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal Mendapat Data Kurir", this.fetchListAlgo)
      );
    } finally {
      this.loadingDriver = false;
    }
  }

  onFilterCourierAlgo = debounce((search: string) => {
    if (!search.length || search.length > 2) {
      this.fetchListAlgo(search);
    }
  }, 250);

  // form
  get form() {
    return UpdateDeliveryController.form;
  }

    // data type
  get dataTypes() {
    return [
      { name: "Ya", value: "Ya" },
      { name: "Tidak", value: "Tidak" }
    ]
  }
  get isDisabledAdd() {
    return (
      !this.form.deliveredBy ||
      !this.form.courier ||
      !this.scanSttNumber ||
      this.totalStt >= 250
    );
  }

  // get data needed
  get totalStt() {
    return UpdateDeliveryController.form.listSttNoToUpdate.length;
  }

  get sttDetail() {
    return TrackingController.trackingSttData.sttDetail;
  }

  get listStt(): SttDetail[] {
    return UpdateDeliveryController.form.listSttNoToUpdate;
  }

  // stt number to update
  errorSttNoToUpdate = "";
  scanSttNumber = "";
  async validateSttNoToUpdate() {
    this.form.sttNoToUpdate = this.scanSttNumber.trim();
    if (
      !this.form.sttNoToUpdate ||
      !this.form.deliveredBy ||
      !this.form.courier
    ) {
      return;
    }
    const isCheckTrackingSttFirst = !this.checkSttorBagFormatNumber(
      this.form.sttNoToUpdate.trim()
    ); // this is for checking if it need to use tracking stt endpoint or not
    const inputSttByUser = this.form.sttNoToUpdate;
    let generatedStt = this.scanSttNumber.trim();
    if (isCheckTrackingSttFirst) {
      await TrackingController.trackStt({
        sttNo: this.form.sttNoToUpdate,
        isGetSla: false,
        isSecondCall: false,
        cache: true
      }).then(isSuccess => {
        if (isSuccess) {
          this.form.sttNoToUpdate = this.sttDetail.sttNo;
          generatedStt = this.sttDetail.sttNo;
        }
      });
    }

    const splitVal = this.form.sttNoToUpdate.split("#");
    if (splitVal.length > 0) this.form.sttNoToUpdate = splitVal[0];
    await UpdateDeliveryController.getSttValidationUpdateDelivery({
      sttNo: this.form.sttNoToUpdate,
      callback: this.reFocusStt
    }).then(() => {
      if (isCheckTrackingSttFirst) {
        this.listStt.forEach(item => {
          if (item.sttNo.toLowerCase() == generatedStt.toLowerCase()) {
            item.sttNoRefExternal = inputSttByUser.trim();
          }
          return item;
        });
      }
    });
    this.form.sttNoToUpdate = "";
    this.scanSttNumber = "";
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt?.focus();
  }

  checkSttorBagFormatNumber(value: string) {
    const sttPatern = /^\d{2}[a-z]{2}/; // check for stt number
    const bagPattern = /^[a-z]{3}-\d+$/; // check for bag number
    return sttPatern.test(value.toLocaleLowerCase()) || bagPattern.test(value.toLocaleLowerCase());
  }

  reFocusStt() {
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt?.focus();
  }

  get isPaid() {
    return UpdateDeliveryController.isPaid;
  }
  setIsPaid(val: boolean) {
    UpdateDeliveryController.setPaid(val);
  }
  get isUnpaidNotification() {
    return UpdateDeliveryController.isUnpaidNotification;
  }

  // notification
  get notification() {
    return UpdateDeliveryController.notification;
  }
  onCloseNotification() {
    UpdateDeliveryController.setNotification(false);
    UpdateDeliveryController.setUnpaidNotification(false);
  }
  get sttNotification() {
    return UpdateDeliveryController.sttNotification;
  }
}
</script>

<style scoped>
/* radio button */
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.lp-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
.lp-radio-disabled ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #a7a8aa;
  background: #fff;
}
.lp-radio-disabled
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #a7a8aa;
}
.lp-radio-disabled ::v-deep(.p-radiobutton-box) {
  border-color: #d4d5d8;
  background: #a7a8aa;
}
</style>
