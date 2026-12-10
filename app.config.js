module.exports = ({ config }) => {
  const isPreview = process.env.APP_VARIANT === "preview";
  const isEASBuild = process.env.EAS_BUILD === "true";
  const invitationLinkBaseUrl =
    process.env.EXPO_PUBLIC_INVITATION_LINK_BASE_URL;

  const mainName = "Sheet Snap";
  const previewName = "Sheet Snap Preview";

  const mainPackage = "com.plandoer.sheetsnap";
  const previewPackage = "com.plandoer.sheetsnap.preview";

  const mainIcon = "./assets/icons/adaptive-icon.png";
  const previewIcon = "./assets/icons/adaptive-icon-preview.png";

  const mainSplashIcon = "./assets/icons/splash-icon-dark.png";
  const previewSplashIcon = "./assets/icons/splash-icon-dark-preview.png";
  const mainSplashIconLight = "./assets/icons/splash-icon-light.png";
  const previewSplashIconLight = "./assets/icons/splash-icon-light-preview.png";

  const android = { ...config.android };

  android.package = isPreview ? previewPackage : mainPackage;

  android.adaptiveIcon = {
    ...config.android.adaptiveIcon,
    backgroundColor: "#ffffff",
    foregroundImage: isPreview ? previewIcon : mainIcon,
    monochromeImage: isPreview ? previewIcon : mainIcon,
  };

  const ios = { ...config.ios };

  ios.bundleIdentifier = isPreview ? previewPackage : mainPackage;

  if (isEASBuild && !invitationLinkBaseUrl) {
    throw new Error(
      "EXPO_PUBLIC_INVITATION_LINK_BASE_URL is required for invitation links.",
    );
  }

  if (invitationLinkBaseUrl) {
    const invitationUrl = new URL(invitationLinkBaseUrl);

    if (isEASBuild && invitationUrl.protocol !== "https:") {
      throw new Error("EXPO_PUBLIC_INVITATION_LINK_BASE_URL must use HTTPS.");
    }

    android.intentFilters = [
      ...(android.intentFilters ?? []),
      {
        action: "VIEW",
        autoVerify: true,
        data: [
          {
            scheme: invitationUrl.protocol.slice(0, -1),
            host: invitationUrl.hostname,
            pathPrefix: "/join-group",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ];
  }

  const splashIcon = isPreview ? previewSplashIcon : mainSplashIcon;
  const splashIconLight = isPreview
    ? previewSplashIconLight
    : mainSplashIconLight;

  const plugins = [
    ...config.plugins,
    [
      "expo-splash-screen",
      {
        image: splashIcon,
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff",
        dark: {
          image: splashIconLight,
          backgroundColor: "#000000",
        },
      },
    ],
  ];

  return {
    ...config,
    name: isPreview ? previewName : mainName,
    icon: isPreview ? previewIcon : mainIcon,
    ios,
    android,
    plugins,
  };
};
