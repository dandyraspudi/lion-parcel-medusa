/* eslint-disable @typescript-eslint/camelcase */
import { SLAFullfilled } from "@/app/ui/controllers/modules/booking-stt";

test("sla fullfilled", () => {
  expect(SLAFullfilled({
    product: "regpack",
    originCity: "cgk",
    destinationCity: "slm",
    originDistrict: "kbm",
    destinationDistrict: "mln"
  })).toBe('mln');
});

