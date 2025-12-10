import { config } from "@vue/test-utils";
import LpInput from "@/app/ui/components/lp-input/index.vue";
import LpButton from "@/app/ui/components/lp-button/index.vue";
import Table from "@/app/ui/components/table-v2/index.vue";
import ButtonFill from "@/app/ui/components/button-fill/index.vue";
import ButtonOutline from "@/app/ui/components/button-outline/index.vue";
import Breadcrumb from "@/app/ui/components/breadcrumb/index.vue";
import Card from "@/app/ui/components/card/index.vue";
import Chips from "@/app/ui/components/chips/index.vue";
import DataWrapper from "@/app/ui/components/data-wrapper/index.vue";
import LpDatePickerV2 from "@/app/ui/components/date-picker-v2/index.vue";
import DownloadAttachment from "@/app/ui/components/download-attachment/index.vue";
import ErrorMessage from "@/app/ui/components/error-message/index.vue";
import Header from "@/app/ui/components/header/index.vue";
import Select from "@/app/ui/components/select/index.vue";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import Search from "@/app/ui/components/search/index.vue";
import Pagination from "@/app/ui/components/pagination/index.vue";
import MultipleSelectSearch from "@/app/ui/components/multiple-select-v2/index.vue";
import Dialog from "@/app/ui/components/dialog/index.vue";
import SelectSearch from "@/app/ui/components/select-search/index.vue";
import Modal from "@/app/ui/components/modal/index.vue";
import ModalV2 from "@/app/ui/components/modal-v2/index.vue";
import TimeRangePicker from "@/app/ui/components/time-range-picker/index.vue";
import AdvancedFilter from "@/app/ui/components/advanced-filter/index.vue";
import Tabs from "@/app/ui/components/tabs/index.vue";
import Icons from "@/app/ui/components/lp-icon/index.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import TooltipV2 from "@/app/ui/components/tooltip-v2/index.vue";
import PageDetailLazyLoad from "@/app/ui/components/lazy-load/page-detail-lazy-load.vue";
import TableLazyLoad from "@/app/ui/components/lazy-load/table-lazy-load.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";

config.global.components = {
  LpInput: LpInput,
  LpButton: LpButton,
  Table: Table,
  TableV2: Table,
  ButtonFill: ButtonFill,
  ButtonOutline: ButtonOutline,
  Breadcrumb: Breadcrumb,
  Card: Card,
  Chips: Chips,
  DataWrapper: DataWrapper,
  DatePicker: LpDatePickerV2,
  DatePickerV2: LpDatePickerV2,
  Pickers: LpDatePickerV2,
  Datepicker: LpDatePickerV2,
  DatePickers: LpDatePickerV2,
  DownloadAttachment: DownloadAttachment,
  ErrorMessage: ErrorMessage,
  Header: Header,
  Select: Select,
  CustomDropdown: CustomDropdown,
  Search: Search,
  Pagination: Pagination,
  MultipleSelectSearch: MultipleSelectSearch,
  Dialog: Dialog,
  SelectSearch: SelectSearch,
  Modal: Modal,
  ModalV2: ModalV2,
  TimeRangePicker: TimeRangePicker,
  AdvancedFilter: AdvancedFilter,
  Tabs: Tabs,
  Icons: Icons,
  Skeleton: Skeleton,
  EmptyState,
  OverlayPanel,
  routerView: {
    components: "mock"
  },
  TooltipV2,
  PageDetailLazyLoad,
  TableLazyLoad,
  DetailLayout
};
