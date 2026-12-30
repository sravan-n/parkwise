import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Alert } from "./models/alert";

export class AlertsService {
  public alerts: Alert[] = [];
  public loadedCode = "";

  /** GET /alerts?parkCode=...: stores the park's alerts in alerts */
  async callAlertsApi(parkCode: string): Promise<void> {
    if (this.alerts.length > 0 && this.loadedCode === parkCode) return;

    const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
      NPS_APIS.ALERTS,
      { params: { parkCode } },
    );
    this.alerts = (response.data.data ?? []).map((item) => new Alert(item));
    this.loadedCode = parkCode;
  }
  public getAlerts(): Alert[] {
    return this.alerts;
  }
}

export const alertsService = new AlertsService();
