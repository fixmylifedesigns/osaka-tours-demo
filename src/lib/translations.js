// Every word on the site lives here, in three languages.
// To change a sentence, edit it in all three blocks (en, es, ja).

export const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "ja", label: "日本語" },
];

export const translations = {
  en: {
    nav: { tours: "Tours", waitlist: "Waitlist", faq: "FAQ", contact: "Contact" },
    hero: {
      eyebrow: "Osaka-based guide · Kyoto tours",
      title: "Your first time in Kyoto, with a friend who lives here.",
      subtitle:
        "Relaxed small-group tours in English and Spanish for first-time visitors, starting from Osaka. Tours open soon. Join the waitlist to get the first dates.",
      ctaPrimary: "Join the waitlist",
      ctaSecondary: "Ask a question",
      vertical: "京都へようこそ",
    },
    features: {
      kicker: "Why tour with me",
      title: "Kyoto without the stress",
      items: [
        {
          title: "Made for first-timers",
          text: "Which temples are worth it, how the trains work, how to bow, pay and eat. I explain the little things nobody tells you.",
        },
        {
          title: "In your language",
          text: "Tours in English or Spanish. I handle the Japanese, so you can just enjoy the day.",
        },
        {
          title: "We start in Osaka",
          text: "Meet me in Osaka and we ride to Kyoto together. No guessing which train or ticket to buy.",
        },
      ],
    },
    waitlist: {
      kicker: "Tours open soon",
      title: "Get the first tour dates",
      text: "Leave your email and you'll hear first when the calendar opens. No spam, just tour news.",
      placeholder: "your@email.com",
      button: "Join the waitlist",
      sending: "Sending…",
      success: "You're on the list! Check your inbox to confirm.",
      already: "You're already on the list. See you in Kyoto!",
      invalid: "Please enter a valid email address.",
      error: "Something went wrong. Please try again in a moment.",
      comingSoon: "The waitlist opens very soon. Please check back in a day or two!",
    },
    faq: {
      kicker: "Questions",
      title: "Frequently asked questions",
      items: [
        {
          q: "Who is your guide?",
          a: "I'm a Dominican tour guide who lives in Osaka. Spanish is my first language, I guide in English too, and I speak Japanese for everything along the way.",
        },
        {
          q: "Why a Dominican tour guide in Japan?",
          a: "Because I was a first-time visitor once too. I remember what surprised me and what confused me, and I know the places I'd show a friend. You get a local's knowledge with Caribbean warmth.",
        },
        {
          q: "When do tours start?",
          a: "Very soon. Join the waitlist and you'll be the first to get the dates.",
        },
        {
          q: "Do tours start in Osaka or Kyoto?",
          a: "Most tours meet in Osaka and we take the train to Kyoto together. That's under an hour. If you're staying in Kyoto, we can meet there.",
        },
        {
          q: "It's my first time in Japan. Is that OK?",
          a: "That's exactly who these tours are for. No Japanese needed and no question is too small.",
        },
      ],
    },
    shop: {
      kicker: "Demo · Stripe test mode",
      title: "Get the prompt that built this website",
      text: "A PDF with the exact prompt (and answers) used to build this site with AI: Next.js, GitHub, Netlify, Mailchimp, Netlify Forms and Stripe.",
      price: "$5",
      button: "Buy the PDF (test)",
      testNote: "Test mode, so no real money is charged. Use card 4242 4242 4242 4242, any future date and any CVC.",
      comingSoon: "Checkout opens very soon.",
    },
    contact: {
      kicker: "Contact",
      title: "Say hello",
      text: "Questions about Kyoto, dates or private tours? Send me a message.",
      name: "Name",
      email: "Email",
      message: "Message",
      button: "Send message",
      sending: "Sending…",
      success: "Thank you! Your message was sent. I'll reply soon.",
      error: "Your message couldn't be sent. Please try again.",
      invalid: "Please fill in your name, a valid email and a message.",
    },
    thankYou: {
      title: "Thank you!",
      text: "Your test payment went through. Here is your PDF:",
      button: "Download the PDF",
      noSession: "This page is for after checkout. Buy the PDF on the home page first.",
      back: "Back to the home page",
    },
    footer: {
      made: "Made in Osaka",
      photo: "Photo: Su San Lee on Unsplash",
      demo: "Demo website",
    },
  },

  es: {
    nav: { tours: "Tours", waitlist: "Lista", faq: "Preguntas", contact: "Contacto" },
    hero: {
      eyebrow: "Guía en Osaka · Tours por Kioto",
      title: "Tu primera vez en Kioto, con un amigo que vive aquí.",
      subtitle:
        "Tours tranquilos en grupos pequeños, en español e inglés, para quienes visitan por primera vez, saliendo desde Osaka. Muy pronto abrimos. Únete a la lista de espera para recibir las primeras fechas.",
      ctaPrimary: "Unirme a la lista",
      ctaSecondary: "Hacer una pregunta",
      vertical: "京都へようこそ",
    },
    features: {
      kicker: "Por qué conmigo",
      title: "Kioto sin estrés",
      items: [
        {
          title: "Pensado para primerizos",
          text: "Qué templos valen la pena, cómo funcionan los trenes, cómo saludar, pagar y comer. Te explico los detalles que nadie te cuenta.",
        },
        {
          title: "En tu idioma",
          text: "Tours en español o inglés. Yo me encargo del japonés y tú solo disfrutas del día.",
        },
        {
          title: "Salimos desde Osaka",
          text: "Nos vemos en Osaka y vamos juntos a Kioto. Sin adivinar qué tren o qué boleto comprar.",
        },
      ],
    },
    waitlist: {
      kicker: "Muy pronto",
      title: "Recibe las primeras fechas",
      text: "Deja tu email y serás de los primeros en saber cuándo abre el calendario. Sin spam, solo noticias de los tours.",
      placeholder: "tu@email.com",
      button: "Unirme a la lista",
      sending: "Enviando…",
      success: "¡Ya estás en la lista! Revisa tu correo para confirmar.",
      already: "Ya estabas en la lista. ¡Nos vemos en Kioto!",
      invalid: "Escribe un email válido, por favor.",
      error: "Algo salió mal. Inténtalo de nuevo en un momento.",
      comingSoon: "La lista de espera abre muy pronto. ¡Vuelve en uno o dos días!",
    },
    faq: {
      kicker: "Preguntas",
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Quién es tu guía?",
          a: "Soy un guía turístico dominicano que vive en Osaka. El español es mi idioma natal, también guío en inglés y hablo japonés para todo lo que haga falta.",
        },
        {
          q: "¿Por qué un guía dominicano en Japón?",
          a: "Porque yo también fui turista por primera vez. Recuerdo lo que me sorprendió y lo que me confundió, y sé qué lugares le enseñaría a un amigo. Conocimiento local con calor caribeño.",
        },
        {
          q: "¿Cuándo empiezan los tours?",
          a: "Muy pronto. Únete a la lista de espera y serás de los primeros en recibir las fechas.",
        },
        {
          q: "¿Los tours salen de Osaka o de Kioto?",
          a: "La mayoría salen de Osaka y vamos juntos en tren a Kioto. Son menos de una hora. Si te quedas en Kioto, nos vemos allí.",
        },
        {
          q: "Es mi primera vez en Japón. ¿Está bien?",
          a: "Justo para eso son estos tours. No necesitas hablar japonés y ninguna pregunta es demasiado pequeña.",
        },
      ],
    },
    shop: {
      kicker: "Demo · Stripe en modo prueba",
      title: "Consigue el prompt que creó este sitio",
      text: "Un PDF con el prompt exacto (y las respuestas) que se usó para crear este sitio con IA: Next.js, GitHub, Netlify, Mailchimp, Netlify Forms y Stripe.",
      price: "5 US$",
      button: "Comprar el PDF (prueba)",
      testNote: "Modo prueba: no se cobra dinero real. Usa la tarjeta 4242 4242 4242 4242, cualquier fecha futura y cualquier CVC.",
      comingSoon: "El pago abre muy pronto.",
    },
    contact: {
      kicker: "Contacto",
      title: "Escríbeme",
      text: "¿Preguntas sobre Kioto, fechas o tours privados? Mándame un mensaje.",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      button: "Enviar mensaje",
      sending: "Enviando…",
      success: "¡Gracias! Tu mensaje se envió. Te respondo pronto.",
      error: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
      invalid: "Escribe tu nombre, un email válido y un mensaje.",
    },
    thankYou: {
      title: "¡Gracias!",
      text: "Tu pago de prueba se completó. Aquí tienes tu PDF:",
      button: "Descargar el PDF",
      noSession: "Esta página es para después del pago. Compra el PDF en la página principal primero.",
      back: "Volver al inicio",
    },
    footer: {
      made: "Hecho en Osaka",
      photo: "Foto: Su San Lee en Unsplash",
      demo: "Sitio de demostración",
    },
  },

  ja: {
    nav: { tours: "ツアー", waitlist: "先行登録", faq: "よくある質問", contact: "お問い合わせ" },
    hero: {
      eyebrow: "大阪在住ガイド · 京都ツアー",
      title: "はじめての京都を、ここに住む友だちと。",
      subtitle:
        "はじめて日本に来る方のための、英語・スペイン語の少人数ツアー。大阪から出発します。まもなく開始。先行登録で最初の日程をいち早くお知らせします。",
      ctaPrimary: "先行登録する",
      ctaSecondary: "質問する",
      vertical: "京都へようこそ",
    },
    features: {
      kicker: "ツアーの特徴",
      title: "ストレスのない京都旅",
      items: [
        {
          title: "はじめての方向け",
          text: "行く価値のあるお寺、電車の乗り方、あいさつ、支払い、食事のマナー。誰も教えてくれない小さなことまで説明します。",
        },
        {
          title: "あなたの言葉で",
          text: "英語またはスペイン語でご案内。日本語はおまかせください。",
        },
        {
          title: "大阪から出発",
          text: "大阪で待ち合わせて、一緒に京都へ。どの電車や切符を買えばいいか迷いません。",
        },
      ],
    },
    waitlist: {
      kicker: "まもなく開始",
      title: "最初の日程を受け取る",
      text: "メールアドレスを登録すると、予約開始をいち早くお知らせします。迷惑メールは送りません。",
      placeholder: "your@email.com",
      button: "先行登録する",
      sending: "送信中…",
      success: "登録しました！確認メールをチェックしてください。",
      already: "すでに登録済みです。京都でお会いしましょう！",
      invalid: "正しいメールアドレスを入力してください。",
      error: "エラーが発生しました。しばらくしてからもう一度お試しください。",
      comingSoon: "先行登録はまもなく開始します。1〜2日後にもう一度ご覧ください！",
    },
    faq: {
      kicker: "質問",
      title: "よくある質問",
      items: [
        {
          q: "ガイドはどんな人？",
          a: "大阪に住んでいるドミニカ共和国出身のツアーガイドです。母語はスペイン語で、英語でも案内できます。日本語も話せるので、現地でのやりとりはおまかせください。",
        },
        {
          q: "なぜドミニカ人のガイドが日本に？",
          a: "私も最初はただの旅行者でした。驚いたこと、戸惑ったことを覚えているので、友だちに見せたい場所がわかります。地元の知識とカリブの温かさでご案内します。",
        },
        {
          q: "ツアーはいつから？",
          a: "まもなく開始します。先行登録すると、最初の日程をいち早くお届けします。",
        },
        {
          q: "集合は大阪？京都？",
          a: "ほとんどのツアーは大阪で集合し、一緒に電車で京都へ向かいます（1時間以内）。京都に泊まっている方は京都で合流できます。",
        },
        {
          q: "日本ははじめてですが大丈夫？",
          a: "まさにそんな方のためのツアーです。日本語は必要ありません。どんな小さな質問でもどうぞ。",
        },
      ],
    },
    shop: {
      kicker: "デモ · Stripeテストモード",
      title: "このサイトを作ったプロンプト",
      text: "このサイトをAIで作ったときの実際のプロンプト（と回答）をまとめたPDF。Next.js、GitHub、Netlify、Mailchimp、Netlify Forms、Stripeを使っています。",
      price: "5ドル",
      button: "PDFを購入（テスト）",
      testNote: "テストモードなので実際の請求はありません。カード番号 4242 4242 4242 4242、有効期限は未来の日付、CVCは任意で。",
      comingSoon: "決済はまもなく開始します。",
    },
    contact: {
      kicker: "お問い合わせ",
      title: "お気軽にどうぞ",
      text: "京都のこと、日程、プライベートツアーについてなど、メッセージをお送りください。",
      name: "お名前",
      email: "メールアドレス",
      message: "メッセージ",
      button: "送信する",
      sending: "送信中…",
      success: "ありがとうございます！メッセージを送信しました。すぐにお返事します。",
      error: "送信できませんでした。もう一度お試しください。",
      invalid: "お名前、正しいメールアドレス、メッセージを入力してください。",
    },
    thankYou: {
      title: "ありがとうございます！",
      text: "テスト決済が完了しました。PDFはこちらです：",
      button: "PDFをダウンロード",
      noSession: "このページは購入後に表示されます。まずトップページからPDFを購入してください。",
      back: "トップページへ戻る",
    },
    footer: {
      made: "大阪で制作",
      photo: "写真：Su San Lee（Unsplash）",
      demo: "デモサイト",
    },
  },
};
