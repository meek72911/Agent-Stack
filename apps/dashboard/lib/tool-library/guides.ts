import { type CollectionId, tools } from "./catalog";

type Guide = {
  id: CollectionId;
  label: string;
  title: string;
  summary: string;
  time: string;
  keywords: string;
  defaultTool: string;
  reason: string;
  prerequisites: string;
  alternatives: { tool: string; when: string }[];
  steps: { title: string; detail: string; command?: string }[];
  outcome: string;
};

export const guides: Guide[] = [
  {
    id: "website-launch",
    label: "Website launch checks",
    title: "Check a website before launch",
    summary: "Find slow pages, broken links, and accessibility issues before you share the URL.",
    time: "15–25 min",
    keywords: "ship deploy site website web launch audit seo slow pages lighthouse core web vitals broken links performance a11y accessibility markup",
    defaultTool: "lighthouse",
    reason: "Lighthouse gives you a first pass on four launch categories from Chrome DevTools, with actionable findings for the page you tested.",
    prerequisites: "Use desktop Chrome and a running local or staging URL. Pick the homepage and one important page such as checkout or contact.",
    alternatives: [
      { tool: "pa11y", when: "Use Pa11y for repeatable accessibility checks in CI. Also complete the flow by keyboard." },
      { tool: "lychee", when: "Use Lychee to scan Markdown and exported pages for broken links when your project has many pages." },
      { tool: "nu-checker", when: "Use Nu HTML Checker when you need specific markup errors and line numbers." },
    ],
    steps: [
      { title: "Open the page in a clean session", detail: "Use an Incognito window with extensions disabled. Close unrelated tabs and open DevTools. Start at the exact URL visitors will use." },
      { title: "Run a mobile navigation audit", detail: "In the Lighthouse panel, select Navigation and Mobile. Enable Performance, Accessibility, Best Practices, and SEO, then click Analyze page load." },
      { title: "Fix a finding and rerun", detail: "Pick one concrete issue, such as an unlabelled form control or an oversized hero image. Apply the fix, rerun with the same settings, and compare the named audit and its measured result." },
      { title: "Check a real route through the site", detail: "Repeat the audit on your second page. With the keyboard alone, reach the main action and verify visible focus and form feedback. Open key links and confirm each destination loads." },
    ],
    outcome: "You have two reports, a list of remaining issues, and before-and-after evidence for the fix you made.",
  },
  {
    id: "phone-to-pc",
    label: "Phone-to-PC file transfer",
    title: "Send a file from Android to Windows",
    summary: "Move a file between your phone and PC, starting with a transfer over Wi-Fi.",
    time: "5–10 min",
    keywords: "send a file from android to windows iphone mac ios macbook wifi transfer phone pc laptop nearby share photos videos usb cross network file copy",
    defaultTool: "localsend",
    reason: "LocalSend discovers nearby devices over Wi-Fi and transfers original files without requiring an account or internet access.",
    prerequisites: "An Android phone and Windows PC on the same trusted Wi-Fi, plus a small sample file. Wired Ethernet can work if the PC and phone share a local network.",
    alternatives: [
      { tool: "pairdrop", when: "Use PairDrop when app installs are blocked. Open it in both browsers. Temporary rooms are available for transfers across networks." },
      { tool: "adb", when: "Use ADB if Wi-Fi is unavailable and you already have a USB data cable and an authorized development computer." },
      { tool: "croc", when: "Use croc if both ends are computers on different networks and can run the CLI." },
    ],
    steps: [
      { title: "Open LocalSend on both devices", detail: "Install LocalSend from the official download page. Open it on Android and Windows. If Windows prompts, allow LocalSend on your private network." },
      { title: "Choose a file and the receiving PC", detail: "On Android, open Send, pick a file and select the device name shown by LocalSend on Windows. If discovery is empty, check for guest Wi-Fi isolation or a firewall rule on the private network." },
      { title: "Accept and open the received file", detail: "Accept the request on Windows. Open the saved file from the destination folder shown in LocalSend and check its name, size, and contents against the original." },
    ],
    outcome: "The PC has an intact copy in LocalSend’s configured receive folder. Open it on Windows to confirm the transfer.",
  },
  {
    id: "android-release",
    label: "Android release preparation",
    title: "Smoke-test an Android App Bundle",
    summary: "Validate an AAB, install the generated splits, and run a release smoke test.",
    time: "15–30 min",
    keywords: "prepare android release build aab app bundle install validate apk test play store signing split bundletool app publish",
    defaultTool: "bundletool",
    reason: "bundletool generates the APK splits a target device needs from the same bundle you intend to release.",
    prerequisites: "Your app-release.aab, Java, Android SDK Platform-Tools on PATH, and one running emulator or authorized test device. Use a test device or profile to avoid touching user data.",
    alternatives: [
      { tool: "jadx", when: "Use JADX to inspect the generated APK’s manifest or DEX contents." },
      { tool: "apktool", when: "Use Apktool to review decoded resources, such as strings or packaged icons, in a generated APK." },
      { tool: "emulator-runner", when: "Use Android Emulator Runner when you already have instrumented tests and want repeatable CI coverage." },
    ],
    steps: [
      { title: "Download the JAR and validate the AAB", detail: "Save the official release JAR as bundletool.jar next to your AAB. Validation should finish without errors.", command: "java -jar bundletool.jar validate --bundle=app-release.aab" },
      { title: "Build the test APK set", detail: "Run adb devices and confirm exactly one authorized target. Create a throwaway test keystore once with keytool, or use an existing test keystore and its alias. Supply that key to bundletool and enter its password when prompted. Use a clean test device if an installed copy uses a different key.", command: "adb devices\nkeytool -genkeypair -keystore release-test.jks -alias smoke-test -keyalg RSA -keysize 2048 -validity 365\njava -jar bundletool.jar build-apks --connected-device --bundle=app-release.aab --output=app-test.apks --ks=release-test.jks --ks-key-alias=smoke-test" },
      { title: "Install and exercise a core flow", detail: "Install the APK set, open the app, and complete your main flow. Check first launch, permissions, and a cold restart. Record the device, Android version, version code, and result.", command: "java -jar bundletool.jar install-apks --apks=app-test.apks" },
    ],
    outcome: "You have a validated AAB, a device-specific APK set, and a recorded smoke-test result for the device you used.",
  },
];

export function getTool(id: string) {
  const tool = tools.find((entry) => entry.id === id);
  if (!tool) throw new Error(`Guide references missing tool: ${id}`);
  return tool;
}
