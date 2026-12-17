import { getSiteConfig } from '../data/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sendEvent(
  eventName: string,
  params: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  const { gaMeasurementId } = getSiteConfig();
  if (!gaMeasurementId || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

export function trackPageView(path: string, title: string): void {
  sendEvent('page_view', {
    page_path: path,
    page_title: title,
  });
}

export function trackServiceView(serviceName: string, servicePath: string): void {
  sendEvent('service_page_view', {
    service_name: serviceName,
    page_path: servicePath,
  });
}

export function trackWhatsAppClick(placement: string): void {
  sendEvent('whatsapp_click', {
    placement,
    link_target: 'whatsapp',
  });
}

export function trackEmailClick(placement: string): void {
  sendEvent('email_click', {
    placement,
    link_target: 'email',
  });
}

export function trackSocialClick(network: string): void {
  sendEvent('social_click', {
    network,
  });
}

export function trackContactSubmit(
  serviceSelected: string,
  configured: boolean,
): void {
  sendEvent('contact_form_submit', {
    service_selected: serviceSelected || 'general',
    backend_configured: configured,
  });
}

export function trackPlanAction(
  planName: string,
  action: 'get_started' | 'whatsapp' | 'slide',
): void {
  sendEvent('pricing_plan_action', {
    plan_name: planName,
    action,
  });
}

export function trackWeddingAction(
  action: 'enquire' | 'whatsapp_enquire' | 'share_invite' | 'rsvp_demo',
): void {
  sendEvent('wedding_showcase_action', {
    action,
  });
}
