# Releasing Kashif

Releases are automatic and signed. A person decides *when* to release; GitHub Actions does the rest
(`.github/workflows/release.yml`).

## Making a release

1. On a new branch, rename `## Unreleased` in `CHANGELOG.md` to the new version, with the date:
   `## 0.15.0 — 2027-01-10`.
2. Run `node scripts/release.js 0.15.0`. It sets the version everywhere it lives (`VERSION`, the engine, the npm
   package, the offline cache name, the Android app) and updates the README figures from the test messages.
3. Run `npm test`, then open a pull request and merge it.

When the change to `VERSION` reaches `main`, the release workflow:

- runs the tests and the type check again on that commit;
- builds the release files: the website as a zip (to host Kashif yourself), the engine as one file
  (`kashif-X.Y.Z.js`), the npm package (`kashif-scam-check-X.Y.Z.tgz`), and a signed Android app if its key is set;
- **signs** every file with Sigstore and records how it was built (GitHub artifact attestations);
- creates the tag `vX.Y.Z` and the GitHub release, with that version's changelog section as its notes;
- publishes the same package file to npm, with npm's provenance, if the `NPM_TOKEN` secret is set.

If the version is already tagged, nothing happens, so merging other changes to `VERSION` is safe.

## Checking a release

Anyone can check that a file really came from this repository's release workflow, unchanged:

```sh
gh attestation verify kashif-0.15.0.js --repo jssrom/kashif
sha256sum --check SHA256SUMS.txt
```

The signature has no private key behind it that could leak: it is issued to the workflow run itself and names the
repository, workflow and commit. The signed record is also attached to each release as `kashif-X.Y.Z.sigstore.json`.

On npm, the package page shows a "Provenance" badge linking back to the commit and the workflow run.

## One-time setup (repository owner)

### npm

1. Create an npm account (or sign in) and an **automation** access token: npmjs.com → Access Tokens → Generate New
   Token → Granular, with publish rights for `kashif-scam-check`.
2. In GitHub: Settings → Secrets and variables → Actions → New repository secret: `NPM_TOKEN`.

To publish under your own name instead, change `"name"` in `package.json` to `@your-npm-name/kashif` before the
first release. Without the secret, releases still happen; only the npm step is skipped.

### Android app signing (optional)

The release includes a signed Android app only when these four secrets are set. Keep the key file and its passwords
somewhere safe: Google Play only accepts updates signed with the same key.

```sh
keytool -genkeypair -v -keystore kashif.jks -alias kashif -keyalg RSA -keysize 4096 -validity 10000
base64 -w0 kashif.jks      # copy the output into the ANDROID_KEYSTORE_BASE64 secret
```

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | The key file, base64-encoded |
| `ANDROID_KEYSTORE_PASSWORD` | The key file's password |
| `ANDROID_KEY_ALIAS` | `kashif` (the alias above) |
| `ANDROID_KEY_PASSWORD` | The key's password |

Test builds for every change keep coming from `.github/workflows/android.yml` (the `android-test` release), unsigned.

## Tagging an older release

A version that was released without a tag (0.14.1, from commit `5baa416`) can be tagged from the Actions tab:
**release → Run workflow**, with the version and the commit. It creates the tag and the release notes only (no
files), and only for a commit that is part of `main`.
