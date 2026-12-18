export class Address {
  public postalCode: string = "";
  public city: string = "";
  public stateCode: string = "";
  public line1: string = "";
  public line2: string = "";
  public line3: string = "";
  public type: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.postalCode = sourceObject["postalCode"] || "";
      this.line1 = sourceObject["line1"] || "";
      this.city = sourceObject["city"] || "";
      this.stateCode = sourceObject["stateCode"] || "";
      this.line2 = sourceObject["line2"] || "";
      this.line3 = sourceObject["line3"] || "";
      this.type = sourceObject["type"] || "";
    }
  }
}
