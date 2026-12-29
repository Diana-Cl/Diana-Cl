---
layout: doc
outline: deep
lang: en-US
dir: ltr
title: "A personal readiness plan for infrastructure outages and crises"
sidebar: "Calm Before the Crisis"
description: "A practical guide to personal resilience against internet shutdowns, banking outages, power cuts and other infrastructure crises, with an engineering and risk-management mindset"
date: 2026-02-20
editLink: true
head:
  - - meta
    - name: description
      content: A practical guide to personal resilience against internet shutdowns, banking outages, power cuts and other infrastructure crises, with an engineering and risk-management mindset
  - - meta
    - name: keywords
      content: crisis preparedness, internet shutdown, banking outage, power cut, personal risk management, personal disaster recovery, personal resilience, family emergency plan, offline storage, backups
---

# 🧰 Personal Disaster Recovery Plan (P-DRP)
## Personal readiness for infrastructure outages, with an engineering mindset

<br/>
<p align="center">
  <img src="https://github.com/user-attachments/assets/2ae9f260-f44f-407a-ab4b-5d02910e0044" alt="First-Blood" width="1280px" />
</p><br/>

<h2>📚 Table of contents</h2>

[[toc]]

<br/>

::: tip Off-topic
Not about programming, which is what our group is for, but completely tied to "systems thinking" and risk management.

We all know the orange-headed attack is coming. It's definitely happening, only the timing is unclear. Let's not fool ourselves: war is certain, and like every time, it will come with the element of surprise. The least we can do right now is get our own heads, and the people around us, ready 🩶.
::: details Nobody brings an F-22 Raptor just to scare people
Or F-15s.  
Or two aircraft carriers of that size.  
They're calmly, patiently equipping their friends and allies in the region, so that if this delusional, unstable regime decides to kick out, nothing in any country in the region gets hurt, and casualties and damage stay at zero.

Other countries care about even one of their people's lives. Even one. And our regime? In all this time, when even a kid knows a full-scale war could break out at any moment, have you seen these people say one word about what to do when the fighting starts?? Do shelters even exist in Iran?  
Have you ever heard one of them say what to do if a bomb or a missile lands near your home, what on earth we're supposed to do then?? No. They never say any of that, so we have to start sharing what we know ourselves, from our own experience and from the useful stuff out there on the web.
:::

<br/>

Just like in programming we plan for failure (backup, redundancy, failover, …),
in the real world, infrastructure outages like:

- Internet cut or restricted
- Banking networks down
- Supply chains stopped
- Power cuts
- Mobile networks down

are exactly those **single points of failure** that, if you haven't designed for them beforehand, take your whole "daily life system" down with them.

Given the wide outages we've seen during the protests and clashes of the past few years, it doesn't hurt to have at least a minimal
**Personal Disaster Recovery Plan (P-DRP)**.

> Not out of fear. Out of readiness ✋🏿

<br><br/>

## 👨‍💻 For the technical folks <Badge type="info" text="(Operational Continuity)" />

### 💳 Cash for at least 3 to 4 weeks
If the banking networks are cut or restricted, the payment rail is effectively dead. <br/>

### 🪪 Offline copies of essential documents
Scans of the following on a flash drive, preferably **encrypted** (with VeraCrypt, say):

- National ID card
- Birth certificate
- Passport
- Deeds and documents
- Medical prescriptions
- Insurance policies

> Cloud without internet = zero

<br/>

### 🔐 Offline backup of critical data
- Passwords (a password manager with an offline export)
- 2FA codes
- SSH keys
- Wallet seeds
- Licenses

If you lost access to GitHub or your email right now,
could you bring your work environment back up?

<br/>

### 🧱 A local mirror of your work tools
- Essential documentation
- Docker images
- Packages you need (pip / npm cache)
- Important repos on an external drive

Say you have no international internet for two weeks —
does your dev environment come up?
No? Then do the things above, so you don't get stuck.

<br/>

### 📞 Backup communications
- A list of essential numbers on paper
- A meeting point agreed with family in advance, in case the mobile network goes down

<br/>

### 🔋 Power bank and backup power
Power outage = router down = work down

Even a small UPS or high-capacity power banks that can at least keep local connectivity alive.

<br><br/>

## 👨‍👩‍👧‍👦 For everyone <Badge type="info" text="(General Readiness)" />

### 🥫 Basic supplies in storage <Badge type="danger" text="(at least 2 weeks)" />
- Drinking water
- Canned food
- Nuts and dried fruit
- Dry bread / biscuits
- Food with a long shelf life

<br/>

### 💊 Essential medicine
- Daily medication
- Painkillers
- General medicine
- A first aid kit

<br/>

### 🔦 Basic gear
- Flashlight
- Spare batteries
- Lighter / matches
- A small battery radio
- A multi-tool knife

<br/>

### 🗺️ A family plan
- Alternative routes for getting around
- Safe places agreed in advance
- A plan for when communications are cut

<br/>

### 🚗 Fuel and getting around
- Tank at least half full
- Vehicle in working order
- Know the emergency exit routes

<br/>

### 📄 Physical copies of documents
One folder with:
- Copies of ID documents
- Essential phone numbers
- Addresses
- Important medical information

<br/>

## 🧠 Wrapping up

We do all this design work for 99.9% uptime on our services,
but for the uptime of our daily lives we usually have no plan B at all.

::: tip This isn't political advice, it's engineering advice:

- **Hope for the best, design for the worst.**

:::
