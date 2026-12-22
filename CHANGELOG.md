# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). You can also read it on our [website](https://fchat-horizon.github.io/docs/changelog.html).

## [Unreleased]

## [2.5.6] - 2026-12-22

> [!NOTE]  
> We are planning on reworking the character matcher feature(s) considerably in the nearby future. If you have the time to, please fill in [this survey](https://forms.gle/YF4osawLApJXkmCF9) so we can take your opinions into consideration.
> Thank you for your time.

### Changed

- The character count number is, once again, visible in mobile-sized views. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e98d6c02237cf3d3637d2dd95721e9b43624a086)
- Restoring a data backup with a different log directory in its settings now gives you a proper heads-up telling you where it will actually save your data. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/37e91b7f591e2d69681a25869e94c8367144ec73)
- You can now clear your current status message from the status picker window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fff0e52d9993c9e03ed476092930049088e1df54)

### Fixed

- Fixed the dictionary lookup context menu not hiding site headers for Merriam-Webster and Wiktionary. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7a7d10828e5a0488b7ace1209b2f8ae3d3774e88)
- Fixed profile info columns under the "Info" tab not matching the site's order. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0579745d86a66a69efc1f4e753b8f91bc67323f3)
- Fixed the typing indicator getting stuck if your DM partner logs off mid-typing while having sign-in messages disabled in the settings. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f664b773a8af6ec72e536b8f247d2de69a58acf8)
- Fixed the memo hint in DMs showing the memo text for the wrong character if you edited someone else's memo while looking at a DM. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3fde4c04b35f767ae149800c2fb422271bf8b5ee)
- Fixed issues with the status picker being overzealous in counting certain emoji for its limit (which the server doesn't), and not highlighting the correct status from your history. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4ad668036c7ade3858dac7862f800892aa9bf873)

### Development

- GitHub issues are only marked as stale if they have been triaged. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1e5f944f2b8deede7b6433911acbf507f3327f9b)
- Moved some `log.info()` cases to `log.debug()` to reduce system log spam. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6348f337969bbd1baadfc6f14ca76c0869e0cc66)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1141 by @PandoraHopes
  - This is their first pull request! 🎉

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.5.5] - 2026-12-12

### Changed

- High contrast mode now applies to even more places, like many generic buttons, text blocks, or custom menu items. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fe178523d5bd046494f78e9a0905f995bb846d47)

### Fixed

- Fixed sound theme volumes always resetting to 100% after reopening the settings window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/69ac9216a3974a0568e3911194bbf763c2ea6bdd)
- Removed the old F-Chat Rising profile cache upgrade spinner that showed at after a new update. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a2e2965131610c85433234c2613a16f39201cf35)
  - This should reduce cases where idle GPU usage would go up, especially if the window was visible but not in focus. Yes, really. I wish this was a joke.
- Unchecking "Save login info" now actually forgets your login. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5fd8aa0d87450dcc50c24b2e1ed476c9ccc72945)
- Fixed issues where text and buttons in the character select screen tips would clip weirdly when changing screen sizes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b220a2116a58a4163b08418bfe71112731805328)
- Fixed a vanilla bug where switching between window widths would leave the left sidebar's dimmer visible if you opened it in a narrower viewport. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8eff9419376c464314849ba4271f1b51274d56d9)

### Development

- Added CI jobs for managing issue tracker and PR item states for the project board automatically. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/52b71df983ceae4e7d9f73587b77906951c3c02d)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1122 by @CodingWithAnxiety

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.5.4] - 2026-12-03

### Added

- Added a 'High contrast matcher colors' setting under Accessibility, based on the pre-2.5 matcher colours, but with text contrast that meets accessibility guidelines. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1f4e6b656b401f8b46ca16e7f13b21fbbc5fa966)
  - This is already included if you have High-contrast mode or a color blind mode enabled, so the setting is locked on in those cases.
  - The "Great"/ Fave colour is still a bright blue, instead of a bright green though. This is for consistency with the website.
- Trying to restore a log export from the Logs window (HTML or text files) in the backup importer now tells you why that doesn't work and what to do instead, rather than just saying there's no data to restore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a5547f105aa827c768838888ec0023ec6fd25cda)

### Changed

- Split the 'intersex' smart filter into individual gender options. If you had it enabled, it'll be automatically converted to the new format. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/04fd2d7bb5e33f0b34797c2a4811a1fd21bd52ce)
  - We originally said we weren't going to bother try and change things anymore for the old F-Chat Rising smart filer system, and instead would rather put that effort into a full-on rework with better performance and options, but this was an easy enough change and requested by some people.
- Complete color blind mode now also adds icons to matcher blocks in the kink list. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/84e202a5313eca08617d306d4f0410d402d560ab)
- Fixed number settings fields' (like font size) override button only working if you clicked the icon inside. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/790d39e8885a3acd02cdc8807319082abd58c3f7)
- Fixed the Nix flake using the wrong version of Electron. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/628d9cbd8d777d8fee81eeee49e5605ef3e645f9)

### Fixed

- Fixed auto ads being queued for sending (ie, to prevent them from being sent the exact second you send a message) not being removed from the queue if you end a campaign. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f3cdcbabd0aa06cc4383bb6e2b88856622654fed)
- Fixed the quick switcher dying if any of the search result names match a Javascript primitive. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/008e070a561966e4d181dd3d4fe47f1f8cf11dd1)
- Changed a visual nitpick with the sidebar button colours not matching under some circumstances. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6d489c743733db438d3fe47952977b8c84ed2ccf)
- Fixed 'Check for updates' in the menu not doing anything if you had automatic update checks disabled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ac4b25da442580c1453372c08040e0fb9a7ca9f7)
- Fixed clicking the pin button for PMs opening the same PM. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8bb704265911b43029ac8170cda98baf11fa4180)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1010 by @CentralSmith
- https://github.com/Fchat-Horizon/Horizon/pull/1099 by @freenutsxd

Non PR'd changes by @FatCatClient

## [2.5.3] - 2026-11-28

### Added

- You can now duplicate ads in the Ad Editor menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d0e61766d05daab6d1632c03b5fa227e7e1e1053)

### Changed

- Cleaned up the Moon Prism theme's jank snowflake rules and gave it a proper `info` colour. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1f4cbbbc631cd9ba2f99c930c11b7b8952231570)
- Improved toggle colors for pinned image/ character preview buttons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/59c3cf7b91c875e9e3a94ee7272c9e97140e77f1)
- The default focus outline is no longer a harsh pure white. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/95ac4db74a2d8bbef08cd12d1a326969e9162784)

### Fixed

- Fixed the ad timer being invisible in channels that only allow ads. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ac237a1976394e8fbb58b34f6f8e5c2d46f0ebf5)
- Fixed the quick switcher (Ctrl+T) not showing the 'Open conversation with X' option if one of the search results starts with your search query (Ie. "Jimmy McGill" being a recent conversation wouldn't let you use this to open one with just "Jim"). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6f6d417fef602ea49b32147de6c52ecca4fdf45e)
- Fixed massive (40,000+) bookmark/ friend lists freezing the 'All' tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/74ebb4ee4688ca87528a4d6e192f2c6e21b2cec5)
- Fixed the 'Clear recent conversations' button being oddly positioned. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b5691d093b8885a6702b9f79f1a8c83617a3cbcd)
- Fixed a 3.0 bug with non-ASCII characters not working for ping words. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0c45ba3a6be907dcdf347f3eb3db517a3862eb8d)
- Fixed being kicked or banned from a channel keeping it in your mouse navigation history (back/ forward buttons). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/965928c8357bc4438820ed8222bb41aee16ddb38)
- Fixed an F-Chat Rising bug that made the Chat/ Ads switcher locked while ads are auto-posting. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5e788cc9b5f83eeb9d58d2511f88cb995d518c36)
- Fixed the profile cache bringing back removed kinks, memos, linked characters, friends and images after a restart. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f7d67cef2ea8aaa84bb3c7dd5335099adb022557)
- Fixed window tabs overlapping the control buttons when the window is narrow and tabs have longer names. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dceea1e597664c03a021951876fa34d5652c0ed6)
- Fixed staff broadcast messages marking the console as having an unread mention while it's in focus. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bf64598e442f940e2ed003d6d09ea634c65c48b4)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1088 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1089 by @freenutsxd

Non PR'd changes by @FatCatClient.

## [2.5.2] - 2026-11-24

### Added

- You can now clear out your recent conversations (both private and channels individually) right from the 'Recent conversations' dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b26ba378640bf9b36d1ede3783c1f16f2b41295d)
- Clicking a global value for a setting that uses lists (like ping words, disallowed BBCode tags, etc.) now lets you disable it for that specific character, while keeping it available for other characters. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ba4b234996b3dbd3116065df6e099f2f00e7999d)

### Changed

- Scrolling through the members list in a channel now keeps individual names in place if new members join/ leave, instead of moving them around right underneath your cursor. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0bee7f5caf11771b73450f04a081d25c69cf577b)
- Swapping between sending chat/ ad messages in a channel now shows both ads and chat messages if you were viewing the other mode. [[Comiit]](https://github.com/Fchat-Horizon/Horizon/commit/31aba3bc2f8467cd68ff677fddd2cedc0c607b9b)
  - This also gets rid of the mode toggle button in channels that only have a single mode.

### Fixed

- Fixed the matcher running on your own character, wasting resources and showing useless match reports. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/051b15d60e44406e80c2ff2786d06eef1178a2e9)
- Fixed the global settings migration prompt overwriting data if called from a second tab by logging into two characters quickly at the same time. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/153fc7d920bf7bf0f26e948f4037b5704c892943)
- Fixed clicking outside of the settings migration prompt closing the dialog (which was treated as if you selected the "Start fresh" option). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c248c36522aa687bc70c68a5c8703831b21fcb3d)
- Fixed stray `settings/` folders being created in your logs directory if you save settings while not being connected in one of your opened tabs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3f9290938038f524abfc2bafe6a813644755eb1e)
  - You're free to delete this folder if you still have it in your logs. It doesn't do anything.
- Fixed the Wilted Rose and Moon Prims themes having matcher colours that don't fit their themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c64226aa1e610ef24a3160193314acd60c29550e)
- Fixed tiles on the character select screen freaking out if you hover your mouse right underneath them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ee8f6d8b72f279633139bc1c2123f0775ad6e6f)
- Fixed issues where not all F-List API requests were handled through an HTTP proxy, if you had one set. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8b78371c8c83c43486c6efa7e2190d3cec25f25a)
- Fixed a niche case where repairing logs for messages over 60K characters would fail. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4d86452e608a4b6d1cd7631e4f5a42193a95f501)
  - This is a niche case, since the F-Chat server itself rejects these messages, but in theory you could attempt to send these and have them in your local logs still.

### Development

- Added a CI job and script that checks for Electron and Node imports in shared modules, so we can begin decoupling them later on. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/036db3467e543a81442f02a203fb84756f15183d)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1008 by @CentralSmith
- https://github.com/Fchat-Horizon/Horizon/pull/1009 by @CentralSmith
  - These are their first pull requests! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/1064 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1014 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1066 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1068 by @FatCatClient

Non PR'd changes by @FatCatClient.

## [2.5.1] - 2026-11-18

### Fixed

- Fixed a vanilla bug with spoiler tags not working in exported HTML logs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0252e83aa064f3be64fe17fdcd329d921c68aad1)
- The ad launcher now respects channel group orders. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c8dad699e6c155c6627ad2328d903c38c5e8c55e)
- Fixed an F-Chat Rising bug for characters with names matching certain Javascript prototypes breaking your conversations and 'Recent Conversations' list from loading. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/66fdca286ae6ad4505be9e580a86c745b8690a7d)
- Fixed a vanilla bug with closing a PM while you're typing not resetting your typing status for that conversation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1053e5c23453c41b5388467ae378d340a23676f8)
- Fixed your status text in the sidebar wrapping over other elements with larger font sizes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e5d02e6456d136a5a382cd09e716f1f8e8c6f4bf)
- Fixed the per-character 'disallowed BBCode tags' setting replacing the global list, instead of adding to it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d61300537a7a8b2ea485b866562f523c697bb96a)
- Fixed a vanilla bug, where if you disconnect without having a status set, you would send your bookmarks an empty status when you reconnect afterwards. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f1e820d6a1bd9c6d661f0ce22d6f7fe0408e2351)
- Fixed a couple of issues with ages parsing for the matcher/ smart filters: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/24f23b6622cb5165444cf875b253f923d649ae01)
  - Ages written in Unicode semifonts now parse as if they were written in ASCII, ie "𝟑𝟓" is now correctly interpreted as the number 35.
  - Commas used for triple digits don't cut off ages anymore. So "1,000" means 1000, not 1.
  - Added a few more emoji to be parsed as meaning -10.
- Fixed the help text for the 'Always open in incognito' setting starting on the same line as its label. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2a202d00d960c797a2130faabd83b437db24e4e4)
- The add moderator field in channel management is a lot less fat, and now uses an input group with an icon button. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/168b5db1056d06778a17b17c0c7e2200c0bfc283)
- Name, filter, and search fields no longer autocorrect what you type. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dcc1b0466a5a2686ec9dbe9bd0e315c801494cfb)
  - This is mostly for downstream releases (Solstice).
- Fixed dialogs opened from the profile viewer using its grow/ shrink animation, instead of sliding in/ out like every other dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a1e1331b839d5af422ec7727170c84a342c3ffd6)
  - The profile viewer also respects your system's reduced motion setting now.

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/1032 by @pnoymnoy
  - This is their first contribution! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/1057 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1062 by @freenutsxd

## [2.5.0] - 2026-11-16

### Added

- Settings rework! Everything is now in a single menu, and you can set chat settings globally. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/725af0eb9acca4e48c4934c8bae64d2f7d7e972b)
- Added a high-contrast mode setting. It's under "Accessibility" in the new settings menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d464c6c44d410f2ac6c30aff844b5ec04c3f62e5)
- New colorblind settings for different types of color blindness. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b95ae133dc1ffa3856edb921ee629c66acff13f9)
  - These are also found in the accessibility tab now.
- Split the "Log messages" setting between one for PMs, and one for channel messages. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ba9e46468f5d987a123b9fa35e86a0e061e4ddb)
  - If you have previously disabled the log messages setting, you'll _also_ need to disable this new one. It's enabled by default.
- When you copy over settings from one character to another, you can now individually select whether to copy over ads, settings, channel groups/ pins, favourite eicons, hidden users, and status history through checkboxes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f47fd38ca857370c99d81e861ae01d0e742c4028)

### Changed

- New app icons: Featuring a new version of the Windows/ Linux icon, the MacOS one, and the .dmg archive. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/359493d8ee924ce929b5b911bf1d45573bebd895)
- Changed matcher-related colours to a theme-based set of blue, green, yellow/ orange, and red. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d2d896b7d407a2e4ecbc66a5f41769b990dd9cb2)
  - This makes the colours both more consistent with our themes, while also making it more consistent with the actual F-List website (which uses those same colours for the kink columns, and comparer).
  - We also felt the old colours were too "authorative", while we personally think the matcher should be more of a suggestion, rather than directly telling you what's a good match or not. We hope that the more subtle colours will help get this across.
- MacOS versions of Horizon now use unstyled, floating scrollbars instead of static, custom ones. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3493ef0ecc9db29d41e37ef58768b912aa318b7c)
- The changelog window (when updating, or when manually checking the version number) now also shows info about older versions of Horizon. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9cd63b554117da453ba613b1bb4f3c14a4b88aad)
  - If you've skipped a certain amount of updates, the window will show exactly which ones you've missed. If you just open the window by clicking the version number in the app menu, it will show all versions.
- For clarity's sake, data backups from the "Manage data" menu are now specifically refered to as "Backups". The word "export" is only used for exporting logs to .html or .txt, for reading purposes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dfdf092e4fb0b6e7fd3ec4740644614bebd432ef)
- The server status button in the sign-in now directs you to our own custom status page, instead of F-List's. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eac4b0a9866605293c5c7239406ca81ed237d4b9)
- Moved all profile viewer-related settings (auto expand kinks, and auto compare kinks) to App > App Behaviour. Since that's where the other profile viewer settings also are. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/620d57e6e393a921dbf963c148cff58bee162708)
- Made a whole bunch of components and menus more consistent with our Bootstrap themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2c69bd14372feb055fb792c44ce3701c268cda66)

### Fixed

- Switching back and forth between the console tab and a channel now keeps the members list as the active user list tab again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8031f4c015b4e27f9bdd2245658236ba87dbc0a5)
- Fixed issues where having specific combinations for logging messages disabled per-character (but enabled for a conversation) would not save your own messages. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dd2478288372f026df7db4139057d994c3d40ad3)

### Development

- Added a new member to `core` for platform-related functionality, to help decouple some Electron-specific code from the chat module. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8090bccd8f4fd0f91ccdb900d990cd73ae829505)
- Spellcheck language settings are now decoupled from Electron, and are automatically hidden from the UI if the platform does not expose any available languages.. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/16834353e94bad55405850bb11669ce1dfc4d004)
- Tab components now support a vertical mode, and allow you to prefix a title with icons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d2a309af74c90e07881479e2eda33327c2a59f89)
- Added a Scrollspy component. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4ae63cfb745edb2fba40715e090a840639767088)
- Fixed more issues where Webpack's watch command could fail due to watching files and folders in git-ignored directories (like `node_modules`) on macOS. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d9834b71f40675fa1448b508fee8c02fa730f2b6)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/640 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/956 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/964 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1001 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1021 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1021 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1027 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1031 by @freenutsxd

## [2.4.5] - 2026-10-28

### Fixed

- Clicking 'Hide ads' now retroactively hides that user's ads, instead of only hiding future ads sent by them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/977f6b748a045b87425b1d0119b188c5f3df53c1)
- Fixed the log viewer not showing new conversations (or new dates for existing conversations) until you reconnect. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2c682d12c76211b168dc0f451eab8f8e1cb9b14d)
- The Eicon picker dialog no longer shrinks to a very narrow size if a search result doesn't have a lot of entries. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c1c8eb2c8e6e0f26d539e8f16b8bff4fe85b58fa)

### Development

- Upgraded Electron to 43.8.4 (was 43.8.1) to resolve some potential security issues with NodeJS. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/115fe705028fe7fbd60ea9bdde7059b261e605e3)
- Upgraded the project build tools version of NodeJS to 24.22.1. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b1df0acf565f15a02094a9c55ad7fda276b98e2a)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/953 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/968 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1000 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/1005 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/1006 by @github-actions

## [2.4.4] - 2026-10-26

### Changed

- Messing up a slash-command by prefixing whitespace now warns you before sending it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c15f8446ef570c977d9d8b501fecdd75405b1685)
  - You can press Enter again to allow it through regardless.
- Reworked the bbcode editor/ chatbox and Eicon selector dialog to work better in mobile-sized viewports. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f37e73959ea03b7652d1f73aeed393ef7a52faff)
- Replaced the quick switcher's button icon with something more appropriate. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5093d25eb39359dbd93bfb816d4d31597c68adb3)

### Fixed

- Fixed an issue where native window controls fucked with the native window title bar setting, causing a window's content to never spawn. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/46d8c266ff6de432dbe4aeac89157a1de026063c)
- `openUrlExternally` only allows known URL schemes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c5ebb2214287d8f8081771ff6c785b6e24c55023)
- Fixed proportions for non-1:1 HQ profile pics in the profile viewer's match report. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cd90acb8744a278109a9028504d28ce477f136be)

### Development

- Added a CI job for typechecking. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/345836edda9ed756ad81aba9817ad685dcf08336)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/920 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/936 by @freenutsxd

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.4.3] - 2026-10-20

### Fixed

- 'Dullahan' profiles are properly categorized as fae now, instead of being considered equine. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b8644abf89e9e72868e08c054a701b1c9cb9f0ec)

### Development

- Upgraded to Electron 43.8.1 to solve an upstream security issue in Chromium. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/58287f7410b422da3e5a2809fe1158d5ea255e40)
  - Read more [here](https://emudhra.we-have-a-problem.com/).

## [2.4.2] - 2026-10-18

### Added

- Windows and Linux versions of Horizon now come with a proper, standalone portable release that does not require installation and keeps its data in a nearby folder. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/83618090439212d164ff695a18e8e70f51eb65b2)

### Changed

- Redesigned the status history menu to fix some jank and inconsistencies: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3ff0e70ba6983227c7d0e26cdb87694cddf7062f)
  - Statuses that are pinned are no longer also shown in the history list
  - Pinning a status no longer selects it as well, bc that's kinda dumb. Also, tooltips were added for those toggles
  - You can't click "Select" with nothing selected anymore
  - It just looks prettier :)
- The window control buttons on Windows and Linux now use your system's native look and features. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4dcab575a42ed3faa2108b272548d8efae37bbe4)
- Clicking the 'Check for updates' option in the app menu now tells you if there is no new update, instead of leaving you sad and alone with no answer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0a8b9f82299e7f485d1801edad9dc09c91b3b825)
- Some receiving/ giving kinks-- like Storytelling (Player)/ Storyteller (Narrator), now properly count their opposite versions as a match instead of trying to match two players together. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/25b84147b1be60ca14ff324ec4b29d376fd793ea)

### Fixed

- Fixed a regression where network-related disconnects would no longer attempt to automatically reconnect you. [[Commit]](https://github.com/Fchat-Horizon/Horizon/pull/985/changes/99f23494b24e88d45d6048423d3ed20b38190ac7)
- Fixed the first conversation you open in a session (the console) not being considered part of the navigation history when using your mouse's forward and backward buttons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/daa853efeca66888d378e7391fa52d97ca5467f4)
- Fixed issues where opening a new tab right after deleting a character on the website would keep that character in your list. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d27b234adb957c62f276013c91b1617bcbec176d)

### Development

- Upgraded to Electron 43 (`v43.7.6`) from `42.4.1`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fb0cf59b5bd2ea5ff4beeab930fbfefc016ae1b7)
- MacOS CI builds now ship a .dmg instead of a double .zip file. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c0bdde3a9f58edbac0d46281f425afcfa40a77e0)
- Various kink and matcher values now use their enum values instead of equivalent magic number values. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ec822e98c7b8fc11f0feb7bb6c6a8814c98bc2f0)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/915 by @snowsune
- https://github.com/Fchat-Horizon/Horizon/pull/922 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/944 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/949 by @snowsune
- https://github.com/Fchat-Horizon/Horizon/pull/971 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/977 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/985 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/989 by @CodingWithAnxiety

## [2.4.1] - 2026-10-06

### Changed

- A whole bunch of performance improvements related to user lists, the profile cache, and smart filters. _This includes the problem(s) with 2.4.0 where switching channels would cause a noticeable delay before scrolling down._
  - Fixed issues where the filter icon (for Smart Filters) would cause UserView components to render slowly, even if you didn't have smart filters enabled at all. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b6a967c8bd7ad7fae2a6738dc930c3260f80974f)
  - Channel members and the 'All friends/ bookmark' tabs are now virtualized. [[Channels]](https://github.com/Fchat-Horizon/Horizon/commit/4412e32785c6a9e1294de728c95126e19a41ae75) [[Friends]](https://github.com/Fchat-Horizon/Horizon/commit/b7db4ba9bd629f4ce84782c143432f0295c2480f)
    - This should solve noticable hitches when opening the members list of large channels.
  - Switching between channels now purges a character from the profile fetch queue, if it's no longer needed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/595a2f5b89126a14095b19a473bee44bc7b9f8b9)
  - Overall, things like switching between channels and tabs in the right sidebar should feel a lot snappier-- Even snappier than before!
- Various emoji and other phrases are now used to check if certain age-related preferences or smart filter options are triggered. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/255f92408e7266448ae5c5adaeba395105be44f8)
- Added some tips to the Solstice sync tool, with common network issues that might provide problems. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4e35b838f3026032ec12c855d69c726e47a74737)
- Updated localization files. [[Spanish]](https://github.com/Fchat-Horizon/Horizon/commit/e42f989b2a9d392e96f656671bd83bf43a6b28ec) [[French]](https://github.com/Fchat-Horizon/Horizon/commit/a8b89c59751ccee470435fdf1f1a7eb752d888e6) [[Italian]](https://github.com/Fchat-Horizon/Horizon/commit/67616e20024a66388f7001e22045beff84783f14) [[Hungarian]](https://github.com/Fchat-Horizon/Horizon/commit/7240f24b85611578b0508f47422e6400cc5444d3)

### Fixed

- The F-List API ticket is now shared between your Horizon tabs, instead of each tab having its own. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e99fb640d0ef379839cd66a7d8c367cd215aa2b0)
  - This should solve almost every case where you'd get an "Invalid ticket" error when connecting in a second or third tab. Except for when you're also connected on a different device. That's an issue with F-List that we cannot do anything about.
- Disconnecting no longer keeps channels you have left stuck in your navigation history. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/540a9872c52e76894d036be396f60c9b16ce846b)
  - This should solve issues where rapidly disconnecting after a reconnect would keep "ghost" channels in your history when using the mouse forward/ backward buttons to navigate.
- Selecting different languages for the spell checker no longer requires a full restart. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1d3c1d441aae397199d813cfec203dbaf59181f5)

### Development

- Renamed instances of `hasNew` (the unread message counters for conversations and tabs) to `newCount`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/00012d0e4fcc5200b786b85d5eb1afcea26bafa1)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/921 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/924 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/967 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/979 by @freenutsxd

## [2.4.0] - 2026-10-02

### Added

- Log syncing with Solstice! Simply go to the app menu, and click "Manage Data" to find the "Device sync" option. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c16f331d47cad189f891f1b1eabbb6347d4856a8)
  - You'll need Solstice version 2026.9.0 or later to access its log sync function.
- Added a toggle to open every clicked link in Incognito Mode. It's under 'Advanced' in the app settings menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/76c0a2b5e622abddec2fc3ef58cbf3a67b485ccd)
  - This feature is unavailable on macOS releases of Horizon, because Safari does not support opening links in Private Mode through CLI arguments.

### Changed

- Dates and timestamps shown in the app now follow your display language instead of always using English formatting. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3b517be9132ff62f3a6acfc5ba2f129f7a3acd10)
- The summary messages shown after exporting or importing a backup are now translated. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fb2764690c075ec603ba0d38bf172b370e4eda6f)
- Counted things ("5 messages", "1 channel") now use the correct plural forms for your display language, including languages with more than two plural forms like Russian. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/591a635260cbdb89b270de002bcdc8d018aaaec1)
- The green "Update ready" button now stops nagging you after 5 animation cycles. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/431f05447ec8bd4fb9034807a899934680c9bbfd)
- MacOS versions no longer use a tray icon and its functionality is now inside the dock icon's context menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ac4d7dd5b025209105ea451304c6fa515dbd5c2)
- Changing your log directory now prompts you to restart the app instead of shutting it down. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3180593704853b47b9faaa0834a484bacb3c0145)
- Places with character select dropdowns (like on the profile viewer and friends dialog) now show the selected character's avatar. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2f1c47fe2a692835b7df6d36122de482c57804e0)
- Lamia and naga are no longer marked as the same species in the hover preview. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6ed5a54d0c5bc3bc7c131c855bafc3795241aa91)

### Fixed

- Grouped channel pruning now has a more sensible grace period. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/312e4a7b95f52688dbb3daaacb6347e9533ca5e3)
  - This should fix issues where your channels would be ungrouped (with a console message too!) even though you managed to join them correctly after 10 seconds.
- Fixed various F-Chat Rising bugs with ads and smart filters not firing correctly: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/421eef66fad3fb65b6589fe167b77359b7ef4f43)
  - Smart filters should now work, even if you disable 'Colorize ads'
  - Having too many ads in the queue no longer lets some of them slip by without getting matched/ filtered. First in, first out.
  - Ads are now shown/ hidden retroactively if you change filter settings.
- Fixed various bad colors in colorblind mode. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6b10c5ae7eefb50343ec6529c25fc0e920dd3d0e)
- Fixed various buttons not using proper 4.7:1 contrast ratios for their text. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5291c3fb5da76bb24fda2eb737ce6900870f7ec3)
- Guestbooks with more than 15 posts now show an accurate number. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/13d97021e5f914a376119e006913da1e8376a268)
- Toggling the HQ Profile Pics setting now works without needing to restart. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/29d9ab752442ba250319651a9ed2378cb2defc59)
- Having 'Standardize profile fonts' no longer fucks up BBCode parsing if a profile uses characters that are parsed into `[` or `]`, like Japanese quotation marks. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a8776a12d983904476f6e1cc4ad2447b1ae67438)
  - This also makes it so that emoji are now properly visible (even if they aren't technically ASCII characters).
- Scrolling upwards in the log viewer while searching now loads older messages better, without you needing to scroll upward more than once. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/425dfa03350cf33606bbf03b364d24cc609b522f)
- The tab line no longer slightly overlaps with the window content if you resize the window and then switch tabs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ba681aa34d10bd0dfcb38a2321817f6897457b49)
- Large backup .zip exports now stream to disk, to fix memory overconsumption during the export process. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5a807cb2fff283e603e9dd6c7d85f80c56663369)
- Sending a friend request from the profile viewer no longer incorrectly shows you as friends already, even if the request is still pending. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ae009dc8155ddb5346be4cfcc6a26bdc7788b53f)
- The mobile quick switcher on top now respects channel group orders. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/23c4beb648f692758d4207bca05ee52c41c91b75)
- Names in the "All Friends" tab to the right are no longer all green if you have "Color friends/ bookmarks in a different color" enabled. Obviously those are your friends and bookmarks. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b3036a275e5629c2418b9e305e56226bafd45153)
- Fixed screen reader and tooltip labels for the public and private channels always claiming a channel is official. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/93b48b418d55d2abb2841fe51da9cc24ecdb53ef)
- Did **not** fix using `/roll` commands with `NaN` values :^) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/48a809125f130f0240bf0086a9412b673dc76f09)

### Security

- Tightened security for popups and Node in the image/ URL previewer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3d57c40855927ae413b282a8cdceb794a436006c)

### Development

- Upgraded to Electron 42 (`v42.4.1`) from `40.10.0`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ac5a1bd4e4bb1483b01f482d046a553896682422)
- Upgraded to Ghostery `v2.18.2` from `2.18.1`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c39900292725b951361d112de797914e9df807e4)
- Upgraded the pinned package manager to pnpm 11 (`v11.7.0`) from `10.33.0`. pnpm settings moved into `pnpm-workspace.yaml`, using the new `allowBuilds` map for build approvals and disabling the release-age cooldown.
- The localization runtime now supports named placeholders (`l('key', { name })` with `{name}` in the string), plus a new `LocalizedText` component for using them in templates. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b2991aaaeddda4877ecab1aaa264f2d8818ba83d)
  - All existing locale strings were migrated to full sentences with named placeholders, so translators can reorder words naturally instead of translating sentence fragments. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/76230fe5443c63bd8b5d065cda6f3fc7f672ceae)
- Added `lp()` for plural-aware string lookups backed by CLDR plural rules (via `Intl.PluralRules`). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ebc2307bc456bc4226aaa2011cfaa5eabee062dd)
  - The locale checker now validates plural groups too, so locale files with missing or bogus plural categories fail CI. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/79615f6d93341e63a71500e84f795fb0a33392c0)
- The dev-only "Test Language" is now a readable pseudo-locale: accented characters and length padding make untranslated strings and too-tight layouts easy to spot. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/15e2e530c0ff0b89fd98e414a20da56a14122079)
- Locale codes are now valid BCP47 (`en-US`, `en-x-uwu`, `en-x-pseudo`); previously saved display language settings are migrated automatically. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a3c2d2ec54d379aa6a262e8654d9123a3f133113)
- Removed locale keys that were no longer referenced anywhere. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9033b8422904ae53e387fd82583558eb6f642d8f)
- The Nix flake now automatically fixes its dependency hash based on pnpm updates. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/50d7ed33e569f47af72a4b1f4b5030d68d3033d9)
- Fixed issues with Dev tools not opening properly for the main window and image preview web instances. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/455733015f730bee0989073885847435a9cf2a9e)
- Switched to using an API key for CI/CD Mac notarization. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/13fcd7d515638462418b854b5a466ba8cc2991c4)

### Documentation

- Updated the localization docs (`docs/localize.md`) to cover named placeholders and plural groups. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/64e3dae92500ef3956bffb038a2253d35cf59500)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/793 by @SmileyTatsu
- https://github.com/Fchat-Horizon/Horizon/pull/804 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/826 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/832 by @CodingWithAnxiety and @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/885 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/878 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/882 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/898 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/900 by @saalisu
  - This is their first contribution! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/901 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/907 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/912 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/914 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/916 by @MoonBurst
- https://github.com/Fchat-Horizon/Horizon/pull/938 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/871 by @Kannamoris and @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/942 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/947 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/959 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/961 by @Kannamoris and @CodingWithAnxiety

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.3.3] - 2026-07-17

### Changed

- Filtering for specific words and phrases in the log viewer now highlights them in the search results. This also works if you use Ctrl/ Cmd + F while looking at a conversations. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e28c3341d4c7c18ccc37f3825d9dfe1627e6c1f9)

### Fixed

- Fixed logs being broken after importing a manual backup into a fully empty folder-- like on a fresh install, or if you migrate logs to a different location. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7f6e9fc80f4d6f282aa907d826165146b30e7bbd)
  - If you've ran into this issue, reimporting a "broken", pre-2.3.3 export will restore the conversation index files mostly-- only missing titles for channels not in your "Recent Channels" list. Importing a 2.3.3, or an auto backup should fully restore all channel titles.
- Fixed a bunch of cases where friends and bookmarks would appear twice in your friends list, or not show a message in the console when signing in and out. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e09eaa2b7802825342c7a03edf7fff54dad1d73d)
- Fixed conversation drafts being tracked based on the conversation name, instead of their unique ID number. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bc30926d91b2a0038ec71d370b0f1aac3c33d386)
  - This should fix cases where a channel having the same name as a character-- or two channels having the same name, would cause draft messages to be shared between them.

### Development

- Discord Pull Request build notifications now show the PR title properly. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fc0511544e78cbcd09f127cbc23b932514c03c19)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/840 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/883 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/884 by @freenutsxd and @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/issues/886 by @CodingWithAnxiety

## [2.3.2] - 2026-07-13

### Changed

- Reverted a 2.3.0 change that prevented "empty" messages with just spaces from being sent. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f712211f646a39ae21d941807e6465cce3309825)
  - This was originally removed as a bugfix, but it's a funny and harmless quirk that people enjoyed.
- Loading a character preview now has an animation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2e8024ffedc79ed5f81a4dd6b8845d3c8f6a7bd7)
- Spruced up some of the updater user experience [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b0a74325831d02c4466a0f2639f36406b561f953):
  - The install button makes its purpose a bit clearer, with a different icon.
  - You are now prompted to confirm a restart if you click the update button _and_ you have automatic downloads enabled.
  - You can now manually check for updates in the app menu, under "Horizon" > "Check for updates".

### Fixed

- Fixed installing an update while you're connected to chat simply hiding the window intead of restarting the app on MacOS. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/95ccd5953ce2e66e6c8982a324ec27341f6d66d6)
- Fixed issues where the URL preview would stay open, especially on MacOS, until you moved your cursor back to the original link. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c4f9b9233a669694782cb035721c2f10c2fbc255)
- Fixed BBCode sometimes being cut off in the 'Recent Messages' block on the profile viewer, or in the character mouse-hover preview. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c5b9e0536ebfcb3294bd76637f00eab759fd34f2)
- Fixed the update notice linking you to GitHub instead of our website for Linux releases that can't auto-update. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7c8d23c9a3b054b6b57407045e0fa8a896c14523)
- Fixed the system info you can copy in the 'About Horizon' window showing the folder where debug logs are kept, instead of your chat logs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f75e501e9ab046d7d5d175ef321ea1a7374578d0)
- If a profile has a broken custom pfp, the profile viewer now just displays the vanilla F-Chat one instead of a broken picture icon. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/34e57b648cf2d8351e985ff4899749bd9c60cbf2)

### Development

- Added a CI job for checking the build status of the Nix Flake. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f735cd8573fc784e52ee831c51d7b5479c8e3513)

### Documentation

- Cleaned up a bunch of stuff in the Contributors and Contributing documents. Also brought the Readme up to modern standards. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8b8e23df30cbe6a483788a9d8063c0e27b523c67)
- Cleaned up and fixed dates and headers in the changelog files (which now show the release date on our website too!) [[Cleanup]](https://github.com/Fchat-Horizon/Horizon/commit/23dafdaa35aa8bb07eb122d154f6a10487693213) [[Dates]](https://github.com/Fchat-Horizon/Horizon/commit/8eecddedf4a9c3f7f760634ee29f24ef627a1eb1)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/856 by @min-xy
- https://github.com/Fchat-Horizon/Horizon/pull/873 by @FatCatClient

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.3.1] - 2026-07-06

### Fixed

- Fixed deleted channels (or channels you are banned from) remaining in grouped pins forever, constantly badgering you with error messages every time you connect. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5cc1f05599356cda588fdccc3b7b754126567e34)
- Opening the log viewer automatically focuses the search field again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6c532ff3ffc4a0203730e298c95a53e3c0abf4b6)
- Fixed some issues where non-1:1 HQ portraits would look weird in places like the conversation list or mobile-view quick switcher. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/efbcf9fc68d3e485fdc6c7067e14863e0d149c26)
- Fixed gender icons in `[user]` tags spacing in the profile viewer's status bar. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0f723567048a3dcdd7f74e5e8d7891ef79920a45)
- Fixed pressing Enter and Backspace not redirecting you back to the chat input, like how letter keys do. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6efd34a81c923666f24f101071b627970aa3c1cd)
- Fixed clicking some buttons (like BBCode editor buttons) not closing custom context menus. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f6c1ac407aecc995daf6e5ad701e0003ce449b44)
- Console event messages thrown in conversations now visusally match the regular console messages in Modern view. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5328b599a7b1cbfe438c9c375308551cf83f03e1)
- Fixed some locale text not having the appropriate placeholders. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a82e45182ac16c0ee93ad4f105c7c426606d672f)

### Development

- Updated Ghostery (ad blocker for image previewer and the dictionary lookup tool) to 2.18 (was 2.14) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e7d7c9becd5ee931209568bec032d0ece5508466)
- Added CI for announcing locale source file updates to the Discord. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/716cf19c3257397db5d5f8e0fba3de3a495d7e96)
- Added CI for validating locale text placeholders matching the `en_us` source file. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/92bd63384627ed8a10564f5df22e140e8278d28e)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/831 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/862 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/848 by @Kannamoris

## [2.3.0] - 2026-07-03

### Added

- Updates now automatically download, and you can easily install them with the click of a button. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4139ac84c1a19453d5e89383c7aada609346862b)
  - The default setting automatically downloads updates and installs them for you when you restart. You can also disable this in the app settings window to simply prompt you to download and install it– which you can still do through the app.
  - On Linux, this requires using the AppImage builds. If you are using a package manager managed version of Horizon, you always sort of had this ability.
  - For NixOS users, this also includes a new Nix Flake you can now use to easily install Horizon. Check out the install instructions in our ReadMe file or on our website for more info. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/999c34c5e0c0d9395605243b45f4b160bc9c92cc)
    - With special thanks to @MoonBurst

### Changed

- Images in the profile viewer's gallery view can now be zoomed out if their actual size is smaller than the window's size. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ccc39526b6d32f9332dc5c855f33ad87dd7d112d)
- Swapped the websites used for the "Lookup `[Word]`" dialog with the following options: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/88680ca78b114171a48cee2acc3ed1ed5392c684)
  - Merriam-Webster
  - Wiktionary
  - Urban Dictionary (was already an option originally)
- The character matcher now knows how to handle plant and plantlike species. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2652a2ba3ac5916383a55d9968b767be5c043c66)
- Debug info copied from the 'About Horizon' window is now more detailed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7f5b579e4ca55cb76490a53782714dcaf2ad0573)

### Fixed

- Fixed a bug that would let you create an improperly named channel group if you somehow deleted all of your groups, and created a new one by directly pinning a channel. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e66d1a6e51f43609fb5e440df000d17b40dec96c)
- Fixed issues where F-List character memos would be saved with HTML entity characters (like `&amp;` or `&gt;`) if saved inside the app. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/871195c0bb87d9fd8060c3f80bfbe3facc8b12fa)
- You can no longer send "empty" messages with just a space or a newline character. These also no longer look messed up in the 'Modern' chat view [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fd704097bce7c9bb1e3e0a0a0886a43b15cf7b00)
- Fixed issues on MacOS where opening URLs with a custom browser path and arguments set would not correctly pass the arguments to the browser executable. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c042f5165ac79527f76a66014f7cb33c52ca4470)
- Channel-specific settings are no longer visible in the PM conversation settings dialog, where they were basically just useless. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6bcb6d64bf4744f4caa1d7b06168d7ec736725b5)
- Fixed double clicking the tray icon not reopening your window(s). There is also a menu option to do the same if you right-click. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9eab9b42664ba9d2e74ad165c1ab847f66a82ec1)
- Fixed message drafts not clearing after you send them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7248e57e06c778d78983225f1642958f744a65e3)
- Fixed the automatic ad poster not always respecting your minimum delay between ads, including after a manual ad or a reconnect. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c469ced99205b9cc27e5ca2fbff0e46d72694f05)

### Development

- Fixed issues where `pnpm watch` would occassionally still try to watch items in the `scss/node_modules` directory, and then exiting as a result. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1e6140c463dd54a2aa5b071b4f8ba446b74bdb95)

### Documentation

- Added documentation for our project workflow. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/749aaba88390cb8f7c045ad64e1a47e8ef30a4d0)
- Added documentation for the localization system. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/40661df38eca3618614b154e55052aef18bd0ddd)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/602 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/795 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/796 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/800 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/807 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/808 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/809 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/811 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/820 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/824 by @MoonBurst
- https://github.com/Fchat-Horizon/Horizon/pull/825 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/827 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/839 by @CodingWithAnxiety and @FatCatClient

Non PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.2.1] - 2026-06-08

### Changed

- Removing a friend via the profile viewer now gives you a confirmation prompt first. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/717b95f7655a4b77a132733361ee6e43d15013d5)

### Fixed

- Fixed issues where you could group PMs into channel groups. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6f56acf664f7cb18915edf4a5279344c821efc17)
  - We do actually love this idea as a feature, but since it was only possible due to an oversight it had a lot of nasty and buggy side-effects. We'll try and bring it back as an actual feature in the future.
- Fixed a tab freezing if you tried to filter messages in the log viewer before opening a conversation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f1993e2cb990ba7d7454dad58fa1d35a1f41b17d)

## [2.2.0] - 2026-06-04

### Added

- Pinned channels can now be grouped and sorted. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/55ce65d34df296d0a3ff8664e8c4ef4403c556d5)
  - Right-click any open channel to create a new group or move it into an existing one. You can also right-click channel groups to manage them more directly.
  - Drag channels between groups directly in the sidebar. Drag groups to reorder them.
  - Click a group header to collapse it, double-click to rename it, or hover for the delete button.
  - Thank you, @Kannamoris!!
- Reworked the logs/ data exporter siginificantly! [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2fb21e99a3798119441281bef09ead36e52f6667)
  - Now features automated backups that you can fully configure based on intervals, triggers, and more.
  - Improved menu with more clarity for functions.
  - The export format has been generified, making it easier to parse for other clients (if they should want to).
  - Data integrity verification _after_ exporting
- MacOS builds are now code-signed and notarized. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/30b273bbaec3c8db43775fb1d11d69f3acac8fcc)
  - Special thanks to the F-List team for sponsoring us, and extra thanks to Dari for helping us out with the process.

### Changed

- Switched the icons for 'Herm' and 'Shemale' genders around. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bedcb5e9d84b0888a2325343d7975d7363eea415)
- Various visual improvements to the profile viewer, to get it to match the website better mostly: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a7eb9390ca8e89879f710da0a5f257da1aa6bc1f)
  - Added a setting for vanilla (100 pixels) profile pics in the sidebar to be shrunk down to normal size and have a glow, instead of being blown up into a crusty, blurry mess. Can be found in the app settings window.
  - Inlines are no longer visually centered across their element.
    - This should fix issues where 'dropdown shadow' inlines underneath things like `[collapse]` tags would often have a small gap.
  - Your own icon in the kink compare tool below now fits properly.
  - Icons for the compare tool's button.
  - Customs that arent expanded no longer have an annoying border around them.
  - Empty columns in the info tab don't show up anymore.
  - Custom kinks with an empty description now show the "No description set yet" text.

### Fixed

- Fixed an F-Chat Rising security exploit for Linux and Mac involving the custom browser setting and intentionally malformed URLs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/99b7cedbe0f838af4deb3db253a380ba7dd9d78f)
- The bookmark button on the profile viewer's side bar is a million times less jank, and actually gives you visual feedback now. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/069769fdc9f6f58cbb6fcb299912f2840938da9b)
- Fixed your general app settings not being added to backup exports if your log directory isn't set to the default. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e4853e5fa1c27eaef668c518c7b0c1ac07b828b1)
- Fixed the exporter always exporting every single settings file (including pinned channels, conversation history, etc) anyway if you had 'Character settings' checked. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ea543cc2ace275c57f59dfc6c41f2c7fd48c579f)
- Fixed an ancient 3.0 issue with looking up characters with names matching certain Javascript prototypes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d1b7cce295b2dd53b20cbab5181eafd2fd57f18e)
- The BBCode editor buttons' tooltips are now localized. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8306f5987e605af44001a40cec00134eb42196be)

### Development

- Upgraded to Electron 40 (`v40.10.0`) from `39.8.3`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d63788bce78e2934853c483cf1732cadee2ef16b)

### Documentation

- Fixed incorrect e-mail in the security document. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/724f947a95eb1cd02d91510d1dec533884ede92b)
- Added documentation for the new exporter format.

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/643 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/749 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/751 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/755 by @devinliszt
  - This is their first contribution! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/754 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/757 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/785 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/790 by @Kannamoris and @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/794 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/789 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/801 by @Kannamoris
- https://github.com/Fchat-Horizon/Horizon/pull/802 by @Kannamoris
- Non-PR'd changes by @CodingWithAnxiety and @FatCatClient

## [2.1.4] - 2026-05-06

### Added

- If you're a channel mod, you can now directly time-out or ban users from the right-click menu too. After confirming it in a prompt of course. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9d2e51a15605eb611f802bde8446bc54d975aab5)
- Added the 'Fluxer' sound theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6b70426c4de99392a6d4303d825967b978f99d50)

### Changed

- Reverted the gender icon change from 2.1.3, where the icon would remain a gender symbol (instead of turning into an X) if a user logged out. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6631b3f15dc15f55ab8bc5df9424083617616d4d)
  - This was originally changed for accessibility reasons, but it was clear that a lot of people weren't happy with this change. We'll try and find a solution that pleases both groups of people soon.
- Reverted a change in 2.1.3 that turned the big Ads button green when posting ads. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/663ffb0abfee0b75f7c3dcca2ba25efc3e7b1ab9)
  - This wasn't as useful as we had hoped it would be. The big, red stop button above it was enough of an indicator.
- The carousel gallery image viewer now has a close button in the top right corner. A quick click on the image itself should also still work though. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c66bf8db18fd49116843b64162cdce70f8a4d78f)

### Fixed

- Fixed pressing Esc in the gallery image viewer closing both the image and the profile at the same time. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/91dffcacc573db526139a8b51367d2e4c2b5ae43)

### Development

- Updated Prettier to 3.8.3 (from 3.8.2). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/aed8da7ddee520939c44071930adf47ec16f13e9)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/719 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/745 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/746 by @Kannamoris

## [2.1.3] - 2026-04-25

### Changed

- Gender icons (if enabled) will no longer turn into an X if the user goes offline, unless you specifically enable 'Make color in chat change to grey when a user goes offline' for user names. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c5b50b28f32ef988c3f5187b43284e7ce43fccc0)
  - This was technically an intended feature, but it proved confusing enough to make people think it was a bug.

### Fixed

- Fixed issues where some filterable select dropdowns would no longer let you filter. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/312de4bb6276555ad96f2fb207982213bb7ab172)
- Fixed issues where conversation settings with override values (Yes/ Default/ No) would no longer save or visually update in the conversation settings dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a130626f7e9572b50cab28d4812e9df0360ee2cf)
- Fixed PMs with disabled notifications still increasing the ping counter. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ca499ecd7d3cc74ba0672c7e3e2c956befe22d71)

## [2.1.2] - 2026-04-23

### Added

- Added the "Site Dark" theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ab249d7a2e2548dc09e5841aee5df97b2f72db3a)
  - This one's for everyone whose inline _really_ depends on the website's dark mode colour scheme.

### Changed

- Dropdown items in the log viewer now have an icon for the character or channel in question. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7e0e1d11d724d485416db99b77ad0f8c8c80387b)
  - This was a contribution by SmileyTatsu.
- Updated the OpenMoji fallback font to version 16.0, which supports more of the new emoji. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8860e1d68506ec8e3db2e5d179c0f1d1704e964d)
- Added an option to open links in the browser without going to private mode in the URL context menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1c410c94a3e2ba607082e29d47be9748969706d0)

### Fixed

- The character mouse hover preview now deals with line breaks in names appropriately, instead of cutting off. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6ff32c78877eb03b601809843fe2e37c9bd95b3e)
- Fixed `/me` messages being thrown onto a new line when trying to automatically fix an eicon collage. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6e2eb216851ee77024264a62c9021841953df425)
- Fixed various performance issues when your hidden ads list is massive. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ef3cc77c332d6d9b809500fe60d84c21d52adef3)
- Fixed issues with the user right-click menu when opening it from a `[user]` or `[icon]` tag with a newline character. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/82665f883b251f828eff54ef14e462ae14f2200b)

### Development

- Improved type safety checks for a bunch of Vue components, where they'd be using the `any` type for various fields and props. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/62cf2d7ed0060bb17fcb0af9a19e76f2c3aef72d)
- Cleaned up a bunch of dead, commented code we don't need. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4b4c6311ce2f4260d5e6a556f39dc077020bc13c)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/716 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/724 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/729 by @FatCatClient (authored by SmileyTatsu)
- https://github.com/Fchat-Horizon/Horizon/pull/734 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/735 by @Kannamoris

## [2.1.1] - 2026-04-13

### Fixed

- Hotfix for the image previewer's zoom controls spanning two lines on Windows. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/29c52031359c5fd8a437d8370c2ba8295adaa385)

## [2.1.0] - 2026-04-13

### Added

- Recently picked EIcons are now their own category in the EIcon picker. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8b34333993c8965be9f63be87314a660ad8e6cb7)
- Extra options for viewing images in a profile's gallery: Full screen previews, mouse hover previews (similar to `[url]` tags), or just the expanded columns that you already know and love. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d887e8382d4a0648711b233e9adefdbd23cf50a3)

### Changed

- BBCode is now stripped from OS notifications. Spoilered text is hidden and eicons are shown as `:name:`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3d525fc)
- The 'quick switch' conversation list on the top of the window, for when you're in a narrow view mode, has had a few tweaks to bring it up to snuff with its widescreen counterpart: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c756570aa4afdf8230177eb87e0aa36de4536f34)
  - Middle clicking closes the relevant conversation.
  - Right clicking a PM opens the user context menu.
  - Unread message badges are visible.
  - There is a setting to force the list to always be visible, regardless of how wide your window is.
- Notification badges inside the chat window were tweaked in their design. They should look a lot less obnoxious now. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6e5b5b90f2a2d208450430c1119bdbfeed6d8a1f)

### Fixed

- Numbered notification badges. Again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b4cc20669c57c36b4520ef847a40fb9cae743884)
- Fixed issues where trying to load two characters' data at the same time (for instance, when hovering over one with the mouse preview while another one is being loaded) would cause the wrong character's images and guestbook posts to appear. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eafad995937527b009912b66f2c3d4d91f23c3c9)
  - If a profile is already cached with incorrect data from before this fix, you might need to manually refresh it by clicking the refresh button on the top left of the profile viewer.
  - Thanks to @Kannamoris for helping resolve issues with this during testing.
- Importing a backup from a different computer (with a different log directory saved) will no longer try and get logs from the old computer's saved folder. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/472649edd1635fb97025f01dc204c6e9792b6448)
- Pinning a character preview with the middle mouse button now makes the buttons interactable again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7e09975cdbddb070e8a727966929742dbbc5fb4c)
- The bookmark button on the profile viewer is now based on the actual bookmark state, rather than pulled from the cache. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e79cf76cd2b1bfe8a4711d2c1cbe4b010eee9590)
- Fixed setting a status and closing the dialogue popup briefly showing the old status during the animation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/59741af4bbc0f1a65faa23c5fe88d950f10b7378)
- Fixed a 3.0 issue, when exporting logs to HTML, where large messages wrapped entirely within `[sub]` or `[sup]` tags would have their entire contents overlapping on a single line. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a648b3b7808fe79a84266c1672cb7260229975ad)
- Updating the "Animated [eicon]s" setting now no longer requires you to restart. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a28a2e3bf82623daddf12a6419ff04d18b22f558)
- The bookmark button when right-clicking a user is no longer case sensitive. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cda8da9)
- Friend and bookmark matching on reconnect is now case-insensitive, matching the fix above. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0a273ea)
- Character colors in the recent conversations list now update properly when a user logs in. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d096b44)
- EIcon syncing is more consistent. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cfe0440)
- Reduced-motion users no longer experience scroll stutter in virtual lists, like the log viewer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7d2eaec)
- Fixed components that have both a vertical and horizontal scrollbar having a tiny white corner in the bottom right. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9218162acc52f60d95950ca8680285f6d6b038e1)

### Development

- Upgraded Electron to version 39.8.3 (from 39.2.7). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/51b77f4854aadc8228e1d6f0169dc30b16c136b3)
  - This also includes an update to the packages used for the Nix development flake. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/84839173fcc1f8be1ab3ccd5d8e2babde2ca5d82)
- Updated to FontAwesome 7.2.0 (from 7.1.0). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/921dd498681f4e4e80559a11733144b6766c1a8c)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/707 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/711 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/712 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/713 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/725 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/726 by @Kannamoris
  - This is their first contribution! 🎉

## [2.0.2] - 2026-03-26

### Fixed

- Fixed 'Show numbered badges on the app icon' being disabled on Windows not really working. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2a667cb49e66106a1651dddfb6399cb53e9809f1)
  - This is what happens when you write Windows-specific code and then proceed not to test on Windows, folks.

## [2.0.1] - 2026-03-25

### Added

- You can now disable the numbered unread message counters, both for the app icon on the task bar/ dock or just the ones inside the window. It's in the app settings on the top left, under 'Notifications'. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/38584d3b6ca7f56cb3a7b6ec30bbf302958622a5)

### Fixed

- PMs you're actively looking at won't increase the amount of unread messages anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/35c3fb4a00c7a26ed8b87f643d501a35c334a86c)
- Fixed an issue for Electron 39.8.1+ builds from specific Linux package managers while using Wayland (what a mouthful!), where the image and profile preview would never disappear after moving your mouse cursor away. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/df26d5513d8838b4f3f240a1bec5ad5979c55920)

## [2.0.0] - 2026-03-22

### Changed

- Migrated all Vue components from the class API to the options API. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ffc9425c81cabdda2233c29032d0fe5bba0ac4eb)
- Upgraded to TypeScript 5. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ffc9425c81cabdda2233c29032d0fe5bba0ac4eb)
- Upgraded Node.js requirement to v24.14.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9eea00de0642d166cfe690478f86432ce210d0df)

### Added

- Notification count badges on conversations, windows, and the tray icon, with redrawn icons on Windows for improved legibility on lower display scales and hiDPI screens. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9994f25fd5bf6553fcd7a639d1471015aaa55cf1) [[Commit 2]](https://github.com/Fchat-Horizon/Horizon/commit/3a4e4d1bd878f71c7c55f75de9fabf1a1464b6fd) [[Commit 3]](https://github.com/Fchat-Horizon/Horizon/commit/7ab8f8ca9619b7c8834e4e7d7b5b7594d1f080a5)
- "No humans" and "no furries" smart filter options, which hide ads from characters who have marked themselves as not interested in your species. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0e8e6bcf95dc11f1c6556fb80778199b58d59d4a)
- Filterable select dropdowns now show the selected value, auto-focus the filter input on open, and select the first result on Enter. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/32f2923ffb1cf7dbc1391c794dd2f2946a480cd0)

### Fixed

- Scrollbar thumb jitter during row measurement. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c3f2d8075d9c9664578a99329aa77b5259542b19)
- Duplicate entries in the friend list when multiple characters share the same friend. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d26d31cb6789c974d8d002c6b744059c605627e7)
- Link preview pins no longer block clicks on areas of the UI beneath them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c64944b4dff2c10916bc7d4c33f430dc2d22e41a)
- Regression where the eicon picker wouldn't load any extra eicons while scrolling anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/beb19475be9bbf28b45c0da3195dcaa50b3d7157)
- Click-dragging pinned eicons to sort them has been completely rewritten with a different dragging library, hopefully solving any remaining issues with this once and for all. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5bb5016b0aed38133c1ba4a64d3525d83e7e9d54)

## [1.36.2] - 2026-03-12

### Fixed

- Hotfix for a bug in 1.36.1 where switching tabs or windows while connecting in a second tab would keep you stuck connecting forever. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cc24d1b874cc7c98424997038cbd7e59815a8dd6)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/690 by @freenutsxd

## [1.36.1] - 2026-03-11

### Fixed

- Fixed dragging pinned eicons reordering the visible list incorrectly when you have more eicons than are currently displayed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4d6d53f63d99ea2c3efc44ed0af72b1674877075)
- Fixed event messages (join/leave/status changes) picking up the modern layout styling in modern view, causing a weird hybrid look. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0e0513e3fc7a7154100750563ad95fe9f2d0746d)
- Fixed the sound theme dropdown filter not showing a placeholder. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2c645f29afad2f38e646a2a4ca05381891fb0bba)
- Fixed the app always opening on your primary display instead of where you left it when your saved window position happened to land at coordinate zero after being clamped to your screen's work area. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/59c0ef7ba6f99d83661608c27bf6a31ba019b594)
- Fixed cases where CTRL+Z in the BBCode editor would sometimes remove more than the last BBCode tag if you recently undid and redid a change. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e068d8347a41a17da5ec96b8da5d603df2bf02db)
- Fixed refreshing a profile not correctly saving the updated data to the local cache database. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cfb10691318c971534234e0313d7343342510bac)
- Your character's cache now refreshes when you connect, so you're always working with up-to-date profile data. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1456ef989db5e32b24f74dbce3d9a38506b7f674)
- Fixed the 'Close and download' button in the update prompt being knocked onto a different row because of the Discord and Ko-Fi buttons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b0365aad106a188b0d0d18271b6fbcb3dea81c70)

### Development

- Fixed PR artifact download links failing to post on pull requests from external forks. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1426a78ee5e4ce94654e7f6a7732873e5909d6fd)
- Removed Turbo from the build toolchain. Workspace scripts now use pnpm directly. We never used turbo anyways, I don't remember why I even added it lol. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/44c7b75)
- Updated dependencies (markdown-it, sass-embedded).

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/681 by @amonodrama
- https://github.com/Fchat-Horizon/Horizon/pull/661 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/673 by @FatCatClient

## [1.36.0] - 2026-10-03

### Added

- A whole bunch of stuff for the log viewer:
  - Performance has been massively improved, scrolling through long conversations no longer blows up your PC. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fbd9b460b182914b1f83e52d73fb0b5a13be196f)
  - You can directly share messages with your PM partner through the log viewer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/aeac29c7ff8a6c36bc5e0d6d674b63239f2b2e3c)
  - While searching, you can instantly jump to a message in its proper context. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6487deb53ccf992369b46d0fc3ac81fb48eb2d5a)
- Added an app setting to force native window controls and frames. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4b231afa787c53c256eb15d151496b36d7e407a4)
- Various places where character names show up (like the hidden ads/ ignore list, kick notifications, etc) now have clickable character names. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/da602e0dbeb8510b5dea466cb3c5ff64da624624)
- Ignored users are now dimmed in channel lists [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d4151b598d2b5fa1c0f051ef7db6d97a6ee942d0)
- Additional badges in chat for supporters, donators, and contributors! [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/00ed996e6425128b4a39ce3e5c7cc81213f689da)

### Fixed

- Fixed a whole bunch of matcher misattributions and categorizations. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f4eec32884e24a8c29ebd20ca36d1cf0a348afa3) [[Commit 2]](https://github.com/Fchat-Horizon/Horizon/commit/5a4b921560aa47e45df5ccc8c4485bbc462f7b64)
  - Various Pokemon and Digimon (there is now a distinct Digimon species being used as well).
  - Missing checks for specific species not having a category to be thrown in, even though the category exists.
  - Presumed kemonomimi (having your species field filled with an animal while using the "Human" bodytype) are no longer considered furries for the Furry/ Human preference check.
- Sending a PM now clears it from your drafts. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c46bd79e01629c8aaa852aa912465239bd3faa67)
- Fixed issues where sorting your pinned eicons while you have over 77 pinned eicons would unpin the additional ones if they hadn't loaded in yet though. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/501d85e2b2ba8f761bc807ea9df8d417208817e3)
- Fixed issues on Windows where the chatbox and input fields would become nonresponsive until you alt-tab back in after viewing an alert. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/aafa177b7968772aed29dae5f1a7f4f0b5ca6ff4)
- Fixed the filter for the spellcheck option not working. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/31eb84e584292ef1fc8dba816985e6c28c19652b)
- Fixed some jank where having your window(s) closed to the tray while at the maximum amount of tabs would confuse people when they try to reopen the app. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/289274d8e21e5d9b82dd067be94ea18e38a1d769)
- Fixed some ancient edge cases where the window's saved location would be completely outside of your screen, meaning the app would be unclickable if you restarted it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5b403603b4da71ef4157d095166ced4e6a31ca10)
- Fixed eicons being invisible in exported logs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1d4018deba7c84fd0ab042a1f41f8e0e8cccc3c0)
- An extra sanity check was added for making sure that dragging eicons doesn't delete your pins. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/694c57ceaae6cc119c92c906f482666276f9cd80)
- Reverted the hidden users list in character settings to a lightweight, non-`UserView` rendering path. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ab0645d95a0dea66ed4bf937b975992d49b899ce)

### Changed

- The user-specific channel ping notification now looks different from the PM one. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/df73cb16eda9c46789743960f719e5908d140f01)
- Slight redesign for the status picker history button to make it more visible. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a38c873b95b14de2e9453744985d7ca788a73e46)
- Added a quick warning for OneDrive-backed log directories to help prevent sync-related logging issues. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/90ca0db76175180c41ca2b72719c215ea97b8384)
- Updated localization files (French, German, Hungarian, Italian, Spanish, and Cute Engwish).

### Development

- The Nix\* development flake now uses an interactive version of Bash. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2910e74e600d03ae5f2d43bceeb63b0a13e12d19)
  - This should fix issues with tools like Tmux.
- CI/CD jobs for automatic formatting with Prettier. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d665decdca08796b9fe3464c76444b8ee0208b5a)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/621 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/622 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/623 by @amonodrama
- https://github.com/Fchat-Horizon/Horizon/pull/625 by @amonodrama
- https://github.com/Fchat-Horizon/Horizon/pull/626 by @akatsukilevi
- https://github.com/Fchat-Horizon/Horizon/pull/629 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/631 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/634 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/639 by @FatCatClient

## [1.35.7] - 2026-01-31

### Fixed

- Fixed the channel list erratically jumping back to the start of the list whenever any of its child components would update their value. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e10cdaff9444dacbbe4ef0585900ccf746f10438)
- Fixes the eicon picker sometimes letting you click-drag eicons outside of the favourites tab, which would then result in your favourites list being deleted. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a2effce7bf605af5ca2a2b5642ae1d38c28f01e8)
- Fixed the Redgifs URL previewer not handling some URL formats correctly. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/36e246c004c030634c8a3690e50f4a194e65ec93)

## [1.35.6] - 2026-01-25

### Added

- You can now view your list of ignored users in the characters settings tab, underneath the list of hidden ads. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5fd3c3c3e3a02bc8c499c9d29bdcec15beb192ad)
- The "About Horizon" window has been redesigned with more info and a button to quickly copy information for when you report a bug. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b20faaa442bec8f35ea8429046fdc93e65354d4a)
- Added links to Horizon's Ko-fi. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/afbd416c6a254e3e5562eaa2ece6bf8335cdf2c2)
- The ad launcher now handles half-selected lists of channels in a way that looks better. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/043065024fba1db18c99376bf02242ffb7b1c6f6)

### Changed

- Imgur is no longer supported as a host for your high-quality portraits. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/571949d8f92a896b99a390054c2ed04d46fda63b)
- Opening the "Open conversation" and channel search dialogs now automatically focuses the text input. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1c2d4ad307e97d16b7cc0c5123d6e444072fcc51)
- The user right-click menu has some of its old separator borders returned. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4c464f87f4e5af4c14ba032f0ac6b3b30627ad4a)
- Some common misconfigurations (incorrect log folders and custom chat host URLs) now show actual error message when connecting inevitably fails. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/62dc89378b3000576c8768dd30050bb3b8ccae09) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5e84da60f25bd52495c4dfa430888472770b8b4d)

### Fixed

- Fixed some text contrast issues in Wilted Rose and Dracula themes. [[Wilted Rose]](https://github.com/Fchat-Horizon/Horizon/commit/99152ad9b0260d9aa49dc3fe691603e20410b6c7) [[Dracula]](https://github.com/Fchat-Horizon/Horizon/commit/fa8b75cc81c563b265aa7b8cddc098572a70a4ff)
- Fixed eicons not stretching to their full width and height anymore if the file itself doesn't have a 1:1 aspect ratio. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0a9356690abb4776ba7195b714b66b320ec6a0ba)
  - We didn't realize this was the behavior most people wanted from their eicon collages. Whoops!
- Fixed some severe performance issues related to the channel search dialog and filtering. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2cb6287e2f8d5226b882cc348c673076a7dc5d9f)
- Fixes issues with window focus events firing incorrectly in KDE Plasma desktops on Wayland. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b1ec9a420c4aeb93ddb67b3dfc397c1d97969c25)
  - This should fix issues where the taskbar icon would flash after alt-tabbing into a different window.
- Fixed BlueSky embeds. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/96a8bffb7e9ca85a5fbd96b22680468b1122b756)
- Fixed Redgifs embeds. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3f72e8528967fa528bbdd02bffd0927c11a95df7)
  - Thank you, @freenutsxd for both of these fixes.
- Sorting pinned eicons after unpinning one of them no longer unpins the incorrect eicons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/15064a38ff6ed60f6b2322ae04b1d08e2610323f)
- Fixed the Russian and Hungarian translations not being selectable. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2b0af06e51a7181339b7397fb04524b4726a3529)
- The Recon tab on the profile viewer now parses BBCode the same way as actual ads do. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/17287bc6d5e1a66dc6fdfd64db00765ba03564c1)
- The "vanilla BBCode colors" setting now uses the correct color for blue text. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2bd769a7eab4779c9fcf6db0dfd26465d3595b60)

### Development

- Switched to PNPM workspaces for subprojects. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/52746e23e82a1e725ac02bb5a5b97af167f317a8)
- Added SCSS theme hot reloading. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c8b43825b808570ee406b0ab1f84415be076814b)
- Added Nix development flakes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b37de23e4e024911256e85a2e4210d98bd4159cb)
- Added some missing button variations to the UI test dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/38115a4e88f8b612ba17a9101d10cc4d45e45797)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/578 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/582 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/589 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/593 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/594 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/595 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/599 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/601 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/612 by @CodingWithAnxiety

## [1.35.5] - 2025-12-29

### Added

- Search results in the EIcon selector now go well beyond 300, you can scroll down the results to load more. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/18457eda25f91180e1540290e4fa842faebf4859)
  - Thank you, @freenutsxd
- Dragging pinned EIcons in the EIcon selector's favorites tab now reorders them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a3a103080f68f6b28220c7cb7c8cf54af8732d80)
- Added a Catpuccin "Mocha" theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dba8afcdb5957893deab2443432ab4d8cb420dcd)

### Changed

- Drastically improved detection of your browser for the "Open in incognito mode" right click option. Linux is now supported as well. [[Improvements]](https://github.com/Fchat-Horizon/Horizon/commit/3737b0ea3ad8039a9faba690256b3c6847095a28) [[Linux]](https://github.com/Fchat-Horizon/Horizon/commit/e82f2b0028801608cf91028346e578f2bd51fcd6)
  - If the browser you have set in the advanced app options is different from your computer's default browser, Horizon will try to open incognito links using your custom browser path too.
  - Due to Safari not supporting Private Mode flags for the command line, MacOS support for this feature has not yet been added.
- If you try and change the server host, you'll now get a warning asking you if you are _really_ sure. This is an advanced option after all. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8c626f023e42842077574afad81fca4de1537044)
- Adjusted some matching/ kink-related colors in colorblind mode for better contrast. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/745da3f83cb008067ad310478d9c0db954fa8a82)
- "Yes" is once again the default option when prompted to log out or close a tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/14c53f141f793e27dee8e74c2d102091829988b5)
  - Fun fact: This was technically a bug, and "No" was the intended default option, an update in our dependencies unbroke this accidentally. But muscle memory > intent.
- Updated localization files.

### Fixed

- Fixed user avatars being cut off slightly in the conversation list. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d00f1cdfd1d1d716bd9b4ddc9a1d7bc1db1da6a7)
- `[icon]` tags will now always use the file's aspect ratio. Useful for when your HQ portrait is vertical or horizontal. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f5225d4d3419a2a973e10ceebf6231c318192124)

### Development

- Updated to Electron v39.2.7 (from v38.7.0) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ef558d49c653aace1adff0133b1483d9f4b45eb3)
  - This should fix various issues under Linux, like warped fonts on some desktop compositors.
- Converted `components/character_select.vue` to the composition API. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b304f49b9d0ec6bd6543bfdb6afbe2fd95cbc281)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/541 by @FatCatClient and @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/542 by @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/544 by @min-xy
  - This is their first contribution! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/545 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/553 by @AriannaAltomare
- https://github.com/Fchat-Horizon/Horizon/pull/556 by @astrayblackcat

## [1.35.4] - 2025-12-11

### Fixed

- Overly huge Eicon update responses from the Xariah.net API won't lock up the renderer thread for a tab anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/228dab77f29a645a5e74fc3ec6cbbaa5851cd751)
  - This should fix the issues people were having when attempting to log in on December 11th 2025.
- Window transparency now works properly again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/34dbf361a6633f8d9fcfcfaf176a90a331ab795e)

### Changed

- Restored old behaviour for taskbar icon flashing on Windows. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b849619d3ac18bd11c8c5a6005abdb49e1f82b44)
  - If you want to disable it regardless, there is an app-level setting for it now.
- Opening the log viewer when looking at a conversation now automatically focuses the search field. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c359973e6e20f8a8f1da7d1fc64764d0d5ef949f)
- Updated localization files.

### Development

- Updated Ghostery to v2.13.0 (from 2.10.0) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8c95c9837be4e18dab481445b1e3810287af16ad)

## [1.35.3] - 2025-12-04

### Security

- Fixed a potential exploit that would let malformed links run arbitrary commands when links are opened in incognito mode on Windows (mirrored from 3.0) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d882d542d2f40937c02e2c1ea1214753ec37c646)

### Fixed

- Fixed various issues like desynced friends lists or full app lockups as a result of switching between the "Friends" and "All" tabs in the console view. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1e910ce6ac041e9ab769cbfb7a80323211eca498)
- Fixed the taskbar icon still flashing on Windows, even if you have desktop notifications disabled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eb49d1aba0667e46f69cfe420cb52ff2d6a52e7b)

### Changed

- The window's base color tries to take your system's light/ dark theme into account, to prevent a flashbang for cases where loading the actual webview is noticeable. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eb49d1aba0667e46f69cfe420cb52ff2d6a52e7b)
- The typing indicator should be more distinct between "typing" and "paused" states. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b81894b8aac1a29dd9b2a321715f801546b0faf2)
- Updated localization files.
  - Thanks @MJSJyanshi for the typo fix!

## [1.35.2] - 2025-12-01

### Changed

- Updated to FontAwesome 7.1.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4a3342f)

### Fixed

- Fixed "Open in Incognito" not keeping the full URL. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fa6990d)
- Fixed typo in tips.22 for SubscribeStar. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fff4c03)
- Fixed old hidden scrollbar implementation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9c59df9)
- Security fixes

### Development

- Upgraded Electron Builder to v26.3.2. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/36ad549)
- Production builds now properly minify code. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/73536fc)

## [1.35.1] - 2025-11-29

### Added

- Your character's friends now appear in their own list on top of the friends tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1bd8a6afb6f308ba35428d04838ba39198aca238)
  - There is even a setting to hide other friends (the ones that are not friends with your _current_ character), or to group them all together (the vanilla behaviour).
- The profile viewer now has extra filters and sorting options for comparing kinks between you and the profile you're viewing. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6da8d252ff8b01dc3f01875b84e29a59d30bf8c6)
  - Thank you, @Matthew-X!
- The console view now has an "All friends" tab where you can see all of your friends and bookmarked profiles, even if they are offline. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/110a8534efbf5f5a738fee9dedcbfec0dab630d2)
- You can now navigate between your conversation history with the mouse's back and forwards buttons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a10f74f90ea4dda2ce5665a2ce862c83e4f654de)
  - `Alt` + `←` / `→` (or `Cmd` + `[` / `]` on macOS) are also supported.
- Modal dialog windows now have snappy opening and closing animations. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0128f472ef7ee464c04d134f3601e43e6bbdaf96)
- Tabs on the top of the window now also have snappy opening and closing animations. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b3d0eea6dc285b56956960b3683fb306782245d5)
- Added an accessibility setting to disable all animations, regardless of your system's reduced motions preference. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b598237dd80bbdb6f7eb4b5a9e389bebff7cb999)
- `Ctrl` + `Shift` + `Q` now acts like a shortcut to quickly close the app on Windows and Linux. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4f8f4dd6d072adde2571d269a5cd0499fae259a0)
- Contributor badges are now visible for people who have contributed to the Horizon repo. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d2cff127c3c024e5ec9fe5bd5bd92638690cf300)

### Changed

- Dark-dimmed theme had its BBCode colors adjusted from the vanilla values to improve legibility. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/72d99ff3ed20a79088a4393a701e89bce8619c8f)
- Tips of the day now appear on the character select screen! [[Commit]](https://github.com/Fchat-Horizon/Horizon/pull/505)
  - If you're an expert user already, you can easily disable these from ever showing up in the app's general settings.
- We redesigned the character settings menu and put most of the settings in appropriate categories, in the hopes that it will help you find settings a bit easier. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a669f36f71707afbf67ba68d5d4786c870a488dd)
  - The new design with the coloured buttons is in preparation for the new, _new_ settings menus where you will be able to set character settings on a global level. We're working on that still, but stay tuned.
- The MacOS version now uses a proper version of the Tahoe-style icon if you're on MacOS 26 (or later). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3e3c5e98bf0f031d2e2c909cca10158f60137931)

### Fixed

- The BBCode previewer won't be eating your other keyboard shortcuts so much anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1572b662840c3e98448df4f16706cf60b1379075)
- Fixed the dictionary lookup breaking once you disconnect and reconnect in the same tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/141976a834908186d72641f8c36147bccbec7f2b)
- Fixed the context menu showing an option to pin an eicon when viewing logs before having logged in.
- Fixed issues with the image previewer doing things it shouldn't do (like opening links) because of redirects. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e525bfe0cf2bd1f3625c5b731de38ad1334101e2)
- Fixed some cases where custom kinks were sorted differently from the website (most notably for people who manually sort their customs with whitespace characters). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5123c86c5c7e1b1e898b6a760de7c98a98ae25d8)
- Custom profile portraits with broken URLs now get reset into their default ones. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9b0dda8555e1a507fe4e3aacb0fc499a4dea7063)
  - If your own custom portrait is broken, the profile analyser on your profile page will tell you too.
- Fixed pasting urls with multiple square brackets (`[`/`]`) only fixing the first pair. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/742a1d10e360d9c67c26f5df2d05f4e06e02ad4e)

### Development

- Upgraded to Electron v38.7.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/073d0035a9eaf31a2826c3833dac52fcec2e3c0c)
- Upgraded Electron Builder to v26.2.0. [Commit]
- Converted the following components to the composition API:
  - `components/tabs.ts` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/db553bb818c0976e9bd54cb14ae949b6d25cfe6a)
  - `character_page/friends.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8646a035c471652c254cea55031ccc5971c87825)
  - `character_page/infotag.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/89a1db989f32afb13479d3d1ebb2c8ee4dfbd668)
  - `character_page/images.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f2a2fad087f43fe488884ff898d6eb2a42850a11)
  - `character_page/match-report.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a8aea5697a0070a67a36f62ad341052aee6676c5)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/498 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/504 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/505 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/508 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/509 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/510 by @Matthew-X
- https://github.com/Fchat-Horizon/Horizon/pull/512 by @FatCatClient

## [1.35.0] - 2025-11-05

### Added

- Channel member lists now feature extensive filter options. Sorting has been moved to this pop-over menu as well. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d9228c052920fefd1ed62d42b7fcbd934b3bd618)
  - You can even enable persistent filters under "Character settings > Smart filters".
  - Thank you, @Matthew-X!
- Added a conversation-level setting to disable that specific conversation from showing up as "unread" when new messages appear. Unless you get pinged, of course. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/41513f066de4e9adc2396a8b57b38d7bbf5225dc)
- Added a new light mode theme: "Snowed In". [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/207aa9b7d45d4f8f41a9703b124ca58d5fd51be3)
- Added settings to determine how long a profile's data can be stored on your computer, and how many profiles can be kept in active system memory at once. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5526219900318b636abf59e41ec5c31e65556b87)
  - There was technically always a setting for the former, you just could not access it from any menu and would need to edit the settings file manually. The default value (30 days) remains unchanged though.
- Added "Hide" and "Hide Others" menu items for MacOS, and made Cmd + W close the active dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0e7caeb38db6065154ae802acce23c388bb5e1e4)

### Changed

- Custom name colors now load automatically. We also implemented a bunch of in-memory profile cache improvements to accommodate this. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2ff45399718bc75b517d8f32f2799840d3657967)
  - This only happens for profiles you loaded at any point in time, for one reason or another, rather than _all_ of them at once. We don't want Horizon users to start barraging the F-List servers with requests just for opening a room with 3000+ members in it.
  - Overall though, you should see memory usage over time increase a lot less than before.
- The conversation settings menu has been given a slight facelift with coloured buttons instead of dropdowns. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/94de46fe80a23bebd3a7f61e567642c1afd4e46a)
  - These buttons were designed for the new settings menus, for when character settings can be defined globally. Expect this to come out soon.
- Updated localization files.

### Fixed

- Fixed an old 3.0 issue where "toast" messages, like setting a channel to public, would display unparsed BBCode. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d6b79cc521eb38e7cf70a980e2e949f9aec25689)
- Fixed issues with video previews for sites like Rule34.xxx. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6c1fcf5195d32dd55288e2f8694ab55fa394a5bd)
- Fixed `/warn` text in modern chat view having horrible, illegible colors in some themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/17e024f12a989348d857a2099a21108fc8da8cc0)
- Fixed themes not correctly showing as the root element's class name if using the "Sync with system theme". For setting custom CSS on a per-theme level. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5a860a2c7d53cf239c627475930dd08cea2e3f2a)
- Fixed messages having a broken layout in the Recon tab when using modern chat view. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ad4269b84771f9e1c6760bc9f0ed58484adb766)

### Development

- Converted the following components to the composition API:
  - `components/date_display.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1755e55b9ffa090465342d7873481b784046576b)
  - `site/character_page/kink.vue` and `site/character_page/kinks.vue` [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/909fe06a9a523834ab777a8891cc3780d69a0d7a)
- Dropdown components now take their menu's size from both the button and the optional splitter. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8ddcaf093402e90ae1a66807e1059b8f1b66ed8c)
- Added direct .app builds for MacOS. For building locally. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7704966c4e26de8154ddb3315639e32d47265c3e)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/445 by @Matthew-X
- https://github.com/Fchat-Horizon/Horizon/pull/453 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/461 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/462 by @FatCatClient

## [1.34.2] - 2025-10-19

### Changed

- Adding BBCode tags through a button or shortcut now counts as an undo step. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/aa1fada7be07c78d28261ad0e32fb45bfaf2fac8)
- The link previewer now catches a website's social media previews (if any) before the first image. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/794debf16c8ce2e099891c1eeec0101986ebc9a5)
- The link previewer now properly works with these Twitter/ X proxies too: `fixupx.com`, `fixvx.com` and ...`girlcockx.com`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8df9152336f99ca774fa08a8c157c27cf7f85555)
- Improved the BBCode previewer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/502ed2c69a9a2150a4dc0f6e7547f2adbb690663) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0ec6c55670fd4a5fbe50aa34d56942fe0586e6a0)
  - Having the BBCode toolbar disabled and toggling the previewer with the shortcut now gives you a button to escape from it.
  - Default size is the same as the editor's size.
  - Blends better into the background.
  - Closes when switching conversations.
- Pasting a URL right after a URL-tag's parameter `[url=` no longer adds a second pair of tags inside the first one. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b3cb30a8146e4757de47bedc6bd04132fc901bb7)
- Updated localization files. [[German]](https://github.com/Fchat-Horizon/Horizon/commit/fb05eeab5724b3d7a91de669d15e4f7f47c16d04) [[English]](https://github.com/Fchat-Horizon/Horizon/commit/6df119616b3bd052a14553ed96ea12b335430d95)

### Fixed

- Updating on Windows no longer unpins the shortcut from your taskbar. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/56d60a0b0dd9068839cfd42f5a68cd5c27e85766)
- Fixed .rpm packages for Fedora Linux (and similar) having file collisions. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a206370b632a74c54d84e7afac9327a513a4646e)
- Fixed conversation and character names being sorted by capitalization in the log viewer on non-Windows platforms. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/112b124f77535f5109f3e79cd4daeac28993967f)
- The search dialog no longer tries (and gets stuck) scoring search results if the related setting has been disabled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a47bdbc21b0bc768dd02e68cd87d307e6eb62457)
- Fixed logs not loading before signing in. Again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/49421aa20f0414475137470d55552d849d36e9c6)
- Fixed some color issues with the No Exceptions theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/251311e49448866ecce5801ad6e7c65e6cb2361f)
- Character select screen icons are now centered properly. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/892fc2028157eae1b6d208293bda12913637ebb6)

### Development

- Removed .msi installers from PR CI/CD. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/479aed128682ebbc459cd466df519c79ecec2e67)
- Removed obsolete packaged Electron Linux lib binaries. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8d7a57c76460197cc57436f2c7239d6c1383de1b)
- Fixed Docker builds. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6f5c08712ffc9ec8076bdee01856dc6933f69f44)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/460 by @snowsune

## [1.34.1] - 2025-10-14

### Fixed

- Fixed the app locking up because of Vue trying to delete some character search results. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/97dff91e82af3f5f2696c188b222a369d883a9f4)
- Fixes ad campaigns with intervals above 10 minutes not getting timing variance applied. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0a38968b288b583885e131ee9b8f27451c46a563)

## [1.34.0] - 2025-10-13

### Added

- Added a new theme, "No Exceptions". [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f5adb675bead7be6ef52b2bd280aee6365bfe69e)
  - It's version 1.34, after all 🐟
- Horizon now supports multiple languages beyond just English! Currently supported languages are: French, German, Hungarian, Italian and Spanish. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cadf98feaed0b1e6b81e1b9507079f7a36992974)
  - More will be added with time! Interested in translating? Join the discord!
- Added a character-level setting for 'modern' chat display. Similar to Discord. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0810899e2bda3dd80f69ea351c48c91b527b3dcf)
  - Special thanks to @BootsieWootsie for helping during development.
- We have a new tool to easily let you backup your logs (and import them again) right from Horizon itself! [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b019131e144efe06e7cd3aa72d4b954c6e5f2efb)
  - This tool also automatically tries to import logs from Rising or 3.0 if you're launching Horizon for the first time.
  - You can also run this through the command line!
- You can now disable/ enable whether you want specific conversations or channels to save logs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6eaf01e52af2952fd94bba712595ff8ac591fa9c)
- You can now disable duplicate status updates or login/ logout messages from appearing in the console. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9d1be3ec076d0a6b5568ad2dcb7a7ff37e57ec83)
- Added a setting to show seconds in chat message timestamps. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/164dcbd8c6911ba0b2555973af488d206d445a9a)
- Automatic ads now let you choose the interval between posts. You can't go below the F-Chat minimum though. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e967090e6dd9eeef281be7ad91aec7f57dcccea6)
- Added two new sound themes: XPiano and Chiplet. [[XPiano]](https://github.com/Fchat-Horizon/Horizon/commit/a0d9af81ef4501fee63c29dc8c118585366fc4de) [[Chiplet]](https://github.com/Fchat-Horizon/Horizon/commit/abf7daa0ddb662b9b06babfb8648966503c827f4)
  - Thank you, Pankake!
- Added a setting to show the active character in the window's title. It's under the app settings. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3f360cf23abac233e839426a09342efe25a21f4c)
- Added a setting to force profiles to use standard, ASCII fonts instead of unicode semifonts. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/016a0a428884c910cf8a79ce63d4ab263bb33667)
- Added a keyboard shortcut (Ctrl/ Cmd + Shift + P) for quickly previewing your BBCode formatting. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c8116f01b043d45382638ec89a7ad2876da45e37)
- Right-clicking an eicon in chat now gives you a context menu to copy it or add it to your favourites. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2e975d516aa5b8f7a3cbe2e2cd98af2f3726855b)
- You can now pin statuses in the Status History window for easy access. We also increased the limit of statuses your history saves to 15. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8a15570fa0d002fb9fb5ef700bc96e7c1c3445db)
- You can now toggle whether the small profile pictures next to messages or PMs use the HQ avatar or not. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a282312ba0617b46fda075e9a84b40a0e3ae5139)
- Added a setting for supporting transparent windows in custom CSS. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ 440c8ae978ffcfa2e6ad43a13a48b24a73d6fbd0)

### Changed

- Removed the ping sound from channel warnings. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ff1bca7833e87fe99b621946e2ae00c3b4dded58)
  - We originally brought this back, because it was a feature in F-Chat 1.0 and 2.0. But this was a bad decision.
- The black BBCode color is no longer just a dark version of the theme's color. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ 303df63e43c4e887213a2596e07768f7f11100ba)
  - It's still not the vanilla color by default though. If you want that one, enable "Use vanilla BBCode colors" in the app settings.
- If you send an eicon collage but accidentally mess it up by forgetting to add a new line at the start, it will now automatically add it before you send it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a108c103506ff90e5068a80834a9f6ff37d5ef25)
- Importing character settings to a new character now also imports your pinned eicons and hidden ads. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4477fdbd9988ab97af6ef0b6a2e9b600666efa6b)
- The Character Search dialog has been slightly redesigned to better work for widescreen devices. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/cac0f1e6b7d5177ec0e00cd7abe64c64e22d983b)
- The new color picker shortcut can disabled in the character settings window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/208d16f4a20e5b18e513231692382cb4a79d2455)
- The CSS rules for applying gender (and bookmark) colors have been changed, to let you more easily write custom CSS for them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/330d50127aa67225788764913196a51c95435ac4)
- Timestamps for highlighted (pinged, warned) messages now match the background style. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b279ea74b8316f0d4c3402fb8067ef19c0001c86)
- Quick Jump search results are reodered in a way that hopefully makes more sense. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4b1ba64a4068b7a73314323d2e2225d62474f140)
  - The order right now is: Pinged messages > Your previous conversation > Messages marked as unread (red color) > Message time > Alphabetical order
- The "Empty customs" warning in the profile analyzer now shows which customs have an empty descriptions. It also doesn't count intentionally blank (ie. with a single space for a description) descriptions as empty. We trust that you're aware that you did that and won't be opinionated about that anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/220c79f1bb86f4c6d8ca7da5f92afa6a14f55d98)
- Viewing your own profile no longer shows infotags marked with a color for compatability with that same character... You can't RP with yourself after all. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/76162fb87d8808d215232d92c7fcd7caa90ed6ad)
- The flag that remembers whether you want to minimize match results from a profile is now split from the one that lets you minimize the profile analyzer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b380fb4cc4294729d43c3e6ba615df669d551b18)
- 'Full width' tab items no longer get a scrollbar if their contents are too wide for their containers. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/63bf433d95648b67ad86f2485ac82f73bd0238b8)
- Bookmark colors for the "Mark friends/ bookmarks in a different color" have been adjusted for the Dracula, Withered Rose and Moon Prims themes to look more distinct from gender colors. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1e2d9aa0e63fac9da71879616bf3c39de07c4b40)
- If a conversation is muted, it no longer appears as if you were pinged. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6ce7e525783f2f1ee5357f233fcf30075adf59fb)
- The text selection box now uses theme-appropriate colors. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/650b5c63d16e473ee5be8f1a1d47ed29ee49347d)

### Fixed

- Fixed a 3.0 issue with exporting logs to HTML running extremely slow and using an insane amount of RAM if you're doing it for a whole character. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/36644b3892000915e85a6d44e139ed5ce0cead92)
  - Thank you, @greyhoof
- Fixed another 3.0 issue with log folder names corrupting while exporting to .zip if a channel has non-ascii characters (like emoji). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/117d779da60a48945c882416056ffcbaed54eeed)
  - Thank you again, @greyhoof
- Fixed a 3.0 issue where logs would be deleted by the log repair tool if they were missing an index file. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a8d6096c28b5e855bb2a64e307663c00d566123b)
- Fixed excessive GPU usage in macOS 26 due to an upstream issue with Electron apps on that platform. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/98a741c103df247671f79f9f960f97a62918caed)
- Fixed pasting URLs with square brackets (`[` and `]`) making you paste broken BBCode. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/624a0005d8f9c158a721b3d5d0be6e511cd0e6de)
- Fixed profile \[collapse\] items looking slightly broken when closed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a257b2536342ba56f957f1f5081bf566c09d696f)
- Fixed character search results looking weird if someone is set to Looking and has an eicon collage in their status. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c9249ed8fd6ed67ffec5b604a8a2aab9f62a9e93)
- Fixes issues with the zoom level occassionally resetting (and desynchronizing) when switching tabs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c0ee1c8cf1a23fd48ee0799a604d43ed689d36aa)
- Fixes issues with the Eicon picker breaking in narrow windows. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/aab77c299c036fa3773a99ee10e5caba2c08037c)
- Fixes the new color picker freezing text input until switching back and forth between the app window after clicking a color. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3b3f5bd18fde136ad109e500f82e652a338a30b4)
- Fixes the color picker now showing up properly in narrow windows. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ff8e161daa8ef3ebdba4a1e944f1b2f9e9368cf6)
- Fixes the color picker breaking text input if the BBCode toolbar is disabled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/87cdaa4ddf3cabafaa9e052d62338337cd16d73f)
- Fixed some issues on MacOS where quitting the app through things like the dock or the Cmd+Tab menu would just hide the window instead. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/659b8c0c47c7ae80bc0974c1925bd759b24c8254)
- Clicking your own name while "Clicking users opens messages" is enabled now just opens your own profile anyway. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/804ef0e382cea601fca4d7d66221acc7b29abc7f)
- Closing a PM while having some text in the text box no longer makes the other person think you're still typing. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b5c35c630577a5cd3af8470c8008295d2be05bfe)
- Fixes filterable select dropdowns not closing after clicking an item. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d3aba66cb7352c015bfa5c5e94f7913e227c25ec)
- Fixes gender markers and match status items potentially having a shadow when vanilla BBCode colors are enabled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6f277fde4e7aaad0f40770ca184edfe8b8caf88d)
- Fixed Imgur embeds showing the whole page. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/03ae50fd1ccf164ba25a1caac0a473ea07eaf0fd)
- Fixed Youtube embeds not working. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/801c6948dc119801e08fd5d3362c070e0708585a)
  - Since there are no proxy services we can directly use, and Electron adblocking packages do not work with Youtube ads, we have dropped support for embedded Youtube links and now just show the thumbnail instead. We don't want to subject any users to ads while using our app, especially not ones from Google.
- Fixed an edge case where overly long status texts without any spaces would escape from the character right click menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/03fbe9f68d2fbd8653df2bda4a0a37d7f82938d0)
- F-List profile links that have a +-sign now open the correct profile. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5a99dc08cd0156a7b1162ba31623b69859b9f74c)
- Fixed the tab close dialog showing the wrong title. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/86614ca2ce0acaa88c99232c65a804ca80c331a6)

### Development

- Upgraded to Electron 37.6.1 and Node 22.18 [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/98a741c103df247671f79f9f960f97a62918caed)
- Updated Cliqz to Ghostery 2.11. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/baadda11b9a1f28ec787f23938d86cb4fb6b35ed)
- Fixed Visual Studio Code not picking up on the pre-commit hook for automatically formatting with Prettier. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/64babac9b712190f00c3f0799f1c9d2703faedba)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/384 by @greyhoof
- https://github.com/Fchat-Horizon/Horizon/pull/387 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/393 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/405 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/410 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/411 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/415 by @FireUnderTheMountain
- https://github.com/Fchat-Horizon/Horizon/pull/417 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/420 by @FatCatClient (and assets by Pankake)
- https://github.com/Fchat-Horizon/Horizon/pull/432 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/434 by @greyhoof
- https://github.com/Fchat-Horizon/Horizon/pull/435 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/436 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/437 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/443 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/444 by @FatCatClient

## [1.33.8] - 2025-09-27

- Hotfix for broken notifications [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e47e37359de1bbba42d9074464a01eae42cb00f4)
  - The previous patch was quickly put out for a security issue that has been a thing since Rising, but we were so strict in blocking off permissions that we also broke the once instance where it was fine to have some permissions: Sending notifications from the chat sandbox.

## [1.33.7] - 2025-09-27

### Fixed

- Sites no longer get permissions by default. Or at all, for that matter. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1fa0662f062d5507d9eb608f81f3eed02ed314ff)

## [1.33.6] - 2025-09-07

### Fixed

- Fixes ping highlight color for real this time: highlight color (final) (2) - Copy.docx [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/49f8b16c9e6fcee56da4c6a4e23a4c582b2fa385)

## [1.33.5] - 2025-09-07

### Added

- The dismiss buttons for the note/ site messages checker have been brought back. Dismissed notifications will keep the icon, but will not have the number count visible. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6cd75849f678b6f587093fa6a41017723ef4f304)
- Added reduced motion accessibility support for our custom animations. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/10c7e46f1dc67e69af8a4aa51fbb67bbbd5b02fe)

### Fixed

- Fixes some cases where using the color picker keybind would make people accidentally overwrite their selected text. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8a7423028520698ad0a111c7bc5e33926c4691c8)
- Fixes some cases where BBCode would parse correctly where it wouldn't in vanilla 3.0, for consistency with other users. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/08a15531572219dc37be2b4b2601fe0e29e08436)
- Fixes the user right click menu becoming unnecessarily wide for longer names if those names need multiple lines (and thus won't need the horizontal space anymore). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/96021e74d9568730c4c90205d60c8001fca5999c)
- Fixes select dropdowns (like those found in the settings menu, or the log viewer) not using the same width as the main element. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b56657f83dd3cb328dc12bda06027ca5f55bf098)
  - This also fixes those selection dropdowns not having a mouse over colour in light themes.
- Fixes search results for characters not set to 'Looking' having a broken layout if their status message was considerably tall. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c0407949ea979ee1797cd99a35918faaf3deb1f0)

### Changed

- Profiles without a species no longer default to "human" for the matcher. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7ebaad62e3d7803f7c1ddd9d21812fb4df84e50f)
- The ping highlight colour has been corrected back to a less bright shade of green. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/29d280df3cf7a3c56b9f43ec6ef5511edc05ecce)
- Broken inline tags no longer display their bbcode on profiles (which they don't on the website either). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2adb0e6c3dbe6aa08c191bd1281c57da9dddbf50)
- Sending a message now sets the conversation as read, instead of keeping the 'last read' green line in limbo. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4fc11027f743325cbec641aeb4084c4995f7ee08)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/281 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/336 by @BootsieWootsie

## [1.33.4] - 2025-09-01

### Added

- The colour picker shortcut (Ctrl/ Cmd + D) is now more intuitive and autocompletes the desired color [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/daef228846d62790366fd485f6ccc83425adc295)
- Added a setting to toggle between 12 or 24 hours timestamps, and one to toggle fuzzy/ exact times on the profile viewer (similar to the website). [[12 hours]](https://github.com/Fchat-Horizon/Horizon/commit/fb7f6fad365fa57fb6b8b52bad2b63f5372c3b59) [[Fuzzy times]](https://github.com/Fchat-Horizon/Horizon/commit/e1033a74786f5afeae5f9e3c4af491a02712bdec)
- Added a setting to sync your theme with your computer's light/ dark mode setting. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/368997ac899edf6163e7e35859c006fd98bd6046)
- Button to join Discord in several places. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bf4430d)
- Character selector pinning. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/046c56c)
- New Moon Prism theme by @ShiningVenus [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7f080dc60f10cb066777fe65c064bb494fdefafb)
  - This is her first contribution! 🎉
- Double clicking a character in the selector now connects as it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/861c07da66c056eef27c9f653daa136dc64ebfc3)
- Sync mosaics option. Waits until all eicons in a message are loaded before playing them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eb145b1f829781806e0f0b8ede438dd91fcba3d8)
- Windows installer custom sidebar replacing the default Electron Builder one. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6a0773c9970d3bbcd38e5bfc6df0d2e26c31d374)

### Fixed

- Ensure default profile star and pin icons render above character images in the character selector. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/137da320fa5a87cb262b8290f5cce7b69eeb82ac)
- Make character selector respect theme colours (removes placeholder colours). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f1f7f2a)
- Character selection screen fixes [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d5625c9):
  - Fixes vertical scroll clipping for the whole grid.
  - Fixes grid item backgrounds being invisible in light themes.
  - Fixes avatars clipping into the avatar background.
- UI items with their own colour scaling now have their scaling back after the Bootstrap 5 upgrade. [[Reimplemented scaling]](https://github.com/Fchat-Horizon/Horizon/commit/4e168e67d6ec4c4dacd7c38ba7427a4c15efc257) [[Overridden colors]](https://github.com/Fchat-Horizon/Horizon/commit/15c02d1a539b75fd65b2a04f9ace0d5932567a1e)
  - This includes:
    - Ping messages.
    - Ads in mixed mode (while ad matching is disabled).
    - Signed in tabs when you have a new ping.
    - The text box while directly posting a channel ad.
    - Character badges on the profile view
  - This should also (hopefully) make some other instances of scaled colours slightly more accurate to how they were before.
- Profile analysis now marks unparsable species more clearly [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c06642c)
- Fixes eicons not being visible in the log viewer if you haven't signed in yet. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7e5774d21f12f7b34091e31b03cacacfebf72244)
- Fixes Default and Mars themes being detected as light themes by unstyled components. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4a57466)
- Fixes Dracula message-own background colour. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8a5cc9e)
- Fixes vanilla gender colours overriding the "Highlight friends/ bookmarks" name colours; that setting now uses the vanilla colour correctly. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/01603af)
- Fixed the 'About Horizon' window being fullscreenable on all platforms. And fixes it being forced into full screen mode on MacOS if opened while the main window is in full screen mode too. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/96a1ea85716317448027769941bc726e6484f269)
- Link preview middle click toolbar now theme-styled. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ecd78d77468595dd9f484e546ef67178a6f3073)
- Peached theme form styling improvements. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/69239c15813a454a75bad8ff31c4a11c83d0ee58)
- App title size no longer shifts tab layout. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8f42c3ecb29ae7fcd3b0d4d34c4196bc48037aa6)
- Sidebar small mode & gradient alpha fixes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/31a586ae6e2781c32ec2835d5419a1dc5fcf98da)
- Sidebar bottom padding inconsistencies. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/45c84ab0dfd809b386e7e193f80a7c707516d715)
- BBCode preview is scrollable and padded. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1add1d2cf858f4fc040569b67ea17b47d3e0d854)
- Channel list buttons aligned with their inputs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/78232eee10cd6be1f99a9567180cae41c14b0c6b)

### Changed

- Notification volume control styled with Bootstrap classes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/700ea2a)
- Moved the version button to under "About Horizon". [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c6ae55a)
- Better background/ text contrast for your own messages in light themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/283747c7b78792112a43b098b3d267d06b05b8db)
- Ping highlight colour reduced (less intense). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ea41481380d3a860823aee567345cf54bc047bce)
- Character search restored as a primary sidebar button. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bc55cbe88e2e8e347e6e17ce95d0eee84c0143d2)
- Ad Center & Launcher layout tweaks. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/
- Slight settings menu reorganisation. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1c8d9dd65a94a49209f7a4e9a5a6d1d3d7c4d9f0)

### Development

- Added GitHub Actions workflows for release notifications to Discord. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f5b4dc6)
- Removed redundant scrollbar stylings from themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/829096af66277d5938b46a6f76587ae4047a0a49)
- README updated with more current info. [[Commit]]([https://](https://github.com/Fchat-Horizon/Horizon/commit/6404daaebdae4b940a39ad9de091720385ef4172)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/367 by @ShiningVenus
  - This is her first contribution! 🎉

## [1.33.3] - 2025-08-25

### Fixed

- Fixed background color for ads when both ads and chat are visible being very hard to read. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/94438bddd0959bdd43a059018e99750ada393a22)
- The quick switcher on the top for narrow windows now shows up at the proper screen widths again. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fa372a179c5872c6aa0a96e538208a28cd8ef6c8)
- Fixed a MacOS issue where the 'About Horizon' window could not be closed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5a44f12f67a870177c1c6cbaa4e7155e0cd75c73)
- Readjusted some overly bright text colours after the Bootstrap 5 upgrade: [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/017f4ced877626f69210f7d9faad7c330b2e89a9)
  - Active tab text color
  - Unread conversation text color
  - Own message background color
- Fixed the "Show friends/ bookmarks in a different color" setting not working for the new 1.33.0 themes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/14b9b0ecbf02bad376e6cdb7632503c8bb72d129)

### Changed

- The light theme's primary color has been reverted back to blue for legibility reasons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/33ca6e96c6410d3ad2bdedebcea381478eba9474)
- Regrouped the text color settings into their own header. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/80aa51dc63857c050f839a60dfb431d94182187b)

## [1.33.2] - 2025-08-25

### Added

- Autologin. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e3e377f)

### Fixed

- Fix regression with the character selector by adding a search bar [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7ff8955)

## [1.33.1] - 2025-08-25

### Added

- Revamp of the character selector. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4d1fa88)
- New "Vanilla" gender colours setting. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fa0b508)
- Sound theme menu revamp (Can now preview sounds and set per-sound volumes). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2f70066)
- Readded bbcode glow and added settings to toggle it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bccc564)

### Fixed

- Fixes for the default sound theme being painful on the ears. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dcca0a4)
- Fixes Bootstrap-related colour issues on collapsible elements. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/970b58a)

## [1.33.0] - 2025-08-24

### Added

- Major UI / UX rework and refresh. [[Initial UI pass]](https://github.com/Fchat-Horizon/Horizon/commit/3f66933) [[Sidebar redesign]](https://github.com/Fchat-Horizon/Horizon/commit/48857a7) [[Conversation list redesign]](https://github.com/Fchat-Horizon/Horizon/commit/0012124) See the "UI Changes overview" section below for full details.
- Project now licensed under the GNU Public License v3 (previously MIT). Later re-licensed under MPL-2.0. [[License change]](https://github.com/Fchat-Horizon/Horizon/commit/9deb59b)
- Sound themes for customizing your notification sounds. [[Initial]](https://github.com/Fchat-Horizon/Horizon/commit/a7967bc72ae895a5e941a59f57a12b50be5845ea) [[Ocean]](https://github.com/Fchat-Horizon/Horizon/commit/6ac72cd72e9d3d66dd28abcf1ca7f87fd6c72cd2)
  - Want to create your own, or even submit it for release with Horizon? [Check this guide!](https://horizn.moe/docs/guides/sound-themes.html)
- Global setting for custom CSS styles (experimental). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7c929d3b6a76976dc82f3a124de65f96fb3764f2)
- Channels list button to quickly mark all channels as read. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3d7260295ed740834db85baab9f5cc336564f4e8)
- Character-wide setting to notify you when specific users post in a public room (can be global or per-room). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/421e1722b44359a701da109a54929d0fb283736f)
- Global setting to always display vanilla text colours, regardless of theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/488e8048d91e90347e360945aee1bb276ef6b500)
  - "Vanilla" refers to the original 3.0 appearance.
- Four new themes: "Wilted Rose", "Classic", "Peached" and "Mars". [[Wilted Rose]](https://github.com/Fchat-Horizon/Horizon/commit/50e9a0cd2623b9bc945d67f16e83ba47228e1b08) [[Classic]](https://github.com/Fchat-Horizon/Horizon/commit/73a85d41cb80834bfd464ffdfb51a7365d6deafb) [[Peached]](https://github.com/Fchat-Horizon/Horizon/commit/003f051d3199c102bc68f2bab1c62e58250e9073) [[Mars]](https://github.com/Fchat-Horizon/Horizon/commit/c895cdf2d7d1fa0888ddc563464685035620eabe)
- Side bars can now be resized by dragging their inner borders. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a9857cf40b9762273be50896fb86158263a289d0)
- Developer badge visible in chat. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ae001b3117e69defc990ef879e5f7f5564318ea7)
- New build system (see `electron/README.md` for details). [[Refactor]](https://github.com/Fchat-Horizon/Horizon/commit/8f79f8e) [[Rewrite]](https://github.com/Fchat-Horizon/Horizon/commit/8a0cdb0) [[Windows build fix]](https://github.com/Fchat-Horizon/Horizon/commit/29c1c5b) [[Docs]](https://github.com/Fchat-Horizon/Horizon/commit/4127bdb)
  - Support for long awaited RPMs! 🎉
  - Linux armv7l builds supported (manual build required).
  - Cross-building Windows binaries from Linux (and possibly macOS) supported.
  - Documentation updated accordingly.
  - Support for building Windows portable builds.

### Fixed

- Preview embeds that would prompt a browser to save a file instead of displaying an image (e.g. Discord .mp4 links) now show nothing instead of a save dialog. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/344313250112c999f4d2c5b8243bd88ab09626a7)
- TikTok preview embeds. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f8d20b1c1824c2a4354709336c76cee5de3b2cf1)
- (Partial) Imgur previews. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/548ad15ba4804f292ec4610ee9667e84458a13c9)
- Cases where the chatbox would resize erratically at line ends, especially with narrow glyphs (e.g. ! or i). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/72fdfe8c0232571e9ef0c81f0bc28f7c7fbb61ed)
- Issues with the tab switch shortcut not working immediately after creating a new tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c932f5ebc976a666d516c0d25655da7011a913d2)
- Numerous BBCode profile formatting issues (e.g. `[sub]`, `[sup]`, `[big]`, `[small]`, `[heading]`). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c33c56d342f7f969019ca452e5245e64c1937255)
- The profile viewer's tabs will no longer float above the dimmer for dialogs inside the profile viewer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/30f50213c28cd667b51eb201f4c9fad0afae226b)

### Changed

- _La Chasse à la licorne_ 🦄 – "Unicorn" matches are now called "Perfect" matches for clarity. Some other stray Rising-era references updated. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/86de04f6050f8c4de516335e64320741942f7fd5)
- Quick jumper (Ctrl/Cmd + T) now also shows recent conversations, bookmarks and friends. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/49b76e617189be1f3ad3131db6f6ca2cc08ac28f)
- Profile analyser now shows how the matcher interprets your character (species, inferred preference genders, etc.) rather than only missing fields. [[Species data]](https://github.com/Fchat-Horizon/Horizon/commit/f2522e8) [[Gender prefs]](https://github.com/Fchat-Horizon/Horizon/commit/7430118) [[UI & age nuance]](https://github.com/Fchat-Horizon/Horizon/commit/78f5de2)
- Notification sounds now use higher quality .ogg variants where available. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/57a78e056b8cb1b3dc8b26528b9bc912ab4fd856)
- Channel `/warn` messages now notify all users, as was the case in F-Chat 1.0 and 2.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9afa0ef99b5cc7102669ee5508622a41d9f29060)

### Development

- Upgraded to Bootstrap 5.3 from Bootstrap 4. [[Initial]](https://github.com/Fchat-Horizon/Horizon/commit/70de52c) [[SCSS update]](https://github.com/Fchat-Horizon/Horizon/commit/e156de4) [[Variable adjustments]](https://github.com/Fchat-Horizon/Horizon/commit/a968b26) [[Component class updates]](https://github.com/Fchat-Horizon/Horizon/commit/db92d85)
- Running in development mode now adds an option to quickly view common UI elements for your current theme in a window dialog. It can be found in the app menu, under Help > Test UI items. [[Menu added]](https://github.com/Fchat-Horizon/Horizon/commit/ef0c9977bfe9d1d12bafc0e75e8bc47a5f465606) [[Elements added]](https://github.com/Fchat-Horizon/Horizon/commit/8c927962da322cd6dbea7ac99524f9499f5303f7)

### UI Changes overview

- Generic UI elements like tabs and "cards" (used to denote specific floating sections like the parts on the profile viewer or the sign in screen) have been given a facelift so we're not just using the vanilla Bootstrap styles.
  - The general idea was to go for a more "consistent" look, so that both our custom components and stock ones blend together more. We also figured that they could do with a little eyecandy without compromising on visual clarity.
  - Other changes to those elements, like with tabs, were done for extra visual polish. Tabs now always match the colour of their contents and have no seams, window modal dialogs no longer take up unnecessary width and have a cute little icon :)
- Various elements now use a "hidden", slim scroll bar that only shows when hovering.
- _Many_ tiny nitpicks and inconsistencies addressed.
- The "User Menu" right click menu has been polished and handles very long unbroken names better.
- The sidebar has been slimmed down: buttons replaced action links, and conversation-related actions moved to relevant lists.
  - The note/ messages counters have been integrated into the sidebar too, instead of displaying as a toast dialog on the bottom.
  - All buttons and functions should still be accessible from within a single click though. Aside from the "Edit ads" button, which has been moved to the Ad Launcher, and the Profile Analyser. Which is now no longer a separate window but has been integrated into the profile viewer for your own characters.
  - It should overall feel a bit more familiar to people using modern chat programs.
- BBCode colours for white, gray and black updated in all light/dark themes for legibility; most other colours in the light theme adjusted as they were hard to read.
  - Since this removes the "glow" effect that black text has in certain theme and was used for certain cool effects, the setting for bbcode colours mentioned above also adds the glow back to those colours.
- The light theme has (mostly) been fixed throughout and is now on par with the dark themes.
- Improved visual consistency between the Eicon Picker and the rest of the app.
- The profile viewer has been significantly polished too.
  - The side bar's buttons have been updated to match the look used for other buttons throughout the app.
  - Looking at your own character(s) now shows (preliminary!) buttons similar to the website. You can also see your private friends lists now.
  - The dialog for editing a memo has been changed to match the one in the user right click menu.
  - The profile analyser is now displayed on your own profile instead, inside the collapsible box used for match results on others' profiles.
  - The window will no longer shift around depending on whether or not a profile is loading/ unavailable, smaller or full size. This also includes a nice little loading animation (please do not look up what they're called).
  - Massively nested `[indent]` tags, used to create a padding effect, no longer have their contents completely squashed on narrower screen sizes.
  - Various elements (such as the buttons above the kink list, the "Info" tab's contents and the sidebar's contents now scale properly at various screen sizes.
  - Dropdown items and the kink lists have been slimmed down a bit. The kink lists now have a bit of a coloured flair similar to the website's profile page.
- Buttons on the window title bar now blend in better with the background.
  - On platforms that have a button for the app menu, a specific button was added to directly open the settings. The app menu button has been given a different icon to better show off its purpose.
- Text contrast fixes are now applied globally across appropriate elements (e.g. buttons). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8480f9ce4469ca2ef5e0a8e0e9e9b6a12c30cade)
  - This also fixes some cases where theme colours weren't being applied properly to some elements (like conversation lists in the Dracula theme).

### Removed

- Extra, unused CHANGELOG.md in `electron/CHANGELOG.md`. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8d97fb9aef01638b1d89324e3aa62d0690d9a842)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/285 by @little-voice
- https://github.com/Fchat-Horizon/Horizon/pull/298 by @little-voice
- https://github.com/Fchat-Horizon/Horizon/pull/290 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/300 by @DerEchteDimenzio
  - This is their first contribution! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/317 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/318 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/321 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/327 by @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/331 by @FatCatClient

## [1.32.3] - 2025-07-24

### Added

- New app icon! [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8cf81e36b7a5f500dec2addee71fdcb9f78f2659)
- Quick jumper between conversations! Press CTRL/ CMD+T to quickly select any open conversation or channel in your list by simply typing it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1919a089cf06cdff2a0c9fdc497d6a88a2d3f307)
- Message drafts can now automatically be saved, to prevent them from being lost after connection issues. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8877a2e07a23bcf93702a3a7cf75b968b9cc156b)
  - This behaviour can be turned off, much like saving logs can.
  - Thank you, @AriannaAltomare!!
- The changelog now displays inside the app instead of taking you to GitHub. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d8fa1d10861bb2cbf701f52c59e32ab769e4018b)
- Update notifications now open the changelog inside the app, with the option to close and download, or just download it in the background. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/53a65730adeeb6f5413eda9a68aca35e2cf6c954)
- Toyhou.se images are now whitelisted for HQ portrait urls. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7536a7aa30a8377551d21082f407b7653ee73974)

### Fixed

- Fixes the gender icons for some genders overlapping after the Font Awesome update. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b556dd71b103f3779a0d38da87b3b4432a6e8630)
- Fixed Twitter embeds.
  - Fixes Xeets not showing a ximage preview if they're xinked from x.com instead of twitter.com/ vxtwitter.com/ etc. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/762179eab7917d159a4dce603e2ee84a0996d413)
  - Fixes previews for photo links either not working, or only showing the first photo (instead of the one linked). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f15e2e09f2bbbc1c73b88b1967234ba58515a466)
- Fixes a bunch of BBCode bugs and inconsistencies w/ the website for the profile viewer:
  - Incorrect `[color]` tags now parse the same as the website. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ce3b47d08d0eb0f545fb4e146da3d33723de704c)
  - `[hr]` tags no longer break while next to, or inside of certain other tags. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/08c1b15ad04c750842ff62378517d9bbd1a93c21)
  - `[sub]` and `[sup]` tags actually display properly in profiles now. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/00f74b624812b777a819731dc61ba15939df4d6a)
  - Inline images not showing properly if they're within certain tags (like `[heading]`). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/46dc1ba1afa3e6c645530079af33fb57e9053fb3)
  - Inline images not showing in guestbook posts (where they do work on the website, yes) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7ebdf0a85b3f540860c4b700fac997545551a663)
  - `[big]` tags no longer work in chat (which was technically a bug, yes). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/18238778afa2073b775d7b4a3b6c6312679a82b5)
  - `[eicon]` tags inside tags like `[sub]` and `[heading]` in the profile viewer and guestbook posts. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8cd8ab81c08da933ff693efaa5beb8870bc37ccc)
  - `[icon]` and `[eicon]` tags not showing up in the mini profile preview on the right. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/234744902793775731427c0e882521a23e63309b)
  - Thank you for the diligent work, @BootsieWootsie!!
- Fixes the right click menu for characters closing when you click a spoiler tag in somebody's status. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c49f8de0b48aad3ebbdac3d9e5da47aafcea61b2)
- Fixes the profile viewer not showing new inlines when it's being refreshed due to a cache expiry. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e228ee32d4daab3220c4c43bf1bbb9d25aa9cbce)
- Fixed some cases where HQ avatars wouldn't parse if they were in the same line as another `[url]` tag on your profile. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9a7d6bb4a790504335a5c95cfbf1fec0438abbbe)
- Fixes the tray icon's "Quit" option only closing windows instead of actually exiting the app. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/52bbabda7649ef2314a8195fe1a8ede28ac983d8)
- Minor theme visual nitpicks. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4e26ac904fea85e0c4ec82f9d5303392ca803fdb) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d5389f9fe4188262e507a9b269f33d780e92e9e9)

### Changed

- The 'new update' glowing icon has been replaced with a less attention demanding arrow, which was already in use on MacOS. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/378ed0a25a3ceb7c81ff84b97e96bb1ccc6d65ff)
- The MacOS version now uses the regular system 'Window' menu in the menu bar. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/daf5cbaf2358d25b0ce40b4e2b300e6149d7044d)

### Security & Development

- Updated Electron to 37.2.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/24791477c245ad9ca25222cfded78871f852d176)
- Updated Vue-Loader to 15.11 so we don't have to deal with Babel Traverse vulnerabilities anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6ec6ad6840d61fc5776f79732c348d6056acfd13)
- Updated Vue from 2.6 to 2.7. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8b907f21aeafc08559ff34b1eee5552d1b73eb24)
  - In the 1.32.2 changelog we mentioned wanting to update to Vue 3 and that updates might pause because of that, but going through 2.7 first means we can do the necessary changes gradually instead of having to edge and drop all of the component changes in one go. It's a pain to have to deal with wanting to update a component in the development branch while the Vue 3 branch has to then have those changes backported to them, but the backend also relies on some Vue 2-specific code and slowly whittling this down will probably go way better.
- We now support Gentoo ebuilds! Check out all of our Linux package versions in the [Readme!](https://github.com/Fchat-Horizon/Horizon/blob/main/README.md#supported-distros) [[Commit]](https://github.com/Fchat-Horizon/horizon-packages/commit/9803c4373ebdfbba6e47e4c475b549c3868934f6) by @CodingWithAnxiety
- Made some BBCode parsing code more generic, instead of split up between standard and chat parsers. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e52dd3b6a7655ffaeeeaa7c2dacea8e2d4861fb2)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/240 by @AriannaAltomare
  - This is their first contribution! 🎉🎉
- https://github.com/Fchat-Horizon/Horizon/pull/257 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/258 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/260 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/261 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/263 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/268 by @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/272 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/273 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/275 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/277 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/278 by @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/280 by @little-voice
  - This is their first contribution! 🎉🎉

## [1.32.2] - 2025-07-05

> [!IMPORTANT]
> We are hard at work updating Horizon to use Vue 3 instead of Vue 2, [which should have been done well during Rising's lifespan](https://blog.vuejs.org/posts/vue-2-eol).
> This means we might slow down a bit on non-pre release updates, until we've gotten 2.0.0 (or whatever version number that would be) in a state where we feel it's stable enough. But unless something goes terribly wrong– or we wind up with a truckload of bugs as a result of this update process, this won't take more than a few weeks. 🤞🤞
> If you're anxiously waiting for new stuff after this update, and it's been a while. Know that we're probably busy with this.

### Fixed

- Fixed issues where the eicon picker's cache would get corrupted during a botched upgrade to any 1.32.X version from an earlier version. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9a114a16c688961fa25d9bf90e9b8dd47c1de756)
  - This will also make sure that any `eicons.json` files that have already been broken because of this issue are automatically fixed.
- Fixes some cases where custom name colors wouldn't be applied even though the BBCode formatting was valid. This mostly happened if you had the `[color]` tag inside or right next to another one. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/831ffbc838e5adf656457daa8e2524929086b24f)
- Fixes the external browser setting no longer working in the new settings menu. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b9b0adf0a75ab07a33cfa4d64eb63569508228f1)
- Fixes some instances where using the wrong capitalisation with an `[icon]` tag would link to an improperly capitalised profile preview. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/93247fd76b134162ae92e6ef450b6756b82b0f7c)
- Fixes the 'About Horizon' window being cut off on Windows. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/6020e542358c465343bd21d7caeffcac9806aa8b)
- Fixes the badge on the taskbar icon disappearing if you close a window and reopen it through the tray icon. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2d8ab92f5497c3cf490dc4247caa926b2174f6e8)
- Fixes issues where closing the app to dock on MacOS would make the dock icon not respond to input, or let you break the app by clicking stuff in the menu bar you are not supposed to be able to without a window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4053389561b0552b18a7265a6108068110cc1e04)
- Fixes a bug where you could break the amount of tabs allowed by using the New Tab shortcut. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9af50faef58fd34bb2e8809e27eb9d29b992abf4)

### Changed

- System broadcasts are now thrown into the console tab instead of pinging and notifying you for every single conversation you are in. The console tab glows just like if you were pinged when there is an announcement. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/37a54fe06c4e1dfc876bc6b3004ad27cd2403512)
- If "Close to system tray" is enabled, you now get only one tray icon that lets you open any tab, instead of one tray icon per tab. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0176a37f3ae59a083a7a901b31b785e29aff0d70)

### Development

- Prettier updated to version 3.6.0 [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1d3e9f3020f23c59a9919b1273c82785e4728c39)
- Cleaned up the profile viewer code so it won't cry about not having a specific tag anymore. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b4e11d4239b21966de9971a5fa0c553892e705ce)

### Merged Pull Requests

- #225 by @BootsieWootsie
- #228 by @FatCatClient
- #233 by @FatCatClient
- #241 by @FireUnderTheMountain

## [1.32.1] - 2025-06-21

> [!IMPORTANT]
> This update changes the way global settings are accessed. Backing up your logs is recommended.

### Added

- General app settings now have a proper preferences window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d1578dc6ccaba15e56e0b1eec758f41887b74d90)
  - You can find it under Horizon > Preferences in the app menu.
  - In the nearby future, most of the character-specific settings will be moved to this global settings menu, where they will be applied globally across your characters. Settings like your pings, or other similar settings that can also be set on a per-conversation level will remain character-specific though. This is mostly for settings that have little business being tied to your character (like font size).

### Fixed

- Installing an update now displays the proper changelog instead of the one from the previous version. Oops! [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/324c9d347e9ec751cca152abf00364438aa7ee12)
- Zoom levels now properly persist throughout app sessions. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2faa816f5f222ad9ab751665a8ea276f35ff314b)
- Clicking the update prompt now properly closes the app instead of leaving you with a tables window. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/badc733049f3c3342fe1c95011c8e3bcd05d51bb)
- Proxy settings are now properly saved after signing in. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bd8e42999156a566d840d66fac49488f2ffa1805)
- Having a broken URL for your HQ avatar no longer prevents your custom color from displaying either. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/efe8f252294c140177e842d0928f45e0b82f2adf)
- Fixes the profile assistant linking to a nonexistent page when informing you about HQ portraits. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3341f88941ffa3ab29830fdd1674fb38367746c1)
- Fixes the "Show friends/ bookmarks in a different colour" setting not working in the Dracula theme. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/267728c5cadfd775955e12c16666c0c07c05455e)
- Minor nitpicky visual fixes. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bbfbd6b9736ca850677e4e70b30e9183279c96bd) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d13e7724a9f805720e507f3c0d3e239182161ca6)

### Development

- Themes now properly track whether they are light or dark. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/5c0e518d40168d187b35fa8d0b09e6a8de9f62e5)

### Merged Pull Requests

- https://github.com/Fchat-Horizon/Horizon/pull/210 by @Keerthi421
  - This is her first PR! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/216 by @FatCatClient

## [1.32.0] - 2025-06-15

> [!IMPORTANT]
> If you want to _downgrade_ from 1.32.0 or later to an earlier version, you will need to manually delete the `eicon.json` file in your Horizon data folder, or the EIcon search window might not show all results anymore.
> Please consult [this](https://github.com/Fchat-Horizon/Horizon/blob/main/PRIVACY.md) file on where to find this folder.
> For regular users, this should be no concern though.

### Added

- New EIcon Selector and Store update, significantly improving the EIcon selection UI and handling. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2439abc9253ca87a510d3ac5bc8abded9f1b5d68)
  - You should see a **_massive_** decrease in memory per tab now, and searching for eicons is now a lot snappier.
  - Also fixes some issues where searchig for EIcons with a leading space wouldn't work. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b88290eef690fdd3111abae52b6c41124b3e8663)
  - _Also_ fixes the EIcon search potentially messing up if Xariah's API is having issues. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/130d91b7fca64740cf7c08ca05f768fc83d3c0e6)
  - Special thanks to @FireUnderTheMountain for helping investigate this, and subsequently writing the PR.
- Experimental gender matcher rework (community feedback appreciated). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7b35203e4e77245ff1864fcf505646bd55855b00)
  - Read more about it [here](https://github.com/Fchat-Horizon/Horizon/pull/173).
  - TL;DR: Gender and orientation are now a single score, determined primarily by your default kink gender preferences, while your orientation is used as a fallback. Orientation matching for nonbinary characters is also less dogmatic now.
  - More changes to the matcher are planned, including reassessing how species are determined.
- Consistency applied to most instances of the app name. We are now just "Horizon". [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8f6abc30ffcfd6cfd1b1e4f64e494b56efbff1da)
  - We have a _temporary_ new logo to go with this change. If you don't like it, don't worry: We'll replace it with something better and less temporary soon enough. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/937182c1e30c5a99e0e5ace5f574cba22ba61662) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3a54fae7bff6da9af9e11a82d2b2adc04c57758e)

### Fixed

- Fixed an issue with minimizing the main window under some versions of Linux using KDE Plasma [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e4d02cab494a3a7a14baf8227a1c4cb51bb1109d)
- Fixed another issue where the "Open Conversation" and "Join Channel" buttons could be rearranged by dragging items around them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/489f3c4feff053abed6585170cd7382530579ab2)
- Fixed a 3.0-era issue where the text box wouldn't properly resize once the line count increased. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a5bc4495253fc6e58d27e66c2dec9e10e2868e92)
- Your own ads should no longer be marked as compatible/ incompatible when returning to a channel after having posted one. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/205560abc43ccc850aa1a5bd6ec7cd825de45e64)

### Changed

- General UI/UX improvements for some icons. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9e3520a906798e1f4b295e2167576c38ad9406c3) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit//08b775bc696bf4c78c0bce1a7035789c2b566149)
- Installing a specific version now shows the changelog for that version, rather than the main branch. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8b349bd6279f73558edf1290c0f371063d6106ce)
- The automatic update check can be toggled in the settings wheel. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fed136f0169fe8d4c10af45042a6759cd6f9c867)

### Development

- Running a development version— either locally through `pnpm build` or from a Pull Request, now displays this in the version info. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/35b283e9f5a9c2e462d9552348e33bccb9131e62)
- App window related functions have been moved to their own file, to debloat the over bloated `electron/main.ts` file. [[Commit]
  ](https://github.com/Fchat-Horizon/Horizon/commit/6bb95d95039d177ecfb0652f8b5ff942aaff84b6)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/135 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/173 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/192 from @FireUnderTheMountain
- https://github.com/Fchat-Horizon/Horizon/pull/198 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/201 from @FireUnderTheMountain
- https://github.com/Fchat-Horizon/Horizon/pull/204 from @FatCatClient

## [1.31.1] - 2025-05-25

### Added

- Support for setting an HTTP proxy. This can be found underneath the advanced settings when you sign in. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/fefe8821fcd3363a56f90b6abc9f710b4ddce625)
- Added `imgchest.com` as a High-Quality Portrait domain, and updated privacy/profile recommendations to mention it. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/50938a2407e6c4fb80ec301180a899bef5df0263)
- Added "Copy url" option to character gallery images. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/17624fb3f5d1cc594cf95187b434b6adc6222c65)
- New keyboard shortcuts: Use `Alt+Shift` + arrow keys to jump between channels/conversations with unread messages; use `Ctrl/Cmd+Shift+Alt` + arrow keys to jump between channels/conversations with mentions. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/42d57388454473c5e3e6459066bcb629b678d3b0)

### Fixed

- Fixed the Open Conversation and Join Channel buttons being draggable and messing up the Alt+Arrow keys order. Also fixed an issue where the Open Conversation modal would eat the conversation view. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ea982ddec8be589b0bed9dd0444c5ffef2a0c0da)
- Font Awesome icons have been updated to v6, and a missing icon for the "Show Ad log" option has been added. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/43ec2985fd43696350e53e1a27d19d42cf39621c)
  - The differences for existing icons are pretty marginal, but in general icons are now slightly more consistent with each other.
- Fixed the slash-command for setting your status (`/status busy`) being case sensitive [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9554511ff9cbf1395f4444696ab425ca8a05cc7d)
- Reverted a previous change that was causing issues with displaying the match result while searching for characters because of an event listener check. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/849e2ce7c9a516c0da4be6f7d3bcaa3af4315f18)
- Fixed a bug where empty character memos could be saved or displayed. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/56adec8d1e18458783694537f6809cb10d16b121)
  - Thank you @FireUnderTheMountain and the Frolic team!

### Changed

- When clicking the version info within Settings > Help, the current patch notes will now be shown according to the currently installed version. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/eae87e9ba6a62119634048804cbca52e0d88de9a)
- BBCode editor buttons are now all the same width. You can rest easy now knowing that the Help button isn't 6 pixels thinner than some of the others. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2d09cb944b1868dbdd5276bc4c970e09277d5d0b)

### Documentation and Non-user facing changes (for developers)

- Updated the README to consistently refer to "Horizon" instead of "Rising" where appropriate. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/99ba4f276ebf81ee003dece14ccd78a2134ac438)
- Updated the version bump script (`bump_version.sh`) with a tag-only mode and argument parsing. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d719dd7a97cdc70bf1427a515e4c8806b22c3c0d)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/177 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/176 from @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/175 from @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/136 from @BlueWildRose
  - This is their first PR! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/128 from @dupontcc
  - This is their first PR! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/156 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/142 from @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/147 from @freenutsxd
- https://github.com/Fchat-Horizon/Horizon/pull/178 from @FatCatClient

## [1.31.0] - 2025-05-09

> [!WARNING]
> This is a major update!
> Please, back up your logs.

### Added

- A new setting to notify you when a friend or bookmark logs in. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c5b401f59db98450ceede0818c9f85d74a95e737)
- The 'Smart Filter' automated reply message can now be customized. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3edab4956b0121cd711c1e67abb4d279bdfcd69d)
  - This also shuffles the related settings around, and hopefully explains the system a bit better.
- A new setting to display gender symbols next to character names. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1ae7b9cd2c634b481e83aaee5823627a06decb8c)
  - These symbols can (optionally) retain the original gendered name colour for characters using a custom colour.
- Automated update checks. The settings button on top-- or on Mac, a new one only visible when there's an update, will glow when a new version of Horizon is available for download. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b9189fe9f123dcd2d7a6d6c939e48d744401504b)
  - This also brings back and repurposes the old 3.0 beta channel setting, for checking if pre-release versions are available.

### Fixed

- Fixed icon position in the MacOS installer. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c73f0549033f53ba679a19cd3946b7e9ebaba1b8)
- Issues with event listeners being assigned twice. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c1e53c796df75960d34b0e8225e89e3c96a81ff0)
  - This should solve ads showing up more than once in the Recon tab and Ad History menu.
- Character-specific settings potentially being loaded before logging in. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/97e611734bdd0112596f8611e20bcd855e3c90ac)
  - This should fix showing not being able to view logs without logging in first.
- Fixed an issue where the bottom padding of the window would not readjust after maximizing the window (most noticeable by the chat input being cut off) .[[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/520226c026d73b5c9e1164e005150328f17a4a96)
- Fixed event listeners not being properly removed after logging out [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/be76897b0c9596c6663705cc457aadb69be0543d)
  - This should fix issues like Alt-↑ and Alt-↓ making you scroll through multiple conversations instead of only one after relogging.
- Fixed conversation list items not changing color in the Dracula theme when hovering over them. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/8a99eb47f3694ddb130aa94b30d37e6d1473b209)
- Fixed cases where conversations could be opened with a nameless character. This would (incorrectly) give a warning about corrupted logs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/05c763a8955f1113732139cda1a18f33907d7fc4)
  - This also fixes other cases where using slash-commands with an empty name could allow for weird things happening (like ignoring a nameless character).
- Fixed notifications on Windows being labelled by the app's ID instead of the app's name, and clicking a notification while the app is minimized should restore it properly now. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/782236d6574f7e1c3b9686ae71be4df4d1b77637)

### Changed

- Tool tips in the BBCode editor now reflect platform-specific (MacOS) shortcuts. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/40b2ffe)
- Names beyond a certain length are now truncated in the user list, to prevent the layout from breaking. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b828eb3172ca2f254bd45bec86beef4daf4e6378)
  - This should only affect extreme cases, where a name consists of over ±18 capital letters.
- Character status icons (Looking, Online, Busy, etc.) in the conversation list now match the ones in the user list. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/e0865a9a042ef07b96284898e8b109a6202877ce)
- On MacOS, the shortcut to open the developer tools window now matches the one used in Chrome and Safari on that platform (Command-Option-I). [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0614adee072d15a5cce46a56a6d0477dec0c9065)

### Non-user facing changes (for developers)

- Fixes the release artefacts directory not being ignored by Git and Prettier. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/b5eff723787c1aa9250ba0dbc8db84b1fda3c7f5)
- Removed an unnecessary `include` in `tsconfig.json` that potentially confused LSPs. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0d1926306bbef569a65da0b93d99d1fb25ed4cc5)
- The Prettier pre-commit hook now warns developers _before_ they make a commit, rather than after. [[Commit]](https://github.com/Fchat-Horizon/Horizon/pull/129/commits/f954d6ec685ea672300a2253553ae5c93d54b13d)
  - This behaviour can be ignored by using `git commit --no-verify [...]`
  - The Prettier format check is also part of the PR CI/CD pipeline now.

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/43 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/53 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/62 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/72 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/75 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/82 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/85 from @BootsieWootsie
  - This is her first PR! 🎉
- https://github.com/Fchat-Horizon/Horizon/pull/88 from @BootsieWootsie
- https://github.com/Fchat-Horizon/Horizon/pull/89 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/90 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/95 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/98 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/100 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/101 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/117 from @FireUnderTheMountain
- https://github.com/Fchat-Horizon/Horizon/pull/118 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/122 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/129 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/133/ from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/134/ from @astrayblackcat

## [1.30.3] - 2025-04-25

### Fixed

- Fixed issues with performance tanking when receiving lots of channel messages. If you were experiencing larger CPU loads or just slow responsiveness under 1.30.2, this should fix that. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/9ed4dc9a05eeac05acef5cb25ba8463362166adc)
  - Thanks @astrayblackcat for the fix, and @0lm for their very helpful reproduction steps!
- Fixed a typo and inconsistency with the app's copyright info. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/a225cf9483da28ed9f9a96c158536f3dc8ed79c7)

### Changed

- Removed a stray Rising reference in the automated smart filter message. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/c10a7a5639d68d51897247e0447e79c5cc48dfa7)

### Security

- Updated to Electron 35.2.0. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0c56349da45e6d380ba1085297bca8dd13d03644)

### Merged pull requests

- https://github.com/Fchat-Horizon/Horizon/pull/107 from @CodingWithAnxiety
- https://github.com/Fchat-Horizon/Horizon/pull/106 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/91 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/83 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/79 from @astrayblackcat
- https://github.com/Fchat-Horizon/Horizon/pull/63 from @FatCatClient
- https://github.com/Fchat-Horizon/Horizon/pull/42 from @FatCatClient

## [1.30.2] - 2025-04-20

### Fixed

- Channel tags spanning more than one line (#44)
- High quality avatars remaining as the tab icon after disconnecting (#46)
- Zoom in hotkey (Ctrl-+) not working as intended (#55)
- Restored Dracula theme colors to original values (#51)
- Multiple issues related to chat view component initialization (#66):
  - Notifications not showing up for the active conversation when window was minimized/out of focus
  - Saved ads in the ad editor not loading
  - Inability to reorder channels and conversations
  - Hotkey to switch between conversations (Alt-Up/Alt-Down) not working
  - Idle timer never starting
  - Font size settings not being initialized when connecting
- Fix ctrl-tab falling out of sync after dragging a tab (#74)
- Fix lack of shadows in black (and other) user names (#61)

### Changed

- Updated contributor information (#77)

## [1.30.1] - 2025-03-25

> [!WARNING]
> This is a major update!
> Please, back up your logs.

### Added

- GitHub Actions workflow for testing PR builds [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/1ed1e290ecf60d752bb010505455bb1c31f02c4c)
  - Allows testing builds from pull requests without creating a release
  - Adds comments to PRs with build status
- Updated electron [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3bb81989fe82cafd0baf8c7dedc87b4519fa07d6)
  - This should help wayland bugs on linux, including preformance issues. This also fixes some large security issues found within Rising
- Overhauled build system [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/db43135677cb8e5e57f51bb0ffb417834ccd4103)
- Deb, tar.gz linux builds [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/db43135677cb8e5e57f51bb0ffb417834ccd4103)
- Experimental arch linux builds (`pnpm build:linux:arch`) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/db43135677cb8e5e57f51bb0ffb417834ccd4103)
- MacOS builds have been melted together in a single, universal `dmg`, which should work on Intel and M1 based systems. [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d30700d09f0ae2fe3620005d05250b9ee82685fd)
- About page [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d30700d09f0ae2fe3620005d05250b9ee82685fd)
- Release artifacts now produce SHASUM256.txt file to verify file signatures [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4d57092007da6a70701cb309d7de4cd0f151efee)

### Changed

- Updated project dependencies [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/4eb416de00fe6c0de51883d193eb4a07b9b1732d)
- Refactored color functions and updated Sass dependencies [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/dfb964a33e57136604ff7f79f1210ff34929618f)
- Removed Changesets configuration [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/2c5045bf2205b28f17d1fa78794287a5bd83cc21)
- Code improvements through linting and style fixes [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/474a6b677e737e984d6d4a22fc762c57103929ce)

### Fixed

- Updated prepare script to use pnpm for Snyk protection [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/21ec93f995c58a9938a9a2967f7594dd4868afd1)
- Added pnpm-lock.yaml to prettier ignore [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/7c2c2e6b5c0233bb6e97df6b0b89aad8df1acf72)
- Fixed a bug the caused chat.ts to never load due to invalid URLs when updating electron past 27 [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/3bb81989fe82cafd0baf8c7dedc87b4519fa07d6)
- Fixed a bug where arm64 release artifacts were still building with x86_64 toolchains, causing them to not function. #15
- Fixed a documentation issue where download links were false in the readme #13 [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/bf8695283e53c28741c6eb893697a3f3d1a003ad) #18
  - Thank you @freenutsxd ♥
  - This was @freenutsxd first contribution~! ♥
- Several other stability improvements

### Changed

- Build system now uses electron-builder [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/d30700d09f0ae2fe3620005d05250b9ee82685fd)
- [CONTRIBUTING.md](/CONTRIBUTING.md) has been updated to reflect the new build system
- [Build scripts](/electron/release-scripts/) are now functionally more robust.

### Merged Pull Requests

- #25 User tab consistency improvements (from @FatCatClient) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/04f3513fe68f5dd6e51aaefa264efc0e798a99f8)
- #27 Improvements from @FireUnderTheMountain [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/0492fefea3a5fce46a5f539baf4e9bac7ad23e8f)
- #29 Dracula color theme fixes (from @FatCatClient) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/db7cf3e6b5dd2763b411537d5733eccccb5e1f3b)
- #32 Note silencer feature (from @FatCatClient) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/ca50d101557b52a21f21fbd75890c5f2febaf0f1)
- #33 Dark dimmed links fix (from @FatCatClient) [[Commit]](https://github.com/Fchat-Horizon/Horizon/commit/f25cfbf9dd016ad72b7528663ba721a3bd10b77a)

## [1.29.1] - 2025-03-02

### Added

- Custom character colors! [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/124ffbcaa8498d09a94323f1961eb173e5c5ab65)] [[Docs](https://fchat-horizon.github.io/docs/docs/features-overview.html#custom-character-colors-high-quality-portraits)]
- Proper documentation ([README.md](https://github.com/Fchat-Horizon/Horizon/blob/main/README.md), [CONTRIBUTING.md](https://github.com/Fchat-Horizon/Horizon/blob/main/CONTRIBUTING.md), etc..) [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/ec5b7deb2c2726bcf73ab25e6e24af8087b3ef38)]

### Fixed

- Fixed links opening in internal browser, and profileViewer being non-functional. [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/192dbdce989942334883f9145179e1df5633ba2a)]

### Changed

- Settings have more clear names and use a diffent icon to indicate new settings [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/21de3c1514146e7d5f9e7441fb986e5b74b96aac)]
- High quality portraits can now use the words 'Horizon Portrait' instead ('Rising Portrait' still works to maintain compatablity) [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/e7589d748edc736565147a4f2adb87244cf09977)]
- Build tools now use PNPM instead of Yarn [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/da6771bb95bee8e67f64f85e9243d761f7b44ad1)]
- Added changesets [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/49394bd0d0d5769d3ffa80442063be1dd3d4cc93)]

### Removed

- IOS build removed [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/41261d1ba7043eb7dfd5a1a6331dc604ff338814)]
- Webchat removed [[Commit](https://github.com/Fchat-Horizon/Horizon/commit/b894a180b9be31f68d1458aaa3c59f9c4470da89)]

[Unreleased]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.6...development
[2.5.6]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.5...v2.5.6
[2.5.5]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.4...v2.5.5
[2.5.4]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.3...v2.5.4
[2.5.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.2...v2.5.3
[2.5.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.1...v2.5.2
[2.5.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.0...v2.5.1
[2.5.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.0-beta.2...v2.5.0
[2.5.0-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.0-beta.1...v2.5.0-beta.2
[2.5.0-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.5.0-beta.0...v2.5.0-beta.1
[2.5.0-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.5...v2.5.0-beta.0
[2.4.5]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.4...v2.4.5
[2.4.4]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.3...v2.4.4
[2.4.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.2...v2.4.3
[2.4.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.2-beta.2...v2.4.2
[2.4.2-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.2-beta.1...v2.4.2-beta.2
[2.4.2-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.2-beta.0...v2.4.2-beta.1
[2.4.2-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.1...v2.4.2-beta.0
[2.4.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.0...v2.4.1
[2.4.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.0-beta.3...v2.4.0
[2.4.0-beta.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.0-beta.2...v2.4.0-beta.3
[2.4.0-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.0-beta.1...v2.4.0-beta.2
[2.4.0-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.4.0-beta.0...v2.4.0-beta.1
[2.4.0-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.3.3...v2.4.0-beta.0
[2.3.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.3.2...v2.3.3
[2.3.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.3.1...v2.3.2
[2.3.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.2-beta.2...v2.3.0
[2.2.2-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.2-beta.1...v2.2.2-beta.2
[2.2.2-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.2-beta.0...v2.2.2-beta.1
[2.2.2-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.1...v2.2.2-beta.0
[2.2.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.0-beta.3...v2.2.0
[2.2.0-beta.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.0-beta.2...v2.2.0-beta.3
[2.2.0-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.0-beta.1...v2.2.0-beta.2
[2.2.0-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.2.0-beta.0...v2.2.0-beta.1
[2.2.0-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.1.4...v2.2.0-beta.0
[2.1.4]: https://github.com/Fchat-Horizon/Horizon/compare/v2.1.3...v2.1.4
[2.1.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.1.2...v2.1.3
[2.1.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.3-beta.2...v2.1.0
[2.0.3-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.3-beta.1...v2.0.3-beta.2
[2.0.3-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.3-beta.0...v2.0.3-beta.1
[2.0.3-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.2...v2.0.3-beta.0
[2.0.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.0-beta.3...v2.0.0
[2.0.0-beta.3]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.0-beta.2...v2.0.0-beta.3
[2.0.0-beta.2]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.0-dev.0...v2.0.0-beta.2
[2.0.0-beta.1]: https://github.com/Fchat-Horizon/Horizon/compare/v2.0.0-beta.0...v2.0.0-beta.1
[2.0.0-beta.0]: https://github.com/Fchat-Horizon/Horizon/compare/v1.36.2...v2.0.0-beta.0
