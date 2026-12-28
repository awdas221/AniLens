# AniLens privacy policy

This policy covers the AniLens Chrome extension, including 3.1.5 and earlier 3.0 releases. Updated 28 December 2026.

AniLens SR runs locally using weights bundled with the extension. If you allow automatic SR quality reduction, the extension uses recent frame timings and processing delays on your device to select a preset. That preference is saved with the site profile. The Balanced and Quality presets can examine a small sample of pixel differences on the GPU to detect how colour was encoded. When you enable stabilization, AniLens keeps one previous enhanced frame in temporary GPU memory to reduce flicker. Quality can also estimate small local displacements. The temporary motion data stays on the GPU. This setting is also saved with the site profile. Neither feature saves video frames to browser storage or uploads them.

The optional Details control displays two small areas from the current video in the extension popup. They stay in memory on this device. The extension does not save these images to disk or use them for training. Image generation during development is independent of extension use. The extension contains no Antigravity account settings or generation service.

## What happens when you use AniLens

AniLens enhances video in your browser. You choose which sites to enable from the extension popup or with the keyboard shortcut. AniLens reads the current site address to look up that site's preferences. It can resume processing automatically when you revisit an enabled site.

On enabled sites, the extension looks for video players, including players in embedded frames. It reads playback state, dimensions and media source information to select a video. It processes frames on your device and draws the enhanced picture over the player. When you select audio delay, AniLens can route playback audio through the browser's audio processing tools to keep sound and picture in sync.

The extension does not send video frames, audio, browsing history, page content, settings or diagnostics to the developer or an analytics service. The models, scripts and WebAssembly used for enhancement come with the extension. AniLens has no advertising or analytics SDK. Your browser still communicates with websites and their media providers to load or reload videos. Those services receive the requests and handle them under their own privacy policies.

The optional support link opens Boosty in a separate tab only when you follow it. AniLens uses a fixed link, sends no playback or site details with it and does not process payments. Boosty handles visits and any payments under its own terms.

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
- `declarativeNetRequestWithHostAccess` lets AniLens set temporary request and response headers for media access. This can change which media the page can read. The rules are scoped to one tab and the domain that initiated the request.

### Version 3.1.5

When automatic media access is enabled and a browser access check fails on a direct video, AniLens can retry that video. This can add a cache parameter to the media URL. The rules apply to media GET and HEAD requests for the selected media origin and up to three observed redirect origins. They can remove the Origin header, set cross-origin response headers and allow credentialed media for the player origin on the initial host. Redirect rules are for anonymous media. Other media requests in the same tab from the same initiating domain to the same media origin may also match. These rules do not change XHR or fetch requests made by the player. AniLens skips the retry on blob URLs, media streams and players with active media keys.

The extension uses `webRequest` to observe media redirects in that tab only while reopening the selected video. Chrome supplies the request and redirect URLs. AniLens uses their origins to keep later playback and seeking working for that video. The listener does not request headers or bodies. It does not record paths or query strings. The rules are temporary. When you switch off processing, the player may reload the original video to restore its normal network settings.

### Earlier public versions

Versions 3.0.0 and 3.0.1 could apply rules immediately on activation or on a return visit. The rules covered media and certain XHR and fetch requests, including requests to other destinations. In 3.0.0 the XHR and fetch rules could change response headers regardless of path. In 3.0.1 those rules applied to GET and HEAD paths with common streaming playlist or media extensions.

You can switch off automatic media access in the advanced settings. You can also disable AniLens for the site or close the tab to remove its temporary rules.

## Contact

For privacy questions, email [awdashack@gmail.com](mailto:awdashack@gmail.com).
