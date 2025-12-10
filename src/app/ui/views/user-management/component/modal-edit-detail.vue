<template>
  <Dialog
    :model-value="modelValue"
    :persistent="true"
    :title="title"
    @update:modelValue="toggleModalEditDetail"
  >
    <div class="relative w-full lg:w-120 overflow-y-auto">
      <template v-if="type === 'email'">
        <DataWrapper label="Email Lama" class="mb-4">
          <lp-input
            :disabled="true"
            :disable-background="true"
            v-model="oldEmail"
            placeholder="Masukan email baru"
            type="email"
          />
        </DataWrapper>
        <DataWrapper label="Email Baru" class="mb-8">
          <lp-input
            v-model="newEmail"
            placeholder="Masukan email baru"
            type="email"
          />
        </DataWrapper>
      </template>
      <template v-if="type === 'status'">
        <div class="w-full flex flex-row gap-x-6 pt-2 pb-8">
          <div class="p-field-radiobutton gap-x-3 flex flex-row lp-radio">
            <RadioButton
              id="radio-active-status-account"
              name="status-account"
              value="active"
              v-model="statusAccount"
            />
            <label for="radio-active-status-account">Aktif</label>
          </div>
          <div class="p-field-radiobutton gap-x-3 flex flex-row lp-radio">
            <RadioButton
              id="radio-inactive-status-account"
              name="status-account"
              value="inactive"
              v-model="statusAccount"
            />
            <label for="radio-inactive-status-account">Nonaktif</label>
          </div>
        </div>
        <div class="bg-gray-lp-200 p-3 mb-12 rounded-md">
          <div class="flex items-start gap-x-3">
            <img
              :src="require(`@/app/ui/assets/svg/info-red.svg`)"
              class="ml-2 w-5"
              alt="info"
            />
            <div class="text-12px xxl:text-14px font-normal text-gray-lp-800">
              Akun yang tidak aktif tidak dapat melakukan aktivitas apapun
              sampai akun diaktifkan kembali. Anda dapat mengubah status kapan
              saja.
            </div>
          </div>
        </div>
      </template>
      <template v-if="type === 'role'">
        <DataWrapper label="Pilih Role" class="mb-8">
          <CustomDropdown
            :selectedItem="roleDefault"
            :options="roleData"
            placeholder="Pilih Role"
            class="mt-2"
            @select="setRoleDefault"
          />
        </DataWrapper>
      </template>
      <template v-if="type === '3lc'">
        <div class="h-full" style="height: 230px;">
          <MultipleSelectSearch
            id="multiple-select-search_3LC_detail-user"
            modal-title="3LC Origin Terpilih"
            option-name="kota"
            customDisplayAll="Semua"
            @focus="fetchCity"
            @filter="filterCity"
            :options="cityOptions"
            v-model="assigned3lc"
            keyName="name"
            keyValue="value"
            placeholder="Cari atau pilih 3LC"
            showReset
            @change="
              {
              }
            "
            class="mt-2"
            able-to-delete-in-modal
            useInfiniteScroll
            @scrolled="fetchCityinfiniteScroll"
          />
        </div>
      </template>
      <template v-if="type === 'hub'">
        <div :style="{ height: focusHub ? '147px' : '46px' }">
          <SelectSearch
            :isLoading="loadingHub"
            :options="listHubDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih hub"
            :model-value="hubName"
            useInfiniteScroll
            @focus="fetchListHub"
            @update:model-value="onSelectHub"
            @scrolled="fetchListHubInfiniteScroll"
            :isSelectedNotReset="true"
          />
        </div>
      </template>
      <template v-if="type === 'division'">
        <div :style="{ height: focusListDivision ? '147px' : '46px' }">
          <SelectSearch
            @filter="fetchListDivision"
            @focus="focusListDivision"
            :isLoading="loadingDivision"
            :options="divisionDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih divisi"
            :model-value="divisionName"
            @update:model-value="onSelectDivision"
            :isSelectedNotReset="true"
          />
        </div>
      </template>
      <template v-if="type === 'shuttle'">
        <div :style="{ height: focusListShuttle ? '147px' : '46px' }">
          <SelectSearch
            @filter="fetchListShuttle"
            @focus="focusListShuttle"
            :isLoading="loadingShuttle"
            :options="shuttleDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih shuttle"
            :model-value="shuttleName"
            @update:model-value="onSelectShuttle"
            :isSelectedNotReset="true"
          /> 
        </div>
      </template>
      <div class="flex justify-end">
        <lp-button
          :disabled="!isFormValid"
          text-color="white"
          custom-class="px-10"
          title="Simpan"
          @click="submitConfirmation"
        />
      </div>
    </div>
  </Dialog>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import RadioButton from "primevue/radiobutton";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { UserController } from "@/app/ui/controllers/UserController";
import Input from "@/app/ui/components/input/index.vue";
import { RoleEntities } from "@/domain/entities/User";
import { EditRoleApiRequest, EditAssigned3lcApiRequest } from "@/data/payload/api/UserApiRequest";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { debounce } from "lodash";
import { CityData } from '@/domain/entities/Location';
import { HubController } from '@/app/ui/controllers/HubController';
import { RequestHubList, Hub } from '@/domain/entities/Hub';

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  type = prop<string>({
    type: String,
    default: ""
  });
}

@Options({
  emits: ["update:modelValue", "success"],
  components: {
    RadioButton,
    Input
  }
})
export default class ModalEditDetail extends Vue.with(Props) {
  assigned3lc = [] as OptionsClass[];
  focusHub = false;
  hubPage = 1;
  hubName: OptionsClass = new OptionsClass();
  loadingHub = false;
  listHub: Hub[] = [];
  loadingDivision = false;
  divisionName: any = "";
  loadingShuttle = false;
  shuttleName: any = "";

  mounted() {
    this.fetchListHub();
    this.assigned3lc = this.dataDetail.assigned3lc?.split(',').map(lc => new OptionsClass({name: lc.trim(), value: lc.trim()})) || [];
    if (this.dataDetail.hub.hubId) this.hubName = new OptionsClass({name: this.dataDetail.hub.hubName, value: this.dataDetail.hub.hubId.toString()})
    else this.hubName = new OptionsClass()
  }
  get title() {
    switch (this.type) {
      case "status":
        return "Ubah Status Akun";
      case "email":
        return "Ubah Email";
      case "role":
        return "Ubah Role";
      case "3lc":
        return "Ubah ditugaskan ke 3LC";
      default:
        return "Ubah";
    }
  }
  toggleModalEditDetail(bool: boolean) {
    this.$emit("update:modelValue", bool);
  }
  openSnackbar(message: string) {
    MainAppController.setSnackbarMessage(message);
    MainAppController.setSnackbar(true);
  }
  get isFormValid() {
    switch (this.type) {
      case "status":
        return true;
      case "role":
        return !!this.roleDefault.value;
      case "email":
        return !this.errorFormEmail;
      case "3lc":
        return this.assigned3lc.length;
      case "hub":
        return (
          this.hubName.value === null ||
          !!this.hubName.value ||
          this.isReferenceEmptyHub
        );
      case "division":
        return !!this.divisionName
      case "shuttle":
        return this.shuttleName.value === null || !!this.shuttleName
      default:
        return false;
    }
  }
  submitConfirmation() {
    switch (this.type) {
      case "status":
        this.confirmationEditStatus();
        break;
      case "email":
        this.confirmationEdit();
        break;
      case "role":
        this.confirmationEdit();
        break;
      case "3lc":
        this.confirmationEditAssigned3lc();
        break;
      case "hub":
        this.confirmationEditHub();
        break;
      case "division":
        this.confirmationEditDivision();
        break;
      case "shuttle":
        this.confirmationEditShuttle();
        break;
      default:
        break;
    }
  }

  // confirmation change status
  statusAccount = UserController.userDetail.status.toLowerCase();
  confirmationEditStatus() {
    this.toggleModalEditDetail(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: `Konfirmasi ${
          this.statusAccount === "active" ? "Pengaktifan" : "Penonaktifan"
        }`,
        message:
          "Akun yang tidak aktif tidak dapat melakukan aktivitas apapun sampai akun diaktifkan kembali.",
        textCancel: "Kembali",
        textSuccess: `${
          this.statusAccount === "active" ? "Aktifkan" : "Nonaktifkan"
        }`,
        onSubmit: () => this.submitEditStatus(),
        onClose: () => {
          this.toggleModalEditDetail(true);
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }
  async submitEditStatus() {
    MainAppController.closeMessageModal();
    const resp = await UserController._onEditUser(this.editPayload("Status Akun"));
    if (resp) {
      this.openSnackbar(
        `${
          this.statusAccount === "active" ? "Pengaktifan" : "Penonaktifan"
        } status berhasil !`
      );
      this.$emit("success");
    }
  }

  // confirmation change email
  // new email
  newEmail = "";
  get errorFormEmail() {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.newEmail);
  }
  // old email
  get oldEmail() {
    return UserController.userDetail.email;
  }

  editPayload(type = "Email") {
    const assigned3lc = this.assigned3lc.map(lc => lc.value).join(",");
    return {
      id: Number(UserController.userDetail.id),
      isActive: this.statusAccount,
      email: this.newEmail,
      type,
      assigned3lc: assigned3lc,
      hubId: Number(this.hubName.value) || 0,
      divisionId: this.divisionName.value,
      shuttleId: this.shuttleName.value
    }
  }

  confirmationEdit() {
    this.toggleModalEditDetail(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Konfirmasi Perubahan",
        message: `Anda yakin akan menyimpan perubahan detail Akun dengan username “${UserController.userDetail.username}” ?`,
        textCancel: "Kembali",
        textSuccess: "Simpan",
        onSubmit:
          this.type === "email" ? this.submitEditEmail : this.submitEditRole,
        onClose: () => {
          this.toggleModalEditDetail(true);
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }
  confirmationEditHub() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Konfirmasi perubahan data hub",
        message: "Apakah Anda yakin data hub yang diubah sudah benar?",
        textCancel: "Kembali",
        textSuccess: "Ya, simpan",
        image: "badge-confirmation-general",
        onSubmit: this.submitEditHub,
        customWidth: "417px",
        imageWidth: "32",
        onClose: () => {
          MainAppController.closeMessageModal();
        }
      })
    )
  }

  confirmationEditDivision() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Konfirmasi perubahan data divisi",
        message: "Apakah Anda yakin data divisi yang diubah sudah benar?",
        textCancel: "Kembali",
        textSuccess: "Ya, simpan",
        image: "badge-confirmation-general",
        onSubmit: this.submitEditHub,
        customWidth: "417px",
        imageWidth: "32",
        onClose: () => {
          MainAppController.closeMessageModal();
        }
      })
    )
  }

  confirmationEditShuttle() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Konfirmasi perubahan data shuttle",
        message: "Apakah Anda yakin data shuttle yang diubah sudah benar?",
        textCancel: "Kembali",
        textSuccess: "Ya, simpan",
        image: "badge-confirmation-general",
        onSubmit: this.submitEditHub,
        customWidth: "417px",
        imageWidth: "32",
        onClose: () => {
          MainAppController.closeMessageModal();
        }
      })
    )
  }

  async submitEditHub() {
    MainAppController.closeMessageModal();
    const resp = await UserController._onEditUser(this.editPayload());
    if (resp) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Data Hub berhasil diperbarui",
          textSuccess: "OK",
          image: "badge-success",
          customWidth: "417px",
          imageWidth: "32",
          onSubmit: () => {
            MainAppController.closeMessageModal();
            this.toggleModalEditDetail(false);
            this.$router.push(`/user-management`);
          }
        })
      )
    }
  }

  async submitEditEmail() {
    MainAppController.closeMessageModal();
    const resp = await UserController._onEditUser(this.editPayload());
    if (resp) {
      this.openSnackbar(`Perubahan email berhasil !`);
      this.$emit("success");
    }
  }

  // Role
  get roleDefault(): OptionsClass {
    return new OptionsClass(UserController.roleDefault);
  }
  setRoleDefault(data: OptionsClass) {
    UserController.setRoleDefault(data);
  }
  get roleData() {
    return UserController.roleData.map(
      (item: RoleEntities) =>
        new OptionsClass({
          name: item.name,
          value: String(item.id)
        })
    );
  }
  async submitEditRole() {
    const assigned3lc = this.assigned3lc.map(lc => lc.value).join(",");
    try {
      MainAppController.showLoading();
      MainAppController.closeMessageModal();
      MainAppController.closeErrorMessage();
      await UserController.editRole(
        new EditRoleApiRequest({
          roleId: Number(this.roleDefault.value),
          accountId: UserController.userDetail.id,
          status: this.statusAccount,
          "assigned_3lc": assigned3lc
        })
      );
      this.openSnackbar("Perubahan role berhasil !");
      this.$emit("success");
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Role Gagal Diubah !", this.submitEditRole)
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get dataDetail() {
    return UserController.userDetail;
  }

  dataListCity: CityData[] = [];

  // origin city
  async fetchCity(search: string) {
    const response = await LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 20,
      newEndpoint: true
    });

    this.dataListCity = response.cityData;
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);

  async fetchCityinfiniteScroll(search = "") {
    LocationController.cityData.pagination.page++;
    const response = await LocationController.getCityList({
      search: search,
      status: "active",
      page: LocationController.cityData.pagination.page,
      limit: 20,
      newEndpoint: true
    });

    this.dataListCity.push(...response.cityData);
  }

  get cityExcludeOptions() {
    return this.dataListCity.map(e => ({
      id: e.id,
      name: `${e.code}`,
      value: `${e.code}`
    }));
  }

  get cityOptions() {
    return [
      {
        name: "Semua",
        value: "ALL"
      },
      ...this.cityExcludeOptions
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }

  confirmationEditAssigned3lc() {
    this.toggleModalEditDetail(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Ubah penugasan 3LC ini?",
        message: "Pastikan data user yang Anda ubah telah benar.",
        textCancel: "Kembali",
        textSuccess: "Simpan",
        onSubmit: () => {
          this.submitEditAssigned3lc();
        },
        onClose: () => {
          this.toggleModalEditDetail(true);
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }

  async submitEditAssigned3lc() {
    const accountId = UserController.userDetail.id;
    const assigned3lc = this.assigned3lc.map(lc => lc.value).join(",");
    MainAppController.closeMessageModal();
    const resp = await UserController.editAssigned3lc(
      new EditAssigned3lcApiRequest({
        accountId: accountId,
        status: this.statusAccount,
        "assigned_3lc": assigned3lc
      })
    );
    if (resp) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "3LC akun berhasil diperbarui",
          message: `Akses akun “${accountId}” untuk 3LC “${assigned3lc}” sudah bisa diperbarui.`,
          image: "image-modal-success",
          textSuccess: "Ok",
          onSubmit: () => {
            MainAppController.closeMessageModal();
            this.$emit("success");
          }
        })
      );
    }
  }

  get listHubDataList() {
    return [
      ...this.listHub.map(hub => new OptionsClass({
        name: hub.hubName,
        value: hub.hubId.toString()
      }))
    ]
  }

  isReferenceEmptyHub = false;
  async fetchListHub() {
    if (this.type !== "hub") return;
    try {
      this.isReferenceEmptyHub = false;
      this.focusHub = true;
      this.listHub = [];
      this.hubPage = 1;
      this.loadingHub = true;
      const hubList = await HubController.getHubList(new RequestHubList({
        page: this.hubPage,
        partnerId: this.dataDetail.partner.id,
        city: this.dataDetail.partner.partner_location.city_code,
        status: 'active',
        limit: 10,
      }))

      this.listHub = hubList.data;
      await this.$nextTick();
      this.handleFirstFetchHubList();
    } catch(err) {
      this.listHub = [];
    } finally {
      this.loadingHub = false;
    }
  }

  handleFirstFetchHubList() {
    if (this.listHub.length === 1) {
      this.hubName = this.listHubDataList[0];
    }
    if (!this.listHub.length) {
      this.isReferenceEmptyHub = true;
    }
  }

  async fetchListHubInfiniteScroll() {
    this.hubPage++
    try {
      this.loadingHub = true;
      const hubList = await HubController.getHubList(new RequestHubList({
        page: this.hubPage,
        partnerId: this.dataDetail.partner.id,
        city: this.dataDetail.partner.partner_location.city_code,
        status: 'active',
        limit: 10
      }))

      this.listHub.push(...hubList.data);
    } catch(err) {
      this.listHub = [];
    } finally {
      this.loadingHub = false;
    }
  }

  onSelectHub(value: OptionsClass) {
    if (!value) return this.hubName = new OptionsClass();
    this.hubName = value;
  }

  // Field Division
  focusListDivision() {
    this.loadingDivision = true;
    this.fetchListDivision("");
  }
  fetchListDivision = debounce(async (search: string) => {
    this.loadingDivision = true;
    await UserController.getDivision(search);
    this.loadingDivision = false;
  }, 250);
  
    get divisionDataList() {
    return UserController.divisionDataList.map(item => ({
      name: item.divisionName,
      value: item.divisionId
    }));
  }
  onSelectDivision(value: any) {
     if (!value) return this.divisionName = "";
    this.divisionName = value;
  }
  // Field Shuttle
  focusListShuttle() {
    this.loadingShuttle = true;
    this.fetchListShuttle("");
  }


  fetchListShuttle = debounce(async (search: string) => {
    this.loadingShuttle = true;

    const hubId = this.dataDetail.hub.hubId;
    const partnerId = this.dataDetail.client !== undefined
      ? this.dataDetail.client.id
      : this.dataDetail.partner !== undefined
      ? this.dataDetail.partner.id
      : this.dataDetail.vendor !== undefined
      ? this.dataDetail.vendor.id
      : 0;

    await UserController.getShuttle({
      search,
      hubId,
      partnerId
    });

    this.loadingShuttle = false;
  }, 250);


    get shuttleDataList() {
    return UserController.shuttleDataList.map(item => ({
      name: item.shuttleName,
      value: item.shuttleId
    }));
  }
  onSelectShuttle(value: any) {
    if (!value) return this.shuttleName = "";
    this.shuttleName = value;
  }
  
}
</script>
<style scoped>
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #b82025;
  background: #fff;
}
.lp-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #b82025;
}
.lp-radio ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #b82025;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}

::v-deep .disabled-hub-field,
::v-deep .disabled-hub-field > div > div > div > input {
  @apply bg-gray-lp-1500;
  background: theme('colors.gray-lp.1500') !important;
}
</style>
