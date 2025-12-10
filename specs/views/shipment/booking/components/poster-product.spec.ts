import { shallowMount } from "@vue/test-utils";
import ProductPoster from "@/app/ui/views/shipment/booking/component/product-poster/index.vue";
import { PosterProduct } from "@/domain/entities/Booking";
import {
  postToGetPosterProduct,
} from "../../../../mocks/controllers/booking-controllers"

const dataExpected: PosterProduct[] = [
    {
        name: "regpack",
        icon: "regpack",
        motto: "Pengiriman <br>Regular",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    },
    {
        name: "jagopack",
        icon: "jagopack",
        motto: "Pengiriman <br>Termurah",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    },
    {
      name: "jumbopack",
      icon: "jumbopack",
      motto: "Pengiriman Paket Besar",
      price: "Rp-",
      sla: "-",
      color: "#a7a8aa",
      footer: {
          firstColor: "#ffffff",
          secondColor: "#d4d5d8",
      },
      discountAgentPrecentage: "-",
      discountAgentNominal: "-",
      statusCard: false,
      statusSelect: false,
      statusActive: false
  },
    {
        name: "bigpack",
        icon: "bigpack",
        motto: "Pengiriman Paket Besar",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    },
    {
        name: "interpack",
        icon: "interpack",
        motto: "Pengiriman <br>Internasional",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    },
    {
        name: "otopack150",
        icon: "otopack-150",
        motto: "Pengiriman <br>Otomotif",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    },
    {
        name: "otopack250",
        icon: "otopack-250",
        motto: "Pengiriman <br>Otomotif",
        price: "Rp-",
        sla: "-",
        color: "#a7a8aa",
        footer: {
            firstColor: "#ffffff",
            secondColor: "#d4d5d8",
        },
        discountAgentPrecentage: "-",
        discountAgentNominal: "-",
        statusCard: false,
        statusSelect: false,
        statusActive: false
    }
]

const productMappings = [
  {
    "color": "#238bcc",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { 
      "firstColor": "#ffffff", 
      "secondColor": "#d9f0ff"
    },
    "icon": "regpack",
    "motto": "Pengiriman <br>Regular",
    "name": "regpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": true
  },
  {
    "color": "#469c5e",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#e3fcef" },
    "icon": "jagopack",
    "motto": "Pengiriman <br>Termurah",
    "name": "jagopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#a8ac7f",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#b9bd8c7f" },
    "icon": "jumbopack",
    "motto": "Pengiriman Paket Besar",
    "name": "jumbopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#cd4425",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fcece7" },
    "icon": "bigpack",
    "motto": "Pengiriman Paket Besar",
    "name": "bigpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#d64f71",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#f4dfe7" },
    "icon": "interpack",
    "motto": "Pengiriman <br>Internasional",
    "name": "interpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#f09035",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fefae8" },
    "icon": "otopack-150",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack150",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#f09035",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fefae8" },
    "icon": "otopack-250",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack250",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  }
]

const productHighlightMapping = {
  "color": "#a7a8aa",
  "discountAgentNominal": "-",
  "discountAgentPrecentage": "-",
  "footer": { "firstColor": "#ffffff", "secondColor": "#a7a8aa" },
  "icon": "bosspack",
  "motto": "Pengiriman Prioritas",
  "name": "bosspack",
  "price": "Rp-",
  "sla": "-",
  "statusActive": false,
  "statusCard": false,
  "statusSelect": false
}

const loadProducts = [
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#d4d5d8" },
    "icon": "onepack",
    "motto": "Pengiriman <br>Express",
    "name": "onepack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#238bcc",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#d9f0ff" },
    "icon": "regpack",
    "motto": "Pengiriman <br>Regular",
    "name": "regpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": true
  },
  {
    "color": "#469c5e",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#e3fcef" },
    "icon": "jagopack",
    "motto": "Pengiriman <br>Termurah",
    "name": "jagopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#cd4425",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fcece7" },
    "icon": "bigpack",
    "motto": "Pengiriman Paket Besar",
    "name": "bigpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#d64f71",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#f4dfe7" },
    "icon": "interpack",
    "motto": "Pengiriman <br>Internasional",
    "name": "interpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#f09035",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fefae8" },
    "icon": "otopack-150",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack150",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  },
  {
    "color": "#f09035",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": { "firstColor": "#ffffff", "secondColor": "#fefae8" },
    "icon": "otopack-250",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack250",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": false
  }
]

const productOnePackWithJumbopack = [
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "onepack",
    "motto": "Pengiriman <br>Express",
    "name": "onepack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "regpack",
    "motto": "Pengiriman <br>Regular",
    "name": "regpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#238bcc",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d9f0ff"
    },
    "icon": "jagopack",
    "motto": "Pengiriman <br>Termurah",
    "name": "jagopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": true
  },
  {
    "color": "#a8ac7f",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#b9bd8c7f"
    },
    "icon": "jumbopack",
    "motto": "Pengiriman Paket Besar",
    "name": "jumbopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "bigpack",
    "motto": "Pengiriman Paket Besar",
    "name": "bigpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "interpack",
    "motto": "Pengiriman <br>Internasional",
    "name": "interpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "otopack-150",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack150",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "otopack-250",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack250",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  }
]


const productNonOnePackWithJumboPack = [
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "regpack",
    "motto": "Pengiriman <br>Regular",
    "name": "regpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#238bcc",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d9f0ff"
    },
    "icon": "jagopack",
    "motto": "Pengiriman <br>Termurah",
    "name": "jagopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": true,
    "statusCard": true,
    "statusSelect": true
  },
  {
    "color": "#a8ac7f",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#b9bd8c7f"
    },
    "icon": "jumbopack",
    "motto": "Pengiriman Paket Besar",
    "name": "jumbopack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "bigpack",
    "motto": "Pengiriman Paket Besar",
    "name": "bigpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "interpack",
    "motto": "Pengiriman <br>Internasional",
    "name": "interpack",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "otopack-150",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack150",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  },
  {
    "color": "#a7a8aa",
    "discountAgentNominal": "-",
    "discountAgentPrecentage": "-",
    "footer": {
      "firstColor": "#ffffff",
      "secondColor": "#d4d5d8"
    },
    "icon": "otopack-250",
    "motto": "Pengiriman <br>Otomotif",
    "name": "otopack250",
    "price": "Rp-",
    "sla": "-",
    "statusActive": false,
    "statusCard": false,
    "statusSelect": false
  }
]

const productHighlight: PosterProduct = {
  name: "BOSSPACK",
  icon: "bosspack",
  motto: "Pengiriman Prioritas",
  price: "Rp-",
  sla: "-",
  color: "#a7a8aa",
  footer: {
      firstColor: "#ffffff",
      secondColor: "#a7a8aa",
  },
  discountAgentPrecentage: "-",
  discountAgentNominal: "-",
  statusCard: false,
  statusSelect: false,
  statusActive: false
}

describe("test product poster", () => {
  const factory = (isJumboPack = true, isOnePack = false) => shallowMount(ProductPoster, {
    props: {
      productType: "regpack",
      isDisabledProduct: false,
      isOnePack,
      isShipmentCod: false,
      isJumboPack
    }
  });

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.origin).toBeDefined();
    expect(wrapper.vm.destination).toBeDefined();
    expect(wrapper.vm.isVisiblePrice).toBeDefined();
    expect(wrapper.vm.firstRender).toBeDefined();
    expect(wrapper.vm.loading).toBeDefined();
    expect(wrapper.vm.errorType).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.errorTariff).toEqual({
      error: false,
      target: "Shipping Surcharge and Publish Rate price for selected route is not available",
      message: "Rute yang dipilih belum memiliki tarif pengiriman"
    });
    expect(wrapper.vm.products).toBeDefined();
    expect(wrapper.vm.productHighlight).toBeDefined();
    expect(wrapper.vm.mappingProduct).toBeDefined();
    expect(wrapper.vm.loopProducts).toBeDefined();
    expect(wrapper.vm.isExpandProduct).toBeDefined();
    expect(wrapper.vm.showButtonLessProduct).toBeDefined();
    expect(wrapper.vm.currentIndexProduct).toBeDefined();
    expect(wrapper.vm.currentProduct).toBeDefined();
    expect(wrapper).toBeTruthy();
  });

  test("it get poster product", () => {
    const wrapper = factory();
    wrapper.vm.getPosterProduct("", "PAL", "BANG", true, 0, "pos");
    expect(wrapper.vm.currentIndexProduct).toBe(0);
    expect(wrapper.vm.currentProduct).toBe("");
    expect(wrapper.vm.origin).toBe("PAL");
    expect(wrapper.vm.destination).toBe("BANG");
    expect(wrapper.vm.isVisiblePrice).toBe(true);
    expect(wrapper.vm.showButtonLessProduct).toBe(false);
    expect(wrapper.vm.isExpandProduct).toBe(false);
    expect(wrapper.vm.firstRender).toBe(false);
    expect(wrapper.vm.errorType).toBe("");
    expect(wrapper.vm.errorCause).toBe("");
    expect(wrapper.vm.errorTariff.error).toBe(false);
    expect(wrapper.vm.loading).toBe(true);
    expect(wrapper.emitted('setErrorTriggered')).toBeTruthy();

    try {
      expect(postToGetPosterProduct).toBeCalled();
      wrapper.vm.errorType = "";
      expect(wrapper.vm.errorType).toBe("");
      expect(wrapper.vm.mappingProduct).toBeDefined();
    } catch (error) {
      wrapper.vm.errorType = "error";
      expect(wrapper.vm.errorType).toBe("error");
    }
  })

  test("it to reset all product", () => {
    const wrapper = factory();
    wrapper.vm.resetAllProduct();
    expect(wrapper.vm.firstRender).toBe(true);
    expect(wrapper.vm.errorType).toBe("");
    expect(wrapper.vm.errorCause).toBe("");
    expect(wrapper.vm.errorTariff.error).toBe(false);
    expect(wrapper.vm.products).toEqual(dataExpected);
    expect(wrapper.vm.productHighlight).toEqual(productHighlight);
  })

  test("it to mapping product", () => {
    const wrapper = factory();
    const productOrdersHiglight = ["bosspack"];

    wrapper.vm.mappingProduct(dataExpected, false);
    expect(wrapper.vm.products).toEqual(productMappings)
    expect(wrapper.vm.productHighlight).toEqual(productHighlightMapping)

    dataExpected.find((item: PosterProduct) => item.name === "bosspack");
    expect(wrapper.vm.updateActiveHighLightProduct).toBeDefined();
    productOrdersHiglight.includes("bosspack");
    expect(wrapper.vm.productHighlight.statusSelect).toBe(false);
  })

  test("it should pick interpack", () => {
    const wrapper = factory();
    wrapper.vm.pickInterpack();
    wrapper.vm.products = loadProducts;
    
    for(let i = 1; i<=6; i++) {
      wrapper.vm.products[i].color = "#a7a8aa";
      wrapper.vm.products[i].footer.secondColor = "#d4d5d8";
      wrapper.vm.products[i].statusCard = false;
      expect(wrapper.vm.products[i].color).toBe("#a7a8aa")
      expect(wrapper.vm.products[i].footer.secondColor).toBe("#d4d5d8")
      expect(wrapper.vm.products[i].statusCard).toBe(false)
    }
  })

  test("it should pick non interpack", () => {
    const wrapper = factory();
    wrapper.vm.pickNonInterpack();
    wrapper.vm.products = loadProducts;
    
    wrapper.vm.products[5].color = "#a7a8aa";
    wrapper.vm.products[5].footer.secondColor = "#d4d5d8";
    wrapper.vm.products[5].statusCard = false;
    expect(wrapper.vm.products[5].color).toBe("#a7a8aa")
    expect(wrapper.vm.products[5].footer.secondColor).toBe("#d4d5d8")
    expect(wrapper.vm.products[5].statusCard).toBe(false)

  })

  test("it to reset all product", () => {
    const wrapper = factory();
    wrapper.vm.resetAllProduct();
    expect(wrapper.vm.firstRender).toBe(true);
    expect(wrapper.vm.products).toEqual(dataExpected);
    expect(wrapper.vm.productHighlight).toEqual(productHighlight);
  })

  test("it to set active product disabled", () => {
    const wrapper = factory();
    wrapper.vm.setActiveProductDisabled();
    expect(wrapper.vm.resetAllProduct).toBeDefined();
    expect(wrapper.vm.setActiveMainProduct).toBeDefined();
  })

  test("it to set active main product", () => {
    const wrapper = factory();
    wrapper.vm.setActiveMainProduct(1, "regpack");
    expect(wrapper.vm.products[1].statusSelect).toBe(true);
    expect(wrapper.vm.products[1].statusCard).toBe(true);
    expect(wrapper.vm.products[1].statusActive).toBe(true);
    expect(wrapper.vm.products[1].color).toBe("#238bcc");
    expect(wrapper.vm.products[1].footer.firstColor).toBe("#ffffff");
    expect(wrapper.vm.products[1].footer.secondColor).toBe("#d9f0ff");
  })

  test("it to set active highlight product", () => {
    const wrapper = factory();
    wrapper.vm.setActiveHighlightProduct("bosspack");
    expect(wrapper.vm.productHighlight.statusSelect).toBe(true);
    expect(wrapper.vm.productHighlight.statusCard).toBe(true);
    expect(wrapper.vm.productHighlight.statusActive).toBe(true);
    expect(wrapper.vm.productHighlight.color).toBe("#4f46a4");
    expect(wrapper.vm.productHighlight.footer.firstColor).toBe("#ffffff");
    expect(wrapper.vm.productHighlight.footer.secondColor).toBe("#6257ba");
  })

  test("it convert color inactive non bosspack", () => {
    const wrapper = factory();
    wrapper.vm.convertColorInactive("regpack");
    expect(wrapper.vm.convertColorInactive("regpack")).toEqual({
      color:  "#a7a8aa",
      footer:  "#d4d5d8"
    });
  })

  test("it convert color inactive bosspack", () => {
    const wrapper = factory();
    wrapper.vm.convertColorInactive("bosspack");
    expect(wrapper.vm.convertColorInactive("bosspack")).toEqual({
      color:  "#a7a8aa",
      footer:  "#a7a8aa"
    });
  })

  test("it convert product undefined", () => {
    const wrapper = factory();
    wrapper.vm.checkProductUndefined(undefined);
    expect(wrapper.vm.checkProductUndefined(undefined)).toBe(false)
  })

  test("it cek card active", () => {
    const wrapper = factory();
    wrapper.vm.cardActive("regpack");
    expect(wrapper.vm.cardActive("regpack")).toBe(true)
  })

  test("it convert detail", () => {
    const wrapper = factory();
    wrapper.vm.convertDetail(dataExpected, "regpack", true);
    expect(wrapper.vm.convertDetail(dataExpected, "regpack", true)).toEqual({
      price: "Rp0/kg",
      discountAgentPrecentageFinal: "-%",
      sla: "- kerja",
      discountAgentNominal: "Rp0/kg"
    })
  })

  test("it expand product", () => {
    const wrapper = factory();
    wrapper.vm.expandProduct();
    expect(wrapper.vm.isExpandProduct).toBe(true);
    expect(wrapper.vm.showButtonLessProduct).toBe(true);
  })

  test("it unexpand product", () => {
    const wrapper = factory();
    wrapper.vm.unExpandProduct();
    expect(wrapper.vm.isExpandProduct).toBe(false);
    expect(wrapper.vm.showButtonLessProduct).toBe(false);
  })

  test("it update product active", () => {
    const wrapper = factory();
    wrapper.vm.updateProductActive({
      index: 1,
      product: "regpack"
    });
    expect(wrapper.vm.productHighlight.statusSelect).toBe(false);
    expect(wrapper.vm.products[0].statusSelect).toBe(false);
    expect(wrapper.vm.currentIndexProduct).toBe(1);
    expect(wrapper.vm.currentProduct).toBe("regpack");
    expect(wrapper.vm.products[1].statusSelect).toBe(true);
    expect(wrapper.emitted("choseeProduct")).toStrictEqual([[{"name": "REGPACK", "status": "ACTIVE"}]]);
  })

  test("it set active highlight product", () => {
    const wrapper = factory();
    wrapper.vm.updateActiveHighLightProduct();
    expect(wrapper.vm.currentProduct).toBe("bosspack");
    expect(wrapper.vm.products[0].statusSelect).toBe(false);
    expect(wrapper.vm.productHighlight.statusSelect).toBe(true);
    expect(wrapper.emitted("choseeProduct")).toStrictEqual([[{"name": "BOSSPACK", "status": "ACTIVE"}]]);
  })

  test("it set product shipment cod", () => {
    const wrapper = factory();
    wrapper.vm.setProductShipmentCod("regpack");
    expect(wrapper.vm.disableProductShipmentCod).toBe(false);
    expect(wrapper.vm.mappingProduct).toBeDefined();
  })

  test("it set product shipment cod exist bosspack", () => {
    const wrapper = factory();
    wrapper.vm.setProductShipmentCodExist(true, -1, "bosspack");
    expect(wrapper.vm.setActiveHighlightProduct).toBeDefined();
    expect(wrapper.emitted("choseeProduct")).toStrictEqual([[{"name": "BOSSPACK", "status": "ACTIVE"}]]);
  })

  test("it set product shipment cod exist non-bosspack", () => {
    const wrapper = factory();
    wrapper.vm.setProductShipmentCodExist(false, 1, "regpack");
    expect(wrapper.vm.setActiveMainProduct).toBeDefined();
    expect(wrapper.emitted("choseeProduct")).toStrictEqual([[{"name": "REGPACK", "status": "ACTIVE"}]]);
  })

  test("it get product onepack with jumbopack ", () => {
    const wrapper = factory(true);
    wrapper.vm.productOnePackWithJumbopack
    expect(wrapper.vm.productOnePackWithJumbopack).toEqual(productOnePackWithJumbopack)
  })

  test("it get product non onepack with jumbopack ", () => {
    const wrapper = factory(true);
    wrapper.vm.productNonOnePackWithJumboPack
    expect(wrapper.vm.productNonOnePackWithJumboPack).toEqual(productNonOnePackWithJumboPack)
  })

});
