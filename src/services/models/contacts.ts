export class PhoneNumber {
  public phoneNumber: string = "";
  public description: string = "";
  public extension: string = "";
  public type: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.phoneNumber = sourceObject["phoneNumber"] || "";
      this.description = sourceObject["description"] || "";
      this.extension = sourceObject["extension"] || "";
      this.type = sourceObject["type"] || "";
    }
  }
}

export class EmailAddress {
  public emailAddress: string = "";
  public description: string = "";

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.emailAddress = sourceObject["emailAddress"] || "";
      this.description = sourceObject["description"] || "";
    }
  }
}

export class Contacts {
  public phoneNumbers: PhoneNumber[] = [];
  public emailAddresses: EmailAddress[] = [];

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      if (sourceObject["phoneNumbers"]) {
        this.phoneNumbers = sourceObject["phoneNumbers"].map(
          (phone: Record<string, any>) => new PhoneNumber(phone),
        );
      }
      if (sourceObject["emailAddresses"]) {
        this.emailAddresses = sourceObject["emailAddresses"].map(
          (email: Record<string, any>) => new EmailAddress(email),
        );
      }
    }
  }
}
