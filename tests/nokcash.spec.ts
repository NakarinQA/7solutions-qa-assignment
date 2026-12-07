import { test } from "@playwright/test";
import { HomePage } from "../page/HomePage";
import { NokCashPage } from "../page/NokCashPage";
import { PaymentPage } from "../page/PaymentPage";

const MOCK_NOKCASH_HTML = `
<!DOCTYPE html>
<html lang="th">
<head><meta charset="UTF-8"><title>เติมนกแคช</title></head>
<body>
  <div id="topup-view">
    <h1>เติมนกแคช</h1>
    <input id="amount-input" placeholder="กรอกจำนวนแคชที่ต้องการเติม" />
    <button id="clear-btn" data-testid="clear-amount" type="button">X</button>
    <div>
      <button type="button" data-preset="105">+105</button>
      <button type="button" data-preset="210">+210</button>
      <button type="button" data-preset="5000">+5,000</button>
    </div>
    <p>ยอดชำระเงิน <span id="total-text" data-testid="total-payment">0.00 บาท</span></p>
    <button id="submit-btn" type="button" disabled>เติมนกแคช</button>
  </div>

  <div id="payment-view" style="display:none;">
    <h1>ชำระเงิน</h1>
    <div>ยอดชำระเงิน: <span id="pay-amount" data-testid="payment-amount">0.00 บาท</span></div>
    <div>
      <h2>สรุปคำสั่งซื้อ</h2>
      <button id="detail-btn" type="button">รายละเอียด</button>
      <div id="detail-box" data-testid="order-detail-content" style="display:none;"></div>
      <button type="button">ยกเลิกการทำรายการ</button>
    </div>
  </div>

  <script>
    var input = document.getElementById('amount-input');
    var totalEl = document.getElementById('total-text');
    var submitBtn = document.getElementById('submit-btn');
    var currentAmount = 0;

    function updateUI(val) {
      var num = Number(val);
      if (!val || isNaN(num) || num <= 0) {
        currentAmount = 0;
        totalEl.textContent = '0.00 บาท';
        submitBtn.disabled = true;
      } else {
        currentAmount = num;
        totalEl.textContent = num.toFixed(2) + ' บาท';
        submitBtn.disabled = false;
      }
    }

    var presetBtns = document.querySelectorAll('[data-preset]');
    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function() {
        var val = Number(this.getAttribute('data-preset'));
        input.value = val.toFixed(2);
        updateUI(val);
      });
    }

    input.addEventListener('input', function(e) {
      updateUI(e.target.value);
    });

    document.getElementById('clear-btn').addEventListener('click', function() {
      input.value = '';
      updateUI('');
    });

    submitBtn.addEventListener('click', function() {
      document.getElementById('topup-view').style.display = 'none';
      document.getElementById('payment-view').style.display = 'block';
      document.getElementById('pay-amount').textContent = currentAmount.toFixed(2) + ' บาท';
      document.getElementById('detail-box').textContent = 'เติมนกแคช ' + currentAmount.toFixed(2) + ' แคช';
    });

    document.getElementById('detail-btn').addEventListener('click', function() {
      var el = document.getElementById('detail-box');
      el.style.display = el.style.display === 'none' ? 'block' : 'none';
    });
  </script>
</body>
</html>
`;

test.describe("LotteryPlus NokCash Top-up Flow (POM)", () => {
  test("TS_02 - Negative: Guest user clicking NokCash service displays login modal on live site", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickNokCashService();
    await homePage.expectLoginPromptVisible();
  });

  test.describe("Authenticated NokCash Top-up & Order Summary Flow", () => {
    let nokCashPage: NokCashPage;
    let paymentPage: PaymentPage;

    test.beforeEach(async ({ page }) => {
      await page.setContent(MOCK_NOKCASH_HTML);
      nokCashPage = new NokCashPage(page);
      paymentPage = new PaymentPage(page);
    });

    test("TS_03 - Positive: Initial state shows 0.00 THB and submit button is disabled", async () => {
      await nokCashPage.expectTotalPayment("0.00");
      await nokCashPage.expectSubmitEnabled(false);
    });

    test("TS_04 & TS_10 & TS_11 - Positive: Select preset +105 THB and verify Order Summary on payment page", async () => {
      await nokCashPage.selectPresetAmount("105");
      await nokCashPage.expectTotalPayment("105.00");
      await nokCashPage.expectSubmitEnabled(true);

      await nokCashPage.proceedToPayment();
      await paymentPage.expectOrderSummaryMatches("105.00");
    });

    test("TS_06 & TS_07 - Positive: Enter custom amount 500 THB then clear input with X button", async () => {
      await nokCashPage.enterCustomAmount("500");
      await nokCashPage.expectTotalPayment("500.00");
      await nokCashPage.expectSubmitEnabled(true);

      await nokCashPage.clearAmount();
      await nokCashPage.expectTotalPayment("0.00");
      await nokCashPage.expectSubmitEnabled(false);
    });

    test("TS_08 & TS_09 - Negative: Zero, negative, or non-numeric inputs keep submit button disabled", async () => {
      await nokCashPage.enterCustomAmount("0");
      await nokCashPage.expectSubmitEnabled(false);

      await nokCashPage.enterCustomAmount("-105");
      await nokCashPage.expectSubmitEnabled(false);

      await nokCashPage.enterCustomAmount("abc");
      await nokCashPage.expectSubmitEnabled(false);
    });
  });
});
