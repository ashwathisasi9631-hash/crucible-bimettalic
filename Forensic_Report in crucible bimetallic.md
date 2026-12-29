# GDFO — Global Digital Forensics & Observation (Global System Observation)

## 1. Executive Summary & Metadata
- **Scope:** Global System Observation (`GLOBAL`)
- **Report Version:** v2 | **Evidence Watermark:** `7c20958ba84cd8cd`
- **Generated (UTC):** 2026-12-29T10:07:35.036298+00:00
- **Generated (IST):** 2026-12-29 15:37:35 IST

## 2. Monitoring Sessions
- **Availability:** EVIDENCE AVAILABLE
| Session ID | State | Start IST | Stop IST | Active Duration |
| :--- | :--- | :--- | :--- | :--- |
| SES-549B48C9E6 | STOPPED (COMPLETED) | 2026-12-29 12:44:34 IST | 2026-12-29 15:37:23 IST | 10368.3s |

## 3. System-Wide Keyboard Analytics
- **Availability:** EVIDENCE AVAILABLE | **Total Key Presses:** 3674 | **Distinct Keys:** 45 | **Auto-Repeat Ignored:** 1819
- **Avg Window Speed:** 102.79 keys/min | **Active Typing Speed (Weighted):** 142.97 keys/min | **Session Average Speed:** 21.26 keys/min
### Keyboard Section Breakdown
| Section | Count |
| :--- | :--- |
| FUNCTION | 0 |
| MAIN_TYPING | 3423 |
| NAVIGATION | 0 |
| ARROWS | 239 |
| NUMPAD | 0 |
| MODIFIER | 12 |
| UNKNOWN | 0 |

### Individual Key Statistics
| Key | Count |
| :--- | :--- |
| E | 538 |
| SPACE | 393 |
| T | 247 |
| A | 237 |
| R | 170 |
| I | 168 |
| S | 167 |
| L | 150 |
| C | 137 |
| BACKSPACE | 130 |
| N | 130 |
| UP | 104 |
| O | 101 |
| H | 95 |
| D | 91 |
| P | 89 |
| M | 84 |
| RIGHT | 83 |
| K | 68 |
| U | 65 |
| W | 56 |
| G | 51 |
| B | 48 |
| LEFT | 47 |
| V | 41 |
| Y | 35 |
| ENTER | 29 |
| , | 27 |
| F | 24 |
| CAPS | 12 |
| . | 10 |
| LCTRL | 8 |
| J | 6 |
| DOWN | 5 |
| X | 5 |
| LSHIFT | 4 |
| - | 3 |
| 2 | 3 |
| Q | 3 |
| \ | 3 |
| 1 | 3 |
| 5 | 1 |
| ; | 1 |
| 3 | 1 |
| ] | 1 |

### Function Layer Analytics
- Physical Fn key: PRESENT — NOT DETECTABLE
- Reason: Hardware firmware does not expose Fn events to Windows.

## 4. Shortcut Statistics
| Shortcut | Count |
| :--- | :--- |
| REFRESH | 6 |
| PASTE | 1 |

## 5. Foreground Application Activity
- **Availability:** EVIDENCE AVAILABLE
| Application | Intervals | First Start UTC | Duration | Key Presses | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Antigravity IDE.exe | 21 | 2026-12-29T07:14:53.232737+00:00 | 5647.5s | 2976 | VERIFIED |
| msedge.exe | 12 | 2026-12-29T07:26:49.448532+00:00 | 1083.4s | 651 | VERIFIED |
| chrome.exe | 7 | 2026-12-29T07:17:13.804205+00:00 | 235.9s | 47 | VERIFIED |
| GDFO.exe | 5 | 2026-12-29T07:14:34.912520+00:00 | 70.2s | 0 | VERIFIED |
| explorer.exe | 17 | 2026-12-29T07:14:39.007529+00:00 | 3149.7s | 0 | VERIFIED |
| SearchHost.exe | 7 | 2026-12-29T07:14:47.148942+00:00 | 155.5s | 0 | VERIFIED |
| ShellHost.exe | 3 | 2026-12-29T08:28:49.172127+00:00 | 17.2s | 0 | VERIFIED |
| ShellExperienceHost.exe | 1 | 2026-12-29T09:07:05.991867+00:00 | 1.0s | 0 | VERIFIED |

## 6. Application-Wise Keyboard Summary
- **Tracked Applications:** 3
| Application | Key Presses |
| :--- | :--- |
| Antigravity IDE.exe | 2976 |
| msedge.exe | 651 |
| chrome.exe | 47 |

## 7. Forensic Timeline
| UTC | IST | Source | Type | Confidence | Summary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-29T07:14:34.861320+00:00 | 2026-12-29 12:44:34 IST | SessionManager | SESSION_START | VERIFIED | Started development session SES-549B48C9E6. |
| 2026-12-29T07:14:34.861320+00:00 | 2026-12-29 12:44:34 IST | LiveMonitor | MONITORING_START | VERIFIED | Monitoring activated for session SES-549B48C9E6. |
| 2026-12-29T07:14:34.861320+00:00 | 2026-12-29 12:44:34 IST | KeyboardAnalytics | KEYBOARD_TRACKING_STARTED | VERIFIED | SYSTEM-WIDE KEYBOARD TRACKING ACTIVE |
| 2026-12-29T07:14:34.926743+00:00 | 2026-12-29 12:44:34 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused GDFO.exe (attribution=ASSIGNED) |
| 2026-12-29T07:14:39.007529+00:00 | 2026-12-29 12:44:39 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused explorer.exe (attribution=ASSIGNED) |
| 2026-12-29T07:14:47.148942+00:00 | 2026-12-29 12:44:47 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused SearchHost.exe (attribution=ASSIGNED) |
| 2026-12-29T07:14:50.203679+00:00 | 2026-12-29 12:44:50 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused explorer.exe (attribution=ASSIGNED) |
| 2026-12-29T07:14:53.549481+00:00 | 2026-12-29 12:44:53 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused Antigravity IDE.exe (attribution=ASSIGNED) |
| 2026-12-29T07:15:20.902289+00:00 | 2026-12-29 12:45:20 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:15:25.985089+00:00 | 2026-12-29 12:45:25 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:15:31.061727+00:00 | 2026-12-29 12:45:31 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:15:36.137022+00:00 | 2026-12-29 12:45:36 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 11 keys for Antigravity IDE.exe |
| 2026-12-29T07:15:41.225700+00:00 | 2026-12-29 12:45:41 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:15:56.511560+00:00 | 2026-12-29 12:45:56 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:16:01.603620+00:00 | 2026-12-29 12:46:01 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:16:06.678007+00:00 | 2026-12-29 12:46:06 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 10 keys for Antigravity IDE.exe |
| 2026-12-29T07:16:11.786403+00:00 | 2026-12-29 12:46:11 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:16:52.441747+00:00 | 2026-12-29 12:46:52 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 4 keys for Antigravity IDE.exe |
| 2026-12-29T07:16:57.528336+00:00 | 2026-12-29 12:46:57 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 7 keys for Antigravity IDE.exe |
| 2026-12-29T07:17:02.626493+00:00 | 2026-12-29 12:47:02 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:17:11.777809+00:00 | 2026-12-29 12:47:11 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused SearchHost.exe (attribution=ASSIGNED) |
| 2026-12-29T07:17:13.822285+00:00 | 2026-12-29 12:47:13 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused chrome.exe (attribution=ASSIGNED) |
| 2026-12-29T07:17:28.046936+00:00 | 2026-12-29 12:47:28 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for chrome.exe |
| 2026-12-29T07:17:33.151052+00:00 | 2026-12-29 12:47:33 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 10 keys for chrome.exe |
| 2026-12-29T07:17:38.239379+00:00 | 2026-12-29 12:47:38 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 4 keys for chrome.exe |
| 2026-12-29T07:17:43.363915+00:00 | 2026-12-29 12:47:43 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 12 keys for chrome.exe |
| 2026-12-29T07:17:48.437027+00:00 | 2026-12-29 12:47:48 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for chrome.exe |
| 2026-12-29T07:17:59.916535+00:00 | 2026-12-29 12:47:59 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused Antigravity IDE.exe (attribution=ASSIGNED) |
| 2026-12-29T07:18:03.977473+00:00 | 2026-12-29 12:48:03 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:19.275359+00:00 | 2026-12-29 12:48:19 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:24.371117+00:00 | 2026-12-29 12:48:24 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:29.456204+00:00 | 2026-12-29 12:48:29 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:34.548700+00:00 | 2026-12-29 12:48:34 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:39.649241+00:00 | 2026-12-29 12:48:39 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:44.746919+00:00 | 2026-12-29 12:48:44 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:49.833169+00:00 | 2026-12-29 12:48:49 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:18:54.916292+00:00 | 2026-12-29 12:48:54 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:00.019956+00:00 | 2026-12-29 12:49:00 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:05.095248+00:00 | 2026-12-29 12:49:05 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:10.234839+00:00 | 2026-12-29 12:49:10 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 12 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:15.308263+00:00 | 2026-12-29 12:49:15 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:20.389741+00:00 | 2026-12-29 12:49:20 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 10 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:40.745837+00:00 | 2026-12-29 12:49:40 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:19:45.830282+00:00 | 2026-12-29 12:49:45 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:20:51.902861+00:00 | 2026-12-29 12:50:51 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 4 keys for Antigravity IDE.exe |
| 2026-12-29T07:20:56.999012+00:00 | 2026-12-29 12:50:56 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:02.148745+00:00 | 2026-12-29 12:51:02 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 7 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:07.241965+00:00 | 2026-12-29 12:51:07 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:32.692114+00:00 | 2026-12-29 12:51:32 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:37.788793+00:00 | 2026-12-29 12:51:37 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 5 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:53.117019+00:00 | 2026-12-29 12:51:53 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:21:58.210231+00:00 | 2026-12-29 12:51:58 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:22:33.777776+00:00 | 2026-12-29 12:52:33 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:22:38.881708+00:00 | 2026-12-29 12:52:38 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:22:44.000537+00:00 | 2026-12-29 12:52:44 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:25:02.264469+00:00 | 2026-12-29 12:55:02 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused explorer.exe (attribution=ASSIGNED) |
| 2026-12-29T07:25:04.313435+00:00 | 2026-12-29 12:55:04 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused chrome.exe (attribution=ASSIGNED) |
| 2026-12-29T07:26:23.990727+00:00 | 2026-12-29 12:56:23 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused Antigravity IDE.exe (attribution=ASSIGNED) |
| 2026-12-29T07:26:49.481571+00:00 | 2026-12-29 12:56:49 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused msedge.exe (attribution=ASSIGNED) |
| 2026-12-29T07:26:58.594341+00:00 | 2026-12-29 12:56:58 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for msedge.exe |
| 2026-12-29T07:27:03.690913+00:00 | 2026-12-29 12:57:03 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for msedge.exe |
| 2026-12-29T07:27:08.767168+00:00 | 2026-12-29 12:57:08 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 7 keys for msedge.exe |
| 2026-12-29T07:27:22.217808+00:00 | 2026-12-29 12:57:22 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused Antigravity IDE.exe (attribution=ASSIGNED) |
| 2026-12-29T07:27:34.361124+00:00 | 2026-12-29 12:57:34 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 11 keys for Antigravity IDE.exe |
| 2026-12-29T07:27:39.464534+00:00 | 2026-12-29 12:57:39 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 14 keys for Antigravity IDE.exe |
| 2026-12-29T07:27:44.560230+00:00 | 2026-12-29 12:57:44 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:27:49.650215+00:00 | 2026-12-29 12:57:49 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:27:54.741629+00:00 | 2026-12-29 12:57:54 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:27:59.827948+00:00 | 2026-12-29 12:57:59 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 10 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:04.912923+00:00 | 2026-12-29 12:58:04 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 7 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:10.011797+00:00 | 2026-12-29 12:58:10 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 4 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:25.338284+00:00 | 2026-12-29 12:58:25 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 1 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:30.436555+00:00 | 2026-12-29 12:58:30 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:35.542853+00:00 | 2026-12-29 12:58:35 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 2 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:40.634847+00:00 | 2026-12-29 12:58:40 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 6 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:45.730287+00:00 | 2026-12-29 12:58:45 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 11 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:50.838903+00:00 | 2026-12-29 12:58:50 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 9 keys for Antigravity IDE.exe |
| 2026-12-29T07:28:55.976047+00:00 | 2026-12-29 12:58:55 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 8 keys for Antigravity IDE.exe |
| 2026-12-29T07:29:01.071034+00:00 | 2026-12-29 12:59:01 IST | KeyboardAnalytics | KEYBOARD_WINDOW_FLUSHED | VERIFIED | Flushed 3 keys for Antigravity IDE.exe |
| 2026-12-29T07:31:29.526573+00:00 | 2026-12-29 13:01:29 IST | AppMonitor | APP_FOCUSED | VERIFIED | Focused explorer.exe (attribution=ASSIGNED) |

### Application Discovery & Authorization History
- **Registered Applications:** 116
- **Authorization Audit Events:** 30

## 8. External Keylogger Log Source
- **Path:** `C:\Users\ASHWATHI\AppData\Local\GDFO\log.txt`
- **Status:** AVAILABLE | **Size:** 14091 B | **Lines:** 26 | **Chars:** 14091
- **SHA-256:** `c3243a0c1aa8f76760421c188e4d211581745b600ba0fbab41fa095c4c6f1c13` | **Modified (UTC):** 2026-12-29T10:04:07Z
### Special Key Tokens
| Token | Count |
| :--- | :--- |
| LEFT | 503 |
| UP | 301 |
| RIGHT | 220 |
| BACKSPACE | 157 |
| cntrl+R | 6 |
| DOWN | 5 |
| cntrl+V | 1 |

### Reconstructed Typed Text (Backspaces Applied)
```text
crucible bimetallic
crucible bimetallic
git --version
crucible bimetalliccrucible bimettalic[cntrl+V]
create a 2D HTML5 canvas,CSS, and javascript using name crucible bimetallic,set up with create a foundry smelting hall environment
[UP][RIGHT][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP]awdddwddesing a game with foundry background ,slag areas,bimettalic mechanisms, circuit latches and control levels
[cntrl+R] create a playable character with movementnanimations aiiow the player to move left,right,jump,and intract with objects
[cntrl+R]implement keyboard controls using arrow keysor WASD.add mouse intraction wherever required
[cntrl+R]create a molten slag bimetallic mechanis,m .the player must interact with and bend thermal strings to activate the mechanisms
[RIGHT]sddaaaaaaaaaaadwwwwdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][UP][UP][RIGHT][UP][DOWN][DOWN][DOWN][DOWN][LEFT][LEFT][RIGHT]eeeeeeeeeeeeeeeeee[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeaaddddkkkkpppappprr[RIGHT]rrr[RIGHT]eeeeeeeeeeeeeeeeeeeeeeeeee[RIGHT]e[RIGHT][RIGHT]pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeeeeeeeeeeeeeeeeeaaaaddddddddddkkkkkkkdkkkkkkkkkkkkkkkeeeeeekkkeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]pppppprrrppp[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]eepppppkkkkepppppaaaaaaaaaaaaaaaaaaaaaeeeeeeeeee[RIGHT][RIGHT]eeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]pppeppepepppppppppppppppppppppkkimplement thermal strips to respond to heat .allow the stripnto bend when the correct intractions is performed
create a neat monitory system ,cirdcuit latches must actively when the thermal strips reach their exact required heat thresolds
add circuit latches that respect to the bimetallic mechanisms show clear ,visual feedpack when a latch is succesfully activate
[RIGHT][LEFT][RIGHT]eee[RIGHT][RIGHT][RIGHT]eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]ppppppppppppppppppppepepepepepkkcreate a motion slag areas with animated glowing effects .add cooling slag crusts that the player must avoid
implement the collisions detectuon between the player platforms,thermal strips,circuit catches and dangerous slag acces
create a risking water system ,water levels should increase challenges for the player
[RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][UP][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]aaaaaaaaaaaaaaaaaaaaaa[DOWN][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP]wwwwwwww[UP][UP][UP][UP][UP][UP]wwww[UP][RIGHT][UP][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeee[RIGHT][RIGHT]ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eee[RIGHT][RIGHT]eeeeeekkkk[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]eee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]eeeeeeeeee[LEFT][LEFT][LEFT][LEFT][LEFT]eeee[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]rr[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]pppppppppppppppppppppppppppppppppppppkkkkkppppppppppkkkke[LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT]eeeeeeeeeeeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]eeeeeeeeeekkkkk[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppadd lover control levers that become submerged as the water crisids 
s.the player activates them before the inaccesible
implement a ten second timing system ,every ten seconds increase the water level and uptate the accecipility of lover controls levels
level 1 as a guided stactes stages .include a calm fountry area where the player learns to operate the moltern slag bimettalic mechanisms
add level 1 -objective the player must succesfully activate the required circuit latches while avoiding the working slag crisis
level 2  complex dual target challenge includes spil lanes ,multipl3e bimetallic mechanics rising the 
water and lower controls levels



[cntrl+R][cntrl+R]increase the difficulty with tighter timing reuired the player to activate boyh circuit targrets at their exact heat threasold while manage the rising water
[RIGHT]eeeaaa[RIGHT][RIGHT]a[RIGHT][RIGHT]aaa[RIGHT][RIGHT][RIGHT][RIGHT]kkkkkkkkkkkkkkkk[RIGHT][RIGHT][LEFT]eeeeeeeee[RIGHT][RIGHT][RIGHT][RIGHT]pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp[RIGHT][UP][RIGHT][RIGHT][UP][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][LEFT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][RIGHT][LEFT][RIGHT][RIGHT][UP][LEFT][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][RIGHT][UP][UP][UP][UP][RIGHT][UP][UP][UP][UP][UP][LEFT][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP][UP]ewwwww[UP][UP][UP][UP][LEFT][RIGHT][UP][UP][UP][UP][UP][UP][UP][UP][RIGHT][UP][RIGHT][RIGHT][RIGHT][RIGHT][LEFT][UP][RIGHT][UP][UP][UP][LEFT][UP][UP][LEFT][UP][UP][RIGHT][UP][UP][UP][UP][UP][UP]eeeeeee[RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT][RIGHT]ee[LEFT]eeeeeeeeeeeeee[RIGHT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][RIGHT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][LEFT][RIGHT][LEFT][LEFT][LEFT][RIGHT]eeadd a HUD display the current levels ,heat status ,circuite latch status,water level  times and players progress ,display the clear succes and warning messages 
[cntrl+R]crecreate curb and iise status .loses when the game objectives can no longer be complicated add an instant restart option
test the game run and check all featuresbis available start button to start the game change level using button show some changes to enter next level like any button fix the bug, improve animation after finish the gamr set vivtory button,and the restart button,menu.settings ,gameplay instructions

```

### Log Preview
```text
 [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] crucible bimetallic
 [BACKSPACE] cruciblr [BACKSPACE] e bimetallic
git --version
crucible bimetalliccrucible bimettalic [cntrl+V] 
create a 2D HTML5 canvas,CSS, am [BACKSPACE] nd javascript using name crucible bimetallic,set uo [BACKSPACE] p with create a foundry smelting hall environment
 [UP]  [RIGHT]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP] awdddwddesing a d [BACKSPACE] game with foundry backgroung [BACKSPACE] d ,slag areas,bimettalic mechanisms, circuit latches and control levels
 [cntrl+R]  create a playable character with movementnanimations, [BACKSPACE]  aiiow the player to move left. [BACKSPACE] ,right,jump,and intract with obl [BACKSPACE] jects
 [cntrl+R] implement keyboard controls using arow  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] row keysor w [BACKSPACE] WASD.add mouse intraction whera [BACKSPACE] ever required
 [cntrl+R] create a molteb [BACKSPACE] n slaf [BACKSPACE] gb [BACKSPACE]  bimetallic mechanis,\\ [BACKSPACE]  [BACKSPACE] n [BACKSPACE] m .the player must interact with the  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] and bend thermal strings to activate the mechanisms
 [RIGHT] sddaaaaaaaaaaadwwwwdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [UP]  [UP]  [RIGHT]  [UP]  [DOWN]  [DOWN]  [DOWN]  [DOWN]  [LEFT]  [LEFT]  [RIGHT] eeeeeeeeeeeeeeeeee [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeaaddddkkkkpppappprr [RIGHT] rrr [RIGHT] eeeeeeeeeeeeeeeeeeeeeeeeee [RIGHT] e [RIGHT]  [RIGHT] pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeeeeeeeeeeeeeeeeeaaaaddddddddddkkkkkkkdkkkkkkkkkkkkkkkeeeeeekkkeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] pppppprrrppp [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] eepppppkkkkepppppaaaaaaaaaaaaaaaaaaaaaeeeeeeeeee [RIGHT]  [RIGHT] eeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] pppeppepepppppppppppppppppppppkkimplement thermal strips to respond to heat .allow the stripnto bend when the correct intrs [BACKSPACE] actions is fer [BACKSPACE]  [BACKSPACE]  [BACKSPACE] performed
create a neat monitory system . [BACKSPACE] ,cirdcuit latches must actively when the thermal stri [BACKSPACE] ips reach their exact required heat thresi [BACKSPACE] olds
add circuit latches that respecr [BACKSPACE] t to the bimetallic mechanics  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] smss [BACKSPACE]  show clear ,visual feedpack when a latch is succesfully actin [BACKSPACE] vate
 [RIGHT]  [LEFT]  [RIGHT] eee [RIGHT]  [RIGHT]  [RIGHT] eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] ppppppppppppppppppppepepepepepkkcreate a motion slag areas wiy [BACKSPACE] th animated glowing effects .add cooling slag crusts ths [BACKSPACE] atb  [BACKSPACE]  [BACKSPACE]  life  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] the player must avoid
implement the collisions detecto [BACKSPACE] uon between the player platforms,thermal strips,circuit catcha [BACKSPACE] ees [BACKSPACE]  [BACKSPACE] s and dangerous sky [BACKSPACE]  [BACKSPACE] lag acces
create a risking water systen [BACKSPACE] m ,water levels should increasw [BACKSPACE] e ck [BACKSPACE] hallenges for the player
 [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] aaaaaaaaaaaaaaaaaaaaaa [DOWN]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP] wwwwwwww [UP]  [UP]  [UP]  [UP]  [UP]  [UP] wwww [UP]  [RIGHT]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeee [RIGHT]  [RIGHT] ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eee [RIGHT]  [RIGHT] eeeeeekkkk [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] eee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] eeeeeeeeee [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeee [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] rr [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] pppppppppppppppppppppppppppppppppppppkkkkkppppppppppkkkke [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT] eeeeeeeeeeeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] eeeeeeeeeekkkkk [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppadd lover com [BACKSPACE] ntrol levers that become submerged as the water crisids 
 [BACKSPACE]  [BACKSPACE]  [BACKSPACE] s.the player activates them before the increasable [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] accesible
implement a ten second timing systen [BACKSPACE] m ,every ten seconda [BACKSPACE] s increase the water level and uptate the accecipility ofm  [BACKSPACE]  [BACKSPACE]  lover conto [BACKSPACE] rols leve; [BACKSPACE] ls
level 1 as a guided stactes stages .include a cALM FOUNDRYB [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] al, [BACKSPACE] m fountry ares [BACKSPACE] a e [BACKSPACE] where the player learns to operate the moltern slag bimettaliv [BACKSPACE] c mechanisms
ADD LEVEL 1 OBL\\ [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] add level 2 [BACKSPACE] 1 -objective the player must succesfully activate the required circuit latches while avoiding the working slag crisis
level 2  complex dual target cj [BACKSPACE] hallenge includes spil lanes ,multipl3e bimetallic mechanics rising the 
waterb  [BACKSPACE]  [BACKSPACE]  and lower controls levels
 [cntrl+R]  [cntrl+R] increase the difficulty with tightr [BACKSPACE] er to [BACKSPACE] iming reuired the playerr [BACKSPACE]  to activate n [BACKSPACE] boyh circuit targr\\ [BACKSPACE]  [BACKSPACE] ets at their exact heat threasold while manage the rising water
 [RIGHT] eeeaaa [RIGHT]  [RIGHT] a [RIGHT]  [RIGHT] aaa [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] kkkkkkkkkkkkkkkk [RIGHT]  [RIGHT]  [LEFT] eeeeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp [RIGHT]  [UP]  [RIGHT]  [RIGHT]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [LEFT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [RIGHT]  [LEFT]  [RIGHT]  [RIGHT]  [UP]  [LEFT]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [LEFT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP] ewwwww [UP]  [UP]  [UP]  [UP]  [LEFT]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP]  [RIGHT]  [UP]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [LEFT]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [LEFT]  [UP]  [UP]  [LEFT]  [UP]  [UP]  [RIGHT]  [UP]  [UP]  [UP]  [UP]  [UP]  [UP] eeeeeee [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT]  [RIGHT] ee [LEFT] eeeeeeeeeeeeee [RIGHT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [RIGHT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [LEFT]  [RIGHT]  [LEFT]  [LEFT]  [LEFT]  [RIGHT] eeadd a HUD display the current leb [BACKSPACE] vels ,heat status ,circuite latch state [BACKSPACE] us,water level  times and players progress ,display the clear succes and warning messages 
 [cntrl+R] crecreateb [BACKSPACE]  curb and iise status .loses whene  [BACKSPACE]  [BACKSPACE]  the game objectives can no longer be complicated add an instsnt  [BACKSPACE]  [BACKSPACE]  [BACKSPACE]  [BACKSPACE] ant restart option
test the game run and check all featuresbis available start bi [BACKSPACE] utton to start thr [BACKSPACE] e game change level using buttom] [BACKSPACE]  [BACKSPACE] n show some changes to enter next level like any button fix the bug, improvr [BACKSPACE] e animation after finish the gamr set vivti [BACKSPACE] ory button,and the restart button,menu.settings ,gameplay instructions
```
