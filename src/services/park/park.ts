export class Park {
  public id: string = "";
  public parkCode: string = "";
  public fullName: string = "";
  public name: string = "";
  public designation: string = "";
  public description: string = "";
  public states: string = "";
  public latLong: string = "";
  public latitude: string = "";
  public longitude: string = "";
  public url: string = "";
  public directionsInfo: string = "";
  public directionsUrl: string = "";
  public weatherInfo: string = "";
  public relevanceScore: number = 0;
  public superintendentName: string = "";
  public pressEmail: string = "";
  public activities: unknown[] = [];
  public topics: unknown[] = [];
  public addresses: unknown[] = [];
  public contacts: unknown = null;
  public entranceFees: unknown[] = [];
  public entrancePasses: unknown[] = [];
  public fees: unknown[] = [];
  public images: unknown[] = [];
  public multimedia: unknown[] = [];
  public operatingHours: unknown[] = [];
  public featuredHours: unknown[] = [];

  constructor(sourceObject?: Record<string, any>) {
    if (sourceObject) {
      this.id = sourceObject['id'] || '';
      this.parkCode = sourceObject['parkCode'] || '';
      this.fullName = sourceObject['fullName'] || '';
      this.name = sourceObject['name'] || '';
      this.designation = sourceObject['designation'] || '';
      this.description = sourceObject['description'] || '';
      this.states = sourceObject['states'] || '';
      this.latLong = sourceObject['latLong'] || '';
      this.latitude = sourceObject['latitude'] || '';
      this.longitude = sourceObject['longitude'] || '';
      this.url = sourceObject['url'] || '';
      this.directionsInfo = sourceObject['directionsInfo'] || '';
      this.directionsUrl = sourceObject['directionsUrl'] || '';
      this.weatherInfo = sourceObject['weatherInfo'] || '';
      this.relevanceScore = Number(sourceObject['relevanceScore'] || 0);
      this.superintendentName = sourceObject['superintendentName'] || '';
      this.pressEmail = sourceObject['pressEmail'] || '';
      this.activities = sourceObject['activities'] || [];
      this.topics = sourceObject['topics'] || [];
      this.addresses = sourceObject['addresses'] || [];
      this.contacts = sourceObject['contacts'] || null;
      this.entranceFees = sourceObject['entranceFees'] || [];
      this.entrancePasses = sourceObject['entrancePasses'] || [];
      this.fees = sourceObject['fees'] || [];
      this.images = sourceObject['images'] || [];
      this.multimedia = sourceObject['multimedia'] || [];
      this.operatingHours = sourceObject['operatingHours'] || [];
      this.featuredHours = sourceObject['featuredHours'] || [];
    }
  }
}
