<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div class="h-full overflow-y-auto" v-else>
    <div
      class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ detailVendor.name }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchVendor"
    />
    <div class="flex flex-row py-6 h-full overflow-y-auto" v-else>
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Vendor</div>
          <div class="my-1 text-black-lp-300">{{ detailVendor.id }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Nama Vendor</div>
          <div class="my-1 text-black-lp-300">{{ detailVendor.name }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Kode Vendor</div>
          <div class="my-1 text-black-lp-300">{{ detailVendor.code }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Alamat</div>
          <div class="my-1 text-black-lp-300 w-3/5">
            {{ detailVendor.address }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Email</div>
          <div class="my-1 text-black-lp-300">{{ detailVendor.email }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">No. Telepon</div>
          <div class="my-1 text-black-lp-300">
            {{ detailVendor.phone_number }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Periode Kontrak</div>
          <div class="my-1 text-black-lp-300">
            {{ formatDate(detailVendor.contract_start) }} -
            {{ formatDate(detailVendor.contract_end) }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            No. Registrasi Pajak (NPWP)
          </div>
          <div class="my-1 text-black-lp-300">
            {{ detailVendor.tax_number }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Vendor</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailVendor.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    detailVendor.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span class="capitalize">
                  {{ detailVendor.status.toLowerCase() }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(detailVendor.created_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailVendor.created_by }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Diubah</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(detailVendor.updated_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailVendor.updated_by }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            @click="() => goEdit(this.$route.params.id)"
            title="Ubah"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { VendorController } from "@/app/ui/controllers/VendorController";
import {
  checkRolePermission,
  dateToDateString,
  dateToTime
} from "@/app/infrastructures/misc/Utils";
import { ROUTE_VENDOR } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {}
})
export default class DetailVendor extends Vue {
  async created() {
    this.fetchVendor();
  }

  get isEditAble() {
    return checkRolePermission(ROUTE_VENDOR.EDIT);
  }

  get detailVendor() {
    return VendorController.vendorDetail;
  }

  get isLoading() {
    return VendorController.isLoadingDetail;
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  getDetailVendorData(id: any) {
    return VendorController.getVendorDetail({ id });
  }

  fetchVendor() {
    this.getDetailVendorData(this.$route.params.id);
  }

  goBack() {
    this.$router.push("/network/vendor");
  }
  goEdit(id: string) {
    this.$router.push(`/network/vendor/${id}/edit`);
  }

  get isError() {
    return VendorController.isError;
  }

  get errorCause() {
    return VendorController.errorCause;
  }

  closeModalError() {
    VendorController.handleError();
  }
}
</script>

<style></style>
