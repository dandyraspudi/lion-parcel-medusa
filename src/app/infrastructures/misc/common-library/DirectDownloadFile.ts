const directDownloadFile = (url: string, fileName = "") => {
  const anchor = document.createElement("a");
  anchor.style.display = "none";
  anchor.href = url;
  if (fileName) anchor.setAttribute("download", fileName);
  anchor.rel = "noopener";
  anchor.target = "_blank";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
};
export default directDownloadFile;
