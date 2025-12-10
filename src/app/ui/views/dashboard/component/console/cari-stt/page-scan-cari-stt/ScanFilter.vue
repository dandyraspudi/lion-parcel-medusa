<template>
  <div
    id="search-stt-filter"
    class="flex items-start w-full justify-between gap-x-4"
  >
    <div class="flex gap-x-2 flex-1 items-start">
      <div class="relative" style="width: 220px;">
        <Search
          :onInput="onSearch"
          :onClear="() => onSearch('')"
          :value="form.search"
          placeholder="Cari no. STT"
          class="flex flex-row items-center w-full"
        />
      </div>

      <div class="relative" style="width: 220px;">
        <CustomDropdown
          :selectedItem="form.lastStatus"
          :options="lastStatusList"
          placeholder="Status terakhir"
          @select="onSelectStatus"
        />
      </div>

      <div v-if="!isPosAccount" style="width: 220px;">
        <CustomDropdown
          :selectedItem="form.scanLocation"
          :options="locationArea"
          placeholder="Lokasi terakhir"
          @select="onSelectLocation"
        />
      </div>
    </div>

    <LpButton
      title="Proses manifest"
      color="red-lp-100"
      textColor="white"
      :disabled="disabled"
      @click="$emit('submit')"
    />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { OptionsClass } from "@/domain/entities/MainApp";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LOCATION_AREA } from "../misc";
import Checkbox from "primevue/checkbox";
import { SearchSttFilter } from "@/data/payload/api/CariSttApiRequest";

class Props {
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["filter", "submit"],
  components: {
    Checkbox
  }
})
export default class ScanFilterComponent extends Vue.with(Props) {
  form = new SearchSttFilter();

  onSearch(value: string) {
    if (!value || value.length >= 3) {
      this.form.search = value;
      this.onFilter();
    }
  }

  openLastStatus = false;
  get showRccImp() {
    const isAccountCountryMY =
      AccountController.accountData.account_type_detail.countryCode?.toLowerCase() ===
      "my";

    const isInternalAccount = AccountController.accountData.isInternalAccount;

    return isAccountCountryMY || isInternalAccount;
  }
  lastStatusList = [
    {
      name: "BKD",
      value: "BKD"
    },
    {
      name: "PUP",
      value: "PUP"
    },
    {
      name: "STI-SC",
      value: "STI-SC"
    },
    {
      name: "STI",
      value: "STI"
    },
    {
      name: "BAGGING",
      value: "BAGGING"
    },
    {
      name: "CARGO PLANE",
      value: "CARGO PLANE"
    },
    {
      name: "CARGO TRUCK",
      value: "CARGO TRUCK"
    },
    {
      name: "CARGO TRAIN",
      value: "CARGO TRAIN"
    },
    {
      name: "CARGO SHIP",
      value: "CARGO SHIP"
    },
    {
      name: "PICKUP TRUCK",
      value: "PICKUP TRUCK"
    },
    {
      name: "DROPOFF TRUCK",
      value: "DROPOFF TRUCK"
    },
    {
      name: "TRANSIT",
      value: "TRANSIT"
    },
    {
      name: "STI-DEST",
      value: "STI-DEST"
    },
    {
      name: "HND",
      value: "HND"
    },
    {
      name: "DEL",
      value: "DEL"
    },
    {
      name: "STT REMOVE",
      value: "STT REMOVE"
    },
    {
      name: "STT ADJUSTED",
      value: "STT ADJUSTED"
    },
    {
      name: "HAL",
      value: "HAL"
    },
    {
      name: "ODA",
      value: "ODA"
    },
    {
      name: "OCC",
      value: "OCC"
    },
    {
      name: "STO-SC",
      value: "STO-SC"
    },
    {
      name: "OCC-HAL",
      value: "OCC-HAL"
    },
    {
      name: "OCC-EXP",
      value: "OCC-EXP"
    },
    {
      name: "OCC-IMP",
      value: "OCC-IMP"
    },
    {
      name: "INTHND",
      value: "INTHND"
    },
    {
      name: "INT-STI",
      value: "INT-STI"
    },
    {
      name: "IN-HUB",
      value: "IN-HUB"
    },
    {
      name: "OUT-HUB",
      value: "OUT-HUB"
    },
    {
      name: "KONDISPATCH",
      value: "KONDISPATCH"
    },
    {
      name: "STLDISPATCH",
      value: "STLDISPATCH"
    },
    ...(this.showRccImp
      ? [
          {
            name: "RCC-IMP",
            value: "RCC-IMP"
          }
        ]
      : []),
    {
      name: "DEX",
      value: "DEX"
    },
    {
      name: "SCRAP",
      value: "SCRAP"
    },
    {
      name: "SHORTLAND",
      value: "SHORTLAND"
    },
    {
      name: "MIS-ROUTE",
      value: "MIS-ROUTE"
    },
    {
      name: "CODREJ",
      value: "CODREJ"
    },
    {
      name: "MISSING",
      value: "MISSING"
    },
    {
      name: "DAMAGE",
      value: "DAMAGE"
    },
    {
      name: "NOT RECEIVED",
      value: "NOT RECEIVED"
    },
    {
      name: "MISBOOKING",
      value: "MISBOOKING"
    },
    {
      name: "REJECTED",
      value: "REJECTED"
    },
    {
      name: "POD",
      value: "POD"
    },
    {
      name: "CNX",
      value: "CNX"
    },
    {
      name: "RTS",
      value: "RTS"
    },
    {
      name: "CLAIM",
      value: "CLAIM"
    },
    {
      name: "CI",
      value: "CI"
    },
    {
      name: "RTSHQ",
      value: "RTSHQ"
    },
    {
      name: "STT ADJUSTED POD",
      value: "STT ADJUSTED POD"
    },
    {
      name: "REROUTE",
      value: "REROUTE"
    },
    {
      name: "CNXCD",
      value: "CNXCD"
    },
    {
      name: "HALCD",
      value: "HALCD"
    },
    {
      name: "SCRAPCD",
      value: "SCRAPCD"
    }
  ]

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  onFilter() {
    this.$emit(
      "filter",
      this.form,
    );
  }

  locationArea = LOCATION_AREA.map(
    (item) => new OptionsClass({ ...item, name: item.name.toUpperCase() })
  );
  onSelectLocation(item: OptionsClass) {
    if (this.form.scanLocation === item.value) {
      this.form.scanLocation = "";
    } else {
      this.form.scanLocation = item.value;
    }
    this.onFilter();
  }

  onSelectStatus(item: OptionsClass) {
    if (this.form.lastStatus === item.value) {
      this.form.lastStatus = "";
    } else {
      this.form.lastStatus = item.value;
    }
    this.onFilter();
  }

  get isPosAccount() {
    return AccountController.accountData.isPosAccount;
  }
}
</script>

<style>
#search-stt-filter .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
#search-stt-filter .p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
#search-stt-filter .p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
</style>
