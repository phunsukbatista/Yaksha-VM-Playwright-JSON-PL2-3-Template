import { Locator, Page } from "@playwright/test";
import path from "path";
const filePath = path.resolve(__dirname, "../../TestImage.jpg");

export class MyInfoPage {

  readonly page: Page;
  private saveBtn: Locator;
  private Myinfo: Locator;
  private clickImage: Locator;
  private uploadButton: Locator;
  private fileInput: Locator;
  private ImageSave: Locator;
  private updateMessage: Locator;
  private firstName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.Myinfo = page.locator("");
    this.clickImage = page.locator("");
    this.uploadButton = page.locator("");
    this.fileInput = page.locator('');
    this.ImageSave = page.locator("");
    this.firstName = page.locator("");
    this.saveBtn = page.locator("");
    this.updateMessage = page.locator("");
  }

  /**
   * Uploads a profile picture in the My Info section.
   *
   * Steps:
   * 1. Click on the 'My Info' tab to open the profile page.
   * 2. Click on the profile image area to initiate image upload.
   * 3. Click the upload button to activate the file input field.
   * 4. Set the file to be uploaded using the file path.
   * 5. Click the save button to upload and apply the profile picture.
   * 6. Capture and return the success message for verification.
   *
   * @returns {Promise<string>} - The success message after uploading the profile picture
   */
  async uploadProfilePicture(): Promise<string> {
    return "";
  }

  /**
 * Updates the user's first name in the Personal Info section and returns the updated username displayed.
 *
 * Steps:
 * 1. Click on the My Info tab.
 * 2. Fill the first name input with the provided name.
 * 3. Click the Save button.
 * 4. Reload the page and wait for it to load.
 * 5. Return the username text displayed in the dropdown.
 *
 * @param {string} name - New first name to update.
 * @returns {Promise<string>} - The updated username text.
 */
  async personalInfo(name: string) {
  }
}
