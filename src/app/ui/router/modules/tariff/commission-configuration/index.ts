import {
  COMMISSION_CONFIG,
  DTPOL_CONFIG
} from "@/app/infrastructures/misc/RolePermission";
import BookingCommissionModules from "./booking-commission";
import BulkBookingCommissionModules from "./bulk-booking-commission";
import DeliveryTieringPolicy from "./delivery-tiering-policy";

const Layout = () =>
  import(/* webpackChunkName: "Layout" */ "@/app/ui/layout/index.vue");
const CommissionConfiguration = () =>
  import(
    /* webpackChunkName: "CommissionConfig" */ "@/app/ui/views/commission-configuration/index.vue"
  );
const BookingCommission = () =>
  import(
    /* webpackChunkName: "CommissionConfig" */ "@/app/ui/views/commission-configuration/booking-commission/index.vue"
  );
const BulkBookingCommission = () =>
  import(
    /* webpackChunkName: "CommissionConfig" */ "@/app/ui/views/commission-configuration/bulk-booking-commission/index.vue"
  );
const DeliveryTieringPolicyCommission = () =>
  import(
    /* webpackChunkName: "CommissionConfig" */ "@/app/ui/views/commission-configuration/delivery-tiering-policy/index.vue"
  );

export default [
  {
    path: "/commission-configuration",
    component: Layout,
    name: "commission-configuration",
    meta: {
      icon: "commission-configuration",
      children: false,
      title: "Konfigurasi Komisi",
      name: "Konfigurasi Komisi",
      permission: [COMMISSION_CONFIG.ENABLE, DTPOL_CONFIG.ENABLE]
    },
    children: [
      {
        path: "/commission-configuration",
        name: "commission-configuration",
        redirect: "/commission-configuration/booking",
        component: CommissionConfiguration,
        meta: {
          header: true,
          isFreeze: true
        },
        children: [
          {
            path: "booking",
            name: "commission-configuration-booking",
            component: BookingCommission
          },
          {
            path: "bulk-booking",
            name: "commission-configuration-bulk-booking",
            component: BulkBookingCommission
          },
          {
            path: "delivery-tiering-policy",
            name: "commission-configuration-delivery-tiering-policy",
            component: DeliveryTieringPolicyCommission
          }
        ]
      }
    ]
  },
  ...BookingCommissionModules,
  ...BulkBookingCommissionModules,
  ...DeliveryTieringPolicy
];
