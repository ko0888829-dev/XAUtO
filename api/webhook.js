const BOT_TOKEN = process.env.BOT_TOKEN || "9241066905:AAFbDT3i7I1e_gbo2kenGnjdHzhK2AdoBwA";
const WEBAPP_URL = process.env.WEBAPP_URL || "https://xauto-mine.vercel.app";
const COMMUNITY_URL = "https://t.me/PZM_Community";

// Serves your exact purple PRIZM coin logo SVG/image or hosted logo.png
const BANNER_PHOTO = `${WEBAPP_URL}/api/webhook?img=1`;

const TEXTS = {
  en: {
    welcome: "🔮 <b>Welcome to PZM Mining!</b>\n\nEnter the PRIZM Protocol and build your crypto mining journey on Telegram.\n\n⛏️ Collect PZM in the app\n🏗️ Upgrade levels up to LV 100\n💎 Earn instant referral rewards\n💸 Withdraw PZM at LV 3+\n👥 Invite friends and grow your crew\n\n👇 Start your journey with the button below.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  my: {
    welcome: "🔮 <b>PZM Mining မှ ကြိုဆိုပါတယ်!</b>\n\nTelegram ပေါ်မှာ PZM Token တွေ တူးဖော်ပြီး ဆုလာဘ်တွေ ရယူလိုက်ပါ။\n\n⛏️ App ထဲမှာ PZM များ စုဆောင်းပါ\n🏗️ Level 100 အထိ အဆင့်မြှင့်တင်ပါ\n💎 သူငယ်ချင်းဖိတ်ခေါ်ပြီး Bonus ရယူပါ\n💸 Level 3+ ပြည့်တာနဲ့ PZM ထုတ်ယူပါ\n\n👇 အောက်ပါခလုတ်ကို နှိပ်ပြီး စတင်လိုက်ပါ။",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  ru: {
    welcome: "🔮 <b>Добро пожаловать в PZM Mining!</b>\n\nПрисоединяйтесь к протоколу PRIZM и зарабатывайте токены в Telegram.\n\n⛏️ Собирайте PZM в приложении\n🏗️ Прокачивайте уровень до LV 100\n💸 Выводите PZM с уровня LV 3+\n👥 Приглашайте друзей и получайте бонусы\n\n👇 Нажмите кнопку ниже, чтобы начать.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  uk: {
    welcome: "🔮 <b>Ласкаво просимо до PZM Mining!</b>\n\nПочніть майнінг PRIZM прямо у Telegram.\n\n⛏️ Збирайте PZM у додатку\n🏗️ Підвищуйте рівень до LV 100\n💸 Виводьте PZM з рівня LV 3+\n👥 Запрошуйте друзів\n\n👇 Натисніть кнопку нижче.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  de: {
    welcome: "🔮 <b>Willkommen bei PZM Mining!</b>\n\nStarte dein PRIZM-Mining-Abenteuer auf Telegram.\n\n⛏️ Sammle PZM in der App\n🏗️ Upgrade bis Level 100\n💸 Auszahlung ab Level 3+\n👥 Lade Freunde ein\n\n👇 Starte jetzt über den Button unten.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  es: {
    welcome: "🔮 <b>¡Bienvenido a PZM Mining!</b>\n\nComienza tu aventura de minería PRIZM en Telegram.\n\n⛏️ Recolecta PZM en la app\n🏗️ Sube hasta el Nivel 100\n💸 Retira PZM desde Nivel 3+\n👥 Invita amigos y gana recompensas\n\n👇 Comienza con el botón de abajo.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  fr: {
    welcome: "🔮 <b>Bienvenue sur PZM Mining !</b>\n\nCommencez votre aventure de minage PRIZM sur Telegram.\n\n⛏️ Collectez des PZM\n🏗️ Améliorez jusqu'au Niveau 100\n💸 Retirez dès le Niveau 3+\n👥 Invitez vos amis\n\n👇 Commencez avec le bouton ci-dessous.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  pt: {
    welcome: "🔮 <b>Bem-vindo ao PZM Mining!</b>\n\nComece sua jornada de mineração PRIZM no Telegram.\n\n⛏️ Colete PZM no app\n🏗️ Evolua até o Nível 100\n💸 Saque PZM no Nível 3+\n👥 Convide amigos\n\n👇 Comece pelo botão abaixo.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  tr: {
    welcome: "🔮 <b>PZM Mining'e Hoş Geldiniz!</b>\n\nTelegram'da PRIZM madenciliğine hemen başlayın.\n\n⛏️ Uygulamada PZM toplayın\n🏗️ Seviye 100'e kadar yükseltin\n💸 Seviye 3+'ta PZM çekin\n👥 Arkadaşlarınızı davet edin\n\n👇 Aşağıdaki butonla başlayın.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  },
  ar: {
    welcome: "🔮 <b>مرحبًا بك في PZM Mining!</b>\n\nابدأ رحلة تعدين PRIZM على تيليجرام.\n\n⛏️ اجمع PZM داخل التطبيق\n🏗️ قم بالترقية حتى المستوى 100\n💸 اسحب أرباحك من المستوى 3+\n👥 ادعُ أصدقاءك\n\n👇 ابدأ رحلتك من الزر أدناه.",
    startBtn: "🚀 Start App",
    commBtn: "🌐 Community",
    langBtn: "🌍 Language"
  }
};

function getMainKeyboard(lang, refParam) {
  const t = TEXTS[lang] || TEXTS.en;
  const query = refParam ? `?ref=${encodeURIComponent(refParam)}&tgWebAppStartParam=${encodeURIComponent(refParam)}` : "";
  return {
    inline_keyboard: [
      [{ text: t.startBtn, web_app: { url: `${WEBAPP_URL}${query}` } }],
      [
        { text: t.commBtn, url: COMMUNITY_URL },
        { text: t.langBtn, callback_data: `open_lang:${refParam}` }
      ]
    ]
  };
}

export default async function handler(req, res) {
  // Serve official PRIZM Purple Banner PNG via quickchart/svg render if ?img=1 is requested
  if (req.method === "GET") {
    if (req.query && req.query.img === "1") {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
        <defs>
          <radialGradient id="bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#1e1035"/>
            <stop offset="100%" stop-color="#07080a"/>
          </radialGradient>
          <radialGradient id="coin" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#c026d3"/>
            <stop offset="55%" stop-color="#7e22ce"/>
            <stop offset="100%" stop-color="#4c1d95"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#bg)"/>
        <g transform="translate(275, 45) scale(2.5)">
          <circle cx="50" cy="50" r="48" fill="url(#coin)"/>
          <path d="M20 27 L50 82 L80 27 L41 27 L41 36 L65 36 L50 64 L30 27 Z" fill="#ffffff"/>
          <path d="M25 46 L16 55 L21 60 L30 51 Z M31 56 L22 65 L27 70 L36 61 Z" fill="#ffffff"/>
          <path d="M75 46 L84 55 L79 60 L70 51 Z M69 56 L78 65 L73 70 L64 61 Z" fill="#ffffff"/>
        </g>
        <text x="400" y="365" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#ffffff" text-anchor="middle" letter-spacing="6">PZM MINING</text>
        <text x="400" y="402" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#c084fc" text-anchor="middle" letter-spacing="4">PRIZM PROTOCOL • TELEGRAM</text>
      </svg>`;
      res.setHeader("Content-Type", "image/svg+xml");
      return res.status(200).send(svg);
    }
    return res.status(200).send("PZM Bot Active");
  }

  try {
    const update = req.body;
    // Use official DeDust PRIZM logo PNG so Telegram sendPhoto renders instantaneously without SVG restrictions
    const PZM_LOGO_URL = "https://assets.dedust.io/images/prizm.png";

    if (update.message && update.message.text && update.message.text.startsWith("/start")) {
      const chatId = update.message.chat.id;
      const parts = update.message.text.trim().split(/\s+/);
      const refParam = parts[1] || "";
      const t = TEXTS.en;

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          photo: PZM_LOGO_URL,
          caption: t.welcome,
          parse_mode: "HTML",
          reply_markup: getMainKeyboard("en", refParam)
        })
      });
    }

    if (update.callback_query) {
      const cb = update.callback_query;
      const chatId = cb.message.chat.id;
      const msgId = cb.message.message_id;
      const data = cb.data || "";

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callback_query_id: cb.id })
      });

      if (data.startsWith("open_lang:")) {
        const refParam = data.split(":")[1] || "";
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: "🌍 <b>Choose your language</b>",
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [
                [
                  { text: "🇬🇧 English", callback_data: `set_lang:en:${refParam}` },
                  { text: "🇲🇲 မြန်မာ", callback_data: `set_lang:my:${refParam}` }
                ],
                [
                  { text: "🇷🇺 Русский", callback_data: `set_lang:ru:${refParam}` },
                  { text: "🇺🇦 Українська", callback_data: `set_lang:uk:${refParam}` }
                ],
                [
                  { text: "🇩🇪 Deutsch", callback_data: `set_lang:de:${refParam}` },
                  { text: "🇪🇸 Español", callback_data: `set_lang:es:${refParam}` }
                ],
                [
                  { text: "🇫🇷 Français", callback_data: `set_lang:fr:${refParam}` },
                  { text: "🇵🇹 Português", callback_data: `set_lang:pt:${refParam}` }
                ],
                [
                  { text: "🇹🇷 Türkçe", callback_data: `set_lang:tr:${refParam}` },
                  { text: "🇸🇦 العربية", callback_data: `set_lang:ar:${refParam}` }
                ]
              ]
            }
          })
        });
      }

      if (data.startsWith("set_lang:")) {
        const [, lang, refParam = ""] = data.split(":");
        const t = TEXTS[lang] || TEXTS.en;

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/deleteMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, message_id: msgId })
        });

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            photo: PZM_LOGO_URL,
            caption: t.welcome,
            parse_mode: "HTML",
            reply_markup: getMainKeyboard(lang, refParam)
          })
        });
      }
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(200).json({ ok: true });
  }
}
