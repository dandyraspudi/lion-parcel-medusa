export class TabsData {
  value = "";
  title = "";
  constructor(fields?: Partial<TabsData>) {
    Object.assign(this, fields);
  }
}
