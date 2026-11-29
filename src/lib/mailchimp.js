/*
 * Mailchimp signup with JSONP (works without a server).
 *
 * NEXT_PUBLIC_MAILCHIMP_URL  = your embedded form's action URL. Either the
 *   /subscribe/post?... or /subscribe/post-json?... version works; we convert it.
 * NEXT_PUBLIC_MAILCHIMP_TAGS = optional tag ID (a number, e.g. 1234567) that
 *   gets added to every signup. Here it's the "demo-website" tag.
 */
export const MAILCHIMP_URL = process.env.NEXT_PUBLIC_MAILCHIMP_URL || "";
const MAILCHIMP_TAGS = process.env.NEXT_PUBLIC_MAILCHIMP_TAGS || "";

function jsonpBase(url) {
  return url.replace(/&amp;/g, "&").replace("/subscribe/post?", "/subscribe/post-json?");
}

export function subscribe(email) {
  if (!MAILCHIMP_URL) return Promise.reject(new Error("not-configured"));

  return new Promise((resolve, reject) => {
    const cb = `mc_cb_${Date.now()}`;
    const script = document.createElement("script");

    const cleanup = () => {
      clearTimeout(timer);
      delete window[cb];
      script.remove();
    };

    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 10000);

    window[cb] = (data) => {
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("network"));
    };

    script.src =
      `${jsonpBase(MAILCHIMP_URL)}&EMAIL=${encodeURIComponent(email)}` +
      (MAILCHIMP_TAGS ? `&tags=${encodeURIComponent(MAILCHIMP_TAGS)}` : "") +
      `&c=${cb}`;

    document.body.appendChild(script);
  });
}

// Mailchimp messages can contain HTML and a "0 - " prefix.
export const cleanMsg = (msg = "") =>
  msg.replace(/<[^>]*>/g, "").replace(/^\d+\s*-\s*/, "").trim();

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
