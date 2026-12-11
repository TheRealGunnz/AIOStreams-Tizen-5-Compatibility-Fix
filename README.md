# AIOStreams for Samsung Tizen TVs

[AIOStreams](https://github.com/Viren070/AIOStreams) packaged as a Tizen web
application (`.wgt`) for Samsung smart TVs, with compatibility fixes for the
older Tizen web runtime. Tested on a Samsung TU7000 running Tizen 5.5
(Chromium 69). It should work on any Tizen 5.x/6.x TV that can run the same
web runtime.

`AIOStreams.wgt` is already signed and ready to install — no build step is
required. `source/` holds the complete unpacked contents of the package —
every file inside the `.wgt`, nothing hidden — for auditing or repackaging.

## Install on your TV

You need: the TV and one computer on the same network, plus the downloaded
`AIOStreams.wgt`.

### 1. Find the TV's IP address

On the TV: **Settings → General → Network → Network Status → IP Settings**.
Write down the IP (e.g. `192.168.1.50`).

### 2. Enable Developer Mode

1. Open the **Apps** panel on the TV.
2. Type `1 2 3 4 5` on the remote (or the on-screen number pad).
3. Set **Developer mode** to **On**.
4. Set **Host PC IP** to the IP address of the **computer** you will install
   from (check with `ipconfig getifaddr en0` on macOS, `ip addr` on Linux, or
   `ipconfig` on Windows).
5. Restart the TV — hold the power button until it fully reboots (this also
   confirms the IP you wrote down in step 1).

> If you use **TizenBrew**, note it requires Host PC IP `127.0.0.1`, which
> blocks installs from a computer. Set the Host PC IP to your computer's IP
> to install this package, then change it back afterwards.

### 3. Install the Tizen CLI tools

1. Download **Tizen Studio** (the CLI-only installer is enough) from
   https://developer.tizen.org/development/tizen-studio/download and install it.
2. The tools live at:
   - Linux/macOS: `~/tizen-studio/tools/ide/bin`
   - Windows: `C:\tizen-studio\tools\ide\bin`
3. Add that directory to your PATH or `cd` into it.

### 4. Connect and install

```sh
sdb connect <TV_IP>:26101
sdb devices                 # the TV should appear in the list
tizen install -n AIOStreams.wgt -t <TV_IP>:26101
```

If `sdb devices` shows nothing after connecting, run `sdb kill-server` and
connect again.

### 5. Launch and sign in

Open **AIOStreams** from the TV's app list. On first launch it asks for your
instance URL and credentials — enter them as you would in a browser.

## TV-specific notes baked into this build

- Chromium 69 polyfills and compatibility fixes (`static/js/polyfills.js`,
  `static/js/fixups.js`): no `aspect-ratio`, `dvh`/`svh` units,
  `:focus-visible`, `position: sticky`/`fixed`, or
  optional-chaining-dependent behavior.
- White icon treatment for action buttons, visible focus rings on cards and
  episode thumbnails, readable player controls over bright video.
- Live TV guide fills the viewport and scrolls correctly.
- Settings category nav stays visible while scrolling options.
- `unlimitedstorage` privilege plus a startup sweep that purges IndexedDB if
  it ever grows past a safe threshold, so cached artwork can never fill the
  app storage quota and crash the app.

## Repackaging (only if you change files in `source/`)

```sh
tizen package -t wgt -s <your-profile> -- source/
tizen install -n source/AIOStreams.wgt -t <TV_IP>:26101
```

You need a Tizen author certificate (Tizen Studio → Certificate Manager). A
locally generated Tizen author certificate is enough for developer-mode TVs.

---

Upstream project: [Viren070/AIOStreams](https://github.com/Viren070/AIOStreams).
This repo only contains the Tizen packaging and TV-compatibility layer.
