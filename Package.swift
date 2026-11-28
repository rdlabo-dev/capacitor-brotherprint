// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "RdlaboCapacitorBrotherprint",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "RdlaboCapacitorBrotherprint",
            targets: ["BrotherPrintPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0-rc.1"),
        .package(path: "./demo/ios/LocalPackages/BRLMPrinterKit")
    ],
    targets: [
        .target(
            name: "BrotherPrintPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor"),
                .product(name: "BRLMPrinterKit", package: "BRLMPrinterKit")
            ],
            path: "ios/Sources/BrotherPrintPlugin"),
        .testTarget(
            name: "BrotherPrintPluginTests",
            dependencies: ["BrotherPrintPlugin"],
            path: "ios/Tests/BrotherPrintPluginTests")
    ]
)
