import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly promoCloseButton: Locator;
  readonly acceptAllCookiesButton: Locator;
  readonly nokCashServiceIcon: Locator;
  readonly loginWarningModal: Locator;
  readonly modalConfirmButton: Locator;
  readonly modalCancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.promoCloseButton = page.getByTestId("close-button");
    this.acceptAllCookiesButton = page.getByRole("button", {
      name: "ยอมรับทั้งหมด",
    });
    this.nokCashServiceIcon = page.getByTestId("nok-more-nok-cash-icon");
    this.loginWarningModal = page.getByTestId("global-modal");
    this.modalConfirmButton = page.getByTestId("option-modal-confirm-button");
    this.modalCancelButton = page.getByTestId("option-modal-cancel-button");
  }

  async goto() {
    await this.page.goto("https://xn--m3ca1athe9asc7b2b6iqe.com", {
      waitUntil: "domcontentloaded",
    });
    await this.closeInitialOverlays();
  }

  async closeInitialOverlays() {
    try {
      await this.promoCloseButton.waitFor({ state: "visible", timeout: 8000 });
      await this.promoCloseButton.click();
    } catch {
      // ข้ามไปหากไม่มี Popup แสดง
    }

    try {
      await this.acceptAllCookiesButton.waitFor({
        state: "visible",
        timeout: 3000,
      });
      await this.acceptAllCookiesButton.click();
    } catch {
      // ข้ามไปหากไม่มีแบนเนอร์คุกกี้
    }
  }

  async clickNokCashService() {
    await this.nokCashServiceIcon.scrollIntoViewIfNeeded();
    await this.nokCashServiceIcon.click();
  }

  async expectLoginPromptVisible() {
    await expect(this.loginWarningModal).toBeVisible();
    await expect(this.loginWarningModal).toContainText(
      "กรุณาล็อกอินเพื่อเข้าใช้งาน",
    );
    await expect(this.modalConfirmButton).toBeVisible();
    await expect(this.modalCancelButton).toBeVisible();
  }
}
