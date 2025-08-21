import { expect } from "@playwright/test";
import * as sf from "@kalpeshchilka/salesforce-api-wrapper/src";
import commonActions from "./commonActions.js";

class salesforceUtils {
  async waitForLeadByShortId({
    shortId,
    leadSource = "IM-B2C",
    token = process.env.SF_ACCESS_TOKEN,
    maxRetries,
    interval,
  }) {
    return await commonActions.retryUntilFound({
      action: async () => {
        const soql = `select fields(all) from Lead where Prypto_Short_Id__c = '${shortId}' and LeadSource='${leadSource}' limit 100`;
        const res = await sf.runQuery({ token, soql });
        expect(res.status).toEqual(200);
        const records = res.body?.records || [];
        if (records.length > 0) {
          return records[0];
        }
        return null;
      },
      maxRetries,
      interval,
    });
  }
}

export default new salesforceUtils();
