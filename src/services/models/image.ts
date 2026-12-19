export class Image {
  public credit: string = "";
  public title: string = "";
  public altText: string = "";
  public caption: string = "";
  public url: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.credit = sourceObject["credit"] || "";
      this.title = sourceObject["title"] || "";
      this.altText = sourceObject["altText"] || "";
      this.caption = sourceObject["caption"] || "";
      this.url = sourceObject["url"] || "";
    }
  }
}
