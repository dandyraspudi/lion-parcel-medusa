import { gtmCargoData } from "@/app/ui/views/cargo/modules/gtm";
import {
  cargoRect,
  cargoTypeData,
  productRect,
} from "@/app/ui/views/cargo/modules/cargo-module";

describe("Test Cargo Gtm Modules & cargo module", () => {
  it("should test gtm train", () => {
    gtmCargoData({ type: "" });
    expect(
      gtmCargoData({
        type: "train",
      }).type.eventName
    ).toBe("cargo_type_train");
  });

  it("should test gtm ship", () => {
    expect(
      gtmCargoData({
        type: "ship",
      }).type.eventName
    ).toBe("cargo_type_ship");
  });

  it("should test cargo rect", () => {
    expect(cargoRect("")).toBe(0);
    expect(cargoRect("ship")).toBe(25);
    expect(cargoRect("train")).toBe(27);
    expect(cargoRect("plane")).toBe(29);
  });

  it("should test product rect", () => {
    expect(productRect("")).toBe(0);
    expect(productRect("REGULAR")).toBe(18);
    expect(productRect("EXPRESS")).toBe(18);
  });

  it("should test cargo type data", () => {
    expect(cargoTypeData("").icon).toBe("");
    expect(cargoTypeData("ship").icon).toBe("ship");
    expect(cargoTypeData("train").icon).toBe("cargo-train");
    expect(cargoTypeData("plane").icon).toBe("cargo-plane");
  });
});
