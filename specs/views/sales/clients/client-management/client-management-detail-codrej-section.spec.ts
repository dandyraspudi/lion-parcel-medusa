/* eslint-disable @typescript-eslint/camelcase */

import { shallowMount } from "@vue/test-utils";
import DetailCodRej from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-codrej-section.vue";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

process.env = Object.assign(process.env, {
  VUE_APP_ENABLE_NEW_COD_BOOKING: "true",
  VUE_APP_ENABLE_COD_ONGKIR: "true"
});

describe("test client registration detail codrej section", () => {
  (FlagsMedusa as any) = {
    config_cod_ongkir_enable: {
      isEnabled: () => true
    },
    config_new_cod_booking_enable: {
      isEnabled: () => true
    },
    config_extra_receipt: {
      isEnabled: () => false
    }
  };

  const wrapper = shallowMount(DetailCodRej, {
    props: {
      detailData: new DetailClientManagement()
    }
  });

  test("should mounted client registration detail", () => {
    expect(wrapper.vm.isEnableCodBooking).toBeTruthy();
    expect(wrapper.vm.isEnableCodOngkir).toBeTruthy();
  });
});
