import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Alert } from "./models/alert";

export class AlertsService {
  public alerts: Alert[] = [];
  public loadedCode = "";
  // The request in progress, shared by callers asking for the same park
  private pendingCode = "";
  private pendingRequest?: Promise<void>;

  /** GET /alerts?parkCode=...: stores the park's alerts in alerts */
  async callAlertsApi(parkCode: string): Promise<void> {
    if (this.alerts.length > 0 && this.loadedCode === parkCode) return;
    if (this.pendingRequest && this.pendingCode === parkCode) return this.pendingRequest;
    const request = httpService
      .get<{ data?: Record<string, unknown>[] }>(NPS_APIS.ALERTS, { params: { parkCode } })
      .then((response) => {
        this.alerts = (response.data.data ?? []).map((item) => new Alert(item));
        this.loadedCode = parkCode;
      })
      .finally(() => {
        if (this.pendingRequest === request) this.pendingRequest = undefined;
      });
    this.pendingCode = parkCode;
    this.pendingRequest = request;
    return request;
  }
  public getAlerts(): Alert[] {
    return this.alerts;
  }
}

export const alertsService = new AlertsService();
