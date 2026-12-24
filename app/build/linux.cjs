// Linux build (npm run build:linux): one AppImage with the app and all the web engine needs. No native engine, no downloads.
const { build } = require("../package.json");
module.exports = {
  appId: "local.aimtrainer.offline",
  productName: "openVaim",
  directories: { output: "dist" },
  extraMetadata: { main: "worker-test-main.cjs" },
  files: [...build.files.filter((f) => f !== "content-list.json"), "!content-list.json", "build/icon.png"],
  extraResources: [
    { from: "../base", to: "base" },
    { from: "../site_meta.json", to: "site_meta.json" },
    { from: "site", to: "site", filter: ["**/*", "!**/source.json"] },
  ],
  electronLanguages: ["en-US", "ja", "ko", "zh-CN", "pt-BR", "ru"],
  toolsets: { appimage: "1.0.3" }, // its runtime needs no libfuse2, which new distros no longer install
  linux: { target: [{ target: "AppImage", arch: "x64" }], icon: "build/icon.png", category: "Game", executableName: "openvaim",
    artifactName: "openVaim-linux-x64.${ext}", maintainer: "openVaim", synopsis: "Aim trainer" },
};
