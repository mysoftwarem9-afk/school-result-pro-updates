SCHOOL RESULT PRO — GITHUB AUTO UPDATE BOOTSTRAP (V0.5.2)

Repository:
https://github.com/mysoftwarem9-afk/school-result-pro-updates

AUTO UPDATE CONFIGURATION
- electron-builder GitHub provider is configured for the public repository above.
- Installed app checks GitHub Releases through electron-updater.
- Release workflow: .github/workflows/release-windows.yml
- Push a version tag such as v0.5.2 after the project is committed to the repository.
- GitHub Actions builds the Windows NSIS installer and publishes the installer, latest.yml and blockmap files as a GitHub Release.
- Public release assets are required for unauthenticated update checks.

IMPORTANT
- This package is source/bootstrap, not a compiled Windows installer.
- It has not been uploaded to GitHub by this assistant; no GitHub account authorization is available in this chat.
- User must upload/commit the contents to the empty repository, or connect a GitHub integration.
- The first updater-enabled Windows installer must be installed manually once.
- Later releases can be installed from inside the app.
- Keep user data in Electron userData; never delete it during update/uninstall.
- Before first installation/update, take a separate backup of school-result-data.json.
- GitHub Actions Windows build and in-app update still need to run and be verified.

BUILD / RELEASE
1. Upload the contents of this package's repository root to:
   https://github.com/mysoftwarem9-afk/school-result-pro-updates
2. Commit to main.
3. Create and push tag v0.5.2 (or run the workflow manually after commit).
4. Confirm GitHub Actions succeeds and a public Release contains:
   - School-Result-Pro-0.5.2-Setup.exe
   - latest.yml
   - installer .blockmap
5. Install the generated Setup.exe once on Windows.
6. For each future release, increment package.json version, commit changes, push a vX.Y.Z tag. The workflow builds and publishes it.

TEST STATUS
- Package JSON parse validation and source syntax validation must be run before publishing.
- No Windows build or real updater installation has been performed in this environment.
