import { chromium, test } from "playwright/test";
import { Page, Locator, expect } from "@playwright/test";
import AdminPage from "src/pages/AdminPage";
import LoginPage from "src/pages/LoginPage";
import LeavePage from "src/pages/LeavePage";
import { MyInfoPage } from "src/pages/MyInfoPage";
import DashBoard from "src/pages/DashBoard";
const data = JSON.parse(JSON.stringify(require("../../Data/login.json")));

test.describe("Yaksha", () => {
  let loginPage: LoginPage;
  let myinfoPage: MyInfoPage;
  let adminPage: AdminPage;
  let leavePage: LeavePage;
  let dashboard: DashBoard;

  test.beforeEach(async ({ page }, testInfo) => {
    if (testInfo.title === "1_Verify successful login") {
      // Skip beforeEach for this test
      return;
    }

    await page.goto("https://yakshahrm.makemylabs.in/orangehrm-5.7");
    loginPage = new LoginPage(page);
    myinfoPage = new MyInfoPage(page);
    adminPage = new AdminPage(page);
    leavePage = new LeavePage(page);
    dashboard = new DashBoard(page);
    await loginPage.performLogin();
  });

  /**
 * Test Case: 1_Verify successful login
 *
 * Purpose:
 * Validates that the user can log in with valid credentials and is redirected
 * to the correct dashboard page upon successful authentication.
 *
 * Steps:
 * 1. Navigate to the application's login page.
 * 2. Enter valid username and password.
 * 3. Submit the login form.
 * 4. Capture and assert the redirected URL after login.
 * 5. Log a success message upon verification.
 */
  test("1_Verify successful login", async ({ page }) => {
    await page.goto("https://yakshahrm.makemylabs.in/orangehrm-5.7");
    loginPage = new LoginPage(page);
    const Url = await loginPage.performLogin();
    expect(Url).toContain("https://yakshahrm.makemylabs.in/orangehrm-5.7/web/index.php/")
    console.log("LogIn successful");
  });

  /**
   * Test Case: TS-2 Verify a popup saying 'employee on leave today' appears on clicking the Setting icon
   *
   * Purpose:
   * Ensures that when the user clicks the settings icon on the dashboard,
   * a popup appears showing the message "Employees on Leave Today".
   *
   * Steps:
   * 1. Click the Settings icon on the dashboard.
   * 2. Capture the popup message returned by the application.
   * 3. Capture the expected static text from the popup element.
   * 4. Assert that the actual message contains the expected text.
   */
  test("TS-2 Verify a popup saying 'employee on leave today' appears on clicking the Setting icon", async ({ page }) => {
    const settingMsg = await dashboard.settingPopUp();
    const expectMsg = await page.locator("//p[text()='Employees on Leave Today']").nth(1).innerText();
    expect(settingMsg).toContain(expectMsg);
  });

  /**
 * Test Case: TS-3_Verify URL endpoint should contain selected tab from the sidebar
 *
 * Purpose:
 * Validates that each tab under the Recruitment section correctly updates
 * the browser URL to include its associated keyword (e.g., "candidates", "vacancy").
 *
 * Steps:
 * 1. Navigate to the Recruitment section.
 * 2. Click each sub-tab under the top navigation.
 * 3. Capture the URL after each tab click.
 * 4. Verify that the URL contains the expected keywords.
 */
  test("TS-3_Verify URL endpoint should contain selected tab from the sidebar", async ({ page }) => {

    const Urls = await dashboard.verifyLinks();
    const keywords = ["candidates", "recruitment", "vacancy"];
    assertUrlsContainKeywords(Urls, keywords);

  });

  /**
   * Test Case: TS_4_Verify the search bar functionality
   *
   * Purpose:
   * Ensures that when a user enters a keyword in the search bar,
   * the sidebar menu filters and displays the relevant matching options.
   *
   * Steps:
   * 1. Enter a keyword (e.g., "Admin") into the search input field.
   * 2. Wait for the search result to reflect on the sidebar.
   * 3. Capture the displayed output.
   * 4. Assert that the displayed result contains the searched keyword.
   */
  test("TS_4_Verify the search bar functionality", async ({ page }) => {
    const input = "Admin";
    const searchOutput = await dashboard.verifySearch(input);
    expect(searchOutput).toContain(input);

  });

  /**
 * Test Case: TS_5_Verify the sidebar 'Collapse'
 *
 * Purpose:
 * Validates that clicking the collapse icon hides the sidebar and updates the icon
 * to indicate the collapsed state.
 *
 * Steps:
 * 1. Click the collapse icon in the sidebar.
 * 2. Capture the icon's class attribute after collapsing.
 * 3. Verify that the returned class reflects the collapsed state (chevron pointing right).
 */
  test("TS_5_Verify the sidebar 'Collapse'", async ({ page }) => {
    const Output = await dashboard.collapse()
    expect(Output).toContain("oxd-icon bi-chevron-right");
  });

  /**
 * Test Case: TS_6_Verify the Logout functionality
 *
 * Purpose:
 * Ensures that a user can successfully log out of the application and
 * is redirected to the login page.
 *
 * Steps:
 * 1. Perform logout by interacting with the admin and logout buttons.
 * 2. Capture the URL after logout completes.
 * 3. Assert that the URL matches the login page URL.
 */
  test("TS_6_Verify the Logout functionality", async ({ page }) => {
    const loggedOutUrl = await loginPage.performLogOut();
    await assertUrl(
      loggedOutUrl,
      "https://yakshahrm.makemylabs.in/orangehrm-5.7/web/index.php/auth/login"
    );
  });

  /**
   * Test Case: TS-7 Verify New holidays could be created
   *
   * Purpose:
   * Validates that a new holiday can be successfully created from the Leave > Configure > Holidays section.
   *
   * Steps:
   * 1. Navigate to Leave > Configure > Holidays.
   * 2. Create a new holiday entry with the specified holiday name.
   * 3. Retrieve the list of holidays to confirm the new entry.
   * 4. Assert that the new holiday is present in the list.
   */
  test("TS-7 Verify New holidays could be created ", async ({ page }) => {
    // await loginPage.performLogin();
    const holidayListText = await leavePage.createNewLeaveRequest();
    await assertItemPresentInList(
      holidayListText,
      "National Holiday123",
      "New holiday created successfully"
    );
    console.log("New holiday created successfully");
  });

  /**
  * Test Case: TS-8 Verify an error appears when password and confirm password mismatch
  *
  * Purpose:
  * Ensures that the system displays a proper error message when the password
  * and confirm password fields do not match during user creation.
  *
  * Steps:
  * 1. Log in to the application with valid credentials.
  * 2. Navigate to the Admin > Add User section.
  * 3. Fill in mismatched values in the password and confirm password fields.
  * 4. Attempt to submit the form.
  * 5. Capture and assert the error message shown for password mismatch.
  * 6. Log success message upon verification.
  */
  test("TS-8 Verify an error appears when password and confirm password mismatch", async ({
    page,
  }) => {
    const errorMessage = await adminPage.ConfirmPassword();
    await assertExactErrorMessage(
      errorMessage,
      "Passwords do not match",
      "Error message displayed for password mismatch"
    );
    console.log("Error message displayed for password mismatch");
  });

  /**
   * Test Case: TS-9 Verify Admin can add record
   *
   * Purpose:
   * Verifies that an admin user is able to successfully add a new record through the Admin section.
   *
   * Steps:
   * 1. Log in to the application using valid credentials.
   * 2. Call the method to add a new admin record.
   * 3. Capture the success message shown after saving the record.
   * 4. Assert that the success message matches the expected text.
   */
  test("TS-9 Verify Admin can add record", async ({ page }) => {
    const successMessage = await adminPage.AdminAdd();
    await assertSuccessMessageContains(
      successMessage,
      "SuccessSuccessfully Saved×",
      "Admin record added successfully"
    );
  });

  /**
   * Test Case: TS-10 Verify User should be deleted from the table
   *
   * Purpose:
   * Ensures that an admin can successfully delete a user from the user management table.
   *
   * Steps:
   * 1. Log in to the application using valid credentials.
   * 2. Trigger the user deletion process using the `deleteUser` method.
   * 3. Capture the success message after deletion.
   * 4. Assert that the deletion was successful using a utility assertion.
   */
  test("TS-10 Verify User should be deleted from the table", async ({
    page,
  }) => {
    const successMessage = await adminPage.deleteUser();
    await assertDeletionSuccess(successMessage);
  });

  /**
   * Test Case: TS-11 Verify 'Work week' form could be saved successfully
   *
   * Purpose:
   * Validates that the 'Work Week' settings can be saved and a success message is displayed.
   *
   * Steps:
   * 1. Navigate to the Leave section.
   * 2. Open Configure > Work Week.
   * 3. Click the Save button.
   * 4. Assert the toast message contains "Successfully Saved".
   */
  test("TS-11_Verify 'Work week' form could be saved successfully", async ({ page }) => {
    const Output = await leavePage.workweek();
    const cleaned = Output
      ? Output.replace("Success", "").replace("×", "").trim()
      : "";

    expect(cleaned).toContain("Successfully Saved");

  });

  /**
 * Test Case: TS-12 Verify the Personal details get updated successfully
 *
 * Purpose:
 * Confirms that updating the personal first name reflects correctly in the user profile.
 *
 * Steps:
 * 1. Navigate to the Personal Info section.
 * 2. Update the first name field.
 * 3. Save the changes.
 * 4. Reload the page to reflect updates.
 * 5. Verify the displayed username contains the updated name.
 */
  test("TS-12 Verify the Personal details get updated successfully", async ({
    page,
  }) => {
    const name = "adminNew";
    const Message = await myinfoPage.personalInfo(name);
    expect(Message).toContain(name);
  });

  /**
 * Test Case: TS-13 Verify the Personal details get updated successfully
 *
 * Purpose:
 * To verify that copying a number from the Directory section works correctly.
 *
 * Steps:
 * 1. Navigate to the Directory page.
 * 2. Select the first employee card.
 * 3. Hover over the number copy icon and click it.
 * 4. Read the copied value from the clipboard.
 * 5. Log the copied value for verification.
 */
  test("TS-13 Verify the Personal details get updated successfully", async ({ page }) => {
    const Msg = await dashboard.directory();
    const expectvalue = await page.locator("//p[@class='oxd-text oxd-text--p oxd-text--toast-title']").nth(0).innerText();
    expect(Msg).toContain(expectvalue);
  });

  /**
   * Test Case: TS-14 Verify the 'Maintenance' tab only allows admin to access
   *
   * Purpose:
   * To ensure that access to the Maintenance tab is restricted and only accessible with valid admin credentials.
   *
   * Steps:
   * 1. Click on the Maintenance tab.
   * 2. Enter the admin password to gain access.
   * 3. Confirm the password entry.
   * 4. Verify that the Maintenance page is displayed by checking the page header.
   */
  test("TS-14 Verify the 'Maintenance' tab only allows admin to access", async ({ page }) => {
    const Msg = await dashboard.maintenance(data.ValidLogin.ValidPassword);
    expect(Msg).toContain("Maintenance")
  });

  /**
   * Test Case: TS-15 Verify the events added successfully gets added to the claim dropdown
   *
   * Purpose:
   * To verify that a newly added event appears correctly in the claim dropdown list.
   *
   * Steps:
   * 1. Generate a unique event name.
   * 2. Navigate to the claim section and add the event.
   * 3. Save the event.
   * 4. Retrieve the list of events in the claim dropdown.
   * 5. Assert that the newly added event is present in the list.
   */
  test("TS-15 Verify the events added successfully gets added to the claim dropdown", async ({ page }) => {
    const event = generateUniqueEventName();
    const Msg = await dashboard.claim(event);
    expect(Msg).toContain(event);
  });
});

/**
 * ------------------------------------------------------Helper Methods----------------------------------------------------
 */
function generateUniqueEventName() {
  const timestamp = Date.now(); // current time in milliseconds
  const random = Math.floor(Math.random() * 10000); // random 4-digit number
  return `event${timestamp}${random}`;
}

function assertUrlsContainKeywords(urls: string[], keywords: string[]) {
  for (const keyword of keywords) {
    const matched = urls.some(url => url.toLowerCase().includes(keyword.toLowerCase()));
    expect(matched).toBeTruthy();
  }
}

async function assertUrl(actualUrl: string, expectedUrl: string) {
  expect(actualUrl).toBe(expectedUrl);
  console.log(`Asserted URL: ${actualUrl}`);
}

async function assertItemPresentInList(
  listText: string,
  expectedItem: string,
  successMessage: string
) {
  await new Promise((r) => setTimeout(r, 2000));
  expect(listText).toContain(expectedItem);
  console.log(successMessage);
}

async function assertExactErrorMessage(
  actualMessage: string,
  expectedMessage: string,
  logMessage: string
) {
  expect(actualMessage).toBe(expectedMessage);
  console.log(logMessage);
}

async function assertSuccessMessageContains(
  actualMessage: string,
  expectedSubstring: string,
  logMessage: string
) {
  expect(actualMessage).toContain(expectedSubstring);
  console.log(logMessage);
}

async function assertDeletionSuccess(
  actualMessage: string,
  expectedText: string = "Successfully Deleted",
  logMessage: string = "User deleted successfully"
) {
  expect(actualMessage).toContain(expectedText);
  console.log(logMessage);
}
