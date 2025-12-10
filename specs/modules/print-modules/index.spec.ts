import { isCodRetail } from "@/app/ui/modules/receipt-v2/module";

describe("print pdf module test", () => {
  it("should return is cod retail", () => {
    const isCod = isCodRetail("manual", "partner", "C1ABC", true);
    expect(isCod).toBe(true);
  });
});
