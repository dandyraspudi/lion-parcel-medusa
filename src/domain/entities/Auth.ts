import { STATUS, STATUS_KEY } from "@/app/ui/views/login/constants";

export class AuthEntities {
  token = "";
  type = "";
  expiredAt = "";
  constructor(fields?: Partial<AuthEntities>) {
    Object.assign(this, fields);
  }
}

export class DeviceAuthEntities {
  needApproval = false as boolean;
  approval = new AuthEntities();
  login = new AuthEntities();
  pairingCode = "";
  constructor(fields?: Partial<DeviceAuthEntities>) {
    Object.assign(this, fields);
  }
}

export class DeviceAuthCheckApprovalEntities {
  status = "" as typeof STATUS[STATUS_KEY];
  masterPhoneNumber = "" as string;
  login = new AuthEntities();
  device = {token: ""};
  constructor(fields?: Partial<DeviceAuthCheckApprovalEntities>) {
    Object.assign(this, fields);
  }
}

export class TokenVerificationAccountEntities {
  token = "";
  emailUser = "";
  phoneUser = "";
  emailPartnerClient = "";
  phoneNumberPartnerClient = "";
  password = "";
  action = "";
  constructor(fields?: Partial<TokenVerificationAccountEntities>) {
    Object.assign(this, fields);
  }
}

export class Credential {
  username = "";
  email = "";
  password = ""
  constructor(fields?: Partial<Credential>) {
    Object.assign(this, fields);
  }
}
