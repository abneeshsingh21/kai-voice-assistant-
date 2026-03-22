// swift-tools-version: 6.2
// Package manifest for the Kai macOS companion (menu bar app + IPC library).

import PackageDescription

let package = Package(
    name: "Kai",
    platforms: [
        .macOS(.v15),
    ],
    products: [
        .library(name: "KaiIPC", targets: ["KaiIPC"]),
        .library(name: "KaiDiscovery", targets: ["KaiDiscovery"]),
        .executable(name: "Kai", targets: ["Kai"]),
        .executable(name: "kai-mac", targets: ["KaiMacCLI"]),
    ],
    dependencies: [
        .package(url: "https://github.com/orchetect/MenuBarExtraAccess", exact: "1.2.2"),
        .package(url: "https://github.com/swiftlang/swift-subprocess.git", from: "0.1.0"),
        .package(url: "https://github.com/apple/swift-log.git", from: "1.8.0"),
        .package(url: "https://github.com/sparkle-project/Sparkle", from: "2.8.1"),
        .package(url: "https://github.com/steipete/Peekaboo.git", branch: "main"),
        .package(path: "../shared/KaiKit"),
        .package(path: "../../Swabble"),
    ],
    targets: [
        .target(
            name: "KaiIPC",
            dependencies: [],
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .target(
            name: "KaiDiscovery",
            dependencies: [
                .product(name: "KaiKit", package: "KaiKit"),
            ],
            path: "Sources/KaiDiscovery",
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .executableTarget(
            name: "Kai",
            dependencies: [
                "KaiIPC",
                "KaiDiscovery",
                .product(name: "KaiKit", package: "KaiKit"),
                .product(name: "KaiChatUI", package: "KaiKit"),
                .product(name: "KaiProtocol", package: "KaiKit"),
                .product(name: "SwabbleKit", package: "swabble"),
                .product(name: "MenuBarExtraAccess", package: "MenuBarExtraAccess"),
                .product(name: "Subprocess", package: "swift-subprocess"),
                .product(name: "Logging", package: "swift-log"),
                .product(name: "Sparkle", package: "Sparkle"),
                .product(name: "PeekabooBridge", package: "Peekaboo"),
                .product(name: "PeekabooAutomationKit", package: "Peekaboo"),
            ],
            exclude: [
                "Resources/Info.plist",
            ],
            resources: [
                .copy("Resources/Kai.icns"),
                .copy("Resources/DeviceModels"),
            ],
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .executableTarget(
            name: "KaiMacCLI",
            dependencies: [
                "KaiDiscovery",
                .product(name: "KaiKit", package: "KaiKit"),
                .product(name: "KaiProtocol", package: "KaiKit"),
            ],
            path: "Sources/KaiMacCLI",
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .testTarget(
            name: "KaiIPCTests",
            dependencies: [
                "KaiIPC",
                "Kai",
                "KaiDiscovery",
                .product(name: "KaiProtocol", package: "KaiKit"),
                .product(name: "SwabbleKit", package: "swabble"),
            ],
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
                .enableExperimentalFeature("SwiftTesting"),
            ]),
    ])
