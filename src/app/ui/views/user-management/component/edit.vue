<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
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
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit User
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-show="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchUserData"
    />
    <div v-else class="flex flex-row py-6 h-screen overflow-y-auto">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Username</div>
          <input
            type="text"
            :placeholder="dataDetail.username"
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
            :disabled="isDisabled"
          />
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300">Email</div>
            <input
              type="text"
              :placeholder="dataDetail.email"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
          <div class="py-3 w-1/2">
            <div class="font-semibold text-black-lp-300">No. Hp</div>
            <div class="inline-block flex flex-row">
              <div
                class="bg-gray-lp-900 text-center my-1 opacity-50 items-center py-2 text-12px xxl:text-14px px-2"
              >
                +62
              </div>
              <input
                type="text"
                :placeholder="dataDetail.phone_number"
                :class="
                  `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
            </div>
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300">Tipe Akun</div>
            <input
              type="text"
              :placeholder="dataDetail.account_type"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
          <div class="py-3 w-1/2">
            <div class="font-semibold text-black-lp-300">Role</div>
            <input
              type="text"
              :placeholder="dataDetail.role_name"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Reference</div>
          <input
            type="text"
            :placeholder="
              dataDetail.client !== undefined
                ? dataDetail.client.company_name
                : dataDetail.partner !== undefined
                ? dataDetail.partner.name
                : dataDetail.vendor !== undefined
                ? dataDetail.vendor.name
                : ' '
            "
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
            :disabled="isDisabled"
          />
        </div>
        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">Status Akun</div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Akun dengan status yang aktif dapat digunakan login oleh user.
              Kamu dapat mengaktifkan atau menonaktifkan akun kapan saja.
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => onOpenRoute()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute() ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              Akun {{ isRoute() ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status User</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute() ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute() ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isRoute() ? "Active" : "Inactive" }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">{{ createdAt }}</div>
          <div class="text-gray-lp-500">{{ createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="my-1 text-black-lp-300">{{ updateAt }}</div>
          <div class="text-gray-lp-500">{{ updateBy }}</div>
        </div>
      </div>
    </div>
  </template>

  <!-- Modal Route -->
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    :title="isRoute() ? 'Non-aktifkan Akun' : 'Aktifkan Akun'"
    :message="
      isRoute()
        ? 'Selama user berstatus non-aktif maka akun tidak dapat digunakan untuk login'
        : 'Selama user berstatus aktif maka akun dapat digunakan untuk login'
    "
    image="are-you-sure"
    :textSuccess="isRoute() ? 'Non-aktifkan' : 'Aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Akun"
    :message="
      `Anda yakin akan menyimpan perubahan akun dengan nama ${dataDetail.username}`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { UserController } from "@/app/ui/controllers/UserController";
import { formatDate } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      UserController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  async created() {
    this.getDetailUserData(this.$route.params.id);
  }

  goBack() {
    this.$router.back();
  }

  id() {
    return this.$route.params.id;
  }

  item = {
    status: "Active"
  };

  isDisabled = true;

  // Detail data
  getDetailUserData(id: any) {
    return UserController.getDetailUser({ id });
  }

  fetchUserData() {
    this.getDetailUserData(this.$route.params.id);
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  get dataDetail() {
    const detail = UserController.userDetail;
    this.createdAt = formatDate(detail.created_at);
    this.createdBy = detail.created_by;
    this.updateAt =
      detail.updated_at === "0001-01-01T00:00:00Z"
        ? formatDate(detail.created_at)
        : formatDate(detail.updated_at);
    this.updateBy = detail.updated_by;
    return detail;
  }

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    this.openRoute = true;
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  isRoute() {
    return UserController.isRoute;
  }
  changeRoute() {
    UserController.setRoute(!this.isRoute());
    this.openRoute = false;
  }

  // Modal Success
  messageSuccess = `User dengan nama ${this.dataDetail.username} berhasil diubah`;
  get openSuccess() {
    return UserController.openModalSuccess;
  }
  onCloseSuccess() {
    this.$router.push(`/user-management/${this.$route.params.id}`);
  }

  // Save data
  openSave() {
    return UserController.openModal;
  }
  onOpenSave() {
    this.handleErrorClose();
    UserController.setOpenModal(true);
  }
  onCloseSave() {
    UserController.setOpenModal(false);
  }

  _onEdit() {
    this.onCloseSave();
    this.handleErrorClose();
    UserController._onEditUser({
      id: Number(this.id()),
      isActive: this.isRoute() ? "active" : "inactive",
      email: this.dataDetail.email,
      type: "User"
    });
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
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

  handleErrorClose() {
    UserController.handleError();
  }
}
</script>

<style>
/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
