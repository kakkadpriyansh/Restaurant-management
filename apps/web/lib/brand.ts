/** Product name shown across the web app. Change it here to rebrand. */
export const PRODUCT_NAME = "Khodiyar Restaurant";

// Translation keys keep the upstream name, so existing translations still match.
// The licence notice must keep it when displayed.
const KEEP_UPSTREAM_NAME = /AGPL/;

export function applyBrand(key: string, message: string): string {
  if (KEEP_UPSTREAM_NAME.test(key)) return message;
  return message.replace(/(?:Nodedr )?OrderRestro/g, PRODUCT_NAME);
}

/** Company credited in the app, and where "Contact support" goes. */
export const MAKER_NAME = "PRNexGen.in";
export const MAKER_URL = "https://prnexgen.in/";
export const SUPPORT_URL = "https://prnexgen.in/contact";

/** Public source code of this version, linked from Settings as the AGPL-3.0 requires. */
export const SOURCE_URL = "https://github.com/RajAjmera7/Restaurant-management";
