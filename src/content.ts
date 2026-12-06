// Auto-extracted from the pre-refactor pages — do not edit by hand; edit this file instead.
export const HOME_HTML = `
<header class="site-header">
        <div class="header-inner">
            <span class="header-name">Nabajit Shivam Ray
                <svg class="tick header-tick" viewBox="0 0 24 24" role="img" aria-label="Verified account"><circle cx="12" cy="12" r="10" fill="#1d9bf0"/><path d="M8.3 12.4l2.4 2.4 5-5.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <button class="hamburger-btn" id="hamburgerBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="hamburgerMenu">
                <svg class="icon-menu" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                <svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
        </div>
        <nav class="hamburger-menu" id="hamburgerMenu" aria-label="Main menu" hidden>
            <a class="hamburger-link" href="/en">Home</a>
            <a class="hamburger-link" href="/en/instructions">Instructions</a>
            <a class="hamburger-link" href="/social-media">Social Media</a>
            <a class="hamburger-link" href="https://github.com/nsray" target="_blank" rel="noopener">GitHub</a>
            <a class="hamburger-link" href="https://nsray.vercel.app" target="_blank" rel="noopener">Official Website</a>
        </nav>
    </header>

    <div class="notice-marquee" role="region" aria-label="Archive notice">
        <div class="notice-marquee-track">
            <div class="notice-marquee-set">
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer">ICK Projects</a></span>
            </div>
            <div class="notice-marquee-set" aria-hidden="true">
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer" tabindex="-1">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer" tabindex="-1">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer" tabindex="-1">ICK Projects</a></span>
                <span class="notice-marquee-item">This website is no longer active &mdash; it is an archive. Visit our new website &rarr; <a class="notice-marquee-link" href="https://ick-projects.vercel.app" target="_blank" rel="noopener noreferrer" tabindex="-1">ICK Projects</a></span>
            </div>
        </div>
    </div>

    <canvas id="bombFx" class="bomb-canvas" aria-hidden="true"></canvas>
    <div class="bg-overlay" aria-hidden="true"></div>
    <canvas id="stars" aria-hidden="true"></canvas>

    <main class="tree-wrap">
        <section class="profile">
            <p class="bio">I Still have a lot to learn.</p>
        </section>

        <section class="new-video" aria-label="New video">
            <div class="nv-scope">
                <div class="nv-player is-idle is-paused" id="nvPlayer" tabindex="0" role="region" aria-label="Video player">
                    <div class="nv-frame">
                        <iframe id="nvFrame" class="nv-iframe" loading="lazy"
                            title="Video player"
                            src="https://play.gumlet.io/embed/6b0f1381431078c4b12bebab?autoplay=false&amp;loop=false&amp;disable_player_controls=true&amp;muted=false"
                            referrerpolicy="origin"
                            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write;"
                            allowfullscreen
                            oncontextmenu="return false"></iframe>
                    </div>
                    <img class="nv-poster" id="nvPoster" alt="" draggable="false" src="https://video.gumlet.io/6b0ea7db1af6301d89fec942/6b0f1381431078c4b12bebab/thumbnail-1-0.png?v=1796150339994&amp;format=auto&amp;w=1200">
                    <div class="nv-goldframe" aria-hidden="true"></div>
                    <button class="nv-centerplay" type="button" data-nv="toggle" aria-label="Play video">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                    <button class="nv-tap" type="button" data-nv="toggle" aria-label="Play or pause video"></button>
                    <div class="nv-bottombar">
                        <button class="nv-ic-btn" type="button" data-nv="toggle" aria-label="Play video">
                            <svg class="nv-ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                            <svg class="nv-ic-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>
                        </button>
                        <button class="nv-ic-btn" type="button" data-nv="mute" aria-label="Mute video">
                            <svg class="nv-ic-unmuted" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16.5 8.6a4.4 4.4 0 0 1 0 6.8l-1.25-1.5a2.6 2.6 0 0 0 0-3.8l1.25-1.5zM19 6a8.1 8.1 0 0 1 0 12l-1.15-1.55a6.3 6.3 0 0 0 0-8.9L19 6z"/></svg>
                            <svg class="nv-ic-muted" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M21 9l-6 6M15 9l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                        </button>
                        <button class="nv-ic-btn nv-fs-btn" type="button" data-nv="fullscreen" aria-label="Toggle fullscreen">
                            <svg class="nv-ic-fs" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </button>
                    </div>
                </div>
                <p class="nv-fallback" id="nvFallback" hidden>The video isn't available right now. <a href="https://gumlet.tv/watch/6b0f1381431078c4b12bebab" target="_blank" rel="noopener">Watch on Gumlet</a>.</p>
            </div>
        </section>

        <nav class="links" aria-label="All links">
            <a class="link-btn primary" href="https://nsray.vercel.app/" target="_blank" rel="noopener">
                <span class="chip"><canvas id="websitePortrait" width="192" height="192" aria-hidden="true" style="width:100%;height:100%;border-radius:inherit;display:block;pointer-events:none;user-select:none"></canvas></span>
                <span class="label">Website<small>nsray.vercel.app</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://github.com/nsray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span>
                <span class="label">GitHub<small>github.com/nsray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://x.com/itsnsray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg></span>
                <span class="label">X<small>x.com/itsnsray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://instagram.com/nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></span>
                <span class="label">Instagram<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://facebook.com/nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></span>
                <span class="label">Facebook<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://youtube.com/@nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></span>
                <span class="label">YouTube<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://tiktok.com/@nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></span>
                <span class="label">TikTok<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://rumble.com/user/nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.4528 13.5458c.8064-.6542.9297-1.8381.2756-2.6445a1.8802 1.8802 0 0 0-.2756-.2756 21.2127 21.2127 0 0 0-4.3121-2.776c-1.066-.51-2.256.2-2.4261 1.414a23.5226 23.5226 0 0 0-.14 5.5021c.116 1.23 1.292 1.964 2.372 1.492a19.6285 19.6285 0 0 0 4.5062-2.704v-.008zm6.9322-5.4002c2.0335 2.228 2.0396 5.637.014 7.8723A26.1487 26.1487 0 0 1 8.2946 23.846c-2.6848.6713-5.4168-.914-6.1662-3.5781-1.524-5.2002-1.3-11.0803.17-16.3045.772-2.744 3.3521-4.4661 6.0102-3.832 4.9242 1.174 9.5443 4.196 13.0764 8.0121v.002z"/></svg></span>
                <span class="label">Rumble<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://bsky.app/profile/nsray.vercel.app" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"/></svg></span>
                <span class="label">Bluesky<small>nsray.vercel.app</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://mastodon.social/@nabajitshivam" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z"/></svg></span>
                <span class="label">Mastodon<small>@nabajitshivam</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://soundcloud.com/Inkcraftpodcast" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z"/></svg></span>
                <span class="label">SoundCloud<small>Inkcraftpodcast</small></span>
                <span class="chev">›</span>
            </a>

            <a class="link-btn" href="https://twitch.tv/nabajitshivamray" target="_blank" rel="noopener">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg></span>
                <span class="label">Twitch<small>@nabajitshivamray</small></span>
                <span class="chev">›</span>
            </a>


            <a class="link-btn" href="mailto:contactnsray@gmail.com">
                <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg></span>
                <span class="label">Email<small>contactnsray@gmail.com</small></span>
                <span class="chev">›</span>
            </a>
        </nav>
    </main>

    <footer class="site-footer">
           <p class="footer-line"><a class="claude-credit" href="https://claude.ai" target="_blank" rel="noopener"><img class="claude-mark" src="/claude-logo.png" alt="" width="20" height="20" decoding="async" draggable="false">Built with Claude</a></p>
    </footer>
`;

export const NOT_FOUND_HTML = `
<canvas id="bombFx" class="bomb-canvas" aria-hidden="true"></canvas>
    <div class="bg-overlay" aria-hidden="true"></div>
    <canvas id="stars" aria-hidden="true"></canvas>

    <section class="nf-atom-stage" aria-label="404 Error">
        <div class="nf-atom-chain" role="heading" aria-level="1" aria-label="404 Error">
            <span class="nf-atom" style="--i:0"><span class="nf-orbit"></span><span class="nf-core">4</span></span>
            <span class="nf-bond" style="--i:0" aria-hidden="true"></span>
            <span class="nf-atom" style="--i:1"><span class="nf-orbit"></span><span class="nf-core">0</span></span>
            <span class="nf-bond" style="--i:1" aria-hidden="true"></span>
            <span class="nf-atom" style="--i:2"><span class="nf-orbit"></span><span class="nf-core">4</span></span>
            <span class="nf-bond nf-bond-gap" style="--i:2" aria-hidden="true"></span>
            <span class="nf-atom nf-atom-sm" style="--i:3"><span class="nf-orbit"></span><span class="nf-core">E</span></span>
            <span class="nf-bond" style="--i:3" aria-hidden="true"></span>
            <span class="nf-atom nf-atom-sm" style="--i:4"><span class="nf-orbit"></span><span class="nf-core">R</span></span>
            <span class="nf-bond" style="--i:4" aria-hidden="true"></span>
            <span class="nf-atom nf-atom-sm" style="--i:5"><span class="nf-orbit"></span><span class="nf-core">R</span></span>
            <span class="nf-bond" style="--i:5" aria-hidden="true"></span>
            <span class="nf-atom nf-atom-sm" style="--i:6"><span class="nf-orbit"></span><span class="nf-core">O</span></span>
            <span class="nf-bond" style="--i:6" aria-hidden="true"></span>
            <span class="nf-atom nf-atom-sm" style="--i:7"><span class="nf-orbit"></span><span class="nf-core">R</span></span>
        </div>
    </section>

    <footer class="site-footer nf-footer">
        <a class="nf-ghost nf-home-left" href="/en">&larr; Return to Home</a>
                <p class="footer-line nf-foot-center"><a class="claude-credit" href="https://claude.ai" target="_blank" rel="noopener"><img class="claude-mark" src="/claude-logo.png" alt="" width="20" height="20" decoding="async" draggable="false">Built with Claude</a></p>
        <span aria-hidden="true"></span>
    </footer>
`;
