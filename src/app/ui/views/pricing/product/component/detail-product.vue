<template>
  <PageDetailLazyLoad v-if="isLoading === true" :onBack="goBack" />
  <div v-else class="h-full overflow-y-auto">
    <div
      class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ dataDetail.name }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchProductData"
    />
    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Produk</div>
          <div class="my-2 text-black-lp-300">{{ dataDetail.id }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Nama Tipe Produk</div>
          <div class="my-2 text-black-lp-300 capitalize">
            {{ dataDetail.name }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">eCargo Product</div>
          <div class="my-2 text-black-lp-300 capitalize">
            {{ dataDetail.eCargoProduct }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Deskripsi</div>
          <div class="my-2 text-black-lp-300 w-3/4 break-words">
            {{ dataDetail.description }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Produk</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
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
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            @click="() => goEdit(id)"
            title="Edit"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { ProductController } from "@/app/ui/controllers/ProductController";
import {
  checkRolePermission,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { PRICING_PRODUCT } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {},
  computed: {
    id() {
      return this.$route.params.id;
    },
    isEditAble() {
      return checkRolePermission(PRICING_PRODUCT.EDIT);
    }
  }
})
export default class DetailProduct extends Vue {
  async created() {
    this.fetchProductData();
  }

  //Loading
  get isLoading() {
    return ProductController.isLoadingDetail;
  }

  fetchProductData() {
    this.getDetailProductData(this.$route.params.id);
  }

  getDetailProductData(id: any) {
    return ProductController.getDetailProduct({ id });
  }

  //Error
  get isError() {
    return ProductController.isError;
  }

  //Error Cause
  get errorCause() {
    return ProductController.errorCause;
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  get dataDetail() {
    const detail = ProductController.productDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updateAt === "0001-01-01T00:00:00Z" || detail.updateAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updateAt);
    this.updateBy = detail.updatedBy;
    return detail;
  }

  goBack() {
    this.$router.push(`/master-data/product`);
  }

  item = {
    status: "active"
  };

  goEdit(id: string) {
    this.$router.push(`/master-data/product/${id}/edit`);
  }
}
</script>
