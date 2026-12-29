---
layout: doc
outline: deep
lang: en-US
dir: ltr
title: "Power Outages and Slow Internet – the DNS Fix"
sidebar: "Iran Core"
description: "Why the internet gets weak during power outages, and how DNS can make things better"
date: 2025-10-12
editLink: true
head:
  - - meta
    - name: description
      content: Power outages and their effect on the internet, the problem with mobile towers, weak signal, and using DNS to improve things
  - - meta
    - name: keywords
      content: DNS, power outage in Iran, weak internet, dead tower batteries, internet problems, DNS tester, intra, dns tester, DoH, XStack
---

# Power Outages and the Story of the Internet Going Weak

<br/>
<p align="center">
  <img src="/dns/bts.jpg" alt="bts-1" width="1965px" />
</p><br/>

### You've probably experienced this too
The power goes out, and a little later your phone signal gets weak and the internet starts stuttering, even on 4G with that one bar of signal.

**The reason is very simple:** `mobile towers / BTS` need electricity to work. When the power goes out, these towers rely only on their backup batteries.

<br/>

## Why do the towers die?
- **Limited battery capacity:** most towers' batteries only last one to two hours.
- **Half-charged:** when outages are long and back to back, the batteries never get a chance to fully charge.
- **Tired batteries:** which is our problem — batteries whose life ended years ago. A lot of them are old now and just don't have the strength to keep the tower equipment running anymore.

## So, the result?

**The towers shut down one by one.**

Your phone is forced to connect to farther towers, ones in other neighborhoods where the power hasn't gone out yet.
Farther tower → weaker signal → congestion on the remaining towers → very little bandwidth → slow internet → constant drops and reconnects → fried nerves.

::: danger Note

If you see your phone isn't switching to another tower and the one you're connected to is in really, really bad shape, put the phone on `airplane mode ✈️` once, and a few seconds later take it out of that mode so it connects to a different tower — usually there's a better one available than the previous.

<br/>
<p align="center">
  <img src="/dns/bts-2.png" alt="bts-2" width="2500px" />
</p><br/>

:::

<br/>

# Why VPNs Don't Work Properly During Power Outages

Above we said why the signal dies and the internet gets weak with it. Now, with our whole lives filtered and sanctioned, we can't even connect to a VPN. My suggestion: at least turn on a DNS. It's better than plain internet — plenty of them get around most of the sanctions ISPs have slapped on sites and services.

## Why can DNS keep working when the internet is weak, but a VPN can't??

### A simple example to understand the difference between DNS and a VPN

- **A VPN** is like putting all your stuff in an armored truck and sending it down the road. Sure, it's safe, but it's heavy and slow, and it gets tiring and wearing.
-
- **DNS** is just like a mailman who asks someone outside — someone who isn't a bastard like our own ISP — for the exact address of the destination, and comes back. Light and fast, no drama.

<br/>

### Why is a VPN useless when the internet is weak?
- It has to encrypt all your traffic → high volume → needs a stable connection → needs more bandwidth.
- When the signal and internet are weak, the VPN keeps dropping and reconnecting.

### Why does DNS work better?
- It only sends one small request (the site's address).
- It doesn't build a permanent tunnel like a VPN, so it's lighter and faster.
- It can also get around DNS filtering (for example, when the bastard ISP refuses to give the correct address of a site, so the site won't load — but when we connect to a DNS, it sends those requests over a secure path like `HTTPS` to another DNS server, like Cloudflare or Google, which don't have those restrictions. So it fetches the correct address of the sanctioned site for us, and the site loads easily).

<br/>

## Wrapping up

When the power goes out and the internet gets weak:
- A VPN becomes practically useless, because it needs a stable connection.
- DNS tools like **`Intra`** or **`Shekan`** are lighter and have a better chance of working.

<hr/><br/>

# Introducing a Good DNS

**So now the question:** which DNS is better?
In Iran there's no fixed answer to that, because it depends on the operator (one DNS is good for Shatel, another for Mokhaberat, another for Hamrah-e Aval).

For Mokhaberat fixed internet and Shatel mobile, I suggest testing the first or second of these DNS servers:

1. **dns.malw.lin:**

```rust
https://dns.malw.link/dns-query
```
<br/>

2. Or **Rethink DNS:**

```ruby
https://sky.rethinkdns.com/1:sBrAAAIAwgQAAdA-AgA=
```

<br/>

The list of sites and services whose sanctions `dns.malw.lin` can get around is huge, and there are some really interesting things on it, besides Instagram and Twitter and such. <br/>

::: details **List of supported sites**

• Bing Rewards
• Brawl Stars
• Canva
• ChatGPT
• Clash of Clans
• Clash Royale
• Claude
• DeepL
• Deezer
• ElevenLabs
• ElevenReader
• FitBit
• GeForce Now
• Gemini API
• Gemini
• GitHub Copilot
• Google AI Studio
• Google Jules
• Google Stitch
• Grok
• Guilded
• Imgur
• JetBrains Datalore
• Microsoft Copilot
• NotebookLM
• Notion
• OpenAI API
• Parsec
• Spotify
• Tidal
• TikTok
• Tria
• Truth Social
• WikiDot
• Xbox Cloud Gaming
• Xbox
• Twitch

:::


Besides DoH, this DNS service offers other types too, especially IPv4/IPv6.

For use in the Private DNS section in Android phone settings:
```
dns.malw.link
```

For use in Firefox and Chrome browsers and the Intra app:
```
https://dns.malw.link/dns-query
```

For use on **iOS**:

```
https://info.dns.malw.link/dns.malw.link.mobileconfig
```

And for use in an ADSL modem, Windows, and Linux:

- **IPv4**

```
84.21.189.133
```
```
64.188.98.242
```

- **IPv6**

```
2a12:bec4:1460:d5::2
```
```
2a01:ecc0:2c1:2::2
```

How to use these DNS servers in the excellent Intra app is written in the next section of this note. [See it](#intra)

<br/>

## DNS Tester

This is where Mr. Mansour [The Darkness][MA]'s excellent tester comes to our rescue.
Just make sure the VPN is off, open one of the links below, hit the check option, and wait for it to list the results for you.

<Ltr>

::: tabs

== GitHub

https://darknessshade.github.io/DNS-Tester

== Cloudflare

https://dns-tester.pages.dev

:::

</Ltr>

<br/>
<p align="center">
  <img src="/dns/DNS-1.png" alt="DNS-Tester" width="1080px" />
</p>
<br/>

After that, copy whichever DNS had the best ping and put it in the **Intra** app. That's it!


::: danger Screenshot

::: details Click to view

<br/>
<p align="center">
  <img src="/dns/DNS-2.png" alt="DNS-Tester-2" width="1080px" />
</p>

<br/>
<p align="center">
  <img src="/dns/DNS-3.png" alt="DNS-Tester-3" width="1080px" />
</p>

:::

<br/>


Don't forget to fork and star ✋🏿

[Mr. Mansour's GitHub link][TD]

The next tester I want to introduce has just come up, and it works exactly like Mr. Mansour's tester — follow the same instructions. Don't forget, the VPN should be off while testing.

- [dnsspeedtest.online][7]

<br/>

## Setting Up DoH in the Intra App {#intra}

Now that we've found the right DNS for our internet (with Mr. Mansour's tester, say), we need to add it in the **Intra** app.

It's very simple:

1. Open the **[Intra](#sources)** app and tap the settings icon (at the top, in the top-left corner of the screen).
2. Tap **Setting**.
3. Tap the first option, **Select DNS over HTTPS server**.
4. Tap **Custom server URL**.
5. Enter the **DoH** link we copied from the tester — for me, the tester's first suggestion was this:

```rust
https://dns.malw.link/dns-query
```

<br/>

Or even the completely free Rethink DNS service:
> You can create a DNS with your own rules from the [Rethink][8] website

```rust
https://sky.rethinkdns.com/1:sBrAAAIAwgQAAdA-AgA=
```

<br/>

6. Tap **Accept** and go back to the main screen.
7. On the main screen, tap the activation button so it starts working. If it's the first time, it'll ask you for a permission — tap OK to agree.

From now on, your internet uses this DNS to look up addresses, instead of the DNS your ISP chose.

With the DNS I've set, or lots of other DNS servers, on most connections YouTube, Instagram, Gemini, Twitter and such load without any problem, along with hundreds of services under the tyrannical sanctions 🤣 from Iran's side.

<br/>

::: tip 10 DNS servers for getting around sanctions

> Only tested whether the YouTube website opens, and they were all OK.

<Ltr>

● https://sky.rethinkdns.com/1:sBrAAAIAwgQAAdA-AgA=

● https://ada.openbld.net/dns-query

● https://dns.malw.link/dns-query

● https://unfiltered.adguard-dns.com/dns-query

● https://family.adguard-dns.com/dns-query

● https://dnspub.restena.lu/dns-query

● https://unfiltered.joindns4.eu/dns-query

● https://per.adfilter.net/dns-query

● https://syd.adfilter.net/dns-query

● https://adl.adfilter.net/dns-query

● https://adfreedns.top/dns-query

● https://resolver1.absolight.net/dns-query


</Ltr>

:::

<br/>

::: danger Screenshots of the Intra activation process

::: details Click to view the images

<br/>
<p align="center">
  <img src="/dns/intra-1.png" alt="Intra-1" width="1080px" />
</p><br/>

<br/>
<p align="center">
  <img src="/dns/intra-2.png" alt="Intra-2" width="1080px" />
</p><br/>

<br/>
<p align="center">
  <img src="/dns/intra-3.png" alt="Intra-3" width="1080px" />
</p><br/>

<br/>
<p align="center">
  <img src="/dns/intra-4.png" alt="Intra-4" width="1080px" />
</p><br/>

<br/>
<p align="center">
  <img src="/dns/intra-5.png" alt="Intra-5" width="1080px" />
</p><br/>

:::

<br/>

### Download links {#sources}

The Intra app is a product of the Jigsaw team (a Google subsidiary).

You can download the official, safe versions from these links:

<br/>

|     **Platform**     |   **Download links**     |
|:------------------:|:------------------------:|
|  Android           | [Google Play – Intra][1] |
|  Android installer | [APKMirror – Intra][2]   |
|  Project GitHub repo | [Jigsaw-Code/Intra][3] |
| Android installer  | [Shekan DNS][4]          |
|  iPhone - iOS      | [AppleStore - NEXT][5]   |
|  iPhone - iOS      | [AppleStore - CLOAK][6]  |


::: info Note

This app is mostly developed for **Android**. It has no official iOS version, but for desktop (Windows/Mac/Linux) you can use alternatives like **Nebulo**, or change the DNS manually.

:::

<br><br/>

## Testing the DNS Connection on Windows

On Windows, by running the command below in [PowerShell][9], you can test your own preferred DNS servers:

```shell
irm https://raw.githubusercontent.com/NiREvil/vless/main/edge/connectivity-test.ps1 | iex
```

After running the command, a few options are shown:

<Ltr>

**Commands:**

- `test` ← overall test of the system's default DNS

- `test -Quick` ← quick test — only the essential sites

- `test -Detailed` ← shows more detailed information

- `test -DNS 1.1.1.1` ← test Cloudflare's DNS

- `test -DNS 178.22.122.100` ← test Shekan's DNS

- `test -DNS 78.157.42.100` ← test Electro's DNS

- `test -DNS 8.8.8.8 -Quick` combining parameters — quick test of Google's DNS

</Ltr>

::: info **Note**

For the first three commands, just open PowerShell and run the command. But for the later commands, because we want to test a custom DNS like Electro, Cloudflare, etc., these servers first have to be temporarily applied to the system — so PowerShell must be run as `Administrator`. You don't need to do anything else; it makes this change itself when the test starts, and after the test finishes, it puts the system's default DNS back in place itself.

:::

[1]: https://play.google.com/store/apps/details?id=app.intra
[2]: https://www.apkmirror.com/apk/jigsaw/intra/
[3]: https://github.com/Jigsaw-Code/Intra
[4]: https://shecan.ir/tutorials/
[5]: https://apps.apple.com/us/app/nextdns/id1463342498
[6]: https://apps.apple.com/us/app/dnscloak-secure-dns-client/id1452162351
[7]: http://dnsspeedtest.online
[8]: https://rethinkdns.com/configure
[9]: https://diana-cl.github.io/Diana-Cl/wa/#%D9%85%D8%B1%D8%AD%D9%84%D9%87-%DB%B1-%D8%A8%D8%A7%D8%B2-%DA%A9%D8%B1%D8%AF%D9%86-powershell-%D8%A8%D8%B9%D9%86%D9%88%D8%A7%D9%86-%D9%85%D8%AF%DB%8C%D8%B1
[XS]: https://t.me/devefun/4681
[TD]: https://github.com/darknessshade/
[MA]: https://telegram.me/mansor427
