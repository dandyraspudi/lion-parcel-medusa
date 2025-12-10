import {
  getProductList,
  setPrevPage,
  setNextPage,
  setFirstPage,
  selectStatusAction,
  getDetailProduct,
  _onEditProduct,
  setDescription,
  setRoute,
  setOpenModal,
  _onAddProduct,
  searchProduct
} from "../../../mocks/controllers/product-controller";
import ProductList from "@/app/ui/views/pricing/product/index.vue";
import ProductDetail from "@/app/ui/views/pricing/product/component/detail-product.vue";
import ProductEdit from "@/app/ui/views/pricing/product/component/edit.vue";
import ProductAdd from "@/app/ui/views/pricing/product/component/add.vue";
import { mount } from "@vue/test-utils";
describe("Product Management list page", () => {
  test("If mounted / created, call list product", () => {
    const wrapper = mount(ProductList);
    expect(getProductList).toBeCalled();
    expect(wrapper.text()).toContain("ID Produk");
  });
  test("action next or prev page", () => {
    const wrapper = mount(ProductList);
    // prev page
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
    // next page
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
    expect(getProductList).toBeCalled();
  });

  test("action select status", () => {
    const wrapper = mount(ProductList);
    wrapper.vm.onSelectStatus(
      wrapper.vm.statusData[1].name,
      wrapper.vm.statusData[1].value
    );
    expect(wrapper.vm.statusName).toEqual("Active");
    expect(wrapper.vm.statusValue).toEqual("active");
    expect(selectStatusAction).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });
});

describe("Product Management detail page", () => {
  test("If mounted / created, call detail product", () => {
    const wrapper = mount(ProductDetail);
    expect(getDetailProduct).toBeCalled();
    expect(wrapper.text()).toContain("Nama Tipe Produk");
  });
});

describe("Product Management edit page", () => {
  test("If mounted / created, call detail product", () => {
    const wrapper = mount(ProductEdit);
    expect(getDetailProduct).toBeCalled();
    expect(wrapper.text()).toContain("eCargo Product");
  });
  test("call edit product", () => {
    const wrapper = mount(ProductEdit);
    wrapper.vm._onEdit();
    expect(_onEditProduct).toBeCalled();
  });
  test("input edit product description", () => {
    const wrapper = mount(ProductEdit);
    wrapper.vm.inputDescription("test description product");
    expect(setDescription).toBeCalled();
  });
  test("set inactive/active product", () => {
    const wrapper = mount(ProductEdit);
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    expect(wrapper.vm.openSuccess).toBe(true);

    // on toggle
    wrapper.vm.onOpenRoute({ target: { value: "321312321" } });
    expect(wrapper.vm.openRoute).toBe(true);

    // off toggle
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBe(false);
  });
  test("set open modal save", () => {
    const wrapper = mount(ProductEdit);
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
  });
  test("handler close", () => {
    const wrapper = mount(ProductEdit);
    wrapper.vm.onOpenClosePage({ path: "/master-data/product/15" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
});

describe("Product Management add page", () => {
  test("call add product", () => {
    const wrapper = mount(ProductAdd);
    wrapper.vm._onCreate();
    expect(_onAddProduct).toBeCalled();
  });
  test("handler close", () => {
    const wrapper = mount(ProductAdd);
    wrapper.vm.onOpenClosePage({ path: "/master-data/product" });
    expect(wrapper.vm.newPath).toEqual("/master-data/product");
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("set open modal save", () => {
    const wrapper = mount(ProductAdd);
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
  });
  test("check name product", () => {
    const wrapper = mount(ProductAdd);
    wrapper.vm.validateName({ target: { value: "JAGOPACK" } });
    wrapper.vm.checkName("JAGOPACK");
    expect(searchProduct).toBeCalled();
    expect(wrapper.vm.name).toEqual("JAGOPACK");
  });
  test("set inactive/active product", () => {
    const wrapper = mount(ProductAdd);
    wrapper.vm.changeRoute();
    expect(wrapper.vm.openRoute).toBe(false);
    expect(wrapper.vm.isRoute).toBe(true);

    // on toggle
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBe(true);

    // off toggle
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBe(false);
  });
});
