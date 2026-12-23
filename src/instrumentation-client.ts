import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@/lib/sentry-options";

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

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
