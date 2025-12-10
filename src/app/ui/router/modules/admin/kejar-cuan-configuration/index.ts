import { KEJAR_CUAN } from "@/app/infrastructures/misc/RolePermission";

const Layout = () =>
  import(/* webpackChunkName: "Layout" */ "@/app/ui/layout/index.vue");

const KejarCuanConfigurationDetail = () =>
  import(
    /* webpackChunkName: "KejarCuan" */ "@/app/ui/views/kejar-cuan-configuration/detail-configuration.vue"
  );
const KejarCuanConfigurationForm = () =>
  import(
    /* webpackChunkName: "KejarCuan" */ "@/app/ui/views/kejar-cuan-configuration/form.vue"
  );

export default [
  {
    path: "/admin/kejar-cuan-configuration",
    component: Layout,
    name: "kejar-cuan-configuration-detail",
    meta: {
      hidden: true,
      parent: "Konfigurasi KEJARCUAN",
      permission: KEJAR_CUAN.DETAIL
    },
    children: [
      {
        path: ":id",
        name: "kejar-cuan-configuration-detail",
        component: KejarCuanConfigurationDetail,
        meta: {
          header: true,
          title: "Konfigurasi KEJARCUAN | Detail Konfigurasi KEJARCUAN",
          name: "Detail Konfigurasi KEJARCUAN",
          before: "/kejar-cuan-configuration"
        }
      }
    ]
  },
  {
    path: "/admin/kejar-cuan-configuration",
    component: Layout,
    name: "kejar-cuan-configuration-add",
    meta: {
      hidden: true,
      parent: "Konfigurasi KEJARCUAN",
      permission: KEJAR_CUAN.CREATE
    },
    children: [
      {
        path: "add",
        name: "kejar-cuan-configuration-add",
        component: KejarCuanConfigurationForm,
        meta: {
          header: true,
          title: "Konfigurasi Kejar Cuan | Add",
          name: "Buat Program",
          formType: "add",
          before: "/admin/kejar-cuan-configuration"
        }
      }
    ]
  },
  {
    path: "/admin/kejar-cuan-configuration",
    component: Layout,
    name: "kejar-cuan-configuration-edit",
    meta: {
      hidden: true,
      parent: "Konfigurasi KEJARCUAN",
      permission: KEJAR_CUAN.EDIT
    },
    children: [
      {
        path: ":id/edit",
        name: "kejar-cuan-configuration-edit",
        component: KejarCuanConfigurationForm,
        meta: {
          header: true,
          title: "Konfigurasi Kejar Cuan | Edit",
          name: "Edit Program",
          formType: "edit",
          before: "/admin/kejar-cuan-configuration"
        }
      }
    ]
  }
];
