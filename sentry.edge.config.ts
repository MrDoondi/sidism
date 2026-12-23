import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./src/lib/sentry-options";

const options = sentryOptions();
if (options.enabled) {
  Sentry.init({
    ...options,
    beforeSend(event) {
      if (event.request) {
        delete event.request.data;
        delete event.request.cookies;
      }
      return event;
    },
  });
}
