import * as XLSX from "xlsx";

async function downloadExcel(blob: Blob, fileName: string) {
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });
    XLSX.writeFile(workbook, fileName);
  } catch (err) {
    console.error("Gagal download excel:", err);
  }
}

export default downloadExcel;
