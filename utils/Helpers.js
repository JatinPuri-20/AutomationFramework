import { expect } from "@playwright/test";
class Helpers {
  CustomException(failureMessage, locator, exception) {
    if (typeof locator !== "undefined")
      throw new Error(
        "\n[Failure Message]: " +
          failureMessage +
          "\n[Locator]: " +
          locator +
          "\n[Details]: " +
          exception,
      );
    else
      throw new Error(
        "\n[Failure Message]: " + failureMessage + "\n[Details]: " + exception,
      );
  }

  async isVisible(page, locator) {
    await page.waitForSelector(locator);
    const visible = await page.isVisible(locator);
    return expect(visible).toBe(true);
  }

  async focusOnElement(page, locator) {
    try {
      return await page.locator(locator).focus();
    } catch (exec) {
      this.CustomException("Failed to focus on the element", locator, exec);
    }
  }

  async getText(page, locator) {
    let visible = await this.isVisible(page, locator);
    return await page.innerText(locator);
  }

  async clearAndInputText(page, locator, inputText) {
    try {
      let element = await page.locator(locator);
      await element.fill("");
      return await element.fill(inputText);
    } catch (exec) {
      this.CustomException("Failed to clear and input text.", locator, exec);
    }
  }

  async inputText(page, locator, inputText) {
    try {
      await page.locator(locator).fill(inputText);
    } catch (exec) {
      this.CustomException("Failed to input text, " + inputText, locator, exec);
    }
  }

  async inputValueByType(page, locator, text, delay) {
    try {
      if (typeof delay === "undefined") {
        await page.type(locator, text);
      } else {
        await page.type(locator, text, { delay: delay });
      }
    } catch (exec) {
      this.CustomException("Failed to inputValue, " + text, locator, exec);
    }
  }

  async inputValueByClearAndType(page, locator, text, delay) {
    let element = await page.locator(locator);
    await element.fill("");
    this.inputValueByType(page, locator, text, delay);
  }

  /**
   * Start listening for an API call
   * @param {import('@playwright/test').Page} page
   * @param {string|RegExp} urlPattern - Substring or RegExp for URL
   * @param {string} method - HTTP method (GET, POST, etc.)
   * @returns {Promise<import('@playwright/test').APIResponse>} Promise that resolves with the response
   */
  listenAPI(page, urlPattern, method) {
    try {
      return page.waitForResponse((res) => {
        const urlMatches =
          urlPattern instanceof RegExp
            ? urlPattern.test(res.url())
            : res.url().includes(urlPattern);
        const methodMatches = res.request().method() === method.toUpperCase();
        return urlMatches && methodMatches;
      });
    } catch (exec) {
      this.CustomException(
        "Error occurred while waiting for the API call- " + urlPattern,
        undefined,
        exec,
      );
    }
  }

  /**
   * Validate API call after action
   * @param {Promise<import('@playwright/test').APIResponse>} apiPromise
   * @param {number} expectedStatus
   * @param {boolean} returnData
   * @returns {Promise<Object|void>} - JSON body if returnData=true
   */
  async validateAPI(apiPromise, expectedStatus, returnData = false) {
    const response = await apiPromise;
    expect(response.status(), `❌ API ${response.url()} failed`).toBe(
      expectedStatus,
    );
    console.log(`✅ API matched: ${response.url()} [${response.status()}]`);
    if (returnData) return await response.json();
  }
}

export default new Helpers();
