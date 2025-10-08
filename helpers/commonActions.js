import { expect } from "@playwright/test";

class commonActions {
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

  /**
   * @summary The method navigates to the given url.
   * @param {Page} page the page's object.
   * @param {string} url the url to navigate to.
   * @param {string} [path] the path to append to the url.
   * @return {Promise<void>}
   *
   */
  async navigateTo(page, url, path) {
    if (typeof path === "undefined") await page.goto(url);
    else await page.goto(url + path);
    await page.waitForLoadState("networkidle");
  }

  async isVisible(page, locator) {
    await page.waitForSelector(locator);
    const visible = await page.isVisible(locator); //q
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

  /**
   * Retries a given action until it successfully completes or the maximum number of retries is reached.
   *
   * @param {function} options.action - The action to be retried (should return a promise).
   * @param {number} [options.maxRetries] - The maximum number of times to retry the action.
   * @param {number} [options.interval] - The interval in milliseconds to wait between each retry attempt.
   * @param {boolean} [options.throwError] - Whether to throw an error if max retries reached.
   * @returns {Promise} Returns the result of the successful action.
   */
  async retryUntilFound({
    action,
    maxRetries = 3,
    interval = 5000,
    throwError = true,
  }) {
    let retries = 0;

    while (retries < maxRetries) {
      try {
        const result = await action();
        if (result) {
          return result; // Return successful result
        }
      } catch (error) {
        console.log(`Attempt ${retries + 1} failed:`, error.message);
      }

      retries++;

      if (retries < maxRetries) {
        console.log(`Retrying in ${interval}ms... (${retries}/${maxRetries})`);
        await new Promise((resolve) => setTimeout(resolve, interval));
      }
    }

    if (throwError) {
      throw new Error(
        `Max retries (${maxRetries}) reached. Action not successful.`,
      );
    }

    return null;
  }
}

export default new commonActions();
