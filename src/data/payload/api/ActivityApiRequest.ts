export class SendActivityApiRequest {
  before = "";
  after = "";

  constructor(fields?: Partial<SendActivityApiRequest>) {
    Object.assign(this, fields);
  }

  toJSON() {
    return JSON.stringify({
      before: this.before,
      after: this.after
    });
  }
}

