import { OptionsClass } from "@/domain/entities/MainApp";

export const LOCATION_AREA: OptionsClass[] = [
  new OptionsClass({ name: "STI", value: "STI" }),
  new OptionsClass({ name: "BAGGING", value: "BAGGING" }),
  new OptionsClass({ name: "CARGO", value: "CARGO" }),
  new OptionsClass({ name: "STI-DEST", value: "STI-DEST" }),
  new OptionsClass({ name: "DEL", value: "DEL" }),
  new OptionsClass({ name: "DEX/CODREJ", value: "DEX/CODREJ" }),
  new OptionsClass({ name: "TRANSIT", value: "TRANSIT" }),
  new OptionsClass({ name: "Lainnya", value: "OTHERS" })
];
