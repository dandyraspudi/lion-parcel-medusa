/* eslint-disable @typescript-eslint/camelcase */

import { AddDriverRequestInterface } from "@/data/payload/contracts/DriverRequest";

export class AddDriverRequest implements AddDriverRequestInterface {
  private readonly driverName: string;
  private readonly driverPhone: string;

  constructor(driverName: string, driverPhone: string) {
    this.driverName = driverName;
    this.driverPhone = driverPhone;
  }
  public toJSON(): string {
    return JSON.stringify({
      driver_name: this.driverName,
      driver_phone: this.driverPhone
    });
  }
}
