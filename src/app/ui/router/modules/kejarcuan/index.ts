import { KEJAR_CUAN } from "@/app/infrastructures/misc/RolePermission";

const Layout = () =>
  import(/* webpackChunkName: "Layout" */ "@/app/ui/layout/index.vue");
const DetailKejarcuan = () =>
  import(
    /* webpackChunkName: "KejarCuan" */ "@/app/ui/views/kejarcuan/dashboard/index.vue"
  );

export default [
  {
    path: "/kejarcuan",
    component: Layout,
    name: "kejarcuan",
    redirect: "/kejarcuan",
    meta: {
      icon: "empty",
      children: false,
      title: "Kejarcuan",
      name: "Kejarcuan",
      hidden: true,
      permission: KEJAR_CUAN.DETAIL_DASHBOARD
    },
    children: [
      {
        path: ":id",
        name: "detail-kejarcuan",
        component: DetailKejarcuan,
        meta: {
          title: "Kejarcuan",
          header: true
        }
      }
    ]
  }
];
