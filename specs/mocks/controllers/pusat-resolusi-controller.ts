import {
  PusatResolusiCommentData,
  PusatResolusiThreadData,
} from "@/domain/entities/PusatResolusi";

export const getPusatResolusiStatus = jest.fn();
export const getCategories = jest.fn();
export const getPusatResolusiList = jest.fn();
export const checkValidationStatus = jest.fn();
export const createPusatResolusi = jest.fn();
export const getDetailPusatResolusi = jest.fn();
export const getDetailForumPusatResolusi = jest.fn();
export const createForumPusatResolusi = jest.fn();

jest.mock("@/app/ui/controllers/PusatResolusiController", () => ({
  PusatResolusiController: {
    loading: false,
    error: "",
    pusatResolusiDetailData: [
      {
        salesForId: "SF/257834/POS/7354700478",
        sttNo: "99LP8213756790290",
        title: "Pengajuan Pengembalian Barang dan Dana",
        message:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        posName: "POS Pal Merah",
        createdAt: "2023-01-24T04:40:20.275Z",
        createdBy: "Fuad Rifki",
        updatedAt: "2023-01-24T04:40:20.275Z",
        updatedBy: "Rifki Fuad",
        status: "in-handling",
        isRead: false,
        attachmentImage: [
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
        ],
        attachmentFile: [
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
        ],
      },
      {
        salesForId: "SF/057812/POS/7154700456",
        sttNo: "99LP4808742379818",
        title: "Pengajuan Pengembalian Barang dan Dana",
        message:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        posName: "POS Pal Merah",
        createdAt: "2023-01-24T04:40:20.275Z",
        createdBy: "Fuad Rifki",
        updatedAt: "2023-01-24T04:40:20.275Z",
        updatedBy: "Rifki Fuad",
        status: "not-responded-yet",
        isRead: true,
        attachmentImage: [
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
        ],
        attachmentFile: [
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
        ],
      },
      {
        salesForId: "SF/257834/POS/7354700478",
        sttNo: "99LP8213756790290",
        title: "Pengajuan Pengembalian Barang dan Dana",
        message:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        posName: "POS Pal Merah",
        createdAt: "2023-01-24T04:40:20.275Z",
        createdBy: "Fuad Rifki",
        updatedAt: "2023-01-24T04:40:20.275Z",
        updatedBy: "Rifki Fuad",
        status: "in-handling",
        isRead: false,
        attachmentImage: [
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
        ],
        attachmentFile: [
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
        ],
      },
      {
        salesForId: "SF/157823/POS/7254700467",
        sttNo: "99LP432566315242",
        title: "Pengajuan Pengembalian Barang dan Dana",
        message:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        posName: "POS Pal Merah",
        createdAt: "2023-01-24T04:40:20.275Z",
        createdBy: "Fuad Rifki",
        updatedAt: "2023-01-24T04:40:20.275Z",
        updatedBy: "Rifki Fuad",
        status: "done",
        isRead: true,
        attachmentImage: [
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
          "https://foto.wartaekonomi.co.id/files/arsip_foto_2019_07_27/pt_lion_express_lion_parcel_151850_big.webp",
          "http://www.harnas.co/files/images/760420/2020/05/22/tips-aman-dan-nyaman-kirimkan-paket-di-masa-pandemi.jpg",
        ],
        attachmentFile: [
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
          {
            name: "dummyDummyDummyDummy.pdf",
            url:
              "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          },
        ],
      },
    ],
    form: {
      stt: { sttNo: "" },
      category: "",
      description: "",
      attachmentImage: [],
      attachmentFile: [],
    },
    resetForm: () => jest.fn(),
    thread : new PusatResolusiThreadData(),
    dummyThreads: Array(10)
      .fill("")
      .map((_, index) => {
        const random = Math.random() > 0.5;
        return new PusatResolusiThreadData({
          id: index,
          actorName: random ? "POS AMBON - PT. MATRAS" : "Silvia Anwar",
          actorType: random ? "partner" : "admin",
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus ipsa nisi doloribus maiores modi quidem dignissimos debitis corrupti perferendis odit?${index}`,
          attachmentImage: Array(5).fill(
            "https://media-cldnry.s-nbcnews.com/image/upload/newscms/2020_13/1551179/package-delivery-safety-today-main-200323.jpg"
          ),
          attachmentFile: [
            {
              name: "fileUpload_filename.pdf",
              url: "http://pii.or.id/uploads/dummies.pdf",
            },
          ],
          comments: Array(10)
            .fill("")
            .map((__, index) => {
              const random = Math.random() > 0.5;
              return new PusatResolusiCommentData({
                id: index,
                actorName: random ? "POS AMBON - PT. MATRAS" : "Silvia Anwar",
                actorType: random ? "partner" : "admin",
                createdAt: new Date().toISOString(),
                text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus ipsa nisi doloribus maiores modi quidem dignissimos debitis corrupti perferendis odit?${index}`,
              });
            }),
          createdAt: new Date().toISOString(),
        });
      }),
    getPusatResolusiStatus: () => getPusatResolusiStatus(),
    getCategories: () => getCategories(),
    getPusatResolusiList: () => getPusatResolusiList(),
    checkValidationStatus: () => checkValidationStatus(),
    createPusatResolusi: () => createPusatResolusi(),
    getDetailPusatResolusi: () => getDetailPusatResolusi(),
    getDetailForumPusatResolusi: () => getDetailForumPusatResolusi(),
    createForumPusatResolusi: () => createForumPusatResolusi()
  },
}));
