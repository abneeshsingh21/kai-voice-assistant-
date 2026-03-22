import Foundation

// Stable identifier used for both the macOS LaunchAgent label and Nix-managed defaults suite.
// nix-kai writes app defaults into this suite to survive app bundle identifier churn.
let launchdLabel = "ai.kai.mac"
let gatewayLaunchdLabel = "ai.kai.gateway"
let onboardingVersionKey = "kai.onboardingVersion"
let onboardingSeenKey = "kai.onboardingSeen"
let currentOnboardingVersion = 7
let pauseDefaultsKey = "kai.pauseEnabled"
let iconAnimationsEnabledKey = "kai.iconAnimationsEnabled"
let swabbleEnabledKey = "kai.swabbleEnabled"
let swabbleTriggersKey = "kai.swabbleTriggers"
let voiceWakeTriggerChimeKey = "kai.voiceWakeTriggerChime"
let voiceWakeSendChimeKey = "kai.voiceWakeSendChime"
let showDockIconKey = "kai.showDockIcon"
let defaultVoiceWakeTriggers = ["hey kai"]
let voiceWakeMaxWords = 32
let voiceWakeMaxWordLength = 64
let voiceWakeMicKey = "kai.voiceWakeMicID"
let voiceWakeMicNameKey = "kai.voiceWakeMicName"
let voiceWakeLocaleKey = "kai.voiceWakeLocaleID"
let voiceWakeAdditionalLocalesKey = "kai.voiceWakeAdditionalLocaleIDs"
let voicePushToTalkEnabledKey = "kai.voicePushToTalkEnabled"
let talkEnabledKey = "kai.talkEnabled"
let iconOverrideKey = "kai.iconOverride"
let connectionModeKey = "kai.connectionMode"
let remoteTargetKey = "kai.remoteTarget"
let remoteIdentityKey = "kai.remoteIdentity"
let remoteProjectRootKey = "kai.remoteProjectRoot"
let remoteCliPathKey = "kai.remoteCliPath"
let canvasEnabledKey = "kai.canvasEnabled"
let cameraEnabledKey = "kai.cameraEnabled"
let systemRunPolicyKey = "kai.systemRunPolicy"
let systemRunAllowlistKey = "kai.systemRunAllowlist"
let systemRunEnabledKey = "kai.systemRunEnabled"
let locationModeKey = "kai.locationMode"
let locationPreciseKey = "kai.locationPreciseEnabled"
let peekabooBridgeEnabledKey = "kai.peekabooBridgeEnabled"
let deepLinkKeyKey = "kai.deepLinkKey"
let modelCatalogPathKey = "kai.modelCatalogPath"
let modelCatalogReloadKey = "kai.modelCatalogReload"
let cliInstallPromptedVersionKey = "kai.cliInstallPromptedVersion"
let heartbeatsEnabledKey = "kai.heartbeatsEnabled"
let debugPaneEnabledKey = "kai.debugPaneEnabled"
let debugFileLogEnabledKey = "kai.debug.fileLogEnabled"
let appLogLevelKey = "kai.debug.appLogLevel"
let voiceWakeSupported: Bool = ProcessInfo.processInfo.operatingSystemVersion.majorVersion >= 26
