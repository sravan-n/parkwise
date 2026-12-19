export class Alert {
  public id: string = "";
  public url: string = "";
  public title: string = "";
  public parkCode: string = "";
  public description: string = "";
  public category: string = "";
  public lastIndexedDate: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.id = sourceObject["id"] || "";
      this.url = sourceObject["url"] || "";
      this.title = sourceObject["title"] || "";
      this.parkCode = sourceObject["parkCode"] || "";
      this.description = sourceObject["description"] || "";
      this.category = sourceObject["category"] || "";
      this.lastIndexedDate = sourceObject["lastIndexedDate"] || "";
    }
  }
}
