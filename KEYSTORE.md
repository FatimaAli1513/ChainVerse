# ChainVerse Android Keystore Credentials

> **Warning:** Keep this file private. Do not commit it to version control or share it publicly.

## Keystore Details

| Field | Value |
|-------|-------|
| **Keystore File** | `chainverse-release.keystore` (project root) |
| **Keystore Password** | `ChainVerse@2026!` |
| **Key Alias** | `chainverse-release` |
| **Key Password** | `ChainVerse@2026!` |
| **Key Algorithm** | RSA 2048 |
| **Validity** | 10,000 days |

## Gradle Configuration

Release builds are configured in `android/app/build.gradle` to use only:

- **Keystore:** `chainverse-release.keystore` (project root)
- **Signing config:** `signingConfigs.release`

Debug builds still use the local debug keystore for development only.
