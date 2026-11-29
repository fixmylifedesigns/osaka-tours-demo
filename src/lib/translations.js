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
      eyebrow: "Osaka night tours · English & Español",
      title: "Your first night in Osaka, with a friend who lives here.",
      subtitle:
        "Small-group night tours in English and Spanish for first-time visitors: neon streets, street food and the bars locals actually go to. Tours open soon. Join the waitlist to get the first dates.",
      ctaPrimary: "Join the waitlist",
      ctaSecondary: "Ask a question",
      vertical: "大阪の夜へようこそ",
    },
    features: {
      kicker: "Why tour with me",
      title: "Osaka after dark, without the guesswork",
      items: [
        {
          title: "Eat like a local",
          text: "Takoyaki, kushikatsu, okonomiyaki and the tiny counters with no English menu. I order, you eat.",
        },
        {
          title: "Neon and hidden alleys",
          text: "The lights of Dotonbori, retro Shinsekai and the back streets of Ura-Namba that most visitors walk right past.",
        },
        {
          title: "In your language",
          text: "Tours in English or Spanish. I handle the Japanese, the ordering and the bar etiquette, so you just enjoy the night.",
        },
      ],
    },
    glance: {"label": "Planned tour format", "items": ["About 3 hours", "Starts around 6 pm", "Up to 8 people", "English or Spanish", "Food and a drink at every stop"]},
    route: {"kicker": "Your night", "title": "A night out, stop by stop", "items": [["Namba, early evening", "Meet near Namba Station. Quick hello, then we walk into the lights."], ["Hozenji Yokocho", "A quiet stone alley lit by lanterns, with a small temple covered in moss. A calm start before the noise."], ["Dotonbori", "Takoyaki and kushikatsu by the canal, plus the stories behind the famous signs."], ["Ura-Namba", "The back streets locals love: tiny izakaya and standing bars where we sit with the regulars."]], "note": "Stops can change with the season and opening hours."},
    waitlist: {
      kicker: "Tours open soon",
      title: "Get the first tour dates",
      text: "Leave your email and you'll hear first when the calendar opens. No spam, just tour news.",
      placeholder: "your@email.com",
      button: "Join the waitlist",
      sending: "Sending…",
      success: "You're on the list! Check your inbox to confirm.",
      already: "You're already on the list. See you in Osaka!",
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
          a: "Because I was a first-time visitor once too. I remember what surprised me and what confused me, and I know where I'd take a friend on a night out. You get a local's knowledge with Caribbean energy.",
        },
        {
          q: "When do tours start?",
          a: "Very soon. Join the waitlist and you'll be the first to get the dates.",
        },
        {
          q: "Where do tours start?",
          a: "Most tours meet in Namba in the early evening and end around Dotonbori or Shinsekai, close to the trains back to your hotel.",
        },
        {
          q: "Do I have to drink alcohol?",
          a: "Not at all. Every stop has non-alcoholic drinks, and the food is the real star of the night.",
        },
        {
          q: "It's my first time in Japan. Is that OK?",
          a: "That's exactly who these tours are for. No Japanese needed and no question is too small.",
        },
        {
          q: "Can you handle food allergies or diets?",
          a: "Yes, tell me when you sign up: vegetarian, no pork, no seafood or allergies. I'll plan stops that work for you. Small kitchens can't always guarantee allergy-free food, so I'll be honest about each place.",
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
      text: "Questions about Osaka, dates or private tours? Send me a message.",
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
      photo: "Photo: Sarmat Batagov on Unsplash",
      demo: "Demo website",
    },
  },

  es: {
    nav: { tours: "Tours", waitlist: "Lista", faq: "Preguntas", contact: "Contacto" },
    hero: {
      eyebrow: "Tours nocturnos en Osaka · Español & English",
      title: "Tu primera noche en Osaka, con un amigo que vive aquí.",
      subtitle:
        "Tours nocturnos en grupos pequeños, en español e inglés, para quienes visitan Osaka por primera vez: calles de neón, comida callejera y los bares a los que van los de aquí. Muy pronto abrimos. Únete a la lista de espera para recibir las primeras fechas.",
      ctaPrimary: "Unirme a la lista",
      ctaSecondary: "Hacer una pregunta",
      vertical: "大阪の夜へようこそ",
    },
    features: {
      kicker: "Por qué conmigo",
      title: "Osaka de noche, sin adivinar",
      items: [
        {
          title: "Come como un local",
          text: "Takoyaki, kushikatsu, okonomiyaki y esas barras pequeñitas sin menú en inglés. Yo pido, tú comes.",
        },
        {
          title: "Neón y callejones escondidos",
          text: "Las luces de Dotonbori, el ambiente retro de Shinsekai y las calles de Ura-Namba por las que casi todos los turistas pasan de largo.",
        },
        {
          title: "En tu idioma",
          text: "Tours en español o inglés. Yo me encargo del japonés, de pedir y de las costumbres de los bares; tú solo disfrutas la noche.",
        },
      ],
    },
    glance: {"label": "Formato previsto del tour", "items": ["Unas 3 horas", "Empieza sobre las 6 pm", "Hasta 8 personas", "Español o inglés", "Comida y bebida en cada parada"]},
    route: {"kicker": "Tu noche", "title": "Una noche de salida, parada a parada", "items": [["Namba, al anochecer", "Nos vemos cerca de la estación de Namba. Un saludo rápido y caminamos hacia las luces."], ["Hozenji Yokocho", "Un callejón de piedra iluminado con farolillos y un pequeño templo cubierto de musgo. Un comienzo tranquilo antes del ruido."], ["Dotonbori", "Takoyaki y kushikatsu junto al canal, y las historias detrás de los letreros famosos."], ["Ura-Namba", "Las calles traseras que adoran los locales: izakayas pequeñitos y bares de pie donde nos sentamos con los de siempre."]], "note": "Las paradas pueden cambiar según la temporada y los horarios."},
    waitlist: {
      kicker: "Muy pronto",
      title: "Recibe las primeras fechas",
      text: "Deja tu email y serás de los primeros en saber cuándo abre el calendario. Sin spam, solo noticias de los tours.",
      placeholder: "tu@email.com",
      button: "Unirme a la lista",
      sending: "Enviando…",
      success: "¡Ya estás en la lista! Revisa tu correo para confirmar.",
      already: "Ya estabas en la lista. ¡Nos vemos en Osaka!",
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
          a: "Porque yo también fui turista por primera vez. Recuerdo lo que me sorprendió y lo que me confundió, y sé adónde llevaría a un amigo una noche de salida. Conocimiento local con energía caribeña.",
        },
        {
          q: "¿Cuándo empiezan los tours?",
          a: "Muy pronto. Únete a la lista de espera y serás de los primeros en recibir las fechas.",
        },
        {
          q: "¿Dónde empiezan los tours?",
          a: "La mayoría empiezan en Namba al anochecer y terminan por Dotonbori o Shinsekai, cerca de los trenes para volver a tu hotel.",
        },
        {
          q: "¿Tengo que tomar alcohol?",
          a: "Para nada. En cada parada hay bebidas sin alcohol, y la verdadera estrella de la noche es la comida.",
        },
        {
          q: "Es mi primera vez en Japón. ¿Está bien?",
          a: "Justo para eso son estos tours. No necesitas hablar japonés y ninguna pregunta es demasiado pequeña.",
        },
        {
          q: "¿Puedes adaptarte a alergias o dietas?",
          a: "Sí, dímelo al apuntarte: vegetariano, sin cerdo, sin mariscos o alergias. Planeo paradas que funcionen para ti. Las cocinas pequeñas no siempre pueden garantizar comida sin alérgenos, así que te diré la verdad sobre cada lugar.",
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
      text: "¿Preguntas sobre Osaka, fechas o tours privados? Mándame un mensaje.",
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
      photo: "Foto: Sarmat Batagov en Unsplash",
      demo: "Sitio de demostración",
    },
  },

  ja: {
    nav: { tours: "ツアー", waitlist: "先行登録", faq: "よくある質問", contact: "お問い合わせ" },
    hero: {
      eyebrow: "大阪ナイトツアー · 英語・スペイン語",
      title: "はじめての大阪の夜を、ここに住む友だちと。",
      subtitle:
        "はじめて大阪に来る方のための、英語・スペイン語の少人数ナイトツアー。ネオン街、食べ歩き、地元の人が通う飲み屋へ。まもなく開始。先行登録で最初の日程をいち早くお知らせします。",
      ctaPrimary: "先行登録する",
      ctaSecondary: "質問する",
      vertical: "大阪の夜へようこそ",
    },
    features: {
      kicker: "ツアーの特徴",
      title: "迷わず楽しむ、夜の大阪",
      items: [
        {
          title: "地元の味を食べ歩き",
          text: "たこ焼き、串カツ、お好み焼き、そして英語メニューのない小さなカウンター。注文はおまかせください。",
        },
        {
          title: "ネオンと路地裏",
          text: "道頓堀の光、レトロな新世界、そして観光客が通り過ぎてしまう裏なんばの路地へ。",
        },
        {
          title: "あなたの言葉で",
          text: "英語またはスペイン語でご案内。日本語、注文、お店でのマナーはおまかせ。夜を楽しむだけでOKです。",
        },
      ],
    },
    glance: {"label": "予定しているツアー内容", "items": ["約3時間", "18時ごろスタート", "最大8名", "英語またはスペイン語", "各お店で料理とドリンク付き"]},
    route: {"kicker": "今夜のコース", "title": "夜の大阪を、1軒ずつ", "items": [["夕方のなんば", "なんば駅の近くで集合。あいさつをしたら、光の中へ歩いて向かいます。"], ["法善寺横丁", "提灯に照らされた静かな石畳の路地と、苔に覆われた小さなお寺。にぎやかになる前の、落ち着いたスタートです。"], ["道頓堀", "川沿いでたこ焼きと串カツ。有名な看板にまつわる話もご紹介します。"], ["裏なんば", "地元の人が愛する路地裏へ。小さな居酒屋や立ち飲み屋で、常連さんと一緒に過ごします。"]], "note": "季節や営業時間によって、立ち寄るお店が変わることがあります。"},
    waitlist: {
      kicker: "まもなく開始",
      title: "最初の日程を受け取る",
      text: "メールアドレスを登録すると、予約開始をいち早くお知らせします。迷惑メールは送りません。",
      placeholder: "your@email.com",
      button: "先行登録する",
      sending: "送信中…",
      success: "登録しました！確認メールをチェックしてください。",
      already: "すでに登録済みです。大阪でお会いしましょう！",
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
          a: "私も最初はただの旅行者でした。驚いたこと、戸惑ったことを覚えているので、友だちを夜に連れて行きたい場所がわかります。地元の知識とカリブのノリでご案内します。",
        },
        {
          q: "ツアーはいつから？",
          a: "まもなく開始します。先行登録すると、最初の日程をいち早くお届けします。",
        },
        {
          q: "集合場所はどこ？",
          a: "ほとんどのツアーは夕方になんばで集合し、道頓堀か新世界あたりで解散します。ホテルへ帰る電車もすぐ近くです。",
        },
        {
          q: "お酒を飲まないといけない？",
          a: "いいえ。どのお店にもノンアルコールの飲み物があります。夜の主役は食べ物です。",
        },
        {
          q: "日本ははじめてですが大丈夫？",
          a: "まさにそんな方のためのツアーです。日本語は必要ありません。どんな小さな質問でもどうぞ。",
        },
        {
          q: "アレルギーや食事制限に対応できる？",
          a: "はい、登録時に教えてください：ベジタリアン、豚肉なし、魚介なし、アレルギーなど。合うお店を選んでコースを組みます。小さなお店ではアレルゲンを完全に避けられないこともあるので、お店ごとに正直にお伝えします。",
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
      text: "大阪のこと、日程、プライベートツアーについてなど、メッセージをお送りください。",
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
      photo: "写真：Sarmat Batagov（Unsplash）",
      demo: "デモサイト",
    },
  },
};
