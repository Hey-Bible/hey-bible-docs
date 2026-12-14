// Docusaurus loads this client module in the browser before the first page
// renders, and also while it builds the pages, where there is no window.
// Settings and the host check are in ./config.mjs.
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";
import { startAnalytics } from "./config.mjs";

if (ExecutionEnvironment.canUseDOM) {
  startAnalytics(window.location.hostname);
}
