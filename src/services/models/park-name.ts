/** Just the name and code of a park, enough for search. */
export class ParkName {
  public parkName: string = "";
  public parkCode: string = "";

  constructor(sourceObject?: Record<string, unknown>) {
    if (sourceObject) {
      this.parkName =
        (sourceObject["fullName"] as string) ||
        (sourceObject["name"] as string) ||
        "";
      this.parkCode = (sourceObject["parkCode"] as string) || "";
    }
  }
}
