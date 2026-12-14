+++
date = 2026-12-07T09:00:00
description = "Can a Linux PC build, sign, and install an iOS app without a Mac? Ten answers from my open-source Kotlin Multiplatform agent skills and my own builds, with their limits."
draft = false
slug = "can-you-build-ios-apps-on-linux"
tags = ["ios", "kotlin-multiplatform", "linux", "agent-skills", "ai", "agentic-coding"]
title = "Can You Build iOS Apps on Linux? Yes, you actually can"
layout = "layouts/blog.tsx"
+++

*Reading time: about 14 minutes.*

Can a Linux PC build an iOS app and put it on an iPhone? Short answer: it can, within limits. I wrote two agent skills for this. An agent skill is an instruction pack that a coding agent, such as Claude Code or OpenCode, loads for one kind of task. My first skill prepares a Linux machine. My second one builds, signs, and installs a Kotlin Multiplatform (KMP) app. Below are ten questions. Each heading gives my short answer. Each section gives my evidence and what my skills refuse to claim.

## TL;DR

- **Mac:** my default path needs none. You need a Linux machine, an Xcode SDK from Apple, an Apple Development certificate, and an iPhone.
- **Kotlin:** stock Kotlin/Native on Linux does not build Apple final binaries. My setup skill builds a small port from source in its repo: a Java agent and two adapters.
- **Signing:** your own `.p12` file and development profile work. OpenSSL 3 reads your password from a file, and zsign signs.
- **Device:** your iPhone needs Developer Mode, Trust, and its UDID in your profile. After your approval, `ideviceinstaller` installs your app on that one iPhone, over USB through usbmuxd or, optionally, over Wi-Fi through netmuxd. On iOS 17 and later, launch from Linux can stay pending.
- **Pure iOS apps:** possible, with a caveat. In my build of a large production app, Swift and Objective-C code compiled, signed, and installed. Storyboards, xibs, and asset catalogs did not compile, and that app crashed at launch.
- **Limits:** no `actool`, no qualified Linux signature verifier, and no claim of App Store acceptance.
- **Code:** [kmp-ios-on-linux on GitHub](https://github.com/syamsudotdev/kmp-ios-on-linux), MIT license.

## No Mac needed for my default path

**Every stage runs on Linux, from toolchain setup to an app on your iPhone.**

You still need four inputs from Apple:

1. An Xcode SDK, which you download from Apple under its license terms.
2. An Apple Development certificate with its private key, as a `.p12` file.
3. A development provisioning profile that lists your iPhone's UDID.
4. An iPhone with Developer Mode on (iOS 16 and later).

A Mac stays an option for one stage. As an alternative to my Linux port, my skills accept a Kotlin framework built on supported macOS.

[![Build path diagram, from top to bottom. My setup skill, kmp-ios-setup-linux, prepares a machine toolchain: Swift 6.4.1, xtool 1.22.2, zsign v1.1.3, an Xcode 27 SDK, and a Linux Kotlin/Native port. It hands off to my build skill, kmp-ios-build-linux. That skill builds a real iosArm64 Kotlin framework, stages it as a device-only XCFramework, wraps your existing Swift host app with SwiftPM, and packages an unsigned IPA with xtool. After two approvals, it signs that IPA with OpenSSL 3 and zsign. After one more approval, it installs your app on one iPhone by UDID. Launch on iOS 17 and later can stay pending.](/images/kmp-ios-linux-build-path.svg)](/images/kmp-ios-linux-build-path.svg)

*Tap this diagram to open it at full size. Red arrows mark steps that wait for your approval.*

## Stock Kotlin/Native needs a port for iOS builds on Linux

**Stock Kotlin/Native on Linux does not support Apple final-binary targets.** A Swift SDK alone does not change that.

My setup skill builds a port from source files in its repo. It ships no third-party binary. Its port has three parts:

1. **A HostManager Java agent.** In JVM memory only, it adds iOS ARM64 to Kotlin/Native's Linux host. It does not modify compiler jars.
2. **A libtool adapter.** It writes static Darwin archives with `llvm-ar`.
3. **A fat-archive adapter.** It reduces a universal archive to its baseline ARM64 slice.

iOS platform libraries come from JetBrains' official macOS Kotlin/Native archive. Setup takes only its iOS ARM64 members.

**One Gradle setting matters most.** Without a binary option, `enableDebugTransparentStepping`, set to `false`, Kotlin/Native 2.4.20 on Linux aborts at `DebugInfoC.cpp:96` with exit value 134. Two more settings are required, and my preflight script fails when one is missing.

## You download Xcode from Apple yourself

**From Apple, through you.** You download Xcode 27 as a `.xip` file from [Apple's developer downloads page](https://developer.apple.com/download/all/), under Apple's license terms. My repo does not include it.

1. Setup records your `.xip` file's SHA-256 hash. That hash identifies your file. It does not authenticate Apple's certificate chain.
2. `scripts/install-sdk.sh` runs `xtool sdk install` with that file.
3. One shared SDK per machine serves every project. A record file, `env.sh`, holds its path as `KMP_IOS_SDK`.
4. Setup checks it with `swift sdk list`, plus its `SDKSettings.json` and `toolset.json` files.

## Your own certificate can sign your app

**You need a `.p12` file and a matching development profile.** A `.cer` file without its private key is not enough.

Two shorter routes did not fit:

- xtool's `--sign` uses xtool's own Apple login, not a `.p12` file that you supply.
- zsign v1.1.3 takes a `.p12` password as a command argument, which exposes it in process arguments.

My route has two parts. First, before any key extraction, my agent checks that your `.p12` certificate's fingerprint matches one in your profile. Then one guarded script runs:

1. OpenSSL 3 decrypts your key. It reads your password from a file with `-passin file:`, never from chat, arguments, or environment variables.
2. Your decrypted key goes to memory-backed storage: `$XDG_RUNTIME_DIR` or `/dev/shm`.
3. zsign signs with that PEM key and certificate.
4. A shell trap deletes those key files on success, failure, or interruption.

This script ran once end to end with zsign v1.1.3 and left no key material behind. Its guard checks were tested separately with non-secret files. Signing and private-key handling are two separate approvals.

## Install works; launch on iOS 17+ can stay pending

**Installing works from Linux, but launching depends on your iOS version.**

1. You prepare your iPhone, as in "What your iPhone needs" below.
2. Your agent lists devices and uses one UDID that your profile covers. It never selects all devices.
3. After your approval, `ideviceinstaller` installs your app on that UDID. Your agent picks its syntax from `ideviceinstaller --help`: Debian 12 uses `--udid <UDID> --install <ipa>`, and Debian 13 uses `-u <UDID> install <ipa>`. This route needs no new Apple login.
4. Your agent checks your app list for this build's bundle ID and version. Only then does its report say `Installed`.

If a TestFlight or App Store build with that bundle ID is already on your iPhone, your agent tells you that this install replaces it and asks first.

**Launch is where Linux stops short.** Launch goes through xtool and debugserver. On iOS 17 and later, debugserver needs Apple's CoreDevice developer tunnel, and my workflow has no verified Linux route to it. In that case, you open your app by hand. My report stays at `Installed`, with launch pending. `InstalledAndLaunched` needs real evidence of both install and launch.

### What your iPhone needs

**Your iPhone needs Developer Mode, Trust, and a listed UDID before any install.** My tested route also pairs it over USB first.

1. Turn on Developer Mode (iOS 16 and later). Open Settings > Privacy & Security > Developer Mode, turn it on, restart, and confirm Turn On.
2. Connect your iPhone with a USB cable, unlock it, tap Trust, and enter your passcode. Pair over USB first, even if you plan to use Wi-Fi later.
3. Check that your development profile lists your iPhone's UDID. My preflight script checks this too.
4. Install device tools on Debian: `apt-get install --no-install-recommends usbmuxd libimobiledevice-utils ideviceinstaller`.
5. Check readiness. `idevice_id --list` shows your UDID, `idevicepair --udid <UDID> validate` succeeds, and `ideviceinfo --udid <UDID> -q com.apple.security.mac.amfi -k DeveloperModeStatus` prints `true`. A warning about an unknown domain from this query is expected.

Developer Mode does not allow unsigned apps. Your app still needs a valid signature and a profile that covers your iPhone.

### Optional: usbmuxd or netmuxd

**All device tools talk to one daemon through one socket, and you pick which daemon runs.** Run only one of them.

- **usbmuxd** works over USB only. Its [README](https://github.com/libimobiledevice/usbmuxd) says udev or systemd starts it when you plug in an iPhone, and it exits after your last device unplugs. It serves `/var/run/usbmuxd` and keeps pair records in `/var/lib/lockdown`. Debian's package is my default route, and you start nothing by hand.
- **netmuxd** is one daemon for USB and Wi-Fi. Its [README](https://github.com/jkcoxson/netmuxd) calls it a replacement for usbmuxd and builds it with `cargo build --release`. In my runs with v0.4.3, it served that same socket and read those same pair records. I have not tested its latest release, v0.4.4.

To use netmuxd:

1. Pair your iPhone over USB first, as above. netmuxd reads that pair record. I have not tested a first pairing over Wi-Fi.
2. Stop usbmuxd and keep it off: `sudo systemctl mask --now usbmuxd`. Only one daemon can listen on that socket.
3. Start `netmuxd`, for example from a systemd unit. `netmuxd --help` lists its options.
4. Turn on Wi-Fi connections for your iPhone. My notes use `pymobiledevice3 lockdown wifi-connections on` for this. netmuxd's README does not describe this step.
5. Keep your iPhone and your Linux machine on one subnet. netmuxd's README says that a device on another subnet drops its connection, with a "broken pipe" error.
6. List Wi-Fi devices with `idevice_id -n`, because `idevice_id --list` shows USB devices only. Add `-n` to each `idevicepair`, `ideviceinfo`, `ideviceinstaller`, and `idevicecrashreport` command for a Wi-Fi device.

**My Wi-Fi evidence comes from two runs.** On 2026-11-05, on iOS 27.0.1, a whole run used Wi-Fi only, through netmuxd. `ideviceinstaller -n` reported `Install: Complete`, and `pymobiledevice3 developer dvt launch` launched my app. On 2026-11-18, on iOS 27.2.1, `ideviceinstaller -n` installed an app over netmuxd again. My published skills do not use pymobiledevice3 yet, and my iOS 17 launch rule above stays.

**In a container, your relay stays as it is.** netmuxd serves your host's socket path, and my relay from "Docker works, with a usbmuxd relay for your iPhone" below and `USBMUXD_SOCKET_ADDRESS` need no change. One caveat from my 2026-11-05 run: pymobiledevice3 did not accept a `UNIX:` prefix in `USBMUXD_SOCKET_ADDRESS`.

## A blank app icon comes from a missing `actool`

**Linux has no `actool`.** Xcode uses `actool` to compile `Assets.xcassets` into `Assets.car`. Without it, xtool packages no asset catalog, and your home screen shows a blank tile.

My fix runs before signing, because a signer seals every file in an app bundle:

1. Take your largest icon image, usually 1024 × 1024 px, from `AppIcon.appiconset`.
2. Resize it with Pillow to `AppIcon60x60@2x.png` (120 px) and `AppIcon60x60@3x.png` (180 px). iPad apps also get 152 px and 167 px sizes.
3. Put those PNGs next to your app's executable and add `CFBundleIcons` to `Info.plist`.

Other asset catalog content, such as colors and images for `UIImage(named:)`, still needs `actool`. It stays a known limit. My icon fix is confirmed on one iOS version, iOS 27.0.1. Other versions are unconfirmed.

## Docker works, with a usbmuxd relay for your iPhone

**A container needs care in two areas: install paths and device access.**

- Setup records whether it runs in a container and whether its root file system is read-only. A read-only or non-root container gets a local-extraction route instead of system packages.
- A container sees no iPhone by default. My skills prefer a usbmuxd relay socket over USB passthrough, because a relay needs no privileges in your container. usbmuxd is an iPhone USB connection service.
- Your host runs `usbmuxd` and keeps pairing records. A `socat` relay exposes its socket in a folder that you bind-mount, and `USBMUXD_SOCKET_ADDRESS` points device tools at it.
- After you add a mount, recreate your container, for example with `docker compose up -d --force-recreate <service>`. A plain restart keeps old mounts.

## Pure iOS code builds; storyboards and xibs do not

**App code got through my Linux build, but Interface Builder files did not.** My published skills cover KMP projects only. This answer comes from my own build of a large production app on 2026-11-18, not from tests in that repo.

- **Code compiles.** That app has thousands of source files, including hundreds of Objective-C files. All Swift and Objective-C code compiled: more than 4,000 build tasks in under 5 minutes. Its IPA signed and installed on my iPhone.
- **Interface Builder is my wall.** Apple's `ibtool` and `actool` do not run on Linux. Without them, storyboards, xibs, and asset catalogs do not compile. My app's bundle had no compiled launch storyboard, and my app crashed at launch.
- **An open-source `ibtool` did not close that gap.** It compiled only 85 of 187 storyboard and xib files in my test.
- **Mixed Swift and Objective-C needs a real `.xcodeproj`.** `Package.swift` alone cannot build one target that mixes Swift and Objective-C with a bridging header (SE-0403, not accepted). xtool 2.0.0-beta.1 builds `.xcodeproj` files on Linux.

## Six limits stay unverified, from signatures to full app builds

**My skills name their limits instead of hiding them.** Each build report uses one of six outcome names:

| Outcome | What it means |
| --- | --- |
| `Blocked` | A required input or approval is missing. |
| `UnsignedIntermediate` | An unsigned IPA exists. For a default goal, this is not success. |
| `SignedIPAProduced` | A signed IPA exists, with static evidence. Full static checks are a separate result. |
| `DevicePending` | Device access or install approval is missing. |
| `Installed` | Your iPhone's app list shows this build. |
| `InstalledAndLaunched` | Install and launch both have evidence. |

1. **Signatures.** My workflow qualifies no Linux verifier for CodeDirectory, CMS, sealed resources, and nested signatures. Signer exit codes and zsign `-C` do not prove integrity. Static checks cover ZIP integrity, plists, `MH_EXECUTE`, device platform, resource hashes, and entitlements. My reports say `SignatureVerified` or `InstallabilityProven` only after a capable verifier supplies evidence.
2. **Launch on iOS 17 and later.** My skills have no verified Linux route, as in "Install works; launch on iOS 17+ can stay pending" above.
3. **Runtime and App Store.** An install does not prove every runtime feature, and archive checks never mean App Store acceptance.
4. **Some inputs.** My toolchain manifest marks values that it could not resolve as `Unknown`, for example a JDK download source and digest.
5. **Other distributions.** Adaptations outside Debian are not automatically validated.
6. **A full app build with my newest Gradle settings.** My evidence for those three settings covers a minimal KMP library framework. A full application build with them is not yet tested.

## Debian 12 is my baseline; other distributions need research

**My recipes start from Debian 12 on x86_64.** A complete fresh Debian install is not clean-room tested. Debian 13 has notes. Any other distribution needs research first.

- On Debian 13, Debian 12's Swift build runs. Among its `usr/bin` ELF files, only `lldb` and `lldb-dap` miss a Python 3.11 library, and builds use neither.
- A Debian 13 container can have `sqv` but no `gpg`. Setup then checks Swift's signature with `sqv`.
- On another distribution, your agent researches official Swift, xtool, and distribution docs, then adapts. It does not promise musl or another CPU architecture.

My skills treat these versions as a baseline, not as requirements. Your agent selects versions by project compatibility.

## Try it yourself

**You need a KMP project with an `iosArm64` framework and a real Swift host app.** This is an outline. My [README](https://github.com/syamsudotdev/kmp-ios-on-linux) has more.

1. Install both skills: `npx skills add syamsudotdev/kmp-ios-on-linux`. Or copy both folders from `skills/` into your agent's skills folder, for example `~/.claude/skills/` or `~/.config/opencode/skills/`. Install both, because they link to each other.
2. Download Xcode 27 from [Apple's developer downloads page](https://developer.apple.com/download/all/).
3. Ask your agent: "Set up this machine to build the iOS app of this KMP project." Approve its host changes.
4. Keep your `.p12` file, password file, and profile in owner-only folders outside every repo. Create an empty password file with `install -m 600 /dev/null <path>`, then write your password into it with an editor.
5. Ask: "Build a signed development IPA of this project for my iPhone." Approve signing and key handling.
6. Prepare your iPhone, as in "What your iPhone needs": turn on Developer Mode, connect it by USB, unlock it, and accept Trust. Check it with `idevicepair --udid <UDID> validate`. For Wi-Fi, replace usbmuxd with netmuxd, as in "Optional: usbmuxd or netmuxd".
7. Approve your install. After a new commit, ask: "Rebuild the IPA from the latest commit and reinstall it on the device."

## Side notes

- **Approvals.** My skills ask before host changes, before signing, before handling a private key, and before a device install. Invoking a skill does not grant install approval.
- **Leaks.** If a secret leaks, your agent stops and warns you without repeating it, and recommends rotation.
- **Rebuilds.** `git archive` drops submodules, Git LFS objects, and ignored files such as `local.properties`. My build skill adds each required one explicitly and lists it.
- **One-pass preflight.** `preflight.sh` finds every wall in one pass, not one wall per attempt. When an attempt fails in a new way, my rule is to add a check for it.
- **No endorsement.** This project is not affiliated with or endorsed by Apple or JetBrains. xtool and zsign are community tools.
- **Versions in this post:** Debian 12, Swift 6.4.1, xtool 1.22.2, Xcode 27 SDK, Kotlin/Native 2.4.20, and zsign v1.1.3, from repo commit `ec67e7d`.
