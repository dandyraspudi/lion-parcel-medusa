import { promoPrefix, prefixDisableDimension, volumeWeightForProduct } from "@/app/ui/views/shipment/booking/booking-utils";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import * as Rox from "rox-browser";

test("test shipment prefix payload", () => {
    FlagsMedusa.all_prefix_shipments = new Rox.RoxString("AP")
    expect(promoPrefix("APXXXX")).toBe("AP");
});

test("test shipment prefix disable dimension", () => {
    FlagsMedusa.prefix_shipment_dimension_disable = new Rox.RoxString("AP")
    expect(prefixDisableDimension("APXXXX")).toBe(true);
});

test("it should return volume product", () => {
    FlagsMedusa.config_volumetric_by_product = new Rox.RoxString(`{"LANDPACK": 4000, "OTOPACK150": 4000, "OTOPACK250": 4000, "BIGPACK": 4000, "INTERPACK": 5000}`)
    expect(volumeWeightForProduct("REGPACK")).toBe(6000);
})