/**
 * instructions.ts — Full view of docs/INSTRUCTIONS.md ("the own instructions"),
 * served at https://nsray.github.io/en/instructions. Mirrors the document
 * section-by-section (no pictures).
 */

export const INSTRUCTIONS_HTML = `
<canvas id="bomb" aria-hidden="true"></canvas>
<canvas id="stars" aria-hidden="true"></canvas>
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
            <a class="hamburger-link" href="/en/instructions" aria-current="page">Instructions</a>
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

<main class="inst-shell" aria-label="Official Instructions">
  <section class="inst-card">
    <h1>INSTRUCTIONS FILE FOR NABAJIT SHIVAM RAY&rsquo;S PUBLIC GITHUB &amp; OFFICIAL DIGITAL ESTATE</h1>
    <p>
      <strong>Official Main Website:</strong> <a href="https://nsray.vercel.app" target="_blank" rel="noopener noreferrer">https://nsray.vercel.app</a><br>
      <strong>Official Links &amp; Instructions Hub:</strong> <a href="https://nsray.github.io/en">https://nsray.github.io/en</a><br>
      <strong>Maintained &amp; Hosted By:</strong> <a href="https://x.com/inkcraftsocial" target="_blank" rel="noopener noreferrer">InkCraft Social</a> &middot;
      <strong>Designed &amp; Developed By:</strong> <a href="https://x.com/itsnsray" target="_blank" rel="noopener noreferrer">Nabajit Shivam Ray</a><br>
      <strong>Read More:</strong> <a href="https://github.com/nsray/nsray.github.io/blob/main/docs/INSTRUCTIONS.md" target="_blank" rel="noopener noreferrer"><strong>INSTRUCTIONS FILE FOR NS RAY PUBLIC GITHUB &amp; OFFICIAL DIGITAL ESTATE</strong></a>
    </p>
  </section>

  <section class="inst-card" id="toc">
    <h2>Table of Contents</h2>
    <ul class="inst-list">
      <li><a href="#purpose">Purpose</a></li>
      <li><a href="#verification">Official Websites &amp; HTTPS Verification</a></li>
      <li><a href="#who-can-use">Instructions for Who Can Use or Contribute</a></li>
      <li><a href="#open-source">Open Source Policy &mdash; &ldquo;Open to Read, Restricted to Reuse&rdquo;</a></li>
      <li><a href="#permission">Code Reuse Permission Process (Clauses 1(a) to 1(d))</a></li>
      <li><a href="#desks">Official Contact Desks &amp; Mandatory Email Policy (Clauses 2(a) to 2(d))</a></li>
      <li><a href="#privacy-legal">Privacy, Terms of Use, Legal Terms &amp; Accessibility</a></li>
      <li><a href="#protected-media">Protected Media &amp; Anti-Download Policy</a></li>
      <li><a href="#requests">Most Common Requests</a></li>
      <li><a href="#questions">Questions &amp; Reporting</a></li>
    </ul>
  </section>

  <section class="inst-card" id="purpose">
    <h2>Purpose</h2>
    <p>
      The <a href="https://github.com/nsray" target="_blank" rel="noopener noreferrer">github.com/nsray</a> public GitHub account and
      <code>nsray.github.io</code> repository serve as the official links hub, technical documentation, and policy instructions
      companion to <strong>Nabajit Shivam Ray&rsquo;s</strong> official digital estate.
    </p>
  </section>

  <section class="inst-card" id="verification">
    <h2>Official Websites &amp; HTTPS Verification</h2>
    <ul class="inst-list">
      <li><strong>Secure websites use HTTPS.</strong> A lock symbol or <code>https://</code> means you have safely connected to the official website.</li>
      <li><strong>Official Main Website:</strong> <a href="https://nsray.vercel.app" target="_blank" rel="noopener noreferrer">https://nsray.vercel.app</a></li>
      <li><strong>Official GitHub Pages Hub:</strong> <a href="https://nsray.github.io/en">https://nsray.github.io/en</a></li>
      <li><strong>Official Instructions Page:</strong> <a href="https://nsray.github.io/en/instructions">https://nsray.github.io/en/instructions</a></li>
      <li><strong>Official Social Handles:</strong>
        <ul class="inst-list">
          <li>Social Media Hub: <a href="/social-media">https://nsray.github.io/social-media</a></li>
          <li>X (Twitter): <a href="https://x.com/itsnsray" target="_blank" rel="noopener noreferrer">@itsnsray</a> &middot; <a href="https://x.com/inkcraftsocial" target="_blank" rel="noopener noreferrer">@inkcraftsocial</a></li>
          <li>GitHub: <a href="https://github.com/nsray" target="_blank" rel="noopener noreferrer">github.com/nsray</a></li>
        </ul>
      </li>
    </ul>
    <p><strong>Warning on Third-Party Usernames:</strong> If someone creates an account using <code>nabajitshivamray</code> or <code>itsnsray</code> outside the official links, verify it via <a href="/website-policy/social-media-accounts-policy-username-of-third-party">https://nsray.github.io/website-policy/social-media-accounts-policy-username-of-third-party</a>, assume it is unofficial, and report it to the policy desk.</p>
  </section>

  <section class="inst-card" id="who-can-use">
    <h2>Instructions for Who Can Use or Contribute</h2>
    <ul class="inst-list">
      <li><strong>Repository Ownership:</strong> Only <strong>Nabajit Shivam Ray</strong> (<code>@nsray</code>) and authorized <strong>InkCraft Social</strong> maintainers have write/admin access to repositories under <code>github.com/nsray</code>.</li>
      <li><strong>Public Readers &amp; Auditors:</strong> Anyone may read, inspect, and audit the public repository to verify privacy claims, accessibility implementation, and technical construction.</li>
      <li><strong>Issues &amp; Bug Reports:</strong> You do not need collaborator status to report a broken link, accessibility barrier, or documentation typo via GitHub Issues or the official Enquiries Desk.</li>
    </ul>
  </section>

  <section class="inst-card" id="open-source">
    <h2>Open Source Policy &mdash; &ldquo;Open to Read, Restricted to Reuse&rdquo;</h2>
    <p>Published at <a href="/website-policy/open-source">https://nsray.github.io/website-policy/open-source</a>:</p>
    <ul class="inst-list">
      <li><strong>Open to Read:</strong> The repository is public &mdash; anyone may read it, audit it, learn from it, and verify the site&rsquo;s claims.</li>
      <li><strong>Restricted to Reuse:</strong> Copying, forking into other products, re-skinning, redistributing, or selling the code &mdash; in whole or in part &mdash; is prohibited without prior written permission. Public visibility is not a permissive licence.</li>
      <li><strong>What Is Never Permitted:</strong> Personal writing (essays, quotes, speeches, reflections), the name and marks of Nabajit Shivam Ray, InkCraft marks, official SVG portraits, and the distinctive look-and-feel are identity, not code, and are never licensed.</li>
    </ul>
  </section>

  <section class="inst-card" id="permission">
    <h2>Code Reuse Permission Process (Clauses 1(a) to 1(d))</h2>
    <p>Read <a href="/website-policy/open-source/website-email-policy">Website Email Policy</a> before writing. A meaningful subject line is mandatory.</p>
    <ul class="inst-list">
      <li><strong>Clause 1(a) &mdash; Requesting Code Reuse:</strong> Email <code>web-inkcraftsocial@outlook.com</code> with your exact purpose in the subject line and attach a single PDF carrying verified identification or organisational documents.</li>
      <li><strong>Clause 1(b) &mdash; Website Technical Questions:</strong> Email <code>web-inkcraftsocial@outlook.com</code>.</li>
      <li><strong>Clause 1(c) &mdash; Website Policy Enquiries:</strong> Email <code>policy-inkcraftsocial@outlook.com</code>.</li>
      <li><strong>Clause 1(d) &mdash; Pages, Archives &amp; Links Enquiries:</strong> Email <code>eq-inkcraftsocial@outlook.com</code>.</li>
    </ul>
  </section>

  <section class="inst-card" id="desks">
    <h2>Official Contact Desks &amp; Mandatory Email Policy (Clauses 2(a) to 2(d))</h2>
    <div class="inst-table-wrap">
      <table class="inst-table">
        <thead>
          <tr>
            <th>Clause</th>
            <th>Desk</th>
            <th>Email Address</th>
            <th>Mandatory / Suggested Subject</th>
            <th>Scope</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2(a)</td>
            <td>Website Enquiries</td>
            <td><code>eq-inkcraftsocial@outlook.com</code></td>
            <td>Website enquiry &mdash; Nabajit Shivam Ray website</td>
            <td>Pages, missing links, archive requests, availability, accessibility barriers</td>
          </tr>
          <tr>
            <td>2(b)</td>
            <td>Code &amp; Security</td>
            <td><code>web-inkcraftsocial@outlook.com</code></td>
            <td>Code usage question &mdash; subject mandatory <em>(or Security disclosure)</em></td>
            <td>Code reuse permissions (with verified PDF), developer questions, security disclosures</td>
          </tr>
          <tr>
            <td>2(c)</td>
            <td>Personal Correspondence</td>
            <td><code>contactnsray@gmail.com</code></td>
            <td>Personal correspondence &mdash; Nabajit Shivam Ray</td>
            <td>Personal &amp; creative matters for Nabajit Shivam Ray only</td>
          </tr>
          <tr>
            <td>2(d)</td>
            <td>Website Policy</td>
            <td><code>policy-inkcraftsocial@outlook.com</code></td>
            <td>Website policy enquiry</td>
            <td>Privacy, terms, licences, certificates, rightsholder &amp; takedown requests</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="inst-card" id="privacy-legal">
    <h2>Privacy, Terms of Use, Legal Terms &amp; Accessibility</h2>
    <ul class="inst-list">
      <li><strong>Zero-Collection Privacy:</strong> No accounts, no logins, no passwords, no OTPs, no advertising trackers, no newsletters, and no sale of creator material.</li>
      <li><strong>Fair Reading &amp; Quotation:</strong> Short, faithful quotations with attribution to Nabajit Shivam Ray and a live link are welcome in reviews, research, teaching, and journalism.</li>
      <li><strong>Governing Law:</strong> Operates from India, governed by the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023, and the Copyright Act, 1957.</li>
      <li><strong>Accessibility First:</strong> Report any accessibility barrier to <code>eq-inkcraftsocial@outlook.com</code>.</li>
    </ul>
  </section>

  <section class="inst-card" id="protected-media">
    <h2>Protected Media &amp; Anti-Download Policy</h2>
    <p>All official portraits and graphic assets (<code>assets/nsray-portrait.svg</code>, <code>assets/nsray-portrait-badge.svg</code>) are delivered in <strong>SVG format</strong> and protected on the web interface with transparent overlay shields, disabled right-click/drag/selection, and save-shortcut guards.</p>
  </section>

  <section class="inst-card" id="requests">
    <h2>Most Common Requests</h2>
    <ul class="inst-list">
      <li><strong>Need:</strong> <em>I want to reuse part of the code.</em><br>
        Read <a href="/website-policy/open-source">https://nsray.github.io/website-policy/open-source</a> and <a href="/website-policy/open-source/website-email-policy">https://nsray.github.io/website-policy/open-source/website-email-policy</a>, then email <code>web-inkcraftsocial@outlook.com</code> with your exact purpose in the subject line and attach a verified ID/organisation PDF.</li>
    </ul>
  </section>

  <section class="inst-card" id="questions">
    <h2>Questions &amp; Reporting</h2>
    <p>Open an issue on <a href="https://github.com/nsray/nsray.github.io/issues" target="_blank" rel="noopener noreferrer">github.com/nsray/nsray.github.io/issues</a> or email the appropriate desk listed above.</p>
  </section>

  <footer class="inst-footer">
    <p>Designed &amp; Developed by Nabajit Shivam Ray &middot; Maintained &amp; Hosted by InkCraft Social</p>
  </footer>
</main>
`;
