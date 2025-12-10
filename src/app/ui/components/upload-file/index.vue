<template>
  <div class="flex flex-col" :style="disabled ? 'opacity: 0.5;' : ''">
    <div
      v-if="
        fileName &&
        !isDataValidate &&
        !isDataRemoved &&
        showPreviewImage &&
        isFileImage
      "
      @click="fileName && !disabled ? $refs.file.click() : () => {}"
      @dragover="(e) => setDragAndDrop(e, true)"
      @dragleave="(e) => setDragAndDrop(e, false)"
      @drop="(e) => onSubmitDrag(e)"
      :class="`
      ${isDragFile ? 'border-gray-lp-600 bg-gray-lp-100' : 'border-gray-lp-400'}
      items-center text-12px flex flex-row justify-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} border-2 border-dashed rounded mt-2`"
    >
      <img :src="fileImagePreview" class="w-377px max-w-none" alt="" />
    </div>
    <div
      v-else-if="
        (fileName &&
          !isDataValidate &&
          !isDataRemoved &&
          (!showPreviewImage || !isFileImage) && showFileDetail) ||
        url
      "
      @click="(fileName || name) && !disabled ? $refs.file.click() : () => {}"
      @dragover="(e) => setDragAndDrop(e, true)"
      @dragleave="(e) => setDragAndDrop(e, false)"
      @drop="(e) => onSubmitDrag(e)"
      :class="`
      ${isDragFile ? 'border-gray-lp-600 bg-gray-lp-100' : 'border-gray-lp-400'}
      items-center text-12px justify-between flex flex-row ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} border-2 border-dashed py-2 px-4 rounded my-2`"
    >
      <div class="flex flex-row">
        <img
          src="@/app/ui/assets/svg/attachment.svg"
          class="w-3 mr-3"
          alt="attachment"
        />
        <div class="text-gray-lp-300">
          {{ ellipsisString(fileName.toString()) || ellipsisString(name.toString()) }}
        </div>
      </div>
      <div class="text-red-lp-100 font-semibold whitespace-no-wrap">
        <span v-if="loadingUpload">Loading...</span>
        <svg
          v-else-if="changeCustom"
          @click="!disabled ? setDefault(): {}"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4"
          fill="none"
          viewBox="0 0 20 20"
        >
          <path
            fill="currentColor"
            fill-rule="evenodd"
            d="M4.41 4.41c.326-.325.854-.325 1.18 0L10 8.822l4.41-4.41c.326-.326.854-.326 1.18 0 .325.325.325.853 0 1.178L11.178 10l4.41 4.41c.326.326.326.854 0 1.18-.325.325-.853.325-1.178 0L10 11.177 5.588 15.59c-.325.326-.853.326-1.178 0-.326-.325-.326-.853 0-1.178L8.82 10l-4.41-4.41c-.326-.326-.326-.854 0-1.18z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="flex items-center gap-2" v-else>
          <img
            v-if="isClearable"
            class="w-5 cursor-pointer"
            src="@/app/ui/assets/svg/ics_f_close_circle.svg"
            alt="close_file_upload"
            @click="setDefault"
          />
          {{ titleChange }}
        </span>
      </div>
    </div>
    <div
      v-else
      @click="!disabled ? $refs.file.click() : {}"
      @dragover="(e) => setDragAndDrop(e, true)"
      @dragleave="(e) => setDragAndDrop(e, false)"
      @drop="(e) => onSubmitDrag(e)"
      :class="`${customClass} flex flex-col justify-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} items-center text-12px border-2 border-dashed rounded-lg mt-2 ${
        isDragFile
          ? 'border-gray-lp-600 bg-gray-lp-100'
          : isDataValidate && !loadingUpload || (isDataValidate && !statusReset) 
          ? 'border-red-lp-1000'
          : 'border-gray-lp-400'
      }`"
      style="height: 140px;"
    >
      <img
        src="@/app/ui/assets/svg/cloud-upload.svg"
        class="w-12 mb-2"
        alt="upload"
      />
      <div class="flex flex-row items-center">
        <span class="text-red-lp-100 font-semibold">
          {{ loadingUpload ? "Loading..." : "Klik untuk upload" }}
        </span>
        <span
          v-show="!loadingUpload && isDraggable && showInfoDraggable"
          class="text-gray-lp-500 ml-1"
          >atau drag and drop</span
        >
      </div>
      <div v-if="caption" class="text-gray-lp-500">{{ caption }}</div>
      <div v-else-if="captionHtml" v-html="captionHtml" class="text-gray-lp-500 text-center"></div>
      <div v-else class="text-gray-lp-500">
        .{{ type }}
        up to
        <span v-if="type === 'pdf'">{{ maxSize }}MB</span>
        <span v-else
          >{{ maxRowsData(maxRows) }}
          rows data
        </span>
      </div>
    </div>
    <input
      type="file"
      ref="file"
      @change="(e) => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
      :accept="allowed || `.${type}`"
      class="hidden"
    />
    <p
      v-show="
        (isDataValidate || (isDataValidate && !url && !statusReset)) &&
        isShowRemarkError && !loadingUpload
      "
      class="text-12px text-red-lp-1000"
    >
      <template v-if="!!errorColumnMessage">
        {{ errorColumnMessage }}
      </template>
      <template v-else-if="!!errorMessage">
        {{ errorMessage }}
      </template>
      <template v-else>
        Pastikan kembali format file sesuai
        <span v-show="isMax">
          dan ukuran file tidak lebih dari
          <span v-if="type === 'csv' || type === 'xlsx'"
            >{{ maxRowsData(maxRows) }} row data</span
          >
          <span v-else>{{ maxSize }}MB</span>
        </span>
      </template>
    </p>
  </div>
</template>

<script lang="ts">
import {
  ellipsisString,
  formatPriceWithoutCurrency,
} from "@/app/infrastructures/misc/Utils";
import { Options, Vue } from "vue-class-component";
import { MainAppController } from "../../controllers/MainAppController";

interface CheckColumn {
  column: string;
  type: "number";
}

@Options({
  emits: ["update:modelValue", "update:isClear", "change", "error"],
  props: {
    modelValue: {
      required: true,
    },
    type: {
      default: "csv" || " xlsx", // csv, xlsx
      type: String,
    },
    isClear: {
      default: false,
      type: Boolean,
    },
    isDraggable: {
      default: true,
      type: Boolean,
    },
    showInfoDraggable: {
      default: true,
      type: Boolean,
    },
    showFileDetail: {
      default: true,
      type: Boolean,
    },
    maxRows: {
      default: 100000,
      type: Number,
    },
    maxSize: {
      default: 256, // size in MB
      type: Number,
    },
    url: {
      default: "",
      type: String,
    },
    name: {
      default: "",
      type: String,
    },
    statusReset: {
      default: false,
      type: Boolean,
    },
    isMax: {
      default: true,
      type: Boolean,
    },
    customClass: {
      default: "",
      type: String,
    },
    caption: {
      default: "",
      type: String,
    },
    captionHtml: {
      default: "",
      type: String,
    },
    allowed: {
      default: "",
      type: String,
    },
    changeCustom: {
      default: false,
      type: Boolean,
    },
    showPreviewImage: {
      default: false,
      type: Boolean,
    },
    isShowRemarkError: {
      default: true,
      type: Boolean,
    },
    titleChange: {
      default: "Ubah File",
      type: String,
    },
    checkColumn: {
      default: [],
      type: Array as () => CheckColumn[],
    },
    archiveType: {
      default: "",
      type: String,
    },
    disabled: {
      default: false,
      type: Boolean
    },
    errorMessage: {
      default: "",
      type: String
    },
    draggable: {
      default: "csv, xlsx, pdf",
      type: String,
    },
    longName: {
      default: 50,
      type: Number
    },
    isClearable: {
      default: false,
      type: Boolean
    }
  },
  watch: {
    "props.isClear"() {
      if (this.props.isClear) this.setDefault();
    },
  },
})
export default class UploadFile extends Vue {
  props: any = this.$props;
  fileName = "";
  isDataValidate = false;
  isDataRemoved = false;
  loadingUpload = false;
  isDragFile = false;
  errorColumnMessage = "";

  $refs!: {
    file: HTMLFormElement;
  };

  onUploadCsv(files: any) {
    this.setDefault();
    // set isClear to false
    if (this.props.isClear) this.$emit("update:isClear", false);

    if (files && files.name.split(".").pop() === "csv") {
      const reader = new FileReader();
      reader.readAsBinaryString(files);
      reader.onload = () => {
        const arrData = reader.result
          ?.toString()
          .replace(/\r\n/g, "\n")
          .split("\n");
        if (arrData && !arrData[arrData.length - 1]) {
          arrData?.pop();
        }
        this.isDataValidate = !(
          arrData && arrData.length <= this.props.maxRows + 1
        );
        const columnToCheck = this.props.checkColumn.filter(
          (col: any) => col.type === "number"
        );
        if (!this.isDataValidate && arrData && !!columnToCheck.length) {
          const dataToCheck = arrData.map((data) => data.split(","));
          const errorColumns = this.onValidateColumn(dataToCheck);
          this.isDataValidate = !!errorColumns.length;
          if (!errorColumns.length) {
            this.setValue(files);
          } else {
            this.errorColumnMessage = `Terdapat value spasi di ${errorColumns.join(
              ", "
            )}.`;
          }
        } else if (!this.isDataValidate) {
          this.setValue(files);
        }
      };
    }
    this.isDataValidate = true;
  }

  onValidateColumn(arrData: string[][]) {
    const errorColumns: string[] = [];
    const columnToCheck = this.props.checkColumn.filter(
      (col: any) => col.type === "number"
    );

    const dataToCheck = [...arrData];
    dataToCheck.shift();
    for (const row of dataToCheck) {
      columnToCheck.forEach((col: any) => {
        const columnIndex = arrData[0].indexOf(col.column);
        const value = row[columnIndex];
        if (
          /\s/.test(value) &&
          !errorColumns.find((err) => err === col.column)
        ) {
          errorColumns.push(col.column);
        }
      });
      if (errorColumns.length === columnToCheck.length) {
        break;
      }
    }

    return errorColumns;
  }

  onReadFileExcel(reader: any, files: any) {
    reader.onload = async (e: any) => {
      const data = e.target?.result;
      this.loadingUpload = true;

      if (!data) {
        console.error("File data is not available");
        return;
      }

      const XLSX = await import("xlsx");
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetNameList = workbook.SheetNames;

      const parseSheetData = (sheetName: string): any[] => {
        const worksheet = workbook.Sheets[sheetName];
        return XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          blankrows: false,
        });
      };

      const validateSheetData = (parsedData: any[]): string[] => {
        return this.onValidateColumn(parsedData);
      };

      const processSheets = (isMaxRow: boolean): { countRows: number; message: string } => {
        let totalRows = 0;
        let validationMessage = "";

        sheetNameList.forEach((sheetName) => {
          const parsedData = parseSheetData(sheetName);
          totalRows += parsedData.length;

          if (!isMaxRow) {
            const invalidColumns = validateSheetData(parsedData);
            if (invalidColumns.length) {
              const sheetMessage = `Sheet ${sheetName} kolom ${invalidColumns.join(", ")}.`;
              validationMessage += validationMessage ? ` ${sheetMessage}` : `Terdapat value spasi di ${sheetMessage}`;
            }
          }
        });

        return { countRows: totalRows, message: validationMessage };
      };

      // Initial processing for max rows validation
      const { countRows, message: initialMessage } = processSheets(true);

      // Validate max rows
      this.isDataValidate = countRows > this.props.maxRows + 1;
      if (this.isDataValidate) {
        MainAppController.closeLoading();
        this.loadingUpload = false;
        return;
      }

      // Detailed processing if within max rows
      const { message: finalMessage } = processSheets(false);

      if (finalMessage) {
        this.errorColumnMessage = finalMessage;
        this.isDataValidate = true;
      } else {
        this.setValue(files);
      }

      MainAppController.closeLoading();
      this.loadingUpload = false;
    };
  }


  async onUploadExcel(files: any) {
    this.setDefault();
    this.loadingUpload = true;

    // set isClear to false
    if (this.props.isClear) this.$emit("update:isClear", false);

    const reader = new FileReader();

    if (files && files.name.split(".").pop() === "xlsx") {
      MainAppController.showLoading()
      await this.onReadFileExcel(reader, files)
      
      reader.readAsBinaryString(files);
    }
    this.loadingUpload = false;
  }

  onUploadPDFDocument(files: any) {
    if (
      files &&
      files.name
        .split(".")
        .pop()
        .match(/^pdf$|^doc$|^docx$/gi)
    ) {
      if (files.size <= 1024 * 1024 * this.props.maxSize) this.setValue(files);
      else this.isDataValidate = true;
    } else this.isDataValidate = true;

    this.$emit("error", this.isDataValidate)
  }

  formatMaxRows(param: any) {
    return formatPriceWithoutCurrency(param).replace(/,/g, ".");
  }

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  isFileImage = false;
  fileImagePreview: any = "";

  setValue(file: any) {
    this.fileName = file.name;
    this.$emit("update:modelValue", file);
    this.$emit("change", file);
    this.isDataValidate = false;
    this.isDragFile = false;
    this.isFileImage = false;
    if (file.type.includes("image")) {
      this.isFileImage = true;
      this.fileImagePreview = URL.createObjectURL(file);
    }
  }

  onSubmitClick(e: any) {
    try {
      const file = e.target.files;
      const type = file[0]?.name.split(".").pop();

      if (
        file.length > 0 &&
        (this.props.type.includes(type) || this.props.allowed.includes(type))
      ) {
        // Click
        const clickFile = e.target.files;
        this.isDataRemoved = false;

        if (!this.props.allowed && this.props.type === "csv")
          return this.onUploadCsv(clickFile[0]);
        else if (!this.props.allowed && this.props.type === "xlsx")
          return this.onUploadExcel(clickFile[0]);
        else if (type.match(/^pdf$|^doc$|^docx$/gi))
          return this.onUploadPDFDocument(clickFile[0]);
        else if (this.props.allowed.includes("image"))
          this.onUploadImage(clickFile[0]);
      } else {
        this.$emit("update:modelValue", "");
        if (file.length === 0) {
          this.isDataRemoved = true;
        } else {
          this.isDataValidate = true;
        }
      }
    } catch (err) {
      this.$emit("update:modelValue", "");
      this.isDataValidate = true;
    }
  }

  // Drag File
  onSubmitDrag(e: any) {
    e.preventDefault();
    try {
      if (e.dataTransfer.files.length > 0) {
        const dragFile = e.dataTransfer.files;
        const typeDrag =
          dragFile && dragFile[0].name && dragFile[0].name.split(".").pop();

        if (this.validateDraggable(dragFile, typeDrag, "csv"))
          return this.onUploadCsv(dragFile[0]);
        else if (this.validateDraggable(dragFile, typeDrag,"xlsx"))
          return this.onUploadExcel(dragFile[0]);
        else if (this.validateDraggable(dragFile, typeDrag,"pdf"))
          return this.onUploadPDFDocument(dragFile[0]);
        else this.setDefault();
      } else this.setDefault();
    } catch (err) {
      this.setDefault();
    }
  }

  validateDraggable(dragFile: any, typeDrag: any, type: string) {
    return this.props.draggable.includes(type) && dragFile && typeDrag === type;
  }

  setDefault() {
    this.$emit("update:modelValue", "");
    this.$emit("update-filename");
    this.$refs.file.value = "";
    this.fileName = "";
    this.errorColumnMessage = "";
    this.isDataValidate = false;
    this.loadingUpload = false;
    this.isDragFile = false;
  }

  // Ellipsis String
  ellipsisString(value: string) {
    return ellipsisString(value, this.props.longName);
  }

  onUploadImage(file: any) {
    const type = file.name.split(".").pop();
    if (type === "jpg" || type === "jpeg" || type === "png") {
      if (file.size <= 1024 * 1024 * this.props.maxSize) this.setValue(file);
      else this.isDataValidate = true;
    } else this.isDataValidate = true;
    
    this.$emit("error", this.isDataValidate)
  }

  maxRowsData(maxRows: any) {
    if (this.props.archiveType === "cargo-config") {
      return this.formatMaxRows(maxRows - 2);
    }
    return this.formatMaxRows(maxRows);
  }
}
</script>
