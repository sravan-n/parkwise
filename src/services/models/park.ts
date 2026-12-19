import { Address } from "./address";
import { Contacts } from "./contacts";
import { Image } from "./image";

export class Park {
  public id: string = "";
  public url: string = "";
  public fullName: string = "";
  public name: string = "";
  public designation: string = "";
  public parkCode: string = "";
  public description: string = "";
  public activities: string[] = [];
  public states: string = "";
  public directionsInfo: string = "";
  public directionsUrl: string = "";
  public operatingHours: unknown[] = []; // ToDo
  public addresses: Address[] = [];
  public contacts: Contacts = new Contacts();
  public images: Image[] = [];
  public weatherInfo: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.id = sourceObject["id"] || "";
      this.parkCode = sourceObject["parkCode"] || "";
      this.fullName = sourceObject["fullName"] || "";
      this.name = sourceObject["name"] || "";
      this.designation = sourceObject["designation"] || "";
      this.description = sourceObject["description"] || "";
      this.states = sourceObject["states"] || "";
      this.url = sourceObject["url"] || "";
      this.directionsInfo = sourceObject["directionsInfo"] || "";
      this.directionsUrl = sourceObject["directionsUrl"] || "";
      this.weatherInfo = sourceObject["weatherInfo"] || "";
      if (sourceObject["activities"]) {
        this.activities = sourceObject["activities"].map(
          (activity: { id: string | number; name: string }) => activity.name,
        );
      }
      if (sourceObject["addresses"]) {
        this.addresses = sourceObject["addresses"].map(
          (address: Record<string, any>) => new Address(address),
        );
      }
      this.contacts = new Contacts(sourceObject["contacts"]);
      if (sourceObject["images"]) {
        this.images = sourceObject["images"].map(
          (image: Record<string, any>) => new Image(image),
        );
      }
    }
  }
}
