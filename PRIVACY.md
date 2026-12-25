# AniLens privacy policy

This policy covers the AniLens 3.0 and 3.0.1 Chrome extension.

## What happens when you use AniLens

AniLens enhances video in your browser. You choose which sites to enable from the extension popup or with the keyboard shortcut. AniLens reads the current site address to look up that site's preferences. It can resume processing automatically when you revisit an enabled site.

On enabled sites, the extension looks for video players, including players in embedded frames. It reads playback state, dimensions and media source information to select a video. It processes frames on your device and draws the enhanced picture over the player. When you select audio delay, AniLens can route playback audio through the browser's audio processing tools to keep sound and picture in sync.

The extension does not send video frames, audio, browsing history, page content, settings or diagnostics to the developer or an analytics service. The models, scripts and WebAssembly used for enhancement come with the extension. AniLens has no advertising or analytics SDK. Your browser still communicates with websites and their media providers to load or reload videos. Those services receive the requests and handle them under their own privacy policies.

## What stays on your device

- **Saved preferences.** AniLens uses `chrome.storage.local` for global settings and site profiles keyed by hostname. Profiles can show which sites you configured, the processing mode and whether AniLens is enabled there. Settings migration can also save a backup of earlier settings and markers recording completed migrations. These records persist until reset or removal of the extension.
- **Session information.** AniLens uses `chrome.storage.session` for tab, frame and document identifiers, page and media origins, player details, performance measurements, errors, active settings and temporary network rule identifiers. This lets the background service resume its work. Chrome clears this memory when the browser restarts or the extension is disabled, reloaded or updated.
- **Diagnostics.** Diagnostics remain local. If you choose to copy diagnostics in the popup's advanced settings, AniLens writes a report about the active frame to your clipboard. The report can contain site and media origins, technical identifiers, playback information, GPU details, performance figures and errors. Review the report before sharing it with anyone.

To clear saved preferences and the migration backup, open the popup, expand the advanced settings and confirm the data reset. Restart Chrome to clear any remaining session information. Resetting extension data does not erase information you already copied or shared.

## Website access and browser permissions

AniLens requests the following permissions in its installation package.

- `activeTab` gives AniLens access to the tab where you invoke it.
- `scripting` lets it run the included video detector and rendering code in the page and its frames.
- `storage` saves preferences and session information on your device.
- `http://*/*` and `https://*/*` cover all HTTP and HTTPS websites, including sites that host embedded players or video files. You can manage site access in Chrome's extension settings.
- `declarativeNetRequestWithHostAccess` lets AniLens apply temporary browser rules to change request and response headers for cross-origin playback. With the automatic media access setting enabled, these rules can apply as soon as a site is enabled or revisited.

The rules match a tab and the page or player domain that started the request. They cover media requests and some requests made by scripts (XHR and fetch). They can remove the Origin header for media and change which responses the page can read. Some rules cover all destinations for that initiator, so requests unrelated to the selected video may also be affected.

Version 3.0.0 can change response headers on XHR and fetch requests regardless of the path. Starting in 3.0.1, the XHR and fetch rules match only GET and HEAD requests with file paths ending in common streaming playlist or media extensions. These rules do not grant access to credentialed responses. Websites still control what requests they send.

You can switch off automatic media access in the advanced settings. You can also disable AniLens for the site or close the tab to remove its temporary rules.

## Contact

For privacy questions, email [awdashack@gmail.com](mailto:awdashack@gmail.com).
