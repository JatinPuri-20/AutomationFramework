function CustomException(failureMessage, locator, exception) {
  if (typeof locator !== "undefined")
    throw new Error(
      (
        "\n[Failure Message]: " +
        failureMessage +
        "\n[Locator]: " +
        locator +
        "\n[Details]: " +
        exception
      ).brightRed,
    );
  else
    throw new Error(
      (
        "\n[Failure Message]: " +
        failureMessage +
        "\n[Details]: " +
        exception
      ).brightRed,
    );
}

async function isVisible(page, locator) {
  await page.waitForSelector(locator);
  const visible = await page.isVisible(locator);
  return expect(visible).to.equal(
    true,
    "\n[Failure Message]: Element is not visible. \n[Locator]: " + locator,
  );
}

async function clickElement(page, locator) {
  try {
    return await page.locator(locator).click();
  } catch (exec) {
    CustomException("Failed to click the element", locator, exec);
  }
}

async function focusOnElement(page, locator) {
  try {
    return await page.locator(locator).focus();
  } catch (exec) {
    CustomException(
      "Failed to click the element by dispatch event",
      locator,
      exec,
    );
  }
}

async function getText(page, locator) {
  let visible = await isVisible(page, locator);
  return await page.innerText(locator);
}

async function clearAndInputText(page, locator, inputText) {
  try {
    let element = await page.locator(locator);
    await element.fill("");
    return await element.fill(inputText);
  } catch (exec) {
    CustomException("Failed to clear and input text.", locator, exec);
  }
}

async function inputText(page, locator, inputText) {
  try {
    await page.locator(locator).fill(inputText);
  } catch (exec) {
    CustomException("Failed to input text, " + inputText, locator, exec);
  }
}

async function inputValueByType(page, locator, text, delay) {
  try {
    if (typeof delay === "undefined") {
      await page.type(locator, text);
    } else {
      await page.type(locator, text, { delay: delay });
    }
  } catch (exec) {
    CustomException("Failed to inputValue, " + text, locator, exec);
  }
}

async function inputValueByClearAndType(page, locator, text, delay) {
  let element = await page.locator(locator);
  await element.fill("");
  inputValueByType(page, locator, text, delay);
}

export {
  isVisible,
  clickElement,
  focusOnElement,
  getText,
  clearAndInputText,
  inputText,
  inputValueByType,
  inputValueByClearAndType,
};
