<template>
  <PageDetailLazyLoad v-if="isLoading === true" :onBack="goBack" />
  <template v-else>
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div
          class="font-semibold text-16px lg:text-20px xl:text-20px xxl:text-20px mr-4 text-black-lp-200"
        >
          {{ !isError ? dataDetail.name : "" }}
        </div>
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchUserData"
    />
    <div
      v-else
      class="flex flex-col md:flex-row w-full h-screen py-6  overflow-y-auto"
    >
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div
          class="flex flex-col gap-y-8 gap-x-16 w-full md:flex-row md:gap-y-0 md:mb-8"
        >
          <div class="w-full md:w-9/20">
            <div class="font-semibold text-black-lp-300">User ID</div>
            <div class="my-1 text-black-lp-300">{{ dataDetail.id }}</div>
          </div>
          <div class="w-full md:w-9/20">
            <div class="font-semibold text-black-lp-300">Username</div>
            <div class="my-1 text-gray-lp-300">{{ dataDetail.username }}</div>
          </div>
        </div>
        <div
          class="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mb-0"
        >
          <div class="w-full">
            <div class="font-semibold text-black-lp-300">Tipe Akun</div>
            <div
              class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
            >
              {{ dataDetail.account_type.toLowerCase() }}
            </div>
          </div>

          <!-- Divisi -->
          <div
            v-if="
              (roleAccount === 'internal' || 'customer-service') &&
                this.dataDetail.account_type === 'internal'
            "
            class="w-full"
          >
            <div class="font-semibold text-black-lp-300">Divisi</div>
            <div class="flex flex-row items-center gap-x-4">
              <div
                class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
              >
                {{ dataDetail.division_name || '-' }}
              </div>
              <lp-button
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('division')"
              />
            </div>
          </div>
          <div class="w-full ">
            <div class="font-semibold text-black-lp-300">Role</div>
            <div class="flex flex-row items-center gap-x-4">
              <div
                class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
              >
                {{ dataDetail.role_name }}
              </div>
              <lp-button
                v-if="isAbleChangeRole"
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('role')"
              />
            </div>
          </div>
        </div>

        <DataWrapper
          v-if="isShowAssigned3Lc"
          :value="displayAssigned3lc"
        >
          <template #label>
            <div class="inline-flex gap-2 items-center">
              <div class="font-semibold flex flex-row items-center">
                Ditugaskan ke 3LC
              </div>

              <lp-button
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('3lc')"
              />
            </div>
          </template>
        </DataWrapper>

        <div
          class="flex flex-col gap-y-8 gap-x-16 w-full md:flex-row md:gap-y-0 md:mb-8 mt-8 lg:mt-4"
        >
          <div class="w-full md:w-9/20">
            <div class="font-semibold text-black-lp-300">No. Hp</div>
            <div class="my-1 text-black-lp-300">
              {{ dataDetail.phone_number }}
            </div>
          </div>
          <div class="w-full md:w-9/20">
            <div class="font-semibold text-black-lp-300">Email</div>
            <div class="my-1 flex item-start gap-x-4 flex-wrap">
              {{ dataDetail.email }}
              <lp-button
                v-show="isAbleChangeEmail"
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('email')"
              />
            </div>
          </div>
        </div>
        <div
          class="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mb-0"
        >
          <div class="w-full">
            <div class="font-semibold text-black-lp-300">Referensi</div>
            <div class="my-1 text-black-lp-300 capitalize">
              {{
                dataDetail.client !== undefined
                  ? dataDetail.client.company_name
                  : dataDetail.partner !== undefined
                  ? dataDetail.partner.name
                  : dataDetail.vendor !== undefined
                  ? dataDetail.vendor.name
                  : "-"
              }}
            </div>
          </div>

          <!-- shuttle -->
          <div v-if="dataDetail.role_name == 'konsol_shuttle'"  class="w-full">
            <div class="font-semibold text-black-lp-300">Shuttle</div>
            <div class="flex flex-row items-center gap-x-4">
              <div
                class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
              >
                {{ dataDetail.shuttle_name || '-' }}
              </div>
              <lp-button
                :disabled="dataDetail.hub.hubName == ''"
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('shuttle')"
              />
            </div>
          </div>

          <div v-if="displayHub" class="w-full">
            <div class="font-semibold text-black-lp-300">Hub</div>
            <div class="flex flex-row items-center gap-x-4">
              <div
                class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
              >
                {{ dataDetail.hub.hubName || "Tanpa hub" }}
              </div>
              <lp-button
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('hub')"
              />
            </div>
          </div>
        </div>
        <div
          class="flex flex-col md:flex-row w-full gap-y-8 gap-x-16 mt-8 lg:mt-0 xl:mt-0 xxl:mt-0"
        >
          <div v-if="dataDetail.account_hub_code" class="w-full md:w-9/20">
            <div class="font-semibold text-black-lp-300">Hub Code</div>
            <div class="my-1 text-black-lp-300 capitalize">
              {{
                dataDetail.account_hub_code !== ""
                  ? dataDetail.account_hub_code
                  : "-"
              }}
            </div>
          </div>
          <div
            v-if="dataDetail.partner?.hub?.hub_name"
            class="w-full md:w-9/20"
          >
            <div class="font-semibold text-black-lp-300">Hub Name</div>
            <div class="my-1 text-black-lp-300 capitalize">
              {{
                dataDetail.partner !== undefined &&
                dataDetail.partner.hub !== undefined
                  ? dataDetail.partner.hub.hub_name
                  : "-"
              }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="text-12px xxl:text-14px border-l-none w-full pl-4 gap-y-8 md:border-l md:w-1/3 md:pl-3 md:border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Akun</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex gap-x-4">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span class="capitalize">
                  {{ dataDetail.status.toLowerCase() }}
                </span>
              </div>
              <lp-button
                v-show="isEditAble"
                compact
                text-color="red-lp-100"
                flat
                title="Ubah"
                @click="openModalEditDetail('status')"
              />
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-normal text-gray-lp-800 text-12px mb-2">
            Tanggal Diubah
          </div>
          <div class="my-1 text-black-lp-300">
            {{ this.formatDate(dataDetail.updated_at) }}
          </div>
          <div class="text-gray-lp-300">{{ dataDetail.updated_by }}</div>
        </div>
        <div class="py-3 border-b">
          <div class="font-normal text-gray-lp-800 text-12px mb-2">
            Tanggal Dibuat
          </div>
          <div class="my-1 text-black-lp-300">
            {{ this.formatDate(dataDetail.created_at) }}
          </div>
          <div class="text-gray-lp-300">{{ dataDetail.created_by }}</div>
        </div>
        <div class="py-4 flex w-full">
          <lp-button
            small
            @click="confirmationResetPassword"
            custom-class="px-2 lg:px-8 whitespace-nowrap"
            icon-left="lock-white"
            title="Reset Password"
            text-color="white"
            :disabled="!isAbleChangePassword"
          />
        </div>
      </div>
    </div>
    <modal-edit-detail
      v-if="modalEditDetail"
      :type="typeEdit"
      v-model="modalEditDetail"
      @success="fetchUserData"
    />
  </template>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { UserController } from "@/app/ui/controllers/UserController";
import { AccountController } from "@/app/ui/controllers/AccountController";

import {
  checkRolePermission,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { USER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { AuthController } from "@/app/ui/controllers/AuthController";
import ModalEditDetail from "@/app/ui/views/user-management/component/modal-edit-detail.vue";
import isAssigned3lc from "@/app/infrastructures/misc/common-library/isAssigned3lc";

@Options({
  components: {
    ModalEditDetail
  }
})
export default class DetailUser extends Vue {
  async created() {
    this.fetchUserData();
  }

  fetchUserData() {
    this.getDetailUserData(this.$route.params.id);
  }

  get isEditAble() {
    return checkRolePermission(USER_MANAGEMENT.EDIT);
  }

  get isAbleChangeRole() {
    return checkRolePermission(USER_MANAGEMENT.CHANGE_ROLE);
  }

  get isAbleChangeEmail() {
    return checkRolePermission(USER_MANAGEMENT.CHANGE_EMAIL);
  }

  get isAbleChangePassword() {
    return checkRolePermission(USER_MANAGEMENT.CHANGE_PASSWORD);
  }
  //Loading
  get isLoading() {
    return UserController.isLoadingDetail;
  }

  //Error
  get isError() {
    return UserController.isError;
  }

  //Error Cause
  get errorCause() {
    return UserController.errorCause;
  }

  getDetailUserData(id: any) {
    return UserController.getDetailUser({ id });
  }

  get dataDetail() {
    return UserController.userDetail;
  }

  get displayAssigned3lc() {
    return this.dataDetail.assigned3lc === "ALL"
      ? "Semua"
      : this.dataDetail.assigned3lc?.split(",")?.join(", ");
  }

  get displayHub() {
    return this.dataDetail.partner?.type.match(/^console/);
  }

 
  get roleAccount() {
    return (
      AccountController.accountData.account_type_detail.type ||
      AccountController.accountData.account_type
    );
  }

  goBack() {
    this.$router.push(`/user-management`);
  }

  item = {
    status: "Inactive"
  };

  goEdit(id: string) {
    this.$router.push(`/user-management/edit/${id}`);
  }

  formatDate(date: string) {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Jakarta") {
      return this.$moment(date).format("DD MMMM YYYY, HH:mm") + " WIB";
    } else if (tz === "Asia/Pontianak") {
      return this.$moment(date).format("DD MMMM YYYY, HH:mm") + " WITA";
    } else if (tz === "Asia/Jayapura") {
      return this.$moment(date).format("DD MMMM YYYY, HH:mm") + " WITA";
    }
  }

  // reset password
  confirmationResetPassword() {
    MainAppController.setSnackbar(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Konfirmasi Perubahan",
        message: `Anda baru saja mengajukan pengaturan ulang password baru. Password baru akan kami kirimkan ke email <span class="text-blue-600 underline">${this.dataDetail.email}</span>.`,
        textCancel: "Kembali",
        textSuccess: "Reset",
        onSubmit: () => this.submitResetPassword(),
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }
  async submitResetPassword() {
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    MainAppController.closeMessageModal();
    const response = await AuthController.sendEmail({
      email: this.dataDetail.email
    });
    MainAppController.closeLoading();
    if (response.success) {
      MainAppController.setSnackbarMessage(
        `Pengaturan ulang password baru berhasil. Password baru telah terkirim ke ${this.dataDetail.email}`
      );
      MainAppController.setSnackbar(true);
    } else {
      MainAppController.showErrorMessage(
        parsingErrorResponse(response.resp, "Reset Password Gagal")
      );
    }
  }

  modalEditDetail = false;
  typeEdit = "";
  async openModalEditDetail(type: string) {
    if (type === "role") {
      this.onGetRole(type);
    } else {
      MainAppController.setSnackbar(false);
      this.modalEditDetail = true;
      this.typeEdit = type;
    }
  }
  async onGetRole(type: string) {
    try {
      MainAppController.showLoading();
      UserController.setError(false);

      await UserController.getRole({
        // eslint-disable-next-line @typescript-eslint/camelcase
        account_type: this.dataDetail?.partner?.type || this.dataDetail.account_type
      });

      MainAppController.setSnackbar(false);
      this.typeEdit = type;
      this.modalEditDetail = true;
    } catch (error) {
      UserController.setError(true);
    } finally {
      MainAppController.closeLoading();
    }
  }

  get isInternalDataEntry(): boolean {
    return isAssigned3lc({ accountType: this.dataDetail.account_type, roleName: this.dataDetail.role_name })
  }
}
</script>
