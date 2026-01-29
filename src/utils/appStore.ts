/**
 * Detects the user's device and returns the appropriate app store URL
 * @returns The app store URL based on the device
 */
export const getAppStoreUrl = (): string => {
  // Fallback URLs
  const appleStoreUrl = "https://apps.apple.com/ng/app/edike/id6463662009";
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.edike.africa";

  // Check if we're in a browser environment
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return appleStoreUrl;
  }

  try {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || "";

    // Check for iOS devices
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      return appleStoreUrl;
    }

    // Check for Android devices
    if (/android/i.test(userAgent)) {
      return playStoreUrl;
    }

    // Default to Apple App Store for other devices
    return appleStoreUrl;
  } catch (error) {
    // If any error occurs, return default Apple App Store URL
    console.warn("Error detecting device, defaulting to Apple App Store:", error);
    return appleStoreUrl;
  }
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

