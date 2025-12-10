import { OptionsClass } from "@/domain/entities/MainApp";

export const getProductList = jest.fn();
export const setFirstPage = jest.fn();
export const selectStatusAction = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const getDetailProduct = jest.fn();
export const _onEditProduct = jest.fn();
export const setDescription = jest.fn();
export const setRoute = jest.fn();
export const setOpenModal = jest.fn();
export const _onAddProduct = jest.fn();
export const searchProduct = jest.fn();
export const fetchProductApi = jest.fn();
export const getProductSenderList = jest.fn();
export const setProductSenderList = jest.fn();

jest.mock("@/app/ui/controllers/ProductController", () => ({
  ProductController: {
    getProductList: () => getProductList(),
    setFirstPage: () => setFirstPage(),
    selectStatusAction: () => selectStatusAction(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    getDetailProduct: () => getDetailProduct(),
    _onEditProduct: () => _onEditProduct(),
    setDescription: () => setDescription(),
    setRoute: () => setRoute(),
    setOpenModal: () => setOpenModal(),
    _onAddProduct: () => _onAddProduct(),
    searchProduct: () => searchProduct(),
    fetchProductApi: () => fetchProductApi(),
    getProductSenderList: () => getProductSenderList(),
    setProductSenderList: () => setProductSenderList(),
    productSenderList: [] as Array<OptionsClass>,
    isLoading: false,
    productData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 1,
          name: "MOCK",
          eCargoProduct: "MOCK",
          description: "MOCK",
          status: "MOCK",
          createdBy: 1,
          updatedBy: 1,
          createdAt: "MOCK",
          updateAt: "MOCK"
        }
      ]
    },
    productDetail: {
      id: 1,
      name: "MOCK",
      eCargoProduct: "MOCK",
      description: "MOCK",
      status: "MOCK",
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdAt: "MOCK",
      updateAt: "MOCK"
    },
    description: "",
    eCargoProductDefault: [{ name: "REGULAR", value: "REGULAR" }]
  }
}));
