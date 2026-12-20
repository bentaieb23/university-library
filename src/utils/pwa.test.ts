import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_SHORT_NAME,
  detectPlatform,
  getInstallAction,
  isStandaloneDisplay,
  isValidShortName,
} from './pwa';

test('detectPlatform identifies iOS, iPadOS, Android, and desktop user agents', () => {
  assert.equal(
    detectPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)'),
    'ios',
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X)'),
    'ios',
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5),
    'ios',
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'),
    'android',
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0'),
    'desktop',
  );
});

test('isStandaloneDisplay handles media query and iOS navigator.standalone', () => {
  assert.equal(isStandaloneDisplay(true, false), true);
  assert.equal(isStandaloneDisplay(false, true), true);
  assert.equal(isStandaloneDisplay(false, false), false);
  assert.equal(isStandaloneDisplay(false, undefined), false);
});

test('getInstallAction chooses hidden when already installed', () => {
  assert.equal(
    getInstallAction({ isInstalled: true, hasDeferredPrompt: true, platform: 'android' }),
    'hidden',
  );
  assert.equal(
    getInstallAction({ isInstalled: true, hasDeferredPrompt: false, platform: 'ios' }),
    'hidden',
  );
});

test('getInstallAction prefers native prompt when available', () => {
  assert.equal(
    getInstallAction({ isInstalled: false, hasDeferredPrompt: true, platform: 'android' }),
    'native-prompt',
  );
  assert.equal(
    getInstallAction({ isInstalled: false, hasDeferredPrompt: true, platform: 'desktop' }),
    'native-prompt',
  );
});

test('getInstallAction falls back to platform guide when prompt event is unavailable', () => {
  assert.equal(
    getInstallAction({ isInstalled: false, hasDeferredPrompt: false, platform: 'ios' }),
    'ios-guide',
  );
  assert.equal(
    getInstallAction({ isInstalled: false, hasDeferredPrompt: false, platform: 'android' }),
    'android-guide',
  );
  assert.equal(
    getInstallAction({ isInstalled: false, hasDeferredPrompt: false, platform: 'desktop' }),
    'desktop-guide',
  );
});

test('APP_SHORT_NAME obeys PWA 12-character launcher limit', () => {
  assert.equal(isValidShortName(APP_SHORT_NAME), true);
  assert.equal(isValidShortName(''), false);
  assert.equal(isValidShortName('اسم طويل جدا للتطبيق'), false);
});
