export type PWAPlatform = 'ios' | 'android' | 'desktop';

export type InstallAction =
  | 'hidden'
  | 'native-prompt'
  | 'ios-guide'
  | 'android-guide'
  | 'desktop-guide';

export const APP_SHORT_NAME = 'حسان-مدني';

export function detectPlatform(userAgent: string, maxTouchPoints = 0): PWAPlatform {
  const ua = userAgent.toLowerCase();
  const isIPhoneOrIPod = /iphone|ipod/.test(ua);
  const isIPad = /ipad/.test(ua) || (/macintosh/.test(ua) && maxTouchPoints > 1);
  if (isIPhoneOrIPod || isIPad) {
    return 'ios';
  }
  if (/android/.test(ua)) {
    return 'android';
  }
  return 'desktop';
}

export function isStandaloneDisplay(
  matchMediaStandalone: boolean,
  navigatorStandalone?: boolean,
): boolean {
  return Boolean(matchMediaStandalone || navigatorStandalone === true);
}

export function getInstallAction(params: {
  isInstalled: boolean;
  hasDeferredPrompt: boolean;
  platform: PWAPlatform;
}): InstallAction {
  if (params.isInstalled) {
    return 'hidden';
  }
  if (params.hasDeferredPrompt) {
    return 'native-prompt';
  }
  if (params.platform === 'ios') {
    return 'ios-guide';
  }
  if (params.platform === 'android') {
    return 'android-guide';
  }
  return 'desktop-guide';
}

export function isValidShortName(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= 12;
}
