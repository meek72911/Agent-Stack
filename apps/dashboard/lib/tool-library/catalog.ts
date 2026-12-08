export type CollectionId = "website-launch" | "phone-to-pc" | "android-release";

export type Tool = {
  id: string;
  name: string;
  collection: CollectionId;
  summary: string;
  repo: string;
  license: string;
  licenseUrl: string;
  platforms: string;
  setup: string;
  cost: string;
  quickStart: string;
  command?: string;
  tryUrl: string;
  keywords: string;
  tested?: string;
};

export const repoUrl = "https://github.com/meek72911/Agent-Stack";
export const verifiedOn = "8 December 2026";
const free = "Free. No account or API key required.";

export const tools: Tool[] = [
  {
    id: "lighthouse", name: "Lighthouse", collection: "website-launch",
    summary: "Audit performance, accessibility, best practices, and SEO before launch.",
    repo: "https://github.com/GoogleChrome/lighthouse",
    license: "Apache-2.0", licenseUrl: "https://github.com/GoogleChrome/lighthouse/blob/main/LICENSE",
    platforms: "Chrome DevTools on Windows, macOS, Linux",
    setup: "Low · Chrome DevTools", cost: free,
    quickStart: "Open your site in Chrome, choose Lighthouse in DevTools, and run a mobile navigation audit.",
    tryUrl: "https://github.com/GoogleChrome/lighthouse#using-lighthouse-in-chrome-devtools",
    keywords: "web vitals lighthouse pagespeed performance seo audit lcp page load slow launch",
    tested: "v13.7.0 CLI on Linux with headless Chromium. Ran a mobile navigation audit on the exported library homepage and generated a JSON report."
  },
  {
    id: "pa11y", name: "Pa11y", collection: "website-launch",
    summary: "Run repeatable accessibility checks on a page from your terminal.",
    repo: "https://github.com/pa11y/pa11y",
    license: "LGPL-3.0", licenseUrl: "https://github.com/pa11y/pa11y/blob/main/LICENSE",
    platforms: "Windows, macOS, Linux with Node.js and Chromium",
    setup: "Medium · Node.js and Chromium", cost: free,
    quickStart: "With a supported Node.js version, run the CLI against a reachable page.",
    command: "npx pa11y https://example.com",
    tryUrl: "https://github.com/pa11y/pa11y#command-line-interface",
    keywords: "accessibility a11y wcag axe keyboard contrast automated CI",
    tested: "v10.0.0 on Linux with headless Chromium and the axe runner. Checked the exported homepage and observed no reported issues."
  },
  {
    id: "lychee", name: "Lychee", collection: "website-launch",
    summary: "Find dead links in Markdown or HTML, including generated site files.",
    repo: "https://github.com/lycheeverse/lychee",
    license: "MIT OR Apache-2.0", licenseUrl: "https://github.com/lycheeverse/lychee#license",
    platforms: "Windows, macOS, Linux",
    setup: "Low · install the CLI", cost: free,
    quickStart: "Download a release binary and point it at a Markdown file in your project.",
    command: "lychee README.md",
    tryUrl: "https://github.com/lycheeverse/lychee/releases",
    keywords: "broken links dead links markdown html crawl 404 link checker",
  },
  {
    id: "nu-checker", name: "Nu HTML Checker", collection: "website-launch",
    summary: "Spot nonconforming HTML and invalid markup in rendered pages.",
    repo: "https://github.com/validator/validator",
    license: "MIT", licenseUrl: "https://github.com/validator/validator/blob/main/LICENSE",
    platforms: "Web browser or Java CLI on Windows, macOS, Linux",
    setup: "Low · hosted checker or local CLI", cost: free,
    quickStart: "Open the hosted checker and submit a public preview URL. Use text input or the local CLI for private pages.",
    tryUrl: "https://validator.w3.org/nu/",
    keywords: "html validate markup semantic invalid w3c accessibility page structure vnu",
    tested: "v26.11.28 on Linux (Java 21). Checked the five exported library pages with the vnu CLI. No HTML errors.",
  },
  {
    id: "localsend", name: "LocalSend", collection: "phone-to-pc",
    summary: "Send photos, files, and folders between devices on the same network.",
    repo: "https://github.com/localsend/localsend",
    license: "Apache-2.0", licenseUrl: "https://github.com/localsend/localsend/blob/main/LICENSE",
    platforms: "Android, iOS, Windows, macOS, Linux",
    setup: "Low · install on both devices", cost: free,
    quickStart: "Open LocalSend on both devices on the same Wi-Fi, pick a small file, and accept it on the receiver.",
    tryUrl: "https://localsend.org/download",
    keywords: "send file android windows phone pc laptop wifi transfer photos offline nearby airdrop",
  },
  {
    id: "pairdrop", name: "PairDrop", collection: "phone-to-pc",
    summary: "Send a file from one browser to another without installing an app.",
    repo: "https://github.com/schlagmichdoch/PairDrop",
    license: "GPL-3.0", licenseUrl: "https://github.com/schlagmichdoch/PairDrop/blob/master/LICENSE",
    platforms: "Modern browsers on Android, iOS, Windows, macOS, Linux",
    setup: "Low · open on both devices", cost: "Free hosted transfer. No account or API key required. Self-hosting can incur infrastructure costs.",
    quickStart: "Open PairDrop on both devices, pick the other device, send a file, and accept it.",
    tryUrl: "https://pairdrop.net/",
    keywords: "browser no install phone android ios windows transfer file send web share pair",
  },
  {
    id: "croc", name: "croc", collection: "phone-to-pc",
    summary: "Use a short code to exchange files between computers across networks.",
    repo: "https://github.com/schollz/croc",
    license: "MIT", licenseUrl: "https://github.com/schollz/croc/blob/main/LICENSE",
    platforms: "Windows, macOS, Linux CLI",
    setup: "Medium · install the CLI on both computers", cost: "Free public relay. No account or API key required. A private relay may incur hosting costs.",
    quickStart: "Run the send command from a folder containing the file. Share the generated code privately and follow the receiver command printed by croc.",
    command: "croc send photo.jpg",
    tryUrl: "https://github.com/schollz/croc#install",
    keywords: "send cross network file transfer terminal cli remote computer pc relay code",
  },
  {
    id: "adb", name: "Android Debug Bridge", collection: "phone-to-pc",
    summary: "Copy files from an authorized Android device over USB when Wi-Fi is unavailable.",
    repo: "https://android.googlesource.com/platform/packages/modules/adb/",
    license: "Apache-2.0 (AOSP ADB source)", licenseUrl: "https://android.googlesource.com/platform/packages/modules/adb/%2B/refs/heads/main/Android.bp",
    platforms: "Android device with a Windows, macOS, or Linux host",
    setup: "Medium · Platform-Tools and authorized USB debugging", cost: free,
    quickStart: "Enable USB debugging, authorize your own computer, and confirm adb devices lists the phone as device. Replace the filename with one in Downloads.",
    command: "adb pull /sdcard/Download/example.pdf .",
    tryUrl: "https://developer.android.com/tools/adb#copyfiles",
    keywords: "usb cable adb debugging pull download windows android file transfer developer",
  },
  {
    id: "bundletool", name: "bundletool", collection: "android-release",
    summary: "Turn an Android App Bundle into a testable APK set and install it on a device.",
    repo: "https://github.com/google/bundletool",
    license: "Apache-2.0", licenseUrl: "https://github.com/google/bundletool/blob/master/LICENSE",
    platforms: "Java on Windows, macOS, Linux",
    setup: "Medium · Java, a release JAR, and Platform-Tools for device installs", cost: "Free local use. No account or API key. Publishing on Google Play has separate requirements.",
    quickStart: "Download the standalone JAR, save it as bundletool.jar, and point it at your app bundle.",
    command: "java -jar bundletool.jar validate --bundle=app-release.aab",
    tryUrl: "https://github.com/google/bundletool/releases",
    keywords: "android release aab app bundle apk set split install play store validate bundletool",
    tested: "v1.18.3 on Linux (Java 21). Validated the upstream install-time-permanent-modules AAB fixture and built a signed APK set with a throwaway key. Device installation remains to be checked."
  },
  {
    id: "jadx", name: "JADX", collection: "android-release",
    summary: "Inspect the manifest, resources, and decompiled code in your own release APK.",
    repo: "https://github.com/skylot/jadx",
    license: "Apache-2.0", licenseUrl: "https://github.com/skylot/jadx/blob/master/LICENSE",
    platforms: "Windows, macOS, Linux with a compatible Java runtime",
    setup: "Medium · install Java and unzip a release", cost: free,
    quickStart: "Start JADX GUI from a release and open your APK. Check the manifest and confirm expected packages are present.",
    tryUrl: "https://github.com/skylot/jadx/releases",
    keywords: "android apk inspect manifest decompile release dependencies dex resources",
  },
  {
    id: "apktool", name: "Apktool", collection: "android-release",
    summary: "Decode an APK’s resources to check what actually ships in your own build.",
    repo: "https://github.com/iBotPeaches/Apktool",
    license: "Apache-2.0", licenseUrl: "https://github.com/iBotPeaches/Apktool/blob/main/LICENSE.md",
    platforms: "Windows, macOS, Linux with Java",
    setup: "Medium · Java and the Apktool CLI", cost: free,
    quickStart: "Install Apktool and decode your release APK into a new directory. Inspect the manifest and resource files.",
    command: "apktool d app-release.apk -o decoded",
    tryUrl: "https://apktool.org/docs/install/",
    keywords: "android decode apk resources xml apktool inspect icons strings manifest release",
  },
  {
    id: "emulator-runner", name: "Android Emulator Runner", collection: "android-release",
    summary: "Run Android instrumented tests on an emulator in GitHub Actions.",
    repo: "https://github.com/ReactiveCircus/android-emulator-runner",
    license: "Apache-2.0", licenseUrl: "https://github.com/ReactiveCircus/android-emulator-runner/blob/main/LICENSE",
    platforms: "Linux or macOS GitHub Actions runner with virtualization support",
    setup: "Higher · GitHub workflow and instrumented tests", cost: "No paid tool license or API key. Requires GitHub Actions. Runner usage may be billed.",
    quickStart: "Add the action using its upstream example. Match the API to your test target and run your project's connectedDebugAndroidTest task.",
    tryUrl: "https://github.com/ReactiveCircus/android-emulator-runner#usage--examples",
    keywords: "android github actions emulator ci testing release instrumentation connectedDebugAndroidTest",
  },
];
