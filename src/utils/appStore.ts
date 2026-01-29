/**
 * Detects the user's device and returns the appropriate app store URL
 * @returns The app store URL based on the device
 */
export const getAppStoreUrl = (): string => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

  // Check for iOS devices
  if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
    return "https://apps.apple.com/ng/app/edike/id6463662009";
  }

  // Check for Android devices
  if (/android/i.test(userAgent)) {
    return "https://play.google.com/store/apps/details?id=com.edike.africa";
  }

  // Default to Apple App Store for other devices
  return "https://apps.apple.com/ng/app/edike/id6463662009";
};

/**
 * Handles app store link click with device detection
 * @param e - Mouse event
 */
export const handleAppStoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  const url = getAppStoreUrl();
  window.open(url, "_blank", "noopener,noreferrer");
};

