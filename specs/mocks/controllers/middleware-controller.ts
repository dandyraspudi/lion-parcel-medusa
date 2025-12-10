export const getListMiddleware = jest.fn()
export const createMiddleware = jest.fn()
export const getDetailMiddleware = jest.fn()

jest.mock("@/app/ui/controllers/MiddlewareController", () => ({
    PosController: {
        getListMiddleware: () => getListMiddleware(),
        createMiddleware: () => createMiddleware(),
        getDetailMiddleware: () => getDetailMiddleware()
    }
}));
