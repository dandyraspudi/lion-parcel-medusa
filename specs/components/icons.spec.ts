import { mount } from "@vue/test-utils";
import Icons from "@/app/ui/components/icons/index.vue";
import SidebarIcon from "@/app/ui/components/icons/sidebar-icon.vue";

describe("Icons Testing", () => {
  const names = [
    "arrow-down",
    "arrow-up",
    "attachment",
    "info",
    "cargo-plane",
    "cargo-truck",
    "cargo-train",
    "cloud-upload",
    "transit",
    "misroute",
    "shortland",
    "sti-dest",
    "sti-dest-sc",
    "delivery",
    "dex",
    "pod-dex",
    "ellipsis",
    "file-chart",
    "file-download",
    "bkd",
    "shipment",
    "sti-sc",
    "sti",
    "bagging",
    "cargo",
    "white-trash",
    "grey-plus",
    "icon-x",
    "cycle-time",
    "reload",
    "auto-copy",
    "chevron-up-down",
    "chevron-down-up",
    "turn-left",
    "print-summary",
    "printer",
    "check-circle",
    "hal",
    "rejected",
    "eye",
    "invisible",
    "x-circle",
    "shortcut-booking-manual",
    "shortcut-booking-client",
    "shortcut-booking-shipment",
    "shortcut-booking-instant",
    "shortcut-booking-ppob",
    "bkd-to-sti",
    "booking-retail",
    "booking-client",
    "booking-app",
    "booking-instant",
    "custom-process",
    "exclamation",
    "outgoing-current-stt",
    "incoming-current-stt",
    "timer",
    "input-manifest-dashboard",
    "invalid-dashboard",
    "incoming-outgoing",
    "backlog",
    "hanging",
    "whatsapp",
    "ascending",
    "descending",
    "stt-paid-unpaid",
    "progressive-commission",
    "download-new",
    "codrej-dex",
    "check",
    "lock",
    "clock",
    "plus-circle",
    "ship",
    "bill-add",
    "claim-plus",
    "check-white",
    "exclamation-white",
    "shield-white",
    "task-white",
    "time-white",
    "x-white",
    "cms-banner",
    "delete",
    "track",
    "cargo-configuration",
    "plus-square",
    "plane",
    "trash-concentrated",
    "warning-circle",
    "pencil-edit",
    "whatsapp-outline",
    "chain",
    "icon-profile",
    "icon-location-pin",
    "cod"
  ];

  const factory = (name: string) =>
    mount(Icons, {
      props: {
        name
      }
    });

  it("should render Icons component", () => {
    for (let i = 0; i < names.length; i++) {
      const wrapper = factory(names[i]);
      expect(wrapper).toBeDefined();
    }
  });
});

describe("SidebarIcon Testing", () => {
  it("should render SidebarIcon component", () => {
    const wrapper = mount(SidebarIcon);
    expect(wrapper).toBeDefined();
  });
});
