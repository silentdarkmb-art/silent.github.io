/* =====================================================
   BLOXBURST — Emoji → Icon (para sa content na ginagawa ng JavaScript)
   Ang emoji sa HTML mismo ay napalitan na; ito ay para sa mga
   ginagawa ng script (game list, search, guides, atbp.).
   ===================================================== */
(function () {
  var MAP = {"🔹": "dot", "✅": "circle-check", "⚠": "triangle-alert", "🎮": "gamepad-2", "📖": "book-open", "🔍": "search", "💬": "message-circle", "🎁": "gift", "💡": "lightbulb", "💰": "coins", "🔥": "flame", "🧠": "brain", "💎": "gem", "✨": "sparkles", "🔄": "refresh-cw", "📈": "trending-up", "⭐": "star", "⚡": "zap", "👥": "users", "📚": "library", "🚀": "rocket", "🕒": "clock", "⏰": "alarm-clock", "📌": "pin", "🔡": "case-lower", "🧪": "flask-conical", "📅": "calendar", "🎨": "palette", "🎯": "target", "🎉": "party-popper", "🔁": "repeat", "📊": "chart-column", "🔧": "wrench", "📸": "camera", "😢": "frown", "📷": "camera", "🔀": "shuffle", "⚔": "swords", "🔣": "hash", "🪙": "coins", "🎟": "ticket", "📋": "clipboard-list", "🎲": "dices", "🌀": "tornado", "🏆": "trophy", "💵": "banknote", "❌": "circle-x", "⏱": "timer", "🔴": "circle", "🛠": "hammer", "🟠": "circle", "🔔": "bell", "🚫": "ban", "🍎": "apple", "🗝": "key-round", "⚙": "settings", "❓": "circle-help", "🪄": "wand-sparkles", "🏠": "house", "📦": "package", "❤": "heart", "🔮": "sparkle", "🚗": "car", "💜": "heart", "🍀": "clover", "👑": "crown", "⚗": "flask-round", "🌍": "globe", "🐦": "bird", "🌊": "waves", "❄": "snowflake", "🥚": "egg", "🛍": "shopping-bag", "🎰": "dices", "⌨": "keyboard", "📂": "folder-open", "🟣": "circle", "🔗": "link", "🎭": "drama", "💳": "credit-card", "📱": "smartphone", "🍌": "banana", "👻": "ghost", "🐾": "paw-print", "🎴": "layers", "🔑": "key", "🔒": "lock", "⚽": "volleyball", "🎵": "music", "🌟": "star", "🛒": "shopping-cart", "🎡": "ferris-wheel", "🛡": "shield", "☕": "coffee", "🐉": "flame-kindling", "🐣": "egg", "👤": "user", "🎄": "tree-pine", "🔵": "circle", "💴": "banknote", "📡": "satellite-dish", "💪": "biceps-flexed", "🎓": "graduation-cap", "🦋": "bug", "🗺": "map", "🎃": "ghost", "🌮": "sandwich", "🐱": "cat", "🏷": "tag", "🩺": "stethoscope", "📜": "scroll", "💸": "banknote", "📍": "map-pin", "👶": "baby", "🥑": "leaf", "💃": "music", "🌙": "moon", "🌳": "trees", "🔫": "crosshair", "🗄": "archive", "🍪": "cookie", "🍉": "citrus", "💀": "skull", "🍬": "candy", "💣": "bomb", "🐋": "fish", "🦀": "shell", "🎀": "ribbon", "📑": "file-text", "🏰": "castle", "🧩": "puzzle", "📬": "mailbox", "🤝": "handshake", "📢": "megaphone", "🦆": "bird", "🐸": "paw-print", "🍞": "croissant", "🌿": "leaf", "🌱": "sprout", "🏎": "car", "🎣": "fish", "🐘": "paw-print", "🐰": "rabbit", "🏗": "construction", "🏁": "flag", "⛏": "pickaxe", "🦍": "paw-print", "🐊": "paw-print", "🦉": "bird", "🐧": "bird", "🕊": "bird", "🦁": "paw-print", "🧋": "cup-soda", "👼": "sparkles", "🌲": "tree-pine", "🌸": "flower", "🌵": "leaf", "🗡": "sword", "🗓": "calendar-days", "👗": "shirt", "💊": "pill", "💶": "banknote", "👍": "thumbs-up", "🔷": "diamond", "🎫": "ticket", "📏": "ruler", "✉": "mail", "🔐": "lock-keyhole", "⏳": "hourglass", "💥": "zap", "🔊": "volume-2", "🥁": "drum", "🧛": "ghost", "🥥": "nut", "🦴": "bone", "🏝": "tree-palm", "🐝": "bug", "🔬": "microscope", "🎒": "backpack", "🍖": "beef", "🏀": "volleyball", "🎙": "mic", "🪨": "mountain", "🏃": "footprints", "🌐": "globe", "🍓": "cherry", "🎅": "gift", "🍍": "citrus", "🗣": "megaphone", "🚜": "tractor", "🤠": "user", "🔢": "hash", "🧊": "box", "☁": "cloud", "🥝": "citrus", "🗼": "tower-control", "🦖": "paw-print", "🥩": "beef", "🦕": "paw-print", "🧥": "shirt", "💫": "sparkles", "🥇": "medal", "💠": "diamond", "🍃": "leaf", "🍒": "cherry", "🎬": "clapperboard", "💍": "gem", "🏪": "store", "🧀": "pizza", "🎻": "music", "🦏": "paw-print", "🦌": "paw-print", "💕": "heart", "🧟": "ghost", "🐬": "fish", "💧": "droplet", "🥷": "user", "🎩": "crown", "🥔": "carrot", "👮": "shield", "🐼": "paw-print", "🧙": "wand-sparkles", "🐙": "fish", "🌽": "wheat", "🚽": "toilet", "🤖": "bot", "🚁": "plane", "🍕": "pizza", "💅": "sparkles", "🥕": "carrot", "🦈": "fish", "✈": "plane", "🟢": "circle", "👜": "shopping-bag", "🖊": "pen", "⚓": "anchor", "🚪": "door-open", "👹": "skull", "🍇": "grape", "🙁": "frown", "🏍": "bike", "🌌": "sparkles", "🔩": "nut", "📺": "tv", "⏭": "skip-forward", "📘": "book", "🎽": "shirt", "🏔": "mountain-snow", "🍔": "hamburger", "🐥": "bird", "✔": "check", "🖥": "monitor", "📲": "smartphone", "📧": "mail", "🧒": "user", "💾": "save", "🙏": "hand", "🎋": "leaf", "🧁": "cake", "🥓": "beef", "🎶": "music", "🎼": "music", "🦧": "paw-print", "🐢": "turtle", "😺": "cat", "💱": "arrow-left-right", "🐶": "dog", "🦐": "shell", "🦊": "paw-print", "🕶": "glasses", "🧙‍♀": "wand-sparkles", "🦜": "bird", "🍘": "cookie", "🥤": "cup-soda", "🐒": "paw-print", "🦣": "paw-print", "🐌": "snail", "🚄": "train-front", "🍫": "candy", "☢": "radiation", "🐪": "paw-print", "🌴": "tree-palm", "🦓": "paw-print", "🧱": "brick-wall", "🍋": "citrus", "🦝": "paw-print", "🍿": "popcorn", "🫐": "grape", "💛": "heart", "🦒": "paw-print", "⛵": "sailboat", "🔤": "type", "🧬": "dna", "🧸": "toy-brick", "🔘": "circle-dot", "🚔": "siren", "🐟": "fish", "🎆": "sparkles", "🌑": "moon", "👁": "eye", "🩸": "droplet", "🦔": "paw-print", "🖱": "mouse", "🏹": "target", "🏈": "volleyball", "🕙": "clock", "🎖": "medal", "🎥": "video", "🏟": "landmark", "🚙": "car", "👟": "footprints", "😀": "smile", "💻": "laptop", "🍊": "citrus", "🏕": "tent", "🪵": "trees", "🧚": "sparkles", "🥋": "shirt", "📣": "megaphone", "💨": "wind", "⛳": "flag", "🧗": "mountain", "🍶": "wine", "🍭": "lollipop", "📁": "folder", "👉": "arrow-right", "📄": "file", "🔞": "ban", "🔖": "bookmark", "🧹": "brush", "📝": "notebook-pen", "🙋": "hand", "📨": "mail", "⚖": "scale", "👾": "gamepad", "🗂": "folders", "😕": "frown", "😇": "smile", "🧽": "brush", "🐨": "paw-print", "🎪": "tent", "🦭": "fish", "⚫": "circle", "🐴": "paw-print", "🐵": "paw-print", "🧝": "user", "🎤": "mic", "🪦": "skull", "🕵": "search", "👩": "user", "🐯": "paw-print", "🥭": "citrus", "🚤": "sailboat", "🌅": "sunrise", "👨‍🍳": "chef-hat", "😴": "moon", "🩰": "footprints", "👣": "footprints", "🤿": "waves", "🦎": "paw-print", "🦿": "bot", "🧨": "bomb", "🦩": "bird", "🦛": "paw-print", "🍝": "utensils", "🦫": "paw-print", "🔨": "hammer", "👨‍🏫": "graduation-cap", "🫧": "droplets", "🏐": "volleyball", "🗿": "landmark", "🏚": "house", "🪖": "shield", "🎐": "wind", "🖤": "heart", "🏫": "school", "🧢": "shirt", "👠": "footprints", "🧜": "fish", "🌈": "rainbow", "🔪": "sword", "⚾": "volleyball", "🧑‍🤝‍🧑": "users", "☯": "circle", "🍱": "utensils", "ℹ": "info", "🏞": "mountain", "🦠": "bug", "🐍": "paw-print", "🍈": "citrus", "🤼": "users", "🛹": "footprints", "🙂": "smile", "💌": "mail", "🤫": "user", "👆": "pointer", "📶": "signal", "🐺": "paw-print", "💝": "gift", "🧧": "mail", "🚍": "bus", "🏴‍☠": "skull", "🐲": "flame", "🌾": "wheat", "🐭": "rat", "💷": "banknote", "⬆": "arrow-up", "🐎": "paw-print", "🔓": "lock-open", "🪝": "anchor", "🎢": "ferris-wheel", "🛩": "plane", "👊": "hand", "🍽": "utensils", "📞": "phone", "❗": "circle-alert", "💉": "syringe", "🪚": "hammer", "🥊": "hand", "🪽": "feather", "😔": "frown", "👒": "shirt", "🚩": "flag", "🔦": "flashlight", "🕳": "circle", "🏌": "flag", "📿": "gem", "🚴": "bike", "🦸": "shield", "🏢": "building", "🛶": "sailboat", "🐻": "paw-print", "🐠": "fish", "🔠": "case-upper", "🏙": "building-2", "🚌": "bus", "🐤": "bird", "🐛": "bug", "🧻": "scroll", "👕": "shirt", "👨‍👩‍👧": "users", "🇮🇹": "flag", "🇪🇺": "flag", "🇺🇸": "flag", "🇧🇷": "flag", "🇷🇺": "flag", "0⃣": ""};
  var KEEP = '═─→←↑↓↗↺▼▲▶➜✕✖©☰✦✓≤≠✗';
  var RX = /(?:[0-9#*]\uFE0F?\u20E3)|(?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, TITLE: 1, OPTION: 1, NOSCRIPT: 1, svg: 1, SVG: 1 };
  window.bbIconFor = function (e) { var k = String(e || '').replace(/\uFE0F/g, ''); return MAP[k] || ''; };

  function decide(raw) {
    var k = raw.replace(/\uFE0F/g, '');
    if (KEEP.indexOf(k) !== -1) return null;                 // typography: iwan
    if (Object.prototype.hasOwnProperty.call(MAP, k)) return MAP[k] || '';  // icon o tanggalin
    return k.codePointAt(0) > 0xFFFF ? '' : null;            // ibang emoji: tanggalin; ibang simbolo: iwan
  }

  function fixText(node) {
    var text = node.nodeValue;
    if (!text || !RX.test(text)) return;
    RX.lastIndex = 0;
    var p = node.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('svg,[contenteditable]'))) return;
    var frag = document.createDocumentFragment(), last = 0, changed = false, m;
    while ((m = RX.exec(text))) {
      var d = decide(m[0]);
      if (d === null) continue;
      changed = true;
      var before = text.slice(last, m.index);
      var after = m.index + m[0].length;
      if (d === '' && / $/.test(before) === false && text.charAt(after) === ' ') after++; // alisin ang sobrang space
      frag.appendChild(document.createTextNode(before));
      if (d) {
        var i = document.createElement('i');
        i.className = 'bbi bbi-' + d;
        i.setAttribute('aria-hidden', 'true');
        frag.appendChild(i);
      }
      last = after;
      RX.lastIndex = after;
    }
    if (!changed) return;
    frag.appendChild(document.createTextNode(text.slice(last)));
    p.replaceChild(frag, node);
  }

  function fixAttrs(el) {
    ['placeholder', 'title', 'data-tooltip'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v && RX.test(v)) {
        RX.lastIndex = 0;
        el.setAttribute(a, v.replace(RX, function (e) { return decide(e) === null ? e : ''; }).replace(/^\s+/, '').replace(/\s{2,}/g, ' '));
      }
      RX.lastIndex = 0;
    });
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    fixAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n, texts = [];
    while ((n = tw.nextNode())) { if (n.nodeType === 3) texts.push(n); else fixAttrs(n); }
    texts.forEach(fixText);
  }

  function start() {
    walk(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (r) {
        if (r.type === 'characterData') fixText(r.target);
        else r.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
