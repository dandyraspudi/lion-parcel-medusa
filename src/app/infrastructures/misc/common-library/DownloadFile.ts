import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { getToken } from "@/app/infrastructures/misc/Cookies";
import parsingLinkGcpToAws from "@/app/infrastructures/misc/common-library/ParsingLinkGcpToAws";

const saveBlob = (blob: Blob, filenameWithExt: string) => {
  // IE/Edge legacy support
  const nav: any = window.navigator;
  if (nav && typeof nav.msSaveOrOpenBlob === "function") {
    nav.msSaveOrOpenBlob(blob, filenameWithExt);
    return;
  }

  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.style.display = "none";
  anchor.href = url;
  anchor.setAttribute("download", filenameWithExt);
  // Some browsers (Safari) are picky unless element is in the DOM
  anchor.rel = "noopener";
  anchor.target = "_blank";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  // Revoke after a tick to avoid Safari race conditions
  setTimeout(() => window.URL.revokeObjectURL(url), 1000);
};

const downloadFile = (
  url: string,
  filename: string,
  extension: string,
  isAuth?: boolean,
  timeout = 60000,
  method?: string,
  payload?: any,
  withJsonContentType?: boolean
): any => {
  MainAppController.showLoading();
  const headers = new Headers();
  const auth = {
    token: `Bearer ${getToken()}`,
    baseUrl: process.env.VUE_APP_GENESIS_API_URL
  };
  headers.append("authorization", auth.token);

  if (withJsonContentType) {
    headers.append("Content-Type", "application/json");
  }

  // https://stackoverflow.com/questions/46946380/fetch-api-request-timeout
  return new Promise<Blob>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject({ response: { status: 504 } });
    }, timeout);

    // call api
    const parsedUrl = parsingLinkGcpToAws(url);
    fetch(parsedUrl, {
      headers: isAuth ? headers : undefined,
      method: method ? method : undefined,
      body: payload ? JSON.stringify(payload) : undefined
    })
      .then(async (response: any) => {
        if (response.ok) {
          try {
            const blob = await response.blob();
            clearTimeout(timer);
            resolve(blob);
          } catch (e) {
            clearTimeout(timer);
            reject(e);
          }
        } else {
          let data: any = null;
          try {
            data = await response.json();
          } catch (_) {
            // ignore JSON parse errors
          }
          clearTimeout(timer);
          (response as any).data = data;
          reject({ response });
        }
      })
      .catch((error: any) => {
        clearTimeout(timer);
        reject(error);
      });
  })
    .then((blob: Blob) => {
      const fullName = `${filename}${extension}`;
      saveBlob(blob, fullName);
    })
    .catch((error: any) => {
      console.log("There has been a problem with your fetch operation:", error);
      throw error;
    })
    .finally(() => {
      MainAppController.closeLoading();
    });
};
export default downloadFile;
