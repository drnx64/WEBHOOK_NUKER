const PRESET_CATEGORIES = {
  UTILITY: 'Utility',
  PEN_TEST: 'Pen-Testing',
  DISCORD_FORMATS: 'Discord Formatting',
  MEMES: 'Memes & Internet',
  WARNINGS: 'Warnings & Security',
  SOCIAL: 'Social Engineering',
  TERMINAL: 'Terminal / Hacker',
  FUN: 'Fun',
};

const PRESETS = {
  /* ── UTILITY ── */
  RECON: {
    category: PRESET_CATEGORIES.UTILITY,
    label: 'Connection Check',
    content: '📡 **Webhook connection established.**\n```\nStatus: LIVE\nLatency: checking...\nNode: discord-ops/v4\n```',
    embeds: [{
      title: '📡 Connection Established',
      description: 'The webhook is active and responding to requests.',
      color: 0x5865F2,
      fields: [
        { name: 'Status', value: '🟢 ONLINE', inline: true },
        { name: 'Protocol', value: 'HTTPS/1.1', inline: true },
        { name: 'Timestamp', value: '{{timestamp}}', inline: true },
      ],
      footer: { text: 'Discord Webhook Manager v4' },
    }],
  },
  DATA: {
    category: PRESET_CATEGORIES.UTILITY,
    label: 'Credential Drop',
    content: '💰 **Exfiltrated data received.**\n```yaml\nsession: active\npayload: encrypted\ntarget: endpoint\n```',
    embeds: [{
      title: '💰 Data Exfiltration Complete',
      description: 'Target data has been successfully collected and staged.',
      color: 0xED4245,
      fields: [
        { name: 'Packets', value: '1,284', inline: true },
        { name: 'Size', value: '14.2 MB', inline: true },
        { name: 'Method', value: 'AES-256', inline: true },
      ],
      footer: { text: 'Operation Silent Night' },
    }],
  },
  END: {
    category: PRESET_CATEGORIES.UTILITY,
    label: 'Final Signal',
    content: '💀 **Final signal sent. Burning bridge.**\n```\nConnection terminated.\nAll traces wiped.\n```',
    embeds: [{
      title: '💀 Bridge Burned',
      description: 'All connections have been terminated. No traces remain.',
      color: 0x000000,
      image: { url: 'https://media.giphy.com/media/l0HlNaQ6gW0J1TqVq/giphy.gif' },
      footer: { text: 'Operation Complete' },
    }],
  },

  /* ── MEMES & INTERNET ── */
  RICKROLL: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🎵 Rickroll',
    content: 'Never Gonna Give You Up\nNever Gonna Let You Down',
    embeds: [{
      title: '🎵 Never Gonna Give You Up',
      description: 'Never gonna let you down\nNever gonna run around and desert you\nNever gonna make you cry\nNever gonna say goodbye',
      color: 0x5865F2,
      thumbnail: { url: 'https://i.imgur.com/JJwqFmK.gif' },
      image: { url: 'https://media.giphy.com/media/3o7qE1YN7aBOFPRw8E/giphy.gif' },
      fields: [
        { name: 'Artist', value: 'Rick Astley', inline: true },
        { name: 'Year', value: '1987', inline: true },
        { name: 'Status', value: '🎯 RICKROLLED', inline: true },
      ],
      footer: { text: 'You just got rickrolled 🤡' },
    }],
  },
  THIS_IS_FINE: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🔥 This Is Fine',
    content: 'Everything is fine 🔥',
    embeds: [{
      title: '🔥 This is fine.',
      description: 'Everything is on fire and I am fine.',
      color: 0xFEE75C,
      image: { url: 'https://media.giphy.com/media/J0hGzBwXH3EUA/giphy.gif' },
      fields: [
        { name: 'Dog', value: '🐶', inline: true },
        { name: 'Fire', value: '🔥🔥🔥', inline: true },
        { name: 'Denial', value: '💯', inline: true },
      ],
      footer: { text: 'KC Green — 2013' },
    }],
  },
  AMONG_US: {
    category: PRESET_CATEGORIES.MEMES,
    label: '👽 Among Us SUS',
    content: '📮 **Among Us**\n```\nඞ amogus\n```',
    embeds: [{
      title: '👽 Among Us',
      description: '📮 **ඞ**\n\n*vented*\n\n**Red was not The Impostor.**',
      color: 0xEB459E,
      image: { url: 'https://media.giphy.com/media/VI9OAe0CHRjmoBiLJg/giphy.gif' },
      fields: [
        { name: 'Crewmates', value: '9', inline: true },
        { name: 'Impostors', value: '1', inline: true },
        { name: 'Emergency', value: '🆘', inline: true },
      ],
      footer: { text: 'ඞ SUS ඞ' },
    }],
  },
  FREE_REAL_ESTATE: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🏠 Free Real Estate',
    content: "It's free real estate",
    embeds: [{
      title: '🏠 It\'s Free Real Estate',
      description: 'Have you heard? **It\'s free real estate.**',
      color: 0x57F287,
      image: { url: 'https://media.giphy.com/media/3o6Zt2AHRPqCqWgFTO/giphy.gif' },
      fields: [{ name: 'Price', value: '💰 FREE', inline: true }],
      footer: { text: 'The Mortgage Guru' },
    }],
  },
  NONE_SHALL_PASS: {
    category: PRESET_CATEGORIES.MEMES,
    label: '⚔️ None Shall Pass',
    content: 'YOU SHALL NOT PASS!',
    embeds: [{
      title: '⚔️ None Shall Pass',
      description: '*You shall not pass!*\n— Gandalf the Grey',
      color: 0x808080,
      image: { url: 'https://media.giphy.com/media/3oEjHGrI6VlItIlEGM/giphy.gif' },
      footer: { text: 'Lord of the Rings — 2001' },
    }],
  },
  ONE_DOES_NOT: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🧐 One Does Not Simply',
    content: 'One does not simply...',
    embeds: [{
      title: '🧐 One Does Not Simply',
      description: 'One does not simply **walk into Mordor.**',
      color: 0x5865F2,
      image: { url: 'https://media.giphy.com/media/5oVt7R3Cwq8U0/giphy.gif' },
      footer: { text: 'Boromir — 2001' },
    }],
  },
  DO_BARREL_ROLL: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🔄 Do a Barrel Roll',
    content: 'Do a barrel roll!',
    embeds: [{
      title: '🔄 Do a Barrel Roll',
      description: 'Press Z or R twice to perform a barrel roll!',
      color: 0x4A9FFF,
      image: { url: 'https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif' },
      fields: [{ name: 'Command', value: 'Z + R', inline: true }],
      footer: { text: 'Star Fox 64 — 1997' },
    }],
  },
  ALL_YOUR_BASE: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🎮 All Your Base',
    content: 'ALL YOUR BASE ARE BELONG TO US',
    embeds: [{
      title: '🎮 ALL YOUR BASE',
      description: '**ALL YOUR BASE ARE BELONG TO US**\n\nYou have no chance to survive make your time.',
      color: 0x00FF00,
      image: { url: 'https://media.giphy.com/media/3o7aTskWQx0JYOw4G4/giphy.gif' },
      fields: [{ name: 'Situation', value: '🤖 ALL YOUR BASE', inline: true }],
      footer: { text: 'Zero Wing — 1989' },
    }],
  },
  I_AM_INEVITABLE: {
    category: PRESET_CATEGORIES.MEMES,
    label: '🪐 I Am Inevitable',
    content: 'I... am... inevitable.',
    embeds: [{
      title: '🪐 I Am Inevitable',
      description: '*Snap*\n\nPerfectly balanced, as all things should be.',
      color: 0xEB459E,
      image: { url: 'https://media.giphy.com/media/l4EpkA1coXvkU4I6Q/giphy.gif' },
      fields: [
        { name: 'Stones', value: '6/6', inline: true },
        { name: 'Survivors', value: '50%', inline: true },
      ],
      footer: { text: 'Avengers: Infinity War — 2018' },
    }],
  },

  /* ── WARNINGS & SECURITY ── */
  SYSTEM_BREACH: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '⚠ System Breach',
    content: '⚠️ **SYSTEM BREACH DETECTED**\n```\nUnauthorized access detected.\nImmediate action required.\n```',
    embeds: [{
      title: '⚠ SYSTEM BREACH DETECTED',
      description: 'An unauthorized entity has gained access to the system. Immediate countermeasures are advised.',
      color: 0xED4245,
      fields: [
        { name: 'Severity', value: '🔴 CRITICAL', inline: true },
        { name: 'Vector', value: 'Unknown', inline: true },
        { name: 'Action', value: '🚨 Isolate immediately', inline: false },
      ],
      image: { url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif' },
      footer: { text: 'Security Operations Center' },
    }],
  },
  SECURITY_ALERT: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '🚨 Security Alert',
    content: '🚨 **SECURITY ALERT**\nSuspicious activity logged.',
    embeds: [{
      title: '🚨 Security Alert',
      description: 'Multiple failed authentication attempts detected from an unknown IP address.',
      color: 0xFEE75C,
      fields: [
        { name: 'IP Address', value: '`203.0.113.42`', inline: true },
        { name: 'Attempts', value: '47', inline: true },
        { name: 'Last Attempt', value: '2 min ago', inline: true },
        { name: 'Recommendation', value: 'Enable 2FA and review active sessions.', inline: false },
      ],
      footer: { text: 'Alert ID: SOC-2026-0719' },
    }],
  },
  ACCESS_DENIED: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '🚫 Access Denied',
    content: '❌ **ACCESS DENIED**\n```\nError 403: Forbidden\n```',
    embeds: [{
      title: '🚫 Access Denied',
      description: 'You do not have permission to access this resource.',
      color: 0xED4245,
      fields: [
        { name: 'Code', value: '403 Forbidden', inline: true },
        { name: 'Path', value: '`/admin/panel`', inline: true },
        { name: 'Contact', value: 'sysadmin@discord.local', inline: false },
      ],
      footer: { text: 'Access logged' },
    }],
  },
  SERVER_CRITICAL: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '🔴 Server Critical',
    content: '🔴 **CRITICAL ALERT**\nServer node is unresponsive.',
    embeds: [{
      title: '🔴 CRITICAL — Server Down',
      description: '**Node US-EAST-4** is not responding to health checks.\n\nAutomatic failover initiated.',
      color: 0xED4245,
      fields: [
        { name: 'Node', value: 'US-EAST-4', inline: true },
        { name: 'Uptime', value: '0s', inline: true },
        { name: 'Pings', value: '0/10', inline: true },
        { name: 'Failover', value: '🟢 US-WEST-2 active', inline: false },
      ],
      image: { url: 'https://media.giphy.com/media/3og0IHCCKpBYJSM2Ry/giphy.gif' },
      footer: { text: 'Incident: INC-2026-0719' },
    }],
  },
  ALL_CLEAR: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '🟢 All Clear',
    content: '✅ **ALL CLEAR**\nSystems nominal.',
    embeds: [{
      title: '🟢 All Clear',
      description: 'All systems are operating within normal parameters. No issues detected.',
      color: 0x57F287,
      fields: [
        { name: 'Status', value: '✅ Operational', inline: true },
        { name: 'Uptime', value: '14d 7h 32m', inline: true },
        { name: 'Latency', value: '23ms', inline: true },
      ],
      footer: { text: 'Last checked: {{timestamp}}' },
    }],
  },
  INTRUSION_DETECTED: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '🛡️ Intrusion Detected',
    content: '🛡️ **INTRUSION DETECTED**\n```\nIDS Alert: Signature match\n```',
    embeds: [{
      title: '🛡️ Intrusion Prevention Alert',
      description: 'An intrusion attempt was detected and blocked by the firewall.',
      color: 0xFEE75C,
      fields: [
        { name: 'Signature', value: 'ET-POLICY-MALWARE', inline: true },
        { name: 'Source', value: '`198.51.100.23`', inline: true },
        { name: 'Action', value: '🛑 BLOCKED', inline: true },
      ],
      footer: { text: 'Snort IDS Alert' },
    }],
  },
  DATA_LEAK: {
    category: PRESET_CATEGORIES.WARNINGS,
    label: '💧 Data Leak Detected',
    content: '💧 **DATA LEAK DETECTED**\nSensitive data may be exposed.',
    embeds: [{
      title: '💧 Potential Data Leak',
      description: 'A large outbound data transfer was detected from an internal database server.',
      color: 0xED4245,
      fields: [
        { name: 'Source', value: 'DB-MAIN-01', inline: true },
        { name: 'Volume', value: '2.4 TB', inline: true },
        { name: 'Destination', value: 'Unknown External IP', inline: true },
        { name: 'Status', value: '🔴 Investigation ongoing', inline: false },
      ],
      footer: { text: 'DLP Alert — Classified' },
    }],
  },

  /* ── SOCIAL ENGINEERING ── */
  ADMIN_NOTICE: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '📢 Admin Notice',
    content: '📢 **OFFICIAL ADMIN NOTICE**\nPlease read carefully.',
    embeds: [{
      title: '📢 Official Server Notice',
      description: 'This server is scheduled for **maintenance** on **July 20, 2026 at 02:00 UTC**.\n\nThe server may experience brief downtime.',
      color: 0x5865F2,
      fields: [
        { name: 'Duration', value: '~2 hours', inline: true },
        { name: 'Affected', value: 'Voice & Text', inline: true },
        { name: 'Planned By', value: 'Discord Ops Team', inline: false },
      ],
      footer: { text: 'If you have questions, contact an admin.' },
    }],
  },
  PASSWORD_RESET: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '🔑 Password Reset',
    content: '🔑 **Password Reset Requested**\n```\nAction required\n```',
    embeds: [{
      title: '🔑 Password Reset',
      description: 'A password reset was requested for your account.\n\nIf this was you, click below to reset. If not, **ignore this message.**',
      color: 0xFEE75C,
      fields: [
        { name: 'Account', value: '`user@example.com`', inline: true },
        { name: 'IP', value: '`203.0.113.42`', inline: true },
        { name: 'Time', value: '{{timestamp}}', inline: true },
      ],
      footer: { text: 'Reset link expires in 15 minutes' },
    }],
  },
  ACCOUNT_SUSPENDED: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '🔒 Account Suspended',
    content: '🔒 **ACCOUNT SUSPENDED**\nYour account has been suspended.',
    embeds: [{
      title: '🔒 Account Suspended',
      description: 'Your account has been **suspended** due to violation of our Terms of Service.\n\nIf you believe this was done in error, please appeal within 7 days.',
      color: 0xED4245,
      fields: [
        { name: 'Reason', value: 'ToS Violation §3.2', inline: true },
        { name: 'Duration', value: 'Indefinite', inline: true },
        { name: 'Appeal', value: 'appeals@discord.local', inline: false },
      ],
      footer: { text: 'Discord Trust & Safety' },
    }],
  },
  VERIFICATION_REQUIRED: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '✅ Verification Required',
    content: '✅ **VERIFICATION REQUIRED**\nPlease complete verification.',
    embeds: [{
      title: '✅ Verification Required',
      description: 'Please **verify your identity** to continue using this service.\n\nClick the button below to complete verification.',
      color: 0x57F287,
      fields: [
        { name: 'Reason', value: 'Suspicious login detected', inline: true },
        { name: 'Expires', value: '24 hours', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif' },
      footer: { text: 'Security check required' },
    }],
  },
  FREE_NITRO: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '🎮 Free Nitro Scam',
    content: '🎮 **FREE DISCORD NITRO**\nClaim now!',
    embeds: [{
      title: '🎮 Congratulations!',
      description: 'You have been randomly selected to receive **3 months of Discord Nitro FREE!**\n\nClaim your reward before this offer expires!',
      color: 0xEB459E,
      fields: [
        { name: 'Prize', value: 'Nitro Classic — 3 Months', inline: true },
        { name: 'Value', value: '$29.97', inline: true },
        { name: 'Expires', value: 'In 2 hours', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/26BRqBTrCUSMMhLiI/giphy.gif' },
      footer: { text: 'Limited time offer — act now!' },
    }],
  },
  LOGIN_ALERT: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '🔐 Login Alert',
    content: '🔐 **New Login Detected**\n```\nUnknown device\n```',
    embeds: [{
      title: '🔐 New Login to Your Account',
      description: 'A new login was detected from an unrecognized device.',
      color: 0xFEE75C,
      fields: [
        { name: 'Device', value: 'Chrome / Windows 11', inline: true },
        { name: 'Location', value: 'Moscow, Russia', inline: true },
        { name: 'Time', value: '{{timestamp}}', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/TqiwHbFBaZ4ti/giphy.gif' },
      footer: { text: 'Was this you? If not, secure your account.' },
    }],
  },
  DISCORD_UPDATE: {
    category: PRESET_CATEGORIES.SOCIAL,
    label: '🔄 Discord Update',
    content: '🔄 **Discord has been updated!**\n```\nNew features available\n```',
    embeds: [{
      title: '🔄 Discord Update v4.0',
      description: 'A new update is available! Click below to get the latest features and security patches.',
      color: 0x5865F2,
      fields: [
        { name: 'Version', value: '4.0.1', inline: true },
        { name: 'Size', value: '42 MB', inline: true },
        { name: 'New', value: 'Bug fixes & performance', inline: false },
      ],
      image: { url: 'https://media.giphy.com/media/l0MYC0Lajba4CE7CM/giphy.gif' },
      footer: { text: 'Update now to continue using Discord' },
    }],
  },

  /* ── TERMINAL / HACKER ── */
  MATRIX: {
    category: PRESET_CATEGORIES.TERMINAL,
    label: '💊 Matrix Code',
    content: '```\nWake up, Neo...\nThe Matrix has you...\n```',
    embeds: [{
      title: '💊 The Matrix',
      description: '```\n01001101 01000001 01010100 01010010 01001001 01011000\n```\n\n**Follow the white rabbit.**',
      color: 0x00FF00,
      image: { url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif' },
      fields: [
        { name: 'Pill', value: '🔴 Red', inline: true },
        { name: 'Reality', value: 'Simulated', inline: true },
      ],
      footer: { text: 'Wake up, Neo...' },
    }],
  },
  HACKED: {
    category: PRESET_CATEGORIES.TERMINAL,
    label: '💀 You\'ve Been Hacked',
    content: '```\nSYSTEM COMPROMISED\nAll data encrypted\n```',
    embeds: [{
      title: '💀 SYSTEM COMPROMISED',
      description: '```\nACCESSING MAINFRAME...\nUPLOADING MALWARE...\nDATA ENCRYPTED.\n```\n\nYour files have been **encrypted**. Contact us for the decryption key.',
      color: 0xED4245,
      fields: [
        { name: 'Files', value: '1,284 encrypted', inline: true },
        { name: 'Ransom', value: '0.5 BTC', inline: true },
        { name: 'Deadline', value: '72 hours', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/3o7btT1TCEO6SgqJFK/giphy.gif' },
      footer: { text: 'You should have patched your system.' },
    }],
  },
  SYSTEM_OUTPUT: {
    category: PRESET_CATEGORIES.TERMINAL,
    label: '🖥️ System Output',
    content: '```\nroot@discord:~# ./deploy\nDeploying...\nDone.\n```',
    embeds: [{
      title: '🖥️ Terminal Output',
      description: '```ansi\n\u001b[32mroot@discord\u001b[0m:\u001b[34m~\u001b[0m# ./deploy --production\n\u001b[33mDeploying to production...\u001b[0m\n\u001b[32m✔ Build complete\u001b[0m\n\u001b[32m✔ Tests passed\u001b[0m\n\u001b[32m✔ Deployment successful\u001b[0m\n\u001b[36m→ https://app.discord.local\u001b[0m\n```',
      color: 0x57F287,
      fields: [
        { name: 'Branch', value: 'main', inline: true },
        { name: 'Commit', value: '`a1b2c3d4`', inline: true },
        { name: 'Duration', value: '42s', inline: true },
      ],
      footer: { text: 'Deployment complete' },
    }],
  },
  ROOT_ACCESS: {
    category: PRESET_CATEGORIES.TERMINAL,
    label: '🔓 Root Access',
    content: '```\n$ sudo su\n# ACCESS GRANTED\n```',
    embeds: [{
      title: '🔓 Root Access Granted',
      description: '```diff\n+ ROOT ACCESS GRANTED\n+ Privilege escalation successful\n- Security bypassed\n```',
      color: 0x00FF00,
      fields: [
        { name: 'User', value: 'root', inline: true },
        { name: 'Host', value: 'discord-prod-01', inline: true },
        { name: 'Method', value: 'CVE-2026-0719', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif' },
      footer: { text: 'Access logged.' },
    }],
  },
  DDOS_ATTACK: {
    category: PRESET_CATEGORIES.TERMINAL,
    label: '🌊 DDoS Attack',
    content: '```\nSending packets...\nTarget overwhelmed.\n```',
    embeds: [{
      title: '🌊 DDoS Attack in Progress',
      description: '```\nTARGET: discord-prod-01\nPACKETS SENT: 4,294,967,295\nSTATUS: TARGET DOWN\n```',
      color: 0xED4245,
      fields: [
        { name: 'Bandwidth', value: '42 Gbps', inline: true },
        { name: 'Duration', value: '00:05:23', inline: true },
        { name: 'Workers', value: '1,337', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/l2JHQJ5QzBzH2Qo5S/giphy.gif' },
      footer: { text: 'Packet storm in progress' },
    }],
  },

  /* ── FUN ── */
  PARTY: {
    category: PRESET_CATEGORIES.FUN,
    label: '🎉 Party Time',
    content: '🎉 **PARTY TIME** 🎉\nLet\'s gooooo!',
    embeds: [{
      title: '🎉 PARTY TIME 🎉',
      description: 'Everyone is invited! Let\'s celebrate!',
      color: 0xEB459E,
      image: { url: 'https://media.giphy.com/media/3o85xnoIXebk3xYxqM/giphy.gif' },
      fields: [
        { name: 'Date', value: 'Right now!', inline: true },
        { name: 'Location', value: 'Voice Channel 1', inline: true },
        { name: 'BYOB', value: '✅', inline: true },
      ],
      footer: { text: '🎊 Party hard!' },
    }],
  },
  COFFEE: {
    category: PRESET_CATEGORIES.FUN,
    label: '☕ Coffee Break',
    content: '☕ **Coffee break** ☕\nBRB.',
    embeds: [{
      title: '☕ Coffee Break',
      description: 'Gone for a coffee. Will be back in 10.',
      color: 0x8B4513,
      image: { url: 'https://media.giphy.com/media/3o6Zt2AHRPqCqWgFTO/giphy.gif' },
      fields: [
        { name: 'Status', value: '☕ Caffeinating', inline: true },
        { name: 'ETA', value: '10 minutes', inline: true },
      ],
      footer: { text: 'Coffee > Code' },
    }],
  },
  PIRATE: {
    category: PRESET_CATEGORIES.FUN,
    label: '🏴‍☠️ Pirate Code',
    content: '🏴‍☠️ **YARRR!**\nPrepare to be boarded!',
    embeds: [{
      title: '🏴‍☠️ PIRATE CODE TRANSMISSION',
      description: 'YARRR! This be a pirate message!\n\n*The code be more what ye\'d call guidelines than actual rules.*',
      color: 0x8B4513,
      fields: [
        { name: 'Ship', value: 'The Black Pearl', inline: true },
        { name: 'Captain', value: 'Jack Sparrow', inline: true },
        { name: 'Treasure', value: '🏆', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif' },
      footer: { text: 'Dead men tell no tales' },
    }],
  },
  MOON: {
    category: PRESET_CATEGORIES.FUN,
    label: '🌙 Moon Landing',
    content: '🌙 **One small step...**',
    embeds: [{
      title: '🌙 That\'s one small step for man...',
      description: 'One **giant leap** for mankind.\n\n🚀🌕👨‍🚀',
      color: 0x808080,
      image: { url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif' },
      fields: [
        { name: 'Mission', value: 'Apollo 11', inline: true },
        { name: 'Date', value: 'July 20, 1969', inline: true },
        { name: 'Crew', value: 'Armstrong, Aldrin, Collins', inline: false },
      ],
      footer: { text: '🌕 "The Eagle has landed."' },
    }],
  },
  ZALGO: {
    category: PRESET_CATEGORIES.FUN,
    label: '👾 ZALGO TEXT',
    content: 'H̴̡̢̛̛ę̸̧̡ ̵̢̛̛̛ç̸̡̢ơ̸̡̢m̸̨̧̡ę̸̧̡s̸̨̧̡',
    embeds: [{
      title: 'Z̴̡̢̛Ą̸̧̡L̵̢̛̛Ģ̸̡̢Ơ̸̡̢',
      description: 'H̴̡̢̛̛ę̸̧̡ ̵̢̛̛̛ç̸̡̢ơ̸̡̢m̸̨̧̡ę̸̧̡s̸̨̧̡',
      color: 0xEB459E,
      footer: { text: 'Z̴̡̢̛Ą̸̧̡L̵̢̛̛Ģ̸̡̢Ơ̸̡̢' },
    }],
  },
  /* ── PEN-TESTING ── */
  C2_HEARTBEAT: {
    category: PRESET_CATEGORIES.PEN_TEST,
    label: '📡 C2 Heartbeat',
    content: '```\n[BEACON] Callback received\n[+] Target: windows-workstation-04\n[+] User: Administrator\n```',
    embeds: [{
      title: '📡 C2 Beacon — Check-In',
      description: 'Implant **PHANTOM-04** has called home.',
      color: 0x57F287,
      fields: [
        { name: 'Host', value: 'WIN-B3R7K2M9', inline: true },
        { name: 'User', value: 'NT AUTHORITY\\SYSTEM', inline: true },
        { name: 'IP', value: '`10.0.1.47`', inline: true },
        { name: 'OS', value: 'Windows 11 Pro (build 22631)', inline: true },
        { name: 'AV', value: 'Windows Defender (disabled)', inline: true },
        { name: 'Uptime', value: '3d 14h 22m', inline: true },
        { name: 'Last Cmd', value: '`whoami /all`', inline: false },
      ],
      image: { url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif' },
      footer: { text: 'Beacon interval: 60s | Jitter: 15%' },
    }],
  },
  EXFIL_TOKENS: {
    category: PRESET_CATEGORIES.PEN_TEST,
    label: '🔑 Token Harvest',
    content: '```\n[EXFIL] Token dump received\nSource: discord_client_07\n```',
    embeds: [{
      title: '🔑 Discord Token Harvest',
      description: 'Authentication tokens exfiltrated from target machine.',
      color: 0xED4245,
      fields: [
        { name: 'Source', value: 'Discord Token', inline: true },
        { name: 'Tokens', value: '3 found', inline: true },
        { name: 'Account', value: 'user@example.com', inline: true },
        { name: 'Token 1', value: '`NDcyODIxMjg...`', inline: false },
        { name: 'Token 2', value: '`NjM1OTAwMTI...`', inline: false },
        { name: 'Token 3', value: '`ODExMzQwNTI...`', inline: false },
      ],
      image: { url: 'https://media.giphy.com/media/3o7btT1TCEO6SgqJFK/giphy.gif' },
      footer: { text: 'Tokens valid: 3/3' },
    }],
  },
  EXFIL_CREDS: {
    category: PRESET_CATEGORIES.PEN_TEST,
    label: '🔐 Credential Dump',
    content: '```\n[EXFIL] Credentials harvested\nSource: Chrome Local State\n```',
    embeds: [{
      title: '🔐 Saved Credentials Exfiltrated',
      description: 'Credentials extracted from browser password manager.',
      color: 0xFEE75C,
      fields: [
        { name: 'Browser', value: 'Chrome v126', inline: true },
        { name: 'Entries', value: '42 saved', inline: true },
        { name: 'Master', value: 'Not encrypted', inline: true },
        { name: 'discord.com', value: '`user: pass123`', inline: false },
        { name: 'github.com', value: '`dev: ghp_token...`', inline: false },
        { name: 'gmail.com', value: '`admin: p@ssw0rd`', inline: false },
      ],
      footer: { text: 'Dumped via DPAPI injection' },
    }],
  },

  /* ── DISCORD FORMATTING ── */
  EVERYONE_PING: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '📢 @everyone Ping',
    content: '@everyone **ATTENTION** — This is a test of the webhook ping system.',
    embeds: [{
      title: '📢 @everyone — Broadcast Test',
      description: 'This message contains an **@everyone** mention.\n\nIf you can see this, the webhook has permission to ping all members.',
      color: 0xED4245,
      fields: [
        { name: 'Type', value: 'Ping Test', inline: true },
        { name: 'Scope', value: '@everyone', inline: true },
        { name: 'Action', value: 'Check permissions', inline: false },
      ],
      footer: { text: 'If this is annoying, revoke @everyone from the webhook' },
    }],
  },
  HERE_PING: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '📍 @here Ping',
    content: '@here **Heads up** — Quick notification test via webhook.',
    embeds: [{
      title: '📍 @here — Online Members',
      description: 'This message pings all **online** members via `@here`.',
      color: 0xFEE75C,
      fields: [
        { name: 'Type', value: '@here Ping', inline: true },
        { name: 'Scope', value: 'Online only', inline: true },
      ],
      footer: { text: 'Only online members are pinged' },
    }],
  },
  CUSTOM_PROFILE: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '🎭 Custom Name + Avatar',
    content: 'Check out my new look!',
    embeds: [{
      title: '🎭 Custom Webhook Profile',
      description: 'This message uses a **custom username** and **avatar URL**.\n\nSet `username` and `avatar_url` at the top level of the JSON payload to override the default webhook identity.',
      color: 0xEB459E,
      fields: [
        { name: 'username', value: '`"My Custom Name"`', inline: true },
        { name: 'avatar_url', value: '`"https://..."`', inline: true },
      ],
      image: { url: 'https://media.giphy.com/media/26BRqBTrCUSMMhLiI/giphy.gif' },
      footer: { text: 'This only works with the JSON body directly, not via Discord UI' },
    }],
    generate: (body) => {
      // Custom profile preset: wraps body with username + avatar_url
      const base = JSON.parse(body || '{}');
      base.username = 'Agent Phoenix';
      base.avatar_url = 'https://i.imgur.com/0tGqT0G.png';
      return JSON.stringify(base, null, 2);
    },
  },
  DOUBLE_EMBED: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '🧱 Double Embed',
    content: 'This message has **TWO embeds** — testing multi-embed support.',
    embeds: [
      {
        title: '🔷 Embed One',
        description: 'This is the first embed in a multi-embed message.',
        color: 0x5865F2,
        fields: [{ name: 'Position', value: '1 / 2', inline: true }],
        footer: { text: 'Embed 1 of 2' },
      },
      {
        title: '🔶 Embed Two',
        description: 'This is the second embed. Discord supports up to 10 embeds per webhook.',
        color: 0xEB459E,
        fields: [{ name: 'Position', value: '2 / 2', inline: true }],
        footer: { text: 'Embed 2 of 2' },
      },
    ],
  },
  EMPTY_EMBED: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '⬛ Minimal Embed',
    content: null,
    embeds: [{
      title: 'Minimal Embed',
      color: 0x5865F2,
      footer: { text: 'Just a title + color — nothing else' },
    }],
  },
  MARKDOWN_SHOWCASE: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '📝 Markdown Showcase',
    content: `**Bold Text** | *Italic* | ~~Strikethrough~~ | __Underline__
**Bold with *nested italic* inside**
> Blockquote line
> Multi-line blockquote with *markdown* inside
||Spoiler text — click to reveal||
\`inline code\` and \`\`\`json
{
  "language": "JSON",
  "highlighted": true
}
\`\`\`
- Bullet list item
- Another bullet
1. Numbered item
2. Second numbered item
[Discord](https://discord.com) · <#000000> (channel mention)`,
    embeds: [{
      title: '📝 Discord Markdown Reference',
      description: 'This message demonstrates all supported Discord markdown formatting.\n\n**Bold** · *Italic* · ~~Strikethrough~~ · `code` · > quote · ||spoiler||',
      color: 0x5865F2,
      fields: [
        { name: 'Text', value: '**Bold** · *Italic* · ~~Strike~~ · __Under__ · `inline`', inline: false },
        { name: 'Blocks', value: '```code block``` · > quote line', inline: false },
        { name: 'Links', value: '[text](url) · <#channel> · <@user>', inline: false },
        { name: 'Lists', value: '- items\n- like\n- this', inline: true },
        { name: 'Spoiler', value: '||hidden text||', inline: true },
        { name: 'Headers', value: 'Not supported in embeds', inline: true },
      ],
      footer: { text: 'Full markdown reference' },
    }],
  },
  CODE_BLOCKS: {
    category: PRESET_CATEGORIES.DISCORD_FORMATS,
    label: '💻 Multi-Lang Code',
    content: '```python\ndef hello():\n    print("Hello from Python!")\n    return 42\n\nhello()\n```\n```javascript\nfunction hello() {\n  console.log("Hello from JS!");\n  return 42;\n}\n\nhello();\n```\n```rust\nfn hello() -> i32 {\n    println!("Hello from Rust!");\n    42\n}\n\nlet _ = hello();\n```',
    embeds: [{
      title: '💻 Multi-Language Code Blocks',
      description: 'Testing syntax highlighting across multiple languages in one message.',
      color: 0x57F287,
      fields: [
        { name: 'Python', value: '```python\ndef test():\n    pass\n```', inline: true },
        { name: 'JavaScript', value: '```js\nfunction t() {}\n```', inline: true },
        { name: 'Rust', value: '```rust\nfn t() {}\n```', inline: true },
        { name: 'JSON', value: '```json\n{"key": "value"}\n```', inline: true },
        { name: 'YAML', value: '```yaml\nkey: value\n```', inline: true },
        { name: 'HTML', value: '```html\n<div>hi</div>\n```', inline: true },
      ],
      footer: { text: 'Discord uses highlight.js for syntax coloring' },
    }],
  },
};

// Helper to get presets by category
function getPresetsByCategory() {
  const grouped = {};
  Object.values(PRESET_CATEGORIES).forEach(c => grouped[c] = []);
  Object.entries(PRESETS).forEach(([key, p]) => {
    const cat = p.category || PRESET_CATEGORIES.UTILITY;
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push({ key, ...p });
  });
  return grouped;
}

// Resolve variables in content/embeds (called at send time)
function resolvePresetVariables(payload) {
  const str = JSON.stringify(payload);
  const resolved = str
    .replace(/\{\{timestamp\}\}/g, new Date().toISOString())
    .replace(/\{\{date\}\}/g, new Date().toLocaleDateString('en-GB'))
    .replace(/\{\{random\}\}/g, Math.random().toString(36).substring(2, 10))
    .replace(/\{\{uuid\}\}/g, 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    }))
    .replace(/\{\{user\}\}/g, ['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Ghost','Shadow','Neon','Viper'][Math.random() * 10 | 0]);
  return JSON.parse(resolved);
}
