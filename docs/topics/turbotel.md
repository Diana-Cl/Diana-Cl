---
layout: doc
outline: deep
lang: fa-IR
dir: rtl
title: "توربوتل"
sidebar: "توربوتل"
description:  "راه‌حل‌های رفع مشکل کرش کردن توربوتل"
date: 2025-9-29
editLink: true
head:
  - - meta
    - name: description
      content: راه‌حل‌های رفع مشکل کرش کردن توربوتل
  - - meta
    - name: keywords
      content: کرش کردن توربوتل
---

# توربوتل 
> تلگرام غیر‌رسمی و مشکلات پیرامون آن‌ها

<br/>

## 🧸 جدول مطالب

- [راه‌حل آسون](#اول)
- [راه‌حل نه خیلی آسون :rofl:](#دوم)

<br/>

[توربوتل][T] کرش می‌کنه، بزنی رو پروفایل کسی یا بخوای وارد تنظیماتش بشی پرتت می‌کنه بیرون، مشکل از فایل من یا فایل اون‌یکی نیست، خود نسخه اصلی مارکت گوگل‌هم سکته‌ای شده :rofl: ولی نسخه‌های مود یکم بیشتر، چون توسعه‌دهنده‌ **قهبه‌ی** برنامه تصمیم گرفته دیدن تبلیغات رو اجباری بکنه، قبلا از یه راه تبلیغاتو تزریق می‌کرد الان از سه‌ چهار جا، تو [کانال تلگرام][1] خودشونم اینجوری نوشته: 

<Ltr>

:::tabs

== English

Make sure to watch the ads, otherwise you may face an error while using TurboTel. If you don’t watch the ads every day, you won’t be able to open other users’ profiles.  

== پارسی

حتماً تبلیغات را تماشا کنید، در غیر این صورت ممکن هنگام استفاده از توربوتل با مشکل مواجه شوید. اگر هر روز تبلیغات را تماشا نکنید، نمی‌توانید پروفایل کاربرهای دیگر را باز کنید.

:::
</Ltr>

باشه چشم اصغر آقا شما امر کن، فقط لطفا یکم آهسته‌تر پیش برید که بتونم نوت‌برداری کنم :writing_hand: عررررررر

ولی به درک، چون فکر می‌کنم میشه درستش کرد، از دیروز که واسه خودم و چندا از بچه‌ها حل شده. دوتا راه داریم واسه حل مشکل: 

- [راه حل آسون](#اول)
- [راه حل نه خیلی آسون](#دوم)


<br/>

### توضیحات غیرضروری

- [هرچیزی که نیازه درباره Cache تلگرام بدونیم](#کش)
  - [کش‌ها دقیقا چی هستن](#کش-چیه)
  - [انواع کش در تلگرام](#انواع-کش)
    - [کش مدیا - (Media Cache)](#کش-مدیا)
    - [کش متن - (Local Database)](#کش-دیتابیس)
  - [چرا باید کش رو پاک کنیم؟؟](#دلایل-حذف-کش)
  - [نحوه پاکسازی کش مدیا](#پاکسازی-کش-مدیا)
    - [روی موبایل (اندروید و iOS)](#روی-موبایل)
    - [روی دسکتاپ (ویندوز و مک](#روی-دسکتاپ)
    - [پاکسازی خودکار کش‌ها](#پاک-سازی-خودکار)
  - [نحوه پاکسازی کش لوکال دیتابیس](#پاکسازی-کش-دیتابیس)
  - [جمع‌بندی مطالب مرتبط با Cache](#جمع-بندی)
  - [عیب‌یابی و رفع‌ مشکلات](#عیب-یابی)


## راه‌حل اول {#اول}
راه آسون رو اول می‌گم، توربوتل رو حذف کرده و از اول نصب کنید، تمام مشکلات حل میشه. (دیگه بعدش بکاپ قدیمی رو نباید بزنید. فقط بکاپ جدید)

تنها کاری که لازمه بکنید یه **Clean Install** کردنه، یه نصب تر و تازه. جزئیات خاصی نداره و این چند سطر رو برای دوستان سالخورده خودم می‌نویسم چون ممکنه حواسشون نباشه. شما حرفه‌ای‌ها غلط کردید بامن که بخونید اصلا لزومی نداره که بخونید این‌ها رو :smirk: :facepunch:

### نصب تلگرام موقت {#تلگرام-موقت}

بهتره یه تلگرام دیگه رو گوشیتون نصب باشه، حالا اصلی غیر اصلی مهم نیست، هرچی، فرض می‌کنم که هیچی نصب نداشتید، از مارکت گوگل یا وب‌سایت تلگرام اصلی رو نصب کنید:

<Ltr>

- [play.google.com/store/telegram.messenger][2]
 
- [telegram.org/android][3]
</Ltr>

**بریم برای لاگین کردن.**
 
::: tip **نکته**

- بعد از اینکه شمارتون رو وارد کردید، کد ورود داخل توربوتل براتون ارسال میشه توسط سرویس اعلان تلگرام.

- اگه روی توربوتل چندتا اکانت داشتید برای بقیه هم این پروسه رو تکرار کنید و داخل تلگرام اصلی که نصب کردید لاگین کنید همه‌رو.
:::

### غیرفعال‌سازی دانلود خودکار رسانه {#رسانه}

و هم‌چنین حواستون باشه به محض ورود به تلگرام همیشه تو هر نسخه‌ای برید از تنطیمات از بخش **Data Storage**یا **داده‌ها و ذخیره‌سازی** سه تا گزینه‌ای که واسه دانلود خودکار رسانه‌ها هستن خاموش کنید.

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/1.png" alt="Telegram-Auto-Download" width="1080px" />
</p>
:::
<br/>

### لغو نصب توربوتل {#حذف-توربو}

حالا که لاگین کردن تو تلگرام موقتمون تموم شد نوبت به حذف توربوتل می‌رسه. پیشنهاد می‌کنم توربوتل رو **Clear Cache** و هم‌چنین **Clear Data** (این دو مرحله خیلی مهم نیستن فقط برای محکم‌کاری‌ بودن). فارسیش میشه پاک کردن حافظه پنهان و پاک کردن داده، از کجا اینکارو بکنید؟؟

اگه توی منوی گوشی چند ثانیه دستتون رو نگه‌دارید رو آیکون هر برنامه‌ای، یه سری چیزا بالا میاد مثل گزینه حذف کردن، اضافه کردن به صفحه اصلی، ویجت و غیره، ما با اون آیکون گرد گوشه کادر کار داریم، یه گردالوعه کوچیکه که وسطش هم علامت تعجب داره، تقریبا این شکلی :information_source:

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/2.png" alt="App-Settings" width="1080px" />
</p>
:::
<br/>

بزنید روش تا تنظیمات مربوط به اون برنامه «توربوتل» باز بشه، حالا اگه منو فارسی هستید وارد قسمت **فضای ذخیره سازی** بشید اگه منو انگلیسی هستید اسم اون قسمت **Storage**عه، بعد پاک کردن حافظه پنهان و پاک کردن داده رو بزنید.

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/3.png" alt="Clear-Cache" width="1080px" />
</p>
:::
<br/>

بعد برگردید یه صفحه عقبتر و **لغو نصب** یا همون **Uninstall** رو بزنید از ریشه حذف بشه.

حالا دوباره توربوتل رو نصب کنید. اگه از قبل ذخیره نکردید از تو انباری می‌تونید مثل همیشه دانلود کنید:

<Ltr>

> - [telegram.me/new_folder][4]
</Ltr>

و لاگین کنید به اکانتتون (کد ورود داخل اون تلگرام موقته که نصب کردید ارسال میشه).

حالا همه چی عین ساعت کار می‌کنه. 
تنها مشکل تفاوت ساختار تنظیمات اضافی توربوتل نسخه `v11` با `v12` جدید بود.

> - بازم می‌گم خاموش کردن سه تا گزینه‌ی [دانلود خودکار رسانه](#رسانه) تلگرام یادتون نره.

<br/>

## راه‌حل دوم {#دوم}

**رفع مشکل از طریق ایجاد فایل بکاپ از تنظیمات توربو**

همونطور که گفتم مشکل ما مغایرت تنظیمات اضافی توربوتل بین نسخه‌های `v11` و `v12` بودش، کاری که می‌گم رو انجام بدید.

قبل از هرکاری این چهارتا تا لینک رو کپی کنید و بفرستید تو پیام‌های ذخیره‌شده‌ی یا هرجای دیگه‌ای داخل توربوتل که دم‌دست باشن:

<br/>

```Elixir
**1.** telegram.me/turbosettings/backup.backupRow

**2.** telegram.me/mtmanager

**3.** diana-cl.github.io/Diana-Cl/topics/turbotel

**4.** telegram.me/addtheme/REvil
```
 
<br/>

### مدیریت فایل اندروید {#مدیریت-فایل}

نمی‌دونم رو‌ گوشیاتون چه برنامه‌ای برای مدیریت فایل نصب هست و اصلا می‌تونید یه فایل با فرمت xml رو ویرایش کنید یانه، اگه این‌جور برنامه‌ای ندارید، پیشنهاد می‌کنم **MT Manager** رو نصب کنید، واسه هر قشری واسه هرکاری تا ابد کافیه براتون. از کانال رسمی خودش دانلود و نصب کنید از لینک **`شماره 2`** که گفتم بغرستید تو پیام‌های ذخیره شده دم دستتون بمونه. اون فایل که اسمش ساده‌ست نصب کنید، جلوش clone و target و این‌چیزا ننوشته. 

حالا ازتون می‌خوام که لینک **`شماره 1`** رو داخل توربوتل باز کنید، روی گزینه **Save Settings** کلیک کرده و یه اسم دلخواه بذارید و **OK** بزنید.

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/4.png" alt="Backup-and-Restore" width="1080px" />
</p>
:::
<br/> 

هدف فقط این بود فولدر **TurboTel** و یه فایل با اکستنشن **xml** توی فولدر **Download** در حافظه گوشی ایجاد بشه.

### جای‌گذاری کد جدید {#کد}

حالا **MT Manager** رو باز کنید، از **Storage** گوشیتون فولدر **Download** رو پیدا کرده و وارد شید، یه فولدر به اسم **TurboTel** خواهید دید، اصولا باید توی این مسیر باشه: 

<Ltr>

> storage/emulated/0/Download/TurboTel
</Ltr>

وارد که شدید داخلش یه فایلی هست با همون اسمی که یکم قبل خودتون ساختید، فایل بکاپه مثلا، الان باید هرچی که داخل این فایل هست رو با چیزی که من میدم جایگزین کنید.  

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/5.png" alt="MT-Manager" width="1080px" />
</p>
:::

<br/>

[این کـد XML](#بکاپ) رو کپی کنید [^1] بعد برگردید سراغ **MT**.

داخل فایل تو یه جایی از صفحه دوبار ضربه بزنید تا گزینه‌های بیشتر نمایش داده بشن.

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/6.png" alt="MT-Tools" width="1080x" />
</p>
:::

**حالا با توجه به اسکرین‌شات بالا، به ترتیب روی این گزینه‌ها بزنید:**
- انتخاب همه
- جایگذاری
- ذخیره  

**خب ۹۹٪ از کارمون تموم شد.**

کافیه برگردید داخل توربوتل و لینک **`شماره 2`** رو باز کنید، بازم برگشتید سراغ بخش بکاپ، این‌بار گزینه **Restore Settings** رو بزنید و همون فایل بکاپی که یکم قبل ویرایش کردیم انتخاب کنید. بعد از وارد کردن این بکاپ که متناسب با نسخه **v12** بود مشکل کرش کردن برنامه حل میشه. اصولا بعدش توربوتل یک‌بار ری‌استارت میشه و خب بدون مشکل می‌تونید ازش استفاده کنید.

پیشنهاد می‌کنم یک‌بار **Clear cache** هم بزنید براش نفسش باز بشه :satisfied:، اکه چیز خاصی درباره فایل‌های کش نمی‌دونی [دنبالم بیا](#کش).

<br/>

## محتوای فایل بکاپ خودمون {#بکاپ}

<br/>

```xml
<?xml version='1.0' encoding='utf-8' standalone='yes' ?>
<map>
    <boolean name="ads_native_main" value="false" />
    <boolean name="ads_native_profile" value="false" />
    <boolean name="ads_native_chat" value="false" />
    <int name="profile_ad_count" value="0" />
    <int name="ads_full_proxies" value="0" />
    <int name="ads_full_changes" value="0" />
    <string name="admob_id"></string>
    <string name="admob_interstitial"></string>
    <string name="admob_app_open"></string>
    <string name="admob_native"></string>
    <string name="ads_f_list"></string>

    <string name="url">https://raw.githubusercontent.com/NiREvil/vless/refs/heads/main/edge/assets/Manifest/TurboTel-Settings</string>
    <string name="remote_lnk"></string>
    <string name="mini_link">https://F_NiREvil.t.me</string>
    <string name="mini_text">All Turbotel team developers are either motherfucking assholes or cocksucking faggots.</string>
    <boolean name="mini_alert_show" value="false" />
    <boolean name="mini_alert" value="false" />

    <int name="join_counter" value="0" />
    <boolean name="confirm_join" value="true" /> <boolean name="iranian" value="false" />
    <int name="drawer_icons" value="0" />
    <boolean name="keep_contacts" value="true" />
    <boolean name="invisible" value="true" />
    <boolean name="itabs_profile" value="true" />
    <boolean name="exact_count" value="true" />
    <int name="delay_native_req" value="180" />
    <boolean name="full_instead_native" value="false" />
    <boolean name="turbo_face" value="false" />
    <int name="medium_font_pos" value="8" />
    <boolean name="always_expand" value="true" />
    <int name="delay_full" value="4" />
    <int name="chea_count" value="21" />
    <int name="member_long_touch" value="1" />
    <string name="turbo_check_style">MaxLinesPro</string>
    <boolean name="enable24HourFormat" value="true" />
    <boolean name="avatar_as_drawerbg" value="true" />
    <string name="normal_font_path">/data/user/0/ellipi.messenger/files/vazir.ttf</string>
    <boolean name="copy_sender" value="false" />
    <boolean name="add_to_dm" value="false" />
    <boolean name="cancel_download_on_closing" value="false" />
    <boolean name="back_basges" value="false" />
    <int name="group_avatar_touch" value="3" />
    <boolean name="bar_centerbtn" value="false" />
    <boolean name="hide_contacts_dialogs" value="false" />
    <boolean name="name_title" value="true" />
    <int name="delay_app_open" value="8" />
    <boolean name="show_dtm" value="true" />
    <boolean name="turbo_face_title" value="false" />
    <boolean name="acc_indicator" value="false" />
    <boolean name="fast_edit" value="false" />
    <int name="avatar_tr" value="22" />
    <int name="cat_id" value="0" />
    <boolean name="show_hnotification" value="false" />
    <int name="delay_native_seen" value="180" />
    <boolean name="disable_stories" value="false" />
    <boolean name="indonesian" value="false" />
    <int name="mono_font_pos" value="5" />
    <boolean name="reaction_menu" value="true" />
    <boolean name="malaysian" value="false" />
    <boolean name="uzbek" value="false" />
    <boolean name="bottom_overlay" value="true" />
    <int name="avatar_tl" value="22" />
    <int name="editor_font_size" value="15" />
    <boolean name="chat_unlocked" value="false" />
    <int name="turbo_bubble_style" value="2" />
    <boolean name="title_center" value="true" />
    <boolean name="tface_ios_style" value="false" />
    <boolean name="menu_context_blur" value="true" />
    <boolean name="show_deleted" value="true" />
    <boolean name="avatar_in_action" value="true" />
    <int name="avatar_bl" value="22" />
    <boolean name="start_main_camera" value="true" />
    <int name="avatar_br" value="22" />
    <boolean name="hide_round_avatar" value="true" />
    <boolean name="editor_translator" value="false" />
    <string name="mono_font_path">/data/user/0/ellipi.messenger/files/rmono.ttf</string>
    <boolean name="only_unmuted" value="true" />
    <boolean name="turbo_face_search" value="false" />
    <boolean name="downloads_icon" value="false" />
    <string name="italic_font_path">/data/user/0/ellipi.messenger/files/ritalic.ttf</string>
    <boolean name="chat_contact_status" value="false" />
    <boolean name="ios_chat" value="true" />
    <boolean name="loop_all_videos" value="true" />
    <boolean name="always_expand_bio" value="true" />
    <boolean name="for_pro" value="true" />
    <boolean name="use_fingerprint" value="false" />
    <boolean name="bookmark" value="true" />
    <boolean name="edit_pencil" value="false" />
    <boolean name="chatbar" value="true" />
    <boolean name="blur_drawerbg" value="true" />
    <boolean name="confirm_forward" value="false" />
    <boolean name="copy_part" value="false" />
    <boolean name="gif_autod_profile" value="false" />
    <int name="tabs_style" value="0" />
    <boolean name="keep_selection" value="true" />
    <boolean name="darken_drawerbg" value="true" />
    <boolean name="reactions_on_bottom" value="false" />
    <boolean name="multi_for" value="true" />
    <string name="medium_font_path">/data/user/0/ellipi.messenger/files/vazir_bold-medium.ttf</string>
    <boolean name="auto_pause_video" value="true" />
    <boolean name="sender_as_channel" value="false" />
    <boolean name="dis_counters" value="true" />
    <int name="sticker_size1" value="12" />
    <boolean name="hide_anim_emoji_tabs" value="true" />
    <int name="italic_font_pos" value="4" />
    <boolean name="first_run_3108" value="true" />
    <int name="contact_avatar_touch" value="3" />
    <int name="action_snow_effect" value="0" />
    <boolean name="add_to_save" value="true" />
    <boolean name="persian_date" value="true" />
    <boolean name="account_unlocked" value="false" />
    <int name="normal_font_pos" value="7" />
    <boolean name="keep_opened_chats" value="true" />
</map>
```

<br><br/> 

# هرچیزی که نیازه درباره فایل‌های کش تلگرام بدونیم {#کش}

وقتی از تلگرام استفاده می‌کنیم، برنامه برای اینکه سرعتش بالا باشه و هر بار لازم نشه همه‌چیز رو از اینترنت دانلود کنه، میاد و یه سری فایل‌های کوچولوی بند‌انگشتی موقتی روی حافظه گوشی یا کامپیوتر ذخیره می‌کنه. به این فایل‌ها می‌گیم **Cache** یا همون حافظه پنهان.

## کش‌ها دقیقا چی هستن؟ {#کش-چیه}

**کش در واقع یه جور حافظه موقته**

مثلا، وقتی یه عکس یا مثلا [این ویدیوی لانا][Lana] رو رو توی تلگرام باز می‌کنی، اون ویدئو روی حافظه دستگاهت پنهونی ذخیره می‌شه تا چندروز بعد که دوباره رفتی کانال و از کنار ویدئوی لانا گذشتی و دلت خواست دوباره ببینیش دیگه این‌بار منتظر نمونی که دانلود بشه، همون‌روز اولین‌بار که بازش کردی دانلود شده و یه گوشه از حافظه دستگاه پنهون شده تا این‌بار خیلی سریع‌ بجای دانلود شدن از سرور تلگرام از حافظه گوشیت باز بشه.

وقتی داخل یه چت شخصی یا کانال یا گروه یا etc اسکرول می‌کنی، بجز مدیا، متن‌ها و کاراکتر‌های خاص پیام‌ها و نوشته‌های روی‌آیکون‌ها و ساعت ‌ تاریخ‌ها و یه سری چیز‌های متنی دیگه هم توی دیتابیس محلی ذخیره می‌شن تا نیاز نباشه دوباره از سرور لود بشن.

- **پس کش باعث می‌شه که
   تجربه کاربری روون‌تر باشه، اما اگه همین کش زیاد بشه می‌تونه حافظه گوشی رو قشنگ پر کنه و بخاطر همینه که گاها می‌کنی تلگرامت داره سنگین‌کار می‌کنه و هنگ و لگ داره.

## انواع کش در تلگرام {#انواع-کش}

**تلگرام دو نوع کش اصلی داره.**

### 1. کش مدیا (Media Cache) {#کش-مدیا}

این بخش شامل همه فایل‌های چندرسانه‌ایه:

- عکس‌ها
- ویدیوها
- فایل‌های صوتی
- اسناد و استیکرها و گیف‌ها
- المان‌های اضافی اکانت‌های لاشیای پول‌دار (پرمیوم)

این‌ها معمولا بیشترین حجم رو می‌گیرن. مثلا اگه توی یه گروه باشی که هر دقیقه ویدئو و موزیک و غیره می‌فرستن و توام همه رو باز می‌کنی و به هیچی نه نمیگی، کش مدیات می‌تونه تا چند گیگابایت از حافظه دستگاه رو اشغال کنه.

### 2. کش متنی یا دیتابیس محلی (Local Database) {#کش-دیتابیس}

این بخش مربوط به متن پیام‌هاست. تلگرام برای اینکه بتونی سریع توی چت‌ها جستجو کنی یا بدون اینترنت هم پیام‌های قبلی رو ببینی، متن‌ها رو توی یه دیتابیس محلی ذخیره می‌کنه.

::: tip **نحوه عملکرد Local DataBase Cache**

::: details مشاهده توضیحات

مثلا فرض کن دیروز یه سر اومده بودی گروه‌ ما و یه ربع دور همدیگه صحبت کردیم و بعدش رفتی، حالا اگه امروز اینترنت خودت رو خاموش کنی و دوباره بیای گروه؛ هم‌چنان می‌تونی تمام اون پیام‌هایی که دیروز موقع حضورت رد و بدل شده بودن رو ببینی.

یا فرض کن امروز رفتی داخل [کانال پروکسی تلگرام][6] آقا منصور، چندتا پروکسی برداشتی و رفتی، چند روز بعد تلگرامتو باز می‌کنی ولی پروکسی‌ها همه از کار افتادن، vpn هم نداری و تلگرام همچنان Loading باقی مونده، حالا بخاطر اینکه چند روز قبل به کانال پروکسی سر زده بودی و یه سری فایل کش توی **لوکال دیتابیس** ذخیره شده بودن دوباره حالا می‌تونی بدون نیاز به vpn یا پروکسی بری تو همون کانال و اسکرول کنی تا آخرین پست ارسال شده و چندتا از پروکسی‌هایی که تازه‌تر هستن فعال کنی.

- حجم این بخش معمولا کمتر از مدیاست، اما به مرور زمان می‌تونه بزرگ بشه، مثلا توی یکماه میتونه میانگین به پونصد مگابایت برسه.
:::

<br/>

## چرا باید کش رو پاک کنیم؟ {#دلایل-حذف-کش}

- آزاد کردن فضای ذخیره‌سازی گوشی، تبلت یا کامپیوتر
- رفع برخی باگ‌ها و مشکلات نرم‌افزاری برنامه
- افزایش حریم خصوصی  
  (مثلا وقتی نمی‌خوای هیچ فایل‌ و ردپایی روی دستگاهت بمونه)

## نحوه پاک کردن کش مدیا در تلگرام {#پاکسازی-کش-مدیا}

### روی موبایل (اندروید و iOS) {#روی-موبایل}

- وارد **Settings** بشو.
- برو به بخش **Data and Storage**.
- روی **Storage Usage** بزن.
- اینجا می‌تونی ببینی هر دسته از فایل‌ها  
  (عکس، ویدیو، اسناد و...) چقدر فضا گرفتن.  
- برای پاک کردن، روی **Clear Cache** بزن.  
  (اگه فقط می‌خوای بعضی فایل‌ها پاک بشن، می‌تونی انتخاب کنی.)

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/7.png" alt="TG-Media-Cache" width="1080px" />
</p><br/>

<p align="center">
  <img src="/turbotel/8.png" alt="TG-Media-Cache" width="1080px" />
</p>
:::

### روی دسکتاپ (ویندوز و مک‌بوک) {#روی-دسکتاپ}
- وارد **Settings** بشو.
- برو به بخش **Advanced**.
- گزینه **Manage Local Storage** رو انتخاب کن.
- حالا می‌تونی کش مدیا رو پاک کنی.

## نحوه پاک کردن کش متنی یا لوکال دیتابیس {#پاکسازی-کش-دیتابیس}
- وارد **Settings** بشو.
- برو به بخش **Data and Storage**.
- روی **Storage Usage** بزن.
- روی آیکون سه نقطه بالای صفحه در گوشه سمت راست (منوی انگلیسی) و بالا سمت چپ (منوی فارسی) بزن.
- روی **Clear Local DataBase** بزن.
- روی **Clear** بزن و چند ثانیه صبر کن تا تموم بشه.

::: details مشاهده اسکرین‌شات

<br/>
<p align="center">
  <img src="/turbotel/10.png" alt="Clear-Local-Database" width="1080px" />
</p><br/>

<p align="center">
  <img src="/turbotel/11.png" alt="Clear-Local-Database" width="1080px" />
</p>
:::
<br/>

### پاک‌سازی خودکار {#پاک-سازی-خودکار}
تلگرام یه گزینه داره به اسم **Auto-remove cached media** که می‌تونی تنظیم کنی مثلا هر ۳ روز، هر هفته یا هر ماه کش‌ها به صورت خودکار پاک بشن.  
اینو هر کس متناسب با نیاز خودش تنظیم می‌کنه، فرضا من تعیین کردم فایل‌های کش چت‌های خصوصی و سیو مسیجم ماهی‌ یک‌مرتبه حذف بشن، کش گروه‌ها هفته‌ای یک‌بار و کانال‌‌ و استوری‌ها هرروز حذف بشن.

::: details مشاهده اسکرین‌شات

<br/> 
<p align="center">
  <img src="/turbotel/9.png" alt="TG-Auto-Remove-Cached" width="1080px" />
</p>
:::
<br/>

- چرا هرروز یا هر هفته؟؟ چون استفاده‌ام از تلگرام زیاده و روزانه فقط چند گیگ فایل دانلود و آپلود می‌کنم و حقیقتا بجز همون لحظه دیگه بهشون نیاز ندارم پس نمی‌خوام تلگرامم سنگین کار کنه و حافظه گوشیمم پر بشه واسه همین تعیین کردم اینطوری در فواصل کوتاه و خودکار پاک بشن.

- ولی شما در نظر بگیر یکی دیگه هست که استفاده روتین می‌کنه از تلگرام مثل خیلی‌ها، میاد چندتا موزیک گوش میده چندتا کلیپ می‌بینه یا دوتا فایل pdf دانلود می‌کنه و میره، حالا این شخص اگه بخواد حالت خودکار رو بذاره روی روزانه یا هفته‌ای یک‌بار پاک شدن خب بدبخت میشه که هی می‌خواد بیاد همه چیزهایی که تازه دوروز پیش دانلود کرده بود دوباره دانلود کنه تا یه موزیک گوش بده، واسه این شخص بهتره که پاک‌شدن کش‌ها روی ماهی یک‌بار تنظیم بشن، یا مثلا هفته‌ای یکبار پاک بشن ولی سیو مسیج یا کانالی که از اونجا بیشتر دانلود انجام میده رو تو لیست استثناها قرار بده.

::: tip **`استثناء`**

برای تعیین کانال یا گروهی به لیست استثناء، تو بخش **Auto-remove cached media** باید روی هر کدوم از این‌ها که می‌خواستید بزنید

<Ltr>

- Private Chat's
- Group Chat's
- Channel's
- Story
</Ltr>

و بعد روی **Add exception** برنید و مورد دل‌خواهتون رو به لیست اضافه کنید تا هیچ‌گونه فایل کش از اون به‌طور خودکار پاک نشه.

<br/>
<p align="center">
  <img src="/turbotel/12.png" alt="Slider" width="1080" height="596" />
</p>
:::

<br/>

- یکم پایینتر تو همون صفحه‌ی **Storage Usage** یه بخشی بود که اسلایدر داشت، منظورم **`Maximum Cache Size`** بود، اسلایدر رو می‌تونیم از پنج گیگ تا حالت نامحدود تغییر بدیم، عقل و منطق میگه بازم هرکس نسبت به نیازش باید تعیین کنه، من میگم همون حداقل مقدار 5GB خیلی‌هم عالیه.

<p align="center">
  <img src="/turbotel/13.png" alt="Slider" width="1080" height="484" />
</p><br/>

> قرار بود یه کلمه بگم توربوتل رو چکار کنیم کرش نکنه، ببین ب کجا کشیده شد بحث :laughing:
<br/>

### جمع‌بندی {#جمع-بندی}
پس درنهایت متوجه شدیم که فایل‌های کش (چه در تلکرام چه هر اپلیکیشن دیگه‌ای) چیز بدی نیستن! برعکس باعث میشن برنامه سریع‌تر کار کنه و کلی صرفه‌جویی بشه در مصرف اینترنت. اما اگه گاهی وقتا بهش سر نزنیم، می‌تونه حافظه دستگاهت رو پر پر کنه. بهترین کار اینه که هر چند وقت یه بار کش رو پاک کنیم و یا پاک‌سازی خودکار رو فعال کنیم تا خیالمون راحت باشه.

<h4> کنجکاو باشید 🩶✋🏿 </h4><br/>

## عیب‌یابی و رفع مشکلات {#عیب-یابی}
اگه جایی از پروسه گیر کردید حتما توی گروه پیام بدید (حتما مشکلتون رو با جزئیات کامل توضیح بدید (مردمو محبور نکنید بیست‌سوالی راه بندازن) و مراحلی که برای برطرف کردنش طی کردید رو شرح بدید + درصورت بروز خطای خاصی ازش اسکرین‌شات بگیرید) تا بچه‌ها بتونن دقیق راهنمایی کنن.  

**لینک گروهمون:**

<Ltr>

- [NiREvil_GP.t.me][5]

</Ltr>

[^1]: گوشه سمت راستش آیکون کپی هست بزنید روش کپی میشه.

[T]: https://telegram.me/s/F_NiREvil/7016
[Lana]: https://telegram.me/F_NiREvil/7022
[1]: https://telegram.me/s/TurboTel/592
[2]: https://play.google.com/store/apps/details?id=org.telegram.messenger
[3]: https://telegram.org/android
[4]: https://telegram.me/new_folder_revil/3503
[5]: https://NiREvil_GP.t.me
[6]: https://telegram.me/ProxySkull
