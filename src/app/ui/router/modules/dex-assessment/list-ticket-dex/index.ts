import { FlagsPermissionDexAssessment } from "@/feature-flags/flags-permission-dex-assessment";

const Layout = () =>
  import(/* webpackChunkName: "Layout" */ "@/app/ui/layout/index.vue");
const DexAssessmentList = () =>
  import(
    /* webpackChunkName: "DexAssessmentList" */ "@/app/ui/views/dex-assessment/index.vue"
  );
const DexAssessmentDetail = () =>
  import(
    /* webpackChunkName: "DexAssessmentDetail" */ "@/app/ui/views/dex-assessment/component/detail.vue"
  );

export default [
  {
    path: "/dex-assessment-l1",
    component: Layout,
    redirect: "/dex-assessment-l1",
    name: "Customer Service L1",
    meta: {
      icon: "customer-service",
      children: false,
      title: "Customer Service L1",
      name: "Customer Service L1",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_service_l1_enable
    },
    children: [
      {
        path: "/dex-assessment-l1",
        name: "Customer Service L1",
        component: DexAssessmentList,
        meta: {
          header: true
        }
      }
    ]
  },
  {
    path: "/dex-assessment-l2",
    component: Layout,
    redirect: "/dex-assessment-l2",
    name: "Customer Service L2",
    meta: {
      icon: "customer-service",
      children: false,
      title: "Customer Service L2",
      name: "Customer Service L2",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_service_l2_enable
    },
    children: [
      {
        path: "/dex-assessment-l2",
        name: "Customer Service L2",
        component: DexAssessmentList,
        meta: {
          header: true
        }
      }
    ]
  },
  {
    path: "/dex-assessment",
    component: Layout,
    redirect: "/dex-assessment",
    name: "Dex Asesmen",
    meta: {
      icon: "dex-assessment",
      children: false,
      title: "Dex Asesmen",
      name: "Dex Asesmen",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_consolidator_enable
    },
    children: [
      {
        path: "/dex-assessment",
        name: "Dex Asesmen",
        component: DexAssessmentList,
        meta: {
          header: true
        }
      }
    ]
  },
  {
    path: "/dex-assessment-l1/detail",
    redirect: "/dex-assessment-l1",
    component: Layout,
    name: "dex-assessment-detail-l1",
    meta: {
      title: "Customer Service L1 | Detail",
      hidden: true,
      parent: "Customer Service L1",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_service_l1_enable
    },
    children: [
      {
        path: ":id",
        name: "dex-assessment-detail-l1",
        component: DexAssessmentDetail,
        meta: {
          header: true,
          title: "Customer Service L1 | Detail"
        }
      }
    ]
  },
  {
    path: "/dex-assessment-l2/detail",
    redirect: "/dex-assessment-l2",
    component: Layout,
    name: "dex-assessment-detail-l2",
    meta: {
      title: "Customer Service L2 | Detail",
      hidden: true,
      parent: "Customer Service L2",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_service_l2_enable
    },
    children: [
      {
        path: ":id",
        name: "dex-assessment-detail-l2",
        component: DexAssessmentDetail,
        meta: {
          header: true,
          title: "Customer Service L2 | Detail"
        }
      }
    ]
  },
  {
    path: "/dex-assessment/detail",
    redirect: "/dex-assessment",
    component: Layout,
    name: "dex-assessment-detail",
    meta: {
      title: "DEX Assessmen | Detail",
      hidden: true,
      parent: "DEX Assessmen",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_consolidator_enable
    },
    children: [
      {
        path: ":id",
        name: "dex-assessment-detail",
        component: DexAssessmentDetail,
        meta: {
          header: true,
          title: "DEX Assessmen | Detail"
        }
      }
    ]
  },
  {
    path: "/list-ticket-dex",
    component: Layout,
    redirect: "/list-ticket-dex",
    name: "Daftar Tiket DEX",
    meta: {
      icon: "list-ticket-dex",
      children: false,
      title: "Daftar Tiket DEX",
      name: "Daftar Tiket DEX",
      permission:
        FlagsPermissionDexAssessment.permission_dex_assessment_customer_consolidator_enable
    },
    children: [
      {
        path: "/list-ticket-dex",
        name: "Daftar Tiket DEX",
        component: DexAssessmentList,
        meta: {
          header: true
        }
      }
    ]
  }
];
