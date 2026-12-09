export function trackEvent(eventName, parameters = {}, callback) {
  window.dataLayer = window.dataLayer || [];

  const event = {
    event: eventName,
    ...parameters,
  };

  if (callback) {
    event.eventCallback = callback;
    event.eventTimeout = 1000;
  }

  window.dataLayer.push(event);
}
