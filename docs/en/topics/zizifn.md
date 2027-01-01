---
layout: doc
outline: deep
lang: "en-US"
dir: ltr
title: "ZiZifn Worker Setup Guide"
sidebar: "Serverless runtime"
description: "Step-by-step guide to deploying the project five ways: one-click button, copy-paste, GitHub Actions and Cloudflare Pages, and generating VLESS proxy configs"
date: 2027-1-1
category: "Tools & Servers"
icon: "⚙️"
editLink: true
head:
  - - meta
    - name: description
      content: Complete guide to deploying a VLESS proxy on Cloudflare Workers and Pages with the one-click button, copy-paste, GitHub Actions and direct upload, with an external panel, an obfuscated build, multi-account support, NAT64 and ProxyIP selection
  - - meta
    - name: keywords
      content: Serverless Runtime, cloudflare worker, cloudflare pages, vless proxy, github actions, deploy button, copy paste, javascript obfuscator, github pages, zizifn, wrangler deploy, nat64, proxyip, multi account
---

# Complete Setup & Deployment Guide {#intro}

**Step-by-step guide to forking, configuring the security secrets, running the GitHub Action, and getting your VLESS subscription links**

<br/>
<p align="center">
  <img src="/zizifn/pic.png" alt="Zizifn-Main-Page" >
</p>
<p align="center">
  <img src="/zizifn/pic-2.png" alt="Zizifn-Main-Page" >
</p><br/>

The **zizifn** project is a secure proxy config based on the VLESS-WS-TLS/TCP protocol, written entirely in JavaScript (the old Rust/WASM module is retired and removed, and protocol header parsing is now done in plain JavaScript). Its panel is served separately from the worker, on GitHub Pages, and at deploy time the worker code is first bundled and obfuscated, then run on a Cloudflare Worker with the Wrangler tool. To get this project running on your own account, follow the steps below one by one.

<br/>

> Note: all you need is a Cloudflare account. With the copy-paste and Pages direct-upload methods you don't even need a GitHub account; see the methods below.

## What's new in the latest version {#changes}

- **Five deployment methods**: the one-click Cloudflare button, copy-paste from the release, GitHub Actions, and Cloudflare Pages via direct upload or Git integration ([Deployment methods](#deploy-methods))
- **External panel on GitHub Pages**: the panel is no longer inside the worker bundle; at runtime the worker fetches the panel template from GitHub Pages (needs one activation step during setup, see [Step 4](#pages))
- **Obfuscated build**: at deploy time the worker code is bundled with esbuild and obfuscated with javascript-obfuscator, with a random seed on every build; only the final output gets deployed, not the raw source
- **Rust/WASM retired**: the Rust module is gone and the whole project is plain JavaScript; the deploy action now runs on Node only
- **Clash groups with `include-all`**: both Clash Meta output groups (the select group and the AUTO url-test group) use `include-all: true`, so every proxy joins the groups automatically
- **Fallback chain**: direct connection ← ProxyIP ← NAT64
- **ProxyIP selection** by country and risk score, right from inside the panel
- **Deploy to 4 accounts at once** with a single action run, with a custom name, ProxyIP and UUID for each worker
- **Option to unlock Google AI Studio and Gemini** with one checkbox at deploy time
- An Enhanced subscription link, made for the shitty state of Iran's internet, for the PattNG and v2rayNG clients.
- A dedicated **Clash Meta** subscription and fragment config building (PattNG) inside the panel.

::: tip About Cloudflare errors 1101 and 1102
Error **1101** on paper means the worker code threw an exception at runtime, and **1102** means the worker went over its resource limits (CPU or memory). But practical experience with this project has shown that for this family of workers, uploading the raw source has for a while now come back with 1101 even before the code runs, and no log gets recorded either; that's why every deployment method of this project uses the ready obfuscated build, never the raw source. If you run into one of them, see the [troubleshooting](#troubleshooting) section.
:::

<br/>

## 📚 Table of contents
- [Introducing the project](#intro)
- [Recent changes](#changes)
- [Deployment methods](#deploy-methods)
  - [One-click button](#one-click)
  - [Copy-paste from the release](#copy-paste)
  - [Cloudflare Pages](#cloudflare-pages)
- [Step 1: Fork the repository](#fork)
- [Step 2: Get an API token from Cloudflare](#token-time)
  - [Create a token with Worker edit access](#api-token)
- [Step 3: Set up the secrets on GitHub](#enviroments)
- [Step 4: Enable GitHub Pages](#pages)
- [Step 5: Run the GitHub Action](#manual-deploy)
- [Step 6: Deploy to multiple accounts at once](#multi-account)
  - [Add a new account](#new-acc)
  - [A custom name for each worker](#names)
  - [When a value can come from several places, which one wins?](#which)
- [Step 7: Fix Gemini and Google AI Studio not opening](#gemini)
- [How to use it](#how)
  - [Accessing the management panel](#access)
  - [Getting the subscription link](#sub)
    - [Subscription link examples](#sub-ex)
- [Some panel features](#panel)
  - [Network information](#network)
  - [The Xray Core Clients card](#xray-core)
  - [NAT64 fallback](#nat64)
  - [Choosing your own ProxyIP](#proxyips)
  - [Fragment builder](#fragment)
  - [Your own clean IPs](#define-ips)
    - [More explanations](#pattng)
- [Troubleshooting](#troubleshooting)

<br/>

## Deployment methods {#deploy-methods}

There are now five ways to get the project running. Whichever you pick, you end up with the same panel and the same configs; only the path differs:

| Method | Needs a GitHub account? | Needs a token & secrets? | Good for |
|-----|-----|-----|-----|
| [One-click button](#one-click) | Yes | No | Beginners; the easiest path |
| [Copy-paste from the release](#copy-paste) | No | No | Anyone with only a Cloudflare account |
| GitHub Actions (the steps below) | Yes | Yes | Multi-account deploys and the Gemini option live here |
| [Pages direct upload](#cloudflare-pages) | No | No | You want a `pages.dev` address |
| [Pages Git integration](#cloudflare-pages) | Yes | No | Auto-updates on every push, on Pages |

::: warning Always set your own UUID
Every method has a variable named `UUID` — it's your panel address and access key. If you don't set it, a public default UUID is used and anyone can open your panel. Generate a [Version 4 UUID][4] and use that.
:::

### One-click button {#one-click}

The easiest way. The orange **Deploy to Cloudflare** button sits in the [repository README][1]:

1. Click the button and sign in to Cloudflare and GitHub when asked. Cloudflare clones the repository into your GitHub account for you.

2. On the setup page, pick a Worker name and enter your own UUID in the `UUID` field.

3. Click **Deploy**. The obfuscated build is created and deployed automatically, and from then on every push to your cloned repository redeploys on its own.

4. Open your panel: `https://<your-worker>.<your-subdomain>.workers.dev/<UUID>`

### Copy-paste from the release {#copy-paste}

No fork, no Actions, no secrets. A ready-to-deploy build is published on the rolling [worker-build](https://github.com/NiREvil/zizifn/releases/tag/worker-build) release and rebuilt twice a day with a fresh seed:

1. Download `worker.js` from the release.

2. In the Cloudflare dashboard go to **Workers & Pages → Create → Worker**, pick a name and deploy the starter Worker.

3. Click **Edit code**, delete everything in the editor, paste the whole `worker.js` file and click **Deploy**.

4. In the Worker's **Settings → Variables and Secrets**, add a variable named `UUID` with your own UUID. `PROXYIP` and `WORKERNAME` are optional extras.

5. Open your panel: `https://<your-worker>.<your-subdomain>.workers.dev/<UUID>`

To update later, just download the fresh file and paste it again; your variables stay untouched. Only paste the release build, never the raw repository sources — the raw source can come back with error 1101.

### Cloudflare Pages {#cloudflare-pages}

The same Worker also runs on Pages, at `https://<your-project>.pages.dev/<UUID>`. Two ways in:

**Direct upload (no GitHub):**

1. Download `zizifn-pages.zip` from the same [worker-build](https://github.com/NiREvil/zizifn/releases/tag/worker-build) release; it contains the ready-to-deploy `_worker.js`.

2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Upload assets**, pick a project name and upload the zip file as-is — do not extract it.

3. In the project's **Settings → Variables and Secrets**, add the `UUID` variable (Production), then redeploy from the **Deployments** tab so the variable takes effect.

**Git integration (auto-updates):**

1. Fork the repository ([Step 1](#fork)).

2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and select your fork.

3. Set the build command to `npm install && npm run build:pages` and the build output directory to `dist-pages`. Only that directory; pointing the output at the repository root would publish the sources as public files.

4. Add the `UUID` variable under Environment variables and click **Save and Deploy**. Every push now redeploys automatically.

<br/>

The steps below walk through the **GitHub Actions** method — the one with simultaneous multi-account deploys and the Gemini unlock option.

<br/>

## Step 1: Fork the repository {#fork}

First you need to clone a copy of this project onto your own GitHub account.

1. Go to the project's main repository page [(link)][1]

2. At the top of the page, click the **Fork** icon (red arrow).

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic1.png" alt="How to fork the project on GitHub" width="1080px" />
</p>
:::

<br/>

3. On the next page you can pick a custom name for your fork, otherwise just click **Create fork** and the project moves over to your account.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic2.png" alt="How to fork the project on GitHub" width="1080px" />
</p>
:::

<br/>

## Step 2: Get an API token from Cloudflare {#token-time}

For the automatic deploy, GitHub Actions needs to connect to your Cloudflare account. For that we need two things:

- CloudFlare Account ID
- CloudFlare API Token

---
> We used to have to go into the Workers and Pages page and copy the Account ID from the bottom of the page, but now when you create the token it shows you the ID too, so we copy it from there.
>
>

<br/>

### Create a token with Worker edit access {#api-token}

1. Log in to the Cloudflare dashboard.

[![Cloudflare](https://img.shields.io/badge/LOGIN-Cloudflare-CD5700?logo=cloudflare&logoColor=F78100)][2]

[![Cloudflare](https://img.shields.io/badge/CREATE_ACCOUNT-Cloudflare-CD5700?logo=cloudflare&logoColor=F78100)][3]

[![Cloudflare](https://img.shields.io/badge/CREATE_API_TOKEN-Cloudflare-CD5700?logo=cloudflare&logoColor=F78100)][9]

2. After logging in, open the left-hand menu at the top of the page and type **api** in the **Quick search** box, then pick **Account API Tokens** from the suggestions.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic3.png" alt="Searching for the API token" width="1080px" />
</p>

<p align="center">
  <img src="/zizifn/pic4.png" alt="Selecting Account API Tokens" width="1080px" />
</p>
:::

<br/>

3. Click the **Create Token** button.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic5.png" alt="Clicking Create Token" width="1080px" />
</p>
:::

<br/>

4. Give your token a name, then from the ready-made templates (red arrow) click **Edit Cloudflare Workers**.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic6.png" alt="Choosing the token template" width="1080px" />
</p>
:::

<br/>

5. In the **Token Expiration** section, set an expiry window based on what you need, then click the review-and-create token option.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic7.png" alt="Choosing the Edit Workers template" width="1080px" />
</p><br/>

---
> Keep in mind that when the token expires, the worker doesn't stop working — you just can't deploy it through GitHub anymore. In that case you'd make a new token and swap it in for the old one in the repo settings, or pick No expire from the start so it never expires 🦦😂
:::

<br/>

6. On this page, copy the token that was created (red arrow). **This token is only shown once**, so if you want to use it on another account too, save it somewhere. The Account ID is also shown at the top of this page (yellow arrow) — copy that too, we'll need it in a bit. Once you're sure you've copied both, click **Done** to close the window; we're done with Cloudflare for now and can put it aside.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic9.png" alt="Copying the Cloudflare ID and token" width="1080px" />
</p>
:::

<br/>

## Step 3: Set up the secrets on GitHub {#enviroments}

Now you need to introduce the details you got to your forked repository on GitHub, so the action can authenticate with your Cloudflare account.

1. In your forked repository, go to the **Settings** tab.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic10.png" alt="Opening the repo settings" width="1080px" />
</p>
:::

<br/>

2. From the menu, click **Secrets and variables** and pick **Actions** from the submenu.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic11.png" alt="Selecting Actions" width="1080px" />
</p>
:::

<br/>
3. Click the **New repository secret** button and define the variables as in the table below:

| **Secret name** | **Status** | **Default value** | **Description** |
|---|:---:|---|---|
| `CLOUDFLARE_API_TOKEN` | ✔️ Required | - | Your Cloudflare token with permission to edit Workers (account #1). |
| `CLOUDFLARE_ACCOUNT_ID` | ✔️ Required | - | Your Cloudflare account ID (account #1). |
| `UUID` | ⭐ Recommended | On a manual action run, a random UUID is generated. On a push to `main`, the public UUID inside the repo is used | Your own dedicated [ID][4] (version 4). |
| `PROXYIP` | ⚙️ Optional | `di.nscl.ir` | A ProxyIP for routing traffic to services behind Cloudflare, [our ProxyIP repository][5] |
| `WORKERNAME` | ⚙️ Optional | The name in `wrangler.toml` (i.e. `0x00`) | The worker name for account 1. Only lowercase English letters, numbers and hyphens. |
| `ENABLE_GEMINI` | ⚙️ Optional | `false` | If you set it to `true`, the [Placement setting for Gemini](#gemini) is always applied. |

<br/>

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic12.png" alt="Creating secret 1" width="1080px" />
</p><br/>

<p align="center">
  <img src="/zizifn/pic13.png" alt="Creating secret 2" width="1080px" />
</p><br/>

<p align="center">
  <img src="/zizifn/pic14.png" alt="Creating the final secret" width="1080px" />
</p>
:::

<br/>

:::: danger Important notes
The first two variables (Cloudflare ID and token) are **required** — without them the worker can't be deployed. The rest are optional, but there's a security point about `UUID`:

  - If you leave the UUID field empty on a **manual** action run (Step 5) and you don't have a `UUID` secret either, the action generates a random [UUID][4] itself.
  - But on every **push to `main`**, if you don't have a `UUID` secret, it uses a default UUID that **everyone can see in the public repo**. Meaning anyone can open your panel and proxy. So definitely put a UUID of your own in the `UUID` secret. The action also shows you a warning in the log that the public UUID was used.

To see the generated UUID, go into the Cloudflare dashboard, open the worker, and in the **Settings** tab look at the **Variables and Secrets** section.

---
> A direct link into exactly this UUID section (and the other variables) is placed in the Deploy summary that's shown to you after the action run finishes; clicking it takes you straight to the UUID that was assigned to you.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic15.png" alt="Viewing the assigned ID" width="1080px" />
</p>

<p align="center">
  <img src="/zizifn/pic15-2.png" alt="GitHub Action run details" width="1080px" />
</p>
:::
::::

<br/>

## Step 4: Enable GitHub Pages {#pages}

The worker panel is no longer inside the worker code and is read at runtime from this repository's GitHub Pages, so before deploying you need to enable Pages once:

1. In your forked repository go to **Settings** and pick **Pages** from the side menu.

2. In the **Build and deployment** section, choose **Deploy from a branch**.

3. Set the branch to **main** and the folder to **/(root)**, then click **Save**.

4. Wait a minute or two for the panel template to be published at this address:

```text
https://<your-github-username>.github.io/<repository-name>/
```

::: warning Don't delete the `.nojekyll` file
This empty file at the repository root stops the site from being built with Jekyll. Without it, GitHub Pages treats the panel template placeholders (like `{{CONFIG_DREAM}}`) as template variables and empties them out, and the panel breaks.
:::

::: tip If your fork has a different name
If you forked the repository under a different name or account, change the `PANEL_URL` value at the top of `src/routes.js` to your own Pages address.
:::

<br/>

## Step 5: Enable and run the GitHub Action {#manual-deploy}

By default GitHub stops actions from running on forked repositories. You have to enable them once, then run them.

1. Go to the **Actions** tab at the top of your repository.

2. Click the green button

**I understand my workflows, go ahead and enable them**

so the actions are allowed to run.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic16.png" alt="Enabling actions" width="1080px" />
</p>
:::

<br/>

3. As in the screenshot below, on the left first click **All workflows** (red arrow), then pick the **☁️ Deploy Worker** workflow.

::: details View screenshot

<p align="center">
  <img src="/zizifn/pic17.png" alt="Selecting the workflow" width="1080px" />
</p>
:::

<br/>

4. On the right side of the page a narrow bar appears with a **Run workflow** button. Click it.

5. In the popup form that opens, you have the fields below. **All of them are optional** and only apply to this one run. If you leave them empty, the secrets or the system defaults are used.

| **Field** | **Description** |
|-----|-----|
| **Deploy to Account 1** to **4** | Account selection checkboxes. Every account you tick gets deployed. Only account 1 is ticked by default. Details in [Step 6](#multi-account). |
| **Worker names** | Worker names in account order, separated by commas (e.g. `alpha,,gamma`). Any empty slot uses the secret or the default name. |
| **Proxy IP** | A ProxyIP just for this run. Applies to all ticked accounts. |
| **UUID** | A UUID just for this run. Leave it empty and the secret or a random UUID is used. |
| **Unlock Google AI Studio & Gemini** | Ticking this moves the worker Placement onto Google Cloud. Details in [Step 7](#gemini). |

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic18.png" alt="RUN" width="1080px" />
</p>
:::

<br/>

6. Finally, click the green **Run workflow** button inside the form.
After thirty to sixty seconds, a green tick appears next to Deploy, meaning everything succeeded, and a little further down the same page a summary of this run's details is reported.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic19.png" alt="Deploy-success" width="1080px" />
</p>
:::

<br/>

7. After the run finishes, go to the run **Summary** page. The worker address, the account name and a direct link to the Cloudflare settings are there. The UUID is shown masked with asterisks for security (since the repo is public)

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic23.png" alt="Deployment summary" width="1055px" />
</p>
:::

<br/>

::: tip One-time variables
The values you enter in the popup form when you **Run workflow** are completely one-time and aren't saved in the repository settings. This is handy for quickly testing different ProxyIPs, or quickly changing the UUID by creating a new worker.
:::

<br/>

---
> **How it works**
> After you click **Run workflow**, GitHub spins up a cloud server, installs Node, bundles the worker code into a single file with esbuild and obfuscates it with javascript-obfuscator (with a random seed, so each run's output differs from the previous one), and deploys only that final output (`dist/worker.js`). A few moments later, a new Worker named `moonlight` is created in your Cloudflare account (or whatever name you set in the form or the secret).
>
> If you want to permanently change the worker's default name, you can do it from the first line of the [wrangler.toml][6] file in the repository, or through the secrets, which I'll explain further down.
>
> ::: tip Note
> Changing the worker name means a **new** worker is created with a new `workers.dev` address. The old worker with the old address stays in the dashboard and you have to delete it yourself.
> :::
>
> ::: details View screenshot
> <p align="center">
>   <img src="/zizifn/pic20.png" alt="worker name" width="1080px" />
> </p>
> :::
>
<br/>

## Step 6 (optional): Deploy to several Cloudflare accounts at once {#multi-account}

If you have more than one Cloudflare account, with a single action run you can deploy this same worker to **up to 4 accounts**. Each account has a "slot" (1 to 4), and each slot reads its own secrets.

**The secret naming rule:** slot 1 uses the same plain names as before (`CLOUDFLARE_API_TOKEN` and the rest), so if you only have one account nothing changes. Slot 2 onwards use the same names with an `_N` suffix, where `N` is the slot number:

| **Slot** | **Required secrets** | **Optional secrets / variables** |
|:---:|---|---|
| 1 | `CLOUDFLARE_API_TOKEN`<br/>`CLOUDFLARE_ACCOUNT_ID` | `UUID`, `PROXYIP`, `WORKERNAME`<br/>Variable: `CLOUDFLARE_ACCOUNT_LABEL` |
| 2 | `CLOUDFLARE_API_TOKEN_2`<br/>`CLOUDFLARE_ACCOUNT_ID_2` | `UUID_2`, `PROXYIP_2`, `WORKERNAME_2`<br/>Variable: `CLOUDFLARE_ACCOUNT_2_LABEL` |
| 3 | `CLOUDFLARE_API_TOKEN_3`<br/>`CLOUDFLARE_ACCOUNT_ID_3` | `UUID_3`, `PROXYIP_3`, `WORKERNAME_3`<br/>Variable: `CLOUDFLARE_ACCOUNT_3_LABEL` |
| 4 | `CLOUDFLARE_API_TOKEN_4`<br/>`CLOUDFLARE_ACCOUNT_ID_4` | `UUID_4`, `PROXYIP_4`, `WORKERNAME_4`<br/>Variable: `CLOUDFLARE_ACCOUNT_4_LABEL` |

### Add a new account {#new-acc}

1. In the repository go to

**Settings** → **Secrets and variables** → **Actions**

2. Create the two secrets `CLOUDFLARE_API_TOKEN_N` and `CLOUDFLARE_ACCOUNT_ID_N` (`N` is the empty slot number, i.e. 2, 3 or 4).

3. *(Optional)* Create a **Variable** (not a Secret) named `CLOUDFLARE_ACCOUNT_N_LABEL` and give it a readable name, e.g. `Personal` or `Client-A`. This name is shown in the deploy step name and on the summary page. To create it, go to the **Variables** tab on the same page. If you don't set it, the default name `Account N` is used.

4. *(Optional)* If this account should have a different `UUID`, `PROXYIP` or worker name, add the `UUID_N`, `PROXYIP_N` and `WORKERNAME_N` secrets too.

5. Next time you run the action manually, tick that account's checkbox.

::: details View screenshot

<p align="center">
  <img src="/zizifn/pic24.png" alt="Multi-account secrets" width="1080px" />
</p>

<p align="center">
  <img src="/zizifn/pic24-2.png" alt="Multi-account secrets2" width="1080px" />
</p>
:::

### A custom name for each worker {#names}

In the **Run workflow** form, fill in the **Worker names** field in slot order, separated by commas. For example, if you ticked accounts 1 and 3 and want their names to be `alpha` and `gamma`:

```text
alpha,,gamma
```

An empty slot (between two commas) means "for this account, use the secret or the default name". Names must only be lowercase English letters, numbers and hyphens, otherwise the action stops with an `Invalid worker name` error.

### When a value can come from several places, which one wins? {#which}

Always the first one from the top:

| **Setting** | **Priority** |
|-----|-----|
| Worker name | Worker names field (in slot order) →<br/>`WORKERNAME` or `WORKERNAME_N` secret →<br/>the name on the first line of `wrangler.toml` |
| UUID | UUID field in the form →<br/>`UUID_N` secret →<br/>`UUID` secret →<br/>a random UUID (manual run) or the default public UUID (push) |
| ProxyIP | Proxy IP field in the form →<br/>`PROXYIP_N` secret →<br/>Diana's hard-coded ProxyIP, `di.nscl.ir` |

::: tip A few practical notes
- A slot that isn't ticked is ignored completely. So you don't need to set anything for empty slots.
- If you tick a slot but haven't created its required secrets, that slot fails with a clear error but the other accounts deploy without a problem.
- On a normal push to `main`, only account 1 is deployed.
- If you fill in the form's UUID field, that same UUID applies to all ticked accounts. If you leave it empty and there's no secret either, each account gets its own separate random UUID.
:::

<br/>

## Step 7 (optional): Fix Gemini and Google AI Studio not opening {#gemini}

When the worker Placement is on its default setting, the worker runs close to the user, and from some locations the Google AI Studio and Gemini sites don't open through the config connection. If you have this problem, tick this option when running the action:

**Unlock Google AI Studio & Gemini**

Or if you want it always on, set the `ENABLE_GEMINI` secret to `true`.

When it's on, the action itself adds this setting to `wrangler.toml` at deploy time:

```toml
[placement]
region = "gcp:us-central1"
```

Meaning it runs the worker on Google Cloud (the `us-central1` region in the US), and that's why Gemini and AI Studio open without a problem.

::: warning Note
Because the worker goes and runs in the US instead of the nearest location (Turkey, UAE, Germany), **the ping may go up a bit**. If you don't need Google's services, leave this option off.
:::

To make sure it was applied, go into the worker in the Cloudflare dashboard and look at the **Placement** section in the settings (**Settings**).

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic25.png" alt="Placement setting" width="1080px" />
</p>
:::

---
> If you want to do this setting manually from inside the Cloudflare dashboard, our dear friend Mehdi explained it fully in [this article][Mehdi-Gemini].

<br/>

## How to use it {#how}

### Accessing the management panel {#access}
After deploying, just add your UUID to the end of your worker address:

`https://Your-workers.dev-URL/<UUID>`

**For example:**

`https://0x00.workers.dev/be0ff9df-1468-41a0-8865-796d1c6800db`

> If you haven't set a UUID and open the worker address without one, you'll see a 404 page explaining that a UUID is required, with a button to go to your worker's settings on Cloudflare.
>
> **To see the UUID:**
> → Cloudflare dashboard
> → Workers & Pages
> → the worker in question
> → Settings
> → Variables and Secrets
>
> A direct link into exactly this UUID section (and the other variables) is placed in the Deploy summary that's shown to you after the action run finishes; clicking it takes you straight to the UUID that was assigned to you.

<br/>

### Getting the subscription link {#sub}

The subscription link contains dozens of configs: various domains, clean Cloudflare IPs, a NAT64 config, and low-risk ProxyIP configs. These configs are labeled with the country name, host type and protocol, for example:

`🇺🇸US-Domain-1-TLS`

To get the subscription link automatically, use the `Import to ...` buttons inside the panel.

And if you want the subscription link manually, to use in other clients, just hold your finger on one of the `Import to ...` buttons for a few seconds (long touch). The browser asks your permission to copy the link (only once, forever); clicking `Allow` copies that client's subscription link for you.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic21.png" alt="Copy Subscription link" width="1080px" />
</p>
:::

#### Subscription link examples: {#sub-ex}

**For Xray Core clients:**
`https://0x00.workers.dev/xray/be0ff9df-1468-41a0-8865-796d1c6800db`

**For Singbox core clients:**
`https://0x00.workers.dev/sb/be0ff9df-1468-41a0-8865-796d1c6800db`

**For Clash Meta (mihomo) clients:**
`https://0x00.workers.dev/clash/be0ff9df-1468-41a0-8865-796d1c6800db`

**For PattNG Client:**
`https://0x00.workers.dev/xray-enhanced/be0ff9df-1468-41a0-8865-796d1c6800db`

---
> In all of these links you can set a custom name for the subscription by adding `?name=xxxx`. Persian names are supported too.

<br/>

## Some panel features {#panel}

### Network information {#network}
At the top of the panel you see two cards: **Proxy Server** (the ProxyIP host's information) and **Your Connection** (your own connection's information, including IP, location, ISP and your IP's risk percentage). The Refresh button fetches the information again. If the risk-score service doesn't answer, `N/A` is shown instead of a misleading number.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic26.png" alt="Network information" width="1080px" />
</p>
:::

### The Xray Core Clients card {#xray-core}
The main config and the Import buttons for Exclave, V2rayNG, Clash and Hiddify are here. Two notes:

- Pressing **Import to V2rayNG** opens a window asking the subscription type: **Normal** or **Enhanced** (made for PattNG).
  - The Enhanced subscription link can be added inside v2rayNG too, but since it doesn't support the cipher suites parameter, we recommend using this subscription inside the unmatched [PattNG] client.
- Pressing **Import to Hiddify** brings up a reminder saying that for the configs to work you need to change **Remote DNS** in the Hiddify client's settings from `tcp://8.8.8.8` or `udp://1.1.1.1` to Google's DoH, i.e. `https://8.8.8.8/dns-query`.

### NAT64 fallback {#nat64}
The worker's connection order goes like this:

`Direct connection → ProxyIP pool → NAT64`

If the direct connection and all the ProxyIPs fail and return no data, the worker converts the destination address to IPv4, puts it inside a `64:ff9b::/96` address, and connects through Cloudflare's NAT64 gateway. This is the last lifeline, especially when the ProxyIPs are down.

- It's **on** by default. To turn it off entirely, set the `NAT64` variable to `off`.
- In the panel, the **NAT64 Fallback** card has a switch that decides whether the config you copy has NAT64 on or off (the `?nat64=on` or `?nat64=off` parameter in the config path).
- A NAT64 config is also included in the subscriptions.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic27.png" alt="NAT64 card" width="1080px" />
</p>
:::

### Choosing your own ProxyIP {#proxyips}
This card in the middle of the panel shows the list of available ProxyIPs by country, with each IP's risk score:

1. Pick a country (Turkey, say).

2. Tick one or more IPs.

3. Copy that IP's **Xray** or **Singbox** config, or with the **Copy Xray** and **Copy Singbox** buttons above the list, copy all the ticked IPs at once.

Every config you copy from here has a `proxyip` parameter in its path that sets that IP as the fallback route for **that config only**. So with one click you have the ProxyIP of whatever country you want.

**Risk badge colors:** green means low risk, yellow medium, red high. The **Refresh** button fetches the list from the server again and bypasses the cache. (Better not to hammer it every minute for no reason, so our API doesn't get screwed 😉)

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic28.png" alt="ProxyIPs card" width="1080px" />
</p>
:::

::: tip About the cache
The ProxyIP search result is cached for 6 hours. On `*.workers.dev` addresses Cloudflare's cache doesn't work, so there the list is fetched fresh every time and it may take a little while, five seconds say. Custom domains don't have this problem.
:::

### Fragment builder {#fragment}
For the [PattNG][PattNG] client, this section builds you, live, a config containing the `fm` (Final Mask) and `cs` (cipher suites) parameters with fingerprint: `unsafe`:

- Three presets: **Default**, **Aggressive** and **Custom**.
- You can add, remove and reorder fragments, and manually change each one's `packets`, `lengths`, `delays` and `maxSplit` values.
- By choosing a **Fingerprint** and pressing the copy button, the final config is ready to use in PattNG.
- The **Visual** and **JSON** buttons switch the preview view, and **Reset to Default** puts everything back to how it started.

::: details View screenshot
<p align="center">
  <img src="/zizifn/pic29.png" alt="Fragment Builder" width="1080px" />
</p>  
:::

### Your own clean IPs {#define-ips}
At the bottom of the panel there's a **Define Custom Clean IPs** link. Enter your own clean IPs or domains (each on its own line, with an optional port like `188.114.97.6:8443`) and press **Save & Generate**. The panel builds an Xray config and a Singbox config for each one. This list is only stored in your own browser and isn't sent anywhere.

::: details View screenshot
<p align="center">
<img src="/zizifn/pic30.png" alt="Custom Clean IPs" width="1080px" />
</p>
<p align="center">
<img src="/zizifn/pic30-2.png" alt="Custom IP Nodes" width="1080px" />
</p>
:::

<br/>

## More explanations {#pattng}

<br/>

::: tip The difference between xray, xray-enhanced, sb and clash

#### The xray path {#xray}
For clients that use the Xray core, like:

v2rayNG, v2rayN MahsaNG, PattNG Hiddify, v2box, Nekoray, Streisand, Napsternet, NPVT, Happ, and etc.

<br/>

#### The xray-enhanced path {#enhanced}
A set of configs that come with the Patterniha parameters by default, i.e. Final Mask and Cipher suites and the unsafe value for the fingerprint. Besides the TLS configs, the TCP (no TLS) versions are in there too. For clients that use the Xray core and handle these parameters, like:

PattNG, v2rayNG

<br/>

#### The sb path {#sb}
For clients that use the SingBox core, like:

Nekobox, Exclave, Singbox, Husi, Karing, and etc.

<br/>

#### The clash path {#clash}
A complete Clash Meta (mihomo) config built directly by the worker itself, with no need for an external service (subconverter). Both config groups (the select group and the AUTO url-test group) use the `include-all: true` parameter, meaning all the generated proxies automatically join both groups and there's no need to list proxy names by hand.

<br/>

#### Clean Cloudflare IPs {#cleanip}
The IPs inside the configs come from the [NiREvil/vless][7] clean-IP repository; the IP update cycle is every 4 hours.
:::

<br/>

:::: tip Optimized configs
Recently [Patterniha][8], to fix the disruptions and constant disconnects (because of the shitty state of Iran's internet) and also to fix the low upload speed in configs generated with a Cloudflare Worker, suggested adding two parameters to the configs:

- Final Mask
- Cipher suites

To make the configs perform as well as possible, they also published a fork of v2rayNG called PattNG on their GitHub. That's why, next to the normal v2rayNG configs, we have another subscription called Enhanced, which imports the configs into your client ready-made with these new parameters included.

To use it, first download and install the PattNG client from the Patterniha GitHub repository, then from inside the panel click **Import to v2rayNG** and choose **Enhanced**.
[PattNG GitHub link][PattNG]

<br/>
<p align="center">
  <img src="/zizifn/pic31.png" alt="PattNG" width="1920px" />
</p><br/>
::::

<br/>

## Troubleshooting {#troubleshooting}

| **Problem** | **Cause and fix** |
|-----|-----|
| Error `No Cloudflare account selected` | No account checkbox is ticked. Tick at least one and run it again. |
| Error `Account #N is selected but its ... secrets aren't set` | You ticked slot N but haven't created the `CLOUDFLARE_API_TOKEN_N` and `CLOUDFLARE_ACCOUNT_ID_N` secrets. |
| Error `Invalid worker name` | The worker name must only be lowercase English letters, numbers and hyphens. |
| Deploy fails with an authentication or token error | The token must have **Edit Workers** access. If it has expired, make a new token and replace the secret. |
| I saw a public UUID warning in the action log | You haven't set the `UUID` secret. Make a dedicated UUID and put it in the secrets. |
| The panel shows a 404 "No UUID found" page | Open the address in the form `https://worker-address/<UUID>`. |
| Error **1101** | First of all, make sure you deployed the ready obfuscated build, not the raw repository source; manually pasting the raw code has been coming back with this exact error for a while. If an old worker keeps throwing 1101, delete it completely from the Cloudflare dashboard and rebuild it with one of the [deployment methods](#deploy-methods). Make sure GitHub Pages is enabled too ([Step 4](#pages)), because without it the panel can't be fetched. If it still persists, go into the worker in the Cloudflare dashboard and open the **Logs** section (or run `wrangler tail`) and send the error message to the folks in the [0x00] Telegram group so they can root-cause it. |
| The panel loads but every config shows `-1 ms` and `EOF` | A compatibility-date issue: from 2026-03-17 on, binary WebSocket frames are delivered as `Blob`. Current builds fix this in code, so update to the latest version. On an older build, set the project compatibility date under **Settings → Runtime** to `2025-09-01` and redeploy. |
| Error **1102** | The worker went over its CPU or memory limit. Look at the resource usage section in the logs. |
| The panel throws a `Panel fetch failed` error or loads incomplete | GitHub Pages isn't enabled, or the panel template isn't being served properly. Check [Step 4](#pages): the `main` branch and root folder should be selected, the `.nojekyll` file should be in place, and if you forked under a different name, `PANEL_URL` in `src/routes.js` should match your Pages address. |
| The risk score shows `N/A` | The risk-score service didn't answer. The rest of the panel works and it retries after a few minutes; if you see it's been hours or days and it still shows N/A, please let the folks in the [0x00] Telegram group know so they can fix the API. |
| Gemini or Google AI Studio doesn't open | Tick the **Unlock Google AI Studio & Gemini** option and deploy again. [Step 7](#gemini) |
| The ProxyIPs list is empty or slow to arrive | Press the Refresh button. On `workers.dev` addresses the cache doesn't work and the list is fetched fresh every time. |

<br/>

> <h3><p><b>Deployment Engine</b></p></h3>
>
> ▶ GitHub Actions runner (Ubuntu-26.04 VM)
> ▶ Cloudflare Wrangler Action v4
> ▶ Node.js (v24) + esbuild + javascript-obfuscator
>
> <br/>
>
> <h3><p><b>🪶 Credits</b></p></h3>
>
> [<img src="https://img.shields.io/badge/Original_Creator-zizifn-800000" />][zizifn]
> [<img src="https://img.shields.io/badge/Fork_%26_Optimization-NiREvil-800000" />][NiREvil]
> [<img src="https://img.shields.io/badge/Development_%26_Maintenance-Diana--Cl-800000" />][Diana]
> [<img src="https://img.shields.io/badge/IP_Risk_API_%26_Contributions-Mehdi_Hexing-800000" />][Mehdi]
>
> <br/>

<br/>

:::: danger Security warning
::: details Click to view the explanation

**Never enter sensitive Cloudflare tokens into the manual text input fields!**

The values you enter in the manual form are stored in the GitHub log history (the worker name, the ProxyIP, and the last four characters of the UUID), and if your repository is public, they're visible to everyone. Sensitive Cloudflare secrets must be registered through the path described in **Step 3** (the Repository Secrets section), so GitHub encrypts them and keeps them invisible.
:::
::::

[1]: https://github.com/NiREvil/zizifn
[2]: https://dash.cloudflare.com/login
[3]: https://dash.cloudflare.com/sign-up
[4]: https://www.uuidgenerator.net
[5]: https://github.com/NiREvil/vless/blob/main/sub/ProxyIP.md
[6]: https://github.com/NiREvil/zizifn/blob/7c71773c0663e0b492846f77b154d6e8a8e37613/wrangler.toml#L1
[7]: https://github.com/NiREvil/vless/blob/main/Cloudflare-IPs.json
[8]: https://t.me/patt_channel_x/93
[9]: https://dash.cloudflare.com/?to=/:account/api-tokens/create
[0x00]: https://telegram.me/NiREvil_GP
[zizifn]: https://github.com/zizifn/edgetunnel
[Diana]: https://github.com/Diana-Cl
[NiREvil]: https://github.com/NiREvil
[Mehdi]: https://github.com/mehdi-hexing
[Mehdi-Gemini]: https://mehdi-hexing.github.io/mehdi-hexing/topics/WorkerPlacementGemini
[PattNG]: https://github.com/patterniha/v2rayNG/releases
