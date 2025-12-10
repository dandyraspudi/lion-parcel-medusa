export const getBannerList = jest.fn()

jest.mock("@/app/ui/controllers/BannerController", () => ({
    BannerController: {
        getBannerList: () => getBannerList()
    }
}))