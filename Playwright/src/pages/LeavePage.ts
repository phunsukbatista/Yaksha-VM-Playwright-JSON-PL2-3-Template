import { Page, Locator } from "@playwright/test";

export default class LeavePage {
  readonly page: Page;
  private leave: Locator;
  private leaveDropdown: Locator;
  private holiday: Locator;
  private configure: Locator;
  private button: Locator;
  private holidayName: Locator;
  private holidayDateDDMMYYYY: Locator;
  private holidayDateYYYYMMDD: Locator;
  private holidayDateYYYYDDMM: Locator;
  private saveButton: Locator;
  private holidayList: Locator;

  private static readonly HolidayName = "National Holiday123";
  private static readonly startDate = new Date("2025-01-01");
  private static readonly endDate = new Date("2025-12-31");

  constructor(page: Page) {
    this.page = page;
    this.leave = page.locator("");
    this.leaveDropdown = page.locator("");
    this.configure = page.locator("");
    this.holiday = page.locator("");
    this.button = page.locator("");
    this.holidayName = page.locator("");
    this.holidayDateDDMMYYYY = page.locator("");
    this.holidayDateYYYYMMDD = page.locator("");
    this.holidayDateYYYYDDMM = page.locator("");
    this.saveButton = page.locator("");
    this.holidayList = page.locator(``);
  }

  // Navigates through Leave > Configure > Holidays, clicks to add a new holiday,
  // fills in the holiday name, and submits the form to create the holiday.
  // Returns the text of the holiday list for verification.
  async createNewLeaveRequest(): Promise<string> {
    return "";
  }

  async workweek() {
  }
}
