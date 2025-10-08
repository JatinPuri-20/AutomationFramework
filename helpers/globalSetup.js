import * as sf from "@kalpeshchilka/salesforce-api-wrapper/src";

async function globalSetup() {
  const sfToken = await sf.getAccessToken();
  process.env.SF_ACCESS_TOKEN = sfToken;//t
}

export default globalSetup;
