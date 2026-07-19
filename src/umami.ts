import { appConfig, isUmamiConfigured, isUmamiWebsiteIdValid } from '@/core/config';

export { isUmamiConfigured };

if (isUmamiConfigured) {
  const script = document.createElement('script');
  script.defer = true;
  script.src = appConfig.umamiScriptUrl;
  script.dataset.websiteId = appConfig.umamiWebsiteId;
  document.head.appendChild(script);
} else if (import.meta.env.DEV && appConfig.umamiScriptUrl) {
  console.warn(
    isUmamiWebsiteIdValid
      ? 'Umami analytics is disabled. Set VITE_UMAMI_SCRIPT_URL and VITE_UMAMI_WEBSITE_ID.'
      : 'Umami analytics is disabled. VITE_UMAMI_WEBSITE_ID must be the UUID from Umami, not the site name.',
  );
}
