import { jsxs as yt, Fragment as Cl, jsx as de } from "react/jsx-runtime";
import { useState as Ct, useRef as nt, useReducer as bl, useEffect as vi } from "react";
/**
 * Copyright (c) 2014-2024 The xterm.js authors. All rights reserved.
 * @license MIT
 *
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * @license MIT
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 */
var Oa = Object.defineProperty, yl = Object.getOwnPropertyDescriptor, xl = (t, e) => {
  for (var i in e) Oa(t, i, { get: e[i], enumerable: !0 });
}, fe = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? yl(e, i) : e, n = t.length - 1, o; n >= 0; n--) (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Oa(e, i, r), r;
}, $ = (t, e) => (i, s) => e(i, s, t), Qn = "Terminal input", Br = { get: () => Qn, set: (t) => Qn = t }, eo = "Too much output to announce, navigate to rows manually to read", Dr = { get: () => eo, set: (t) => eo = t };
function kl(t) {
  return t.replace(/\r?\n/g, "\r");
}
function Ll(t, e) {
  return e ? "\x1B[200~" + t + "\x1B[201~" : t;
}
function El(t, e) {
  t.clipboardData && t.clipboardData.setData("text/plain", e.selectionText), t.preventDefault();
}
function Ml(t, e, i, s) {
  if (t.stopPropagation(), t.clipboardData) {
    let r = t.clipboardData.getData("text/plain");
    Ia(r, e, i, s);
  }
}
function Ia(t, e, i, s) {
  t = kl(t), t = Ll(t, i.decPrivateModes.bracketedPasteMode && s.rawOptions.ignoreBracketedPasteMode !== !0), i.triggerDataEvent(t, !0), e.value = "";
}
function $a(t, e, i) {
  let s = i.getBoundingClientRect(), r = t.clientX - s.left - 10, n = t.clientY - s.top - 10;
  e.style.width = "20px", e.style.height = "20px", e.style.left = `${r}px`, e.style.top = `${n}px`, e.style.zIndex = "1000", e.focus();
}
function to(t, e, i, s, r) {
  $a(t, e, i), r && s.rightClickSelect(t), e.value = s.selectionText, e.select();
}
function jt(t) {
  return t > 65535 ? (t -= 65536, String.fromCharCode((t >> 10) + 55296) + String.fromCharCode(t % 1024 + 56320)) : String.fromCharCode(t);
}
function qs(t, e = 0, i = t.length) {
  let s = "";
  for (let r = e; r < i; ++r) {
    let n = t[r];
    n > 65535 ? (n -= 65536, s += String.fromCharCode((n >> 10) + 55296) + String.fromCharCode(n % 1024 + 56320)) : s += String.fromCharCode(n);
  }
  return s;
}
var Rl = class {
  constructor() {
    this._interim = 0;
  }
  clear() {
    this._interim = 0;
  }
  decode(e, i) {
    let s = e.length;
    if (!s) return 0;
    let r = 0, n = 0;
    if (this._interim) {
      let o = e.charCodeAt(n++);
      56320 <= o && o <= 57343 ? i[r++] = (this._interim - 55296) * 1024 + o - 56320 + 65536 : (i[r++] = this._interim, i[r++] = o), this._interim = 0;
    }
    for (let o = n; o < s; ++o) {
      let a = e.charCodeAt(o);
      if (55296 <= a && a <= 56319) {
        if (++o >= s) return this._interim = a, r;
        let l = e.charCodeAt(o);
        56320 <= l && l <= 57343 ? i[r++] = (a - 55296) * 1024 + l - 56320 + 65536 : (i[r++] = a, i[r++] = l);
        continue;
      }
      a !== 65279 && (i[r++] = a);
    }
    return r;
  }
}, Bl = class {
  constructor() {
    this.interim = new Uint8Array(3);
  }
  clear() {
    this.interim.fill(0);
  }
  decode(e, i) {
    let s = e.length;
    if (!s) return 0;
    let r = 0, n, o, a, l, h = 0, c = 0;
    if (this.interim[0]) {
      let g = !1, f = this.interim[0];
      f &= (f & 224) === 192 ? 31 : (f & 240) === 224 ? 15 : 7;
      let b = 0, E;
      for (; (E = this.interim[++b] & 63) && b < 4; ) f <<= 6, f |= E;
      let T = (this.interim[0] & 224) === 192 ? 2 : (this.interim[0] & 240) === 224 ? 3 : 4, A = T - b;
      for (; c < A; ) {
        if (c >= s) return 0;
        if (E = e[c++], (E & 192) !== 128) {
          c--, g = !0;
          break;
        } else this.interim[b++] = E, f <<= 6, f |= E & 63;
      }
      g || (T === 2 ? f < 128 ? c-- : i[r++] = f : T === 3 ? f < 2048 || f >= 55296 && f <= 57343 || f === 65279 || (i[r++] = f) : f < 65536 || f > 1114111 || (i[r++] = f)), this.interim.fill(0);
    }
    let d = s - 4, u = c;
    for (; u < s; ) {
      for (; u < d && !((n = e[u]) & 128) && !((o = e[u + 1]) & 128) && !((a = e[u + 2]) & 128) && !((l = e[u + 3]) & 128); ) i[r++] = n, i[r++] = o, i[r++] = a, i[r++] = l, u += 4;
      if (n = e[u++], n < 128) i[r++] = n;
      else if ((n & 224) === 192) {
        if (u >= s) return this.interim[0] = n, r;
        if (o = e[u++], (o & 192) !== 128) {
          u--;
          continue;
        }
        if (h = (n & 31) << 6 | o & 63, h < 128) {
          u--;
          continue;
        }
        i[r++] = h;
      } else if ((n & 240) === 224) {
        if (u >= s) return this.interim[0] = n, r;
        if (o = e[u++], (o & 192) !== 128) {
          u--;
          continue;
        }
        if (u >= s) return this.interim[0] = n, this.interim[1] = o, r;
        if (a = e[u++], (a & 192) !== 128) {
          u--;
          continue;
        }
        if (h = (n & 15) << 12 | (o & 63) << 6 | a & 63, h < 2048 || h >= 55296 && h <= 57343 || h === 65279) continue;
        i[r++] = h;
      } else if ((n & 248) === 240) {
        if (u >= s) return this.interim[0] = n, r;
        if (o = e[u++], (o & 192) !== 128) {
          u--;
          continue;
        }
        if (u >= s) return this.interim[0] = n, this.interim[1] = o, r;
        if (a = e[u++], (a & 192) !== 128) {
          u--;
          continue;
        }
        if (u >= s) return this.interim[0] = n, this.interim[1] = o, this.interim[2] = a, r;
        if (l = e[u++], (l & 192) !== 128) {
          u--;
          continue;
        }
        if (h = (n & 7) << 18 | (o & 63) << 12 | (a & 63) << 6 | l & 63, h < 65536 || h > 1114111) continue;
        i[r++] = h;
      }
    }
    return r;
  }
}, Fa = "", Xt = " ", os = class Na {
  constructor() {
    this.fg = 0, this.bg = 0, this.extended = new Is();
  }
  static toColorRGB(e) {
    return [e >>> 16 & 255, e >>> 8 & 255, e & 255];
  }
  static fromColorRGB(e) {
    return (e[0] & 255) << 16 | (e[1] & 255) << 8 | e[2] & 255;
  }
  clone() {
    let e = new Na();
    return e.fg = this.fg, e.bg = this.bg, e.extended = this.extended.clone(), e;
  }
  isInverse() {
    return this.fg & 67108864;
  }
  isBold() {
    return this.fg & 134217728;
  }
  isUnderline() {
    return this.hasExtendedAttrs() && this.extended.underlineStyle !== 0 ? 1 : this.fg & 268435456;
  }
  isBlink() {
    return this.fg & 536870912;
  }
  isInvisible() {
    return this.fg & 1073741824;
  }
  isItalic() {
    return this.bg & 67108864;
  }
  isDim() {
    return this.bg & 134217728;
  }
  isStrikethrough() {
    return this.fg & 2147483648;
  }
  isProtected() {
    return this.bg & 536870912;
  }
  isOverline() {
    return this.bg & 1073741824;
  }
  getFgColorMode() {
    return this.fg & 50331648;
  }
  getBgColorMode() {
    return this.bg & 50331648;
  }
  isFgRGB() {
    return (this.fg & 50331648) === 50331648;
  }
  isBgRGB() {
    return (this.bg & 50331648) === 50331648;
  }
  isFgPalette() {
    return (this.fg & 50331648) === 16777216 || (this.fg & 50331648) === 33554432;
  }
  isBgPalette() {
    return (this.bg & 50331648) === 16777216 || (this.bg & 50331648) === 33554432;
  }
  isFgDefault() {
    return (this.fg & 50331648) === 0;
  }
  isBgDefault() {
    return (this.bg & 50331648) === 0;
  }
  isAttributeDefault() {
    return this.fg === 0 && this.bg === 0;
  }
  getFgColor() {
    switch (this.fg & 50331648) {
      case 16777216:
      case 33554432:
        return this.fg & 255;
      case 50331648:
        return this.fg & 16777215;
      default:
        return -1;
    }
  }
  getBgColor() {
    switch (this.bg & 50331648) {
      case 16777216:
      case 33554432:
        return this.bg & 255;
      case 50331648:
        return this.bg & 16777215;
      default:
        return -1;
    }
  }
  hasExtendedAttrs() {
    return this.bg & 268435456;
  }
  updateExtended() {
    this.extended.isEmpty() ? this.bg &= -268435457 : this.bg |= 268435456;
  }
  getUnderlineColor() {
    if (this.bg & 268435456 && ~this.extended.underlineColor) switch (this.extended.underlineColor & 50331648) {
      case 16777216:
      case 33554432:
        return this.extended.underlineColor & 255;
      case 50331648:
        return this.extended.underlineColor & 16777215;
      default:
        return this.getFgColor();
    }
    return this.getFgColor();
  }
  getUnderlineColorMode() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? this.extended.underlineColor & 50331648 : this.getFgColorMode();
  }
  isUnderlineColorRGB() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 50331648 : this.isFgRGB();
  }
  isUnderlineColorPalette() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 16777216 || (this.extended.underlineColor & 50331648) === 33554432 : this.isFgPalette();
  }
  isUnderlineColorDefault() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 0 : this.isFgDefault();
  }
  getUnderlineStyle() {
    return this.fg & 268435456 ? this.bg & 268435456 ? this.extended.underlineStyle : 1 : 0;
  }
  getUnderlineVariantOffset() {
    return this.extended.underlineVariantOffset;
  }
}, Is = class Wa {
  constructor(e = 0, i = 0) {
    this._ext = 0, this._urlId = 0, this._ext = e, this._urlId = i;
  }
  get ext() {
    return this._urlId ? this._ext & -469762049 | this.underlineStyle << 26 : this._ext;
  }
  set ext(e) {
    this._ext = e;
  }
  get underlineStyle() {
    return this._urlId ? 5 : (this._ext & 469762048) >> 26;
  }
  set underlineStyle(e) {
    this._ext &= -469762049, this._ext |= e << 26 & 469762048;
  }
  get underlineColor() {
    return this._ext & 67108863;
  }
  set underlineColor(e) {
    this._ext &= -67108864, this._ext |= e & 67108863;
  }
  get urlId() {
    return this._urlId;
  }
  set urlId(e) {
    this._urlId = e;
  }
  get underlineVariantOffset() {
    let e = (this._ext & 3758096384) >> 29;
    return e < 0 ? e ^ 4294967288 : e;
  }
  set underlineVariantOffset(e) {
    this._ext &= 536870911, this._ext |= e << 29 & 3758096384;
  }
  clone() {
    return new Wa(this._ext, this._urlId);
  }
  isEmpty() {
    return this.underlineStyle === 0 && this._urlId === 0;
  }
}, _t = class za extends os {
  constructor() {
    super(...arguments), this.content = 0, this.fg = 0, this.bg = 0, this.extended = new Is(), this.combinedData = "";
  }
  static fromCharData(e) {
    let i = new za();
    return i.setFromCharData(e), i;
  }
  isCombined() {
    return this.content & 2097152;
  }
  getWidth() {
    return this.content >> 22;
  }
  getChars() {
    return this.content & 2097152 ? this.combinedData : this.content & 2097151 ? jt(this.content & 2097151) : "";
  }
  getCode() {
    return this.isCombined() ? this.combinedData.charCodeAt(this.combinedData.length - 1) : this.content & 2097151;
  }
  setFromCharData(e) {
    this.fg = e[0], this.bg = 0;
    let i = !1;
    if (e[1].length > 2) i = !0;
    else if (e[1].length === 2) {
      let s = e[1].charCodeAt(0);
      if (55296 <= s && s <= 56319) {
        let r = e[1].charCodeAt(1);
        56320 <= r && r <= 57343 ? this.content = (s - 55296) * 1024 + r - 56320 + 65536 | e[2] << 22 : i = !0;
      } else i = !0;
    } else this.content = e[1].charCodeAt(0) | e[2] << 22;
    i && (this.combinedData = e[1], this.content = 2097152 | e[2] << 22);
  }
  getAsCharData() {
    return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
  }
}, io = "di$target", Tr = "di$dependencies", tr = /* @__PURE__ */ new Map();
function Dl(t) {
  return t[Tr] || [];
}
function Pe(t) {
  if (tr.has(t)) return tr.get(t);
  let e = function(i, s, r) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    Tl(e, i, r);
  };
  return e._id = t, tr.set(t, e), e;
}
function Tl(t, e, i) {
  e[io] === e ? e[Tr].push({ id: t, index: i }) : (e[Tr] = [{ id: t, index: i }], e[io] = e);
}
var je = Pe("BufferService"), Ha = Pe("CoreMouseService"), di = Pe("CoreService"), Al = Pe("CharsetService"), xn = Pe("InstantiationService"), Ua = Pe("LogService"), Xe = Pe("OptionsService"), qa = Pe("OscLinkService"), Pl = Pe("UnicodeService"), as = Pe("DecorationService"), Ar = class {
  constructor(e, i, s) {
    this._bufferService = e, this._optionsService = i, this._oscLinkService = s;
  }
  provideLinks(e, i) {
    var d;
    let s = this._bufferService.buffer.lines.get(e - 1);
    if (!s) {
      i(void 0);
      return;
    }
    let r = [], n = this._optionsService.rawOptions.linkHandler, o = new _t(), a = s.getTrimmedLength(), l = -1, h = -1, c = !1;
    for (let u = 0; u < a; u++) if (!(h === -1 && !s.hasContent(u))) {
      if (s.loadCell(u, o), o.hasExtendedAttrs() && o.extended.urlId) if (h === -1) {
        h = u, l = o.extended.urlId;
        continue;
      } else c = o.extended.urlId !== l;
      else h !== -1 && (c = !0);
      if (c || h !== -1 && u === a - 1) {
        let g = (d = this._oscLinkService.getLinkData(l)) == null ? void 0 : d.uri;
        if (g) {
          let f = { start: { x: h + 1, y: e }, end: { x: u + (!c && u === a - 1 ? 1 : 0), y: e } }, b = !1;
          if (!(n != null && n.allowNonHttpProtocols)) try {
            let E = new URL(g);
            ["http:", "https:"].includes(E.protocol) || (b = !0);
          } catch {
            b = !0;
          }
          b || r.push({ text: g, range: f, activate: (E, T) => n ? n.activate(E, T, f) : Ol(E, T), hover: (E, T) => {
            var A;
            return (A = n == null ? void 0 : n.hover) == null ? void 0 : A.call(n, E, T, f);
          }, leave: (E, T) => {
            var A;
            return (A = n == null ? void 0 : n.leave) == null ? void 0 : A.call(n, E, T, f);
          } });
        }
        c = !1, o.hasExtendedAttrs() && o.extended.urlId ? (h = u, l = o.extended.urlId) : (h = -1, l = -1);
      }
    }
    i(r);
  }
};
Ar = fe([$(0, je), $(1, Xe), $(2, qa)], Ar);
function Ol(t, e) {
  if (confirm(`Do you want to navigate to ${e}?

WARNING: This link could potentially be dangerous`)) {
    let i = window.open();
    if (i) {
      try {
        i.opener = null;
      } catch {
      }
      i.location.href = e;
    } else console.warn("Opening link blocked as opener could not be cleared");
  }
}
var Ks = Pe("CharSizeService"), Nt = Pe("CoreBrowserService"), kn = Pe("MouseService"), Wt = Pe("RenderService"), Il = Pe("SelectionService"), Ka = Pe("CharacterJoinerService"), Ri = Pe("ThemeService"), Va = Pe("LinkProviderService"), $l = class {
  constructor() {
    this.listeners = [], this.unexpectedErrorHandler = function(e) {
      setTimeout(() => {
        throw e.stack ? so.isErrorNoTelemetry(e) ? new so(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
      }, 0);
    };
  }
  addListener(e) {
    return this.listeners.push(e), () => {
      this._removeListener(e);
    };
  }
  emit(e) {
    this.listeners.forEach((i) => {
      i(e);
    });
  }
  _removeListener(e) {
    this.listeners.splice(this.listeners.indexOf(e), 1);
  }
  setUnexpectedErrorHandler(e) {
    this.unexpectedErrorHandler = e;
  }
  getUnexpectedErrorHandler() {
    return this.unexpectedErrorHandler;
  }
  onUnexpectedError(e) {
    this.unexpectedErrorHandler(e), this.emit(e);
  }
  onUnexpectedExternalError(e) {
    this.unexpectedErrorHandler(e);
  }
}, Fl = new $l();
function ks(t) {
  Nl(t) || Fl.onUnexpectedError(t);
}
var Pr = "Canceled";
function Nl(t) {
  return t instanceof Wl ? !0 : t instanceof Error && t.name === Pr && t.message === Pr;
}
var Wl = class extends Error {
  constructor() {
    super(Pr), this.name = this.message;
  }
};
function zl(t) {
  return new Error(`Illegal argument: ${t}`);
}
var so = class Or extends Error {
  constructor(e) {
    super(e), this.name = "CodeExpectedError";
  }
  static fromError(e) {
    if (e instanceof Or) return e;
    let i = new Or();
    return i.message = e.message, i.stack = e.stack, i;
  }
  static isErrorNoTelemetry(e) {
    return e.name === "CodeExpectedError";
  }
}, Ir = class Ya extends Error {
  constructor(e) {
    super(e || "An unexpected bug occurred."), Object.setPrototypeOf(this, Ya.prototype);
  }
};
function it(t, e = 0) {
  return t[t.length - (1 + e)];
}
var Hl;
((t) => {
  function e(n) {
    return n < 0;
  }
  t.isLessThan = e;
  function i(n) {
    return n <= 0;
  }
  t.isLessThanOrEqual = i;
  function s(n) {
    return n > 0;
  }
  t.isGreaterThan = s;
  function r(n) {
    return n === 0;
  }
  t.isNeitherLessOrGreaterThan = r, t.greaterThan = 1, t.lessThan = -1, t.neitherLessOrGreaterThan = 0;
})(Hl || (Hl = {}));
function Ul(t, e) {
  let i = this, s = !1, r;
  return function() {
    return s || (s = !0, e || (r = t.apply(i, arguments))), r;
  };
}
var Ga;
((t) => {
  function e(w) {
    return w && typeof w == "object" && typeof w[Symbol.iterator] == "function";
  }
  t.is = e;
  let i = Object.freeze([]);
  function s() {
    return i;
  }
  t.empty = s;
  function* r(w) {
    yield w;
  }
  t.single = r;
  function n(w) {
    return e(w) ? w : r(w);
  }
  t.wrap = n;
  function o(w) {
    return w || i;
  }
  t.from = o;
  function* a(w) {
    for (let L = w.length - 1; L >= 0; L--) yield w[L];
  }
  t.reverse = a;
  function l(w) {
    return !w || w[Symbol.iterator]().next().done === !0;
  }
  t.isEmpty = l;
  function h(w) {
    return w[Symbol.iterator]().next().value;
  }
  t.first = h;
  function c(w, L) {
    let D = 0;
    for (let F of w) if (L(F, D++)) return !0;
    return !1;
  }
  t.some = c;
  function d(w, L) {
    for (let D of w) if (L(D)) return D;
  }
  t.find = d;
  function* u(w, L) {
    for (let D of w) L(D) && (yield D);
  }
  t.filter = u;
  function* g(w, L) {
    let D = 0;
    for (let F of w) yield L(F, D++);
  }
  t.map = g;
  function* f(w, L) {
    let D = 0;
    for (let F of w) yield* L(F, D++);
  }
  t.flatMap = f;
  function* b(...w) {
    for (let L of w) yield* L;
  }
  t.concat = b;
  function E(w, L, D) {
    let F = D;
    for (let V of w) F = L(F, V);
    return F;
  }
  t.reduce = E;
  function* T(w, L, D = w.length) {
    for (L < 0 && (L += w.length), D < 0 ? D += w.length : D > w.length && (D = w.length); L < D; L++) yield w[L];
  }
  t.slice = T;
  function A(w, L = Number.POSITIVE_INFINITY) {
    let D = [];
    if (L === 0) return [D, w];
    let F = w[Symbol.iterator]();
    for (let V = 0; V < L; V++) {
      let ee = F.next();
      if (ee.done) return [D, t.empty()];
      D.push(ee.value);
    }
    return [D, { [Symbol.iterator]() {
      return F;
    } }];
  }
  t.consume = A;
  async function P(w) {
    let L = [];
    for await (let D of w) L.push(D);
    return Promise.resolve(L);
  }
  t.asyncToArray = P;
})(Ga || (Ga = {}));
function li(t) {
  if (Ga.is(t)) {
    let e = [];
    for (let i of t) if (i) try {
      i.dispose();
    } catch (s) {
      e.push(s);
    }
    if (e.length === 1) throw e[0];
    if (e.length > 1) throw new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(t) ? [] : t;
  } else if (t) return t.dispose(), t;
}
function ql(...t) {
  return ne(() => li(t));
}
function ne(t) {
  return { dispose: Ul(() => {
    t();
  }) };
}
var ja = class Xa {
  constructor() {
    this._toDispose = /* @__PURE__ */ new Set(), this._isDisposed = !1;
  }
  dispose() {
    this._isDisposed || (this._isDisposed = !0, this.clear());
  }
  get isDisposed() {
    return this._isDisposed;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      li(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(e) {
    if (!e) return e;
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    return this._isDisposed ? Xa.DISABLE_DISPOSED_WARNING || console.warn(new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!").stack) : this._toDispose.add(e), e;
  }
  delete(e) {
    if (e) {
      if (e === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(e), e.dispose();
    }
  }
  deleteAndLeak(e) {
    e && this._toDispose.has(e) && (this._toDispose.delete(e), void 0);
  }
};
ja.DISABLE_DISPOSED_WARNING = !1;
var Zt = ja, K = class {
  constructor() {
    this._store = new Zt(), this._store;
  }
  dispose() {
    this._store.dispose();
  }
  _register(e) {
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    return this._store.add(e);
  }
};
K.None = Object.freeze({ dispose() {
} });
var Mi = class {
  constructor() {
    this._isDisposed = !1;
  }
  get value() {
    return this._isDisposed ? void 0 : this._value;
  }
  set value(e) {
    var i;
    this._isDisposed || e === this._value || ((i = this._value) == null || i.dispose(), this._value = e);
  }
  clear() {
    this.value = void 0;
  }
  dispose() {
    var e;
    this._isDisposed = !0, (e = this._value) == null || e.dispose(), this._value = void 0;
  }
  clearAndLeak() {
    let e = this._value;
    return this._value = void 0, e;
  }
}, $t = typeof window == "object" ? window : globalThis, $r = class Fr {
  constructor(e) {
    this.element = e, this.next = Fr.Undefined, this.prev = Fr.Undefined;
  }
};
$r.Undefined = new $r(void 0);
var oe = $r, ro = class {
  constructor() {
    this._first = oe.Undefined, this._last = oe.Undefined, this._size = 0;
  }
  get size() {
    return this._size;
  }
  isEmpty() {
    return this._first === oe.Undefined;
  }
  clear() {
    let e = this._first;
    for (; e !== oe.Undefined; ) {
      let i = e.next;
      e.prev = oe.Undefined, e.next = oe.Undefined, e = i;
    }
    this._first = oe.Undefined, this._last = oe.Undefined, this._size = 0;
  }
  unshift(e) {
    return this._insert(e, !1);
  }
  push(e) {
    return this._insert(e, !0);
  }
  _insert(e, i) {
    let s = new oe(e);
    if (this._first === oe.Undefined) this._first = s, this._last = s;
    else if (i) {
      let n = this._last;
      this._last = s, s.prev = n, n.next = s;
    } else {
      let n = this._first;
      this._first = s, s.next = n, n.prev = s;
    }
    this._size += 1;
    let r = !1;
    return () => {
      r || (r = !0, this._remove(s));
    };
  }
  shift() {
    if (this._first !== oe.Undefined) {
      let e = this._first.element;
      return this._remove(this._first), e;
    }
  }
  pop() {
    if (this._last !== oe.Undefined) {
      let e = this._last.element;
      return this._remove(this._last), e;
    }
  }
  _remove(e) {
    if (e.prev !== oe.Undefined && e.next !== oe.Undefined) {
      let i = e.prev;
      i.next = e.next, e.next.prev = i;
    } else e.prev === oe.Undefined && e.next === oe.Undefined ? (this._first = oe.Undefined, this._last = oe.Undefined) : e.next === oe.Undefined ? (this._last = this._last.prev, this._last.next = oe.Undefined) : e.prev === oe.Undefined && (this._first = this._first.next, this._first.prev = oe.Undefined);
    this._size -= 1;
  }
  *[Symbol.iterator]() {
    let e = this._first;
    for (; e !== oe.Undefined; ) yield e.element, e = e.next;
  }
}, Kl = globalThis.performance && typeof globalThis.performance.now == "function", Vl = class Za {
  static create(e) {
    return new Za(e);
  }
  constructor(e) {
    this._now = Kl && e === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
  }
  stop() {
    this._stopTime = this._now();
  }
  reset() {
    this._startTime = this._now(), this._stopTime = -1;
  }
  elapsed() {
    return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
  }
}, Ne;
((t) => {
  t.None = () => K.None;
  function e(v, _) {
    return d(v, () => {
    }, 0, void 0, !0, void 0, _);
  }
  t.defer = e;
  function i(v) {
    return (_, p = null, m) => {
      let S = !1, C;
      return C = v((x) => {
        if (!S) return C ? C.dispose() : S = !0, _.call(p, x);
      }, null, m), S && C.dispose(), C;
    };
  }
  t.once = i;
  function s(v, _, p) {
    return h((m, S = null, C) => v((x) => m.call(S, _(x)), null, C), p);
  }
  t.map = s;
  function r(v, _, p) {
    return h((m, S = null, C) => v((x) => {
      _(x), m.call(S, x);
    }, null, C), p);
  }
  t.forEach = r;
  function n(v, _, p) {
    return h((m, S = null, C) => v((x) => _(x) && m.call(S, x), null, C), p);
  }
  t.filter = n;
  function o(v) {
    return v;
  }
  t.signal = o;
  function a(...v) {
    return (_, p = null, m) => {
      let S = ql(...v.map((C) => C((x) => _.call(p, x))));
      return c(S, m);
    };
  }
  t.any = a;
  function l(v, _, p, m) {
    let S = p;
    return s(v, (C) => (S = _(S, C), S), m);
  }
  t.reduce = l;
  function h(v, _) {
    let p, m = { onWillAddFirstListener() {
      p = v(S.fire, S);
    }, onDidRemoveLastListener() {
      p == null || p.dispose();
    } }, S = new O(m);
    return _ == null || _.add(S), S.event;
  }
  function c(v, _) {
    return _ instanceof Array ? _.push(v) : _ && _.add(v), v;
  }
  function d(v, _, p = 100, m = !1, S = !1, C, x) {
    let y, B, W, X = 0, z, ge = { leakWarningThreshold: C, onWillAddFirstListener() {
      y = v((le) => {
        X++, B = _(B, le), m && !W && (Y.fire(B), B = void 0), z = () => {
          let j = B;
          B = void 0, W = void 0, (!m || X > 1) && Y.fire(j), X = 0;
        }, typeof p == "number" ? (clearTimeout(W), W = setTimeout(z, p)) : W === void 0 && (W = 0, queueMicrotask(z));
      });
    }, onWillRemoveListener() {
      S && X > 0 && (z == null || z());
    }, onDidRemoveLastListener() {
      z = void 0, y.dispose();
    } }, Y = new O(ge);
    return x == null || x.add(Y), Y.event;
  }
  t.debounce = d;
  function u(v, _ = 0, p) {
    return t.debounce(v, (m, S) => m ? (m.push(S), m) : [S], _, void 0, !0, void 0, p);
  }
  t.accumulate = u;
  function g(v, _ = (m, S) => m === S, p) {
    let m = !0, S;
    return n(v, (C) => {
      let x = m || !_(C, S);
      return m = !1, S = C, x;
    }, p);
  }
  t.latch = g;
  function f(v, _, p) {
    return [t.filter(v, _, p), t.filter(v, (m) => !_(m), p)];
  }
  t.split = f;
  function b(v, _ = !1, p = [], m) {
    let S = p.slice(), C = v((B) => {
      S ? S.push(B) : y.fire(B);
    });
    m && m.add(C);
    let x = () => {
      S == null || S.forEach((B) => y.fire(B)), S = null;
    }, y = new O({ onWillAddFirstListener() {
      C || (C = v((B) => y.fire(B)), m && m.add(C));
    }, onDidAddFirstListener() {
      S && (_ ? setTimeout(x) : x());
    }, onDidRemoveLastListener() {
      C && C.dispose(), C = null;
    } });
    return m && m.add(y), y.event;
  }
  t.buffer = b;
  function E(v, _) {
    return (p, m, S) => {
      let C = _(new A());
      return v(function(x) {
        let y = C.evaluate(x);
        y !== T && p.call(m, y);
      }, void 0, S);
    };
  }
  t.chain = E;
  let T = Symbol("HaltChainable");
  class A {
    constructor() {
      this.steps = [];
    }
    map(_) {
      return this.steps.push(_), this;
    }
    forEach(_) {
      return this.steps.push((p) => (_(p), p)), this;
    }
    filter(_) {
      return this.steps.push((p) => _(p) ? p : T), this;
    }
    reduce(_, p) {
      let m = p;
      return this.steps.push((S) => (m = _(m, S), m)), this;
    }
    latch(_ = (p, m) => p === m) {
      let p = !0, m;
      return this.steps.push((S) => {
        let C = p || !_(S, m);
        return p = !1, m = S, C ? S : T;
      }), this;
    }
    evaluate(_) {
      for (let p of this.steps) if (_ = p(_), _ === T) break;
      return _;
    }
  }
  function P(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.on(_, m), C = () => v.removeListener(_, m), x = new O({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromNodeEventEmitter = P;
  function w(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.addEventListener(_, m), C = () => v.removeEventListener(_, m), x = new O({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromDOMEventEmitter = w;
  function L(v) {
    return new Promise((_) => i(v)(_));
  }
  t.toPromise = L;
  function D(v) {
    let _ = new O();
    return v.then((p) => {
      _.fire(p);
    }, () => {
      _.fire(void 0);
    }).finally(() => {
      _.dispose();
    }), _.event;
  }
  t.fromPromise = D;
  function F(v, _) {
    return v((p) => _.fire(p));
  }
  t.forward = F;
  function V(v, _, p) {
    return _(p), v((m) => _(m));
  }
  t.runAndSubscribe = V;
  class ee {
    constructor(_, p) {
      this._observable = _, this._counter = 0, this._hasChanged = !1;
      let m = { onWillAddFirstListener: () => {
        _.addObserver(this);
      }, onDidRemoveLastListener: () => {
        _.removeObserver(this);
      } };
      this.emitter = new O(m), p && p.add(this.emitter);
    }
    beginUpdate(_) {
      this._counter++;
    }
    handlePossibleChange(_) {
    }
    handleChange(_, p) {
      this._hasChanged = !0;
    }
    endUpdate(_) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function he(v, _) {
    return new ee(v, _).emitter.event;
  }
  t.fromObservable = he;
  function U(v) {
    return (_, p, m) => {
      let S = 0, C = !1, x = { beginUpdate() {
        S++;
      }, endUpdate() {
        S--, S === 0 && (v.reportChanges(), C && (C = !1, _.call(p)));
      }, handlePossibleChange() {
      }, handleChange() {
        C = !0;
      } };
      v.addObserver(x), v.reportChanges();
      let y = { dispose() {
        v.removeObserver(x);
      } };
      return m instanceof Zt ? m.add(y) : Array.isArray(m) && m.push(y), y;
    };
  }
  t.fromObservableLight = U;
})(Ne || (Ne = {}));
var Nr = class Wr {
  constructor(e) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${Wr._idPool++}`, Wr.all.add(this);
  }
  start(e) {
    this._stopWatch = new Vl(), this.listenerCount = e;
  }
  stop() {
    if (this._stopWatch) {
      let e = this._stopWatch.elapsed();
      this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
Nr.all = /* @__PURE__ */ new Set(), Nr._idPool = 0;
var Yl = Nr, Gl = -1, Ja = class Qa {
  constructor(e, i, s = (Qa._idPool++).toString(16).padStart(3, "0")) {
    this._errorHandler = e, this.threshold = i, this.name = s, this._warnCountdown = 0;
  }
  dispose() {
    var e;
    (e = this._stacks) == null || e.clear();
  }
  check(e, i) {
    let s = this.threshold;
    if (s <= 0 || i < s) return;
    this._stacks || (this._stacks = /* @__PURE__ */ new Map());
    let r = this._stacks.get(e.value) || 0;
    if (this._stacks.set(e.value, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
      this._warnCountdown = s * 0.5;
      let [n, o] = this.getMostFrequentStack(), a = `[${this.name}] potential listener LEAK detected, having ${i} listeners already. MOST frequent listener (${o}):`;
      console.warn(a), console.warn(n);
      let l = new Zl(a, n);
      this._errorHandler(l);
    }
    return () => {
      let n = this._stacks.get(e.value) || 0;
      this._stacks.set(e.value, n - 1);
    };
  }
  getMostFrequentStack() {
    if (!this._stacks) return;
    let e, i = 0;
    for (let [s, r] of this._stacks) (!e || i < r) && (e = [s, r], i = r);
    return e;
  }
};
Ja._idPool = 1;
var jl = Ja, Xl = class eh {
  constructor(e) {
    this.value = e;
  }
  static create() {
    let e = new Error();
    return new eh(e.stack ?? "");
  }
  print() {
    console.warn(this.value.split(`
`).slice(2).join(`
`));
  }
}, Zl = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerLeakError", this.stack = e;
  }
}, Jl = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerRefusalError", this.stack = e;
  }
}, Ql = 0, ir = class {
  constructor(e) {
    this.value = e, this.id = Ql++;
  }
}, ec = 2, tc, O = class {
  constructor(e) {
    var i, s, r, n;
    this._size = 0, this._options = e, this._leakageMon = (i = this._options) != null && i.leakWarningThreshold ? new jl((e == null ? void 0 : e.onListenerError) ?? ks, ((s = this._options) == null ? void 0 : s.leakWarningThreshold) ?? Gl) : void 0, this._perfMon = (r = this._options) != null && r._profName ? new Yl(this._options._profName) : void 0, this._deliveryQueue = (n = this._options) == null ? void 0 : n.deliveryQueue;
  }
  dispose() {
    var e, i, s, r;
    this._disposed || (this._disposed = !0, ((e = this._deliveryQueue) == null ? void 0 : e.current) === this && this._deliveryQueue.reset(), this._listeners && (this._listeners = void 0, this._size = 0), (s = (i = this._options) == null ? void 0 : i.onDidRemoveLastListener) == null || s.call(i), (r = this._leakageMon) == null || r.dispose());
  }
  get event() {
    return this._event ?? (this._event = (e, i, s) => {
      var a, l, h, c, d;
      if (this._leakageMon && this._size > this._leakageMon.threshold ** 2) {
        let u = `[${this._leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this._leakageMon.threshold})`;
        console.warn(u);
        let g = this._leakageMon.getMostFrequentStack() ?? ["UNKNOWN stack", -1], f = new Jl(`${u}. HINT: Stack shows most frequent listener (${g[1]}-times)`, g[0]);
        return (((a = this._options) == null ? void 0 : a.onListenerError) || ks)(f), K.None;
      }
      if (this._disposed) return K.None;
      i && (e = e.bind(i));
      let r = new ir(e), n;
      this._leakageMon && this._size >= Math.ceil(this._leakageMon.threshold * 0.2) && (r.stack = Xl.create(), n = this._leakageMon.check(r.stack, this._size + 1)), this._listeners ? this._listeners instanceof ir ? (this._deliveryQueue ?? (this._deliveryQueue = new ic()), this._listeners = [this._listeners, r]) : this._listeners.push(r) : ((h = (l = this._options) == null ? void 0 : l.onWillAddFirstListener) == null || h.call(l, this), this._listeners = r, (d = (c = this._options) == null ? void 0 : c.onDidAddFirstListener) == null || d.call(c, this)), this._size++;
      let o = ne(() => {
        n == null || n(), this._removeListener(r);
      });
      return s instanceof Zt ? s.add(o) : Array.isArray(s) && s.push(o), o;
    }), this._event;
  }
  _removeListener(e) {
    var n, o, a, l;
    if ((o = (n = this._options) == null ? void 0 : n.onWillRemoveListener) == null || o.call(n, this), !this._listeners) return;
    if (this._size === 1) {
      this._listeners = void 0, (l = (a = this._options) == null ? void 0 : a.onDidRemoveLastListener) == null || l.call(a, this), this._size = 0;
      return;
    }
    let i = this._listeners, s = i.indexOf(e);
    if (s === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
    this._size--, i[s] = void 0;
    let r = this._deliveryQueue.current === this;
    if (this._size * ec <= i.length) {
      let h = 0;
      for (let c = 0; c < i.length; c++) i[c] ? i[h++] = i[c] : r && (this._deliveryQueue.end--, h < this._deliveryQueue.i && this._deliveryQueue.i--);
      i.length = h;
    }
  }
  _deliver(e, i) {
    var r;
    if (!e) return;
    let s = ((r = this._options) == null ? void 0 : r.onListenerError) || ks;
    if (!s) {
      e.value(i);
      return;
    }
    try {
      e.value(i);
    } catch (n) {
      s(n);
    }
  }
  _deliverQueue(e) {
    let i = e.current._listeners;
    for (; e.i < e.end; ) this._deliver(i[e.i++], e.value);
    e.reset();
  }
  fire(e) {
    var i, s, r, n;
    if ((i = this._deliveryQueue) != null && i.current && (this._deliverQueue(this._deliveryQueue), (s = this._perfMon) == null || s.stop()), (r = this._perfMon) == null || r.start(this._size), this._listeners) if (this._listeners instanceof ir) this._deliver(this._listeners, e);
    else {
      let o = this._deliveryQueue;
      o.enqueue(this, e, this._listeners.length), this._deliverQueue(o);
    }
    (n = this._perfMon) == null || n.stop();
  }
  hasListeners() {
    return this._size > 0;
  }
}, ic = class {
  constructor() {
    this.i = -1, this.end = 0;
  }
  enqueue(e, i, s) {
    this.i = 0, this.end = s, this.current = e, this.value = i;
  }
  reset() {
    this.i = this.end, this.current = void 0, this.value = void 0;
  }
}, zr = class {
  constructor() {
    this.mapWindowIdToZoomLevel = /* @__PURE__ */ new Map(), this._onDidChangeZoomLevel = new O(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = /* @__PURE__ */ new Map(), this._onDidChangeFullscreen = new O(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = /* @__PURE__ */ new Map();
  }
  getZoomLevel(e) {
    return this.mapWindowIdToZoomLevel.get(this.getWindowId(e)) ?? 0;
  }
  setZoomLevel(e, i) {
    if (this.getZoomLevel(i) === e) return;
    let s = this.getWindowId(i);
    this.mapWindowIdToZoomLevel.set(s, e), this._onDidChangeZoomLevel.fire(s);
  }
  getZoomFactor(e) {
    return this.mapWindowIdToZoomFactor.get(this.getWindowId(e)) ?? 1;
  }
  setZoomFactor(e, i) {
    this.mapWindowIdToZoomFactor.set(this.getWindowId(i), e);
  }
  setFullscreen(e, i) {
    if (this.isFullscreen(i) === e) return;
    let s = this.getWindowId(i);
    this.mapWindowIdToFullScreen.set(s, e), this._onDidChangeFullscreen.fire(s);
  }
  isFullscreen(e) {
    return !!this.mapWindowIdToFullScreen.get(this.getWindowId(e));
  }
  getWindowId(e) {
    return e.vscodeWindowId;
  }
};
zr.INSTANCE = new zr();
var Ln = zr;
function sc(t, e, i) {
  typeof e == "string" && (e = t.matchMedia(e)), e.addEventListener("change", i);
}
Ln.INSTANCE.onDidChangeZoomLevel;
function rc(t) {
  return Ln.INSTANCE.getZoomFactor(t);
}
Ln.INSTANCE.onDidChangeFullscreen;
var Bi = typeof navigator == "object" ? navigator.userAgent : "", Hr = Bi.indexOf("Firefox") >= 0, nc = Bi.indexOf("AppleWebKit") >= 0, En = Bi.indexOf("Chrome") >= 0, oc = !En && Bi.indexOf("Safari") >= 0;
Bi.indexOf("Electron/") >= 0;
Bi.indexOf("Android") >= 0;
var sr = !1;
if (typeof $t.matchMedia == "function") {
  let t = $t.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"), e = $t.matchMedia("(display-mode: fullscreen)");
  sr = t.matches, sc($t, t, ({ matches: i }) => {
    sr && e.matches || (sr = i);
  });
}
var yi = "en", Ur = !1, qr = !1, Ls = !1, th = !1, fs, Es = yi, no = yi, ac, ft, ni = globalThis, Ie, La;
typeof ni.vscode < "u" && typeof ni.vscode.process < "u" ? Ie = ni.vscode.process : typeof process < "u" && typeof ((La = process == null ? void 0 : process.versions) == null ? void 0 : La.node) == "string" && (Ie = process);
var Ea, hc = typeof ((Ea = Ie == null ? void 0 : Ie.versions) == null ? void 0 : Ea.electron) == "string", lc = hc && (Ie == null ? void 0 : Ie.type) === "renderer", Ma;
if (typeof Ie == "object") {
  Ur = Ie.platform === "win32", qr = Ie.platform === "darwin", Ls = Ie.platform === "linux", Ls && Ie.env.SNAP && Ie.env.SNAP_REVISION, Ie.env.CI || Ie.env.BUILD_ARTIFACTSTAGINGDIRECTORY, fs = yi, Es = yi;
  let t = Ie.env.VSCODE_NLS_CONFIG;
  if (t) try {
    let e = JSON.parse(t);
    fs = e.userLocale, no = e.osLocale, Es = e.resolvedLanguage || yi, ac = (Ma = e.languagePack) == null ? void 0 : Ma.translationsConfigFile;
  } catch {
  }
  th = !0;
} else typeof navigator == "object" && !lc ? (ft = navigator.userAgent, Ur = ft.indexOf("Windows") >= 0, qr = ft.indexOf("Macintosh") >= 0, (ft.indexOf("Macintosh") >= 0 || ft.indexOf("iPad") >= 0 || ft.indexOf("iPhone") >= 0) && navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Ls = ft.indexOf("Linux") >= 0, (ft == null ? void 0 : ft.indexOf("Mobi")) >= 0, Es = globalThis._VSCODE_NLS_LANGUAGE || yi, fs = navigator.language.toLowerCase(), no = fs) : console.error("Unable to resolve platform.");
var ih = Ur, Lt = qr, cc = Ls, oo = th, Et = ft, Ht = Es, dc;
((t) => {
  function e() {
    return Ht;
  }
  t.value = e;
  function i() {
    return Ht.length === 2 ? Ht === "en" : Ht.length >= 3 ? Ht[0] === "e" && Ht[1] === "n" && Ht[2] === "-" : !1;
  }
  t.isDefaultVariant = i;
  function s() {
    return Ht === "en";
  }
  t.isDefault = s;
})(dc || (dc = {}));
var uc = typeof ni.postMessage == "function" && !ni.importScripts;
(() => {
  if (uc) {
    let t = [];
    ni.addEventListener("message", (i) => {
      if (i.data && i.data.vscodeScheduleAsyncWork) for (let s = 0, r = t.length; s < r; s++) {
        let n = t[s];
        if (n.id === i.data.vscodeScheduleAsyncWork) {
          t.splice(s, 1), n.callback();
          return;
        }
      }
    });
    let e = 0;
    return (i) => {
      let s = ++e;
      t.push({ id: s, callback: i }), ni.postMessage({ vscodeScheduleAsyncWork: s }, "*");
    };
  }
  return (t) => setTimeout(t);
})();
var _c = !!(Et && Et.indexOf("Chrome") >= 0);
Et && Et.indexOf("Firefox") >= 0;
!_c && Et && Et.indexOf("Safari") >= 0;
Et && Et.indexOf("Edg/") >= 0;
Et && Et.indexOf("Android") >= 0;
var mi = typeof navigator == "object" ? navigator : {};
oo || document.queryCommandSupported && document.queryCommandSupported("copy") || mi && mi.clipboard && mi.clipboard.writeText, oo || mi && mi.clipboard && mi.clipboard.readText;
var Mn = class {
  constructor() {
    this._keyCodeToStr = [], this._strToKeyCode = /* @__PURE__ */ Object.create(null);
  }
  define(e, i) {
    this._keyCodeToStr[e] = i, this._strToKeyCode[i.toLowerCase()] = e;
  }
  keyCodeToStr(e) {
    return this._keyCodeToStr[e];
  }
  strToKeyCode(e) {
    return this._strToKeyCode[e.toLowerCase()] || 0;
  }
}, rr = new Mn(), ao = new Mn(), ho = new Mn(), fc = new Array(230), sh;
((t) => {
  function e(a) {
    return rr.keyCodeToStr(a);
  }
  t.toString = e;
  function i(a) {
    return rr.strToKeyCode(a);
  }
  t.fromString = i;
  function s(a) {
    return ao.keyCodeToStr(a);
  }
  t.toUserSettingsUS = s;
  function r(a) {
    return ho.keyCodeToStr(a);
  }
  t.toUserSettingsGeneral = r;
  function n(a) {
    return ao.strToKeyCode(a) || ho.strToKeyCode(a);
  }
  t.fromUserSettings = n;
  function o(a) {
    if (a >= 98 && a <= 113) return null;
    switch (a) {
      case 16:
        return "Up";
      case 18:
        return "Down";
      case 15:
        return "Left";
      case 17:
        return "Right";
    }
    return rr.keyCodeToStr(a);
  }
  t.toElectronAccelerator = o;
})(sh || (sh = {}));
var gc = class rh {
  constructor(e, i, s, r, n) {
    this.ctrlKey = e, this.shiftKey = i, this.altKey = s, this.metaKey = r, this.keyCode = n;
  }
  equals(e) {
    return e instanceof rh && this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.metaKey === e.metaKey && this.keyCode === e.keyCode;
  }
  getHashCode() {
    let e = this.ctrlKey ? "1" : "0", i = this.shiftKey ? "1" : "0", s = this.altKey ? "1" : "0", r = this.metaKey ? "1" : "0";
    return `K${e}${i}${s}${r}${this.keyCode}`;
  }
  isModifierKey() {
    return this.keyCode === 0 || this.keyCode === 5 || this.keyCode === 57 || this.keyCode === 6 || this.keyCode === 4;
  }
  toKeybinding() {
    return new pc([this]);
  }
  isDuplicateModifierCase() {
    return this.ctrlKey && this.keyCode === 5 || this.shiftKey && this.keyCode === 4 || this.altKey && this.keyCode === 6 || this.metaKey && this.keyCode === 57;
  }
}, pc = class {
  constructor(t) {
    if (t.length === 0) throw zl("chords");
    this.chords = t;
  }
  getHashCode() {
    let t = "";
    for (let e = 0, i = this.chords.length; e < i; e++) e !== 0 && (t += ";"), t += this.chords[e].getHashCode();
    return t;
  }
  equals(t) {
    if (t === null || this.chords.length !== t.chords.length) return !1;
    for (let e = 0; e < this.chords.length; e++) if (!this.chords[e].equals(t.chords[e])) return !1;
    return !0;
  }
};
function vc(t) {
  if (t.charCode) {
    let i = String.fromCharCode(t.charCode).toUpperCase();
    return sh.fromString(i);
  }
  let e = t.keyCode;
  if (e === 3) return 7;
  if (Hr) switch (e) {
    case 59:
      return 85;
    case 60:
      if (cc) return 97;
      break;
    case 61:
      return 86;
    case 107:
      return 109;
    case 109:
      return 111;
    case 173:
      return 88;
    case 224:
      if (Lt) return 57;
      break;
  }
  else if (nc && (Lt && e === 93 || !Lt && e === 92))
    return 57;
  return fc[e] || 0;
}
var mc = Lt ? 256 : 2048, Sc = 512, wc = 1024, Cc = Lt ? 2048 : 256, lo = class {
  constructor(e) {
    var s;
    this._standardKeyboardEventBrand = !0;
    let i = e;
    this.browserEvent = i, this.target = i.target, this.ctrlKey = i.ctrlKey, this.shiftKey = i.shiftKey, this.altKey = i.altKey, this.metaKey = i.metaKey, this.altGraphKey = (s = i.getModifierState) == null ? void 0 : s.call(i, "AltGraph"), this.keyCode = vc(i), this.code = i.code, this.ctrlKey = this.ctrlKey || this.keyCode === 5, this.altKey = this.altKey || this.keyCode === 6, this.shiftKey = this.shiftKey || this.keyCode === 4, this.metaKey = this.metaKey || this.keyCode === 57, this._asKeybinding = this._computeKeybinding(), this._asKeyCodeChord = this._computeKeyCodeChord();
  }
  preventDefault() {
    this.browserEvent && this.browserEvent.preventDefault && this.browserEvent.preventDefault();
  }
  stopPropagation() {
    this.browserEvent && this.browserEvent.stopPropagation && this.browserEvent.stopPropagation();
  }
  toKeyCodeChord() {
    return this._asKeyCodeChord;
  }
  equals(e) {
    return this._asKeybinding === e;
  }
  _computeKeybinding() {
    let e = 0;
    this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (e = this.keyCode);
    let i = 0;
    return this.ctrlKey && (i |= mc), this.altKey && (i |= Sc), this.shiftKey && (i |= wc), this.metaKey && (i |= Cc), i |= e, i;
  }
  _computeKeyCodeChord() {
    let e = 0;
    return this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (e = this.keyCode), new gc(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, e);
  }
}, co = /* @__PURE__ */ new WeakMap();
function bc(t) {
  if (!t.parent || t.parent === t) return null;
  try {
    let e = t.location, i = t.parent.location;
    if (e.origin !== "null" && i.origin !== "null" && e.origin !== i.origin) return null;
  } catch {
    return null;
  }
  return t.parent;
}
var yc = class {
  static getSameOriginWindowChain(t) {
    let e = co.get(t);
    if (!e) {
      e = [], co.set(t, e);
      let i = t, s;
      do
        s = bc(i), s ? e.push({ window: new WeakRef(i), iframeElement: i.frameElement || null }) : e.push({ window: new WeakRef(i), iframeElement: null }), i = s;
      while (i);
    }
    return e.slice(0);
  }
  static getPositionOfChildWindowRelativeToAncestorWindow(t, e) {
    if (!e || t === e) return { top: 0, left: 0 };
    let i = 0, s = 0, r = this.getSameOriginWindowChain(t);
    for (let n of r) {
      let o = n.window.deref();
      if (i += (o == null ? void 0 : o.scrollY) ?? 0, s += (o == null ? void 0 : o.scrollX) ?? 0, o === e || !n.iframeElement) break;
      let a = n.iframeElement.getBoundingClientRect();
      i += a.top, s += a.left;
    }
    return { top: i, left: s };
  }
}, gs = class {
  constructor(e, i) {
    this.timestamp = Date.now(), this.browserEvent = i, this.leftButton = i.button === 0, this.middleButton = i.button === 1, this.rightButton = i.button === 2, this.buttons = i.buttons, this.target = i.target, this.detail = i.detail || 1, i.type === "dblclick" && (this.detail = 2), this.ctrlKey = i.ctrlKey, this.shiftKey = i.shiftKey, this.altKey = i.altKey, this.metaKey = i.metaKey, typeof i.pageX == "number" ? (this.posx = i.pageX, this.posy = i.pageY) : (this.posx = i.clientX + this.target.ownerDocument.body.scrollLeft + this.target.ownerDocument.documentElement.scrollLeft, this.posy = i.clientY + this.target.ownerDocument.body.scrollTop + this.target.ownerDocument.documentElement.scrollTop);
    let s = yc.getPositionOfChildWindowRelativeToAncestorWindow(e, i.view);
    this.posx -= s.left, this.posy -= s.top;
  }
  preventDefault() {
    this.browserEvent.preventDefault();
  }
  stopPropagation() {
    this.browserEvent.stopPropagation();
  }
}, uo = class {
  constructor(e, i = 0, s = 0) {
    var n;
    this.browserEvent = e || null, this.target = e ? e.target || e.targetNode || e.srcElement : null, this.deltaY = s, this.deltaX = i;
    let r = !1;
    if (En) {
      let o = navigator.userAgent.match(/Chrome\/(\d+)/);
      r = (o ? parseInt(o[1]) : 123) <= 122;
    }
    if (e) {
      let o = e, a = e, l = ((n = e.view) == null ? void 0 : n.devicePixelRatio) || 1;
      if (typeof o.wheelDeltaY < "u") r ? this.deltaY = o.wheelDeltaY / (120 * l) : this.deltaY = o.wheelDeltaY / 120;
      else if (typeof a.VERTICAL_AXIS < "u" && a.axis === a.VERTICAL_AXIS) this.deltaY = -a.detail / 3;
      else if (e.type === "wheel") {
        let h = e;
        h.deltaMode === h.DOM_DELTA_LINE ? Hr && !Lt ? this.deltaY = -e.deltaY / 3 : this.deltaY = -e.deltaY : this.deltaY = -e.deltaY / 40;
      }
      if (typeof o.wheelDeltaX < "u") oc && ih ? this.deltaX = -(o.wheelDeltaX / 120) : r ? this.deltaX = o.wheelDeltaX / (120 * l) : this.deltaX = o.wheelDeltaX / 120;
      else if (typeof a.HORIZONTAL_AXIS < "u" && a.axis === a.HORIZONTAL_AXIS) this.deltaX = -e.detail / 3;
      else if (e.type === "wheel") {
        let h = e;
        h.deltaMode === h.DOM_DELTA_LINE ? Hr && !Lt ? this.deltaX = -e.deltaX / 3 : this.deltaX = -e.deltaX : this.deltaX = -e.deltaX / 40;
      }
      this.deltaY === 0 && this.deltaX === 0 && e.wheelDelta && (r ? this.deltaY = e.wheelDelta / (120 * l) : this.deltaY = e.wheelDelta / 120);
    }
  }
  preventDefault() {
    var e;
    (e = this.browserEvent) == null || e.preventDefault();
  }
  stopPropagation() {
    var e;
    (e = this.browserEvent) == null || e.stopPropagation();
  }
}, nh = Object.freeze(function(t, e) {
  let i = setTimeout(t.bind(e), 0);
  return { dispose() {
    clearTimeout(i);
  } };
}), xc;
((t) => {
  function e(i) {
    return i === t.None || i === t.Cancelled || i instanceof kc ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  t.isCancellationToken = e, t.None = Object.freeze({ isCancellationRequested: !1, onCancellationRequested: Ne.None }), t.Cancelled = Object.freeze({ isCancellationRequested: !0, onCancellationRequested: nh });
})(xc || (xc = {}));
var kc = class {
  constructor() {
    this._isCancelled = !1, this._emitter = null;
  }
  cancel() {
    this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
  }
  get isCancellationRequested() {
    return this._isCancelled;
  }
  get onCancellationRequested() {
    return this._isCancelled ? nh : (this._emitter || (this._emitter = new O()), this._emitter.event);
  }
  dispose() {
    this._emitter && (this._emitter.dispose(), this._emitter = null);
  }
}, Rn = class {
  constructor(e, i) {
    this._isDisposed = !1, this._token = -1, typeof e == "function" && typeof i == "number" && this.setIfNotSet(e, i);
  }
  dispose() {
    this.cancel(), this._isDisposed = !0;
  }
  cancel() {
    this._token !== -1 && (clearTimeout(this._token), this._token = -1);
  }
  cancelAndSet(e, i) {
    if (this._isDisposed) throw new Ir("Calling 'cancelAndSet' on a disposed TimeoutTimer");
    this.cancel(), this._token = setTimeout(() => {
      this._token = -1, e();
    }, i);
  }
  setIfNotSet(e, i) {
    if (this._isDisposed) throw new Ir("Calling 'setIfNotSet' on a disposed TimeoutTimer");
    this._token === -1 && (this._token = setTimeout(() => {
      this._token = -1, e();
    }, i));
  }
}, Lc = class {
  constructor() {
    this.disposable = void 0, this.isDisposed = !1;
  }
  cancel() {
    var e;
    (e = this.disposable) == null || e.dispose(), this.disposable = void 0;
  }
  cancelAndSet(e, i, s = globalThis) {
    if (this.isDisposed) throw new Ir("Calling 'cancelAndSet' on a disposed IntervalTimer");
    this.cancel();
    let r = s.setInterval(() => {
      e();
    }, i);
    this.disposable = ne(() => {
      s.clearInterval(r), this.disposable = void 0;
    });
  }
  dispose() {
    this.cancel(), this.isDisposed = !0;
  }
}, Ec;
((t) => {
  async function e(s) {
    let r, n = await Promise.all(s.map((o) => o.then((a) => a, (a) => {
      r || (r = a);
    })));
    if (typeof r < "u") throw r;
    return n;
  }
  t.settled = e;
  function i(s) {
    return new Promise(async (r, n) => {
      try {
        await s(r, n);
      } catch (o) {
        n(o);
      }
    });
  }
  t.withAsyncBody = i;
})(Ec || (Ec = {}));
var _o = class at {
  static fromArray(e) {
    return new at((i) => {
      i.emitMany(e);
    });
  }
  static fromPromise(e) {
    return new at(async (i) => {
      i.emitMany(await e);
    });
  }
  static fromPromises(e) {
    return new at(async (i) => {
      await Promise.all(e.map(async (s) => i.emitOne(await s)));
    });
  }
  static merge(e) {
    return new at(async (i) => {
      await Promise.all(e.map(async (s) => {
        for await (let r of s) i.emitOne(r);
      }));
    });
  }
  constructor(e, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new O(), queueMicrotask(async () => {
      let s = { emitOne: (r) => this.emitOne(r), emitMany: (r) => this.emitMany(r), reject: (r) => this.reject(r) };
      try {
        await Promise.resolve(e(s)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let e = 0;
    return { next: async () => {
      do {
        if (this._state === 2) throw this._error;
        if (e < this._results.length) return { done: !1, value: this._results[e++] };
        if (this._state === 1) return { done: !0, value: void 0 };
        await Ne.toPromise(this._onStateChanged.event);
      } while (!0);
    }, return: async () => {
      var i;
      return (i = this._onReturn) == null || i.call(this), { done: !0, value: void 0 };
    } };
  }
  static map(e, i) {
    return new at(async (s) => {
      for await (let r of e) s.emitOne(i(r));
    });
  }
  map(e) {
    return at.map(this, e);
  }
  static filter(e, i) {
    return new at(async (s) => {
      for await (let r of e) i(r) && s.emitOne(r);
    });
  }
  filter(e) {
    return at.filter(this, e);
  }
  static coalesce(e) {
    return at.filter(e, (i) => !!i);
  }
  coalesce() {
    return at.coalesce(this);
  }
  static async toPromise(e) {
    let i = [];
    for await (let s of e) i.push(s);
    return i;
  }
  toPromise() {
    return at.toPromise(this);
  }
  emitOne(e) {
    this._state === 0 && (this._results.push(e), this._onStateChanged.fire());
  }
  emitMany(e) {
    this._state === 0 && (this._results = this._results.concat(e), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(e) {
    this._state === 0 && (this._state = 2, this._error = e, this._onStateChanged.fire());
  }
};
_o.EMPTY = _o.fromArray([]);
var { getWindow: kt, getWindowId: Mc, onDidRegisterWindow: Rc } = function() {
  let t = /* @__PURE__ */ new Map(), e = { window: $t, disposables: new Zt() };
  t.set($t.vscodeWindowId, e);
  let i = new O(), s = new O(), r = new O();
  function n(o, a) {
    return (typeof o == "number" ? t.get(o) : void 0) ?? (a ? e : void 0);
  }
  return { onDidRegisterWindow: i.event, onWillUnregisterWindow: r.event, onDidUnregisterWindow: s.event, registerWindow(o) {
    if (t.has(o.vscodeWindowId)) return K.None;
    let a = new Zt(), l = { window: o, disposables: a.add(new Zt()) };
    return t.set(o.vscodeWindowId, l), a.add(ne(() => {
      t.delete(o.vscodeWindowId), s.fire(o);
    })), a.add(H(o, Ee.BEFORE_UNLOAD, () => {
      r.fire(o);
    })), i.fire(l), a;
  }, getWindows() {
    return t.values();
  }, getWindowsCount() {
    return t.size;
  }, getWindowId(o) {
    return o.vscodeWindowId;
  }, hasWindow(o) {
    return t.has(o);
  }, getWindowById: n, getWindow(o) {
    var h;
    let a = o;
    if ((h = a == null ? void 0 : a.ownerDocument) != null && h.defaultView) return a.ownerDocument.defaultView.window;
    let l = o;
    return l != null && l.view ? l.view.window : $t;
  }, getDocument(o) {
    return kt(o).document;
  } };
}(), Bc = class {
  constructor(e, i, s, r) {
    this._node = e, this._type = i, this._handler = s, this._options = r || !1, this._node.addEventListener(this._type, this._handler, this._options);
  }
  dispose() {
    this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
  }
};
function H(t, e, i, s) {
  return new Bc(t, e, i, s);
}
var fo = function(t, e, i, s) {
  return H(t, e, i, s);
}, Bn, Dc = class extends Lc {
  constructor(t) {
    super(), this.defaultTarget = t && kt(t);
  }
  cancelAndSet(t, e, i) {
    return super.cancelAndSet(t, e, i ?? this.defaultTarget);
  }
}, go = class {
  constructor(e, i = 0) {
    this._runner = e, this.priority = i, this._canceled = !1;
  }
  dispose() {
    this._canceled = !0;
  }
  execute() {
    if (!this._canceled) try {
      this._runner();
    } catch (e) {
      ks(e);
    }
  }
  static sort(e, i) {
    return i.priority - e.priority;
  }
};
(function() {
  let t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = (n) => {
    i.set(n, !1);
    let o = t.get(n) ?? [];
    for (e.set(n, o), t.set(n, []), s.set(n, !0); o.length > 0; ) o.sort(go.sort), o.shift().execute();
    s.set(n, !1);
  };
  Bn = (n, o, a = 0) => {
    let l = Mc(n), h = new go(o, a), c = t.get(l);
    return c || (c = [], t.set(l, c)), c.push(h), i.get(l) || (i.set(l, !0), n.requestAnimationFrame(() => r(l))), h;
  };
})();
function Tc(t) {
  let e = t.getBoundingClientRect(), i = kt(t);
  return { left: e.left + i.scrollX, top: e.top + i.scrollY, width: e.width, height: e.height };
}
var Ee = { CLICK: "click", MOUSE_DOWN: "mousedown", MOUSE_OVER: "mouseover", MOUSE_LEAVE: "mouseleave", MOUSE_WHEEL: "wheel", POINTER_UP: "pointerup", POINTER_DOWN: "pointerdown", POINTER_MOVE: "pointermove", KEY_DOWN: "keydown", KEY_UP: "keyup", BEFORE_UNLOAD: "beforeunload", CHANGE: "change", FOCUS: "focus", BLUR: "blur", INPUT: "input" }, Ac = class {
  constructor(t) {
    this.domNode = t, this._maxWidth = "", this._width = "", this._height = "", this._top = "", this._left = "", this._bottom = "", this._right = "", this._paddingTop = "", this._paddingLeft = "", this._paddingBottom = "", this._paddingRight = "", this._fontFamily = "", this._fontWeight = "", this._fontSize = "", this._fontStyle = "", this._fontFeatureSettings = "", this._fontVariationSettings = "", this._textDecoration = "", this._lineHeight = "", this._letterSpacing = "", this._className = "", this._display = "", this._position = "", this._visibility = "", this._color = "", this._backgroundColor = "", this._layerHint = !1, this._contain = "none", this._boxShadow = "";
  }
  setMaxWidth(t) {
    let e = Qe(t);
    this._maxWidth !== e && (this._maxWidth = e, this.domNode.style.maxWidth = this._maxWidth);
  }
  setWidth(t) {
    let e = Qe(t);
    this._width !== e && (this._width = e, this.domNode.style.width = this._width);
  }
  setHeight(t) {
    let e = Qe(t);
    this._height !== e && (this._height = e, this.domNode.style.height = this._height);
  }
  setTop(t) {
    let e = Qe(t);
    this._top !== e && (this._top = e, this.domNode.style.top = this._top);
  }
  setLeft(t) {
    let e = Qe(t);
    this._left !== e && (this._left = e, this.domNode.style.left = this._left);
  }
  setBottom(t) {
    let e = Qe(t);
    this._bottom !== e && (this._bottom = e, this.domNode.style.bottom = this._bottom);
  }
  setRight(t) {
    let e = Qe(t);
    this._right !== e && (this._right = e, this.domNode.style.right = this._right);
  }
  setPaddingTop(t) {
    let e = Qe(t);
    this._paddingTop !== e && (this._paddingTop = e, this.domNode.style.paddingTop = this._paddingTop);
  }
  setPaddingLeft(t) {
    let e = Qe(t);
    this._paddingLeft !== e && (this._paddingLeft = e, this.domNode.style.paddingLeft = this._paddingLeft);
  }
  setPaddingBottom(t) {
    let e = Qe(t);
    this._paddingBottom !== e && (this._paddingBottom = e, this.domNode.style.paddingBottom = this._paddingBottom);
  }
  setPaddingRight(t) {
    let e = Qe(t);
    this._paddingRight !== e && (this._paddingRight = e, this.domNode.style.paddingRight = this._paddingRight);
  }
  setFontFamily(t) {
    this._fontFamily !== t && (this._fontFamily = t, this.domNode.style.fontFamily = this._fontFamily);
  }
  setFontWeight(t) {
    this._fontWeight !== t && (this._fontWeight = t, this.domNode.style.fontWeight = this._fontWeight);
  }
  setFontSize(t) {
    let e = Qe(t);
    this._fontSize !== e && (this._fontSize = e, this.domNode.style.fontSize = this._fontSize);
  }
  setFontStyle(t) {
    this._fontStyle !== t && (this._fontStyle = t, this.domNode.style.fontStyle = this._fontStyle);
  }
  setFontFeatureSettings(t) {
    this._fontFeatureSettings !== t && (this._fontFeatureSettings = t, this.domNode.style.fontFeatureSettings = this._fontFeatureSettings);
  }
  setFontVariationSettings(t) {
    this._fontVariationSettings !== t && (this._fontVariationSettings = t, this.domNode.style.fontVariationSettings = this._fontVariationSettings);
  }
  setTextDecoration(t) {
    this._textDecoration !== t && (this._textDecoration = t, this.domNode.style.textDecoration = this._textDecoration);
  }
  setLineHeight(t) {
    let e = Qe(t);
    this._lineHeight !== e && (this._lineHeight = e, this.domNode.style.lineHeight = this._lineHeight);
  }
  setLetterSpacing(t) {
    let e = Qe(t);
    this._letterSpacing !== e && (this._letterSpacing = e, this.domNode.style.letterSpacing = this._letterSpacing);
  }
  setClassName(t) {
    this._className !== t && (this._className = t, this.domNode.className = this._className);
  }
  toggleClassName(t, e) {
    this.domNode.classList.toggle(t, e), this._className = this.domNode.className;
  }
  setDisplay(t) {
    this._display !== t && (this._display = t, this.domNode.style.display = this._display);
  }
  setPosition(t) {
    this._position !== t && (this._position = t, this.domNode.style.position = this._position);
  }
  setVisibility(t) {
    this._visibility !== t && (this._visibility = t, this.domNode.style.visibility = this._visibility);
  }
  setColor(t) {
    this._color !== t && (this._color = t, this.domNode.style.color = this._color);
  }
  setBackgroundColor(t) {
    this._backgroundColor !== t && (this._backgroundColor = t, this.domNode.style.backgroundColor = this._backgroundColor);
  }
  setLayerHinting(t) {
    this._layerHint !== t && (this._layerHint = t, this.domNode.style.transform = this._layerHint ? "translate3d(0px, 0px, 0px)" : "");
  }
  setBoxShadow(t) {
    this._boxShadow !== t && (this._boxShadow = t, this.domNode.style.boxShadow = t);
  }
  setContain(t) {
    this._contain !== t && (this._contain = t, this.domNode.style.contain = this._contain);
  }
  setAttribute(t, e) {
    this.domNode.setAttribute(t, e);
  }
  removeAttribute(t) {
    this.domNode.removeAttribute(t);
  }
  appendChild(t) {
    this.domNode.appendChild(t.domNode);
  }
  removeChild(t) {
    this.domNode.removeChild(t.domNode);
  }
};
function Qe(t) {
  return typeof t == "number" ? `${t}px` : t;
}
function es(t) {
  return new Ac(t);
}
var oh = class {
  constructor() {
    this._hooks = new Zt(), this._pointerMoveCallback = null, this._onStopCallback = null;
  }
  dispose() {
    this.stopMonitoring(!1), this._hooks.dispose();
  }
  stopMonitoring(e, i) {
    if (!this.isMonitoring()) return;
    this._hooks.clear(), this._pointerMoveCallback = null;
    let s = this._onStopCallback;
    this._onStopCallback = null, e && s && s(i);
  }
  isMonitoring() {
    return !!this._pointerMoveCallback;
  }
  startMonitoring(e, i, s, r, n) {
    this.isMonitoring() && this.stopMonitoring(!1), this._pointerMoveCallback = r, this._onStopCallback = n;
    let o = e;
    try {
      e.setPointerCapture(i), this._hooks.add(ne(() => {
        try {
          e.releasePointerCapture(i);
        } catch {
        }
      }));
    } catch {
      o = kt(e);
    }
    this._hooks.add(H(o, Ee.POINTER_MOVE, (a) => {
      if (a.buttons !== s) {
        this.stopMonitoring(!0);
        return;
      }
      a.preventDefault(), this._pointerMoveCallback(a);
    })), this._hooks.add(H(o, Ee.POINTER_UP, (a) => this.stopMonitoring(!0)));
  }
};
function Pc(t, e, i) {
  let s = null, r = null;
  if (typeof i.value == "function" ? (s = "value", r = i.value, r.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof i.get == "function" && (s = "get", r = i.get), !r) throw new Error("not supported");
  let n = `$memoize$${e}`;
  i[s] = function(...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, { configurable: !1, enumerable: !1, writable: !1, value: r.apply(this, o) }), this[n];
  };
}
var bt;
((t) => (t.Tap = "-xterm-gesturetap", t.Change = "-xterm-gesturechange", t.Start = "-xterm-gesturestart", t.End = "-xterm-gesturesend", t.Contextmenu = "-xterm-gesturecontextmenu"))(bt || (bt = {}));
var Gi = class We extends K {
  constructor() {
    super(), this.dispatched = !1, this.targets = new ro(), this.ignoreTargets = new ro(), this.activeTouches = {}, this.handle = null, this._lastSetTapCountTime = 0, this._register(Ne.runAndSubscribe(Rc, ({ window: e, disposables: i }) => {
      i.add(H(e.document, "touchstart", (s) => this.onTouchStart(s), { passive: !1 })), i.add(H(e.document, "touchend", (s) => this.onTouchEnd(e, s))), i.add(H(e.document, "touchmove", (s) => this.onTouchMove(s), { passive: !1 }));
    }, { window: $t, disposables: this._store }));
  }
  static addTarget(e) {
    if (!We.isTouchDevice()) return K.None;
    We.INSTANCE || (We.INSTANCE = new We());
    let i = We.INSTANCE.targets.push(e);
    return ne(i);
  }
  static ignoreTarget(e) {
    if (!We.isTouchDevice()) return K.None;
    We.INSTANCE || (We.INSTANCE = new We());
    let i = We.INSTANCE.ignoreTargets.push(e);
    return ne(i);
  }
  static isTouchDevice() {
    return "ontouchstart" in $t || navigator.maxTouchPoints > 0;
  }
  dispose() {
    this.handle && (this.handle.dispose(), this.handle = null), super.dispose();
  }
  onTouchStart(e) {
    let i = Date.now();
    this.handle && (this.handle.dispose(), this.handle = null);
    for (let s = 0, r = e.targetTouches.length; s < r; s++) {
      let n = e.targetTouches.item(s);
      this.activeTouches[n.identifier] = { id: n.identifier, initialTarget: n.target, initialTimeStamp: i, initialPageX: n.pageX, initialPageY: n.pageY, rollingTimestamps: [i], rollingPageX: [n.pageX], rollingPageY: [n.pageY] };
      let o = this.newGestureEvent(bt.Start, n.target);
      o.pageX = n.pageX, o.pageY = n.pageY, this.dispatchEvent(o);
    }
    this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
  }
  onTouchEnd(e, i) {
    let s = Date.now(), r = Object.keys(this.activeTouches).length;
    for (let n = 0, o = i.changedTouches.length; n < o; n++) {
      let a = i.changedTouches.item(n);
      if (!this.activeTouches.hasOwnProperty(String(a.identifier))) {
        console.warn("move of an UNKNOWN touch", a);
        continue;
      }
      let l = this.activeTouches[a.identifier], h = Date.now() - l.initialTimeStamp;
      if (h < We.HOLD_DELAY && Math.abs(l.initialPageX - it(l.rollingPageX)) < 30 && Math.abs(l.initialPageY - it(l.rollingPageY)) < 30) {
        let c = this.newGestureEvent(bt.Tap, l.initialTarget);
        c.pageX = it(l.rollingPageX), c.pageY = it(l.rollingPageY), this.dispatchEvent(c);
      } else if (h >= We.HOLD_DELAY && Math.abs(l.initialPageX - it(l.rollingPageX)) < 30 && Math.abs(l.initialPageY - it(l.rollingPageY)) < 30) {
        let c = this.newGestureEvent(bt.Contextmenu, l.initialTarget);
        c.pageX = it(l.rollingPageX), c.pageY = it(l.rollingPageY), this.dispatchEvent(c);
      } else if (r === 1) {
        let c = it(l.rollingPageX), d = it(l.rollingPageY), u = it(l.rollingTimestamps) - l.rollingTimestamps[0], g = c - l.rollingPageX[0], f = d - l.rollingPageY[0], b = [...this.targets].filter((E) => l.initialTarget instanceof Node && E.contains(l.initialTarget));
        this.inertia(e, b, s, Math.abs(g) / u, g > 0 ? 1 : -1, c, Math.abs(f) / u, f > 0 ? 1 : -1, d);
      }
      this.dispatchEvent(this.newGestureEvent(bt.End, l.initialTarget)), delete this.activeTouches[a.identifier];
    }
    this.dispatched && (i.preventDefault(), i.stopPropagation(), this.dispatched = !1);
  }
  newGestureEvent(e, i) {
    let s = document.createEvent("CustomEvent");
    return s.initEvent(e, !1, !0), s.initialTarget = i, s.tapCount = 0, s;
  }
  dispatchEvent(e) {
    if (e.type === bt.Tap) {
      let i = (/* @__PURE__ */ new Date()).getTime(), s = 0;
      i - this._lastSetTapCountTime > We.CLEAR_TAP_COUNT_TIME ? s = 1 : s = 2, this._lastSetTapCountTime = i, e.tapCount = s;
    } else (e.type === bt.Change || e.type === bt.Contextmenu) && (this._lastSetTapCountTime = 0);
    if (e.initialTarget instanceof Node) {
      for (let s of this.ignoreTargets) if (s.contains(e.initialTarget)) return;
      let i = [];
      for (let s of this.targets) if (s.contains(e.initialTarget)) {
        let r = 0, n = e.initialTarget;
        for (; n && n !== s; ) r++, n = n.parentElement;
        i.push([r, s]);
      }
      i.sort((s, r) => s[0] - r[0]);
      for (let [s, r] of i) r.dispatchEvent(e), this.dispatched = !0;
    }
  }
  inertia(e, i, s, r, n, o, a, l, h) {
    this.handle = Bn(e, () => {
      let c = Date.now(), d = c - s, u = 0, g = 0, f = !0;
      r += We.SCROLL_FRICTION * d, a += We.SCROLL_FRICTION * d, r > 0 && (f = !1, u = n * r * d), a > 0 && (f = !1, g = l * a * d);
      let b = this.newGestureEvent(bt.Change);
      b.translationX = u, b.translationY = g, i.forEach((E) => E.dispatchEvent(b)), f || this.inertia(e, i, c, r, n, o + u, a, l, h + g);
    });
  }
  onTouchMove(e) {
    let i = Date.now();
    for (let s = 0, r = e.changedTouches.length; s < r; s++) {
      let n = e.changedTouches.item(s);
      if (!this.activeTouches.hasOwnProperty(String(n.identifier))) {
        console.warn("end of an UNKNOWN touch", n);
        continue;
      }
      let o = this.activeTouches[n.identifier], a = this.newGestureEvent(bt.Change, o.initialTarget);
      a.translationX = n.pageX - it(o.rollingPageX), a.translationY = n.pageY - it(o.rollingPageY), a.pageX = n.pageX, a.pageY = n.pageY, this.dispatchEvent(a), o.rollingPageX.length > 3 && (o.rollingPageX.shift(), o.rollingPageY.shift(), o.rollingTimestamps.shift()), o.rollingPageX.push(n.pageX), o.rollingPageY.push(n.pageY), o.rollingTimestamps.push(i);
    }
    this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
  }
};
Gi.SCROLL_FRICTION = -5e-3, Gi.HOLD_DELAY = 700, Gi.CLEAR_TAP_COUNT_TIME = 400, fe([Pc], Gi, "isTouchDevice", 1);
var Oc = Gi, Dn = class extends K {
  onclick(e, i) {
    this._register(H(e, Ee.CLICK, (s) => i(new gs(kt(e), s))));
  }
  onmousedown(e, i) {
    this._register(H(e, Ee.MOUSE_DOWN, (s) => i(new gs(kt(e), s))));
  }
  onmouseover(e, i) {
    this._register(H(e, Ee.MOUSE_OVER, (s) => i(new gs(kt(e), s))));
  }
  onmouseleave(e, i) {
    this._register(H(e, Ee.MOUSE_LEAVE, (s) => i(new gs(kt(e), s))));
  }
  onkeydown(e, i) {
    this._register(H(e, Ee.KEY_DOWN, (s) => i(new lo(s))));
  }
  onkeyup(e, i) {
    this._register(H(e, Ee.KEY_UP, (s) => i(new lo(s))));
  }
  oninput(e, i) {
    this._register(H(e, Ee.INPUT, i));
  }
  onblur(e, i) {
    this._register(H(e, Ee.BLUR, i));
  }
  onfocus(e, i) {
    this._register(H(e, Ee.FOCUS, i));
  }
  onchange(e, i) {
    this._register(H(e, Ee.CHANGE, i));
  }
  ignoreGesture(e) {
    return Oc.ignoreTarget(e);
  }
}, po = 11, Ic = class extends Dn {
  constructor(t) {
    super(), this._onActivate = t.onActivate, this.bgDomNode = document.createElement("div"), this.bgDomNode.className = "arrow-background", this.bgDomNode.style.position = "absolute", this.bgDomNode.style.width = t.bgWidth + "px", this.bgDomNode.style.height = t.bgHeight + "px", typeof t.top < "u" && (this.bgDomNode.style.top = "0px"), typeof t.left < "u" && (this.bgDomNode.style.left = "0px"), typeof t.bottom < "u" && (this.bgDomNode.style.bottom = "0px"), typeof t.right < "u" && (this.bgDomNode.style.right = "0px"), this.domNode = document.createElement("div"), this.domNode.className = t.className, this.domNode.style.position = "absolute", this.domNode.style.width = po + "px", this.domNode.style.height = po + "px", typeof t.top < "u" && (this.domNode.style.top = t.top + "px"), typeof t.left < "u" && (this.domNode.style.left = t.left + "px"), typeof t.bottom < "u" && (this.domNode.style.bottom = t.bottom + "px"), typeof t.right < "u" && (this.domNode.style.right = t.right + "px"), this._pointerMoveMonitor = this._register(new oh()), this._register(fo(this.bgDomNode, Ee.POINTER_DOWN, (e) => this._arrowPointerDown(e))), this._register(fo(this.domNode, Ee.POINTER_DOWN, (e) => this._arrowPointerDown(e))), this._pointerdownRepeatTimer = this._register(new Dc()), this._pointerdownScheduleRepeatTimer = this._register(new Rn());
  }
  _arrowPointerDown(t) {
    if (!t.target || !(t.target instanceof Element)) return;
    let e = () => {
      this._pointerdownRepeatTimer.cancelAndSet(() => this._onActivate(), 1e3 / 24, kt(t));
    };
    this._onActivate(), this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancelAndSet(e, 200), this._pointerMoveMonitor.startMonitoring(t.target, t.pointerId, t.buttons, (i) => {
    }, () => {
      this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancel();
    }), t.preventDefault();
  }
}, $c = class Kr {
  constructor(e, i, s, r, n, o, a) {
    this._forceIntegerValues = e, this._scrollStateBrand = void 0, this._forceIntegerValues && (i = i | 0, s = s | 0, r = r | 0, n = n | 0, o = o | 0, a = a | 0), this.rawScrollLeft = r, this.rawScrollTop = a, i < 0 && (i = 0), r + i > s && (r = s - i), r < 0 && (r = 0), n < 0 && (n = 0), a + n > o && (a = o - n), a < 0 && (a = 0), this.width = i, this.scrollWidth = s, this.scrollLeft = r, this.height = n, this.scrollHeight = o, this.scrollTop = a;
  }
  equals(e) {
    return this.rawScrollLeft === e.rawScrollLeft && this.rawScrollTop === e.rawScrollTop && this.width === e.width && this.scrollWidth === e.scrollWidth && this.scrollLeft === e.scrollLeft && this.height === e.height && this.scrollHeight === e.scrollHeight && this.scrollTop === e.scrollTop;
  }
  withScrollDimensions(e, i) {
    return new Kr(this._forceIntegerValues, typeof e.width < "u" ? e.width : this.width, typeof e.scrollWidth < "u" ? e.scrollWidth : this.scrollWidth, i ? this.rawScrollLeft : this.scrollLeft, typeof e.height < "u" ? e.height : this.height, typeof e.scrollHeight < "u" ? e.scrollHeight : this.scrollHeight, i ? this.rawScrollTop : this.scrollTop);
  }
  withScrollPosition(e) {
    return new Kr(this._forceIntegerValues, this.width, this.scrollWidth, typeof e.scrollLeft < "u" ? e.scrollLeft : this.rawScrollLeft, this.height, this.scrollHeight, typeof e.scrollTop < "u" ? e.scrollTop : this.rawScrollTop);
  }
  createScrollEvent(e, i) {
    let s = this.width !== e.width, r = this.scrollWidth !== e.scrollWidth, n = this.scrollLeft !== e.scrollLeft, o = this.height !== e.height, a = this.scrollHeight !== e.scrollHeight, l = this.scrollTop !== e.scrollTop;
    return { inSmoothScrolling: i, oldWidth: e.width, oldScrollWidth: e.scrollWidth, oldScrollLeft: e.scrollLeft, width: this.width, scrollWidth: this.scrollWidth, scrollLeft: this.scrollLeft, oldHeight: e.height, oldScrollHeight: e.scrollHeight, oldScrollTop: e.scrollTop, height: this.height, scrollHeight: this.scrollHeight, scrollTop: this.scrollTop, widthChanged: s, scrollWidthChanged: r, scrollLeftChanged: n, heightChanged: o, scrollHeightChanged: a, scrollTopChanged: l };
  }
}, Fc = class extends K {
  constructor(t) {
    super(), this._scrollableBrand = void 0, this._onScroll = this._register(new O()), this.onScroll = this._onScroll.event, this._smoothScrollDuration = t.smoothScrollDuration, this._scheduleAtNextAnimationFrame = t.scheduleAtNextAnimationFrame, this._state = new $c(t.forceIntegerValues, 0, 0, 0, 0, 0, 0), this._smoothScrolling = null;
  }
  dispose() {
    this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), super.dispose();
  }
  setSmoothScrollDuration(t) {
    this._smoothScrollDuration = t;
  }
  validateScrollPosition(t) {
    return this._state.withScrollPosition(t);
  }
  getScrollDimensions() {
    return this._state;
  }
  setScrollDimensions(t, e) {
    var s;
    let i = this._state.withScrollDimensions(t, e);
    this._setState(i, !!this._smoothScrolling), (s = this._smoothScrolling) == null || s.acceptScrollDimensions(this._state);
  }
  getFutureScrollPosition() {
    return this._smoothScrolling ? this._smoothScrolling.to : this._state;
  }
  getCurrentScrollPosition() {
    return this._state;
  }
  setScrollPositionNow(t) {
    let e = this._state.withScrollPosition(t);
    this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), this._setState(e, !1);
  }
  setScrollPositionSmooth(t, e) {
    if (this._smoothScrollDuration === 0) return this.setScrollPositionNow(t);
    if (this._smoothScrolling) {
      t = { scrollLeft: typeof t.scrollLeft > "u" ? this._smoothScrolling.to.scrollLeft : t.scrollLeft, scrollTop: typeof t.scrollTop > "u" ? this._smoothScrolling.to.scrollTop : t.scrollTop };
      let i = this._state.withScrollPosition(t);
      if (this._smoothScrolling.to.scrollLeft === i.scrollLeft && this._smoothScrolling.to.scrollTop === i.scrollTop) return;
      let s;
      e ? s = new mo(this._smoothScrolling.from, i, this._smoothScrolling.startTime, this._smoothScrolling.duration) : s = this._smoothScrolling.combine(this._state, i, this._smoothScrollDuration), this._smoothScrolling.dispose(), this._smoothScrolling = s;
    } else {
      let i = this._state.withScrollPosition(t);
      this._smoothScrolling = mo.start(this._state, i, this._smoothScrollDuration);
    }
    this._smoothScrolling.animationFrameDisposable = this._scheduleAtNextAnimationFrame(() => {
      this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable = null, this._performSmoothScrolling());
    });
  }
  hasPendingScrollAnimation() {
    return !!this._smoothScrolling;
  }
  _performSmoothScrolling() {
    if (!this._smoothScrolling) return;
    let t = this._smoothScrolling.tick(), e = this._state.withScrollPosition(t);
    if (this._setState(e, !0), !!this._smoothScrolling) {
      if (t.isDone) {
        this._smoothScrolling.dispose(), this._smoothScrolling = null;
        return;
      }
      this._smoothScrolling.animationFrameDisposable = this._scheduleAtNextAnimationFrame(() => {
        this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable = null, this._performSmoothScrolling());
      });
    }
  }
  _setState(t, e) {
    let i = this._state;
    i.equals(t) || (this._state = t, this._onScroll.fire(this._state.createScrollEvent(i, e)));
  }
}, vo = class {
  constructor(e, i, s) {
    this.scrollLeft = e, this.scrollTop = i, this.isDone = s;
  }
};
function nr(t, e) {
  let i = e - t;
  return function(s) {
    return t + i * zc(s);
  };
}
function Nc(t, e, i) {
  return function(s) {
    return s < i ? t(s / i) : e((s - i) / (1 - i));
  };
}
var mo = class Vr {
  constructor(e, i, s, r) {
    this.from = e, this.to = i, this.duration = r, this.startTime = s, this.animationFrameDisposable = null, this._initAnimations();
  }
  _initAnimations() {
    this.scrollLeft = this._initAnimation(this.from.scrollLeft, this.to.scrollLeft, this.to.width), this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
  }
  _initAnimation(e, i, s) {
    if (Math.abs(e - i) > 2.5 * s) {
      let r, n;
      return e < i ? (r = e + 0.75 * s, n = i - 0.75 * s) : (r = e - 0.75 * s, n = i + 0.75 * s), Nc(nr(e, r), nr(n, i), 0.33);
    }
    return nr(e, i);
  }
  dispose() {
    this.animationFrameDisposable !== null && (this.animationFrameDisposable.dispose(), this.animationFrameDisposable = null);
  }
  acceptScrollDimensions(e) {
    this.to = e.withScrollPosition(this.to), this._initAnimations();
  }
  tick() {
    return this._tick(Date.now());
  }
  _tick(e) {
    let i = (e - this.startTime) / this.duration;
    if (i < 1) {
      let s = this.scrollLeft(i), r = this.scrollTop(i);
      return new vo(s, r, !1);
    }
    return new vo(this.to.scrollLeft, this.to.scrollTop, !0);
  }
  combine(e, i, s) {
    return Vr.start(e, i, s);
  }
  static start(e, i, s) {
    s = s + 10;
    let r = Date.now() - 10;
    return new Vr(e, i, r, s);
  }
};
function Wc(t) {
  return Math.pow(t, 3);
}
function zc(t) {
  return 1 - Wc(1 - t);
}
var Hc = class extends K {
  constructor(e, i, s) {
    super(), this._visibility = e, this._visibleClassName = i, this._invisibleClassName = s, this._domNode = null, this._isVisible = !1, this._isNeeded = !1, this._rawShouldBeVisible = !1, this._shouldBeVisible = !1, this._revealTimer = this._register(new Rn());
  }
  setVisibility(e) {
    this._visibility !== e && (this._visibility = e, this._updateShouldBeVisible());
  }
  setShouldBeVisible(e) {
    this._rawShouldBeVisible = e, this._updateShouldBeVisible();
  }
  _applyVisibilitySetting() {
    return this._visibility === 2 ? !1 : this._visibility === 3 ? !0 : this._rawShouldBeVisible;
  }
  _updateShouldBeVisible() {
    let e = this._applyVisibilitySetting();
    this._shouldBeVisible !== e && (this._shouldBeVisible = e, this.ensureVisibility());
  }
  setIsNeeded(e) {
    this._isNeeded !== e && (this._isNeeded = e, this.ensureVisibility());
  }
  setDomNode(e) {
    this._domNode = e, this._domNode.setClassName(this._invisibleClassName), this.setShouldBeVisible(!1);
  }
  ensureVisibility() {
    if (!this._isNeeded) {
      this._hide(!1);
      return;
    }
    this._shouldBeVisible ? this._reveal() : this._hide(!0);
  }
  _reveal() {
    this._isVisible || (this._isVisible = !0, this._revealTimer.setIfNotSet(() => {
      var e;
      (e = this._domNode) == null || e.setClassName(this._visibleClassName);
    }, 0));
  }
  _hide(e) {
    var i;
    this._revealTimer.cancel(), this._isVisible && (this._isVisible = !1, (i = this._domNode) == null || i.setClassName(this._invisibleClassName + (e ? " fade" : "")));
  }
}, Uc = 140, ah = class extends Dn {
  constructor(e) {
    super(), this._lazyRender = e.lazyRender, this._host = e.host, this._scrollable = e.scrollable, this._scrollByPage = e.scrollByPage, this._scrollbarState = e.scrollbarState, this._visibilityController = this._register(new Hc(e.visibility, "visible scrollbar " + e.extraScrollbarClassName, "invisible scrollbar " + e.extraScrollbarClassName)), this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._pointerMoveMonitor = this._register(new oh()), this._shouldRender = !0, this.domNode = es(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this._visibilityController.setDomNode(this.domNode), this.domNode.setPosition("absolute"), this._register(H(this.domNode.domNode, Ee.POINTER_DOWN, (i) => this._domNodePointerDown(i)));
  }
  _createArrow(e) {
    let i = this._register(new Ic(e));
    this.domNode.domNode.appendChild(i.bgDomNode), this.domNode.domNode.appendChild(i.domNode);
  }
  _createSlider(e, i, s, r) {
    this.slider = es(document.createElement("div")), this.slider.setClassName("slider"), this.slider.setPosition("absolute"), this.slider.setTop(e), this.slider.setLeft(i), typeof s == "number" && this.slider.setWidth(s), typeof r == "number" && this.slider.setHeight(r), this.slider.setLayerHinting(!0), this.slider.setContain("strict"), this.domNode.domNode.appendChild(this.slider.domNode), this._register(H(this.slider.domNode, Ee.POINTER_DOWN, (n) => {
      n.button === 0 && (n.preventDefault(), this._sliderPointerDown(n));
    })), this.onclick(this.slider.domNode, (n) => {
      n.leftButton && n.stopPropagation();
    });
  }
  _onElementSize(e) {
    return this._scrollbarState.setVisibleSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
  }
  _onElementScrollSize(e) {
    return this._scrollbarState.setScrollSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
  }
  _onElementScrollPosition(e) {
    return this._scrollbarState.setScrollPosition(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
  }
  beginReveal() {
    this._visibilityController.setShouldBeVisible(!0);
  }
  beginHide() {
    this._visibilityController.setShouldBeVisible(!1);
  }
  render() {
    this._shouldRender && (this._shouldRender = !1, this._renderDomNode(this._scrollbarState.getRectangleLargeSize(), this._scrollbarState.getRectangleSmallSize()), this._updateSlider(this._scrollbarState.getSliderSize(), this._scrollbarState.getArrowSize() + this._scrollbarState.getSliderPosition()));
  }
  _domNodePointerDown(e) {
    e.target === this.domNode.domNode && this._onPointerDown(e);
  }
  delegatePointerDown(e) {
    let i = this.domNode.domNode.getClientRects()[0].top, s = i + this._scrollbarState.getSliderPosition(), r = i + this._scrollbarState.getSliderPosition() + this._scrollbarState.getSliderSize(), n = this._sliderPointerPosition(e);
    s <= n && n <= r ? e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e)) : this._onPointerDown(e);
  }
  _onPointerDown(e) {
    let i, s;
    if (e.target === this.domNode.domNode && typeof e.offsetX == "number" && typeof e.offsetY == "number") i = e.offsetX, s = e.offsetY;
    else {
      let n = Tc(this.domNode.domNode);
      i = e.pageX - n.left, s = e.pageY - n.top;
    }
    let r = this._pointerDownRelativePosition(i, s);
    this._setDesiredScrollPositionNow(this._scrollByPage ? this._scrollbarState.getDesiredScrollPositionFromOffsetPaged(r) : this._scrollbarState.getDesiredScrollPositionFromOffset(r)), e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e));
  }
  _sliderPointerDown(e) {
    if (!e.target || !(e.target instanceof Element)) return;
    let i = this._sliderPointerPosition(e), s = this._sliderOrthogonalPointerPosition(e), r = this._scrollbarState.clone();
    this.slider.toggleClassName("active", !0), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, (n) => {
      let o = this._sliderOrthogonalPointerPosition(n), a = Math.abs(o - s);
      if (ih && a > Uc) {
        this._setDesiredScrollPositionNow(r.getScrollPosition());
        return;
      }
      let l = this._sliderPointerPosition(n) - i;
      this._setDesiredScrollPositionNow(r.getDesiredScrollPositionFromDelta(l));
    }, () => {
      this.slider.toggleClassName("active", !1), this._host.onDragEnd();
    }), this._host.onDragStart();
  }
  _setDesiredScrollPositionNow(e) {
    let i = {};
    this.writeScrollPosition(i, e), this._scrollable.setScrollPositionNow(i);
  }
  updateScrollbarSize(e) {
    this._updateScrollbarSize(e), this._scrollbarState.setScrollbarSize(e), this._shouldRender = !0, this._lazyRender || this.render();
  }
  isNeeded() {
    return this._scrollbarState.isNeeded();
  }
}, hh = class Yr {
  constructor(e, i, s, r, n, o) {
    this._scrollbarSize = Math.round(i), this._oppositeScrollbarSize = Math.round(s), this._arrowSize = Math.round(e), this._visibleSize = r, this._scrollSize = n, this._scrollPosition = o, this._computedAvailableSize = 0, this._computedIsNeeded = !1, this._computedSliderSize = 0, this._computedSliderRatio = 0, this._computedSliderPosition = 0, this._refreshComputedValues();
  }
  clone() {
    return new Yr(this._arrowSize, this._scrollbarSize, this._oppositeScrollbarSize, this._visibleSize, this._scrollSize, this._scrollPosition);
  }
  setVisibleSize(e) {
    let i = Math.round(e);
    return this._visibleSize !== i ? (this._visibleSize = i, this._refreshComputedValues(), !0) : !1;
  }
  setScrollSize(e) {
    let i = Math.round(e);
    return this._scrollSize !== i ? (this._scrollSize = i, this._refreshComputedValues(), !0) : !1;
  }
  setScrollPosition(e) {
    let i = Math.round(e);
    return this._scrollPosition !== i ? (this._scrollPosition = i, this._refreshComputedValues(), !0) : !1;
  }
  setScrollbarSize(e) {
    this._scrollbarSize = Math.round(e);
  }
  setOppositeScrollbarSize(e) {
    this._oppositeScrollbarSize = Math.round(e);
  }
  static _computeValues(e, i, s, r, n) {
    let o = Math.max(0, s - e), a = Math.max(0, o - 2 * i), l = r > 0 && r > s;
    if (!l) return { computedAvailableSize: Math.round(o), computedIsNeeded: l, computedSliderSize: Math.round(a), computedSliderRatio: 0, computedSliderPosition: 0 };
    let h = Math.round(Math.max(20, Math.floor(s * a / r))), c = (a - h) / (r - s), d = n * c;
    return { computedAvailableSize: Math.round(o), computedIsNeeded: l, computedSliderSize: Math.round(h), computedSliderRatio: c, computedSliderPosition: Math.round(d) };
  }
  _refreshComputedValues() {
    let e = Yr._computeValues(this._oppositeScrollbarSize, this._arrowSize, this._visibleSize, this._scrollSize, this._scrollPosition);
    this._computedAvailableSize = e.computedAvailableSize, this._computedIsNeeded = e.computedIsNeeded, this._computedSliderSize = e.computedSliderSize, this._computedSliderRatio = e.computedSliderRatio, this._computedSliderPosition = e.computedSliderPosition;
  }
  getArrowSize() {
    return this._arrowSize;
  }
  getScrollPosition() {
    return this._scrollPosition;
  }
  getRectangleLargeSize() {
    return this._computedAvailableSize;
  }
  getRectangleSmallSize() {
    return this._scrollbarSize;
  }
  isNeeded() {
    return this._computedIsNeeded;
  }
  getSliderSize() {
    return this._computedSliderSize;
  }
  getSliderPosition() {
    return this._computedSliderPosition;
  }
  getDesiredScrollPositionFromOffset(e) {
    if (!this._computedIsNeeded) return 0;
    let i = e - this._arrowSize - this._computedSliderSize / 2;
    return Math.round(i / this._computedSliderRatio);
  }
  getDesiredScrollPositionFromOffsetPaged(e) {
    if (!this._computedIsNeeded) return 0;
    let i = e - this._arrowSize, s = this._scrollPosition;
    return i < this._computedSliderPosition ? s -= this._visibleSize : s += this._visibleSize, s;
  }
  getDesiredScrollPositionFromDelta(e) {
    if (!this._computedIsNeeded) return 0;
    let i = this._computedSliderPosition + e;
    return Math.round(i / this._computedSliderRatio);
  }
}, qc = class extends ah {
  constructor(e, i, s) {
    let r = e.getScrollDimensions(), n = e.getCurrentScrollPosition();
    if (super({ lazyRender: i.lazyRender, host: s, scrollbarState: new hh(i.horizontalHasArrows ? i.arrowSize : 0, i.horizontal === 2 ? 0 : i.horizontalScrollbarSize, i.vertical === 2 ? 0 : i.verticalScrollbarSize, r.width, r.scrollWidth, n.scrollLeft), visibility: i.horizontal, extraScrollbarClassName: "horizontal", scrollable: e, scrollByPage: i.scrollByPage }), i.horizontalHasArrows) throw new Error("horizontalHasArrows is not supported in xterm.js");
    this._createSlider(Math.floor((i.horizontalScrollbarSize - i.horizontalSliderSize) / 2), 0, void 0, i.horizontalSliderSize);
  }
  _updateSlider(e, i) {
    this.slider.setWidth(e), this.slider.setLeft(i);
  }
  _renderDomNode(e, i) {
    this.domNode.setWidth(e), this.domNode.setHeight(i), this.domNode.setLeft(0), this.domNode.setBottom(0);
  }
  onDidScroll(e) {
    return this._shouldRender = this._onElementScrollSize(e.scrollWidth) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(e.scrollLeft) || this._shouldRender, this._shouldRender = this._onElementSize(e.width) || this._shouldRender, this._shouldRender;
  }
  _pointerDownRelativePosition(e, i) {
    return e;
  }
  _sliderPointerPosition(e) {
    return e.pageX;
  }
  _sliderOrthogonalPointerPosition(e) {
    return e.pageY;
  }
  _updateScrollbarSize(e) {
    this.slider.setHeight(e);
  }
  writeScrollPosition(e, i) {
    e.scrollLeft = i;
  }
  updateOptions(e) {
    this.updateScrollbarSize(e.horizontal === 2 ? 0 : e.horizontalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(e.vertical === 2 ? 0 : e.verticalScrollbarSize), this._visibilityController.setVisibility(e.horizontal), this._scrollByPage = e.scrollByPage;
  }
}, Kc = class extends ah {
  constructor(t, e, i) {
    let s = t.getScrollDimensions(), r = t.getCurrentScrollPosition();
    if (super({ lazyRender: e.lazyRender, host: i, scrollbarState: new hh(e.verticalHasArrows ? e.arrowSize : 0, e.vertical === 2 ? 0 : e.verticalScrollbarSize, 0, s.height, s.scrollHeight, r.scrollTop), visibility: e.vertical, extraScrollbarClassName: "vertical", scrollable: t, scrollByPage: e.scrollByPage }), e.verticalHasArrows) throw new Error("horizontalHasArrows is not supported in xterm.js");
    this._createSlider(0, Math.floor((e.verticalScrollbarSize - e.verticalSliderSize) / 2), e.verticalSliderSize, void 0);
  }
  _updateSlider(t, e) {
    this.slider.setHeight(t), this.slider.setTop(e);
  }
  _renderDomNode(t, e) {
    this.domNode.setWidth(e), this.domNode.setHeight(t), this.domNode.setRight(0), this.domNode.setTop(0);
  }
  onDidScroll(t) {
    return this._shouldRender = this._onElementScrollSize(t.scrollHeight) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(t.scrollTop) || this._shouldRender, this._shouldRender = this._onElementSize(t.height) || this._shouldRender, this._shouldRender;
  }
  _pointerDownRelativePosition(t, e) {
    return e;
  }
  _sliderPointerPosition(t) {
    return t.pageY;
  }
  _sliderOrthogonalPointerPosition(t) {
    return t.pageX;
  }
  _updateScrollbarSize(t) {
    this.slider.setWidth(t);
  }
  writeScrollPosition(t, e) {
    t.scrollTop = e;
  }
  updateOptions(t) {
    this.updateScrollbarSize(t.vertical === 2 ? 0 : t.verticalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(0), this._visibilityController.setVisibility(t.vertical), this._scrollByPage = t.scrollByPage;
  }
}, Vc = 500, So = 50, Yc = class {
  constructor(e, i, s) {
    this.timestamp = e, this.deltaX = i, this.deltaY = s, this.score = 0;
  }
}, Gr = class {
  constructor() {
    this._capacity = 5, this._memory = [], this._front = -1, this._rear = -1;
  }
  isPhysicalMouseWheel() {
    if (this._front === -1 && this._rear === -1) return !1;
    let e = 1, i = 0, s = 1, r = this._rear;
    do {
      let n = r === this._front ? e : Math.pow(2, -s);
      if (e -= n, i += this._memory[r].score * n, r === this._front) break;
      r = (this._capacity + r - 1) % this._capacity, s++;
    } while (!0);
    return i <= 0.5;
  }
  acceptStandardWheelEvent(e) {
    if (En) {
      let i = kt(e.browserEvent), s = rc(i);
      this.accept(Date.now(), e.deltaX * s, e.deltaY * s);
    } else this.accept(Date.now(), e.deltaX, e.deltaY);
  }
  accept(e, i, s) {
    let r = null, n = new Yc(e, i, s);
    this._front === -1 && this._rear === -1 ? (this._memory[0] = n, this._front = 0, this._rear = 0) : (r = this._memory[this._rear], this._rear = (this._rear + 1) % this._capacity, this._rear === this._front && (this._front = (this._front + 1) % this._capacity), this._memory[this._rear] = n), n.score = this._computeScore(n, r);
  }
  _computeScore(e, i) {
    if (Math.abs(e.deltaX) > 0 && Math.abs(e.deltaY) > 0) return 1;
    let s = 0.5;
    if ((!this._isAlmostInt(e.deltaX) || !this._isAlmostInt(e.deltaY)) && (s += 0.25), i) {
      let r = Math.abs(e.deltaX), n = Math.abs(e.deltaY), o = Math.abs(i.deltaX), a = Math.abs(i.deltaY), l = Math.max(Math.min(r, o), 1), h = Math.max(Math.min(n, a), 1), c = Math.max(r, o), d = Math.max(n, a);
      c % l === 0 && d % h === 0 && (s -= 0.5);
    }
    return Math.min(Math.max(s, 0), 1);
  }
  _isAlmostInt(e) {
    return Math.abs(Math.round(e) - e) < 0.01;
  }
};
Gr.INSTANCE = new Gr();
var Gc = Gr, jc = class extends Dn {
  constructor(t, e, i) {
    super(), this._onScroll = this._register(new O()), this.onScroll = this._onScroll.event, this._onWillScroll = this._register(new O()), this.onWillScroll = this._onWillScroll.event, this._options = Zc(e), this._scrollable = i, this._register(this._scrollable.onScroll((r) => {
      this._onWillScroll.fire(r), this._onDidScroll(r), this._onScroll.fire(r);
    }));
    let s = { onMouseWheel: (r) => this._onMouseWheel(r), onDragStart: () => this._onDragStart(), onDragEnd: () => this._onDragEnd() };
    this._verticalScrollbar = this._register(new Kc(this._scrollable, this._options, s)), this._horizontalScrollbar = this._register(new qc(this._scrollable, this._options, s)), this._domNode = document.createElement("div"), this._domNode.className = "xterm-scrollable-element " + this._options.className, this._domNode.setAttribute("role", "presentation"), this._domNode.style.position = "relative", this._domNode.appendChild(t), this._domNode.appendChild(this._horizontalScrollbar.domNode.domNode), this._domNode.appendChild(this._verticalScrollbar.domNode.domNode), this._options.useShadows ? (this._leftShadowDomNode = es(document.createElement("div")), this._leftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._leftShadowDomNode.domNode), this._topShadowDomNode = es(document.createElement("div")), this._topShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topShadowDomNode.domNode), this._topLeftShadowDomNode = es(document.createElement("div")), this._topLeftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topLeftShadowDomNode.domNode)) : (this._leftShadowDomNode = null, this._topShadowDomNode = null, this._topLeftShadowDomNode = null), this._listenOnDomNode = this._options.listenOnDomNode || this._domNode, this._mouseWheelToDispose = [], this._setListeningToMouseWheel(this._options.handleMouseWheel), this.onmouseover(this._listenOnDomNode, (r) => this._onMouseOver(r)), this.onmouseleave(this._listenOnDomNode, (r) => this._onMouseLeave(r)), this._hideTimeout = this._register(new Rn()), this._isDragging = !1, this._mouseIsOver = !1, this._shouldRender = !0, this._revealOnScroll = !0;
  }
  get options() {
    return this._options;
  }
  dispose() {
    this._mouseWheelToDispose = li(this._mouseWheelToDispose), super.dispose();
  }
  getDomNode() {
    return this._domNode;
  }
  getOverviewRulerLayoutInfo() {
    return { parent: this._domNode, insertBefore: this._verticalScrollbar.domNode.domNode };
  }
  delegateVerticalScrollbarPointerDown(t) {
    this._verticalScrollbar.delegatePointerDown(t);
  }
  getScrollDimensions() {
    return this._scrollable.getScrollDimensions();
  }
  setScrollDimensions(t) {
    this._scrollable.setScrollDimensions(t, !1);
  }
  updateClassName(t) {
    this._options.className = t, Lt && (this._options.className += " mac"), this._domNode.className = "xterm-scrollable-element " + this._options.className;
  }
  updateOptions(t) {
    typeof t.handleMouseWheel < "u" && (this._options.handleMouseWheel = t.handleMouseWheel, this._setListeningToMouseWheel(this._options.handleMouseWheel)), typeof t.mouseWheelScrollSensitivity < "u" && (this._options.mouseWheelScrollSensitivity = t.mouseWheelScrollSensitivity), typeof t.fastScrollSensitivity < "u" && (this._options.fastScrollSensitivity = t.fastScrollSensitivity), typeof t.scrollPredominantAxis < "u" && (this._options.scrollPredominantAxis = t.scrollPredominantAxis), typeof t.horizontal < "u" && (this._options.horizontal = t.horizontal), typeof t.vertical < "u" && (this._options.vertical = t.vertical), typeof t.horizontalScrollbarSize < "u" && (this._options.horizontalScrollbarSize = t.horizontalScrollbarSize), typeof t.verticalScrollbarSize < "u" && (this._options.verticalScrollbarSize = t.verticalScrollbarSize), typeof t.scrollByPage < "u" && (this._options.scrollByPage = t.scrollByPage), this._horizontalScrollbar.updateOptions(this._options), this._verticalScrollbar.updateOptions(this._options), this._options.lazyRender || this._render();
  }
  setRevealOnScroll(t) {
    this._revealOnScroll = t;
  }
  delegateScrollFromMouseWheelEvent(t) {
    this._onMouseWheel(new uo(t));
  }
  _setListeningToMouseWheel(t) {
    if (this._mouseWheelToDispose.length > 0 !== t && (this._mouseWheelToDispose = li(this._mouseWheelToDispose), t)) {
      let e = (i) => {
        this._onMouseWheel(new uo(i));
      };
      this._mouseWheelToDispose.push(H(this._listenOnDomNode, Ee.MOUSE_WHEEL, e, { passive: !1 }));
    }
  }
  _onMouseWheel(t) {
    var r;
    if ((r = t.browserEvent) != null && r.defaultPrevented) return;
    let e = Gc.INSTANCE;
    e.acceptStandardWheelEvent(t);
    let i = !1;
    if (t.deltaY || t.deltaX) {
      let n = t.deltaY * this._options.mouseWheelScrollSensitivity, o = t.deltaX * this._options.mouseWheelScrollSensitivity;
      this._options.scrollPredominantAxis && (this._options.scrollYToX && o + n === 0 ? o = n = 0 : Math.abs(n) >= Math.abs(o) ? o = 0 : n = 0), this._options.flipAxes && ([n, o] = [o, n]);
      let a = !Lt && t.browserEvent && t.browserEvent.shiftKey;
      (this._options.scrollYToX || a) && !o && (o = n, n = 0), t.browserEvent && t.browserEvent.altKey && (o = o * this._options.fastScrollSensitivity, n = n * this._options.fastScrollSensitivity);
      let l = this._scrollable.getFutureScrollPosition(), h = {};
      if (n) {
        let c = So * n, d = l.scrollTop - (c < 0 ? Math.floor(c) : Math.ceil(c));
        this._verticalScrollbar.writeScrollPosition(h, d);
      }
      if (o) {
        let c = So * o, d = l.scrollLeft - (c < 0 ? Math.floor(c) : Math.ceil(c));
        this._horizontalScrollbar.writeScrollPosition(h, d);
      }
      h = this._scrollable.validateScrollPosition(h), (l.scrollLeft !== h.scrollLeft || l.scrollTop !== h.scrollTop) && (this._options.mouseWheelSmoothScroll && e.isPhysicalMouseWheel() ? this._scrollable.setScrollPositionSmooth(h) : this._scrollable.setScrollPositionNow(h), i = !0);
    }
    let s = i;
    !s && this._options.alwaysConsumeMouseWheel && (s = !0), !s && this._options.consumeMouseWheelIfScrollbarIsNeeded && (this._verticalScrollbar.isNeeded() || this._horizontalScrollbar.isNeeded()) && (s = !0), s && (t.preventDefault(), t.stopPropagation());
  }
  _onDidScroll(t) {
    this._shouldRender = this._horizontalScrollbar.onDidScroll(t) || this._shouldRender, this._shouldRender = this._verticalScrollbar.onDidScroll(t) || this._shouldRender, this._options.useShadows && (this._shouldRender = !0), this._revealOnScroll && this._reveal(), this._options.lazyRender || this._render();
  }
  renderNow() {
    if (!this._options.lazyRender) throw new Error("Please use `lazyRender` together with `renderNow`!");
    this._render();
  }
  _render() {
    if (this._shouldRender && (this._shouldRender = !1, this._horizontalScrollbar.render(), this._verticalScrollbar.render(), this._options.useShadows)) {
      let t = this._scrollable.getCurrentScrollPosition(), e = t.scrollTop > 0, i = t.scrollLeft > 0, s = i ? " left" : "", r = e ? " top" : "", n = i || e ? " top-left-corner" : "";
      this._leftShadowDomNode.setClassName(`shadow${s}`), this._topShadowDomNode.setClassName(`shadow${r}`), this._topLeftShadowDomNode.setClassName(`shadow${n}${r}${s}`);
    }
  }
  _onDragStart() {
    this._isDragging = !0, this._reveal();
  }
  _onDragEnd() {
    this._isDragging = !1, this._hide();
  }
  _onMouseLeave(t) {
    this._mouseIsOver = !1, this._hide();
  }
  _onMouseOver(t) {
    this._mouseIsOver = !0, this._reveal();
  }
  _reveal() {
    this._verticalScrollbar.beginReveal(), this._horizontalScrollbar.beginReveal(), this._scheduleHide();
  }
  _hide() {
    !this._mouseIsOver && !this._isDragging && (this._verticalScrollbar.beginHide(), this._horizontalScrollbar.beginHide());
  }
  _scheduleHide() {
    !this._mouseIsOver && !this._isDragging && this._hideTimeout.cancelAndSet(() => this._hide(), Vc);
  }
}, Xc = class extends jc {
  constructor(e, i, s) {
    super(e, i, s);
  }
  setScrollPosition(e) {
    e.reuseAnimation ? this._scrollable.setScrollPositionSmooth(e, e.reuseAnimation) : this._scrollable.setScrollPositionNow(e);
  }
  getScrollPosition() {
    return this._scrollable.getCurrentScrollPosition();
  }
};
function Zc(t) {
  let e = { lazyRender: typeof t.lazyRender < "u" ? t.lazyRender : !1, className: typeof t.className < "u" ? t.className : "", useShadows: typeof t.useShadows < "u" ? t.useShadows : !0, handleMouseWheel: typeof t.handleMouseWheel < "u" ? t.handleMouseWheel : !0, flipAxes: typeof t.flipAxes < "u" ? t.flipAxes : !1, consumeMouseWheelIfScrollbarIsNeeded: typeof t.consumeMouseWheelIfScrollbarIsNeeded < "u" ? t.consumeMouseWheelIfScrollbarIsNeeded : !1, alwaysConsumeMouseWheel: typeof t.alwaysConsumeMouseWheel < "u" ? t.alwaysConsumeMouseWheel : !1, scrollYToX: typeof t.scrollYToX < "u" ? t.scrollYToX : !1, mouseWheelScrollSensitivity: typeof t.mouseWheelScrollSensitivity < "u" ? t.mouseWheelScrollSensitivity : 1, fastScrollSensitivity: typeof t.fastScrollSensitivity < "u" ? t.fastScrollSensitivity : 5, scrollPredominantAxis: typeof t.scrollPredominantAxis < "u" ? t.scrollPredominantAxis : !0, mouseWheelSmoothScroll: typeof t.mouseWheelSmoothScroll < "u" ? t.mouseWheelSmoothScroll : !0, arrowSize: typeof t.arrowSize < "u" ? t.arrowSize : 11, listenOnDomNode: typeof t.listenOnDomNode < "u" ? t.listenOnDomNode : null, horizontal: typeof t.horizontal < "u" ? t.horizontal : 1, horizontalScrollbarSize: typeof t.horizontalScrollbarSize < "u" ? t.horizontalScrollbarSize : 10, horizontalSliderSize: typeof t.horizontalSliderSize < "u" ? t.horizontalSliderSize : 0, horizontalHasArrows: typeof t.horizontalHasArrows < "u" ? t.horizontalHasArrows : !1, vertical: typeof t.vertical < "u" ? t.vertical : 1, verticalScrollbarSize: typeof t.verticalScrollbarSize < "u" ? t.verticalScrollbarSize : 10, verticalHasArrows: typeof t.verticalHasArrows < "u" ? t.verticalHasArrows : !1, verticalSliderSize: typeof t.verticalSliderSize < "u" ? t.verticalSliderSize : 0, scrollByPage: typeof t.scrollByPage < "u" ? t.scrollByPage : !1 };
  return e.horizontalSliderSize = typeof t.horizontalSliderSize < "u" ? t.horizontalSliderSize : e.horizontalScrollbarSize, e.verticalSliderSize = typeof t.verticalSliderSize < "u" ? t.verticalSliderSize : e.verticalScrollbarSize, Lt && (e.className += " mac"), e;
}
var jr = class extends K {
  constructor(e, i, s, r, n, o, a, l) {
    super(), this._bufferService = s, this._optionsService = a, this._renderService = l, this._onRequestScrollLines = this._register(new O()), this.onRequestScrollLines = this._onRequestScrollLines.event, this._isSyncing = !1, this._isHandlingScroll = !1, this._suppressOnScrollHandler = !1;
    let h = this._register(new Fc({ forceIntegerValues: !1, smoothScrollDuration: this._optionsService.rawOptions.smoothScrollDuration, scheduleAtNextAnimationFrame: (c) => Bn(r.window, c) }));
    this._register(this._optionsService.onSpecificOptionChange("smoothScrollDuration", () => {
      h.setSmoothScrollDuration(this._optionsService.rawOptions.smoothScrollDuration);
    })), this._scrollableElement = this._register(new Xc(i, { vertical: 1, horizontal: 2, useShadows: !1, mouseWheelSmoothScroll: !0, ...this._getChangeOptions() }, h)), this._register(this._optionsService.onMultipleOptionChange(["scrollSensitivity", "fastScrollSensitivity", "overviewRuler"], () => this._scrollableElement.updateOptions(this._getChangeOptions()))), this._register(n.onProtocolChange((c) => {
      this._scrollableElement.updateOptions({ handleMouseWheel: !(c & 16) });
    })), this._scrollableElement.setScrollDimensions({ height: 0, scrollHeight: 0 }), this._register(Ne.runAndSubscribe(o.onChangeColors, () => {
      this._scrollableElement.getDomNode().style.backgroundColor = o.colors.background.css;
    })), e.appendChild(this._scrollableElement.getDomNode()), this._register(ne(() => this._scrollableElement.getDomNode().remove())), this._styleElement = r.mainDocument.createElement("style"), i.appendChild(this._styleElement), this._register(ne(() => this._styleElement.remove())), this._register(Ne.runAndSubscribe(o.onChangeColors, () => {
      this._styleElement.textContent = [".xterm .xterm-scrollable-element > .scrollbar > .slider {", `  background: ${o.colors.scrollbarSliderBackground.css};`, "}", ".xterm .xterm-scrollable-element > .scrollbar > .slider:hover {", `  background: ${o.colors.scrollbarSliderHoverBackground.css};`, "}", ".xterm .xterm-scrollable-element > .scrollbar > .slider.active {", `  background: ${o.colors.scrollbarSliderActiveBackground.css};`, "}"].join(`
`);
    })), this._register(this._bufferService.onResize(() => this.queueSync())), this._register(this._bufferService.buffers.onBufferActivate(() => {
      this._latestYDisp = void 0, this.queueSync();
    })), this._register(this._bufferService.onScroll(() => this._sync())), this._register(this._scrollableElement.onScroll((c) => this._handleScroll(c)));
  }
  scrollLines(e) {
    let i = this._scrollableElement.getScrollPosition();
    this._scrollableElement.setScrollPosition({ reuseAnimation: !0, scrollTop: i.scrollTop + e * this._renderService.dimensions.css.cell.height });
  }
  scrollToLine(e, i) {
    i && (this._latestYDisp = e), this._scrollableElement.setScrollPosition({ reuseAnimation: !i, scrollTop: e * this._renderService.dimensions.css.cell.height });
  }
  _getChangeOptions() {
    var e;
    return { mouseWheelScrollSensitivity: this._optionsService.rawOptions.scrollSensitivity, fastScrollSensitivity: this._optionsService.rawOptions.fastScrollSensitivity, verticalScrollbarSize: ((e = this._optionsService.rawOptions.overviewRuler) == null ? void 0 : e.width) || 14 };
  }
  queueSync(e) {
    e !== void 0 && (this._latestYDisp = e), this._queuedAnimationFrame === void 0 && (this._queuedAnimationFrame = this._renderService.addRefreshCallback(() => {
      this._queuedAnimationFrame = void 0, this._sync(this._latestYDisp);
    }));
  }
  _sync(e = this._bufferService.buffer.ydisp) {
    !this._renderService || this._isSyncing || (this._isSyncing = !0, this._suppressOnScrollHandler = !0, this._scrollableElement.setScrollDimensions({ height: this._renderService.dimensions.css.canvas.height, scrollHeight: this._renderService.dimensions.css.cell.height * this._bufferService.buffer.lines.length }), this._suppressOnScrollHandler = !1, e !== this._latestYDisp && this._scrollableElement.setScrollPosition({ scrollTop: e * this._renderService.dimensions.css.cell.height }), this._isSyncing = !1);
  }
  _handleScroll(e) {
    if (!this._renderService || this._isHandlingScroll || this._suppressOnScrollHandler) return;
    this._isHandlingScroll = !0;
    let i = Math.round(e.scrollTop / this._renderService.dimensions.css.cell.height), s = i - this._bufferService.buffer.ydisp;
    s !== 0 && (this._latestYDisp = i, this._onRequestScrollLines.fire(s)), this._isHandlingScroll = !1;
  }
};
jr = fe([$(2, je), $(3, Nt), $(4, Ha), $(5, Ri), $(6, Xe), $(7, Wt)], jr);
var Xr = class extends K {
  constructor(e, i, s, r, n) {
    super(), this._screenElement = e, this._bufferService = i, this._coreBrowserService = s, this._decorationService = r, this._renderService = n, this._decorationElements = /* @__PURE__ */ new Map(), this._altBufferIsActive = !1, this._dimensionsChanged = !1, this._container = document.createElement("div"), this._container.classList.add("xterm-decoration-container"), this._screenElement.appendChild(this._container), this._register(this._renderService.onRenderedViewportChange(() => this._doRefreshDecorations())), this._register(this._renderService.onDimensionsChange(() => {
      this._dimensionsChanged = !0, this._queueRefresh();
    })), this._register(this._coreBrowserService.onDprChange(() => this._queueRefresh())), this._register(this._bufferService.buffers.onBufferActivate(() => {
      this._altBufferIsActive = this._bufferService.buffer === this._bufferService.buffers.alt;
    })), this._register(this._decorationService.onDecorationRegistered(() => this._queueRefresh())), this._register(this._decorationService.onDecorationRemoved((o) => this._removeDecoration(o))), this._register(ne(() => {
      this._container.remove(), this._decorationElements.clear();
    }));
  }
  _queueRefresh() {
    this._animationFrame === void 0 && (this._animationFrame = this._renderService.addRefreshCallback(() => {
      this._doRefreshDecorations(), this._animationFrame = void 0;
    }));
  }
  _doRefreshDecorations() {
    for (let e of this._decorationService.decorations) this._renderDecoration(e);
    this._dimensionsChanged = !1;
  }
  _renderDecoration(e) {
    this._refreshStyle(e), this._dimensionsChanged && this._refreshXPosition(e);
  }
  _createElement(e) {
    var r;
    let i = this._coreBrowserService.mainDocument.createElement("div");
    i.classList.add("xterm-decoration"), i.classList.toggle("xterm-decoration-top-layer", ((r = e == null ? void 0 : e.options) == null ? void 0 : r.layer) === "top"), i.style.width = `${Math.round((e.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`, i.style.height = `${(e.options.height || 1) * this._renderService.dimensions.css.cell.height}px`, i.style.top = `${(e.marker.line - this._bufferService.buffers.active.ydisp) * this._renderService.dimensions.css.cell.height}px`, i.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`;
    let s = e.options.x ?? 0;
    return s && s > this._bufferService.cols && (i.style.display = "none"), this._refreshXPosition(e, i), i;
  }
  _refreshStyle(e) {
    let i = e.marker.line - this._bufferService.buffers.active.ydisp;
    if (i < 0 || i >= this._bufferService.rows) e.element && (e.element.style.display = "none", e.onRenderEmitter.fire(e.element));
    else {
      let s = this._decorationElements.get(e);
      s || (s = this._createElement(e), e.element = s, this._decorationElements.set(e, s), this._container.appendChild(s), e.onDispose(() => {
        this._decorationElements.delete(e), s.remove();
      })), s.style.display = this._altBufferIsActive ? "none" : "block", this._altBufferIsActive || (s.style.width = `${Math.round((e.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`, s.style.height = `${(e.options.height || 1) * this._renderService.dimensions.css.cell.height}px`, s.style.top = `${i * this._renderService.dimensions.css.cell.height}px`, s.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`), e.onRenderEmitter.fire(s);
    }
  }
  _refreshXPosition(e, i = e.element) {
    if (!i) return;
    let s = e.options.x ?? 0;
    (e.options.anchor || "left") === "right" ? i.style.right = s ? `${s * this._renderService.dimensions.css.cell.width}px` : "" : i.style.left = s ? `${s * this._renderService.dimensions.css.cell.width}px` : "";
  }
  _removeDecoration(e) {
    var i;
    (i = this._decorationElements.get(e)) == null || i.remove(), this._decorationElements.delete(e), e.dispose();
  }
};
Xr = fe([$(1, je), $(2, Nt), $(3, as), $(4, Wt)], Xr);
var Jc = class {
  constructor() {
    this._zones = [], this._zonePool = [], this._zonePoolIndex = 0, this._linePadding = { full: 0, left: 0, center: 0, right: 0 };
  }
  get zones() {
    return this._zonePool.length = Math.min(this._zonePool.length, this._zones.length), this._zones;
  }
  clear() {
    this._zones.length = 0, this._zonePoolIndex = 0;
  }
  addDecoration(e) {
    if (e.options.overviewRulerOptions) {
      for (let i of this._zones) if (i.color === e.options.overviewRulerOptions.color && i.position === e.options.overviewRulerOptions.position) {
        if (this._lineIntersectsZone(i, e.marker.line)) return;
        if (this._lineAdjacentToZone(i, e.marker.line, e.options.overviewRulerOptions.position)) {
          this._addLineToZone(i, e.marker.line);
          return;
        }
      }
      if (this._zonePoolIndex < this._zonePool.length) {
        this._zonePool[this._zonePoolIndex].color = e.options.overviewRulerOptions.color, this._zonePool[this._zonePoolIndex].position = e.options.overviewRulerOptions.position, this._zonePool[this._zonePoolIndex].startBufferLine = e.marker.line, this._zonePool[this._zonePoolIndex].endBufferLine = e.marker.line, this._zones.push(this._zonePool[this._zonePoolIndex++]);
        return;
      }
      this._zones.push({ color: e.options.overviewRulerOptions.color, position: e.options.overviewRulerOptions.position, startBufferLine: e.marker.line, endBufferLine: e.marker.line }), this._zonePool.push(this._zones[this._zones.length - 1]), this._zonePoolIndex++;
    }
  }
  setPadding(e) {
    this._linePadding = e;
  }
  _lineIntersectsZone(e, i) {
    return i >= e.startBufferLine && i <= e.endBufferLine;
  }
  _lineAdjacentToZone(e, i, s) {
    return i >= e.startBufferLine - this._linePadding[s || "full"] && i <= e.endBufferLine + this._linePadding[s || "full"];
  }
  _addLineToZone(e, i) {
    e.startBufferLine = Math.min(e.startBufferLine, i), e.endBufferLine = Math.max(e.endBufferLine, i);
  }
}, mt = { full: 0, left: 0, center: 0, right: 0 }, Ut = { full: 0, left: 0, center: 0, right: 0 }, Fi = { full: 0, left: 0, center: 0, right: 0 }, $s = class extends K {
  constructor(e, i, s, r, n, o, a, l) {
    var c;
    super(), this._viewportElement = e, this._screenElement = i, this._bufferService = s, this._decorationService = r, this._renderService = n, this._optionsService = o, this._themeService = a, this._coreBrowserService = l, this._colorZoneStore = new Jc(), this._shouldUpdateDimensions = !0, this._shouldUpdateAnchor = !0, this._lastKnownBufferLength = 0, this._canvas = this._coreBrowserService.mainDocument.createElement("canvas"), this._canvas.classList.add("xterm-decoration-overview-ruler"), this._refreshCanvasDimensions(), (c = this._viewportElement.parentElement) == null || c.insertBefore(this._canvas, this._viewportElement), this._register(ne(() => {
      var d;
      return (d = this._canvas) == null ? void 0 : d.remove();
    }));
    let h = this._canvas.getContext("2d");
    if (h) this._ctx = h;
    else throw new Error("Ctx cannot be null");
    this._register(this._decorationService.onDecorationRegistered(() => this._queueRefresh(void 0, !0))), this._register(this._decorationService.onDecorationRemoved(() => this._queueRefresh(void 0, !0))), this._register(this._renderService.onRenderedViewportChange(() => this._queueRefresh())), this._register(this._bufferService.buffers.onBufferActivate(() => {
      this._canvas.style.display = this._bufferService.buffer === this._bufferService.buffers.alt ? "none" : "block";
    })), this._register(this._bufferService.onScroll(() => {
      this._lastKnownBufferLength !== this._bufferService.buffers.normal.lines.length && (this._refreshDrawHeightConstants(), this._refreshColorZonePadding());
    })), this._register(this._renderService.onRender(() => {
      (!this._containerHeight || this._containerHeight !== this._screenElement.clientHeight) && (this._queueRefresh(!0), this._containerHeight = this._screenElement.clientHeight);
    })), this._register(this._coreBrowserService.onDprChange(() => this._queueRefresh(!0))), this._register(this._optionsService.onSpecificOptionChange("overviewRuler", () => this._queueRefresh(!0))), this._register(this._themeService.onChangeColors(() => this._queueRefresh())), this._queueRefresh(!0);
  }
  get _width() {
    var e;
    return ((e = this._optionsService.options.overviewRuler) == null ? void 0 : e.width) || 0;
  }
  _refreshDrawConstants() {
    let e = Math.floor((this._canvas.width - 1) / 3), i = Math.ceil((this._canvas.width - 1) / 3);
    Ut.full = this._canvas.width, Ut.left = e, Ut.center = i, Ut.right = e, this._refreshDrawHeightConstants(), Fi.full = 1, Fi.left = 1, Fi.center = 1 + Ut.left, Fi.right = 1 + Ut.left + Ut.center;
  }
  _refreshDrawHeightConstants() {
    mt.full = Math.round(2 * this._coreBrowserService.dpr);
    let e = this._canvas.height / this._bufferService.buffer.lines.length, i = Math.round(Math.max(Math.min(e, 12), 6) * this._coreBrowserService.dpr);
    mt.left = i, mt.center = i, mt.right = i;
  }
  _refreshColorZonePadding() {
    this._colorZoneStore.setPadding({ full: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * mt.full), left: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * mt.left), center: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * mt.center), right: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * mt.right) }), this._lastKnownBufferLength = this._bufferService.buffers.normal.lines.length;
  }
  _refreshCanvasDimensions() {
    this._canvas.style.width = `${this._width}px`, this._canvas.width = Math.round(this._width * this._coreBrowserService.dpr), this._canvas.style.height = `${this._screenElement.clientHeight}px`, this._canvas.height = Math.round(this._screenElement.clientHeight * this._coreBrowserService.dpr), this._refreshDrawConstants(), this._refreshColorZonePadding();
  }
  _refreshDecorations() {
    this._shouldUpdateDimensions && this._refreshCanvasDimensions(), this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height), this._colorZoneStore.clear();
    for (let i of this._decorationService.decorations) this._colorZoneStore.addDecoration(i);
    this._ctx.lineWidth = 1, this._renderRulerOutline();
    let e = this._colorZoneStore.zones;
    for (let i of e) i.position !== "full" && this._renderColorZone(i);
    for (let i of e) i.position === "full" && this._renderColorZone(i);
    this._shouldUpdateDimensions = !1, this._shouldUpdateAnchor = !1;
  }
  _renderRulerOutline() {
    this._ctx.fillStyle = this._themeService.colors.overviewRulerBorder.css, this._ctx.fillRect(0, 0, 1, this._canvas.height), this._optionsService.rawOptions.overviewRuler.showTopBorder && this._ctx.fillRect(1, 0, this._canvas.width - 1, 1), this._optionsService.rawOptions.overviewRuler.showBottomBorder && this._ctx.fillRect(1, this._canvas.height - 1, this._canvas.width - 1, this._canvas.height);
  }
  _renderColorZone(e) {
    this._ctx.fillStyle = e.color, this._ctx.fillRect(Fi[e.position || "full"], Math.round((this._canvas.height - 1) * (e.startBufferLine / this._bufferService.buffers.active.lines.length) - mt[e.position || "full"] / 2), Ut[e.position || "full"], Math.round((this._canvas.height - 1) * ((e.endBufferLine - e.startBufferLine) / this._bufferService.buffers.active.lines.length) + mt[e.position || "full"]));
  }
  _queueRefresh(e, i) {
    this._shouldUpdateDimensions = e || this._shouldUpdateDimensions, this._shouldUpdateAnchor = i || this._shouldUpdateAnchor, this._animationFrame === void 0 && (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => {
      this._refreshDecorations(), this._animationFrame = void 0;
    }));
  }
};
$s = fe([$(2, je), $(3, as), $(4, Wt), $(5, Xe), $(6, Ri), $(7, Nt)], $s);
var M;
((t) => (t.NUL = "\0", t.SOH = "", t.STX = "", t.ETX = "", t.EOT = "", t.ENQ = "", t.ACK = "", t.BEL = "\x07", t.BS = "\b", t.HT = "	", t.LF = `
`, t.VT = "\v", t.FF = "\f", t.CR = "\r", t.SO = "", t.SI = "", t.DLE = "", t.DC1 = "", t.DC2 = "", t.DC3 = "", t.DC4 = "", t.NAK = "", t.SYN = "", t.ETB = "", t.CAN = "", t.EM = "", t.SUB = "", t.ESC = "\x1B", t.FS = "", t.GS = "", t.RS = "", t.US = "", t.SP = " ", t.DEL = ""))(M || (M = {}));
var Ms;
((t) => (t.PAD = "", t.HOP = "", t.BPH = "", t.NBH = "", t.IND = "", t.NEL = "", t.SSA = "", t.ESA = "", t.HTS = "", t.HTJ = "", t.VTS = "", t.PLD = "", t.PLU = "", t.RI = "", t.SS2 = "", t.SS3 = "", t.DCS = "", t.PU1 = "", t.PU2 = "", t.STS = "", t.CCH = "", t.MW = "", t.SPA = "", t.EPA = "", t.SOS = "", t.SGCI = "", t.SCI = "", t.CSI = "", t.ST = "", t.OSC = "", t.PM = "", t.APC = ""))(Ms || (Ms = {}));
var lh;
((t) => t.ST = `${M.ESC}\\`)(lh || (lh = {}));
var Zr = class {
  constructor(e, i, s, r, n, o) {
    this._textarea = e, this._compositionView = i, this._bufferService = s, this._optionsService = r, this._coreService = n, this._renderService = o, this._isComposing = !1, this._isSendingComposition = !1, this._compositionPosition = { start: 0, end: 0 }, this._dataAlreadySent = "";
  }
  get isComposing() {
    return this._isComposing;
  }
  compositionstart() {
    this._isComposing = !0, this._compositionPosition.start = this._textarea.value.length, this._compositionView.textContent = "", this._dataAlreadySent = "", this._compositionView.classList.add("active");
  }
  compositionupdate(e) {
    this._compositionView.textContent = e.data, this.updateCompositionElements(), setTimeout(() => {
      this._compositionPosition.end = this._textarea.value.length;
    }, 0);
  }
  compositionend() {
    this._finalizeComposition(!0);
  }
  keydown(e) {
    if (this._isComposing || this._isSendingComposition) {
      if (e.keyCode === 20 || e.keyCode === 229 || e.keyCode === 16 || e.keyCode === 17 || e.keyCode === 18) return !1;
      this._finalizeComposition(!1);
    }
    return e.keyCode === 229 ? (this._handleAnyTextareaChanges(), !1) : !0;
  }
  _finalizeComposition(e) {
    if (this._compositionView.classList.remove("active"), this._isComposing = !1, e) {
      let i = { start: this._compositionPosition.start, end: this._compositionPosition.end };
      this._isSendingComposition = !0, setTimeout(() => {
        if (this._isSendingComposition) {
          this._isSendingComposition = !1;
          let s;
          i.start += this._dataAlreadySent.length, this._isComposing ? s = this._textarea.value.substring(i.start, this._compositionPosition.start) : s = this._textarea.value.substring(i.start), s.length > 0 && this._coreService.triggerDataEvent(s, !0);
        }
      }, 0);
    } else {
      this._isSendingComposition = !1;
      let i = this._textarea.value.substring(this._compositionPosition.start, this._compositionPosition.end);
      this._coreService.triggerDataEvent(i, !0);
    }
  }
  _handleAnyTextareaChanges() {
    let e = this._textarea.value;
    setTimeout(() => {
      if (!this._isComposing) {
        let i = this._textarea.value, s = i.replace(e, "");
        this._dataAlreadySent = s, i.length > e.length ? this._coreService.triggerDataEvent(s, !0) : i.length < e.length ? this._coreService.triggerDataEvent(`${M.DEL}`, !0) : i.length === e.length && i !== e && this._coreService.triggerDataEvent(i, !0);
      }
    }, 0);
  }
  updateCompositionElements(e) {
    if (this._isComposing) {
      if (this._bufferService.buffer.isCursorInViewport) {
        let i = Math.min(this._bufferService.buffer.x, this._bufferService.cols - 1), s = this._renderService.dimensions.css.cell.height, r = this._bufferService.buffer.y * this._renderService.dimensions.css.cell.height, n = i * this._renderService.dimensions.css.cell.width;
        this._compositionView.style.left = n + "px", this._compositionView.style.top = r + "px", this._compositionView.style.height = s + "px", this._compositionView.style.lineHeight = s + "px", this._compositionView.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._compositionView.style.fontSize = this._optionsService.rawOptions.fontSize + "px";
        let o = this._compositionView.getBoundingClientRect();
        this._textarea.style.left = n + "px", this._textarea.style.top = r + "px", this._textarea.style.width = Math.max(o.width, 1) + "px", this._textarea.style.height = Math.max(o.height, 1) + "px", this._textarea.style.lineHeight = o.height + "px";
      }
      e || setTimeout(() => this.updateCompositionElements(!0), 0);
    }
  }
};
Zr = fe([$(2, je), $(3, Xe), $(4, di), $(5, Wt)], Zr);
var Me = 0, Re = 0, Be = 0, ue = 0, wo = { css: "#00000000", rgba: 0 }, we;
((t) => {
  function e(r, n, o, a) {
    return a !== void 0 ? `#${Qt(r)}${Qt(n)}${Qt(o)}${Qt(a)}` : `#${Qt(r)}${Qt(n)}${Qt(o)}`;
  }
  t.toCss = e;
  function i(r, n, o, a = 255) {
    return (r << 24 | n << 16 | o << 8 | a) >>> 0;
  }
  t.toRgba = i;
  function s(r, n, o, a) {
    return { css: t.toCss(r, n, o, a), rgba: t.toRgba(r, n, o, a) };
  }
  t.toColor = s;
})(we || (we = {}));
var se;
((t) => {
  function e(l, h) {
    if (ue = (h.rgba & 255) / 255, ue === 1) return { css: h.css, rgba: h.rgba };
    let c = h.rgba >> 24 & 255, d = h.rgba >> 16 & 255, u = h.rgba >> 8 & 255, g = l.rgba >> 24 & 255, f = l.rgba >> 16 & 255, b = l.rgba >> 8 & 255;
    Me = g + Math.round((c - g) * ue), Re = f + Math.round((d - f) * ue), Be = b + Math.round((u - b) * ue);
    let E = we.toCss(Me, Re, Be), T = we.toRgba(Me, Re, Be);
    return { css: E, rgba: T };
  }
  t.blend = e;
  function i(l) {
    return (l.rgba & 255) === 255;
  }
  t.isOpaque = i;
  function s(l, h, c) {
    let d = Rs.ensureContrastRatio(l.rgba, h.rgba, c);
    if (d) return we.toColor(d >> 24 & 255, d >> 16 & 255, d >> 8 & 255);
  }
  t.ensureContrastRatio = s;
  function r(l) {
    let h = (l.rgba | 255) >>> 0;
    return [Me, Re, Be] = Rs.toChannels(h), { css: we.toCss(Me, Re, Be), rgba: h };
  }
  t.opaque = r;
  function n(l, h) {
    return ue = Math.round(h * 255), [Me, Re, Be] = Rs.toChannels(l.rgba), { css: we.toCss(Me, Re, Be, ue), rgba: we.toRgba(Me, Re, Be, ue) };
  }
  t.opacity = n;
  function o(l, h) {
    return ue = l.rgba & 255, n(l, ue * h / 255);
  }
  t.multiplyOpacity = o;
  function a(l) {
    return [l.rgba >> 24 & 255, l.rgba >> 16 & 255, l.rgba >> 8 & 255];
  }
  t.toColorRGB = a;
})(se || (se = {}));
var ae;
((t) => {
  let e, i;
  try {
    let r = document.createElement("canvas");
    r.width = 1, r.height = 1;
    let n = r.getContext("2d", { willReadFrequently: !0 });
    n && (e = n, e.globalCompositeOperation = "copy", i = e.createLinearGradient(0, 0, 1, 1));
  } catch {
  }
  function s(r) {
    if (r.match(/#[\da-f]{3,8}/i)) switch (r.length) {
      case 4:
        return Me = parseInt(r.slice(1, 2).repeat(2), 16), Re = parseInt(r.slice(2, 3).repeat(2), 16), Be = parseInt(r.slice(3, 4).repeat(2), 16), we.toColor(Me, Re, Be);
      case 5:
        return Me = parseInt(r.slice(1, 2).repeat(2), 16), Re = parseInt(r.slice(2, 3).repeat(2), 16), Be = parseInt(r.slice(3, 4).repeat(2), 16), ue = parseInt(r.slice(4, 5).repeat(2), 16), we.toColor(Me, Re, Be, ue);
      case 7:
        return { css: r, rgba: (parseInt(r.slice(1), 16) << 8 | 255) >>> 0 };
      case 9:
        return { css: r, rgba: parseInt(r.slice(1), 16) >>> 0 };
    }
    let n = r.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);
    if (n) return Me = parseInt(n[1]), Re = parseInt(n[2]), Be = parseInt(n[3]), ue = Math.round((n[5] === void 0 ? 1 : parseFloat(n[5])) * 255), we.toColor(Me, Re, Be, ue);
    if (!e || !i) throw new Error("css.toColor: Unsupported css format");
    if (e.fillStyle = i, e.fillStyle = r, typeof e.fillStyle != "string") throw new Error("css.toColor: Unsupported css format");
    if (e.fillRect(0, 0, 1, 1), [Me, Re, Be, ue] = e.getImageData(0, 0, 1, 1).data, ue !== 255) throw new Error("css.toColor: Unsupported css format");
    return { rgba: we.toRgba(Me, Re, Be, ue), css: r };
  }
  t.toColor = s;
})(ae || (ae = {}));
var Ve;
((t) => {
  function e(s) {
    return i(s >> 16 & 255, s >> 8 & 255, s & 255);
  }
  t.relativeLuminance = e;
  function i(s, r, n) {
    let o = s / 255, a = r / 255, l = n / 255, h = o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4), c = a <= 0.03928 ? a / 12.92 : Math.pow((a + 0.055) / 1.055, 2.4), d = l <= 0.03928 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4);
    return h * 0.2126 + c * 0.7152 + d * 0.0722;
  }
  t.relativeLuminance2 = i;
})(Ve || (Ve = {}));
var Rs;
((t) => {
  function e(o, a) {
    if (ue = (a & 255) / 255, ue === 1) return a;
    let l = a >> 24 & 255, h = a >> 16 & 255, c = a >> 8 & 255, d = o >> 24 & 255, u = o >> 16 & 255, g = o >> 8 & 255;
    return Me = d + Math.round((l - d) * ue), Re = u + Math.round((h - u) * ue), Be = g + Math.round((c - g) * ue), we.toRgba(Me, Re, Be);
  }
  t.blend = e;
  function i(o, a, l) {
    let h = Ve.relativeLuminance(o >> 8), c = Ve.relativeLuminance(a >> 8);
    if (Tt(h, c) < l) {
      if (c < h) {
        let g = s(o, a, l), f = Tt(h, Ve.relativeLuminance(g >> 8));
        if (f < l) {
          let b = r(o, a, l), E = Tt(h, Ve.relativeLuminance(b >> 8));
          return f > E ? g : b;
        }
        return g;
      }
      let d = r(o, a, l), u = Tt(h, Ve.relativeLuminance(d >> 8));
      if (u < l) {
        let g = s(o, a, l), f = Tt(h, Ve.relativeLuminance(g >> 8));
        return u > f ? d : g;
      }
      return d;
    }
  }
  t.ensureContrastRatio = i;
  function s(o, a, l) {
    let h = o >> 24 & 255, c = o >> 16 & 255, d = o >> 8 & 255, u = a >> 24 & 255, g = a >> 16 & 255, f = a >> 8 & 255, b = Tt(Ve.relativeLuminance2(u, g, f), Ve.relativeLuminance2(h, c, d));
    for (; b < l && (u > 0 || g > 0 || f > 0); ) u -= Math.max(0, Math.ceil(u * 0.1)), g -= Math.max(0, Math.ceil(g * 0.1)), f -= Math.max(0, Math.ceil(f * 0.1)), b = Tt(Ve.relativeLuminance2(u, g, f), Ve.relativeLuminance2(h, c, d));
    return (u << 24 | g << 16 | f << 8 | 255) >>> 0;
  }
  t.reduceLuminance = s;
  function r(o, a, l) {
    let h = o >> 24 & 255, c = o >> 16 & 255, d = o >> 8 & 255, u = a >> 24 & 255, g = a >> 16 & 255, f = a >> 8 & 255, b = Tt(Ve.relativeLuminance2(u, g, f), Ve.relativeLuminance2(h, c, d));
    for (; b < l && (u < 255 || g < 255 || f < 255); ) u = Math.min(255, u + Math.ceil((255 - u) * 0.1)), g = Math.min(255, g + Math.ceil((255 - g) * 0.1)), f = Math.min(255, f + Math.ceil((255 - f) * 0.1)), b = Tt(Ve.relativeLuminance2(u, g, f), Ve.relativeLuminance2(h, c, d));
    return (u << 24 | g << 16 | f << 8 | 255) >>> 0;
  }
  t.increaseLuminance = r;
  function n(o) {
    return [o >> 24 & 255, o >> 16 & 255, o >> 8 & 255, o & 255];
  }
  t.toChannels = n;
})(Rs || (Rs = {}));
function Qt(t) {
  let e = t.toString(16);
  return e.length < 2 ? "0" + e : e;
}
function Tt(t, e) {
  return t < e ? (e + 0.05) / (t + 0.05) : (t + 0.05) / (e + 0.05);
}
var Qc = class extends os {
  constructor(e, i, s) {
    super(), this.content = 0, this.combinedData = "", this.fg = e.fg, this.bg = e.bg, this.combinedData = i, this._width = s;
  }
  isCombined() {
    return 2097152;
  }
  getWidth() {
    return this._width;
  }
  getChars() {
    return this.combinedData;
  }
  getCode() {
    return 2097151;
  }
  setFromCharData(e) {
    throw new Error("not implemented");
  }
  getAsCharData() {
    return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
  }
}, Fs = class {
  constructor(t) {
    this._bufferService = t, this._characterJoiners = [], this._nextCharacterJoinerId = 0, this._workCell = new _t();
  }
  register(t) {
    let e = { id: this._nextCharacterJoinerId++, handler: t };
    return this._characterJoiners.push(e), e.id;
  }
  deregister(t) {
    for (let e = 0; e < this._characterJoiners.length; e++) if (this._characterJoiners[e].id === t) return this._characterJoiners.splice(e, 1), !0;
    return !1;
  }
  getJoinedCharacters(t) {
    if (this._characterJoiners.length === 0) return [];
    let e = this._bufferService.buffer.lines.get(t);
    if (!e || e.length === 0) return [];
    let i = [], s = e.translateToString(!0), r = 0, n = 0, o = 0, a = e.getFg(0), l = e.getBg(0);
    for (let h = 0; h < e.getTrimmedLength(); h++) if (e.loadCell(h, this._workCell), this._workCell.getWidth() !== 0) {
      if (this._workCell.fg !== a || this._workCell.bg !== l) {
        if (h - r > 1) {
          let c = this._getJoinedRanges(s, o, n, e, r);
          for (let d = 0; d < c.length; d++) i.push(c[d]);
        }
        r = h, o = n, a = this._workCell.fg, l = this._workCell.bg;
      }
      n += this._workCell.getChars().length || Xt.length;
    }
    if (this._bufferService.cols - r > 1) {
      let h = this._getJoinedRanges(s, o, n, e, r);
      for (let c = 0; c < h.length; c++) i.push(h[c]);
    }
    return i;
  }
  _getJoinedRanges(t, e, i, s, r) {
    let n = t.substring(e, i), o = [];
    try {
      o = this._characterJoiners[0].handler(n);
    } catch (a) {
      console.error(a);
    }
    for (let a = 1; a < this._characterJoiners.length; a++) try {
      let l = this._characterJoiners[a].handler(n);
      for (let h = 0; h < l.length; h++) Fs._mergeRanges(o, l[h]);
    } catch (l) {
      console.error(l);
    }
    return this._stringRangesToCellRanges(o, s, r), o;
  }
  _stringRangesToCellRanges(t, e, i) {
    let s = 0, r = !1, n = 0, o = t[s];
    if (o) {
      for (let a = i; a < this._bufferService.cols; a++) {
        let l = e.getWidth(a), h = e.getString(a).length || Xt.length;
        if (l !== 0) {
          if (!r && o[0] <= n && (o[0] = a, r = !0), o[1] <= n) {
            if (o[1] = a, o = t[++s], !o) break;
            o[0] <= n ? (o[0] = a, r = !0) : r = !1;
          }
          n += h;
        }
      }
      o && (o[1] = this._bufferService.cols);
    }
  }
  static _mergeRanges(t, e) {
    let i = !1;
    for (let s = 0; s < t.length; s++) {
      let r = t[s];
      if (i) {
        if (e[1] <= r[0]) return t[s - 1][1] = e[1], t;
        if (e[1] <= r[1]) return t[s - 1][1] = Math.max(e[1], r[1]), t.splice(s, 1), t;
        t.splice(s, 1), s--;
      } else {
        if (e[1] <= r[0]) return t.splice(s, 0, e), t;
        if (e[1] <= r[1]) return r[0] = Math.min(e[0], r[0]), t;
        e[0] < r[1] && (r[0] = Math.min(e[0], r[0]), i = !0);
        continue;
      }
    }
    return i ? t[t.length - 1][1] = e[1] : t.push(e), t;
  }
};
Fs = fe([$(0, je)], Fs);
function ed(t) {
  return 57508 <= t && t <= 57558;
}
function td(t) {
  return 9472 <= t && t <= 9631;
}
function id(t) {
  return ed(t) || td(t);
}
function sd() {
  return { css: { canvas: ps(), cell: ps() }, device: { canvas: ps(), cell: ps(), char: { width: 0, height: 0, left: 0, top: 0 } } };
}
function ps() {
  return { width: 0, height: 0 };
}
var Jr = class {
  constructor(e, i, s, r, n, o, a) {
    this._document = e, this._characterJoinerService = i, this._optionsService = s, this._coreBrowserService = r, this._coreService = n, this._decorationService = o, this._themeService = a, this._workCell = new _t(), this._columnSelectMode = !1, this.defaultSpacing = 0;
  }
  handleSelectionChanged(e, i, s) {
    this._selectionStart = e, this._selectionEnd = i, this._columnSelectMode = s;
  }
  createRow(e, i, s, r, n, o, a, l, h, c, d) {
    let u = [], g = this._characterJoinerService.getJoinedCharacters(i), f = this._themeService.colors, b = e.getNoBgTrimmedLength();
    s && b < o + 1 && (b = o + 1);
    let E, T = 0, A = "", P = 0, w = 0, L = 0, D = 0, F = !1, V = 0, ee = !1, he = 0, U = 0, v = [], _ = c !== -1 && d !== -1;
    for (let p = 0; p < b; p++) {
      e.loadCell(p, this._workCell);
      let m = this._workCell.getWidth();
      if (m === 0) continue;
      let S = !1, C = p >= U, x = p, y = this._workCell;
      if (g.length > 0 && p === g[0][0] && C) {
        let G = g.shift(), Ze = this._isCellInSelection(G[0], i);
        for (P = G[0] + 1; P < G[1]; P++) C && (C = Ze === this._isCellInSelection(P, i));
        C && (C = !s || o < G[0] || o >= G[1]), C ? (S = !0, y = new Qc(this._workCell, e.translateToString(!0, G[0], G[1]), G[1] - G[0]), x = G[1] - 1, m = y.getWidth()) : U = G[1];
      }
      let B = this._isCellInSelection(p, i), W = s && p === o, X = _ && p >= c && p <= d, z = !1;
      this._decorationService.forEachDecorationAtCell(p, i, void 0, (G) => {
        z = !0;
      });
      let ge = y.getChars() || Xt;
      if (ge === " " && (y.isUnderline() || y.isOverline()) && (ge = " "), he = m * l - h.get(ge, y.isBold(), y.isItalic()), !E) E = this._document.createElement("span");
      else if (T && (B && ee || !B && !ee && y.bg === w) && (B && ee && f.selectionForeground || y.fg === L) && y.extended.ext === D && X === F && he === V && !W && !S && !z && C) {
        y.isInvisible() ? A += Xt : A += ge, T++;
        continue;
      } else T && (E.textContent = A), E = this._document.createElement("span"), T = 0, A = "";
      if (w = y.bg, L = y.fg, D = y.extended.ext, F = X, V = he, ee = B, S && o >= p && o <= x && (o = p), !this._coreService.isCursorHidden && W && this._coreService.isCursorInitialized) {
        if (v.push("xterm-cursor"), this._coreBrowserService.isFocused) a && v.push("xterm-cursor-blink"), v.push(r === "bar" ? "xterm-cursor-bar" : r === "underline" ? "xterm-cursor-underline" : "xterm-cursor-block");
        else if (n) switch (n) {
          case "outline":
            v.push("xterm-cursor-outline");
            break;
          case "block":
            v.push("xterm-cursor-block");
            break;
          case "bar":
            v.push("xterm-cursor-bar");
            break;
          case "underline":
            v.push("xterm-cursor-underline");
            break;
        }
      }
      if (y.isBold() && v.push("xterm-bold"), y.isItalic() && v.push("xterm-italic"), y.isDim() && v.push("xterm-dim"), y.isInvisible() ? A = Xt : A = y.getChars() || Xt, y.isUnderline() && (v.push(`xterm-underline-${y.extended.underlineStyle}`), A === " " && (A = " "), !y.isUnderlineColorDefault())) if (y.isUnderlineColorRGB()) E.style.textDecorationColor = `rgb(${os.toColorRGB(y.getUnderlineColor()).join(",")})`;
      else {
        let G = y.getUnderlineColor();
        this._optionsService.rawOptions.drawBoldTextInBrightColors && y.isBold() && G < 8 && (G += 8), E.style.textDecorationColor = f.ansi[G].css;
      }
      y.isOverline() && (v.push("xterm-overline"), A === " " && (A = " ")), y.isStrikethrough() && v.push("xterm-strikethrough"), X && (E.style.textDecoration = "underline");
      let Y = y.getFgColor(), le = y.getFgColorMode(), j = y.getBgColor(), Z = y.getBgColorMode(), ve = !!y.isInverse();
      if (ve) {
        let G = Y;
        Y = j, j = G;
        let Ze = le;
        le = Z, Z = Ze;
      }
      let He, ke, rt = !1;
      this._decorationService.forEachDecorationAtCell(p, i, void 0, (G) => {
        G.options.layer !== "top" && rt || (G.backgroundColorRGB && (Z = 50331648, j = G.backgroundColorRGB.rgba >> 8 & 16777215, He = G.backgroundColorRGB), G.foregroundColorRGB && (le = 50331648, Y = G.foregroundColorRGB.rgba >> 8 & 16777215, ke = G.foregroundColorRGB), rt = G.options.layer === "top");
      }), !rt && B && (He = this._coreBrowserService.isFocused ? f.selectionBackgroundOpaque : f.selectionInactiveBackgroundOpaque, j = He.rgba >> 8 & 16777215, Z = 50331648, rt = !0, f.selectionForeground && (le = 50331648, Y = f.selectionForeground.rgba >> 8 & 16777215, ke = f.selectionForeground)), rt && v.push("xterm-decoration-top");
      let tt;
      switch (Z) {
        case 16777216:
        case 33554432:
          tt = f.ansi[j], v.push(`xterm-bg-${j}`);
          break;
        case 50331648:
          tt = we.toColor(j >> 16, j >> 8 & 255, j & 255), this._addStyle(E, `background-color:#${Co((j >>> 0).toString(16), "0", 6)}`);
          break;
        case 0:
        default:
          ve ? (tt = f.foreground, v.push("xterm-bg-257")) : tt = f.background;
      }
      switch (He || y.isDim() && (He = se.multiplyOpacity(tt, 0.5)), le) {
        case 16777216:
        case 33554432:
          y.isBold() && Y < 8 && this._optionsService.rawOptions.drawBoldTextInBrightColors && (Y += 8), this._applyMinimumContrast(E, tt, f.ansi[Y], y, He, void 0) || v.push(`xterm-fg-${Y}`);
          break;
        case 50331648:
          let G = we.toColor(Y >> 16 & 255, Y >> 8 & 255, Y & 255);
          this._applyMinimumContrast(E, tt, G, y, He, ke) || this._addStyle(E, `color:#${Co(Y.toString(16), "0", 6)}`);
          break;
        case 0:
        default:
          this._applyMinimumContrast(E, tt, f.foreground, y, He, ke) || ve && v.push("xterm-fg-257");
      }
      v.length && (E.className = v.join(" "), v.length = 0), !W && !S && !z && C ? T++ : E.textContent = A, he !== this.defaultSpacing && (E.style.letterSpacing = `${he}px`), u.push(E), p = x;
    }
    return E && T && (E.textContent = A), u;
  }
  _applyMinimumContrast(e, i, s, r, n, o) {
    if (this._optionsService.rawOptions.minimumContrastRatio === 1 || id(r.getCode())) return !1;
    let a = this._getContrastCache(r), l;
    if (!n && !o && (l = a.getColor(i.rgba, s.rgba)), l === void 0) {
      let h = this._optionsService.rawOptions.minimumContrastRatio / (r.isDim() ? 2 : 1);
      l = se.ensureContrastRatio(n || i, o || s, h), a.setColor((n || i).rgba, (o || s).rgba, l ?? null);
    }
    return l ? (this._addStyle(e, `color:${l.css}`), !0) : !1;
  }
  _getContrastCache(e) {
    return e.isDim() ? this._themeService.colors.halfContrastCache : this._themeService.colors.contrastCache;
  }
  _addStyle(e, i) {
    e.setAttribute("style", `${e.getAttribute("style") || ""}${i};`);
  }
  _isCellInSelection(e, i) {
    let s = this._selectionStart, r = this._selectionEnd;
    return !s || !r ? !1 : this._columnSelectMode ? s[0] <= r[0] ? e >= s[0] && i >= s[1] && e < r[0] && i <= r[1] : e < s[0] && i >= s[1] && e >= r[0] && i <= r[1] : i > s[1] && i < r[1] || s[1] === r[1] && i === s[1] && e >= s[0] && e < r[0] || s[1] < r[1] && i === r[1] && e < r[0] || s[1] < r[1] && i === s[1] && e >= s[0];
  }
};
Jr = fe([$(1, Ka), $(2, Xe), $(3, Nt), $(4, di), $(5, as), $(6, Ri)], Jr);
function Co(t, e, i) {
  for (; t.length < i; ) t = e + t;
  return t;
}
var rd = class {
  constructor(e, i) {
    this._flat = new Float32Array(256), this._font = "", this._fontSize = 0, this._weight = "normal", this._weightBold = "bold", this._measureElements = [], this._container = e.createElement("div"), this._container.classList.add("xterm-width-cache-measure-container"), this._container.setAttribute("aria-hidden", "true"), this._container.style.whiteSpace = "pre", this._container.style.fontKerning = "none";
    let s = e.createElement("span");
    s.classList.add("xterm-char-measure-element");
    let r = e.createElement("span");
    r.classList.add("xterm-char-measure-element"), r.style.fontWeight = "bold";
    let n = e.createElement("span");
    n.classList.add("xterm-char-measure-element"), n.style.fontStyle = "italic";
    let o = e.createElement("span");
    o.classList.add("xterm-char-measure-element"), o.style.fontWeight = "bold", o.style.fontStyle = "italic", this._measureElements = [s, r, n, o], this._container.appendChild(s), this._container.appendChild(r), this._container.appendChild(n), this._container.appendChild(o), i.appendChild(this._container), this.clear();
  }
  dispose() {
    this._container.remove(), this._measureElements.length = 0, this._holey = void 0;
  }
  clear() {
    this._flat.fill(-9999), this._holey = /* @__PURE__ */ new Map();
  }
  setFont(e, i, s, r) {
    e === this._font && i === this._fontSize && s === this._weight && r === this._weightBold || (this._font = e, this._fontSize = i, this._weight = s, this._weightBold = r, this._container.style.fontFamily = this._font, this._container.style.fontSize = `${this._fontSize}px`, this._measureElements[0].style.fontWeight = `${s}`, this._measureElements[1].style.fontWeight = `${r}`, this._measureElements[2].style.fontWeight = `${s}`, this._measureElements[3].style.fontWeight = `${r}`, this.clear());
  }
  get(e, i, s) {
    let r = 0;
    if (!i && !s && e.length === 1 && (r = e.charCodeAt(0)) < 256) {
      if (this._flat[r] !== -9999) return this._flat[r];
      let a = this._measure(e, 0);
      return a > 0 && (this._flat[r] = a), a;
    }
    let n = e;
    i && (n += "B"), s && (n += "I");
    let o = this._holey.get(n);
    if (o === void 0) {
      let a = 0;
      i && (a |= 1), s && (a |= 2), o = this._measure(e, a), o > 0 && this._holey.set(n, o);
    }
    return o;
  }
  _measure(e, i) {
    let s = this._measureElements[i];
    return s.textContent = e.repeat(32), s.offsetWidth / 32;
  }
}, nd = class {
  constructor() {
    this.clear();
  }
  clear() {
    this.hasSelection = !1, this.columnSelectMode = !1, this.viewportStartRow = 0, this.viewportEndRow = 0, this.viewportCappedStartRow = 0, this.viewportCappedEndRow = 0, this.startCol = 0, this.endCol = 0, this.selectionStart = void 0, this.selectionEnd = void 0;
  }
  update(e, i, s, r = !1) {
    if (this.selectionStart = i, this.selectionEnd = s, !i || !s || i[0] === s[0] && i[1] === s[1]) {
      this.clear();
      return;
    }
    let n = e.buffers.active.ydisp, o = i[1] - n, a = s[1] - n, l = Math.max(o, 0), h = Math.min(a, e.rows - 1);
    if (l >= e.rows || h < 0) {
      this.clear();
      return;
    }
    this.hasSelection = !0, this.columnSelectMode = r, this.viewportStartRow = o, this.viewportEndRow = a, this.viewportCappedStartRow = l, this.viewportCappedEndRow = h, this.startCol = i[0], this.endCol = s[0];
  }
  isCellSelected(e, i, s) {
    return this.hasSelection ? (s -= e.buffer.active.viewportY, this.columnSelectMode ? this.startCol <= this.endCol ? i >= this.startCol && s >= this.viewportCappedStartRow && i < this.endCol && s <= this.viewportCappedEndRow : i < this.startCol && s >= this.viewportCappedStartRow && i >= this.endCol && s <= this.viewportCappedEndRow : s > this.viewportStartRow && s < this.viewportEndRow || this.viewportStartRow === this.viewportEndRow && s === this.viewportStartRow && i >= this.startCol && i < this.endCol || this.viewportStartRow < this.viewportEndRow && s === this.viewportEndRow && i < this.endCol || this.viewportStartRow < this.viewportEndRow && s === this.viewportStartRow && i >= this.startCol) : !1;
  }
};
function od() {
  return new nd();
}
var or = "xterm-dom-renderer-owner-", ot = "xterm-rows", vs = "xterm-fg-", bo = "xterm-bg-", Ni = "xterm-focus", ms = "xterm-selection", ad = 1, Qr = class extends K {
  constructor(e, i, s, r, n, o, a, l, h, c, d, u, g, f) {
    super(), this._terminal = e, this._document = i, this._element = s, this._screenElement = r, this._viewportElement = n, this._helperContainer = o, this._linkifier2 = a, this._charSizeService = h, this._optionsService = c, this._bufferService = d, this._coreService = u, this._coreBrowserService = g, this._themeService = f, this._terminalClass = ad++, this._rowElements = [], this._selectionRenderModel = od(), this.onRequestRedraw = this._register(new O()).event, this._rowContainer = this._document.createElement("div"), this._rowContainer.classList.add(ot), this._rowContainer.style.lineHeight = "normal", this._rowContainer.setAttribute("aria-hidden", "true"), this._refreshRowElements(this._bufferService.cols, this._bufferService.rows), this._selectionContainer = this._document.createElement("div"), this._selectionContainer.classList.add(ms), this._selectionContainer.setAttribute("aria-hidden", "true"), this.dimensions = sd(), this._updateDimensions(), this._register(this._optionsService.onOptionChange(() => this._handleOptionsChanged())), this._register(this._themeService.onChangeColors((b) => this._injectCss(b))), this._injectCss(this._themeService.colors), this._rowFactory = l.createInstance(Jr, document), this._element.classList.add(or + this._terminalClass), this._screenElement.appendChild(this._rowContainer), this._screenElement.appendChild(this._selectionContainer), this._register(this._linkifier2.onShowLinkUnderline((b) => this._handleLinkHover(b))), this._register(this._linkifier2.onHideLinkUnderline((b) => this._handleLinkLeave(b))), this._register(ne(() => {
      this._element.classList.remove(or + this._terminalClass), this._rowContainer.remove(), this._selectionContainer.remove(), this._widthCache.dispose(), this._themeStyleElement.remove(), this._dimensionsStyleElement.remove();
    })), this._widthCache = new rd(this._document, this._helperContainer), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
  }
  _updateDimensions() {
    let e = this._coreBrowserService.dpr;
    this.dimensions.device.char.width = this._charSizeService.width * e, this.dimensions.device.char.height = Math.ceil(this._charSizeService.height * e), this.dimensions.device.cell.width = this.dimensions.device.char.width + Math.round(this._optionsService.rawOptions.letterSpacing), this.dimensions.device.cell.height = Math.floor(this.dimensions.device.char.height * this._optionsService.rawOptions.lineHeight), this.dimensions.device.char.left = 0, this.dimensions.device.char.top = 0, this.dimensions.device.canvas.width = this.dimensions.device.cell.width * this._bufferService.cols, this.dimensions.device.canvas.height = this.dimensions.device.cell.height * this._bufferService.rows, this.dimensions.css.canvas.width = Math.round(this.dimensions.device.canvas.width / e), this.dimensions.css.canvas.height = Math.round(this.dimensions.device.canvas.height / e), this.dimensions.css.cell.width = this.dimensions.css.canvas.width / this._bufferService.cols, this.dimensions.css.cell.height = this.dimensions.css.canvas.height / this._bufferService.rows;
    for (let s of this._rowElements) s.style.width = `${this.dimensions.css.canvas.width}px`, s.style.height = `${this.dimensions.css.cell.height}px`, s.style.lineHeight = `${this.dimensions.css.cell.height}px`, s.style.overflow = "hidden";
    this._dimensionsStyleElement || (this._dimensionsStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._dimensionsStyleElement));
    let i = `${this._terminalSelector} .${ot} span { display: inline-block; height: 100%; vertical-align: top;}`;
    this._dimensionsStyleElement.textContent = i, this._selectionContainer.style.height = this._viewportElement.style.height, this._screenElement.style.width = `${this.dimensions.css.canvas.width}px`, this._screenElement.style.height = `${this.dimensions.css.canvas.height}px`;
  }
  _injectCss(e) {
    this._themeStyleElement || (this._themeStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._themeStyleElement));
    let i = `${this._terminalSelector} .${ot} { pointer-events: none; color: ${e.foreground.css}; font-family: ${this._optionsService.rawOptions.fontFamily}; font-size: ${this._optionsService.rawOptions.fontSize}px; font-kerning: none; white-space: pre}`;
    i += `${this._terminalSelector} .${ot} .xterm-dim { color: ${se.multiplyOpacity(e.foreground, 0.5).css};}`, i += `${this._terminalSelector} span:not(.xterm-bold) { font-weight: ${this._optionsService.rawOptions.fontWeight};}${this._terminalSelector} span.xterm-bold { font-weight: ${this._optionsService.rawOptions.fontWeightBold};}${this._terminalSelector} span.xterm-italic { font-style: italic;}`;
    let s = `blink_underline_${this._terminalClass}`, r = `blink_bar_${this._terminalClass}`, n = `blink_block_${this._terminalClass}`;
    i += `@keyframes ${s} { 50% {  border-bottom-style: hidden; }}`, i += `@keyframes ${r} { 50% {  box-shadow: none; }}`, i += `@keyframes ${n} { 0% {  background-color: ${e.cursor.css};  color: ${e.cursorAccent.css}; } 50% {  background-color: inherit;  color: ${e.cursor.css}; }}`, i += `${this._terminalSelector} .${ot}.${Ni} .xterm-cursor.xterm-cursor-blink.xterm-cursor-underline { animation: ${s} 1s step-end infinite;}${this._terminalSelector} .${ot}.${Ni} .xterm-cursor.xterm-cursor-blink.xterm-cursor-bar { animation: ${r} 1s step-end infinite;}${this._terminalSelector} .${ot}.${Ni} .xterm-cursor.xterm-cursor-blink.xterm-cursor-block { animation: ${n} 1s step-end infinite;}${this._terminalSelector} .${ot} .xterm-cursor.xterm-cursor-block { background-color: ${e.cursor.css}; color: ${e.cursorAccent.css};}${this._terminalSelector} .${ot} .xterm-cursor.xterm-cursor-block:not(.xterm-cursor-blink) { background-color: ${e.cursor.css} !important; color: ${e.cursorAccent.css} !important;}${this._terminalSelector} .${ot} .xterm-cursor.xterm-cursor-outline { outline: 1px solid ${e.cursor.css}; outline-offset: -1px;}${this._terminalSelector} .${ot} .xterm-cursor.xterm-cursor-bar { box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${e.cursor.css} inset;}${this._terminalSelector} .${ot} .xterm-cursor.xterm-cursor-underline { border-bottom: 1px ${e.cursor.css}; border-bottom-style: solid; height: calc(100% - 1px);}`, i += `${this._terminalSelector} .${ms} { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none;}${this._terminalSelector}.focus .${ms} div { position: absolute; background-color: ${e.selectionBackgroundOpaque.css};}${this._terminalSelector} .${ms} div { position: absolute; background-color: ${e.selectionInactiveBackgroundOpaque.css};}`;
    for (let [o, a] of e.ansi.entries()) i += `${this._terminalSelector} .${vs}${o} { color: ${a.css}; }${this._terminalSelector} .${vs}${o}.xterm-dim { color: ${se.multiplyOpacity(a, 0.5).css}; }${this._terminalSelector} .${bo}${o} { background-color: ${a.css}; }`;
    i += `${this._terminalSelector} .${vs}257 { color: ${se.opaque(e.background).css}; }${this._terminalSelector} .${vs}257.xterm-dim { color: ${se.multiplyOpacity(se.opaque(e.background), 0.5).css}; }${this._terminalSelector} .${bo}257 { background-color: ${e.foreground.css}; }`, this._themeStyleElement.textContent = i;
  }
  _setDefaultSpacing() {
    let e = this.dimensions.css.cell.width - this._widthCache.get("W", !1, !1);
    this._rowContainer.style.letterSpacing = `${e}px`, this._rowFactory.defaultSpacing = e;
  }
  handleDevicePixelRatioChange() {
    this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
  }
  _refreshRowElements(e, i) {
    for (let s = this._rowElements.length; s <= i; s++) {
      let r = this._document.createElement("div");
      this._rowContainer.appendChild(r), this._rowElements.push(r);
    }
    for (; this._rowElements.length > i; ) this._rowContainer.removeChild(this._rowElements.pop());
  }
  handleResize(e, i) {
    this._refreshRowElements(e, i), this._updateDimensions(), this.handleSelectionChanged(this._selectionRenderModel.selectionStart, this._selectionRenderModel.selectionEnd, this._selectionRenderModel.columnSelectMode);
  }
  handleCharSizeChanged() {
    this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
  }
  handleBlur() {
    this._rowContainer.classList.remove(Ni), this.renderRows(0, this._bufferService.rows - 1);
  }
  handleFocus() {
    this._rowContainer.classList.add(Ni), this.renderRows(this._bufferService.buffer.y, this._bufferService.buffer.y);
  }
  handleSelectionChanged(e, i, s) {
    if (this._selectionContainer.replaceChildren(), this._rowFactory.handleSelectionChanged(e, i, s), this.renderRows(0, this._bufferService.rows - 1), !e || !i || (this._selectionRenderModel.update(this._terminal, e, i, s), !this._selectionRenderModel.hasSelection)) return;
    let r = this._selectionRenderModel.viewportStartRow, n = this._selectionRenderModel.viewportEndRow, o = this._selectionRenderModel.viewportCappedStartRow, a = this._selectionRenderModel.viewportCappedEndRow, l = this._document.createDocumentFragment();
    if (s) {
      let h = e[0] > i[0];
      l.appendChild(this._createSelectionElement(o, h ? i[0] : e[0], h ? e[0] : i[0], a - o + 1));
    } else {
      let h = r === o ? e[0] : 0, c = o === n ? i[0] : this._bufferService.cols;
      l.appendChild(this._createSelectionElement(o, h, c));
      let d = a - o - 1;
      if (l.appendChild(this._createSelectionElement(o + 1, 0, this._bufferService.cols, d)), o !== a) {
        let u = n === a ? i[0] : this._bufferService.cols;
        l.appendChild(this._createSelectionElement(a, 0, u));
      }
    }
    this._selectionContainer.appendChild(l);
  }
  _createSelectionElement(e, i, s, r = 1) {
    let n = this._document.createElement("div"), o = i * this.dimensions.css.cell.width, a = this.dimensions.css.cell.width * (s - i);
    return o + a > this.dimensions.css.canvas.width && (a = this.dimensions.css.canvas.width - o), n.style.height = `${r * this.dimensions.css.cell.height}px`, n.style.top = `${e * this.dimensions.css.cell.height}px`, n.style.left = `${o}px`, n.style.width = `${a}px`, n;
  }
  handleCursorMove() {
  }
  _handleOptionsChanged() {
    this._updateDimensions(), this._injectCss(this._themeService.colors), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
  }
  clear() {
    for (let e of this._rowElements) e.replaceChildren();
  }
  renderRows(e, i) {
    let s = this._bufferService.buffer, r = s.ybase + s.y, n = Math.min(s.x, this._bufferService.cols - 1), o = this._coreService.decPrivateModes.cursorBlink ?? this._optionsService.rawOptions.cursorBlink, a = this._coreService.decPrivateModes.cursorStyle ?? this._optionsService.rawOptions.cursorStyle, l = this._optionsService.rawOptions.cursorInactiveStyle;
    for (let h = e; h <= i; h++) {
      let c = h + s.ydisp, d = this._rowElements[h], u = s.lines.get(c);
      if (!d || !u) break;
      d.replaceChildren(...this._rowFactory.createRow(u, c, c === r, a, l, n, o, this.dimensions.css.cell.width, this._widthCache, -1, -1));
    }
  }
  get _terminalSelector() {
    return `.${or}${this._terminalClass}`;
  }
  _handleLinkHover(e) {
    this._setCellUnderline(e.x1, e.x2, e.y1, e.y2, e.cols, !0);
  }
  _handleLinkLeave(e) {
    this._setCellUnderline(e.x1, e.x2, e.y1, e.y2, e.cols, !1);
  }
  _setCellUnderline(e, i, s, r, n, o) {
    s < 0 && (e = 0), r < 0 && (i = 0);
    let a = this._bufferService.rows - 1;
    s = Math.max(Math.min(s, a), 0), r = Math.max(Math.min(r, a), 0), n = Math.min(n, this._bufferService.cols);
    let l = this._bufferService.buffer, h = l.ybase + l.y, c = Math.min(l.x, n - 1), d = this._optionsService.rawOptions.cursorBlink, u = this._optionsService.rawOptions.cursorStyle, g = this._optionsService.rawOptions.cursorInactiveStyle;
    for (let f = s; f <= r; ++f) {
      let b = f + l.ydisp, E = this._rowElements[f], T = l.lines.get(b);
      if (!E || !T) break;
      E.replaceChildren(...this._rowFactory.createRow(T, b, b === h, u, g, c, d, this.dimensions.css.cell.width, this._widthCache, o ? f === s ? e : 0 : -1, o ? (f === r ? i : n) - 1 : -1));
    }
  }
};
Qr = fe([$(7, xn), $(8, Ks), $(9, Xe), $(10, je), $(11, di), $(12, Nt), $(13, Ri)], Qr);
var en = class extends K {
  constructor(e, i, s) {
    super(), this._optionsService = s, this.width = 0, this.height = 0, this._onCharSizeChange = this._register(new O()), this.onCharSizeChange = this._onCharSizeChange.event;
    try {
      this._measureStrategy = this._register(new ld(this._optionsService));
    } catch {
      this._measureStrategy = this._register(new hd(e, i, this._optionsService));
    }
    this._register(this._optionsService.onMultipleOptionChange(["fontFamily", "fontSize"], () => this.measure()));
  }
  get hasValidSize() {
    return this.width > 0 && this.height > 0;
  }
  measure() {
    let e = this._measureStrategy.measure();
    (e.width !== this.width || e.height !== this.height) && (this.width = e.width, this.height = e.height, this._onCharSizeChange.fire());
  }
};
en = fe([$(2, Xe)], en);
var ch = class extends K {
  constructor() {
    super(...arguments), this._result = { width: 0, height: 0 };
  }
  _validateAndSet(t, e) {
    t !== void 0 && t > 0 && e !== void 0 && e > 0 && (this._result.width = t, this._result.height = e);
  }
}, hd = class extends ch {
  constructor(t, e, i) {
    super(), this._document = t, this._parentElement = e, this._optionsService = i, this._measureElement = this._document.createElement("span"), this._measureElement.classList.add("xterm-char-measure-element"), this._measureElement.textContent = "W".repeat(32), this._measureElement.setAttribute("aria-hidden", "true"), this._measureElement.style.whiteSpace = "pre", this._measureElement.style.fontKerning = "none", this._parentElement.appendChild(this._measureElement);
  }
  measure() {
    return this._measureElement.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._measureElement.style.fontSize = `${this._optionsService.rawOptions.fontSize}px`, this._validateAndSet(Number(this._measureElement.offsetWidth) / 32, Number(this._measureElement.offsetHeight)), this._result;
  }
}, ld = class extends ch {
  constructor(e) {
    super(), this._optionsService = e, this._canvas = new OffscreenCanvas(100, 100), this._ctx = this._canvas.getContext("2d");
    let i = this._ctx.measureText("W");
    if (!("width" in i && "fontBoundingBoxAscent" in i && "fontBoundingBoxDescent" in i)) throw new Error("Required font metrics not supported");
  }
  measure() {
    this._ctx.font = `${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;
    let e = this._ctx.measureText("W");
    return this._validateAndSet(e.width, e.fontBoundingBoxAscent + e.fontBoundingBoxDescent), this._result;
  }
}, cd = class extends K {
  constructor(e, i, s) {
    super(), this._textarea = e, this._window = i, this.mainDocument = s, this._isFocused = !1, this._cachedIsFocused = void 0, this._screenDprMonitor = this._register(new dd(this._window)), this._onDprChange = this._register(new O()), this.onDprChange = this._onDprChange.event, this._onWindowChange = this._register(new O()), this.onWindowChange = this._onWindowChange.event, this._register(this.onWindowChange((r) => this._screenDprMonitor.setWindow(r))), this._register(Ne.forward(this._screenDprMonitor.onDprChange, this._onDprChange)), this._register(H(this._textarea, "focus", () => this._isFocused = !0)), this._register(H(this._textarea, "blur", () => this._isFocused = !1));
  }
  get window() {
    return this._window;
  }
  set window(e) {
    this._window !== e && (this._window = e, this._onWindowChange.fire(this._window));
  }
  get dpr() {
    return this.window.devicePixelRatio;
  }
  get isFocused() {
    return this._cachedIsFocused === void 0 && (this._cachedIsFocused = this._isFocused && this._textarea.ownerDocument.hasFocus(), queueMicrotask(() => this._cachedIsFocused = void 0)), this._cachedIsFocused;
  }
}, dd = class extends K {
  constructor(e) {
    super(), this._parentWindow = e, this._windowResizeListener = this._register(new Mi()), this._onDprChange = this._register(new O()), this.onDprChange = this._onDprChange.event, this._outerListener = () => this._setDprAndFireIfDiffers(), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._updateDpr(), this._setWindowResizeListener(), this._register(ne(() => this.clearListener()));
  }
  setWindow(e) {
    this._parentWindow = e, this._setWindowResizeListener(), this._setDprAndFireIfDiffers();
  }
  _setWindowResizeListener() {
    this._windowResizeListener.value = H(this._parentWindow, "resize", () => this._setDprAndFireIfDiffers());
  }
  _setDprAndFireIfDiffers() {
    this._parentWindow.devicePixelRatio !== this._currentDevicePixelRatio && this._onDprChange.fire(this._parentWindow.devicePixelRatio), this._updateDpr();
  }
  _updateDpr() {
    var e;
    this._outerListener && ((e = this._resolutionMediaMatchList) == null || e.removeListener(this._outerListener), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._resolutionMediaMatchList = this._parentWindow.matchMedia(`screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`), this._resolutionMediaMatchList.addListener(this._outerListener));
  }
  clearListener() {
    !this._resolutionMediaMatchList || !this._outerListener || (this._resolutionMediaMatchList.removeListener(this._outerListener), this._resolutionMediaMatchList = void 0, this._outerListener = void 0);
  }
}, ud = class extends K {
  constructor() {
    super(), this.linkProviders = [], this._register(ne(() => this.linkProviders.length = 0));
  }
  registerLinkProvider(t) {
    return this.linkProviders.push(t), { dispose: () => {
      let e = this.linkProviders.indexOf(t);
      e !== -1 && this.linkProviders.splice(e, 1);
    } };
  }
};
function Tn(t, e, i) {
  let s = i.getBoundingClientRect(), r = t.getComputedStyle(i), n = parseInt(r.getPropertyValue("padding-left")), o = parseInt(r.getPropertyValue("padding-top"));
  return [e.clientX - s.left - n, e.clientY - s.top - o];
}
function _d(t, e, i, s, r, n, o, a, l) {
  if (!n) return;
  let h = Tn(t, e, i);
  if (h) return h[0] = Math.ceil((h[0] + (l ? o / 2 : 0)) / o), h[1] = Math.ceil(h[1] / a), h[0] = Math.min(Math.max(h[0], 1), s + (l ? 1 : 0)), h[1] = Math.min(Math.max(h[1], 1), r), h;
}
var tn = class {
  constructor(e, i) {
    this._renderService = e, this._charSizeService = i;
  }
  getCoords(e, i, s, r, n) {
    return _d(window, e, i, s, r, this._charSizeService.hasValidSize, this._renderService.dimensions.css.cell.width, this._renderService.dimensions.css.cell.height, n);
  }
  getMouseReportCoords(e, i) {
    let s = Tn(window, e, i);
    if (this._charSizeService.hasValidSize) return s[0] = Math.min(Math.max(s[0], 0), this._renderService.dimensions.css.canvas.width - 1), s[1] = Math.min(Math.max(s[1], 0), this._renderService.dimensions.css.canvas.height - 1), { col: Math.floor(s[0] / this._renderService.dimensions.css.cell.width), row: Math.floor(s[1] / this._renderService.dimensions.css.cell.height), x: Math.floor(s[0]), y: Math.floor(s[1]) };
  }
};
tn = fe([$(0, Wt), $(1, Ks)], tn);
var fd = class {
  constructor(e, i) {
    this._renderCallback = e, this._coreBrowserService = i, this._refreshCallbacks = [];
  }
  dispose() {
    this._animationFrame && (this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame), this._animationFrame = void 0);
  }
  addRefreshCallback(e) {
    return this._refreshCallbacks.push(e), this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => this._innerRefresh())), this._animationFrame;
  }
  refresh(e, i, s) {
    this._rowCount = s, e = e !== void 0 ? e : 0, i = i !== void 0 ? i : this._rowCount - 1, this._rowStart = this._rowStart !== void 0 ? Math.min(this._rowStart, e) : e, this._rowEnd = this._rowEnd !== void 0 ? Math.max(this._rowEnd, i) : i, !this._animationFrame && (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => this._innerRefresh()));
  }
  _innerRefresh() {
    if (this._animationFrame = void 0, this._rowStart === void 0 || this._rowEnd === void 0 || this._rowCount === void 0) {
      this._runRefreshCallbacks();
      return;
    }
    let e = Math.max(this._rowStart, 0), i = Math.min(this._rowEnd, this._rowCount - 1);
    this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e, i), this._runRefreshCallbacks();
  }
  _runRefreshCallbacks() {
    for (let e of this._refreshCallbacks) e(0);
    this._refreshCallbacks = [];
  }
}, dh = {};
xl(dh, { getSafariVersion: () => pd, isChromeOS: () => gh, isFirefox: () => uh, isIpad: () => vd, isIphone: () => md, isLegacyEdge: () => gd, isLinux: () => An, isMac: () => Ns, isNode: () => Vs, isSafari: () => _h, isWindows: () => fh });
var Vs = typeof process < "u" && "title" in process, hs = Vs ? "node" : navigator.userAgent, ls = Vs ? "node" : navigator.platform, uh = hs.includes("Firefox"), gd = hs.includes("Edge"), _h = /^((?!chrome|android).)*safari/i.test(hs);
function pd() {
  if (!_h) return 0;
  let t = hs.match(/Version\/(\d+)/);
  return t === null || t.length < 2 ? 0 : parseInt(t[1]);
}
var Ns = ["Macintosh", "MacIntel", "MacPPC", "Mac68K"].includes(ls), vd = ls === "iPad", md = ls === "iPhone", fh = ["Windows", "Win16", "Win32", "WinCE"].includes(ls), An = ls.indexOf("Linux") >= 0, gh = /\bCrOS\b/.test(hs), ph = class {
  constructor() {
    this._tasks = [], this._i = 0;
  }
  enqueue(t) {
    this._tasks.push(t), this._start();
  }
  flush() {
    for (; this._i < this._tasks.length; ) this._tasks[this._i]() || this._i++;
    this.clear();
  }
  clear() {
    this._idleCallback && (this._cancelCallback(this._idleCallback), this._idleCallback = void 0), this._i = 0, this._tasks.length = 0;
  }
  _start() {
    this._idleCallback || (this._idleCallback = this._requestCallback(this._process.bind(this)));
  }
  _process(t) {
    this._idleCallback = void 0;
    let e = 0, i = 0, s = t.timeRemaining(), r = 0;
    for (; this._i < this._tasks.length; ) {
      if (e = performance.now(), this._tasks[this._i]() || this._i++, e = Math.max(1, performance.now() - e), i = Math.max(e, i), r = t.timeRemaining(), i * 1.5 > r) {
        s - e < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(s - e))}ms`), this._start();
        return;
      }
      s = r;
    }
    this.clear();
  }
}, Sd = class extends ph {
  _requestCallback(e) {
    return setTimeout(() => e(this._createDeadline(16)));
  }
  _cancelCallback(e) {
    clearTimeout(e);
  }
  _createDeadline(e) {
    let i = performance.now() + e;
    return { timeRemaining: () => Math.max(0, i - performance.now()) };
  }
}, wd = class extends ph {
  _requestCallback(t) {
    return requestIdleCallback(t);
  }
  _cancelCallback(t) {
    cancelIdleCallback(t);
  }
}, Ws = !Vs && "requestIdleCallback" in window ? wd : Sd, Cd = class {
  constructor() {
    this._queue = new Ws();
  }
  set(t) {
    this._queue.clear(), this._queue.enqueue(t);
  }
  flush() {
    this._queue.flush();
  }
}, sn = class extends K {
  constructor(e, i, s, r, n, o, a, l, h) {
    super(), this._rowCount = e, this._optionsService = s, this._charSizeService = r, this._coreService = n, this._coreBrowserService = l, this._renderer = this._register(new Mi()), this._pausedResizeTask = new Cd(), this._observerDisposable = this._register(new Mi()), this._isPaused = !1, this._needsFullRefresh = !1, this._isNextRenderRedrawOnly = !0, this._needsSelectionRefresh = !1, this._canvasWidth = 0, this._canvasHeight = 0, this._selectionState = { start: void 0, end: void 0, columnSelectMode: !1 }, this._onDimensionsChange = this._register(new O()), this.onDimensionsChange = this._onDimensionsChange.event, this._onRenderedViewportChange = this._register(new O()), this.onRenderedViewportChange = this._onRenderedViewportChange.event, this._onRender = this._register(new O()), this.onRender = this._onRender.event, this._onRefreshRequest = this._register(new O()), this.onRefreshRequest = this._onRefreshRequest.event, this._renderDebouncer = new fd((c, d) => this._renderRows(c, d), this._coreBrowserService), this._register(this._renderDebouncer), this._syncOutputHandler = new bd(this._coreBrowserService, this._coreService, () => this._fullRefresh()), this._register(ne(() => this._syncOutputHandler.dispose())), this._register(this._coreBrowserService.onDprChange(() => this.handleDevicePixelRatioChange())), this._register(a.onResize(() => this._fullRefresh())), this._register(a.buffers.onBufferActivate(() => {
      var c;
      return (c = this._renderer.value) == null ? void 0 : c.clear();
    })), this._register(this._optionsService.onOptionChange(() => this._handleOptionsChanged())), this._register(this._charSizeService.onCharSizeChange(() => this.handleCharSizeChanged())), this._register(o.onDecorationRegistered(() => this._fullRefresh())), this._register(o.onDecorationRemoved(() => this._fullRefresh())), this._register(this._optionsService.onMultipleOptionChange(["customGlyphs", "drawBoldTextInBrightColors", "letterSpacing", "lineHeight", "fontFamily", "fontSize", "fontWeight", "fontWeightBold", "minimumContrastRatio", "rescaleOverlappingGlyphs"], () => {
      this.clear(), this.handleResize(a.cols, a.rows), this._fullRefresh();
    })), this._register(this._optionsService.onMultipleOptionChange(["cursorBlink", "cursorStyle"], () => this.refreshRows(a.buffer.y, a.buffer.y, !0))), this._register(h.onChangeColors(() => this._fullRefresh())), this._registerIntersectionObserver(this._coreBrowserService.window, i), this._register(this._coreBrowserService.onWindowChange((c) => this._registerIntersectionObserver(c, i)));
  }
  get dimensions() {
    return this._renderer.value.dimensions;
  }
  _registerIntersectionObserver(e, i) {
    if ("IntersectionObserver" in e) {
      let s = new e.IntersectionObserver((r) => this._handleIntersectionChange(r[r.length - 1]), { threshold: 0 });
      s.observe(i), this._observerDisposable.value = ne(() => s.disconnect());
    }
  }
  _handleIntersectionChange(e) {
    this._isPaused = e.isIntersecting === void 0 ? e.intersectionRatio === 0 : !e.isIntersecting, !this._isPaused && !this._charSizeService.hasValidSize && this._charSizeService.measure(), !this._isPaused && this._needsFullRefresh && (this._pausedResizeTask.flush(), this.refreshRows(0, this._rowCount - 1), this._needsFullRefresh = !1);
  }
  refreshRows(e, i, s = !1) {
    if (this._isPaused) {
      this._needsFullRefresh = !0;
      return;
    }
    if (this._coreService.decPrivateModes.synchronizedOutput) {
      this._syncOutputHandler.bufferRows(e, i);
      return;
    }
    let r = this._syncOutputHandler.flush();
    r && (e = Math.min(e, r.start), i = Math.max(i, r.end)), s || (this._isNextRenderRedrawOnly = !1), this._renderDebouncer.refresh(e, i, this._rowCount);
  }
  _renderRows(e, i) {
    if (this._renderer.value) {
      if (this._coreService.decPrivateModes.synchronizedOutput) {
        this._syncOutputHandler.bufferRows(e, i);
        return;
      }
      e = Math.min(e, this._rowCount - 1), i = Math.min(i, this._rowCount - 1), this._renderer.value.renderRows(e, i), this._needsSelectionRefresh && (this._renderer.value.handleSelectionChanged(this._selectionState.start, this._selectionState.end, this._selectionState.columnSelectMode), this._needsSelectionRefresh = !1), this._isNextRenderRedrawOnly || this._onRenderedViewportChange.fire({ start: e, end: i }), this._onRender.fire({ start: e, end: i }), this._isNextRenderRedrawOnly = !0;
    }
  }
  resize(e, i) {
    this._rowCount = i, this._fireOnCanvasResize();
  }
  _handleOptionsChanged() {
    this._renderer.value && (this.refreshRows(0, this._rowCount - 1), this._fireOnCanvasResize());
  }
  _fireOnCanvasResize() {
    this._renderer.value && (this._renderer.value.dimensions.css.canvas.width === this._canvasWidth && this._renderer.value.dimensions.css.canvas.height === this._canvasHeight || this._onDimensionsChange.fire(this._renderer.value.dimensions));
  }
  hasRenderer() {
    return !!this._renderer.value;
  }
  setRenderer(e) {
    this._renderer.value = e, this._renderer.value && (this._renderer.value.onRequestRedraw((i) => this.refreshRows(i.start, i.end, !0)), this._needsSelectionRefresh = !0, this._fullRefresh());
  }
  addRefreshCallback(e) {
    return this._renderDebouncer.addRefreshCallback(e);
  }
  _fullRefresh() {
    this._isPaused ? this._needsFullRefresh = !0 : this.refreshRows(0, this._rowCount - 1);
  }
  clearTextureAtlas() {
    var e, i;
    this._renderer.value && ((i = (e = this._renderer.value).clearTextureAtlas) == null || i.call(e), this._fullRefresh());
  }
  handleDevicePixelRatioChange() {
    this._charSizeService.measure(), this._renderer.value && (this._renderer.value.handleDevicePixelRatioChange(), this.refreshRows(0, this._rowCount - 1));
  }
  handleResize(e, i) {
    this._renderer.value && (this._isPaused ? this._pausedResizeTask.set(() => {
      var s;
      return (s = this._renderer.value) == null ? void 0 : s.handleResize(e, i);
    }) : this._renderer.value.handleResize(e, i), this._fullRefresh());
  }
  handleCharSizeChanged() {
    var e;
    (e = this._renderer.value) == null || e.handleCharSizeChanged();
  }
  handleBlur() {
    var e;
    (e = this._renderer.value) == null || e.handleBlur();
  }
  handleFocus() {
    var e;
    (e = this._renderer.value) == null || e.handleFocus();
  }
  handleSelectionChanged(e, i, s) {
    var r;
    this._selectionState.start = e, this._selectionState.end = i, this._selectionState.columnSelectMode = s, (r = this._renderer.value) == null || r.handleSelectionChanged(e, i, s);
  }
  handleCursorMove() {
    var e;
    (e = this._renderer.value) == null || e.handleCursorMove();
  }
  clear() {
    var e;
    (e = this._renderer.value) == null || e.clear();
  }
};
sn = fe([$(2, Xe), $(3, Ks), $(4, di), $(5, as), $(6, je), $(7, Nt), $(8, Ri)], sn);
var bd = class {
  constructor(t, e, i) {
    this._coreBrowserService = t, this._coreService = e, this._onTimeout = i, this._start = 0, this._end = 0, this._isBuffering = !1;
  }
  bufferRows(t, e) {
    this._isBuffering ? (this._start = Math.min(this._start, t), this._end = Math.max(this._end, e)) : (this._start = t, this._end = e, this._isBuffering = !0), this._timeout === void 0 && (this._timeout = this._coreBrowserService.window.setTimeout(() => {
      this._timeout = void 0, this._coreService.decPrivateModes.synchronizedOutput = !1, this._onTimeout();
    }, 1e3));
  }
  flush() {
    if (this._timeout !== void 0 && (this._coreBrowserService.window.clearTimeout(this._timeout), this._timeout = void 0), !this._isBuffering) return;
    let t = { start: this._start, end: this._end };
    return this._isBuffering = !1, t;
  }
  dispose() {
    this._timeout !== void 0 && (this._coreBrowserService.window.clearTimeout(this._timeout), this._timeout = void 0);
  }
};
function yd(t, e, i, s) {
  let r = i.buffer.x, n = i.buffer.y;
  if (!i.buffer.hasScrollback) return Ld(r, n, t, e, i, s) + Ys(n, e, i, s) + Ed(r, n, t, e, i, s);
  let o;
  if (n === e) return o = r > t ? "D" : "C", ss(Math.abs(r - t), is(o, s));
  o = n > e ? "D" : "C";
  let a = Math.abs(n - e), l = kd(n > e ? t : r, i) + (a - 1) * i.cols + 1 + xd(n > e ? r : t);
  return ss(l, is(o, s));
}
function xd(t, e) {
  return t - 1;
}
function kd(t, e) {
  return e.cols - t;
}
function Ld(t, e, i, s, r, n) {
  return Ys(e, s, r, n).length === 0 ? "" : ss(mh(t, e, t, e - ci(e, r), !1, r).length, is("D", n));
}
function Ys(t, e, i, s) {
  let r = t - ci(t, i), n = e - ci(e, i), o = Math.abs(r - n) - Md(t, e, i);
  return ss(o, is(vh(t, e), s));
}
function Ed(t, e, i, s, r, n) {
  let o;
  Ys(e, s, r, n).length > 0 ? o = s - ci(s, r) : o = e;
  let a = s, l = Rd(t, e, i, s, r, n);
  return ss(mh(t, o, i, a, l === "C", r).length, is(l, n));
}
function Md(t, e, i) {
  var o;
  let s = 0, r = t - ci(t, i), n = e - ci(e, i);
  for (let a = 0; a < Math.abs(r - n); a++) {
    let l = vh(t, e) === "A" ? -1 : 1;
    (o = i.buffer.lines.get(r + l * a)) != null && o.isWrapped && s++;
  }
  return s;
}
function ci(t, e) {
  let i = 0, s = e.buffer.lines.get(t), r = s == null ? void 0 : s.isWrapped;
  for (; r && t >= 0 && t < e.rows; ) i++, s = e.buffer.lines.get(--t), r = s == null ? void 0 : s.isWrapped;
  return i;
}
function Rd(t, e, i, s, r, n) {
  let o;
  return Ys(i, s, r, n).length > 0 ? o = s - ci(s, r) : o = e, t < i && o <= s || t >= i && o < s ? "C" : "D";
}
function vh(t, e) {
  return t > e ? "A" : "B";
}
function mh(t, e, i, s, r, n) {
  let o = t, a = e, l = "";
  for (; (o !== i || a !== s) && a >= 0 && a < n.buffer.lines.length; ) o += r ? 1 : -1, r && o > n.cols - 1 ? (l += n.buffer.translateBufferLineToString(a, !1, t, o), o = 0, t = 0, a++) : !r && o < 0 && (l += n.buffer.translateBufferLineToString(a, !1, 0, t + 1), o = n.cols - 1, t = o, a--);
  return l + n.buffer.translateBufferLineToString(a, !1, t, o);
}
function is(t, e) {
  let i = e ? "O" : "[";
  return M.ESC + i + t;
}
function ss(t, e) {
  t = Math.floor(t);
  let i = "";
  for (let s = 0; s < t; s++) i += e;
  return i;
}
var Bd = class {
  constructor(t) {
    this._bufferService = t, this.isSelectAllActive = !1, this.selectionStartLength = 0;
  }
  clearSelection() {
    this.selectionStart = void 0, this.selectionEnd = void 0, this.isSelectAllActive = !1, this.selectionStartLength = 0;
  }
  get finalSelectionStart() {
    return this.isSelectAllActive ? [0, 0] : !this.selectionEnd || !this.selectionStart ? this.selectionStart : this.areSelectionValuesReversed() ? this.selectionEnd : this.selectionStart;
  }
  get finalSelectionEnd() {
    if (this.isSelectAllActive) return [this._bufferService.cols, this._bufferService.buffer.ybase + this._bufferService.rows - 1];
    if (this.selectionStart) {
      if (!this.selectionEnd || this.areSelectionValuesReversed()) {
        let t = this.selectionStart[0] + this.selectionStartLength;
        return t > this._bufferService.cols ? t % this._bufferService.cols === 0 ? [this._bufferService.cols, this.selectionStart[1] + Math.floor(t / this._bufferService.cols) - 1] : [t % this._bufferService.cols, this.selectionStart[1] + Math.floor(t / this._bufferService.cols)] : [t, this.selectionStart[1]];
      }
      if (this.selectionStartLength && this.selectionEnd[1] === this.selectionStart[1]) {
        let t = this.selectionStart[0] + this.selectionStartLength;
        return t > this._bufferService.cols ? [t % this._bufferService.cols, this.selectionStart[1] + Math.floor(t / this._bufferService.cols)] : [Math.max(t, this.selectionEnd[0]), this.selectionEnd[1]];
      }
      return this.selectionEnd;
    }
  }
  areSelectionValuesReversed() {
    let t = this.selectionStart, e = this.selectionEnd;
    return !t || !e ? !1 : t[1] > e[1] || t[1] === e[1] && t[0] > e[0];
  }
  handleTrim(t) {
    return this.selectionStart && (this.selectionStart[1] -= t), this.selectionEnd && (this.selectionEnd[1] -= t), this.selectionEnd && this.selectionEnd[1] < 0 ? (this.clearSelection(), !0) : (this.selectionStart && this.selectionStart[1] < 0 && (this.selectionStart[1] = 0), !1);
  }
};
function yo(t, e) {
  if (t.start.y > t.end.y) throw new Error(`Buffer range end (${t.end.x}, ${t.end.y}) cannot be before start (${t.start.x}, ${t.start.y})`);
  return e * (t.end.y - t.start.y) + (t.end.x - t.start.x + 1);
}
var ar = 50, Dd = 15, Td = 50, Ad = 500, Pd = " ", Od = new RegExp(Pd, "g"), rn = class extends K {
  constructor(e, i, s, r, n, o, a, l, h) {
    super(), this._element = e, this._screenElement = i, this._linkifier = s, this._bufferService = r, this._coreService = n, this._mouseService = o, this._optionsService = a, this._renderService = l, this._coreBrowserService = h, this._dragScrollAmount = 0, this._enabled = !0, this._workCell = new _t(), this._mouseDownTimeStamp = 0, this._oldHasSelection = !1, this._oldSelectionStart = void 0, this._oldSelectionEnd = void 0, this._onLinuxMouseSelection = this._register(new O()), this.onLinuxMouseSelection = this._onLinuxMouseSelection.event, this._onRedrawRequest = this._register(new O()), this.onRequestRedraw = this._onRedrawRequest.event, this._onSelectionChange = this._register(new O()), this.onSelectionChange = this._onSelectionChange.event, this._onRequestScrollLines = this._register(new O()), this.onRequestScrollLines = this._onRequestScrollLines.event, this._mouseMoveListener = (c) => this._handleMouseMove(c), this._mouseUpListener = (c) => this._handleMouseUp(c), this._coreService.onUserInput(() => {
      this.hasSelection && this.clearSelection();
    }), this._trimListener = this._bufferService.buffer.lines.onTrim((c) => this._handleTrim(c)), this._register(this._bufferService.buffers.onBufferActivate((c) => this._handleBufferActivate(c))), this.enable(), this._model = new Bd(this._bufferService), this._activeSelectionMode = 0, this._register(ne(() => {
      this._removeMouseDownListeners();
    })), this._register(this._bufferService.onResize((c) => {
      c.rowsChanged && this.clearSelection();
    }));
  }
  reset() {
    this.clearSelection();
  }
  disable() {
    this.clearSelection(), this._enabled = !1;
  }
  enable() {
    this._enabled = !0;
  }
  get selectionStart() {
    return this._model.finalSelectionStart;
  }
  get selectionEnd() {
    return this._model.finalSelectionEnd;
  }
  get hasSelection() {
    let e = this._model.finalSelectionStart, i = this._model.finalSelectionEnd;
    return !e || !i ? !1 : e[0] !== i[0] || e[1] !== i[1];
  }
  get selectionText() {
    let e = this._model.finalSelectionStart, i = this._model.finalSelectionEnd;
    if (!e || !i) return "";
    let s = this._bufferService.buffer, r = [];
    if (this._activeSelectionMode === 3) {
      if (e[0] === i[0]) return "";
      let n = e[0] < i[0] ? e[0] : i[0], o = e[0] < i[0] ? i[0] : e[0];
      for (let a = e[1]; a <= i[1]; a++) {
        let l = s.translateBufferLineToString(a, !0, n, o);
        r.push(l);
      }
    } else {
      let n = e[1] === i[1] ? i[0] : void 0;
      r.push(s.translateBufferLineToString(e[1], !0, e[0], n));
      for (let o = e[1] + 1; o <= i[1] - 1; o++) {
        let a = s.lines.get(o), l = s.translateBufferLineToString(o, !0);
        a != null && a.isWrapped ? r[r.length - 1] += l : r.push(l);
      }
      if (e[1] !== i[1]) {
        let o = s.lines.get(i[1]), a = s.translateBufferLineToString(i[1], !0, 0, i[0]);
        o && o.isWrapped ? r[r.length - 1] += a : r.push(a);
      }
    }
    return r.map((n) => n.replace(Od, " ")).join(fh ? `\r
` : `
`);
  }
  clearSelection() {
    this._model.clearSelection(), this._removeMouseDownListeners(), this.refresh(), this._onSelectionChange.fire();
  }
  refresh(e) {
    this._refreshAnimationFrame || (this._refreshAnimationFrame = this._coreBrowserService.window.requestAnimationFrame(() => this._refresh())), An && e && this.selectionText.length && this._onLinuxMouseSelection.fire(this.selectionText);
  }
  _refresh() {
    this._refreshAnimationFrame = void 0, this._onRedrawRequest.fire({ start: this._model.finalSelectionStart, end: this._model.finalSelectionEnd, columnSelectMode: this._activeSelectionMode === 3 });
  }
  _isClickInSelection(e) {
    let i = this._getMouseBufferCoords(e), s = this._model.finalSelectionStart, r = this._model.finalSelectionEnd;
    return !s || !r || !i ? !1 : this._areCoordsInSelection(i, s, r);
  }
  isCellInSelection(e, i) {
    let s = this._model.finalSelectionStart, r = this._model.finalSelectionEnd;
    return !s || !r ? !1 : this._areCoordsInSelection([e, i], s, r);
  }
  _areCoordsInSelection(e, i, s) {
    return e[1] > i[1] && e[1] < s[1] || i[1] === s[1] && e[1] === i[1] && e[0] >= i[0] && e[0] < s[0] || i[1] < s[1] && e[1] === s[1] && e[0] < s[0] || i[1] < s[1] && e[1] === i[1] && e[0] >= i[0];
  }
  _selectWordAtCursor(e, i) {
    var n, o;
    let s = (o = (n = this._linkifier.currentLink) == null ? void 0 : n.link) == null ? void 0 : o.range;
    if (s) return this._model.selectionStart = [s.start.x - 1, s.start.y - 1], this._model.selectionStartLength = yo(s, this._bufferService.cols), this._model.selectionEnd = void 0, !0;
    let r = this._getMouseBufferCoords(e);
    return r ? (this._selectWordAt(r, i), this._model.selectionEnd = void 0, !0) : !1;
  }
  selectAll() {
    this._model.isSelectAllActive = !0, this.refresh(), this._onSelectionChange.fire();
  }
  selectLines(e, i) {
    this._model.clearSelection(), e = Math.max(e, 0), i = Math.min(i, this._bufferService.buffer.lines.length - 1), this._model.selectionStart = [0, e], this._model.selectionEnd = [this._bufferService.cols, i], this.refresh(), this._onSelectionChange.fire();
  }
  _handleTrim(e) {
    this._model.handleTrim(e) && this.refresh();
  }
  _getMouseBufferCoords(e) {
    let i = this._mouseService.getCoords(e, this._screenElement, this._bufferService.cols, this._bufferService.rows, !0);
    if (i) return i[0]--, i[1]--, i[1] += this._bufferService.buffer.ydisp, i;
  }
  _getMouseEventScrollAmount(e) {
    let i = Tn(this._coreBrowserService.window, e, this._screenElement)[1], s = this._renderService.dimensions.css.canvas.height;
    return i >= 0 && i <= s ? 0 : (i > s && (i -= s), i = Math.min(Math.max(i, -ar), ar), i /= ar, i / Math.abs(i) + Math.round(i * (Dd - 1)));
  }
  shouldForceSelection(e) {
    return Ns ? e.altKey && this._optionsService.rawOptions.macOptionClickForcesSelection : e.shiftKey;
  }
  handleMouseDown(e) {
    if (this._mouseDownTimeStamp = e.timeStamp, !(e.button === 2 && this.hasSelection) && e.button === 0) {
      if (!this._enabled) {
        if (!this.shouldForceSelection(e)) return;
        e.stopPropagation();
      }
      e.preventDefault(), this._dragScrollAmount = 0, this._enabled && e.shiftKey ? this._handleIncrementalClick(e) : e.detail === 1 ? this._handleSingleClick(e) : e.detail === 2 ? this._handleDoubleClick(e) : e.detail === 3 && this._handleTripleClick(e), this._addMouseDownListeners(), this.refresh(!0);
    }
  }
  _addMouseDownListeners() {
    this._screenElement.ownerDocument && (this._screenElement.ownerDocument.addEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.addEventListener("mouseup", this._mouseUpListener)), this._dragScrollIntervalTimer = this._coreBrowserService.window.setInterval(() => this._dragScroll(), Td);
  }
  _removeMouseDownListeners() {
    this._screenElement.ownerDocument && (this._screenElement.ownerDocument.removeEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.removeEventListener("mouseup", this._mouseUpListener)), this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer), this._dragScrollIntervalTimer = void 0;
  }
  _handleIncrementalClick(e) {
    this._model.selectionStart && (this._model.selectionEnd = this._getMouseBufferCoords(e));
  }
  _handleSingleClick(e) {
    if (this._model.selectionStartLength = 0, this._model.isSelectAllActive = !1, this._activeSelectionMode = this.shouldColumnSelect(e) ? 3 : 0, this._model.selectionStart = this._getMouseBufferCoords(e), !this._model.selectionStart) return;
    this._model.selectionEnd = void 0;
    let i = this._bufferService.buffer.lines.get(this._model.selectionStart[1]);
    i && i.length !== this._model.selectionStart[0] && i.hasWidth(this._model.selectionStart[0]) === 0 && this._model.selectionStart[0]++;
  }
  _handleDoubleClick(e) {
    this._selectWordAtCursor(e, !0) && (this._activeSelectionMode = 1);
  }
  _handleTripleClick(e) {
    let i = this._getMouseBufferCoords(e);
    i && (this._activeSelectionMode = 2, this._selectLineAt(i[1]));
  }
  shouldColumnSelect(e) {
    return e.altKey && !(Ns && this._optionsService.rawOptions.macOptionClickForcesSelection);
  }
  _handleMouseMove(e) {
    if (e.stopImmediatePropagation(), !this._model.selectionStart) return;
    let i = this._model.selectionEnd ? [this._model.selectionEnd[0], this._model.selectionEnd[1]] : null;
    if (this._model.selectionEnd = this._getMouseBufferCoords(e), !this._model.selectionEnd) {
      this.refresh(!0);
      return;
    }
    this._activeSelectionMode === 2 ? this._model.selectionEnd[1] < this._model.selectionStart[1] ? this._model.selectionEnd[0] = 0 : this._model.selectionEnd[0] = this._bufferService.cols : this._activeSelectionMode === 1 && this._selectToWordAt(this._model.selectionEnd), this._dragScrollAmount = this._getMouseEventScrollAmount(e), this._activeSelectionMode !== 3 && (this._dragScrollAmount > 0 ? this._model.selectionEnd[0] = this._bufferService.cols : this._dragScrollAmount < 0 && (this._model.selectionEnd[0] = 0));
    let s = this._bufferService.buffer;
    if (this._model.selectionEnd[1] < s.lines.length) {
      let r = s.lines.get(this._model.selectionEnd[1]);
      r && r.hasWidth(this._model.selectionEnd[0]) === 0 && this._model.selectionEnd[0] < this._bufferService.cols && this._model.selectionEnd[0]++;
    }
    (!i || i[0] !== this._model.selectionEnd[0] || i[1] !== this._model.selectionEnd[1]) && this.refresh(!0);
  }
  _dragScroll() {
    if (!(!this._model.selectionEnd || !this._model.selectionStart) && this._dragScrollAmount) {
      this._onRequestScrollLines.fire({ amount: this._dragScrollAmount, suppressScrollEvent: !1 });
      let e = this._bufferService.buffer;
      this._dragScrollAmount > 0 ? (this._activeSelectionMode !== 3 && (this._model.selectionEnd[0] = this._bufferService.cols), this._model.selectionEnd[1] = Math.min(e.ydisp + this._bufferService.rows, e.lines.length - 1)) : (this._activeSelectionMode !== 3 && (this._model.selectionEnd[0] = 0), this._model.selectionEnd[1] = e.ydisp), this.refresh();
    }
  }
  _handleMouseUp(e) {
    let i = e.timeStamp - this._mouseDownTimeStamp;
    if (this._removeMouseDownListeners(), this.selectionText.length <= 1 && i < Ad && e.altKey && this._optionsService.rawOptions.altClickMovesCursor) {
      if (this._bufferService.buffer.ybase === this._bufferService.buffer.ydisp) {
        let s = this._mouseService.getCoords(e, this._element, this._bufferService.cols, this._bufferService.rows, !1);
        if (s && s[0] !== void 0 && s[1] !== void 0) {
          let r = yd(s[0] - 1, s[1] - 1, this._bufferService, this._coreService.decPrivateModes.applicationCursorKeys);
          this._coreService.triggerDataEvent(r, !0);
        }
      }
    } else this._fireEventIfSelectionChanged();
  }
  _fireEventIfSelectionChanged() {
    let e = this._model.finalSelectionStart, i = this._model.finalSelectionEnd, s = !!e && !!i && (e[0] !== i[0] || e[1] !== i[1]);
    if (!s) {
      this._oldHasSelection && this._fireOnSelectionChange(e, i, s);
      return;
    }
    !e || !i || (!this._oldSelectionStart || !this._oldSelectionEnd || e[0] !== this._oldSelectionStart[0] || e[1] !== this._oldSelectionStart[1] || i[0] !== this._oldSelectionEnd[0] || i[1] !== this._oldSelectionEnd[1]) && this._fireOnSelectionChange(e, i, s);
  }
  _fireOnSelectionChange(e, i, s) {
    this._oldSelectionStart = e, this._oldSelectionEnd = i, this._oldHasSelection = s, this._onSelectionChange.fire();
  }
  _handleBufferActivate(e) {
    this.clearSelection(), this._trimListener.dispose(), this._trimListener = e.activeBuffer.lines.onTrim((i) => this._handleTrim(i));
  }
  _convertViewportColToCharacterIndex(e, i) {
    let s = i;
    for (let r = 0; i >= r; r++) {
      let n = e.loadCell(r, this._workCell).getChars().length;
      this._workCell.getWidth() === 0 ? s-- : n > 1 && i !== r && (s += n - 1);
    }
    return s;
  }
  setSelection(e, i, s) {
    this._model.clearSelection(), this._removeMouseDownListeners(), this._model.selectionStart = [e, i], this._model.selectionStartLength = s, this.refresh(), this._fireEventIfSelectionChanged();
  }
  rightClickSelect(e) {
    this._isClickInSelection(e) || (this._selectWordAtCursor(e, !1) && this.refresh(!0), this._fireEventIfSelectionChanged());
  }
  _getWordAt(e, i, s = !0, r = !0) {
    if (e[0] >= this._bufferService.cols) return;
    let n = this._bufferService.buffer, o = n.lines.get(e[1]);
    if (!o) return;
    let a = n.translateBufferLineToString(e[1], !1), l = this._convertViewportColToCharacterIndex(o, e[0]), h = l, c = e[0] - l, d = 0, u = 0, g = 0, f = 0;
    if (a.charAt(l) === " ") {
      for (; l > 0 && a.charAt(l - 1) === " "; ) l--;
      for (; h < a.length && a.charAt(h + 1) === " "; ) h++;
    } else {
      let T = e[0], A = e[0];
      o.getWidth(T) === 0 && (d++, T--), o.getWidth(A) === 2 && (u++, A++);
      let P = o.getString(A).length;
      for (P > 1 && (f += P - 1, h += P - 1); T > 0 && l > 0 && !this._isCharWordSeparator(o.loadCell(T - 1, this._workCell)); ) {
        o.loadCell(T - 1, this._workCell);
        let w = this._workCell.getChars().length;
        this._workCell.getWidth() === 0 ? (d++, T--) : w > 1 && (g += w - 1, l -= w - 1), l--, T--;
      }
      for (; A < o.length && h + 1 < a.length && !this._isCharWordSeparator(o.loadCell(A + 1, this._workCell)); ) {
        o.loadCell(A + 1, this._workCell);
        let w = this._workCell.getChars().length;
        this._workCell.getWidth() === 2 ? (u++, A++) : w > 1 && (f += w - 1, h += w - 1), h++, A++;
      }
    }
    h++;
    let b = l + c - d + g, E = Math.min(this._bufferService.cols, h - l + d + u - g - f);
    if (!(!i && a.slice(l, h).trim() === "")) {
      if (s && b === 0 && o.getCodePoint(0) !== 32) {
        let T = n.lines.get(e[1] - 1);
        if (T && o.isWrapped && T.getCodePoint(this._bufferService.cols - 1) !== 32) {
          let A = this._getWordAt([this._bufferService.cols - 1, e[1] - 1], !1, !0, !1);
          if (A) {
            let P = this._bufferService.cols - A.start;
            b -= P, E += P;
          }
        }
      }
      if (r && b + E === this._bufferService.cols && o.getCodePoint(this._bufferService.cols - 1) !== 32) {
        let T = n.lines.get(e[1] + 1);
        if (T != null && T.isWrapped && T.getCodePoint(0) !== 32) {
          let A = this._getWordAt([0, e[1] + 1], !1, !1, !0);
          A && (E += A.length);
        }
      }
      return { start: b, length: E };
    }
  }
  _selectWordAt(e, i) {
    let s = this._getWordAt(e, i);
    if (s) {
      for (; s.start < 0; ) s.start += this._bufferService.cols, e[1]--;
      this._model.selectionStart = [s.start, e[1]], this._model.selectionStartLength = s.length;
    }
  }
  _selectToWordAt(e) {
    let i = this._getWordAt(e, !0);
    if (i) {
      let s = e[1];
      for (; i.start < 0; ) i.start += this._bufferService.cols, s--;
      if (!this._model.areSelectionValuesReversed()) for (; i.start + i.length > this._bufferService.cols; ) i.length -= this._bufferService.cols, s++;
      this._model.selectionEnd = [this._model.areSelectionValuesReversed() ? i.start : i.start + i.length, s];
    }
  }
  _isCharWordSeparator(e) {
    return e.getWidth() === 0 ? !1 : this._optionsService.rawOptions.wordSeparator.indexOf(e.getChars()) >= 0;
  }
  _selectLineAt(e) {
    let i = this._bufferService.buffer.getWrappedRangeForLine(e), s = { start: { x: 0, y: i.first }, end: { x: this._bufferService.cols - 1, y: i.last } };
    this._model.selectionStart = [0, i.first], this._model.selectionEnd = void 0, this._model.selectionStartLength = yo(s, this._bufferService.cols);
  }
};
rn = fe([$(3, je), $(4, di), $(5, kn), $(6, Xe), $(7, Wt), $(8, Nt)], rn);
var xo = class {
  constructor() {
    this._data = {};
  }
  set(e, i, s) {
    this._data[e] || (this._data[e] = {}), this._data[e][i] = s;
  }
  get(e, i) {
    return this._data[e] ? this._data[e][i] : void 0;
  }
  clear() {
    this._data = {};
  }
}, ko = class {
  constructor() {
    this._color = new xo(), this._css = new xo();
  }
  setCss(e, i, s) {
    this._css.set(e, i, s);
  }
  getCss(e, i) {
    return this._css.get(e, i);
  }
  setColor(e, i, s) {
    this._color.set(e, i, s);
  }
  getColor(e, i) {
    return this._color.get(e, i);
  }
  clear() {
    this._color.clear(), this._css.clear();
  }
}, be = Object.freeze((() => {
  let t = [ae.toColor("#2e3436"), ae.toColor("#cc0000"), ae.toColor("#4e9a06"), ae.toColor("#c4a000"), ae.toColor("#3465a4"), ae.toColor("#75507b"), ae.toColor("#06989a"), ae.toColor("#d3d7cf"), ae.toColor("#555753"), ae.toColor("#ef2929"), ae.toColor("#8ae234"), ae.toColor("#fce94f"), ae.toColor("#729fcf"), ae.toColor("#ad7fa8"), ae.toColor("#34e2e2"), ae.toColor("#eeeeec")], e = [0, 95, 135, 175, 215, 255];
  for (let i = 0; i < 216; i++) {
    let s = e[i / 36 % 6 | 0], r = e[i / 6 % 6 | 0], n = e[i % 6];
    t.push({ css: we.toCss(s, r, n), rgba: we.toRgba(s, r, n) });
  }
  for (let i = 0; i < 24; i++) {
    let s = 8 + i * 10;
    t.push({ css: we.toCss(s, s, s), rgba: we.toRgba(s, s, s) });
  }
  return t;
})()), ti = ae.toColor("#ffffff"), ji = ae.toColor("#000000"), Lo = ae.toColor("#ffffff"), Eo = ji, Wi = { css: "rgba(255, 255, 255, 0.3)", rgba: 4294967117 }, Id = ti, nn = class extends K {
  constructor(e) {
    super(), this._optionsService = e, this._contrastCache = new ko(), this._halfContrastCache = new ko(), this._onChangeColors = this._register(new O()), this.onChangeColors = this._onChangeColors.event, this._colors = { foreground: ti, background: ji, cursor: Lo, cursorAccent: Eo, selectionForeground: void 0, selectionBackgroundTransparent: Wi, selectionBackgroundOpaque: se.blend(ji, Wi), selectionInactiveBackgroundTransparent: Wi, selectionInactiveBackgroundOpaque: se.blend(ji, Wi), scrollbarSliderBackground: se.opacity(ti, 0.2), scrollbarSliderHoverBackground: se.opacity(ti, 0.4), scrollbarSliderActiveBackground: se.opacity(ti, 0.5), overviewRulerBorder: ti, ansi: be.slice(), contrastCache: this._contrastCache, halfContrastCache: this._halfContrastCache }, this._updateRestoreColors(), this._setTheme(this._optionsService.rawOptions.theme), this._register(this._optionsService.onSpecificOptionChange("minimumContrastRatio", () => this._contrastCache.clear())), this._register(this._optionsService.onSpecificOptionChange("theme", () => this._setTheme(this._optionsService.rawOptions.theme)));
  }
  get colors() {
    return this._colors;
  }
  _setTheme(e = {}) {
    let i = this._colors;
    if (i.foreground = te(e.foreground, ti), i.background = te(e.background, ji), i.cursor = se.blend(i.background, te(e.cursor, Lo)), i.cursorAccent = se.blend(i.background, te(e.cursorAccent, Eo)), i.selectionBackgroundTransparent = te(e.selectionBackground, Wi), i.selectionBackgroundOpaque = se.blend(i.background, i.selectionBackgroundTransparent), i.selectionInactiveBackgroundTransparent = te(e.selectionInactiveBackground, i.selectionBackgroundTransparent), i.selectionInactiveBackgroundOpaque = se.blend(i.background, i.selectionInactiveBackgroundTransparent), i.selectionForeground = e.selectionForeground ? te(e.selectionForeground, wo) : void 0, i.selectionForeground === wo && (i.selectionForeground = void 0), se.isOpaque(i.selectionBackgroundTransparent) && (i.selectionBackgroundTransparent = se.opacity(i.selectionBackgroundTransparent, 0.3)), se.isOpaque(i.selectionInactiveBackgroundTransparent) && (i.selectionInactiveBackgroundTransparent = se.opacity(i.selectionInactiveBackgroundTransparent, 0.3)), i.scrollbarSliderBackground = te(e.scrollbarSliderBackground, se.opacity(i.foreground, 0.2)), i.scrollbarSliderHoverBackground = te(e.scrollbarSliderHoverBackground, se.opacity(i.foreground, 0.4)), i.scrollbarSliderActiveBackground = te(e.scrollbarSliderActiveBackground, se.opacity(i.foreground, 0.5)), i.overviewRulerBorder = te(e.overviewRulerBorder, Id), i.ansi = be.slice(), i.ansi[0] = te(e.black, be[0]), i.ansi[1] = te(e.red, be[1]), i.ansi[2] = te(e.green, be[2]), i.ansi[3] = te(e.yellow, be[3]), i.ansi[4] = te(e.blue, be[4]), i.ansi[5] = te(e.magenta, be[5]), i.ansi[6] = te(e.cyan, be[6]), i.ansi[7] = te(e.white, be[7]), i.ansi[8] = te(e.brightBlack, be[8]), i.ansi[9] = te(e.brightRed, be[9]), i.ansi[10] = te(e.brightGreen, be[10]), i.ansi[11] = te(e.brightYellow, be[11]), i.ansi[12] = te(e.brightBlue, be[12]), i.ansi[13] = te(e.brightMagenta, be[13]), i.ansi[14] = te(e.brightCyan, be[14]), i.ansi[15] = te(e.brightWhite, be[15]), e.extendedAnsi) {
      let s = Math.min(i.ansi.length - 16, e.extendedAnsi.length);
      for (let r = 0; r < s; r++) i.ansi[r + 16] = te(e.extendedAnsi[r], be[r + 16]);
    }
    this._contrastCache.clear(), this._halfContrastCache.clear(), this._updateRestoreColors(), this._onChangeColors.fire(this.colors);
  }
  restoreColor(e) {
    this._restoreColor(e), this._onChangeColors.fire(this.colors);
  }
  _restoreColor(e) {
    if (e === void 0) {
      for (let i = 0; i < this._restoreColors.ansi.length; ++i) this._colors.ansi[i] = this._restoreColors.ansi[i];
      return;
    }
    switch (e) {
      case 256:
        this._colors.foreground = this._restoreColors.foreground;
        break;
      case 257:
        this._colors.background = this._restoreColors.background;
        break;
      case 258:
        this._colors.cursor = this._restoreColors.cursor;
        break;
      default:
        this._colors.ansi[e] = this._restoreColors.ansi[e];
    }
  }
  modifyColors(e) {
    e(this._colors), this._onChangeColors.fire(this.colors);
  }
  _updateRestoreColors() {
    this._restoreColors = { foreground: this._colors.foreground, background: this._colors.background, cursor: this._colors.cursor, ansi: this._colors.ansi.slice() };
  }
};
nn = fe([$(0, Xe)], nn);
function te(t, e) {
  if (t !== void 0) try {
    return ae.toColor(t);
  } catch {
  }
  return e;
}
var $d = class {
  constructor(...e) {
    this._entries = /* @__PURE__ */ new Map();
    for (let [i, s] of e) this.set(i, s);
  }
  set(e, i) {
    let s = this._entries.get(e);
    return this._entries.set(e, i), s;
  }
  forEach(e) {
    for (let [i, s] of this._entries.entries()) e(i, s);
  }
  has(e) {
    return this._entries.has(e);
  }
  get(e) {
    return this._entries.get(e);
  }
}, Fd = class {
  constructor() {
    this._services = new $d(), this._services.set(xn, this);
  }
  setService(t, e) {
    this._services.set(t, e);
  }
  getService(t) {
    return this._services.get(t);
  }
  createInstance(t, ...e) {
    let i = Dl(t).sort((n, o) => n.index - o.index), s = [];
    for (let n of i) {
      let o = this._services.get(n.id);
      if (!o) throw new Error(`[createInstance] ${t.name} depends on UNKNOWN service ${n.id._id}.`);
      s.push(o);
    }
    let r = i.length > 0 ? i[0].index : e.length;
    if (e.length !== r) throw new Error(`[createInstance] First service dependency of ${t.name} at position ${r + 1} conflicts with ${e.length} static arguments`);
    return new t(...e, ...s);
  }
}, Nd = { trace: 0, debug: 1, info: 2, warn: 3, error: 4, off: 5 }, Wd = "xterm.js: ", on = class extends K {
  constructor(e) {
    super(), this._optionsService = e, this._logLevel = 5, this._updateLogLevel(), this._register(this._optionsService.onSpecificOptionChange("logLevel", () => this._updateLogLevel()));
  }
  get logLevel() {
    return this._logLevel;
  }
  _updateLogLevel() {
    this._logLevel = Nd[this._optionsService.rawOptions.logLevel];
  }
  _evalLazyOptionalParams(e) {
    for (let i = 0; i < e.length; i++) typeof e[i] == "function" && (e[i] = e[i]());
  }
  _log(e, i, s) {
    this._evalLazyOptionalParams(s), e.call(console, (this._optionsService.options.logger ? "" : Wd) + i, ...s);
  }
  trace(e, ...i) {
    var s;
    this._logLevel <= 0 && this._log(((s = this._optionsService.options.logger) == null ? void 0 : s.trace.bind(this._optionsService.options.logger)) ?? console.log, e, i);
  }
  debug(e, ...i) {
    var s;
    this._logLevel <= 1 && this._log(((s = this._optionsService.options.logger) == null ? void 0 : s.debug.bind(this._optionsService.options.logger)) ?? console.log, e, i);
  }
  info(e, ...i) {
    var s;
    this._logLevel <= 2 && this._log(((s = this._optionsService.options.logger) == null ? void 0 : s.info.bind(this._optionsService.options.logger)) ?? console.info, e, i);
  }
  warn(e, ...i) {
    var s;
    this._logLevel <= 3 && this._log(((s = this._optionsService.options.logger) == null ? void 0 : s.warn.bind(this._optionsService.options.logger)) ?? console.warn, e, i);
  }
  error(e, ...i) {
    var s;
    this._logLevel <= 4 && this._log(((s = this._optionsService.options.logger) == null ? void 0 : s.error.bind(this._optionsService.options.logger)) ?? console.error, e, i);
  }
};
on = fe([$(0, Xe)], on);
var Mo = class extends K {
  constructor(e) {
    super(), this._maxLength = e, this.onDeleteEmitter = this._register(new O()), this.onDelete = this.onDeleteEmitter.event, this.onInsertEmitter = this._register(new O()), this.onInsert = this.onInsertEmitter.event, this.onTrimEmitter = this._register(new O()), this.onTrim = this.onTrimEmitter.event, this._array = new Array(this._maxLength), this._startIndex = 0, this._length = 0;
  }
  get maxLength() {
    return this._maxLength;
  }
  set maxLength(e) {
    if (this._maxLength === e) return;
    let i = new Array(e);
    for (let s = 0; s < Math.min(e, this.length); s++) i[s] = this._array[this._getCyclicIndex(s)];
    this._array = i, this._maxLength = e, this._startIndex = 0;
  }
  get length() {
    return this._length;
  }
  set length(e) {
    if (e > this._length) for (let i = this._length; i < e; i++) this._array[i] = void 0;
    this._length = e;
  }
  get(e) {
    return this._array[this._getCyclicIndex(e)];
  }
  set(e, i) {
    this._array[this._getCyclicIndex(e)] = i;
  }
  push(e) {
    this._array[this._getCyclicIndex(this._length)] = e, this._length === this._maxLength ? (this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1)) : this._length++;
  }
  recycle() {
    if (this._length !== this._maxLength) throw new Error("Can only recycle when the buffer is full");
    return this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1), this._array[this._getCyclicIndex(this._length - 1)];
  }
  get isFull() {
    return this._length === this._maxLength;
  }
  pop() {
    return this._array[this._getCyclicIndex(this._length-- - 1)];
  }
  splice(e, i, ...s) {
    if (i) {
      for (let r = e; r < this._length - i; r++) this._array[this._getCyclicIndex(r)] = this._array[this._getCyclicIndex(r + i)];
      this._length -= i, this.onDeleteEmitter.fire({ index: e, amount: i });
    }
    for (let r = this._length - 1; r >= e; r--) this._array[this._getCyclicIndex(r + s.length)] = this._array[this._getCyclicIndex(r)];
    for (let r = 0; r < s.length; r++) this._array[this._getCyclicIndex(e + r)] = s[r];
    if (s.length && this.onInsertEmitter.fire({ index: e, amount: s.length }), this._length + s.length > this._maxLength) {
      let r = this._length + s.length - this._maxLength;
      this._startIndex += r, this._length = this._maxLength, this.onTrimEmitter.fire(r);
    } else this._length += s.length;
  }
  trimStart(e) {
    e > this._length && (e = this._length), this._startIndex += e, this._length -= e, this.onTrimEmitter.fire(e);
  }
  shiftElements(e, i, s) {
    if (!(i <= 0)) {
      if (e < 0 || e >= this._length) throw new Error("start argument out of range");
      if (e + s < 0) throw new Error("Cannot shift elements in list beyond index 0");
      if (s > 0) {
        for (let n = i - 1; n >= 0; n--) this.set(e + n + s, this.get(e + n));
        let r = e + i + s - this._length;
        if (r > 0) for (this._length += r; this._length > this._maxLength; ) this._length--, this._startIndex++, this.onTrimEmitter.fire(1);
      } else for (let r = 0; r < i; r++) this.set(e + r + s, this.get(e + r));
    }
  }
  _getCyclicIndex(e) {
    return (this._startIndex + e) % this._maxLength;
  }
}, q = 3, me = Object.freeze(new os()), Ss = 0, hr = 2, Xi = class Sh {
  constructor(e, i, s = !1) {
    this.isWrapped = s, this._combined = {}, this._extendedAttrs = {}, this._data = new Uint32Array(e * q);
    let r = i || _t.fromCharData([0, Fa, 1, 0]);
    for (let n = 0; n < e; ++n) this.setCell(n, r);
    this.length = e;
  }
  get(e) {
    let i = this._data[e * q + 0], s = i & 2097151;
    return [this._data[e * q + 1], i & 2097152 ? this._combined[e] : s ? jt(s) : "", i >> 22, i & 2097152 ? this._combined[e].charCodeAt(this._combined[e].length - 1) : s];
  }
  set(e, i) {
    this._data[e * q + 1] = i[0], i[1].length > 1 ? (this._combined[e] = i[1], this._data[e * q + 0] = e | 2097152 | i[2] << 22) : this._data[e * q + 0] = i[1].charCodeAt(0) | i[2] << 22;
  }
  getWidth(e) {
    return this._data[e * q + 0] >> 22;
  }
  hasWidth(e) {
    return this._data[e * q + 0] & 12582912;
  }
  getFg(e) {
    return this._data[e * q + 1];
  }
  getBg(e) {
    return this._data[e * q + 2];
  }
  hasContent(e) {
    return this._data[e * q + 0] & 4194303;
  }
  getCodePoint(e) {
    let i = this._data[e * q + 0];
    return i & 2097152 ? this._combined[e].charCodeAt(this._combined[e].length - 1) : i & 2097151;
  }
  isCombined(e) {
    return this._data[e * q + 0] & 2097152;
  }
  getString(e) {
    let i = this._data[e * q + 0];
    return i & 2097152 ? this._combined[e] : i & 2097151 ? jt(i & 2097151) : "";
  }
  isProtected(e) {
    return this._data[e * q + 2] & 536870912;
  }
  loadCell(e, i) {
    return Ss = e * q, i.content = this._data[Ss + 0], i.fg = this._data[Ss + 1], i.bg = this._data[Ss + 2], i.content & 2097152 && (i.combinedData = this._combined[e]), i.bg & 268435456 && (i.extended = this._extendedAttrs[e]), i;
  }
  setCell(e, i) {
    i.content & 2097152 && (this._combined[e] = i.combinedData), i.bg & 268435456 && (this._extendedAttrs[e] = i.extended), this._data[e * q + 0] = i.content, this._data[e * q + 1] = i.fg, this._data[e * q + 2] = i.bg;
  }
  setCellFromCodepoint(e, i, s, r) {
    r.bg & 268435456 && (this._extendedAttrs[e] = r.extended), this._data[e * q + 0] = i | s << 22, this._data[e * q + 1] = r.fg, this._data[e * q + 2] = r.bg;
  }
  addCodepointToCell(e, i, s) {
    let r = this._data[e * q + 0];
    r & 2097152 ? this._combined[e] += jt(i) : r & 2097151 ? (this._combined[e] = jt(r & 2097151) + jt(i), r &= -2097152, r |= 2097152) : r = i | 1 << 22, s && (r &= -12582913, r |= s << 22), this._data[e * q + 0] = r;
  }
  insertCells(e, i, s) {
    if (e %= this.length, e && this.getWidth(e - 1) === 2 && this.setCellFromCodepoint(e - 1, 0, 1, s), i < this.length - e) {
      let r = new _t();
      for (let n = this.length - e - i - 1; n >= 0; --n) this.setCell(e + i + n, this.loadCell(e + n, r));
      for (let n = 0; n < i; ++n) this.setCell(e + n, s);
    } else for (let r = e; r < this.length; ++r) this.setCell(r, s);
    this.getWidth(this.length - 1) === 2 && this.setCellFromCodepoint(this.length - 1, 0, 1, s);
  }
  deleteCells(e, i, s) {
    if (e %= this.length, i < this.length - e) {
      let r = new _t();
      for (let n = 0; n < this.length - e - i; ++n) this.setCell(e + n, this.loadCell(e + i + n, r));
      for (let n = this.length - i; n < this.length; ++n) this.setCell(n, s);
    } else for (let r = e; r < this.length; ++r) this.setCell(r, s);
    e && this.getWidth(e - 1) === 2 && this.setCellFromCodepoint(e - 1, 0, 1, s), this.getWidth(e) === 0 && !this.hasContent(e) && this.setCellFromCodepoint(e, 0, 1, s);
  }
  replaceCells(e, i, s, r = !1) {
    if (r) {
      for (e && this.getWidth(e - 1) === 2 && !this.isProtected(e - 1) && this.setCellFromCodepoint(e - 1, 0, 1, s), i < this.length && this.getWidth(i - 1) === 2 && !this.isProtected(i) && this.setCellFromCodepoint(i, 0, 1, s); e < i && e < this.length; ) this.isProtected(e) || this.setCell(e, s), e++;
      return;
    }
    for (e && this.getWidth(e - 1) === 2 && this.setCellFromCodepoint(e - 1, 0, 1, s), i < this.length && this.getWidth(i - 1) === 2 && this.setCellFromCodepoint(i, 0, 1, s); e < i && e < this.length; ) this.setCell(e++, s);
  }
  resize(e, i) {
    if (e === this.length) return this._data.length * 4 * hr < this._data.buffer.byteLength;
    let s = e * q;
    if (e > this.length) {
      if (this._data.buffer.byteLength >= s * 4) this._data = new Uint32Array(this._data.buffer, 0, s);
      else {
        let r = new Uint32Array(s);
        r.set(this._data), this._data = r;
      }
      for (let r = this.length; r < e; ++r) this.setCell(r, i);
    } else {
      this._data = this._data.subarray(0, s);
      let r = Object.keys(this._combined);
      for (let o = 0; o < r.length; o++) {
        let a = parseInt(r[o], 10);
        a >= e && delete this._combined[a];
      }
      let n = Object.keys(this._extendedAttrs);
      for (let o = 0; o < n.length; o++) {
        let a = parseInt(n[o], 10);
        a >= e && delete this._extendedAttrs[a];
      }
    }
    return this.length = e, s * 4 * hr < this._data.buffer.byteLength;
  }
  cleanupMemory() {
    if (this._data.length * 4 * hr < this._data.buffer.byteLength) {
      let e = new Uint32Array(this._data.length);
      return e.set(this._data), this._data = e, 1;
    }
    return 0;
  }
  fill(e, i = !1) {
    if (i) {
      for (let s = 0; s < this.length; ++s) this.isProtected(s) || this.setCell(s, e);
      return;
    }
    this._combined = {}, this._extendedAttrs = {};
    for (let s = 0; s < this.length; ++s) this.setCell(s, e);
  }
  copyFrom(e) {
    this.length !== e.length ? this._data = new Uint32Array(e._data) : this._data.set(e._data), this.length = e.length, this._combined = {};
    for (let i in e._combined) this._combined[i] = e._combined[i];
    this._extendedAttrs = {};
    for (let i in e._extendedAttrs) this._extendedAttrs[i] = e._extendedAttrs[i];
    this.isWrapped = e.isWrapped;
  }
  clone() {
    let e = new Sh(0);
    e._data = new Uint32Array(this._data), e.length = this.length;
    for (let i in this._combined) e._combined[i] = this._combined[i];
    for (let i in this._extendedAttrs) e._extendedAttrs[i] = this._extendedAttrs[i];
    return e.isWrapped = this.isWrapped, e;
  }
  getTrimmedLength() {
    for (let e = this.length - 1; e >= 0; --e) if (this._data[e * q + 0] & 4194303) return e + (this._data[e * q + 0] >> 22);
    return 0;
  }
  getNoBgTrimmedLength() {
    for (let e = this.length - 1; e >= 0; --e) if (this._data[e * q + 0] & 4194303 || this._data[e * q + 2] & 50331648) return e + (this._data[e * q + 0] >> 22);
    return 0;
  }
  copyCellsFrom(e, i, s, r, n) {
    let o = e._data;
    if (n) for (let l = r - 1; l >= 0; l--) {
      for (let h = 0; h < q; h++) this._data[(s + l) * q + h] = o[(i + l) * q + h];
      o[(i + l) * q + 2] & 268435456 && (this._extendedAttrs[s + l] = e._extendedAttrs[i + l]);
    }
    else for (let l = 0; l < r; l++) {
      for (let h = 0; h < q; h++) this._data[(s + l) * q + h] = o[(i + l) * q + h];
      o[(i + l) * q + 2] & 268435456 && (this._extendedAttrs[s + l] = e._extendedAttrs[i + l]);
    }
    let a = Object.keys(e._combined);
    for (let l = 0; l < a.length; l++) {
      let h = parseInt(a[l], 10);
      h >= i && (this._combined[h - i + s] = e._combined[h]);
    }
  }
  translateToString(e, i, s, r) {
    i = i ?? 0, s = s ?? this.length, e && (s = Math.min(s, this.getTrimmedLength())), r && (r.length = 0);
    let n = "";
    for (; i < s; ) {
      let o = this._data[i * q + 0], a = o & 2097151, l = o & 2097152 ? this._combined[i] : a ? jt(a) : Xt;
      if (n += l, r) for (let h = 0; h < l.length; ++h) r.push(i);
      i += o >> 22 || 1;
    }
    return r && r.push(i), n;
  }
};
function zd(t, e, i, s, r, n) {
  let o = [];
  for (let a = 0; a < t.length - 1; a++) {
    let l = a, h = t.get(++l);
    if (!h.isWrapped) continue;
    let c = [t.get(a)];
    for (; l < t.length && h.isWrapped; ) c.push(h), h = t.get(++l);
    if (!n && s >= a && s < l) {
      a += c.length - 1;
      continue;
    }
    let d = 0, u = rs(c, d, e), g = 1, f = 0;
    for (; g < c.length; ) {
      let E = rs(c, g, e), T = E - f, A = i - u, P = Math.min(T, A);
      c[d].copyCellsFrom(c[g], f, u, P, !1), u += P, u === i && (d++, u = 0), f += P, f === E && (g++, f = 0), u === 0 && d !== 0 && c[d - 1].getWidth(i - 1) === 2 && (c[d].copyCellsFrom(c[d - 1], i - 1, u++, 1, !1), c[d - 1].setCell(i - 1, r));
    }
    c[d].replaceCells(u, i, r);
    let b = 0;
    for (let E = c.length - 1; E > 0 && (E > d || c[E].getTrimmedLength() === 0); E--) b++;
    b > 0 && (o.push(a + c.length - b), o.push(b)), a += c.length - 1;
  }
  return o;
}
function Hd(t, e) {
  let i = [], s = 0, r = e[s], n = 0;
  for (let o = 0; o < t.length; o++) if (r === o) {
    let a = e[++s];
    t.onDeleteEmitter.fire({ index: o - n, amount: a }), o += a - 1, n += a, r = e[++s];
  } else i.push(o);
  return { layout: i, countRemoved: n };
}
function Ud(t, e) {
  let i = [];
  for (let s = 0; s < e.length; s++) i.push(t.get(e[s]));
  for (let s = 0; s < i.length; s++) t.set(s, i[s]);
  t.length = e.length;
}
function qd(t, e, i) {
  let s = [], r = t.map((l, h) => rs(t, h, e)).reduce((l, h) => l + h), n = 0, o = 0, a = 0;
  for (; a < r; ) {
    if (r - a < i) {
      s.push(r - a);
      break;
    }
    n += i;
    let l = rs(t, o, e);
    n > l && (n -= l, o++);
    let h = t[o].getWidth(n - 1) === 2;
    h && n--;
    let c = h ? i - 1 : i;
    s.push(c), a += c;
  }
  return s;
}
function rs(t, e, i) {
  if (e === t.length - 1) return t[e].getTrimmedLength();
  let s = !t[e].hasContent(i - 1) && t[e].getWidth(i - 1) === 1, r = t[e + 1].getWidth(0) === 2;
  return s && r ? i - 1 : i;
}
var wh = class Ch {
  constructor(e) {
    this.line = e, this.isDisposed = !1, this._disposables = [], this._id = Ch._nextId++, this._onDispose = this.register(new O()), this.onDispose = this._onDispose.event;
  }
  get id() {
    return this._id;
  }
  dispose() {
    this.isDisposed || (this.isDisposed = !0, this.line = -1, this._onDispose.fire(), li(this._disposables), this._disposables.length = 0);
  }
  register(e) {
    return this._disposables.push(e), e;
  }
};
wh._nextId = 1;
var Kd = wh, xe = {}, ii = xe.B;
xe[0] = { "`": "◆", a: "▒", b: "␉", c: "␌", d: "␍", e: "␊", f: "°", g: "±", h: "␤", i: "␋", j: "┘", k: "┐", l: "┌", m: "└", n: "┼", o: "⎺", p: "⎻", q: "─", r: "⎼", s: "⎽", t: "├", u: "┤", v: "┴", w: "┬", x: "│", y: "≤", z: "≥", "{": "π", "|": "≠", "}": "£", "~": "·" };
xe.A = { "#": "£" };
xe.B = void 0;
xe[4] = { "#": "£", "@": "¾", "[": "ij", "\\": "½", "]": "|", "{": "¨", "|": "f", "}": "¼", "~": "´" };
xe.C = xe[5] = { "[": "Ä", "\\": "Ö", "]": "Å", "^": "Ü", "`": "é", "{": "ä", "|": "ö", "}": "å", "~": "ü" };
xe.R = { "#": "£", "@": "à", "[": "°", "\\": "ç", "]": "§", "{": "é", "|": "ù", "}": "è", "~": "¨" };
xe.Q = { "@": "à", "[": "â", "\\": "ç", "]": "ê", "^": "î", "`": "ô", "{": "é", "|": "ù", "}": "è", "~": "û" };
xe.K = { "@": "§", "[": "Ä", "\\": "Ö", "]": "Ü", "{": "ä", "|": "ö", "}": "ü", "~": "ß" };
xe.Y = { "#": "£", "@": "§", "[": "°", "\\": "ç", "]": "é", "`": "ù", "{": "à", "|": "ò", "}": "è", "~": "ì" };
xe.E = xe[6] = { "@": "Ä", "[": "Æ", "\\": "Ø", "]": "Å", "^": "Ü", "`": "ä", "{": "æ", "|": "ø", "}": "å", "~": "ü" };
xe.Z = { "#": "£", "@": "§", "[": "¡", "\\": "Ñ", "]": "¿", "{": "°", "|": "ñ", "}": "ç" };
xe.H = xe[7] = { "@": "É", "[": "Ä", "\\": "Ö", "]": "Å", "^": "Ü", "`": "é", "{": "ä", "|": "ö", "}": "å", "~": "ü" };
xe["="] = { "#": "ù", "@": "à", "[": "é", "\\": "ç", "]": "ê", "^": "î", _: "è", "`": "ô", "{": "ä", "|": "ö", "}": "ü", "~": "û" };
var Ro = 4294967295, Bo = class {
  constructor(t, e, i) {
    this._hasScrollback = t, this._optionsService = e, this._bufferService = i, this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.tabs = {}, this.savedY = 0, this.savedX = 0, this.savedCurAttrData = me.clone(), this.savedCharset = ii, this.markers = [], this._nullCell = _t.fromCharData([0, Fa, 1, 0]), this._whitespaceCell = _t.fromCharData([0, Xt, 1, 32]), this._isClearing = !1, this._memoryCleanupQueue = new Ws(), this._memoryCleanupPosition = 0, this._cols = this._bufferService.cols, this._rows = this._bufferService.rows, this.lines = new Mo(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
  }
  getNullCell(t) {
    return t ? (this._nullCell.fg = t.fg, this._nullCell.bg = t.bg, this._nullCell.extended = t.extended) : (this._nullCell.fg = 0, this._nullCell.bg = 0, this._nullCell.extended = new Is()), this._nullCell;
  }
  getWhitespaceCell(t) {
    return t ? (this._whitespaceCell.fg = t.fg, this._whitespaceCell.bg = t.bg, this._whitespaceCell.extended = t.extended) : (this._whitespaceCell.fg = 0, this._whitespaceCell.bg = 0, this._whitespaceCell.extended = new Is()), this._whitespaceCell;
  }
  getBlankLine(t, e) {
    return new Xi(this._bufferService.cols, this.getNullCell(t), e);
  }
  get hasScrollback() {
    return this._hasScrollback && this.lines.maxLength > this._rows;
  }
  get isCursorInViewport() {
    let t = this.ybase + this.y - this.ydisp;
    return t >= 0 && t < this._rows;
  }
  _getCorrectBufferLength(t) {
    if (!this._hasScrollback) return t;
    let e = t + this._optionsService.rawOptions.scrollback;
    return e > Ro ? Ro : e;
  }
  fillViewportRows(t) {
    if (this.lines.length === 0) {
      t === void 0 && (t = me);
      let e = this._rows;
      for (; e--; ) this.lines.push(this.getBlankLine(t));
    }
  }
  clear() {
    this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.lines = new Mo(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
  }
  resize(t, e) {
    let i = this.getNullCell(me), s = 0, r = this._getCorrectBufferLength(e);
    if (r > this.lines.maxLength && (this.lines.maxLength = r), this.lines.length > 0) {
      if (this._cols < t) for (let o = 0; o < this.lines.length; o++) s += +this.lines.get(o).resize(t, i);
      let n = 0;
      if (this._rows < e) for (let o = this._rows; o < e; o++) this.lines.length < e + this.ybase && (this._optionsService.rawOptions.windowsMode || this._optionsService.rawOptions.windowsPty.backend !== void 0 || this._optionsService.rawOptions.windowsPty.buildNumber !== void 0 ? this.lines.push(new Xi(t, i)) : this.ybase > 0 && this.lines.length <= this.ybase + this.y + n + 1 ? (this.ybase--, n++, this.ydisp > 0 && this.ydisp--) : this.lines.push(new Xi(t, i)));
      else for (let o = this._rows; o > e; o--) this.lines.length > e + this.ybase && (this.lines.length > this.ybase + this.y + 1 ? this.lines.pop() : (this.ybase++, this.ydisp++));
      if (r < this.lines.maxLength) {
        let o = this.lines.length - r;
        o > 0 && (this.lines.trimStart(o), this.ybase = Math.max(this.ybase - o, 0), this.ydisp = Math.max(this.ydisp - o, 0), this.savedY = Math.max(this.savedY - o, 0)), this.lines.maxLength = r;
      }
      this.x = Math.min(this.x, t - 1), this.y = Math.min(this.y, e - 1), n && (this.y += n), this.savedX = Math.min(this.savedX, t - 1), this.scrollTop = 0;
    }
    if (this.scrollBottom = e - 1, this._isReflowEnabled && (this._reflow(t, e), this._cols > t)) for (let n = 0; n < this.lines.length; n++) s += +this.lines.get(n).resize(t, i);
    this._cols = t, this._rows = e, this._memoryCleanupQueue.clear(), s > 0.1 * this.lines.length && (this._memoryCleanupPosition = 0, this._memoryCleanupQueue.enqueue(() => this._batchedMemoryCleanup()));
  }
  _batchedMemoryCleanup() {
    let t = !0;
    this._memoryCleanupPosition >= this.lines.length && (this._memoryCleanupPosition = 0, t = !1);
    let e = 0;
    for (; this._memoryCleanupPosition < this.lines.length; ) if (e += this.lines.get(this._memoryCleanupPosition++).cleanupMemory(), e > 100) return !0;
    return t;
  }
  get _isReflowEnabled() {
    let t = this._optionsService.rawOptions.windowsPty;
    return t && t.buildNumber ? this._hasScrollback && t.backend === "conpty" && t.buildNumber >= 21376 : this._hasScrollback && !this._optionsService.rawOptions.windowsMode;
  }
  _reflow(t, e) {
    this._cols !== t && (t > this._cols ? this._reflowLarger(t, e) : this._reflowSmaller(t, e));
  }
  _reflowLarger(t, e) {
    let i = this._optionsService.rawOptions.reflowCursorLine, s = zd(this.lines, this._cols, t, this.ybase + this.y, this.getNullCell(me), i);
    if (s.length > 0) {
      let r = Hd(this.lines, s);
      Ud(this.lines, r.layout), this._reflowLargerAdjustViewport(t, e, r.countRemoved);
    }
  }
  _reflowLargerAdjustViewport(t, e, i) {
    let s = this.getNullCell(me), r = i;
    for (; r-- > 0; ) this.ybase === 0 ? (this.y > 0 && this.y--, this.lines.length < e && this.lines.push(new Xi(t, s))) : (this.ydisp === this.ybase && this.ydisp--, this.ybase--);
    this.savedY = Math.max(this.savedY - i, 0);
  }
  _reflowSmaller(t, e) {
    let i = this._optionsService.rawOptions.reflowCursorLine, s = this.getNullCell(me), r = [], n = 0;
    for (let o = this.lines.length - 1; o >= 0; o--) {
      let a = this.lines.get(o);
      if (!a || !a.isWrapped && a.getTrimmedLength() <= t) continue;
      let l = [a];
      for (; a.isWrapped && o > 0; ) a = this.lines.get(--o), l.unshift(a);
      if (!i) {
        let P = this.ybase + this.y;
        if (P >= o && P < o + l.length) continue;
      }
      let h = l[l.length - 1].getTrimmedLength(), c = qd(l, this._cols, t), d = c.length - l.length, u;
      this.ybase === 0 && this.y !== this.lines.length - 1 ? u = Math.max(0, this.y - this.lines.maxLength + d) : u = Math.max(0, this.lines.length - this.lines.maxLength + d);
      let g = [];
      for (let P = 0; P < d; P++) {
        let w = this.getBlankLine(me, !0);
        g.push(w);
      }
      g.length > 0 && (r.push({ start: o + l.length + n, newLines: g }), n += g.length), l.push(...g);
      let f = c.length - 1, b = c[f];
      b === 0 && (f--, b = c[f]);
      let E = l.length - d - 1, T = h;
      for (; E >= 0; ) {
        let P = Math.min(T, b);
        if (l[f] === void 0) break;
        if (l[f].copyCellsFrom(l[E], T - P, b - P, P, !0), b -= P, b === 0 && (f--, b = c[f]), T -= P, T === 0) {
          E--;
          let w = Math.max(E, 0);
          T = rs(l, w, this._cols);
        }
      }
      for (let P = 0; P < l.length; P++) c[P] < t && l[P].setCell(c[P], s);
      let A = d - u;
      for (; A-- > 0; ) this.ybase === 0 ? this.y < e - 1 ? (this.y++, this.lines.pop()) : (this.ybase++, this.ydisp++) : this.ybase < Math.min(this.lines.maxLength, this.lines.length + n) - e && (this.ybase === this.ydisp && this.ydisp++, this.ybase++);
      this.savedY = Math.min(this.savedY + d, this.ybase + e - 1);
    }
    if (r.length > 0) {
      let o = [], a = [];
      for (let b = 0; b < this.lines.length; b++) a.push(this.lines.get(b));
      let l = this.lines.length, h = l - 1, c = 0, d = r[c];
      this.lines.length = Math.min(this.lines.maxLength, this.lines.length + n);
      let u = 0;
      for (let b = Math.min(this.lines.maxLength - 1, l + n - 1); b >= 0; b--) if (d && d.start > h + u) {
        for (let E = d.newLines.length - 1; E >= 0; E--) this.lines.set(b--, d.newLines[E]);
        b++, o.push({ index: h + 1, amount: d.newLines.length }), u += d.newLines.length, d = r[++c];
      } else this.lines.set(b, a[h--]);
      let g = 0;
      for (let b = o.length - 1; b >= 0; b--) o[b].index += g, this.lines.onInsertEmitter.fire(o[b]), g += o[b].amount;
      let f = Math.max(0, l + n - this.lines.maxLength);
      f > 0 && this.lines.onTrimEmitter.fire(f);
    }
  }
  translateBufferLineToString(t, e, i = 0, s) {
    let r = this.lines.get(t);
    return r ? r.translateToString(e, i, s) : "";
  }
  getWrappedRangeForLine(t) {
    let e = t, i = t;
    for (; e > 0 && this.lines.get(e).isWrapped; ) e--;
    for (; i + 1 < this.lines.length && this.lines.get(i + 1).isWrapped; ) i++;
    return { first: e, last: i };
  }
  setupTabStops(t) {
    for (t != null ? this.tabs[t] || (t = this.prevStop(t)) : (this.tabs = {}, t = 0); t < this._cols; t += this._optionsService.rawOptions.tabStopWidth) this.tabs[t] = !0;
  }
  prevStop(t) {
    for (t == null && (t = this.x); !this.tabs[--t] && t > 0; ) ;
    return t >= this._cols ? this._cols - 1 : t < 0 ? 0 : t;
  }
  nextStop(t) {
    for (t == null && (t = this.x); !this.tabs[++t] && t < this._cols; ) ;
    return t >= this._cols ? this._cols - 1 : t < 0 ? 0 : t;
  }
  clearMarkers(t) {
    this._isClearing = !0;
    for (let e = 0; e < this.markers.length; e++) this.markers[e].line === t && (this.markers[e].dispose(), this.markers.splice(e--, 1));
    this._isClearing = !1;
  }
  clearAllMarkers() {
    this._isClearing = !0;
    for (let t = 0; t < this.markers.length; t++) this.markers[t].dispose();
    this.markers.length = 0, this._isClearing = !1;
  }
  addMarker(t) {
    let e = new Kd(t);
    return this.markers.push(e), e.register(this.lines.onTrim((i) => {
      e.line -= i, e.line < 0 && e.dispose();
    })), e.register(this.lines.onInsert((i) => {
      e.line >= i.index && (e.line += i.amount);
    })), e.register(this.lines.onDelete((i) => {
      e.line >= i.index && e.line < i.index + i.amount && e.dispose(), e.line > i.index && (e.line -= i.amount);
    })), e.register(e.onDispose(() => this._removeMarker(e))), e;
  }
  _removeMarker(t) {
    this._isClearing || this.markers.splice(this.markers.indexOf(t), 1);
  }
}, Vd = class extends K {
  constructor(e, i) {
    super(), this._optionsService = e, this._bufferService = i, this._onBufferActivate = this._register(new O()), this.onBufferActivate = this._onBufferActivate.event, this.reset(), this._register(this._optionsService.onSpecificOptionChange("scrollback", () => this.resize(this._bufferService.cols, this._bufferService.rows))), this._register(this._optionsService.onSpecificOptionChange("tabStopWidth", () => this.setupTabStops()));
  }
  reset() {
    this._normal = new Bo(!0, this._optionsService, this._bufferService), this._normal.fillViewportRows(), this._alt = new Bo(!1, this._optionsService, this._bufferService), this._activeBuffer = this._normal, this._onBufferActivate.fire({ activeBuffer: this._normal, inactiveBuffer: this._alt }), this.setupTabStops();
  }
  get alt() {
    return this._alt;
  }
  get active() {
    return this._activeBuffer;
  }
  get normal() {
    return this._normal;
  }
  activateNormalBuffer() {
    this._activeBuffer !== this._normal && (this._normal.x = this._alt.x, this._normal.y = this._alt.y, this._alt.clearAllMarkers(), this._alt.clear(), this._activeBuffer = this._normal, this._onBufferActivate.fire({ activeBuffer: this._normal, inactiveBuffer: this._alt }));
  }
  activateAltBuffer(e) {
    this._activeBuffer !== this._alt && (this._alt.fillViewportRows(e), this._alt.x = this._normal.x, this._alt.y = this._normal.y, this._activeBuffer = this._alt, this._onBufferActivate.fire({ activeBuffer: this._alt, inactiveBuffer: this._normal }));
  }
  resize(e, i) {
    this._normal.resize(e, i), this._alt.resize(e, i), this.setupTabStops(e);
  }
  setupTabStops(e) {
    this._normal.setupTabStops(e), this._alt.setupTabStops(e);
  }
}, bh = 2, yh = 1, an = class extends K {
  constructor(t) {
    super(), this.isUserScrolling = !1, this._onResize = this._register(new O()), this.onResize = this._onResize.event, this._onScroll = this._register(new O()), this.onScroll = this._onScroll.event, this.cols = Math.max(t.rawOptions.cols || 0, bh), this.rows = Math.max(t.rawOptions.rows || 0, yh), this.buffers = this._register(new Vd(t, this)), this._register(this.buffers.onBufferActivate((e) => {
      this._onScroll.fire(e.activeBuffer.ydisp);
    }));
  }
  get buffer() {
    return this.buffers.active;
  }
  resize(t, e) {
    let i = this.cols !== t, s = this.rows !== e;
    this.cols = t, this.rows = e, this.buffers.resize(t, e), this._onResize.fire({ cols: t, rows: e, colsChanged: i, rowsChanged: s });
  }
  reset() {
    this.buffers.reset(), this.isUserScrolling = !1;
  }
  scroll(t, e = !1) {
    let i = this.buffer, s;
    s = this._cachedBlankLine, (!s || s.length !== this.cols || s.getFg(0) !== t.fg || s.getBg(0) !== t.bg) && (s = i.getBlankLine(t, e), this._cachedBlankLine = s), s.isWrapped = e;
    let r = i.ybase + i.scrollTop, n = i.ybase + i.scrollBottom;
    if (i.scrollTop === 0) {
      let o = i.lines.isFull;
      n === i.lines.length - 1 ? o ? i.lines.recycle().copyFrom(s) : i.lines.push(s.clone()) : i.lines.splice(n + 1, 0, s.clone()), o ? this.isUserScrolling && (i.ydisp = Math.max(i.ydisp - 1, 0)) : (i.ybase++, this.isUserScrolling || i.ydisp++);
    } else {
      let o = n - r + 1;
      i.lines.shiftElements(r + 1, o - 1, -1), i.lines.set(n, s.clone());
    }
    this.isUserScrolling || (i.ydisp = i.ybase), this._onScroll.fire(i.ydisp);
  }
  scrollLines(t, e) {
    let i = this.buffer;
    if (t < 0) {
      if (i.ydisp === 0) return;
      this.isUserScrolling = !0;
    } else t + i.ydisp >= i.ybase && (this.isUserScrolling = !1);
    let s = i.ydisp;
    i.ydisp = Math.max(Math.min(i.ydisp + t, i.ybase), 0), s !== i.ydisp && (e || this._onScroll.fire(i.ydisp));
  }
};
an = fe([$(0, Xe)], an);
var Si = { cols: 80, rows: 24, cursorBlink: !1, cursorStyle: "block", cursorWidth: 1, cursorInactiveStyle: "outline", customGlyphs: !0, drawBoldTextInBrightColors: !0, documentOverride: null, fastScrollModifier: "alt", fastScrollSensitivity: 5, fontFamily: "monospace", fontSize: 15, fontWeight: "normal", fontWeightBold: "bold", ignoreBracketedPasteMode: !1, lineHeight: 1, letterSpacing: 0, linkHandler: null, logLevel: "info", logger: null, scrollback: 1e3, scrollOnEraseInDisplay: !1, scrollOnUserInput: !0, scrollSensitivity: 1, screenReaderMode: !1, smoothScrollDuration: 0, macOptionIsMeta: !1, macOptionClickForcesSelection: !1, minimumContrastRatio: 1, disableStdin: !1, allowProposedApi: !1, allowTransparency: !1, tabStopWidth: 8, theme: {}, reflowCursorLine: !1, rescaleOverlappingGlyphs: !1, rightClickSelectsWord: Ns, windowOptions: {}, windowsMode: !1, windowsPty: {}, wordSeparator: " ()[]{}',\"`", altClickMovesCursor: !0, convertEol: !1, termName: "xterm", cancelEvents: !1, overviewRuler: {} }, Yd = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], Gd = class extends K {
  constructor(e) {
    super(), this._onOptionChange = this._register(new O()), this.onOptionChange = this._onOptionChange.event;
    let i = { ...Si };
    for (let s in e) if (s in i) try {
      let r = e[s];
      i[s] = this._sanitizeAndValidateOption(s, r);
    } catch (r) {
      console.error(r);
    }
    this.rawOptions = i, this.options = { ...i }, this._setupOptions(), this._register(ne(() => {
      this.rawOptions.linkHandler = null, this.rawOptions.documentOverride = null;
    }));
  }
  onSpecificOptionChange(e, i) {
    return this.onOptionChange((s) => {
      s === e && i(this.rawOptions[e]);
    });
  }
  onMultipleOptionChange(e, i) {
    return this.onOptionChange((s) => {
      e.indexOf(s) !== -1 && i();
    });
  }
  _setupOptions() {
    let e = (s) => {
      if (!(s in Si)) throw new Error(`No option with key "${s}"`);
      return this.rawOptions[s];
    }, i = (s, r) => {
      if (!(s in Si)) throw new Error(`No option with key "${s}"`);
      r = this._sanitizeAndValidateOption(s, r), this.rawOptions[s] !== r && (this.rawOptions[s] = r, this._onOptionChange.fire(s));
    };
    for (let s in this.rawOptions) {
      let r = { get: e.bind(this, s), set: i.bind(this, s) };
      Object.defineProperty(this.options, s, r);
    }
  }
  _sanitizeAndValidateOption(e, i) {
    switch (e) {
      case "cursorStyle":
        if (i || (i = Si[e]), !jd(i)) throw new Error(`"${i}" is not a valid value for ${e}`);
        break;
      case "wordSeparator":
        i || (i = Si[e]);
        break;
      case "fontWeight":
      case "fontWeightBold":
        if (typeof i == "number" && 1 <= i && i <= 1e3) break;
        i = Yd.includes(i) ? i : Si[e];
        break;
      case "cursorWidth":
        i = Math.floor(i);
      case "lineHeight":
      case "tabStopWidth":
        if (i < 1) throw new Error(`${e} cannot be less than 1, value: ${i}`);
        break;
      case "minimumContrastRatio":
        i = Math.max(1, Math.min(21, Math.round(i * 10) / 10));
        break;
      case "scrollback":
        if (i = Math.min(i, 4294967295), i < 0) throw new Error(`${e} cannot be less than 0, value: ${i}`);
        break;
      case "fastScrollSensitivity":
      case "scrollSensitivity":
        if (i <= 0) throw new Error(`${e} cannot be less than or equal to 0, value: ${i}`);
        break;
      case "rows":
      case "cols":
        if (!i && i !== 0) throw new Error(`${e} must be numeric, value: ${i}`);
        break;
      case "windowsPty":
        i = i ?? {};
        break;
    }
    return i;
  }
};
function jd(t) {
  return t === "block" || t === "underline" || t === "bar";
}
function Zi(t, e = 5) {
  if (typeof t != "object") return t;
  let i = Array.isArray(t) ? [] : {};
  for (let s in t) i[s] = e <= 1 ? t[s] : t[s] && Zi(t[s], e - 1);
  return i;
}
var Do = Object.freeze({ insertMode: !1 }), To = Object.freeze({ applicationCursorKeys: !1, applicationKeypad: !1, bracketedPasteMode: !1, cursorBlink: void 0, cursorStyle: void 0, origin: !1, reverseWraparound: !1, sendFocus: !1, synchronizedOutput: !1, wraparound: !0 }), hn = class extends K {
  constructor(e, i, s) {
    super(), this._bufferService = e, this._logService = i, this._optionsService = s, this.isCursorInitialized = !1, this.isCursorHidden = !1, this._onData = this._register(new O()), this.onData = this._onData.event, this._onUserInput = this._register(new O()), this.onUserInput = this._onUserInput.event, this._onBinary = this._register(new O()), this.onBinary = this._onBinary.event, this._onRequestScrollToBottom = this._register(new O()), this.onRequestScrollToBottom = this._onRequestScrollToBottom.event, this.modes = Zi(Do), this.decPrivateModes = Zi(To);
  }
  reset() {
    this.modes = Zi(Do), this.decPrivateModes = Zi(To);
  }
  triggerDataEvent(e, i = !1) {
    if (this._optionsService.rawOptions.disableStdin) return;
    let s = this._bufferService.buffer;
    i && this._optionsService.rawOptions.scrollOnUserInput && s.ybase !== s.ydisp && this._onRequestScrollToBottom.fire(), i && this._onUserInput.fire(), this._logService.debug(`sending data "${e}"`), this._logService.trace("sending data (codes)", () => e.split("").map((r) => r.charCodeAt(0))), this._onData.fire(e);
  }
  triggerBinaryEvent(e) {
    this._optionsService.rawOptions.disableStdin || (this._logService.debug(`sending binary "${e}"`), this._logService.trace("sending binary (codes)", () => e.split("").map((i) => i.charCodeAt(0))), this._onBinary.fire(e));
  }
};
hn = fe([$(0, je), $(1, Ua), $(2, Xe)], hn);
var Ao = { NONE: { events: 0, restrict: () => !1 }, X10: { events: 1, restrict: (t) => t.button === 4 || t.action !== 1 ? !1 : (t.ctrl = !1, t.alt = !1, t.shift = !1, !0) }, VT200: { events: 19, restrict: (t) => t.action !== 32 }, DRAG: { events: 23, restrict: (t) => !(t.action === 32 && t.button === 3) }, ANY: { events: 31, restrict: (t) => !0 } };
function lr(t, e) {
  let i = (t.ctrl ? 16 : 0) | (t.shift ? 4 : 0) | (t.alt ? 8 : 0);
  return t.button === 4 ? (i |= 64, i |= t.action) : (i |= t.button & 3, t.button & 4 && (i |= 64), t.button & 8 && (i |= 128), t.action === 32 ? i |= 32 : t.action === 0 && !e && (i |= 3)), i;
}
var cr = String.fromCharCode, Po = { DEFAULT: (t) => {
  let e = [lr(t, !1) + 32, t.col + 32, t.row + 32];
  return e[0] > 255 || e[1] > 255 || e[2] > 255 ? "" : `\x1B[M${cr(e[0])}${cr(e[1])}${cr(e[2])}`;
}, SGR: (t) => {
  let e = t.action === 0 && t.button !== 4 ? "m" : "M";
  return `\x1B[<${lr(t, !0)};${t.col};${t.row}${e}`;
}, SGR_PIXELS: (t) => {
  let e = t.action === 0 && t.button !== 4 ? "m" : "M";
  return `\x1B[<${lr(t, !0)};${t.x};${t.y}${e}`;
} }, ln = class extends K {
  constructor(t, e, i) {
    super(), this._bufferService = t, this._coreService = e, this._optionsService = i, this._protocols = {}, this._encodings = {}, this._activeProtocol = "", this._activeEncoding = "", this._lastEvent = null, this._wheelPartialScroll = 0, this._onProtocolChange = this._register(new O()), this.onProtocolChange = this._onProtocolChange.event;
    for (let s of Object.keys(Ao)) this.addProtocol(s, Ao[s]);
    for (let s of Object.keys(Po)) this.addEncoding(s, Po[s]);
    this.reset();
  }
  addProtocol(t, e) {
    this._protocols[t] = e;
  }
  addEncoding(t, e) {
    this._encodings[t] = e;
  }
  get activeProtocol() {
    return this._activeProtocol;
  }
  get areMouseEventsActive() {
    return this._protocols[this._activeProtocol].events !== 0;
  }
  set activeProtocol(t) {
    if (!this._protocols[t]) throw new Error(`unknown protocol "${t}"`);
    this._activeProtocol = t, this._onProtocolChange.fire(this._protocols[t].events);
  }
  get activeEncoding() {
    return this._activeEncoding;
  }
  set activeEncoding(t) {
    if (!this._encodings[t]) throw new Error(`unknown encoding "${t}"`);
    this._activeEncoding = t;
  }
  reset() {
    this.activeProtocol = "NONE", this.activeEncoding = "DEFAULT", this._lastEvent = null, this._wheelPartialScroll = 0;
  }
  consumeWheelEvent(t, e, i) {
    if (t.deltaY === 0 || t.shiftKey || e === void 0 || i === void 0) return 0;
    let s = e / i, r = this._applyScrollModifier(t.deltaY, t);
    return t.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? (r /= s + 0, Math.abs(t.deltaY) < 50 && (r *= 0.3), this._wheelPartialScroll += r, r = Math.floor(Math.abs(this._wheelPartialScroll)) * (this._wheelPartialScroll > 0 ? 1 : -1), this._wheelPartialScroll %= 1) : t.deltaMode === WheelEvent.DOM_DELTA_PAGE && (r *= this._bufferService.rows), r;
  }
  _applyScrollModifier(t, e) {
    return e.altKey || e.ctrlKey || e.shiftKey ? t * this._optionsService.rawOptions.fastScrollSensitivity * this._optionsService.rawOptions.scrollSensitivity : t * this._optionsService.rawOptions.scrollSensitivity;
  }
  triggerMouseEvent(t) {
    if (t.col < 0 || t.col >= this._bufferService.cols || t.row < 0 || t.row >= this._bufferService.rows || t.button === 4 && t.action === 32 || t.button === 3 && t.action !== 32 || t.button !== 4 && (t.action === 2 || t.action === 3) || (t.col++, t.row++, t.action === 32 && this._lastEvent && this._equalEvents(this._lastEvent, t, this._activeEncoding === "SGR_PIXELS")) || !this._protocols[this._activeProtocol].restrict(t)) return !1;
    let e = this._encodings[this._activeEncoding](t);
    return e && (this._activeEncoding === "DEFAULT" ? this._coreService.triggerBinaryEvent(e) : this._coreService.triggerDataEvent(e, !0)), this._lastEvent = t, !0;
  }
  explainEvents(t) {
    return { down: !!(t & 1), up: !!(t & 2), drag: !!(t & 4), move: !!(t & 8), wheel: !!(t & 16) };
  }
  _equalEvents(t, e, i) {
    if (i) {
      if (t.x !== e.x || t.y !== e.y) return !1;
    } else if (t.col !== e.col || t.row !== e.row) return !1;
    return !(t.button !== e.button || t.action !== e.action || t.ctrl !== e.ctrl || t.alt !== e.alt || t.shift !== e.shift);
  }
};
ln = fe([$(0, je), $(1, di), $(2, Xe)], ln);
var dr = [[768, 879], [1155, 1158], [1160, 1161], [1425, 1469], [1471, 1471], [1473, 1474], [1476, 1477], [1479, 1479], [1536, 1539], [1552, 1557], [1611, 1630], [1648, 1648], [1750, 1764], [1767, 1768], [1770, 1773], [1807, 1807], [1809, 1809], [1840, 1866], [1958, 1968], [2027, 2035], [2305, 2306], [2364, 2364], [2369, 2376], [2381, 2381], [2385, 2388], [2402, 2403], [2433, 2433], [2492, 2492], [2497, 2500], [2509, 2509], [2530, 2531], [2561, 2562], [2620, 2620], [2625, 2626], [2631, 2632], [2635, 2637], [2672, 2673], [2689, 2690], [2748, 2748], [2753, 2757], [2759, 2760], [2765, 2765], [2786, 2787], [2817, 2817], [2876, 2876], [2879, 2879], [2881, 2883], [2893, 2893], [2902, 2902], [2946, 2946], [3008, 3008], [3021, 3021], [3134, 3136], [3142, 3144], [3146, 3149], [3157, 3158], [3260, 3260], [3263, 3263], [3270, 3270], [3276, 3277], [3298, 3299], [3393, 3395], [3405, 3405], [3530, 3530], [3538, 3540], [3542, 3542], [3633, 3633], [3636, 3642], [3655, 3662], [3761, 3761], [3764, 3769], [3771, 3772], [3784, 3789], [3864, 3865], [3893, 3893], [3895, 3895], [3897, 3897], [3953, 3966], [3968, 3972], [3974, 3975], [3984, 3991], [3993, 4028], [4038, 4038], [4141, 4144], [4146, 4146], [4150, 4151], [4153, 4153], [4184, 4185], [4448, 4607], [4959, 4959], [5906, 5908], [5938, 5940], [5970, 5971], [6002, 6003], [6068, 6069], [6071, 6077], [6086, 6086], [6089, 6099], [6109, 6109], [6155, 6157], [6313, 6313], [6432, 6434], [6439, 6440], [6450, 6450], [6457, 6459], [6679, 6680], [6912, 6915], [6964, 6964], [6966, 6970], [6972, 6972], [6978, 6978], [7019, 7027], [7616, 7626], [7678, 7679], [8203, 8207], [8234, 8238], [8288, 8291], [8298, 8303], [8400, 8431], [12330, 12335], [12441, 12442], [43014, 43014], [43019, 43019], [43045, 43046], [64286, 64286], [65024, 65039], [65056, 65059], [65279, 65279], [65529, 65531]], Xd = [[68097, 68099], [68101, 68102], [68108, 68111], [68152, 68154], [68159, 68159], [119143, 119145], [119155, 119170], [119173, 119179], [119210, 119213], [119362, 119364], [917505, 917505], [917536, 917631], [917760, 917999]], ye;
function Zd(t, e) {
  let i = 0, s = e.length - 1, r;
  if (t < e[0][0] || t > e[s][1]) return !1;
  for (; s >= i; ) if (r = i + s >> 1, t > e[r][1]) i = r + 1;
  else if (t < e[r][0]) s = r - 1;
  else return !0;
  return !1;
}
var Jd = class {
  constructor() {
    if (this.version = "6", !ye) {
      ye = new Uint8Array(65536), ye.fill(1), ye[0] = 0, ye.fill(0, 1, 32), ye.fill(0, 127, 160), ye.fill(2, 4352, 4448), ye[9001] = 2, ye[9002] = 2, ye.fill(2, 11904, 42192), ye[12351] = 1, ye.fill(2, 44032, 55204), ye.fill(2, 63744, 64256), ye.fill(2, 65040, 65050), ye.fill(2, 65072, 65136), ye.fill(2, 65280, 65377), ye.fill(2, 65504, 65511);
      for (let e = 0; e < dr.length; ++e) ye.fill(0, dr[e][0], dr[e][1] + 1);
    }
  }
  wcwidth(e) {
    return e < 32 ? 0 : e < 127 ? 1 : e < 65536 ? ye[e] : Zd(e, Xd) ? 0 : e >= 131072 && e <= 196605 || e >= 196608 && e <= 262141 ? 2 : 1;
  }
  charProperties(e, i) {
    let s = this.wcwidth(e), r = s === 0 && i !== 0;
    if (r) {
      let n = si.extractWidth(i);
      n === 0 ? r = !1 : n > s && (s = n);
    }
    return si.createPropertyValue(0, s, r);
  }
}, si = class Bs {
  constructor() {
    this._providers = /* @__PURE__ */ Object.create(null), this._active = "", this._onChange = new O(), this.onChange = this._onChange.event;
    let e = new Jd();
    this.register(e), this._active = e.version, this._activeProvider = e;
  }
  static extractShouldJoin(e) {
    return (e & 1) !== 0;
  }
  static extractWidth(e) {
    return e >> 1 & 3;
  }
  static extractCharKind(e) {
    return e >> 3;
  }
  static createPropertyValue(e, i, s = !1) {
    return (e & 16777215) << 3 | (i & 3) << 1 | (s ? 1 : 0);
  }
  dispose() {
    this._onChange.dispose();
  }
  get versions() {
    return Object.keys(this._providers);
  }
  get activeVersion() {
    return this._active;
  }
  set activeVersion(e) {
    if (!this._providers[e]) throw new Error(`unknown Unicode version "${e}"`);
    this._active = e, this._activeProvider = this._providers[e], this._onChange.fire(e);
  }
  register(e) {
    this._providers[e.version] = e;
  }
  wcwidth(e) {
    return this._activeProvider.wcwidth(e);
  }
  getStringCellWidth(e) {
    let i = 0, s = 0, r = e.length;
    for (let n = 0; n < r; ++n) {
      let o = e.charCodeAt(n);
      if (55296 <= o && o <= 56319) {
        if (++n >= r) return i + this.wcwidth(o);
        let h = e.charCodeAt(n);
        56320 <= h && h <= 57343 ? o = (o - 55296) * 1024 + h - 56320 + 65536 : i += this.wcwidth(h);
      }
      let a = this.charProperties(o, s), l = Bs.extractWidth(a);
      Bs.extractShouldJoin(a) && (l -= Bs.extractWidth(s)), i += l, s = a;
    }
    return i;
  }
  charProperties(e, i) {
    return this._activeProvider.charProperties(e, i);
  }
}, Qd = class {
  constructor() {
    this.glevel = 0, this._charsets = [];
  }
  reset() {
    this.charset = void 0, this._charsets = [], this.glevel = 0;
  }
  setgLevel(e) {
    this.glevel = e, this.charset = this._charsets[e];
  }
  setgCharset(e, i) {
    this._charsets[e] = i, this.glevel === e && (this.charset = i);
  }
};
function Oo(t) {
  var s;
  let e = (s = t.buffer.lines.get(t.buffer.ybase + t.buffer.y - 1)) == null ? void 0 : s.get(t.cols - 1), i = t.buffer.lines.get(t.buffer.ybase + t.buffer.y);
  i && e && (i.isWrapped = e[3] !== 0 && e[3] !== 32);
}
var zi = 2147483647, eu = 256, xh = class cn {
  constructor(e = 32, i = 32) {
    if (this.maxLength = e, this.maxSubParamsLength = i, i > eu) throw new Error("maxSubParamsLength must not be greater than 256");
    this.params = new Int32Array(e), this.length = 0, this._subParams = new Int32Array(i), this._subParamsLength = 0, this._subParamsIdx = new Uint16Array(e), this._rejectDigits = !1, this._rejectSubDigits = !1, this._digitIsSub = !1;
  }
  static fromArray(e) {
    let i = new cn();
    if (!e.length) return i;
    for (let s = Array.isArray(e[0]) ? 1 : 0; s < e.length; ++s) {
      let r = e[s];
      if (Array.isArray(r)) for (let n = 0; n < r.length; ++n) i.addSubParam(r[n]);
      else i.addParam(r);
    }
    return i;
  }
  clone() {
    let e = new cn(this.maxLength, this.maxSubParamsLength);
    return e.params.set(this.params), e.length = this.length, e._subParams.set(this._subParams), e._subParamsLength = this._subParamsLength, e._subParamsIdx.set(this._subParamsIdx), e._rejectDigits = this._rejectDigits, e._rejectSubDigits = this._rejectSubDigits, e._digitIsSub = this._digitIsSub, e;
  }
  toArray() {
    let e = [];
    for (let i = 0; i < this.length; ++i) {
      e.push(this.params[i]);
      let s = this._subParamsIdx[i] >> 8, r = this._subParamsIdx[i] & 255;
      r - s > 0 && e.push(Array.prototype.slice.call(this._subParams, s, r));
    }
    return e;
  }
  reset() {
    this.length = 0, this._subParamsLength = 0, this._rejectDigits = !1, this._rejectSubDigits = !1, this._digitIsSub = !1;
  }
  addParam(e) {
    if (this._digitIsSub = !1, this.length >= this.maxLength) {
      this._rejectDigits = !0;
      return;
    }
    if (e < -1) throw new Error("values lesser than -1 are not allowed");
    this._subParamsIdx[this.length] = this._subParamsLength << 8 | this._subParamsLength, this.params[this.length++] = e > zi ? zi : e;
  }
  addSubParam(e) {
    if (this._digitIsSub = !0, !!this.length) {
      if (this._rejectDigits || this._subParamsLength >= this.maxSubParamsLength) {
        this._rejectSubDigits = !0;
        return;
      }
      if (e < -1) throw new Error("values lesser than -1 are not allowed");
      this._subParams[this._subParamsLength++] = e > zi ? zi : e, this._subParamsIdx[this.length - 1]++;
    }
  }
  hasSubParams(e) {
    return (this._subParamsIdx[e] & 255) - (this._subParamsIdx[e] >> 8) > 0;
  }
  getSubParams(e) {
    let i = this._subParamsIdx[e] >> 8, s = this._subParamsIdx[e] & 255;
    return s - i > 0 ? this._subParams.subarray(i, s) : null;
  }
  getSubParamsAll() {
    let e = {};
    for (let i = 0; i < this.length; ++i) {
      let s = this._subParamsIdx[i] >> 8, r = this._subParamsIdx[i] & 255;
      r - s > 0 && (e[i] = this._subParams.slice(s, r));
    }
    return e;
  }
  addDigit(e) {
    let i;
    if (this._rejectDigits || !(i = this._digitIsSub ? this._subParamsLength : this.length) || this._digitIsSub && this._rejectSubDigits) return;
    let s = this._digitIsSub ? this._subParams : this.params, r = s[i - 1];
    s[i - 1] = ~r ? Math.min(r * 10 + e, zi) : e;
  }
}, Hi = [], tu = class {
  constructor() {
    this._state = 0, this._active = Hi, this._id = -1, this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
    }, this._stack = { paused: !1, loopPosition: 0, fallThrough: !1 };
  }
  registerHandler(e, i) {
    this._handlers[e] === void 0 && (this._handlers[e] = []);
    let s = this._handlers[e];
    return s.push(i), { dispose: () => {
      let r = s.indexOf(i);
      r !== -1 && s.splice(r, 1);
    } };
  }
  clearHandler(e) {
    this._handlers[e] && delete this._handlers[e];
  }
  setHandlerFallback(e) {
    this._handlerFb = e;
  }
  dispose() {
    this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
    }, this._active = Hi;
  }
  reset() {
    if (this._state === 2) for (let e = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e >= 0; --e) this._active[e].end(!1);
    this._stack.paused = !1, this._active = Hi, this._id = -1, this._state = 0;
  }
  _start() {
    if (this._active = this._handlers[this._id] || Hi, !this._active.length) this._handlerFb(this._id, "START");
    else for (let e = this._active.length - 1; e >= 0; e--) this._active[e].start();
  }
  _put(e, i, s) {
    if (!this._active.length) this._handlerFb(this._id, "PUT", qs(e, i, s));
    else for (let r = this._active.length - 1; r >= 0; r--) this._active[r].put(e, i, s);
  }
  start() {
    this.reset(), this._state = 1;
  }
  put(e, i, s) {
    if (this._state !== 3) {
      if (this._state === 1) for (; i < s; ) {
        let r = e[i++];
        if (r === 59) {
          this._state = 2, this._start();
          break;
        }
        if (r < 48 || 57 < r) {
          this._state = 3;
          return;
        }
        this._id === -1 && (this._id = 0), this._id = this._id * 10 + r - 48;
      }
      this._state === 2 && s - i > 0 && this._put(e, i, s);
    }
  }
  end(e, i = !0) {
    if (this._state !== 0) {
      if (this._state !== 3) if (this._state === 1 && this._start(), !this._active.length) this._handlerFb(this._id, "END", e);
      else {
        let s = !1, r = this._active.length - 1, n = !1;
        if (this._stack.paused && (r = this._stack.loopPosition - 1, s = i, n = this._stack.fallThrough, this._stack.paused = !1), !n && s === !1) {
          for (; r >= 0 && (s = this._active[r].end(e), s !== !0); r--) if (s instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = r, this._stack.fallThrough = !1, s;
          r--;
        }
        for (; r >= 0; r--) if (s = this._active[r].end(!1), s instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = r, this._stack.fallThrough = !0, s;
      }
      this._active = Hi, this._id = -1, this._state = 0;
    }
  }
}, st = class {
  constructor(e) {
    this._handler = e, this._data = "", this._hitLimit = !1;
  }
  start() {
    this._data = "", this._hitLimit = !1;
  }
  put(e, i, s) {
    this._hitLimit || (this._data += qs(e, i, s), this._data.length > 1e7 && (this._data = "", this._hitLimit = !0));
  }
  end(e) {
    let i = !1;
    if (this._hitLimit) i = !1;
    else if (e && (i = this._handler(this._data), i instanceof Promise)) return i.then((s) => (this._data = "", this._hitLimit = !1, s));
    return this._data = "", this._hitLimit = !1, i;
  }
}, Ui = [], iu = class {
  constructor() {
    this._handlers = /* @__PURE__ */ Object.create(null), this._active = Ui, this._ident = 0, this._handlerFb = () => {
    }, this._stack = { paused: !1, loopPosition: 0, fallThrough: !1 };
  }
  dispose() {
    this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
    }, this._active = Ui;
  }
  registerHandler(e, i) {
    this._handlers[e] === void 0 && (this._handlers[e] = []);
    let s = this._handlers[e];
    return s.push(i), { dispose: () => {
      let r = s.indexOf(i);
      r !== -1 && s.splice(r, 1);
    } };
  }
  clearHandler(e) {
    this._handlers[e] && delete this._handlers[e];
  }
  setHandlerFallback(e) {
    this._handlerFb = e;
  }
  reset() {
    if (this._active.length) for (let e = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e >= 0; --e) this._active[e].unhook(!1);
    this._stack.paused = !1, this._active = Ui, this._ident = 0;
  }
  hook(e, i) {
    if (this.reset(), this._ident = e, this._active = this._handlers[e] || Ui, !this._active.length) this._handlerFb(this._ident, "HOOK", i);
    else for (let s = this._active.length - 1; s >= 0; s--) this._active[s].hook(i);
  }
  put(e, i, s) {
    if (!this._active.length) this._handlerFb(this._ident, "PUT", qs(e, i, s));
    else for (let r = this._active.length - 1; r >= 0; r--) this._active[r].put(e, i, s);
  }
  unhook(e, i = !0) {
    if (!this._active.length) this._handlerFb(this._ident, "UNHOOK", e);
    else {
      let s = !1, r = this._active.length - 1, n = !1;
      if (this._stack.paused && (r = this._stack.loopPosition - 1, s = i, n = this._stack.fallThrough, this._stack.paused = !1), !n && s === !1) {
        for (; r >= 0 && (s = this._active[r].unhook(e), s !== !0); r--) if (s instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = r, this._stack.fallThrough = !1, s;
        r--;
      }
      for (; r >= 0; r--) if (s = this._active[r].unhook(!1), s instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = r, this._stack.fallThrough = !0, s;
    }
    this._active = Ui, this._ident = 0;
  }
}, Ji = new xh();
Ji.addParam(0);
var Io = class {
  constructor(t) {
    this._handler = t, this._data = "", this._params = Ji, this._hitLimit = !1;
  }
  hook(t) {
    this._params = t.length > 1 || t.params[0] ? t.clone() : Ji, this._data = "", this._hitLimit = !1;
  }
  put(t, e, i) {
    this._hitLimit || (this._data += qs(t, e, i), this._data.length > 1e7 && (this._data = "", this._hitLimit = !0));
  }
  unhook(t) {
    let e = !1;
    if (this._hitLimit) e = !1;
    else if (t && (e = this._handler(this._data, this._params), e instanceof Promise)) return e.then((i) => (this._params = Ji, this._data = "", this._hitLimit = !1, i));
    return this._params = Ji, this._data = "", this._hitLimit = !1, e;
  }
}, su = class {
  constructor(e) {
    this.table = new Uint8Array(e);
  }
  setDefault(e, i) {
    this.table.fill(e << 4 | i);
  }
  add(e, i, s, r) {
    this.table[i << 8 | e] = s << 4 | r;
  }
  addMany(e, i, s, r) {
    for (let n = 0; n < e.length; n++) this.table[i << 8 | e[n]] = s << 4 | r;
  }
}, dt = 160, ru = function() {
  let t = new su(4095), e = Array.apply(null, Array(256)).map((a, l) => l), i = (a, l) => e.slice(a, l), s = i(32, 127), r = i(0, 24);
  r.push(25), r.push.apply(r, i(28, 32));
  let n = i(0, 14), o;
  t.setDefault(1, 0), t.addMany(s, 0, 2, 0);
  for (o in n) t.addMany([24, 26, 153, 154], o, 3, 0), t.addMany(i(128, 144), o, 3, 0), t.addMany(i(144, 152), o, 3, 0), t.add(156, o, 0, 0), t.add(27, o, 11, 1), t.add(157, o, 4, 8), t.addMany([152, 158, 159], o, 0, 7), t.add(155, o, 11, 3), t.add(144, o, 11, 9);
  return t.addMany(r, 0, 3, 0), t.addMany(r, 1, 3, 1), t.add(127, 1, 0, 1), t.addMany(r, 8, 0, 8), t.addMany(r, 3, 3, 3), t.add(127, 3, 0, 3), t.addMany(r, 4, 3, 4), t.add(127, 4, 0, 4), t.addMany(r, 6, 3, 6), t.addMany(r, 5, 3, 5), t.add(127, 5, 0, 5), t.addMany(r, 2, 3, 2), t.add(127, 2, 0, 2), t.add(93, 1, 4, 8), t.addMany(s, 8, 5, 8), t.add(127, 8, 5, 8), t.addMany([156, 27, 24, 26, 7], 8, 6, 0), t.addMany(i(28, 32), 8, 0, 8), t.addMany([88, 94, 95], 1, 0, 7), t.addMany(s, 7, 0, 7), t.addMany(r, 7, 0, 7), t.add(156, 7, 0, 0), t.add(127, 7, 0, 7), t.add(91, 1, 11, 3), t.addMany(i(64, 127), 3, 7, 0), t.addMany(i(48, 60), 3, 8, 4), t.addMany([60, 61, 62, 63], 3, 9, 4), t.addMany(i(48, 60), 4, 8, 4), t.addMany(i(64, 127), 4, 7, 0), t.addMany([60, 61, 62, 63], 4, 0, 6), t.addMany(i(32, 64), 6, 0, 6), t.add(127, 6, 0, 6), t.addMany(i(64, 127), 6, 0, 0), t.addMany(i(32, 48), 3, 9, 5), t.addMany(i(32, 48), 5, 9, 5), t.addMany(i(48, 64), 5, 0, 6), t.addMany(i(64, 127), 5, 7, 0), t.addMany(i(32, 48), 4, 9, 5), t.addMany(i(32, 48), 1, 9, 2), t.addMany(i(32, 48), 2, 9, 2), t.addMany(i(48, 127), 2, 10, 0), t.addMany(i(48, 80), 1, 10, 0), t.addMany(i(81, 88), 1, 10, 0), t.addMany([89, 90, 92], 1, 10, 0), t.addMany(i(96, 127), 1, 10, 0), t.add(80, 1, 11, 9), t.addMany(r, 9, 0, 9), t.add(127, 9, 0, 9), t.addMany(i(28, 32), 9, 0, 9), t.addMany(i(32, 48), 9, 9, 12), t.addMany(i(48, 60), 9, 8, 10), t.addMany([60, 61, 62, 63], 9, 9, 10), t.addMany(r, 11, 0, 11), t.addMany(i(32, 128), 11, 0, 11), t.addMany(i(28, 32), 11, 0, 11), t.addMany(r, 10, 0, 10), t.add(127, 10, 0, 10), t.addMany(i(28, 32), 10, 0, 10), t.addMany(i(48, 60), 10, 8, 10), t.addMany([60, 61, 62, 63], 10, 0, 11), t.addMany(i(32, 48), 10, 9, 12), t.addMany(r, 12, 0, 12), t.add(127, 12, 0, 12), t.addMany(i(28, 32), 12, 0, 12), t.addMany(i(32, 48), 12, 9, 12), t.addMany(i(48, 64), 12, 0, 11), t.addMany(i(64, 127), 12, 12, 13), t.addMany(i(64, 127), 10, 12, 13), t.addMany(i(64, 127), 9, 12, 13), t.addMany(r, 13, 13, 13), t.addMany(s, 13, 13, 13), t.add(127, 13, 0, 13), t.addMany([27, 156, 24, 26], 13, 14, 0), t.add(dt, 0, 2, 0), t.add(dt, 8, 5, 8), t.add(dt, 6, 0, 6), t.add(dt, 11, 0, 11), t.add(dt, 13, 13, 13), t;
}(), nu = class extends K {
  constructor(e = ru) {
    super(), this._transitions = e, this._parseStack = { state: 0, handlers: [], handlerPos: 0, transition: 0, chunkPos: 0 }, this.initialState = 0, this.currentState = this.initialState, this._params = new xh(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, this._printHandlerFb = (i, s, r) => {
    }, this._executeHandlerFb = (i) => {
    }, this._csiHandlerFb = (i, s) => {
    }, this._escHandlerFb = (i) => {
    }, this._errorHandlerFb = (i) => i, this._printHandler = this._printHandlerFb, this._executeHandlers = /* @__PURE__ */ Object.create(null), this._csiHandlers = /* @__PURE__ */ Object.create(null), this._escHandlers = /* @__PURE__ */ Object.create(null), this._register(ne(() => {
      this._csiHandlers = /* @__PURE__ */ Object.create(null), this._executeHandlers = /* @__PURE__ */ Object.create(null), this._escHandlers = /* @__PURE__ */ Object.create(null);
    })), this._oscParser = this._register(new tu()), this._dcsParser = this._register(new iu()), this._errorHandler = this._errorHandlerFb, this.registerEscHandler({ final: "\\" }, () => !0);
  }
  _identifier(e, i = [64, 126]) {
    let s = 0;
    if (e.prefix) {
      if (e.prefix.length > 1) throw new Error("only one byte as prefix supported");
      if (s = e.prefix.charCodeAt(0), s && 60 > s || s > 63) throw new Error("prefix must be in range 0x3c .. 0x3f");
    }
    if (e.intermediates) {
      if (e.intermediates.length > 2) throw new Error("only two bytes as intermediates are supported");
      for (let n = 0; n < e.intermediates.length; ++n) {
        let o = e.intermediates.charCodeAt(n);
        if (32 > o || o > 47) throw new Error("intermediate must be in range 0x20 .. 0x2f");
        s <<= 8, s |= o;
      }
    }
    if (e.final.length !== 1) throw new Error("final must be a single byte");
    let r = e.final.charCodeAt(0);
    if (i[0] > r || r > i[1]) throw new Error(`final must be in range ${i[0]} .. ${i[1]}`);
    return s <<= 8, s |= r, s;
  }
  identToString(e) {
    let i = [];
    for (; e; ) i.push(String.fromCharCode(e & 255)), e >>= 8;
    return i.reverse().join("");
  }
  setPrintHandler(e) {
    this._printHandler = e;
  }
  clearPrintHandler() {
    this._printHandler = this._printHandlerFb;
  }
  registerEscHandler(e, i) {
    let s = this._identifier(e, [48, 126]);
    this._escHandlers[s] === void 0 && (this._escHandlers[s] = []);
    let r = this._escHandlers[s];
    return r.push(i), { dispose: () => {
      let n = r.indexOf(i);
      n !== -1 && r.splice(n, 1);
    } };
  }
  clearEscHandler(e) {
    this._escHandlers[this._identifier(e, [48, 126])] && delete this._escHandlers[this._identifier(e, [48, 126])];
  }
  setEscHandlerFallback(e) {
    this._escHandlerFb = e;
  }
  setExecuteHandler(e, i) {
    this._executeHandlers[e.charCodeAt(0)] = i;
  }
  clearExecuteHandler(e) {
    this._executeHandlers[e.charCodeAt(0)] && delete this._executeHandlers[e.charCodeAt(0)];
  }
  setExecuteHandlerFallback(e) {
    this._executeHandlerFb = e;
  }
  registerCsiHandler(e, i) {
    let s = this._identifier(e);
    this._csiHandlers[s] === void 0 && (this._csiHandlers[s] = []);
    let r = this._csiHandlers[s];
    return r.push(i), { dispose: () => {
      let n = r.indexOf(i);
      n !== -1 && r.splice(n, 1);
    } };
  }
  clearCsiHandler(e) {
    this._csiHandlers[this._identifier(e)] && delete this._csiHandlers[this._identifier(e)];
  }
  setCsiHandlerFallback(e) {
    this._csiHandlerFb = e;
  }
  registerDcsHandler(e, i) {
    return this._dcsParser.registerHandler(this._identifier(e), i);
  }
  clearDcsHandler(e) {
    this._dcsParser.clearHandler(this._identifier(e));
  }
  setDcsHandlerFallback(e) {
    this._dcsParser.setHandlerFallback(e);
  }
  registerOscHandler(e, i) {
    return this._oscParser.registerHandler(e, i);
  }
  clearOscHandler(e) {
    this._oscParser.clearHandler(e);
  }
  setOscHandlerFallback(e) {
    this._oscParser.setHandlerFallback(e);
  }
  setErrorHandler(e) {
    this._errorHandler = e;
  }
  clearErrorHandler() {
    this._errorHandler = this._errorHandlerFb;
  }
  reset() {
    this.currentState = this.initialState, this._oscParser.reset(), this._dcsParser.reset(), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, this._parseStack.state !== 0 && (this._parseStack.state = 2, this._parseStack.handlers = []);
  }
  _preserveStack(e, i, s, r, n) {
    this._parseStack.state = e, this._parseStack.handlers = i, this._parseStack.handlerPos = s, this._parseStack.transition = r, this._parseStack.chunkPos = n;
  }
  parse(e, i, s) {
    let r = 0, n = 0, o = 0, a;
    if (this._parseStack.state) if (this._parseStack.state === 2) this._parseStack.state = 0, o = this._parseStack.chunkPos + 1;
    else {
      if (s === void 0 || this._parseStack.state === 1) throw this._parseStack.state = 1, new Error("improper continuation due to previous async handler, giving up parsing");
      let l = this._parseStack.handlers, h = this._parseStack.handlerPos - 1;
      switch (this._parseStack.state) {
        case 3:
          if (s === !1 && h > -1) {
            for (; h >= 0 && (a = l[h](this._params), a !== !0); h--) if (a instanceof Promise) return this._parseStack.handlerPos = h, a;
          }
          this._parseStack.handlers = [];
          break;
        case 4:
          if (s === !1 && h > -1) {
            for (; h >= 0 && (a = l[h](), a !== !0); h--) if (a instanceof Promise) return this._parseStack.handlerPos = h, a;
          }
          this._parseStack.handlers = [];
          break;
        case 6:
          if (r = e[this._parseStack.chunkPos], a = this._dcsParser.unhook(r !== 24 && r !== 26, s), a) return a;
          r === 27 && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
          break;
        case 5:
          if (r = e[this._parseStack.chunkPos], a = this._oscParser.end(r !== 24 && r !== 26, s), a) return a;
          r === 27 && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
          break;
      }
      this._parseStack.state = 0, o = this._parseStack.chunkPos + 1, this.precedingJoinState = 0, this.currentState = this._parseStack.transition & 15;
    }
    for (let l = o; l < i; ++l) {
      switch (r = e[l], n = this._transitions.table[this.currentState << 8 | (r < 160 ? r : dt)], n >> 4) {
        case 2:
          for (let g = l + 1; ; ++g) {
            if (g >= i || (r = e[g]) < 32 || r > 126 && r < dt) {
              this._printHandler(e, l, g), l = g - 1;
              break;
            }
            if (++g >= i || (r = e[g]) < 32 || r > 126 && r < dt) {
              this._printHandler(e, l, g), l = g - 1;
              break;
            }
            if (++g >= i || (r = e[g]) < 32 || r > 126 && r < dt) {
              this._printHandler(e, l, g), l = g - 1;
              break;
            }
            if (++g >= i || (r = e[g]) < 32 || r > 126 && r < dt) {
              this._printHandler(e, l, g), l = g - 1;
              break;
            }
          }
          break;
        case 3:
          this._executeHandlers[r] ? this._executeHandlers[r]() : this._executeHandlerFb(r), this.precedingJoinState = 0;
          break;
        case 0:
          break;
        case 1:
          if (this._errorHandler({ position: l, code: r, currentState: this.currentState, collect: this._collect, params: this._params, abort: !1 }).abort) return;
          break;
        case 7:
          let h = this._csiHandlers[this._collect << 8 | r], c = h ? h.length - 1 : -1;
          for (; c >= 0 && (a = h[c](this._params), a !== !0); c--) if (a instanceof Promise) return this._preserveStack(3, h, c, n, l), a;
          c < 0 && this._csiHandlerFb(this._collect << 8 | r, this._params), this.precedingJoinState = 0;
          break;
        case 8:
          do
            switch (r) {
              case 59:
                this._params.addParam(0);
                break;
              case 58:
                this._params.addSubParam(-1);
                break;
              default:
                this._params.addDigit(r - 48);
            }
          while (++l < i && (r = e[l]) > 47 && r < 60);
          l--;
          break;
        case 9:
          this._collect <<= 8, this._collect |= r;
          break;
        case 10:
          let d = this._escHandlers[this._collect << 8 | r], u = d ? d.length - 1 : -1;
          for (; u >= 0 && (a = d[u](), a !== !0); u--) if (a instanceof Promise) return this._preserveStack(4, d, u, n, l), a;
          u < 0 && this._escHandlerFb(this._collect << 8 | r), this.precedingJoinState = 0;
          break;
        case 11:
          this._params.reset(), this._params.addParam(0), this._collect = 0;
          break;
        case 12:
          this._dcsParser.hook(this._collect << 8 | r, this._params);
          break;
        case 13:
          for (let g = l + 1; ; ++g) if (g >= i || (r = e[g]) === 24 || r === 26 || r === 27 || r > 127 && r < dt) {
            this._dcsParser.put(e, l, g), l = g - 1;
            break;
          }
          break;
        case 14:
          if (a = this._dcsParser.unhook(r !== 24 && r !== 26), a) return this._preserveStack(6, [], 0, n, l), a;
          r === 27 && (n |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
          break;
        case 4:
          this._oscParser.start();
          break;
        case 5:
          for (let g = l + 1; ; g++) if (g >= i || (r = e[g]) < 32 || r > 127 && r < dt) {
            this._oscParser.put(e, l, g), l = g - 1;
            break;
          }
          break;
        case 6:
          if (a = this._oscParser.end(r !== 24 && r !== 26), a) return this._preserveStack(5, [], 0, n, l), a;
          r === 27 && (n |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
          break;
      }
      this.currentState = n & 15;
    }
  }
}, ou = /^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/, au = /^[\da-f]+$/;
function $o(t) {
  if (!t) return;
  let e = t.toLowerCase();
  if (e.indexOf("rgb:") === 0) {
    e = e.slice(4);
    let i = ou.exec(e);
    if (i) {
      let s = i[1] ? 15 : i[4] ? 255 : i[7] ? 4095 : 65535;
      return [Math.round(parseInt(i[1] || i[4] || i[7] || i[10], 16) / s * 255), Math.round(parseInt(i[2] || i[5] || i[8] || i[11], 16) / s * 255), Math.round(parseInt(i[3] || i[6] || i[9] || i[12], 16) / s * 255)];
    }
  } else if (e.indexOf("#") === 0 && (e = e.slice(1), au.exec(e) && [3, 6, 9, 12].includes(e.length))) {
    let i = e.length / 3, s = [0, 0, 0];
    for (let r = 0; r < 3; ++r) {
      let n = parseInt(e.slice(i * r, i * r + i), 16);
      s[r] = i === 1 ? n << 4 : i === 2 ? n : i === 3 ? n >> 4 : n >> 8;
    }
    return s;
  }
}
function ur(t, e) {
  let i = t.toString(16), s = i.length < 2 ? "0" + i : i;
  switch (e) {
    case 4:
      return i[0];
    case 8:
      return s;
    case 12:
      return (s + s).slice(0, 3);
    default:
      return s + s;
  }
}
function hu(t, e = 16) {
  let [i, s, r] = t;
  return `rgb:${ur(i, e)}/${ur(s, e)}/${ur(r, e)}`;
}
var lu = { "(": 0, ")": 1, "*": 2, "+": 3, "-": 1, ".": 2 }, qt = 131072, Fo = 10;
function No(t, e) {
  if (t > 24) return e.setWinLines || !1;
  switch (t) {
    case 1:
      return !!e.restoreWin;
    case 2:
      return !!e.minimizeWin;
    case 3:
      return !!e.setWinPosition;
    case 4:
      return !!e.setWinSizePixels;
    case 5:
      return !!e.raiseWin;
    case 6:
      return !!e.lowerWin;
    case 7:
      return !!e.refreshWin;
    case 8:
      return !!e.setWinSizeChars;
    case 9:
      return !!e.maximizeWin;
    case 10:
      return !!e.fullscreenWin;
    case 11:
      return !!e.getWinState;
    case 13:
      return !!e.getWinPosition;
    case 14:
      return !!e.getWinSizePixels;
    case 15:
      return !!e.getScreenSizePixels;
    case 16:
      return !!e.getCellSizePixels;
    case 18:
      return !!e.getWinSizeChars;
    case 19:
      return !!e.getScreenSizeChars;
    case 20:
      return !!e.getIconTitle;
    case 21:
      return !!e.getWinTitle;
    case 22:
      return !!e.pushTitle;
    case 23:
      return !!e.popTitle;
    case 24:
      return !!e.setWinLines;
  }
  return !1;
}
var Wo = 5e3, zo = 0, cu = class extends K {
  constructor(t, e, i, s, r, n, o, a, l = new nu()) {
    super(), this._bufferService = t, this._charsetService = e, this._coreService = i, this._logService = s, this._optionsService = r, this._oscLinkService = n, this._coreMouseService = o, this._unicodeService = a, this._parser = l, this._parseBuffer = new Uint32Array(4096), this._stringDecoder = new Rl(), this._utf8Decoder = new Bl(), this._windowTitle = "", this._iconName = "", this._windowTitleStack = [], this._iconNameStack = [], this._curAttrData = me.clone(), this._eraseAttrDataInternal = me.clone(), this._onRequestBell = this._register(new O()), this.onRequestBell = this._onRequestBell.event, this._onRequestRefreshRows = this._register(new O()), this.onRequestRefreshRows = this._onRequestRefreshRows.event, this._onRequestReset = this._register(new O()), this.onRequestReset = this._onRequestReset.event, this._onRequestSendFocus = this._register(new O()), this.onRequestSendFocus = this._onRequestSendFocus.event, this._onRequestSyncScrollBar = this._register(new O()), this.onRequestSyncScrollBar = this._onRequestSyncScrollBar.event, this._onRequestWindowsOptionsReport = this._register(new O()), this.onRequestWindowsOptionsReport = this._onRequestWindowsOptionsReport.event, this._onA11yChar = this._register(new O()), this.onA11yChar = this._onA11yChar.event, this._onA11yTab = this._register(new O()), this.onA11yTab = this._onA11yTab.event, this._onCursorMove = this._register(new O()), this.onCursorMove = this._onCursorMove.event, this._onLineFeed = this._register(new O()), this.onLineFeed = this._onLineFeed.event, this._onScroll = this._register(new O()), this.onScroll = this._onScroll.event, this._onTitleChange = this._register(new O()), this.onTitleChange = this._onTitleChange.event, this._onColor = this._register(new O()), this.onColor = this._onColor.event, this._parseStack = { paused: !1, cursorStartX: 0, cursorStartY: 0, decodedLength: 0, position: 0 }, this._specialColors = [256, 257, 258], this._register(this._parser), this._dirtyRowTracker = new dn(this._bufferService), this._activeBuffer = this._bufferService.buffer, this._register(this._bufferService.buffers.onBufferActivate((h) => this._activeBuffer = h.activeBuffer)), this._parser.setCsiHandlerFallback((h, c) => {
      this._logService.debug("Unknown CSI code: ", { identifier: this._parser.identToString(h), params: c.toArray() });
    }), this._parser.setEscHandlerFallback((h) => {
      this._logService.debug("Unknown ESC code: ", { identifier: this._parser.identToString(h) });
    }), this._parser.setExecuteHandlerFallback((h) => {
      this._logService.debug("Unknown EXECUTE code: ", { code: h });
    }), this._parser.setOscHandlerFallback((h, c, d) => {
      this._logService.debug("Unknown OSC code: ", { identifier: h, action: c, data: d });
    }), this._parser.setDcsHandlerFallback((h, c, d) => {
      c === "HOOK" && (d = d.toArray()), this._logService.debug("Unknown DCS code: ", { identifier: this._parser.identToString(h), action: c, payload: d });
    }), this._parser.setPrintHandler((h, c, d) => this.print(h, c, d)), this._parser.registerCsiHandler({ final: "@" }, (h) => this.insertChars(h)), this._parser.registerCsiHandler({ intermediates: " ", final: "@" }, (h) => this.scrollLeft(h)), this._parser.registerCsiHandler({ final: "A" }, (h) => this.cursorUp(h)), this._parser.registerCsiHandler({ intermediates: " ", final: "A" }, (h) => this.scrollRight(h)), this._parser.registerCsiHandler({ final: "B" }, (h) => this.cursorDown(h)), this._parser.registerCsiHandler({ final: "C" }, (h) => this.cursorForward(h)), this._parser.registerCsiHandler({ final: "D" }, (h) => this.cursorBackward(h)), this._parser.registerCsiHandler({ final: "E" }, (h) => this.cursorNextLine(h)), this._parser.registerCsiHandler({ final: "F" }, (h) => this.cursorPrecedingLine(h)), this._parser.registerCsiHandler({ final: "G" }, (h) => this.cursorCharAbsolute(h)), this._parser.registerCsiHandler({ final: "H" }, (h) => this.cursorPosition(h)), this._parser.registerCsiHandler({ final: "I" }, (h) => this.cursorForwardTab(h)), this._parser.registerCsiHandler({ final: "J" }, (h) => this.eraseInDisplay(h, !1)), this._parser.registerCsiHandler({ prefix: "?", final: "J" }, (h) => this.eraseInDisplay(h, !0)), this._parser.registerCsiHandler({ final: "K" }, (h) => this.eraseInLine(h, !1)), this._parser.registerCsiHandler({ prefix: "?", final: "K" }, (h) => this.eraseInLine(h, !0)), this._parser.registerCsiHandler({ final: "L" }, (h) => this.insertLines(h)), this._parser.registerCsiHandler({ final: "M" }, (h) => this.deleteLines(h)), this._parser.registerCsiHandler({ final: "P" }, (h) => this.deleteChars(h)), this._parser.registerCsiHandler({ final: "S" }, (h) => this.scrollUp(h)), this._parser.registerCsiHandler({ final: "T" }, (h) => this.scrollDown(h)), this._parser.registerCsiHandler({ final: "X" }, (h) => this.eraseChars(h)), this._parser.registerCsiHandler({ final: "Z" }, (h) => this.cursorBackwardTab(h)), this._parser.registerCsiHandler({ final: "`" }, (h) => this.charPosAbsolute(h)), this._parser.registerCsiHandler({ final: "a" }, (h) => this.hPositionRelative(h)), this._parser.registerCsiHandler({ final: "b" }, (h) => this.repeatPrecedingCharacter(h)), this._parser.registerCsiHandler({ final: "c" }, (h) => this.sendDeviceAttributesPrimary(h)), this._parser.registerCsiHandler({ prefix: ">", final: "c" }, (h) => this.sendDeviceAttributesSecondary(h)), this._parser.registerCsiHandler({ final: "d" }, (h) => this.linePosAbsolute(h)), this._parser.registerCsiHandler({ final: "e" }, (h) => this.vPositionRelative(h)), this._parser.registerCsiHandler({ final: "f" }, (h) => this.hVPosition(h)), this._parser.registerCsiHandler({ final: "g" }, (h) => this.tabClear(h)), this._parser.registerCsiHandler({ final: "h" }, (h) => this.setMode(h)), this._parser.registerCsiHandler({ prefix: "?", final: "h" }, (h) => this.setModePrivate(h)), this._parser.registerCsiHandler({ final: "l" }, (h) => this.resetMode(h)), this._parser.registerCsiHandler({ prefix: "?", final: "l" }, (h) => this.resetModePrivate(h)), this._parser.registerCsiHandler({ final: "m" }, (h) => this.charAttributes(h)), this._parser.registerCsiHandler({ final: "n" }, (h) => this.deviceStatus(h)), this._parser.registerCsiHandler({ prefix: "?", final: "n" }, (h) => this.deviceStatusPrivate(h)), this._parser.registerCsiHandler({ intermediates: "!", final: "p" }, (h) => this.softReset(h)), this._parser.registerCsiHandler({ intermediates: " ", final: "q" }, (h) => this.setCursorStyle(h)), this._parser.registerCsiHandler({ final: "r" }, (h) => this.setScrollRegion(h)), this._parser.registerCsiHandler({ final: "s" }, (h) => this.saveCursor(h)), this._parser.registerCsiHandler({ final: "t" }, (h) => this.windowOptions(h)), this._parser.registerCsiHandler({ final: "u" }, (h) => this.restoreCursor(h)), this._parser.registerCsiHandler({ intermediates: "'", final: "}" }, (h) => this.insertColumns(h)), this._parser.registerCsiHandler({ intermediates: "'", final: "~" }, (h) => this.deleteColumns(h)), this._parser.registerCsiHandler({ intermediates: '"', final: "q" }, (h) => this.selectProtected(h)), this._parser.registerCsiHandler({ intermediates: "$", final: "p" }, (h) => this.requestMode(h, !0)), this._parser.registerCsiHandler({ prefix: "?", intermediates: "$", final: "p" }, (h) => this.requestMode(h, !1)), this._parser.setExecuteHandler(M.BEL, () => this.bell()), this._parser.setExecuteHandler(M.LF, () => this.lineFeed()), this._parser.setExecuteHandler(M.VT, () => this.lineFeed()), this._parser.setExecuteHandler(M.FF, () => this.lineFeed()), this._parser.setExecuteHandler(M.CR, () => this.carriageReturn()), this._parser.setExecuteHandler(M.BS, () => this.backspace()), this._parser.setExecuteHandler(M.HT, () => this.tab()), this._parser.setExecuteHandler(M.SO, () => this.shiftOut()), this._parser.setExecuteHandler(M.SI, () => this.shiftIn()), this._parser.setExecuteHandler(Ms.IND, () => this.index()), this._parser.setExecuteHandler(Ms.NEL, () => this.nextLine()), this._parser.setExecuteHandler(Ms.HTS, () => this.tabSet()), this._parser.registerOscHandler(0, new st((h) => (this.setTitle(h), this.setIconName(h), !0))), this._parser.registerOscHandler(1, new st((h) => this.setIconName(h))), this._parser.registerOscHandler(2, new st((h) => this.setTitle(h))), this._parser.registerOscHandler(4, new st((h) => this.setOrReportIndexedColor(h))), this._parser.registerOscHandler(8, new st((h) => this.setHyperlink(h))), this._parser.registerOscHandler(10, new st((h) => this.setOrReportFgColor(h))), this._parser.registerOscHandler(11, new st((h) => this.setOrReportBgColor(h))), this._parser.registerOscHandler(12, new st((h) => this.setOrReportCursorColor(h))), this._parser.registerOscHandler(104, new st((h) => this.restoreIndexedColor(h))), this._parser.registerOscHandler(110, new st((h) => this.restoreFgColor(h))), this._parser.registerOscHandler(111, new st((h) => this.restoreBgColor(h))), this._parser.registerOscHandler(112, new st((h) => this.restoreCursorColor(h))), this._parser.registerEscHandler({ final: "7" }, () => this.saveCursor()), this._parser.registerEscHandler({ final: "8" }, () => this.restoreCursor()), this._parser.registerEscHandler({ final: "D" }, () => this.index()), this._parser.registerEscHandler({ final: "E" }, () => this.nextLine()), this._parser.registerEscHandler({ final: "H" }, () => this.tabSet()), this._parser.registerEscHandler({ final: "M" }, () => this.reverseIndex()), this._parser.registerEscHandler({ final: "=" }, () => this.keypadApplicationMode()), this._parser.registerEscHandler({ final: ">" }, () => this.keypadNumericMode()), this._parser.registerEscHandler({ final: "c" }, () => this.fullReset()), this._parser.registerEscHandler({ final: "n" }, () => this.setgLevel(2)), this._parser.registerEscHandler({ final: "o" }, () => this.setgLevel(3)), this._parser.registerEscHandler({ final: "|" }, () => this.setgLevel(3)), this._parser.registerEscHandler({ final: "}" }, () => this.setgLevel(2)), this._parser.registerEscHandler({ final: "~" }, () => this.setgLevel(1)), this._parser.registerEscHandler({ intermediates: "%", final: "@" }, () => this.selectDefaultCharset()), this._parser.registerEscHandler({ intermediates: "%", final: "G" }, () => this.selectDefaultCharset());
    for (let h in xe) this._parser.registerEscHandler({ intermediates: "(", final: h }, () => this.selectCharset("(" + h)), this._parser.registerEscHandler({ intermediates: ")", final: h }, () => this.selectCharset(")" + h)), this._parser.registerEscHandler({ intermediates: "*", final: h }, () => this.selectCharset("*" + h)), this._parser.registerEscHandler({ intermediates: "+", final: h }, () => this.selectCharset("+" + h)), this._parser.registerEscHandler({ intermediates: "-", final: h }, () => this.selectCharset("-" + h)), this._parser.registerEscHandler({ intermediates: ".", final: h }, () => this.selectCharset("." + h)), this._parser.registerEscHandler({ intermediates: "/", final: h }, () => this.selectCharset("/" + h));
    this._parser.registerEscHandler({ intermediates: "#", final: "8" }, () => this.screenAlignmentPattern()), this._parser.setErrorHandler((h) => (this._logService.error("Parsing error: ", h), h)), this._parser.registerDcsHandler({ intermediates: "$", final: "q" }, new Io((h, c) => this.requestStatusString(h, c)));
  }
  getAttrData() {
    return this._curAttrData;
  }
  _preserveStack(t, e, i, s) {
    this._parseStack.paused = !0, this._parseStack.cursorStartX = t, this._parseStack.cursorStartY = e, this._parseStack.decodedLength = i, this._parseStack.position = s;
  }
  _logSlowResolvingAsync(t) {
    this._logService.logLevel <= 3 && Promise.race([t, new Promise((e, i) => setTimeout(() => i("#SLOW_TIMEOUT"), Wo))]).catch((e) => {
      if (e !== "#SLOW_TIMEOUT") throw e;
      console.warn(`async parser handler taking longer than ${Wo} ms`);
    });
  }
  _getCurrentLinkId() {
    return this._curAttrData.extended.urlId;
  }
  parse(t, e) {
    let i, s = this._activeBuffer.x, r = this._activeBuffer.y, n = 0, o = this._parseStack.paused;
    if (o) {
      if (i = this._parser.parse(this._parseBuffer, this._parseStack.decodedLength, e)) return this._logSlowResolvingAsync(i), i;
      s = this._parseStack.cursorStartX, r = this._parseStack.cursorStartY, this._parseStack.paused = !1, t.length > qt && (n = this._parseStack.position + qt);
    }
    if (this._logService.logLevel <= 1 && this._logService.debug(`parsing data ${typeof t == "string" ? ` "${t}"` : ` "${Array.prototype.map.call(t, (h) => String.fromCharCode(h)).join("")}"`}`), this._logService.logLevel === 0 && this._logService.trace("parsing data (codes)", typeof t == "string" ? t.split("").map((h) => h.charCodeAt(0)) : t), this._parseBuffer.length < t.length && this._parseBuffer.length < qt && (this._parseBuffer = new Uint32Array(Math.min(t.length, qt))), o || this._dirtyRowTracker.clearRange(), t.length > qt) for (let h = n; h < t.length; h += qt) {
      let c = h + qt < t.length ? h + qt : t.length, d = typeof t == "string" ? this._stringDecoder.decode(t.substring(h, c), this._parseBuffer) : this._utf8Decoder.decode(t.subarray(h, c), this._parseBuffer);
      if (i = this._parser.parse(this._parseBuffer, d)) return this._preserveStack(s, r, d, h), this._logSlowResolvingAsync(i), i;
    }
    else if (!o) {
      let h = typeof t == "string" ? this._stringDecoder.decode(t, this._parseBuffer) : this._utf8Decoder.decode(t, this._parseBuffer);
      if (i = this._parser.parse(this._parseBuffer, h)) return this._preserveStack(s, r, h, 0), this._logSlowResolvingAsync(i), i;
    }
    (this._activeBuffer.x !== s || this._activeBuffer.y !== r) && this._onCursorMove.fire();
    let a = this._dirtyRowTracker.end + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp), l = this._dirtyRowTracker.start + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
    l < this._bufferService.rows && this._onRequestRefreshRows.fire({ start: Math.min(l, this._bufferService.rows - 1), end: Math.min(a, this._bufferService.rows - 1) });
  }
  print(t, e, i) {
    let s, r, n = this._charsetService.charset, o = this._optionsService.rawOptions.screenReaderMode, a = this._bufferService.cols, l = this._coreService.decPrivateModes.wraparound, h = this._coreService.modes.insertMode, c = this._curAttrData, d = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
    this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._activeBuffer.x && i - e > 0 && d.getWidth(this._activeBuffer.x - 1) === 2 && d.setCellFromCodepoint(this._activeBuffer.x - 1, 0, 1, c);
    let u = this._parser.precedingJoinState;
    for (let g = e; g < i; ++g) {
      if (s = t[g], s < 127 && n) {
        let T = n[String.fromCharCode(s)];
        T && (s = T.charCodeAt(0));
      }
      let f = this._unicodeService.charProperties(s, u);
      r = si.extractWidth(f);
      let b = si.extractShouldJoin(f), E = b ? si.extractWidth(u) : 0;
      if (u = f, o && this._onA11yChar.fire(jt(s)), this._getCurrentLinkId() && this._oscLinkService.addLineToLink(this._getCurrentLinkId(), this._activeBuffer.ybase + this._activeBuffer.y), this._activeBuffer.x + r - E > a) {
        if (l) {
          let T = d, A = this._activeBuffer.x - E;
          for (this._activeBuffer.x = E, this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData(), !0)) : (this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !0), d = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y), E > 0 && d instanceof Xi && d.copyCellsFrom(T, A, 0, E, !1); A < a; ) T.setCellFromCodepoint(A++, 0, 1, c);
        } else if (this._activeBuffer.x = a - 1, r === 2) continue;
      }
      if (b && this._activeBuffer.x) {
        let T = d.getWidth(this._activeBuffer.x - 1) ? 1 : 2;
        d.addCodepointToCell(this._activeBuffer.x - T, s, r);
        for (let A = r - E; --A >= 0; ) d.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, c);
        continue;
      }
      if (h && (d.insertCells(this._activeBuffer.x, r - E, this._activeBuffer.getNullCell(c)), d.getWidth(a - 1) === 2 && d.setCellFromCodepoint(a - 1, 0, 1, c)), d.setCellFromCodepoint(this._activeBuffer.x++, s, r, c), r > 0) for (; --r; ) d.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, c);
    }
    this._parser.precedingJoinState = u, this._activeBuffer.x < a && i - e > 0 && d.getWidth(this._activeBuffer.x) === 0 && !d.hasContent(this._activeBuffer.x) && d.setCellFromCodepoint(this._activeBuffer.x, 0, 1, c), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
  }
  registerCsiHandler(t, e) {
    return t.final === "t" && !t.prefix && !t.intermediates ? this._parser.registerCsiHandler(t, (i) => No(i.params[0], this._optionsService.rawOptions.windowOptions) ? e(i) : !0) : this._parser.registerCsiHandler(t, e);
  }
  registerDcsHandler(t, e) {
    return this._parser.registerDcsHandler(t, new Io(e));
  }
  registerEscHandler(t, e) {
    return this._parser.registerEscHandler(t, e);
  }
  registerOscHandler(t, e) {
    return this._parser.registerOscHandler(t, new st(e));
  }
  bell() {
    return this._onRequestBell.fire(), !0;
  }
  lineFeed() {
    return this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._optionsService.rawOptions.convertEol && (this._activeBuffer.x = 0), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows ? this._activeBuffer.y = this._bufferService.rows - 1 : this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !1, this._activeBuffer.x >= this._bufferService.cols && this._activeBuffer.x--, this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._onLineFeed.fire(), !0;
  }
  carriageReturn() {
    return this._activeBuffer.x = 0, !0;
  }
  backspace() {
    var t;
    if (!this._coreService.decPrivateModes.reverseWraparound) return this._restrictCursor(), this._activeBuffer.x > 0 && this._activeBuffer.x--, !0;
    if (this._restrictCursor(this._bufferService.cols), this._activeBuffer.x > 0) this._activeBuffer.x--;
    else if (this._activeBuffer.x === 0 && this._activeBuffer.y > this._activeBuffer.scrollTop && this._activeBuffer.y <= this._activeBuffer.scrollBottom && ((t = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y)) != null && t.isWrapped)) {
      this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !1, this._activeBuffer.y--, this._activeBuffer.x = this._bufferService.cols - 1;
      let e = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
      e.hasWidth(this._activeBuffer.x) && !e.hasContent(this._activeBuffer.x) && this._activeBuffer.x--;
    }
    return this._restrictCursor(), !0;
  }
  tab() {
    if (this._activeBuffer.x >= this._bufferService.cols) return !0;
    let t = this._activeBuffer.x;
    return this._activeBuffer.x = this._activeBuffer.nextStop(), this._optionsService.rawOptions.screenReaderMode && this._onA11yTab.fire(this._activeBuffer.x - t), !0;
  }
  shiftOut() {
    return this._charsetService.setgLevel(1), !0;
  }
  shiftIn() {
    return this._charsetService.setgLevel(0), !0;
  }
  _restrictCursor(t = this._bufferService.cols - 1) {
    this._activeBuffer.x = Math.min(t, Math.max(0, this._activeBuffer.x)), this._activeBuffer.y = this._coreService.decPrivateModes.origin ? Math.min(this._activeBuffer.scrollBottom, Math.max(this._activeBuffer.scrollTop, this._activeBuffer.y)) : Math.min(this._bufferService.rows - 1, Math.max(0, this._activeBuffer.y)), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
  }
  _setCursor(t, e) {
    this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._coreService.decPrivateModes.origin ? (this._activeBuffer.x = t, this._activeBuffer.y = this._activeBuffer.scrollTop + e) : (this._activeBuffer.x = t, this._activeBuffer.y = e), this._restrictCursor(), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
  }
  _moveCursor(t, e) {
    this._restrictCursor(), this._setCursor(this._activeBuffer.x + t, this._activeBuffer.y + e);
  }
  cursorUp(t) {
    let e = this._activeBuffer.y - this._activeBuffer.scrollTop;
    return e >= 0 ? this._moveCursor(0, -Math.min(e, t.params[0] || 1)) : this._moveCursor(0, -(t.params[0] || 1)), !0;
  }
  cursorDown(t) {
    let e = this._activeBuffer.scrollBottom - this._activeBuffer.y;
    return e >= 0 ? this._moveCursor(0, Math.min(e, t.params[0] || 1)) : this._moveCursor(0, t.params[0] || 1), !0;
  }
  cursorForward(t) {
    return this._moveCursor(t.params[0] || 1, 0), !0;
  }
  cursorBackward(t) {
    return this._moveCursor(-(t.params[0] || 1), 0), !0;
  }
  cursorNextLine(t) {
    return this.cursorDown(t), this._activeBuffer.x = 0, !0;
  }
  cursorPrecedingLine(t) {
    return this.cursorUp(t), this._activeBuffer.x = 0, !0;
  }
  cursorCharAbsolute(t) {
    return this._setCursor((t.params[0] || 1) - 1, this._activeBuffer.y), !0;
  }
  cursorPosition(t) {
    return this._setCursor(t.length >= 2 ? (t.params[1] || 1) - 1 : 0, (t.params[0] || 1) - 1), !0;
  }
  charPosAbsolute(t) {
    return this._setCursor((t.params[0] || 1) - 1, this._activeBuffer.y), !0;
  }
  hPositionRelative(t) {
    return this._moveCursor(t.params[0] || 1, 0), !0;
  }
  linePosAbsolute(t) {
    return this._setCursor(this._activeBuffer.x, (t.params[0] || 1) - 1), !0;
  }
  vPositionRelative(t) {
    return this._moveCursor(0, t.params[0] || 1), !0;
  }
  hVPosition(t) {
    return this.cursorPosition(t), !0;
  }
  tabClear(t) {
    let e = t.params[0];
    return e === 0 ? delete this._activeBuffer.tabs[this._activeBuffer.x] : e === 3 && (this._activeBuffer.tabs = {}), !0;
  }
  cursorForwardTab(t) {
    if (this._activeBuffer.x >= this._bufferService.cols) return !0;
    let e = t.params[0] || 1;
    for (; e--; ) this._activeBuffer.x = this._activeBuffer.nextStop();
    return !0;
  }
  cursorBackwardTab(t) {
    if (this._activeBuffer.x >= this._bufferService.cols) return !0;
    let e = t.params[0] || 1;
    for (; e--; ) this._activeBuffer.x = this._activeBuffer.prevStop();
    return !0;
  }
  selectProtected(t) {
    let e = t.params[0];
    return e === 1 && (this._curAttrData.bg |= 536870912), (e === 2 || e === 0) && (this._curAttrData.bg &= -536870913), !0;
  }
  _eraseInBufferLine(t, e, i, s = !1, r = !1) {
    let n = this._activeBuffer.lines.get(this._activeBuffer.ybase + t);
    n.replaceCells(e, i, this._activeBuffer.getNullCell(this._eraseAttrData()), r), s && (n.isWrapped = !1);
  }
  _resetBufferLine(t, e = !1) {
    let i = this._activeBuffer.lines.get(this._activeBuffer.ybase + t);
    i && (i.fill(this._activeBuffer.getNullCell(this._eraseAttrData()), e), this._bufferService.buffer.clearMarkers(this._activeBuffer.ybase + t), i.isWrapped = !1);
  }
  eraseInDisplay(t, e = !1) {
    var s;
    this._restrictCursor(this._bufferService.cols);
    let i;
    switch (t.params[0]) {
      case 0:
        for (i = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i), this._eraseInBufferLine(i++, this._activeBuffer.x, this._bufferService.cols, this._activeBuffer.x === 0, e); i < this._bufferService.rows; i++) this._resetBufferLine(i, e);
        this._dirtyRowTracker.markDirty(i);
        break;
      case 1:
        for (i = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i), this._eraseInBufferLine(i, 0, this._activeBuffer.x + 1, !0, e), this._activeBuffer.x + 1 >= this._bufferService.cols && (this._activeBuffer.lines.get(i + 1).isWrapped = !1); i--; ) this._resetBufferLine(i, e);
        this._dirtyRowTracker.markDirty(0);
        break;
      case 2:
        if (this._optionsService.rawOptions.scrollOnEraseInDisplay) {
          for (i = this._bufferService.rows, this._dirtyRowTracker.markRangeDirty(0, i - 1); i-- && !((s = this._activeBuffer.lines.get(this._activeBuffer.ybase + i)) != null && s.getTrimmedLength()); ) ;
          for (; i >= 0; i--) this._bufferService.scroll(this._eraseAttrData());
        } else {
          for (i = this._bufferService.rows, this._dirtyRowTracker.markDirty(i - 1); i--; ) this._resetBufferLine(i, e);
          this._dirtyRowTracker.markDirty(0);
        }
        break;
      case 3:
        let r = this._activeBuffer.lines.length - this._bufferService.rows;
        r > 0 && (this._activeBuffer.lines.trimStart(r), this._activeBuffer.ybase = Math.max(this._activeBuffer.ybase - r, 0), this._activeBuffer.ydisp = Math.max(this._activeBuffer.ydisp - r, 0), this._onScroll.fire(0));
        break;
    }
    return !0;
  }
  eraseInLine(t, e = !1) {
    switch (this._restrictCursor(this._bufferService.cols), t.params[0]) {
      case 0:
        this._eraseInBufferLine(this._activeBuffer.y, this._activeBuffer.x, this._bufferService.cols, this._activeBuffer.x === 0, e);
        break;
      case 1:
        this._eraseInBufferLine(this._activeBuffer.y, 0, this._activeBuffer.x + 1, !1, e);
        break;
      case 2:
        this._eraseInBufferLine(this._activeBuffer.y, 0, this._bufferService.cols, !0, e);
        break;
    }
    return this._dirtyRowTracker.markDirty(this._activeBuffer.y), !0;
  }
  insertLines(t) {
    this._restrictCursor();
    let e = t.params[0] || 1;
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let i = this._activeBuffer.ybase + this._activeBuffer.y, s = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, r = this._bufferService.rows - 1 + this._activeBuffer.ybase - s + 1;
    for (; e--; ) this._activeBuffer.lines.splice(r - 1, 1), this._activeBuffer.lines.splice(i, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, !0;
  }
  deleteLines(t) {
    this._restrictCursor();
    let e = t.params[0] || 1;
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let i = this._activeBuffer.ybase + this._activeBuffer.y, s;
    for (s = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, s = this._bufferService.rows - 1 + this._activeBuffer.ybase - s; e--; ) this._activeBuffer.lines.splice(i, 1), this._activeBuffer.lines.splice(s, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, !0;
  }
  insertChars(t) {
    this._restrictCursor();
    let e = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
    return e && (e.insertCells(this._activeBuffer.x, t.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
  }
  deleteChars(t) {
    this._restrictCursor();
    let e = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
    return e && (e.deleteCells(this._activeBuffer.x, t.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
  }
  scrollUp(t) {
    let e = t.params[0] || 1;
    for (; e--; ) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  scrollDown(t) {
    let e = t.params[0] || 1;
    for (; e--; ) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 0, this._activeBuffer.getBlankLine(me));
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  scrollLeft(t) {
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let e = t.params[0] || 1;
    for (let i = this._activeBuffer.scrollTop; i <= this._activeBuffer.scrollBottom; ++i) {
      let s = this._activeBuffer.lines.get(this._activeBuffer.ybase + i);
      s.deleteCells(0, e, this._activeBuffer.getNullCell(this._eraseAttrData())), s.isWrapped = !1;
    }
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  scrollRight(t) {
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let e = t.params[0] || 1;
    for (let i = this._activeBuffer.scrollTop; i <= this._activeBuffer.scrollBottom; ++i) {
      let s = this._activeBuffer.lines.get(this._activeBuffer.ybase + i);
      s.insertCells(0, e, this._activeBuffer.getNullCell(this._eraseAttrData())), s.isWrapped = !1;
    }
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  insertColumns(t) {
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let e = t.params[0] || 1;
    for (let i = this._activeBuffer.scrollTop; i <= this._activeBuffer.scrollBottom; ++i) {
      let s = this._activeBuffer.lines.get(this._activeBuffer.ybase + i);
      s.insertCells(this._activeBuffer.x, e, this._activeBuffer.getNullCell(this._eraseAttrData())), s.isWrapped = !1;
    }
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  deleteColumns(t) {
    if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
    let e = t.params[0] || 1;
    for (let i = this._activeBuffer.scrollTop; i <= this._activeBuffer.scrollBottom; ++i) {
      let s = this._activeBuffer.lines.get(this._activeBuffer.ybase + i);
      s.deleteCells(this._activeBuffer.x, e, this._activeBuffer.getNullCell(this._eraseAttrData())), s.isWrapped = !1;
    }
    return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
  }
  eraseChars(t) {
    this._restrictCursor();
    let e = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
    return e && (e.replaceCells(this._activeBuffer.x, this._activeBuffer.x + (t.params[0] || 1), this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
  }
  repeatPrecedingCharacter(t) {
    let e = this._parser.precedingJoinState;
    if (!e) return !0;
    let i = t.params[0] || 1, s = si.extractWidth(e), r = this._activeBuffer.x - s, n = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).getString(r), o = new Uint32Array(n.length * i), a = 0;
    for (let h = 0; h < n.length; ) {
      let c = n.codePointAt(h) || 0;
      o[a++] = c, h += c > 65535 ? 2 : 1;
    }
    let l = a;
    for (let h = 1; h < i; ++h) o.copyWithin(l, 0, a), l += a;
    return this.print(o, 0, l), !0;
  }
  sendDeviceAttributesPrimary(t) {
    return t.params[0] > 0 || (this._is("xterm") || this._is("rxvt-unicode") || this._is("screen") ? this._coreService.triggerDataEvent(M.ESC + "[?1;2c") : this._is("linux") && this._coreService.triggerDataEvent(M.ESC + "[?6c")), !0;
  }
  sendDeviceAttributesSecondary(t) {
    return t.params[0] > 0 || (this._is("xterm") ? this._coreService.triggerDataEvent(M.ESC + "[>0;276;0c") : this._is("rxvt-unicode") ? this._coreService.triggerDataEvent(M.ESC + "[>85;95;0c") : this._is("linux") ? this._coreService.triggerDataEvent(t.params[0] + "c") : this._is("screen") && this._coreService.triggerDataEvent(M.ESC + "[>83;40003;0c")), !0;
  }
  _is(t) {
    return (this._optionsService.rawOptions.termName + "").indexOf(t) === 0;
  }
  setMode(t) {
    for (let e = 0; e < t.length; e++) switch (t.params[e]) {
      case 4:
        this._coreService.modes.insertMode = !0;
        break;
      case 20:
        this._optionsService.options.convertEol = !0;
        break;
    }
    return !0;
  }
  setModePrivate(t) {
    for (let e = 0; e < t.length; e++) switch (t.params[e]) {
      case 1:
        this._coreService.decPrivateModes.applicationCursorKeys = !0;
        break;
      case 2:
        this._charsetService.setgCharset(0, ii), this._charsetService.setgCharset(1, ii), this._charsetService.setgCharset(2, ii), this._charsetService.setgCharset(3, ii);
        break;
      case 3:
        this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(132, this._bufferService.rows), this._onRequestReset.fire());
        break;
      case 6:
        this._coreService.decPrivateModes.origin = !0, this._setCursor(0, 0);
        break;
      case 7:
        this._coreService.decPrivateModes.wraparound = !0;
        break;
      case 12:
        this._optionsService.options.cursorBlink = !0;
        break;
      case 45:
        this._coreService.decPrivateModes.reverseWraparound = !0;
        break;
      case 66:
        this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = !0, this._onRequestSyncScrollBar.fire();
        break;
      case 9:
        this._coreMouseService.activeProtocol = "X10";
        break;
      case 1e3:
        this._coreMouseService.activeProtocol = "VT200";
        break;
      case 1002:
        this._coreMouseService.activeProtocol = "DRAG";
        break;
      case 1003:
        this._coreMouseService.activeProtocol = "ANY";
        break;
      case 1004:
        this._coreService.decPrivateModes.sendFocus = !0, this._onRequestSendFocus.fire();
        break;
      case 1005:
        this._logService.debug("DECSET 1005 not supported (see #2507)");
        break;
      case 1006:
        this._coreMouseService.activeEncoding = "SGR";
        break;
      case 1015:
        this._logService.debug("DECSET 1015 not supported (see #2507)");
        break;
      case 1016:
        this._coreMouseService.activeEncoding = "SGR_PIXELS";
        break;
      case 25:
        this._coreService.isCursorHidden = !1;
        break;
      case 1048:
        this.saveCursor();
        break;
      case 1049:
        this.saveCursor();
      case 47:
      case 1047:
        this._bufferService.buffers.activateAltBuffer(this._eraseAttrData()), this._coreService.isCursorInitialized = !0, this._onRequestRefreshRows.fire(void 0), this._onRequestSyncScrollBar.fire();
        break;
      case 2004:
        this._coreService.decPrivateModes.bracketedPasteMode = !0;
        break;
      case 2026:
        this._coreService.decPrivateModes.synchronizedOutput = !0;
        break;
    }
    return !0;
  }
  resetMode(t) {
    for (let e = 0; e < t.length; e++) switch (t.params[e]) {
      case 4:
        this._coreService.modes.insertMode = !1;
        break;
      case 20:
        this._optionsService.options.convertEol = !1;
        break;
    }
    return !0;
  }
  resetModePrivate(t) {
    for (let e = 0; e < t.length; e++) switch (t.params[e]) {
      case 1:
        this._coreService.decPrivateModes.applicationCursorKeys = !1;
        break;
      case 3:
        this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(80, this._bufferService.rows), this._onRequestReset.fire());
        break;
      case 6:
        this._coreService.decPrivateModes.origin = !1, this._setCursor(0, 0);
        break;
      case 7:
        this._coreService.decPrivateModes.wraparound = !1;
        break;
      case 12:
        this._optionsService.options.cursorBlink = !1;
        break;
      case 45:
        this._coreService.decPrivateModes.reverseWraparound = !1;
        break;
      case 66:
        this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = !1, this._onRequestSyncScrollBar.fire();
        break;
      case 9:
      case 1e3:
      case 1002:
      case 1003:
        this._coreMouseService.activeProtocol = "NONE";
        break;
      case 1004:
        this._coreService.decPrivateModes.sendFocus = !1;
        break;
      case 1005:
        this._logService.debug("DECRST 1005 not supported (see #2507)");
        break;
      case 1006:
        this._coreMouseService.activeEncoding = "DEFAULT";
        break;
      case 1015:
        this._logService.debug("DECRST 1015 not supported (see #2507)");
        break;
      case 1016:
        this._coreMouseService.activeEncoding = "DEFAULT";
        break;
      case 25:
        this._coreService.isCursorHidden = !0;
        break;
      case 1048:
        this.restoreCursor();
        break;
      case 1049:
      case 47:
      case 1047:
        this._bufferService.buffers.activateNormalBuffer(), t.params[e] === 1049 && this.restoreCursor(), this._coreService.isCursorInitialized = !0, this._onRequestRefreshRows.fire(void 0), this._onRequestSyncScrollBar.fire();
        break;
      case 2004:
        this._coreService.decPrivateModes.bracketedPasteMode = !1;
        break;
      case 2026:
        this._coreService.decPrivateModes.synchronizedOutput = !1, this._onRequestRefreshRows.fire(void 0);
        break;
    }
    return !0;
  }
  requestMode(t, e) {
    ((b) => (b[b.NOT_RECOGNIZED = 0] = "NOT_RECOGNIZED", b[b.SET = 1] = "SET", b[b.RESET = 2] = "RESET", b[b.PERMANENTLY_SET = 3] = "PERMANENTLY_SET", b[b.PERMANENTLY_RESET = 4] = "PERMANENTLY_RESET"))(void 0 || (i = {}));
    let s = this._coreService.decPrivateModes, { activeProtocol: r, activeEncoding: n } = this._coreMouseService, o = this._coreService, { buffers: a, cols: l } = this._bufferService, { active: h, alt: c } = a, d = this._optionsService.rawOptions, u = (b, E) => (o.triggerDataEvent(`${M.ESC}[${e ? "" : "?"}${b};${E}$y`), !0), g = (b) => b ? 1 : 2, f = t.params[0];
    return e ? f === 2 ? u(f, 4) : f === 4 ? u(f, g(o.modes.insertMode)) : f === 12 ? u(f, 3) : f === 20 ? u(f, g(d.convertEol)) : u(f, 0) : f === 1 ? u(f, g(s.applicationCursorKeys)) : f === 3 ? u(f, d.windowOptions.setWinLines ? l === 80 ? 2 : l === 132 ? 1 : 0 : 0) : f === 6 ? u(f, g(s.origin)) : f === 7 ? u(f, g(s.wraparound)) : f === 8 ? u(f, 3) : f === 9 ? u(f, g(r === "X10")) : f === 12 ? u(f, g(d.cursorBlink)) : f === 25 ? u(f, g(!o.isCursorHidden)) : f === 45 ? u(f, g(s.reverseWraparound)) : f === 66 ? u(f, g(s.applicationKeypad)) : f === 67 ? u(f, 4) : f === 1e3 ? u(f, g(r === "VT200")) : f === 1002 ? u(f, g(r === "DRAG")) : f === 1003 ? u(f, g(r === "ANY")) : f === 1004 ? u(f, g(s.sendFocus)) : f === 1005 ? u(f, 4) : f === 1006 ? u(f, g(n === "SGR")) : f === 1015 ? u(f, 4) : f === 1016 ? u(f, g(n === "SGR_PIXELS")) : f === 1048 ? u(f, 1) : f === 47 || f === 1047 || f === 1049 ? u(f, g(h === c)) : f === 2004 ? u(f, g(s.bracketedPasteMode)) : f === 2026 ? u(f, g(s.synchronizedOutput)) : u(f, 0);
  }
  _updateAttrColor(t, e, i, s, r) {
    return e === 2 ? (t |= 50331648, t &= -16777216, t |= os.fromColorRGB([i, s, r])) : e === 5 && (t &= -50331904, t |= 33554432 | i & 255), t;
  }
  _extractColor(t, e, i) {
    let s = [0, 0, -1, 0, 0, 0], r = 0, n = 0;
    do {
      if (s[n + r] = t.params[e + n], t.hasSubParams(e + n)) {
        let o = t.getSubParams(e + n), a = 0;
        do
          s[1] === 5 && (r = 1), s[n + a + 1 + r] = o[a];
        while (++a < o.length && a + n + 1 + r < s.length);
        break;
      }
      if (s[1] === 5 && n + r >= 2 || s[1] === 2 && n + r >= 5) break;
      s[1] && (r = 1);
    } while (++n + e < t.length && n + r < s.length);
    for (let o = 2; o < s.length; ++o) s[o] === -1 && (s[o] = 0);
    switch (s[0]) {
      case 38:
        i.fg = this._updateAttrColor(i.fg, s[1], s[3], s[4], s[5]);
        break;
      case 48:
        i.bg = this._updateAttrColor(i.bg, s[1], s[3], s[4], s[5]);
        break;
      case 58:
        i.extended = i.extended.clone(), i.extended.underlineColor = this._updateAttrColor(i.extended.underlineColor, s[1], s[3], s[4], s[5]);
    }
    return n;
  }
  _processUnderline(t, e) {
    e.extended = e.extended.clone(), (!~t || t > 5) && (t = 1), e.extended.underlineStyle = t, e.fg |= 268435456, t === 0 && (e.fg &= -268435457), e.updateExtended();
  }
  _processSGR0(t) {
    t.fg = me.fg, t.bg = me.bg, t.extended = t.extended.clone(), t.extended.underlineStyle = 0, t.extended.underlineColor &= -67108864, t.updateExtended();
  }
  charAttributes(t) {
    if (t.length === 1 && t.params[0] === 0) return this._processSGR0(this._curAttrData), !0;
    let e = t.length, i, s = this._curAttrData;
    for (let r = 0; r < e; r++) i = t.params[r], i >= 30 && i <= 37 ? (s.fg &= -50331904, s.fg |= 16777216 | i - 30) : i >= 40 && i <= 47 ? (s.bg &= -50331904, s.bg |= 16777216 | i - 40) : i >= 90 && i <= 97 ? (s.fg &= -50331904, s.fg |= 16777216 | i - 90 | 8) : i >= 100 && i <= 107 ? (s.bg &= -50331904, s.bg |= 16777216 | i - 100 | 8) : i === 0 ? this._processSGR0(s) : i === 1 ? s.fg |= 134217728 : i === 3 ? s.bg |= 67108864 : i === 4 ? (s.fg |= 268435456, this._processUnderline(t.hasSubParams(r) ? t.getSubParams(r)[0] : 1, s)) : i === 5 ? s.fg |= 536870912 : i === 7 ? s.fg |= 67108864 : i === 8 ? s.fg |= 1073741824 : i === 9 ? s.fg |= 2147483648 : i === 2 ? s.bg |= 134217728 : i === 21 ? this._processUnderline(2, s) : i === 22 ? (s.fg &= -134217729, s.bg &= -134217729) : i === 23 ? s.bg &= -67108865 : i === 24 ? (s.fg &= -268435457, this._processUnderline(0, s)) : i === 25 ? s.fg &= -536870913 : i === 27 ? s.fg &= -67108865 : i === 28 ? s.fg &= -1073741825 : i === 29 ? s.fg &= 2147483647 : i === 39 ? (s.fg &= -67108864, s.fg |= me.fg & 16777215) : i === 49 ? (s.bg &= -67108864, s.bg |= me.bg & 16777215) : i === 38 || i === 48 || i === 58 ? r += this._extractColor(t, r, s) : i === 53 ? s.bg |= 1073741824 : i === 55 ? s.bg &= -1073741825 : i === 59 ? (s.extended = s.extended.clone(), s.extended.underlineColor = -1, s.updateExtended()) : i === 100 ? (s.fg &= -67108864, s.fg |= me.fg & 16777215, s.bg &= -67108864, s.bg |= me.bg & 16777215) : this._logService.debug("Unknown SGR attribute: %d.", i);
    return !0;
  }
  deviceStatus(t) {
    switch (t.params[0]) {
      case 5:
        this._coreService.triggerDataEvent(`${M.ESC}[0n`);
        break;
      case 6:
        let e = this._activeBuffer.y + 1, i = this._activeBuffer.x + 1;
        this._coreService.triggerDataEvent(`${M.ESC}[${e};${i}R`);
        break;
    }
    return !0;
  }
  deviceStatusPrivate(t) {
    switch (t.params[0]) {
      case 6:
        let e = this._activeBuffer.y + 1, i = this._activeBuffer.x + 1;
        this._coreService.triggerDataEvent(`${M.ESC}[?${e};${i}R`);
        break;
    }
    return !0;
  }
  softReset(t) {
    return this._coreService.isCursorHidden = !1, this._onRequestSyncScrollBar.fire(), this._activeBuffer.scrollTop = 0, this._activeBuffer.scrollBottom = this._bufferService.rows - 1, this._curAttrData = me.clone(), this._coreService.reset(), this._charsetService.reset(), this._activeBuffer.savedX = 0, this._activeBuffer.savedY = this._activeBuffer.ybase, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, this._coreService.decPrivateModes.origin = !1, !0;
  }
  setCursorStyle(t) {
    let e = t.length === 0 ? 1 : t.params[0];
    if (e === 0) this._coreService.decPrivateModes.cursorStyle = void 0, this._coreService.decPrivateModes.cursorBlink = void 0;
    else {
      switch (e) {
        case 1:
        case 2:
          this._coreService.decPrivateModes.cursorStyle = "block";
          break;
        case 3:
        case 4:
          this._coreService.decPrivateModes.cursorStyle = "underline";
          break;
        case 5:
        case 6:
          this._coreService.decPrivateModes.cursorStyle = "bar";
          break;
      }
      let i = e % 2 === 1;
      this._coreService.decPrivateModes.cursorBlink = i;
    }
    return !0;
  }
  setScrollRegion(t) {
    let e = t.params[0] || 1, i;
    return (t.length < 2 || (i = t.params[1]) > this._bufferService.rows || i === 0) && (i = this._bufferService.rows), i > e && (this._activeBuffer.scrollTop = e - 1, this._activeBuffer.scrollBottom = i - 1, this._setCursor(0, 0)), !0;
  }
  windowOptions(t) {
    if (!No(t.params[0], this._optionsService.rawOptions.windowOptions)) return !0;
    let e = t.length > 1 ? t.params[1] : 0;
    switch (t.params[0]) {
      case 14:
        e !== 2 && this._onRequestWindowsOptionsReport.fire(0);
        break;
      case 16:
        this._onRequestWindowsOptionsReport.fire(1);
        break;
      case 18:
        this._bufferService && this._coreService.triggerDataEvent(`${M.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`);
        break;
      case 22:
        (e === 0 || e === 2) && (this._windowTitleStack.push(this._windowTitle), this._windowTitleStack.length > Fo && this._windowTitleStack.shift()), (e === 0 || e === 1) && (this._iconNameStack.push(this._iconName), this._iconNameStack.length > Fo && this._iconNameStack.shift());
        break;
      case 23:
        (e === 0 || e === 2) && this._windowTitleStack.length && this.setTitle(this._windowTitleStack.pop()), (e === 0 || e === 1) && this._iconNameStack.length && this.setIconName(this._iconNameStack.pop());
        break;
    }
    return !0;
  }
  saveCursor(t) {
    return this._activeBuffer.savedX = this._activeBuffer.x, this._activeBuffer.savedY = this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, !0;
  }
  restoreCursor(t) {
    return this._activeBuffer.x = this._activeBuffer.savedX || 0, this._activeBuffer.y = Math.max(this._activeBuffer.savedY - this._activeBuffer.ybase, 0), this._curAttrData.fg = this._activeBuffer.savedCurAttrData.fg, this._curAttrData.bg = this._activeBuffer.savedCurAttrData.bg, this._charsetService.charset = this._savedCharset, this._activeBuffer.savedCharset && (this._charsetService.charset = this._activeBuffer.savedCharset), this._restrictCursor(), !0;
  }
  setTitle(t) {
    return this._windowTitle = t, this._onTitleChange.fire(t), !0;
  }
  setIconName(t) {
    return this._iconName = t, !0;
  }
  setOrReportIndexedColor(t) {
    let e = [], i = t.split(";");
    for (; i.length > 1; ) {
      let s = i.shift(), r = i.shift();
      if (/^\d+$/.exec(s)) {
        let n = parseInt(s);
        if (Ho(n)) if (r === "?") e.push({ type: 0, index: n });
        else {
          let o = $o(r);
          o && e.push({ type: 1, index: n, color: o });
        }
      }
    }
    return e.length && this._onColor.fire(e), !0;
  }
  setHyperlink(t) {
    let e = t.indexOf(";");
    if (e === -1) return !0;
    let i = t.slice(0, e).trim(), s = t.slice(e + 1);
    return s ? this._createHyperlink(i, s) : i.trim() ? !1 : this._finishHyperlink();
  }
  _createHyperlink(t, e) {
    this._getCurrentLinkId() && this._finishHyperlink();
    let i = t.split(":"), s, r = i.findIndex((n) => n.startsWith("id="));
    return r !== -1 && (s = i[r].slice(3) || void 0), this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = this._oscLinkService.registerLink({ id: s, uri: e }), this._curAttrData.updateExtended(), !0;
  }
  _finishHyperlink() {
    return this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = 0, this._curAttrData.updateExtended(), !0;
  }
  _setOrReportSpecialColor(t, e) {
    let i = t.split(";");
    for (let s = 0; s < i.length && !(e >= this._specialColors.length); ++s, ++e) if (i[s] === "?") this._onColor.fire([{ type: 0, index: this._specialColors[e] }]);
    else {
      let r = $o(i[s]);
      r && this._onColor.fire([{ type: 1, index: this._specialColors[e], color: r }]);
    }
    return !0;
  }
  setOrReportFgColor(t) {
    return this._setOrReportSpecialColor(t, 0);
  }
  setOrReportBgColor(t) {
    return this._setOrReportSpecialColor(t, 1);
  }
  setOrReportCursorColor(t) {
    return this._setOrReportSpecialColor(t, 2);
  }
  restoreIndexedColor(t) {
    if (!t) return this._onColor.fire([{ type: 2 }]), !0;
    let e = [], i = t.split(";");
    for (let s = 0; s < i.length; ++s) if (/^\d+$/.exec(i[s])) {
      let r = parseInt(i[s]);
      Ho(r) && e.push({ type: 2, index: r });
    }
    return e.length && this._onColor.fire(e), !0;
  }
  restoreFgColor(t) {
    return this._onColor.fire([{ type: 2, index: 256 }]), !0;
  }
  restoreBgColor(t) {
    return this._onColor.fire([{ type: 2, index: 257 }]), !0;
  }
  restoreCursorColor(t) {
    return this._onColor.fire([{ type: 2, index: 258 }]), !0;
  }
  nextLine() {
    return this._activeBuffer.x = 0, this.index(), !0;
  }
  keypadApplicationMode() {
    return this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = !0, this._onRequestSyncScrollBar.fire(), !0;
  }
  keypadNumericMode() {
    return this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = !1, this._onRequestSyncScrollBar.fire(), !0;
  }
  selectDefaultCharset() {
    return this._charsetService.setgLevel(0), this._charsetService.setgCharset(0, ii), !0;
  }
  selectCharset(t) {
    return t.length !== 2 ? (this.selectDefaultCharset(), !0) : (t[0] === "/" || this._charsetService.setgCharset(lu[t[0]], xe[t[1]] || ii), !0);
  }
  index() {
    return this._restrictCursor(), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._restrictCursor(), !0;
  }
  tabSet() {
    return this._activeBuffer.tabs[this._activeBuffer.x] = !0, !0;
  }
  reverseIndex() {
    if (this._restrictCursor(), this._activeBuffer.y === this._activeBuffer.scrollTop) {
      let t = this._activeBuffer.scrollBottom - this._activeBuffer.scrollTop;
      this._activeBuffer.lines.shiftElements(this._activeBuffer.ybase + this._activeBuffer.y, t, 1), this._activeBuffer.lines.set(this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.getBlankLine(this._eraseAttrData())), this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom);
    } else this._activeBuffer.y--, this._restrictCursor();
    return !0;
  }
  fullReset() {
    return this._parser.reset(), this._onRequestReset.fire(), !0;
  }
  reset() {
    this._curAttrData = me.clone(), this._eraseAttrDataInternal = me.clone();
  }
  _eraseAttrData() {
    return this._eraseAttrDataInternal.bg &= -67108864, this._eraseAttrDataInternal.bg |= this._curAttrData.bg & 67108863, this._eraseAttrDataInternal;
  }
  setgLevel(t) {
    return this._charsetService.setgLevel(t), !0;
  }
  screenAlignmentPattern() {
    let t = new _t();
    t.content = 1 << 22 | 69, t.fg = this._curAttrData.fg, t.bg = this._curAttrData.bg, this._setCursor(0, 0);
    for (let e = 0; e < this._bufferService.rows; ++e) {
      let i = this._activeBuffer.ybase + this._activeBuffer.y + e, s = this._activeBuffer.lines.get(i);
      s && (s.fill(t), s.isWrapped = !1);
    }
    return this._dirtyRowTracker.markAllDirty(), this._setCursor(0, 0), !0;
  }
  requestStatusString(t, e) {
    let i = (o) => (this._coreService.triggerDataEvent(`${M.ESC}${o}${M.ESC}\\`), !0), s = this._bufferService.buffer, r = this._optionsService.rawOptions;
    return i(t === '"q' ? `P1$r${this._curAttrData.isProtected() ? 1 : 0}"q` : t === '"p' ? 'P1$r61;1"p' : t === "r" ? `P1$r${s.scrollTop + 1};${s.scrollBottom + 1}r` : t === "m" ? "P1$r0m" : t === " q" ? `P1$r${{ block: 2, underline: 4, bar: 6 }[r.cursorStyle] - (r.cursorBlink ? 1 : 0)} q` : "P0$r");
  }
  markRangeDirty(t, e) {
    this._dirtyRowTracker.markRangeDirty(t, e);
  }
}, dn = class {
  constructor(t) {
    this._bufferService = t, this.clearRange();
  }
  clearRange() {
    this.start = this._bufferService.buffer.y, this.end = this._bufferService.buffer.y;
  }
  markDirty(t) {
    t < this.start ? this.start = t : t > this.end && (this.end = t);
  }
  markRangeDirty(t, e) {
    t > e && (zo = t, t = e, e = zo), t < this.start && (this.start = t), e > this.end && (this.end = e);
  }
  markAllDirty() {
    this.markRangeDirty(0, this._bufferService.rows - 1);
  }
};
dn = fe([$(0, je)], dn);
function Ho(t) {
  return 0 <= t && t < 256;
}
var du = 5e7, Uo = 12, uu = 50, _u = class extends K {
  constructor(e) {
    super(), this._action = e, this._writeBuffer = [], this._callbacks = [], this._pendingData = 0, this._bufferOffset = 0, this._isSyncWriting = !1, this._syncCalls = 0, this._didUserInput = !1, this._onWriteParsed = this._register(new O()), this.onWriteParsed = this._onWriteParsed.event;
  }
  handleUserInput() {
    this._didUserInput = !0;
  }
  writeSync(e, i) {
    if (i !== void 0 && this._syncCalls > i) {
      this._syncCalls = 0;
      return;
    }
    if (this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(void 0), this._syncCalls++, this._isSyncWriting) return;
    this._isSyncWriting = !0;
    let s;
    for (; s = this._writeBuffer.shift(); ) {
      this._action(s);
      let r = this._callbacks.shift();
      r && r();
    }
    this._pendingData = 0, this._bufferOffset = 2147483647, this._isSyncWriting = !1, this._syncCalls = 0;
  }
  write(e, i) {
    if (this._pendingData > du) throw new Error("write data discarded, use flow control to avoid losing data");
    if (!this._writeBuffer.length) {
      if (this._bufferOffset = 0, this._didUserInput) {
        this._didUserInput = !1, this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(i), this._innerWrite();
        return;
      }
      setTimeout(() => this._innerWrite());
    }
    this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(i);
  }
  _innerWrite(e = 0, i = !0) {
    let s = e || performance.now();
    for (; this._writeBuffer.length > this._bufferOffset; ) {
      let r = this._writeBuffer[this._bufferOffset], n = this._action(r, i);
      if (n) {
        let a = (l) => performance.now() - s >= Uo ? setTimeout(() => this._innerWrite(0, l)) : this._innerWrite(s, l);
        n.catch((l) => (queueMicrotask(() => {
          throw l;
        }), Promise.resolve(!1))).then(a);
        return;
      }
      let o = this._callbacks[this._bufferOffset];
      if (o && o(), this._bufferOffset++, this._pendingData -= r.length, performance.now() - s >= Uo) break;
    }
    this._writeBuffer.length > this._bufferOffset ? (this._bufferOffset > uu && (this._writeBuffer = this._writeBuffer.slice(this._bufferOffset), this._callbacks = this._callbacks.slice(this._bufferOffset), this._bufferOffset = 0), setTimeout(() => this._innerWrite())) : (this._writeBuffer.length = 0, this._callbacks.length = 0, this._pendingData = 0, this._bufferOffset = 0), this._onWriteParsed.fire();
  }
}, un = class {
  constructor(e) {
    this._bufferService = e, this._nextId = 1, this._entriesWithId = /* @__PURE__ */ new Map(), this._dataByLinkId = /* @__PURE__ */ new Map();
  }
  registerLink(e) {
    let i = this._bufferService.buffer;
    if (e.id === void 0) {
      let l = i.addMarker(i.ybase + i.y), h = { data: e, id: this._nextId++, lines: [l] };
      return l.onDispose(() => this._removeMarkerFromLink(h, l)), this._dataByLinkId.set(h.id, h), h.id;
    }
    let s = e, r = this._getEntryIdKey(s), n = this._entriesWithId.get(r);
    if (n) return this.addLineToLink(n.id, i.ybase + i.y), n.id;
    let o = i.addMarker(i.ybase + i.y), a = { id: this._nextId++, key: this._getEntryIdKey(s), data: s, lines: [o] };
    return o.onDispose(() => this._removeMarkerFromLink(a, o)), this._entriesWithId.set(a.key, a), this._dataByLinkId.set(a.id, a), a.id;
  }
  addLineToLink(e, i) {
    let s = this._dataByLinkId.get(e);
    if (s && s.lines.every((r) => r.line !== i)) {
      let r = this._bufferService.buffer.addMarker(i);
      s.lines.push(r), r.onDispose(() => this._removeMarkerFromLink(s, r));
    }
  }
  getLinkData(e) {
    var i;
    return (i = this._dataByLinkId.get(e)) == null ? void 0 : i.data;
  }
  _getEntryIdKey(e) {
    return `${e.id};;${e.uri}`;
  }
  _removeMarkerFromLink(e, i) {
    let s = e.lines.indexOf(i);
    s !== -1 && (e.lines.splice(s, 1), e.lines.length === 0 && (e.data.id !== void 0 && this._entriesWithId.delete(e.key), this._dataByLinkId.delete(e.id)));
  }
};
un = fe([$(0, je)], un);
var qo = !1, fu = class extends K {
  constructor(e) {
    super(), this._windowsWrappingHeuristics = this._register(new Mi()), this._onBinary = this._register(new O()), this.onBinary = this._onBinary.event, this._onData = this._register(new O()), this.onData = this._onData.event, this._onLineFeed = this._register(new O()), this.onLineFeed = this._onLineFeed.event, this._onResize = this._register(new O()), this.onResize = this._onResize.event, this._onWriteParsed = this._register(new O()), this.onWriteParsed = this._onWriteParsed.event, this._onScroll = this._register(new O()), this._instantiationService = new Fd(), this.optionsService = this._register(new Gd(e)), this._instantiationService.setService(Xe, this.optionsService), this._bufferService = this._register(this._instantiationService.createInstance(an)), this._instantiationService.setService(je, this._bufferService), this._logService = this._register(this._instantiationService.createInstance(on)), this._instantiationService.setService(Ua, this._logService), this.coreService = this._register(this._instantiationService.createInstance(hn)), this._instantiationService.setService(di, this.coreService), this.coreMouseService = this._register(this._instantiationService.createInstance(ln)), this._instantiationService.setService(Ha, this.coreMouseService), this.unicodeService = this._register(this._instantiationService.createInstance(si)), this._instantiationService.setService(Pl, this.unicodeService), this._charsetService = this._instantiationService.createInstance(Qd), this._instantiationService.setService(Al, this._charsetService), this._oscLinkService = this._instantiationService.createInstance(un), this._instantiationService.setService(qa, this._oscLinkService), this._inputHandler = this._register(new cu(this._bufferService, this._charsetService, this.coreService, this._logService, this.optionsService, this._oscLinkService, this.coreMouseService, this.unicodeService)), this._register(Ne.forward(this._inputHandler.onLineFeed, this._onLineFeed)), this._register(this._inputHandler), this._register(Ne.forward(this._bufferService.onResize, this._onResize)), this._register(Ne.forward(this.coreService.onData, this._onData)), this._register(Ne.forward(this.coreService.onBinary, this._onBinary)), this._register(this.coreService.onRequestScrollToBottom(() => this.scrollToBottom(!0))), this._register(this.coreService.onUserInput(() => this._writeBuffer.handleUserInput())), this._register(this.optionsService.onMultipleOptionChange(["windowsMode", "windowsPty"], () => this._handleWindowsPtyOptionChange())), this._register(this._bufferService.onScroll(() => {
      this._onScroll.fire({ position: this._bufferService.buffer.ydisp }), this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop, this._bufferService.buffer.scrollBottom);
    })), this._writeBuffer = this._register(new _u((i, s) => this._inputHandler.parse(i, s))), this._register(Ne.forward(this._writeBuffer.onWriteParsed, this._onWriteParsed));
  }
  get onScroll() {
    return this._onScrollApi || (this._onScrollApi = this._register(new O()), this._onScroll.event((e) => {
      var i;
      (i = this._onScrollApi) == null || i.fire(e.position);
    })), this._onScrollApi.event;
  }
  get cols() {
    return this._bufferService.cols;
  }
  get rows() {
    return this._bufferService.rows;
  }
  get buffers() {
    return this._bufferService.buffers;
  }
  get options() {
    return this.optionsService.options;
  }
  set options(e) {
    for (let i in e) this.optionsService.options[i] = e[i];
  }
  write(e, i) {
    this._writeBuffer.write(e, i);
  }
  writeSync(e, i) {
    this._logService.logLevel <= 3 && !qo && (this._logService.warn("writeSync is unreliable and will be removed soon."), qo = !0), this._writeBuffer.writeSync(e, i);
  }
  input(e, i = !0) {
    this.coreService.triggerDataEvent(e, i);
  }
  resize(e, i) {
    isNaN(e) || isNaN(i) || (e = Math.max(e, bh), i = Math.max(i, yh), this._bufferService.resize(e, i));
  }
  scroll(e, i = !1) {
    this._bufferService.scroll(e, i);
  }
  scrollLines(e, i) {
    this._bufferService.scrollLines(e, i);
  }
  scrollPages(e) {
    this.scrollLines(e * (this.rows - 1));
  }
  scrollToTop() {
    this.scrollLines(-this._bufferService.buffer.ydisp);
  }
  scrollToBottom(e) {
    this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
  }
  scrollToLine(e) {
    let i = e - this._bufferService.buffer.ydisp;
    i !== 0 && this.scrollLines(i);
  }
  registerEscHandler(e, i) {
    return this._inputHandler.registerEscHandler(e, i);
  }
  registerDcsHandler(e, i) {
    return this._inputHandler.registerDcsHandler(e, i);
  }
  registerCsiHandler(e, i) {
    return this._inputHandler.registerCsiHandler(e, i);
  }
  registerOscHandler(e, i) {
    return this._inputHandler.registerOscHandler(e, i);
  }
  _setup() {
    this._handleWindowsPtyOptionChange();
  }
  reset() {
    this._inputHandler.reset(), this._bufferService.reset(), this._charsetService.reset(), this.coreService.reset(), this.coreMouseService.reset();
  }
  _handleWindowsPtyOptionChange() {
    let e = !1, i = this.optionsService.rawOptions.windowsPty;
    i && i.buildNumber !== void 0 && i.buildNumber !== void 0 ? e = i.backend === "conpty" && i.buildNumber < 21376 : this.optionsService.rawOptions.windowsMode && (e = !0), e ? this._enableWindowsWrappingHeuristics() : this._windowsWrappingHeuristics.clear();
  }
  _enableWindowsWrappingHeuristics() {
    if (!this._windowsWrappingHeuristics.value) {
      let e = [];
      e.push(this.onLineFeed(Oo.bind(null, this._bufferService))), e.push(this.registerCsiHandler({ final: "H" }, () => (Oo(this._bufferService), !1))), this._windowsWrappingHeuristics.value = ne(() => {
        for (let i of e) i.dispose();
      });
    }
  }
}, gu = { 48: ["0", ")"], 49: ["1", "!"], 50: ["2", "@"], 51: ["3", "#"], 52: ["4", "$"], 53: ["5", "%"], 54: ["6", "^"], 55: ["7", "&"], 56: ["8", "*"], 57: ["9", "("], 186: [";", ":"], 187: ["=", "+"], 188: [",", "<"], 189: ["-", "_"], 190: [".", ">"], 191: ["/", "?"], 192: ["`", "~"], 219: ["[", "{"], 220: ["\\", "|"], 221: ["]", "}"], 222: ["'", '"'] };
function pu(t, e, i, s) {
  var o;
  let r = { type: 0, cancel: !1, key: void 0 }, n = (t.shiftKey ? 1 : 0) | (t.altKey ? 2 : 0) | (t.ctrlKey ? 4 : 0) | (t.metaKey ? 8 : 0);
  switch (t.keyCode) {
    case 0:
      t.key === "UIKeyInputUpArrow" ? e ? r.key = M.ESC + "OA" : r.key = M.ESC + "[A" : t.key === "UIKeyInputLeftArrow" ? e ? r.key = M.ESC + "OD" : r.key = M.ESC + "[D" : t.key === "UIKeyInputRightArrow" ? e ? r.key = M.ESC + "OC" : r.key = M.ESC + "[C" : t.key === "UIKeyInputDownArrow" && (e ? r.key = M.ESC + "OB" : r.key = M.ESC + "[B");
      break;
    case 8:
      r.key = t.ctrlKey ? "\b" : M.DEL, t.altKey && (r.key = M.ESC + r.key);
      break;
    case 9:
      if (t.shiftKey) {
        r.key = M.ESC + "[Z";
        break;
      }
      r.key = M.HT, r.cancel = !0;
      break;
    case 13:
      r.key = t.altKey ? M.ESC + M.CR : M.CR, r.cancel = !0;
      break;
    case 27:
      r.key = M.ESC, t.altKey && (r.key = M.ESC + M.ESC), r.cancel = !0;
      break;
    case 37:
      if (t.metaKey) break;
      n ? r.key = M.ESC + "[1;" + (n + 1) + "D" : e ? r.key = M.ESC + "OD" : r.key = M.ESC + "[D";
      break;
    case 39:
      if (t.metaKey) break;
      n ? r.key = M.ESC + "[1;" + (n + 1) + "C" : e ? r.key = M.ESC + "OC" : r.key = M.ESC + "[C";
      break;
    case 38:
      if (t.metaKey) break;
      n ? r.key = M.ESC + "[1;" + (n + 1) + "A" : e ? r.key = M.ESC + "OA" : r.key = M.ESC + "[A";
      break;
    case 40:
      if (t.metaKey) break;
      n ? r.key = M.ESC + "[1;" + (n + 1) + "B" : e ? r.key = M.ESC + "OB" : r.key = M.ESC + "[B";
      break;
    case 45:
      !t.shiftKey && !t.ctrlKey && (r.key = M.ESC + "[2~");
      break;
    case 46:
      n ? r.key = M.ESC + "[3;" + (n + 1) + "~" : r.key = M.ESC + "[3~";
      break;
    case 36:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "H" : e ? r.key = M.ESC + "OH" : r.key = M.ESC + "[H";
      break;
    case 35:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "F" : e ? r.key = M.ESC + "OF" : r.key = M.ESC + "[F";
      break;
    case 33:
      t.shiftKey ? r.type = 2 : t.ctrlKey ? r.key = M.ESC + "[5;" + (n + 1) + "~" : r.key = M.ESC + "[5~";
      break;
    case 34:
      t.shiftKey ? r.type = 3 : t.ctrlKey ? r.key = M.ESC + "[6;" + (n + 1) + "~" : r.key = M.ESC + "[6~";
      break;
    case 112:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "P" : r.key = M.ESC + "OP";
      break;
    case 113:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "Q" : r.key = M.ESC + "OQ";
      break;
    case 114:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "R" : r.key = M.ESC + "OR";
      break;
    case 115:
      n ? r.key = M.ESC + "[1;" + (n + 1) + "S" : r.key = M.ESC + "OS";
      break;
    case 116:
      n ? r.key = M.ESC + "[15;" + (n + 1) + "~" : r.key = M.ESC + "[15~";
      break;
    case 117:
      n ? r.key = M.ESC + "[17;" + (n + 1) + "~" : r.key = M.ESC + "[17~";
      break;
    case 118:
      n ? r.key = M.ESC + "[18;" + (n + 1) + "~" : r.key = M.ESC + "[18~";
      break;
    case 119:
      n ? r.key = M.ESC + "[19;" + (n + 1) + "~" : r.key = M.ESC + "[19~";
      break;
    case 120:
      n ? r.key = M.ESC + "[20;" + (n + 1) + "~" : r.key = M.ESC + "[20~";
      break;
    case 121:
      n ? r.key = M.ESC + "[21;" + (n + 1) + "~" : r.key = M.ESC + "[21~";
      break;
    case 122:
      n ? r.key = M.ESC + "[23;" + (n + 1) + "~" : r.key = M.ESC + "[23~";
      break;
    case 123:
      n ? r.key = M.ESC + "[24;" + (n + 1) + "~" : r.key = M.ESC + "[24~";
      break;
    default:
      if (t.ctrlKey && !t.shiftKey && !t.altKey && !t.metaKey) t.keyCode >= 65 && t.keyCode <= 90 ? r.key = String.fromCharCode(t.keyCode - 64) : t.keyCode === 32 ? r.key = M.NUL : t.keyCode >= 51 && t.keyCode <= 55 ? r.key = String.fromCharCode(t.keyCode - 51 + 27) : t.keyCode === 56 ? r.key = M.DEL : t.keyCode === 219 ? r.key = M.ESC : t.keyCode === 220 ? r.key = M.FS : t.keyCode === 221 && (r.key = M.GS);
      else if ((!i || s) && t.altKey && !t.metaKey) {
        let a = (o = gu[t.keyCode]) == null ? void 0 : o[t.shiftKey ? 1 : 0];
        if (a) r.key = M.ESC + a;
        else if (t.keyCode >= 65 && t.keyCode <= 90) {
          let l = t.ctrlKey ? t.keyCode - 64 : t.keyCode + 32, h = String.fromCharCode(l);
          t.shiftKey && (h = h.toUpperCase()), r.key = M.ESC + h;
        } else if (t.keyCode === 32) r.key = M.ESC + (t.ctrlKey ? M.NUL : " ");
        else if (t.key === "Dead" && t.code.startsWith("Key")) {
          let l = t.code.slice(3, 4);
          t.shiftKey || (l = l.toLowerCase()), r.key = M.ESC + l, r.cancel = !0;
        }
      } else i && !t.altKey && !t.ctrlKey && !t.shiftKey && t.metaKey ? t.keyCode === 65 && (r.type = 1) : t.key && !t.ctrlKey && !t.altKey && !t.metaKey && t.keyCode >= 48 && t.key.length === 1 ? r.key = t.key : t.key && t.ctrlKey && (t.key === "_" && (r.key = M.US), t.key === "@" && (r.key = M.NUL));
      break;
  }
  return r;
}
var pe = 0, vu = class {
  constructor(e) {
    this._getKey = e, this._array = [], this._insertedValues = [], this._flushInsertedTask = new Ws(), this._isFlushingInserted = !1, this._deletedIndices = [], this._flushDeletedTask = new Ws(), this._isFlushingDeleted = !1;
  }
  clear() {
    this._array.length = 0, this._insertedValues.length = 0, this._flushInsertedTask.clear(), this._isFlushingInserted = !1, this._deletedIndices.length = 0, this._flushDeletedTask.clear(), this._isFlushingDeleted = !1;
  }
  insert(e) {
    this._flushCleanupDeleted(), this._insertedValues.length === 0 && this._flushInsertedTask.enqueue(() => this._flushInserted()), this._insertedValues.push(e);
  }
  _flushInserted() {
    let e = this._insertedValues.sort((n, o) => this._getKey(n) - this._getKey(o)), i = 0, s = 0, r = new Array(this._array.length + this._insertedValues.length);
    for (let n = 0; n < r.length; n++) s >= this._array.length || this._getKey(e[i]) <= this._getKey(this._array[s]) ? (r[n] = e[i], i++) : r[n] = this._array[s++];
    this._array = r, this._insertedValues.length = 0;
  }
  _flushCleanupInserted() {
    !this._isFlushingInserted && this._insertedValues.length > 0 && this._flushInsertedTask.flush();
  }
  delete(e) {
    if (this._flushCleanupInserted(), this._array.length === 0) return !1;
    let i = this._getKey(e);
    if (i === void 0 || (pe = this._search(i), pe === -1) || this._getKey(this._array[pe]) !== i) return !1;
    do
      if (this._array[pe] === e) return this._deletedIndices.length === 0 && this._flushDeletedTask.enqueue(() => this._flushDeleted()), this._deletedIndices.push(pe), !0;
    while (++pe < this._array.length && this._getKey(this._array[pe]) === i);
    return !1;
  }
  _flushDeleted() {
    this._isFlushingDeleted = !0;
    let e = this._deletedIndices.sort((n, o) => n - o), i = 0, s = new Array(this._array.length - e.length), r = 0;
    for (let n = 0; n < this._array.length; n++) e[i] === n ? i++ : s[r++] = this._array[n];
    this._array = s, this._deletedIndices.length = 0, this._isFlushingDeleted = !1;
  }
  _flushCleanupDeleted() {
    !this._isFlushingDeleted && this._deletedIndices.length > 0 && this._flushDeletedTask.flush();
  }
  *getKeyIterator(e) {
    if (this._flushCleanupInserted(), this._flushCleanupDeleted(), this._array.length !== 0 && (pe = this._search(e), !(pe < 0 || pe >= this._array.length) && this._getKey(this._array[pe]) === e)) do
      yield this._array[pe];
    while (++pe < this._array.length && this._getKey(this._array[pe]) === e);
  }
  forEachByKey(e, i) {
    if (this._flushCleanupInserted(), this._flushCleanupDeleted(), this._array.length !== 0 && (pe = this._search(e), !(pe < 0 || pe >= this._array.length) && this._getKey(this._array[pe]) === e)) do
      i(this._array[pe]);
    while (++pe < this._array.length && this._getKey(this._array[pe]) === e);
  }
  values() {
    return this._flushCleanupInserted(), this._flushCleanupDeleted(), [...this._array].values();
  }
  _search(e) {
    let i = 0, s = this._array.length - 1;
    for (; s >= i; ) {
      let r = i + s >> 1, n = this._getKey(this._array[r]);
      if (n > e) s = r - 1;
      else if (n < e) i = r + 1;
      else {
        for (; r > 0 && this._getKey(this._array[r - 1]) === e; ) r--;
        return r;
      }
    }
    return i;
  }
}, _r = 0, Ko = 0, mu = class extends K {
  constructor() {
    super(), this._decorations = new vu((t) => t == null ? void 0 : t.marker.line), this._onDecorationRegistered = this._register(new O()), this.onDecorationRegistered = this._onDecorationRegistered.event, this._onDecorationRemoved = this._register(new O()), this.onDecorationRemoved = this._onDecorationRemoved.event, this._register(ne(() => this.reset()));
  }
  get decorations() {
    return this._decorations.values();
  }
  registerDecoration(t) {
    if (t.marker.isDisposed) return;
    let e = new Su(t);
    if (e) {
      let i = e.marker.onDispose(() => e.dispose()), s = e.onDispose(() => {
        s.dispose(), e && (this._decorations.delete(e) && this._onDecorationRemoved.fire(e), i.dispose());
      });
      this._decorations.insert(e), this._onDecorationRegistered.fire(e);
    }
    return e;
  }
  reset() {
    for (let t of this._decorations.values()) t.dispose();
    this._decorations.clear();
  }
  *getDecorationsAtCell(t, e, i) {
    let s = 0, r = 0;
    for (let n of this._decorations.getKeyIterator(e)) s = n.options.x ?? 0, r = s + (n.options.width ?? 1), t >= s && t < r && (!i || (n.options.layer ?? "bottom") === i) && (yield n);
  }
  forEachDecorationAtCell(t, e, i, s) {
    this._decorations.forEachByKey(e, (r) => {
      _r = r.options.x ?? 0, Ko = _r + (r.options.width ?? 1), t >= _r && t < Ko && (!i || (r.options.layer ?? "bottom") === i) && s(r);
    });
  }
}, Su = class extends Zt {
  constructor(t) {
    super(), this.options = t, this.onRenderEmitter = this.add(new O()), this.onRender = this.onRenderEmitter.event, this._onDispose = this.add(new O()), this.onDispose = this._onDispose.event, this._cachedBg = null, this._cachedFg = null, this.marker = t.marker, this.options.overviewRulerOptions && !this.options.overviewRulerOptions.position && (this.options.overviewRulerOptions.position = "full");
  }
  get backgroundColorRGB() {
    return this._cachedBg === null && (this.options.backgroundColor ? this._cachedBg = ae.toColor(this.options.backgroundColor) : this._cachedBg = void 0), this._cachedBg;
  }
  get foregroundColorRGB() {
    return this._cachedFg === null && (this.options.foregroundColor ? this._cachedFg = ae.toColor(this.options.foregroundColor) : this._cachedFg = void 0), this._cachedFg;
  }
  dispose() {
    this._onDispose.fire(), super.dispose();
  }
}, wu = 1e3, Cu = class {
  constructor(e, i = wu) {
    this._renderCallback = e, this._debounceThresholdMS = i, this._lastRefreshMs = 0, this._additionalRefreshRequested = !1;
  }
  dispose() {
    this._refreshTimeoutID && clearTimeout(this._refreshTimeoutID);
  }
  refresh(e, i, s) {
    this._rowCount = s, e = e !== void 0 ? e : 0, i = i !== void 0 ? i : this._rowCount - 1, this._rowStart = this._rowStart !== void 0 ? Math.min(this._rowStart, e) : e, this._rowEnd = this._rowEnd !== void 0 ? Math.max(this._rowEnd, i) : i;
    let r = performance.now();
    if (r - this._lastRefreshMs >= this._debounceThresholdMS) this._lastRefreshMs = r, this._innerRefresh();
    else if (!this._additionalRefreshRequested) {
      let n = r - this._lastRefreshMs, o = this._debounceThresholdMS - n;
      this._additionalRefreshRequested = !0, this._refreshTimeoutID = window.setTimeout(() => {
        this._lastRefreshMs = performance.now(), this._innerRefresh(), this._additionalRefreshRequested = !1, this._refreshTimeoutID = void 0;
      }, o);
    }
  }
  _innerRefresh() {
    if (this._rowStart === void 0 || this._rowEnd === void 0 || this._rowCount === void 0) return;
    let e = Math.max(this._rowStart, 0), i = Math.min(this._rowEnd, this._rowCount - 1);
    this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e, i);
  }
}, Vo = 20, zs = class extends K {
  constructor(t, e, i, s) {
    super(), this._terminal = t, this._coreBrowserService = i, this._renderService = s, this._rowColumns = /* @__PURE__ */ new WeakMap(), this._liveRegionLineCount = 0, this._charsToConsume = [], this._charsToAnnounce = "";
    let r = this._coreBrowserService.mainDocument;
    this._accessibilityContainer = r.createElement("div"), this._accessibilityContainer.classList.add("xterm-accessibility"), this._rowContainer = r.createElement("div"), this._rowContainer.setAttribute("role", "list"), this._rowContainer.classList.add("xterm-accessibility-tree"), this._rowElements = [];
    for (let n = 0; n < this._terminal.rows; n++) this._rowElements[n] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[n]);
    if (this._topBoundaryFocusListener = (n) => this._handleBoundaryFocus(n, 0), this._bottomBoundaryFocusListener = (n) => this._handleBoundaryFocus(n, 1), this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._accessibilityContainer.appendChild(this._rowContainer), this._liveRegion = r.createElement("div"), this._liveRegion.classList.add("live-region"), this._liveRegion.setAttribute("aria-live", "assertive"), this._accessibilityContainer.appendChild(this._liveRegion), this._liveRegionDebouncer = this._register(new Cu(this._renderRows.bind(this))), !this._terminal.element) throw new Error("Cannot enable accessibility before Terminal.open");
    this._terminal.element.insertAdjacentElement("afterbegin", this._accessibilityContainer), this._register(this._terminal.onResize((n) => this._handleResize(n.rows))), this._register(this._terminal.onRender((n) => this._refreshRows(n.start, n.end))), this._register(this._terminal.onScroll(() => this._refreshRows())), this._register(this._terminal.onA11yChar((n) => this._handleChar(n))), this._register(this._terminal.onLineFeed(() => this._handleChar(`
`))), this._register(this._terminal.onA11yTab((n) => this._handleTab(n))), this._register(this._terminal.onKey((n) => this._handleKey(n.key))), this._register(this._terminal.onBlur(() => this._clearLiveRegion())), this._register(this._renderService.onDimensionsChange(() => this._refreshRowsDimensions())), this._register(H(r, "selectionchange", () => this._handleSelectionChange())), this._register(this._coreBrowserService.onDprChange(() => this._refreshRowsDimensions())), this._refreshRowsDimensions(), this._refreshRows(), this._register(ne(() => {
      this._accessibilityContainer.remove(), this._rowElements.length = 0;
    }));
  }
  _handleTab(t) {
    for (let e = 0; e < t; e++) this._handleChar(" ");
  }
  _handleChar(t) {
    this._liveRegionLineCount < Vo + 1 && (this._charsToConsume.length > 0 ? this._charsToConsume.shift() !== t && (this._charsToAnnounce += t) : this._charsToAnnounce += t, t === `
` && (this._liveRegionLineCount++, this._liveRegionLineCount === Vo + 1 && (this._liveRegion.textContent += Dr.get())));
  }
  _clearLiveRegion() {
    this._liveRegion.textContent = "", this._liveRegionLineCount = 0;
  }
  _handleKey(t) {
    this._clearLiveRegion(), new RegExp("\\p{Control}", "u").test(t) || this._charsToConsume.push(t);
  }
  _refreshRows(t, e) {
    this._liveRegionDebouncer.refresh(t, e, this._terminal.rows);
  }
  _renderRows(t, e) {
    let i = this._terminal.buffer, s = i.lines.length.toString();
    for (let r = t; r <= e; r++) {
      let n = i.lines.get(i.ydisp + r), o = [], a = (n == null ? void 0 : n.translateToString(!0, void 0, void 0, o)) || "", l = (i.ydisp + r + 1).toString(), h = this._rowElements[r];
      h && (a.length === 0 ? (h.textContent = " ", this._rowColumns.set(h, [0, 1])) : (h.textContent = a, this._rowColumns.set(h, o)), h.setAttribute("aria-posinset", l), h.setAttribute("aria-setsize", s), this._alignRowWidth(h));
    }
    this._announceCharacters();
  }
  _announceCharacters() {
    this._charsToAnnounce.length !== 0 && (this._liveRegion.textContent += this._charsToAnnounce, this._charsToAnnounce = "");
  }
  _handleBoundaryFocus(t, e) {
    let i = t.target, s = this._rowElements[e === 0 ? 1 : this._rowElements.length - 2], r = i.getAttribute("aria-posinset"), n = e === 0 ? "1" : `${this._terminal.buffer.lines.length}`;
    if (r === n || t.relatedTarget !== s) return;
    let o, a;
    if (e === 0 ? (o = i, a = this._rowElements.pop(), this._rowContainer.removeChild(a)) : (o = this._rowElements.shift(), a = i, this._rowContainer.removeChild(o)), o.removeEventListener("focus", this._topBoundaryFocusListener), a.removeEventListener("focus", this._bottomBoundaryFocusListener), e === 0) {
      let l = this._createAccessibilityTreeNode();
      this._rowElements.unshift(l), this._rowContainer.insertAdjacentElement("afterbegin", l);
    } else {
      let l = this._createAccessibilityTreeNode();
      this._rowElements.push(l), this._rowContainer.appendChild(l);
    }
    this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._terminal.scrollLines(e === 0 ? -1 : 1), this._rowElements[e === 0 ? 1 : this._rowElements.length - 2].focus(), t.preventDefault(), t.stopImmediatePropagation();
  }
  _handleSelectionChange() {
    var a;
    if (this._rowElements.length === 0) return;
    let t = this._coreBrowserService.mainDocument.getSelection();
    if (!t) return;
    if (t.isCollapsed) {
      this._rowContainer.contains(t.anchorNode) && this._terminal.clearSelection();
      return;
    }
    if (!t.anchorNode || !t.focusNode) {
      console.error("anchorNode and/or focusNode are null");
      return;
    }
    let e = { node: t.anchorNode, offset: t.anchorOffset }, i = { node: t.focusNode, offset: t.focusOffset };
    if ((e.node.compareDocumentPosition(i.node) & Node.DOCUMENT_POSITION_PRECEDING || e.node === i.node && e.offset > i.offset) && ([e, i] = [i, e]), e.node.compareDocumentPosition(this._rowElements[0]) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_FOLLOWING) && (e = { node: this._rowElements[0].childNodes[0], offset: 0 }), !this._rowContainer.contains(e.node)) return;
    let s = this._rowElements.slice(-1)[0];
    if (i.node.compareDocumentPosition(s) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_PRECEDING) && (i = { node: s, offset: ((a = s.textContent) == null ? void 0 : a.length) ?? 0 }), !this._rowContainer.contains(i.node)) return;
    let r = ({ node: l, offset: h }) => {
      let c = l instanceof Text ? l.parentNode : l, d = parseInt(c == null ? void 0 : c.getAttribute("aria-posinset"), 10) - 1;
      if (isNaN(d)) return console.warn("row is invalid. Race condition?"), null;
      let u = this._rowColumns.get(c);
      if (!u) return console.warn("columns is null. Race condition?"), null;
      let g = h < u.length ? u[h] : u.slice(-1)[0] + 1;
      return g >= this._terminal.cols && (++d, g = 0), { row: d, column: g };
    }, n = r(e), o = r(i);
    if (!(!n || !o)) {
      if (n.row > o.row || n.row === o.row && n.column >= o.column) throw new Error("invalid range");
      this._terminal.select(n.column, n.row, (o.row - n.row) * this._terminal.cols - n.column + o.column);
    }
  }
  _handleResize(t) {
    this._rowElements[this._rowElements.length - 1].removeEventListener("focus", this._bottomBoundaryFocusListener);
    for (let e = this._rowContainer.children.length; e < this._terminal.rows; e++) this._rowElements[e] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[e]);
    for (; this._rowElements.length > t; ) this._rowContainer.removeChild(this._rowElements.pop());
    this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._refreshRowsDimensions();
  }
  _createAccessibilityTreeNode() {
    let t = this._coreBrowserService.mainDocument.createElement("div");
    return t.setAttribute("role", "listitem"), t.tabIndex = -1, this._refreshRowDimensions(t), t;
  }
  _refreshRowsDimensions() {
    if (this._renderService.dimensions.css.cell.height) {
      Object.assign(this._accessibilityContainer.style, { width: `${this._renderService.dimensions.css.canvas.width}px`, fontSize: `${this._terminal.options.fontSize}px` }), this._rowElements.length !== this._terminal.rows && this._handleResize(this._terminal.rows);
      for (let t = 0; t < this._terminal.rows; t++) this._refreshRowDimensions(this._rowElements[t]), this._alignRowWidth(this._rowElements[t]);
    }
  }
  _refreshRowDimensions(t) {
    t.style.height = `${this._renderService.dimensions.css.cell.height}px`;
  }
  _alignRowWidth(t) {
    var r, n;
    t.style.transform = "";
    let e = t.getBoundingClientRect().width, i = (n = (r = this._rowColumns.get(t)) == null ? void 0 : r.slice(-1)) == null ? void 0 : n[0];
    if (!i) return;
    let s = i * this._renderService.dimensions.css.cell.width;
    t.style.transform = `scaleX(${s / e})`;
  }
};
zs = fe([$(1, xn), $(2, Nt), $(3, Wt)], zs);
var _n = class extends K {
  constructor(t, e, i, s, r) {
    super(), this._element = t, this._mouseService = e, this._renderService = i, this._bufferService = s, this._linkProviderService = r, this._linkCacheDisposables = [], this._isMouseOut = !0, this._wasResized = !1, this._activeLine = -1, this._onShowLinkUnderline = this._register(new O()), this.onShowLinkUnderline = this._onShowLinkUnderline.event, this._onHideLinkUnderline = this._register(new O()), this.onHideLinkUnderline = this._onHideLinkUnderline.event, this._register(ne(() => {
      var n;
      li(this._linkCacheDisposables), this._linkCacheDisposables.length = 0, this._lastMouseEvent = void 0, (n = this._activeProviderReplies) == null || n.clear();
    })), this._register(this._bufferService.onResize(() => {
      this._clearCurrentLink(), this._wasResized = !0;
    })), this._register(H(this._element, "mouseleave", () => {
      this._isMouseOut = !0, this._clearCurrentLink();
    })), this._register(H(this._element, "mousemove", this._handleMouseMove.bind(this))), this._register(H(this._element, "mousedown", this._handleMouseDown.bind(this))), this._register(H(this._element, "mouseup", this._handleMouseUp.bind(this)));
  }
  get currentLink() {
    return this._currentLink;
  }
  _handleMouseMove(t) {
    this._lastMouseEvent = t;
    let e = this._positionFromMouseEvent(t, this._element, this._mouseService);
    if (!e) return;
    this._isMouseOut = !1;
    let i = t.composedPath();
    for (let s = 0; s < i.length; s++) {
      let r = i[s];
      if (r.classList.contains("xterm")) break;
      if (r.classList.contains("xterm-hover")) return;
    }
    (!this._lastBufferCell || e.x !== this._lastBufferCell.x || e.y !== this._lastBufferCell.y) && (this._handleHover(e), this._lastBufferCell = e);
  }
  _handleHover(t) {
    if (this._activeLine !== t.y || this._wasResized) {
      this._clearCurrentLink(), this._askForLink(t, !1), this._wasResized = !1;
      return;
    }
    this._currentLink && this._linkAtPosition(this._currentLink.link, t) || (this._clearCurrentLink(), this._askForLink(t, !0));
  }
  _askForLink(t, e) {
    var s, r;
    (!this._activeProviderReplies || !e) && ((s = this._activeProviderReplies) == null || s.forEach((n) => {
      n == null || n.forEach((o) => {
        o.link.dispose && o.link.dispose();
      });
    }), this._activeProviderReplies = /* @__PURE__ */ new Map(), this._activeLine = t.y);
    let i = !1;
    for (let [n, o] of this._linkProviderService.linkProviders.entries()) e ? (r = this._activeProviderReplies) != null && r.get(n) && (i = this._checkLinkProviderResult(n, t, i)) : o.provideLinks(t.y, (a) => {
      var h, c;
      if (this._isMouseOut) return;
      let l = a == null ? void 0 : a.map((d) => ({ link: d }));
      (h = this._activeProviderReplies) == null || h.set(n, l), i = this._checkLinkProviderResult(n, t, i), ((c = this._activeProviderReplies) == null ? void 0 : c.size) === this._linkProviderService.linkProviders.length && this._removeIntersectingLinks(t.y, this._activeProviderReplies);
    });
  }
  _removeIntersectingLinks(t, e) {
    let i = /* @__PURE__ */ new Set();
    for (let s = 0; s < e.size; s++) {
      let r = e.get(s);
      if (r) for (let n = 0; n < r.length; n++) {
        let o = r[n], a = o.link.range.start.y < t ? 0 : o.link.range.start.x, l = o.link.range.end.y > t ? this._bufferService.cols : o.link.range.end.x;
        for (let h = a; h <= l; h++) {
          if (i.has(h)) {
            r.splice(n--, 1);
            break;
          }
          i.add(h);
        }
      }
    }
  }
  _checkLinkProviderResult(t, e, i) {
    var n;
    if (!this._activeProviderReplies) return i;
    let s = this._activeProviderReplies.get(t), r = !1;
    for (let o = 0; o < t; o++) (!this._activeProviderReplies.has(o) || this._activeProviderReplies.get(o)) && (r = !0);
    if (!r && s) {
      let o = s.find((a) => this._linkAtPosition(a.link, e));
      o && (i = !0, this._handleNewLink(o));
    }
    if (this._activeProviderReplies.size === this._linkProviderService.linkProviders.length && !i) for (let o = 0; o < this._activeProviderReplies.size; o++) {
      let a = (n = this._activeProviderReplies.get(o)) == null ? void 0 : n.find((l) => this._linkAtPosition(l.link, e));
      if (a) {
        i = !0, this._handleNewLink(a);
        break;
      }
    }
    return i;
  }
  _handleMouseDown() {
    this._mouseDownLink = this._currentLink;
  }
  _handleMouseUp(t) {
    if (!this._currentLink) return;
    let e = this._positionFromMouseEvent(t, this._element, this._mouseService);
    e && this._mouseDownLink && bu(this._mouseDownLink.link, this._currentLink.link) && this._linkAtPosition(this._currentLink.link, e) && this._currentLink.link.activate(t, this._currentLink.link.text);
  }
  _clearCurrentLink(t, e) {
    !this._currentLink || !this._lastMouseEvent || (!t || !e || this._currentLink.link.range.start.y >= t && this._currentLink.link.range.end.y <= e) && (this._linkLeave(this._element, this._currentLink.link, this._lastMouseEvent), this._currentLink = void 0, li(this._linkCacheDisposables), this._linkCacheDisposables.length = 0);
  }
  _handleNewLink(t) {
    if (!this._lastMouseEvent) return;
    let e = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
    e && this._linkAtPosition(t.link, e) && (this._currentLink = t, this._currentLink.state = { decorations: { underline: t.link.decorations === void 0 ? !0 : t.link.decorations.underline, pointerCursor: t.link.decorations === void 0 ? !0 : t.link.decorations.pointerCursor }, isHovered: !0 }, this._linkHover(this._element, t.link, this._lastMouseEvent), t.link.decorations = {}, Object.defineProperties(t.link.decorations, { pointerCursor: { get: () => {
      var i, s;
      return (s = (i = this._currentLink) == null ? void 0 : i.state) == null ? void 0 : s.decorations.pointerCursor;
    }, set: (i) => {
      var s;
      (s = this._currentLink) != null && s.state && this._currentLink.state.decorations.pointerCursor !== i && (this._currentLink.state.decorations.pointerCursor = i, this._currentLink.state.isHovered && this._element.classList.toggle("xterm-cursor-pointer", i));
    } }, underline: { get: () => {
      var i, s;
      return (s = (i = this._currentLink) == null ? void 0 : i.state) == null ? void 0 : s.decorations.underline;
    }, set: (i) => {
      var s, r, n;
      (s = this._currentLink) != null && s.state && ((n = (r = this._currentLink) == null ? void 0 : r.state) == null ? void 0 : n.decorations.underline) !== i && (this._currentLink.state.decorations.underline = i, this._currentLink.state.isHovered && this._fireUnderlineEvent(t.link, i));
    } } }), this._linkCacheDisposables.push(this._renderService.onRenderedViewportChange((i) => {
      if (!this._currentLink) return;
      let s = i.start === 0 ? 0 : i.start + 1 + this._bufferService.buffer.ydisp, r = this._bufferService.buffer.ydisp + 1 + i.end;
      if (this._currentLink.link.range.start.y >= s && this._currentLink.link.range.end.y <= r && (this._clearCurrentLink(s, r), this._lastMouseEvent)) {
        let n = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
        n && this._askForLink(n, !1);
      }
    })));
  }
  _linkHover(t, e, i) {
    var s;
    (s = this._currentLink) != null && s.state && (this._currentLink.state.isHovered = !0, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(e, !0), this._currentLink.state.decorations.pointerCursor && t.classList.add("xterm-cursor-pointer")), e.hover && e.hover(i, e.text);
  }
  _fireUnderlineEvent(t, e) {
    let i = t.range, s = this._bufferService.buffer.ydisp, r = this._createLinkUnderlineEvent(i.start.x - 1, i.start.y - s - 1, i.end.x, i.end.y - s - 1, void 0);
    (e ? this._onShowLinkUnderline : this._onHideLinkUnderline).fire(r);
  }
  _linkLeave(t, e, i) {
    var s;
    (s = this._currentLink) != null && s.state && (this._currentLink.state.isHovered = !1, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(e, !1), this._currentLink.state.decorations.pointerCursor && t.classList.remove("xterm-cursor-pointer")), e.leave && e.leave(i, e.text);
  }
  _linkAtPosition(t, e) {
    let i = t.range.start.y * this._bufferService.cols + t.range.start.x, s = t.range.end.y * this._bufferService.cols + t.range.end.x, r = e.y * this._bufferService.cols + e.x;
    return i <= r && r <= s;
  }
  _positionFromMouseEvent(t, e, i) {
    let s = i.getCoords(t, e, this._bufferService.cols, this._bufferService.rows);
    if (s) return { x: s[0], y: s[1] + this._bufferService.buffer.ydisp };
  }
  _createLinkUnderlineEvent(t, e, i, s, r) {
    return { x1: t, y1: e, x2: i, y2: s, cols: this._bufferService.cols, fg: r };
  }
};
_n = fe([$(1, kn), $(2, Wt), $(3, je), $(4, Va)], _n);
function bu(t, e) {
  return t.text === e.text && t.range.start.x === e.range.start.x && t.range.start.y === e.range.start.y && t.range.end.x === e.range.end.x && t.range.end.y === e.range.end.y;
}
var yu = class extends fu {
  constructor(e = {}) {
    super(e), this._linkifier = this._register(new Mi()), this.browser = dh, this._keyDownHandled = !1, this._keyDownSeen = !1, this._keyPressHandled = !1, this._unprocessedDeadKey = !1, this._accessibilityManager = this._register(new Mi()), this._onCursorMove = this._register(new O()), this.onCursorMove = this._onCursorMove.event, this._onKey = this._register(new O()), this.onKey = this._onKey.event, this._onRender = this._register(new O()), this.onRender = this._onRender.event, this._onSelectionChange = this._register(new O()), this.onSelectionChange = this._onSelectionChange.event, this._onTitleChange = this._register(new O()), this.onTitleChange = this._onTitleChange.event, this._onBell = this._register(new O()), this.onBell = this._onBell.event, this._onFocus = this._register(new O()), this._onBlur = this._register(new O()), this._onA11yCharEmitter = this._register(new O()), this._onA11yTabEmitter = this._register(new O()), this._onWillOpen = this._register(new O()), this._setup(), this._decorationService = this._instantiationService.createInstance(mu), this._instantiationService.setService(as, this._decorationService), this._linkProviderService = this._instantiationService.createInstance(ud), this._instantiationService.setService(Va, this._linkProviderService), this._linkProviderService.registerLinkProvider(this._instantiationService.createInstance(Ar)), this._register(this._inputHandler.onRequestBell(() => this._onBell.fire())), this._register(this._inputHandler.onRequestRefreshRows((i) => this.refresh((i == null ? void 0 : i.start) ?? 0, (i == null ? void 0 : i.end) ?? this.rows - 1))), this._register(this._inputHandler.onRequestSendFocus(() => this._reportFocus())), this._register(this._inputHandler.onRequestReset(() => this.reset())), this._register(this._inputHandler.onRequestWindowsOptionsReport((i) => this._reportWindowsOptions(i))), this._register(this._inputHandler.onColor((i) => this._handleColorEvent(i))), this._register(Ne.forward(this._inputHandler.onCursorMove, this._onCursorMove)), this._register(Ne.forward(this._inputHandler.onTitleChange, this._onTitleChange)), this._register(Ne.forward(this._inputHandler.onA11yChar, this._onA11yCharEmitter)), this._register(Ne.forward(this._inputHandler.onA11yTab, this._onA11yTabEmitter)), this._register(this._bufferService.onResize((i) => this._afterResize(i.cols, i.rows))), this._register(ne(() => {
      var i, s;
      this._customKeyEventHandler = void 0, (s = (i = this.element) == null ? void 0 : i.parentNode) == null || s.removeChild(this.element);
    }));
  }
  get linkifier() {
    return this._linkifier.value;
  }
  get onFocus() {
    return this._onFocus.event;
  }
  get onBlur() {
    return this._onBlur.event;
  }
  get onA11yChar() {
    return this._onA11yCharEmitter.event;
  }
  get onA11yTab() {
    return this._onA11yTabEmitter.event;
  }
  get onWillOpen() {
    return this._onWillOpen.event;
  }
  _handleColorEvent(e) {
    if (this._themeService) for (let i of e) {
      let s, r = "";
      switch (i.index) {
        case 256:
          s = "foreground", r = "10";
          break;
        case 257:
          s = "background", r = "11";
          break;
        case 258:
          s = "cursor", r = "12";
          break;
        default:
          s = "ansi", r = "4;" + i.index;
      }
      switch (i.type) {
        case 0:
          let n = se.toColorRGB(s === "ansi" ? this._themeService.colors.ansi[i.index] : this._themeService.colors[s]);
          this.coreService.triggerDataEvent(`${M.ESC}]${r};${hu(n)}${lh.ST}`);
          break;
        case 1:
          if (s === "ansi") this._themeService.modifyColors((o) => o.ansi[i.index] = we.toColor(...i.color));
          else {
            let o = s;
            this._themeService.modifyColors((a) => a[o] = we.toColor(...i.color));
          }
          break;
        case 2:
          this._themeService.restoreColor(i.index);
          break;
      }
    }
  }
  _setup() {
    super._setup(), this._customKeyEventHandler = void 0;
  }
  get buffer() {
    return this.buffers.active;
  }
  focus() {
    this.textarea && this.textarea.focus({ preventScroll: !0 });
  }
  _handleScreenReaderModeOptionChange(e) {
    e ? !this._accessibilityManager.value && this._renderService && (this._accessibilityManager.value = this._instantiationService.createInstance(zs, this)) : this._accessibilityManager.clear();
  }
  _handleTextAreaFocus(e) {
    this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(M.ESC + "[I"), this.element.classList.add("focus"), this._showCursor(), this._onFocus.fire();
  }
  blur() {
    var e;
    return (e = this.textarea) == null ? void 0 : e.blur();
  }
  _handleTextAreaBlur() {
    this.textarea.value = "", this.refresh(this.buffer.y, this.buffer.y), this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(M.ESC + "[O"), this.element.classList.remove("focus"), this._onBlur.fire();
  }
  _syncTextArea() {
    if (!this.textarea || !this.buffer.isCursorInViewport || this._compositionHelper.isComposing || !this._renderService) return;
    let e = this.buffer.ybase + this.buffer.y, i = this.buffer.lines.get(e);
    if (!i) return;
    let s = Math.min(this.buffer.x, this.cols - 1), r = this._renderService.dimensions.css.cell.height, n = i.getWidth(s), o = this._renderService.dimensions.css.cell.width * n, a = this.buffer.y * this._renderService.dimensions.css.cell.height, l = s * this._renderService.dimensions.css.cell.width;
    this.textarea.style.left = l + "px", this.textarea.style.top = a + "px", this.textarea.style.width = o + "px", this.textarea.style.height = r + "px", this.textarea.style.lineHeight = r + "px", this.textarea.style.zIndex = "-5";
  }
  _initGlobal() {
    this._bindKeys(), this._register(H(this.element, "copy", (i) => {
      this.hasSelection() && El(i, this._selectionService);
    }));
    let e = (i) => Ml(i, this.textarea, this.coreService, this.optionsService);
    this._register(H(this.textarea, "paste", e)), this._register(H(this.element, "paste", e)), uh ? this._register(H(this.element, "mousedown", (i) => {
      i.button === 2 && to(i, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
    })) : this._register(H(this.element, "contextmenu", (i) => {
      to(i, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
    })), An && this._register(H(this.element, "auxclick", (i) => {
      i.button === 1 && $a(i, this.textarea, this.screenElement);
    }));
  }
  _bindKeys() {
    this._register(H(this.textarea, "keyup", (e) => this._keyUp(e), !0)), this._register(H(this.textarea, "keydown", (e) => this._keyDown(e), !0)), this._register(H(this.textarea, "keypress", (e) => this._keyPress(e), !0)), this._register(H(this.textarea, "compositionstart", () => this._compositionHelper.compositionstart())), this._register(H(this.textarea, "compositionupdate", (e) => this._compositionHelper.compositionupdate(e))), this._register(H(this.textarea, "compositionend", () => this._compositionHelper.compositionend())), this._register(H(this.textarea, "input", (e) => this._inputEvent(e), !0)), this._register(this.onRender(() => this._compositionHelper.updateCompositionElements()));
  }
  open(e) {
    var n;
    if (!e) throw new Error("Terminal requires a parent element.");
    if (e.isConnected || this._logService.debug("Terminal.open was called on an element that was not attached to the DOM"), ((n = this.element) == null ? void 0 : n.ownerDocument.defaultView) && this._coreBrowserService) {
      this.element.ownerDocument.defaultView !== this._coreBrowserService.window && (this._coreBrowserService.window = this.element.ownerDocument.defaultView);
      return;
    }
    this._document = e.ownerDocument, this.options.documentOverride && this.options.documentOverride instanceof Document && (this._document = this.optionsService.rawOptions.documentOverride), this.element = this._document.createElement("div"), this.element.dir = "ltr", this.element.classList.add("terminal"), this.element.classList.add("xterm"), e.appendChild(this.element);
    let i = this._document.createDocumentFragment();
    this._viewportElement = this._document.createElement("div"), this._viewportElement.classList.add("xterm-viewport"), i.appendChild(this._viewportElement), this.screenElement = this._document.createElement("div"), this.screenElement.classList.add("xterm-screen"), this._register(H(this.screenElement, "mousemove", (o) => this.updateCursorStyle(o))), this._helperContainer = this._document.createElement("div"), this._helperContainer.classList.add("xterm-helpers"), this.screenElement.appendChild(this._helperContainer), i.appendChild(this.screenElement);
    let s = this.textarea = this._document.createElement("textarea");
    this.textarea.classList.add("xterm-helper-textarea"), this.textarea.setAttribute("aria-label", Br.get()), gh || this.textarea.setAttribute("aria-multiline", "false"), this.textarea.setAttribute("autocorrect", "off"), this.textarea.setAttribute("autocapitalize", "off"), this.textarea.setAttribute("spellcheck", "false"), this.textarea.tabIndex = 0, this._register(this.optionsService.onSpecificOptionChange("disableStdin", () => s.readOnly = this.optionsService.rawOptions.disableStdin)), this.textarea.readOnly = this.optionsService.rawOptions.disableStdin, this._coreBrowserService = this._register(this._instantiationService.createInstance(cd, this.textarea, e.ownerDocument.defaultView ?? window, this._document ?? typeof window < "u" ? window.document : null)), this._instantiationService.setService(Nt, this._coreBrowserService), this._register(H(this.textarea, "focus", (o) => this._handleTextAreaFocus(o))), this._register(H(this.textarea, "blur", () => this._handleTextAreaBlur())), this._helperContainer.appendChild(this.textarea), this._charSizeService = this._instantiationService.createInstance(en, this._document, this._helperContainer), this._instantiationService.setService(Ks, this._charSizeService), this._themeService = this._instantiationService.createInstance(nn), this._instantiationService.setService(Ri, this._themeService), this._characterJoinerService = this._instantiationService.createInstance(Fs), this._instantiationService.setService(Ka, this._characterJoinerService), this._renderService = this._register(this._instantiationService.createInstance(sn, this.rows, this.screenElement)), this._instantiationService.setService(Wt, this._renderService), this._register(this._renderService.onRenderedViewportChange((o) => this._onRender.fire(o))), this.onResize((o) => this._renderService.resize(o.cols, o.rows)), this._compositionView = this._document.createElement("div"), this._compositionView.classList.add("composition-view"), this._compositionHelper = this._instantiationService.createInstance(Zr, this.textarea, this._compositionView), this._helperContainer.appendChild(this._compositionView), this._mouseService = this._instantiationService.createInstance(tn), this._instantiationService.setService(kn, this._mouseService);
    let r = this._linkifier.value = this._register(this._instantiationService.createInstance(_n, this.screenElement));
    this.element.appendChild(i);
    try {
      this._onWillOpen.fire(this.element);
    } catch {
    }
    this._renderService.hasRenderer() || this._renderService.setRenderer(this._createRenderer()), this._register(this.onCursorMove(() => {
      this._renderService.handleCursorMove(), this._syncTextArea();
    })), this._register(this.onResize(() => this._renderService.handleResize(this.cols, this.rows))), this._register(this.onBlur(() => this._renderService.handleBlur())), this._register(this.onFocus(() => this._renderService.handleFocus())), this._viewport = this._register(this._instantiationService.createInstance(jr, this.element, this.screenElement)), this._register(this._viewport.onRequestScrollLines((o) => {
      super.scrollLines(o, !1), this.refresh(0, this.rows - 1);
    })), this._selectionService = this._register(this._instantiationService.createInstance(rn, this.element, this.screenElement, r)), this._instantiationService.setService(Il, this._selectionService), this._register(this._selectionService.onRequestScrollLines((o) => this.scrollLines(o.amount, o.suppressScrollEvent))), this._register(this._selectionService.onSelectionChange(() => this._onSelectionChange.fire())), this._register(this._selectionService.onRequestRedraw((o) => this._renderService.handleSelectionChanged(o.start, o.end, o.columnSelectMode))), this._register(this._selectionService.onLinuxMouseSelection((o) => {
      this.textarea.value = o, this.textarea.focus(), this.textarea.select();
    })), this._register(Ne.any(this._onScroll.event, this._inputHandler.onScroll)(() => {
      var o;
      this._selectionService.refresh(), (o = this._viewport) == null || o.queueSync();
    })), this._register(this._instantiationService.createInstance(Xr, this.screenElement)), this._register(H(this.element, "mousedown", (o) => this._selectionService.handleMouseDown(o))), this.coreMouseService.areMouseEventsActive ? (this._selectionService.disable(), this.element.classList.add("enable-mouse-events")) : this._selectionService.enable(), this.options.screenReaderMode && (this._accessibilityManager.value = this._instantiationService.createInstance(zs, this)), this._register(this.optionsService.onSpecificOptionChange("screenReaderMode", (o) => this._handleScreenReaderModeOptionChange(o))), this.options.overviewRuler.width && (this._overviewRulerRenderer = this._register(this._instantiationService.createInstance($s, this._viewportElement, this.screenElement))), this.optionsService.onSpecificOptionChange("overviewRuler", (o) => {
      !this._overviewRulerRenderer && o && this._viewportElement && this.screenElement && (this._overviewRulerRenderer = this._register(this._instantiationService.createInstance($s, this._viewportElement, this.screenElement)));
    }), this._charSizeService.measure(), this.refresh(0, this.rows - 1), this._initGlobal(), this.bindMouse();
  }
  _createRenderer() {
    return this._instantiationService.createInstance(Qr, this, this._document, this.element, this.screenElement, this._viewportElement, this._helperContainer, this.linkifier);
  }
  bindMouse() {
    let e = this, i = this.element;
    function s(o) {
      var c, d, u, g, f;
      let a = e._mouseService.getMouseReportCoords(o, e.screenElement);
      if (!a) return !1;
      let l, h;
      switch (o.overrideType || o.type) {
        case "mousemove":
          h = 32, o.buttons === void 0 ? (l = 3, o.button !== void 0 && (l = o.button < 3 ? o.button : 3)) : l = o.buttons & 1 ? 0 : o.buttons & 4 ? 1 : o.buttons & 2 ? 2 : 3;
          break;
        case "mouseup":
          h = 0, l = o.button < 3 ? o.button : 3;
          break;
        case "mousedown":
          h = 1, l = o.button < 3 ? o.button : 3;
          break;
        case "wheel":
          if (e._customWheelEventHandler && e._customWheelEventHandler(o) === !1) return !1;
          let b = o.deltaY;
          if (b === 0 || e.coreMouseService.consumeWheelEvent(o, (g = (u = (d = (c = e._renderService) == null ? void 0 : c.dimensions) == null ? void 0 : d.device) == null ? void 0 : u.cell) == null ? void 0 : g.height, (f = e._coreBrowserService) == null ? void 0 : f.dpr) === 0) return !1;
          h = b < 0 ? 0 : 1, l = 4;
          break;
        default:
          return !1;
      }
      return h === void 0 || l === void 0 || l > 4 ? !1 : e.coreMouseService.triggerMouseEvent({ col: a.col, row: a.row, x: a.x, y: a.y, button: l, action: h, ctrl: o.ctrlKey, alt: o.altKey, shift: o.shiftKey });
    }
    let r = { mouseup: null, wheel: null, mousedrag: null, mousemove: null }, n = { mouseup: (o) => (s(o), o.buttons || (this._document.removeEventListener("mouseup", r.mouseup), r.mousedrag && this._document.removeEventListener("mousemove", r.mousedrag)), this.cancel(o)), wheel: (o) => (s(o), this.cancel(o, !0)), mousedrag: (o) => {
      o.buttons && s(o);
    }, mousemove: (o) => {
      o.buttons || s(o);
    } };
    this._register(this.coreMouseService.onProtocolChange((o) => {
      o ? (this.optionsService.rawOptions.logLevel === "debug" && this._logService.debug("Binding to mouse events:", this.coreMouseService.explainEvents(o)), this.element.classList.add("enable-mouse-events"), this._selectionService.disable()) : (this._logService.debug("Unbinding from mouse events."), this.element.classList.remove("enable-mouse-events"), this._selectionService.enable()), o & 8 ? r.mousemove || (i.addEventListener("mousemove", n.mousemove), r.mousemove = n.mousemove) : (i.removeEventListener("mousemove", r.mousemove), r.mousemove = null), o & 16 ? r.wheel || (i.addEventListener("wheel", n.wheel, { passive: !1 }), r.wheel = n.wheel) : (i.removeEventListener("wheel", r.wheel), r.wheel = null), o & 2 ? r.mouseup || (r.mouseup = n.mouseup) : (this._document.removeEventListener("mouseup", r.mouseup), r.mouseup = null), o & 4 ? r.mousedrag || (r.mousedrag = n.mousedrag) : (this._document.removeEventListener("mousemove", r.mousedrag), r.mousedrag = null);
    })), this.coreMouseService.activeProtocol = this.coreMouseService.activeProtocol, this._register(H(i, "mousedown", (o) => {
      if (o.preventDefault(), this.focus(), !(!this.coreMouseService.areMouseEventsActive || this._selectionService.shouldForceSelection(o))) return s(o), r.mouseup && this._document.addEventListener("mouseup", r.mouseup), r.mousedrag && this._document.addEventListener("mousemove", r.mousedrag), this.cancel(o);
    })), this._register(H(i, "wheel", (o) => {
      var a, l, h, c, d;
      if (!r.wheel) {
        if (this._customWheelEventHandler && this._customWheelEventHandler(o) === !1) return !1;
        if (!this.buffer.hasScrollback) {
          if (o.deltaY === 0) return !1;
          if (e.coreMouseService.consumeWheelEvent(o, (c = (h = (l = (a = e._renderService) == null ? void 0 : a.dimensions) == null ? void 0 : l.device) == null ? void 0 : h.cell) == null ? void 0 : c.height, (d = e._coreBrowserService) == null ? void 0 : d.dpr) === 0) return this.cancel(o, !0);
          let u = M.ESC + (this.coreService.decPrivateModes.applicationCursorKeys ? "O" : "[") + (o.deltaY < 0 ? "A" : "B");
          return this.coreService.triggerDataEvent(u, !0), this.cancel(o, !0);
        }
      }
    }, { passive: !1 }));
  }
  refresh(e, i) {
    var s;
    (s = this._renderService) == null || s.refreshRows(e, i);
  }
  updateCursorStyle(e) {
    var i;
    (i = this._selectionService) != null && i.shouldColumnSelect(e) ? this.element.classList.add("column-select") : this.element.classList.remove("column-select");
  }
  _showCursor() {
    this.coreService.isCursorInitialized || (this.coreService.isCursorInitialized = !0, this.refresh(this.buffer.y, this.buffer.y));
  }
  scrollLines(e, i) {
    this._viewport ? this._viewport.scrollLines(e) : super.scrollLines(e, i), this.refresh(0, this.rows - 1);
  }
  scrollPages(e) {
    this.scrollLines(e * (this.rows - 1));
  }
  scrollToTop() {
    this.scrollLines(-this._bufferService.buffer.ydisp);
  }
  scrollToBottom(e) {
    e && this._viewport ? this._viewport.scrollToLine(this.buffer.ybase, !0) : this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
  }
  scrollToLine(e) {
    let i = e - this._bufferService.buffer.ydisp;
    i !== 0 && this.scrollLines(i);
  }
  paste(e) {
    Ia(e, this.textarea, this.coreService, this.optionsService);
  }
  attachCustomKeyEventHandler(e) {
    this._customKeyEventHandler = e;
  }
  attachCustomWheelEventHandler(e) {
    this._customWheelEventHandler = e;
  }
  registerLinkProvider(e) {
    return this._linkProviderService.registerLinkProvider(e);
  }
  registerCharacterJoiner(e) {
    if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
    let i = this._characterJoinerService.register(e);
    return this.refresh(0, this.rows - 1), i;
  }
  deregisterCharacterJoiner(e) {
    if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
    this._characterJoinerService.deregister(e) && this.refresh(0, this.rows - 1);
  }
  get markers() {
    return this.buffer.markers;
  }
  registerMarker(e) {
    return this.buffer.addMarker(this.buffer.ybase + this.buffer.y + e);
  }
  registerDecoration(e) {
    return this._decorationService.registerDecoration(e);
  }
  hasSelection() {
    return this._selectionService ? this._selectionService.hasSelection : !1;
  }
  select(e, i, s) {
    this._selectionService.setSelection(e, i, s);
  }
  getSelection() {
    return this._selectionService ? this._selectionService.selectionText : "";
  }
  getSelectionPosition() {
    if (!(!this._selectionService || !this._selectionService.hasSelection)) return { start: { x: this._selectionService.selectionStart[0], y: this._selectionService.selectionStart[1] }, end: { x: this._selectionService.selectionEnd[0], y: this._selectionService.selectionEnd[1] } };
  }
  clearSelection() {
    var e;
    (e = this._selectionService) == null || e.clearSelection();
  }
  selectAll() {
    var e;
    (e = this._selectionService) == null || e.selectAll();
  }
  selectLines(e, i) {
    var s;
    (s = this._selectionService) == null || s.selectLines(e, i);
  }
  _keyDown(e) {
    if (this._keyDownHandled = !1, this._keyDownSeen = !0, this._customKeyEventHandler && this._customKeyEventHandler(e) === !1) return !1;
    let i = this.browser.isMac && this.options.macOptionIsMeta && e.altKey;
    if (!i && !this._compositionHelper.keydown(e)) return this.options.scrollOnUserInput && this.buffer.ybase !== this.buffer.ydisp && this.scrollToBottom(!0), !1;
    !i && (e.key === "Dead" || e.key === "AltGraph") && (this._unprocessedDeadKey = !0);
    let s = pu(e, this.coreService.decPrivateModes.applicationCursorKeys, this.browser.isMac, this.options.macOptionIsMeta);
    if (this.updateCursorStyle(e), s.type === 3 || s.type === 2) {
      let r = this.rows - 1;
      return this.scrollLines(s.type === 2 ? -r : r), this.cancel(e, !0);
    }
    if (s.type === 1 && this.selectAll(), this._isThirdLevelShift(this.browser, e) || (s.cancel && this.cancel(e, !0), !s.key) || e.key && !e.ctrlKey && !e.altKey && !e.metaKey && e.key.length === 1 && e.key.charCodeAt(0) >= 65 && e.key.charCodeAt(0) <= 90) return !0;
    if (this._unprocessedDeadKey) return this._unprocessedDeadKey = !1, !0;
    if ((s.key === M.ETX || s.key === M.CR) && (this.textarea.value = ""), this._onKey.fire({ key: s.key, domEvent: e }), this._showCursor(), this.coreService.triggerDataEvent(s.key, !0), !this.optionsService.rawOptions.screenReaderMode || e.altKey || e.ctrlKey) return this.cancel(e, !0);
    this._keyDownHandled = !0;
  }
  _isThirdLevelShift(e, i) {
    let s = e.isMac && !this.options.macOptionIsMeta && i.altKey && !i.ctrlKey && !i.metaKey || e.isWindows && i.altKey && i.ctrlKey && !i.metaKey || e.isWindows && i.getModifierState("AltGraph");
    return i.type === "keypress" ? s : s && (!i.keyCode || i.keyCode > 47);
  }
  _keyUp(e) {
    this._keyDownSeen = !1, !(this._customKeyEventHandler && this._customKeyEventHandler(e) === !1) && (xu(e) || this.focus(), this.updateCursorStyle(e), this._keyPressHandled = !1);
  }
  _keyPress(e) {
    let i;
    if (this._keyPressHandled = !1, this._keyDownHandled || this._customKeyEventHandler && this._customKeyEventHandler(e) === !1) return !1;
    if (this.cancel(e), e.charCode) i = e.charCode;
    else if (e.which === null || e.which === void 0) i = e.keyCode;
    else if (e.which !== 0 && e.charCode !== 0) i = e.which;
    else return !1;
    return !i || (e.altKey || e.ctrlKey || e.metaKey) && !this._isThirdLevelShift(this.browser, e) ? !1 : (i = String.fromCharCode(i), this._onKey.fire({ key: i, domEvent: e }), this._showCursor(), this.coreService.triggerDataEvent(i, !0), this._keyPressHandled = !0, this._unprocessedDeadKey = !1, !0);
  }
  _inputEvent(e) {
    if (e.data && e.inputType === "insertText" && (!e.composed || !this._keyDownSeen) && !this.optionsService.rawOptions.screenReaderMode) {
      if (this._keyPressHandled) return !1;
      this._unprocessedDeadKey = !1;
      let i = e.data;
      return this.coreService.triggerDataEvent(i, !0), this.cancel(e), !0;
    }
    return !1;
  }
  resize(e, i) {
    if (e === this.cols && i === this.rows) {
      this._charSizeService && !this._charSizeService.hasValidSize && this._charSizeService.measure();
      return;
    }
    super.resize(e, i);
  }
  _afterResize(e, i) {
    var s;
    (s = this._charSizeService) == null || s.measure();
  }
  clear() {
    if (!(this.buffer.ybase === 0 && this.buffer.y === 0)) {
      this.buffer.clearAllMarkers(), this.buffer.lines.set(0, this.buffer.lines.get(this.buffer.ybase + this.buffer.y)), this.buffer.lines.length = 1, this.buffer.ydisp = 0, this.buffer.ybase = 0, this.buffer.y = 0;
      for (let e = 1; e < this.rows; e++) this.buffer.lines.push(this.buffer.getBlankLine(me));
      this._onScroll.fire({ position: this.buffer.ydisp }), this.refresh(0, this.rows - 1);
    }
  }
  reset() {
    var i;
    this.options.rows = this.rows, this.options.cols = this.cols;
    let e = this._customKeyEventHandler;
    this._setup(), super.reset(), (i = this._selectionService) == null || i.reset(), this._decorationService.reset(), this._customKeyEventHandler = e, this.refresh(0, this.rows - 1);
  }
  clearTextureAtlas() {
    var e;
    (e = this._renderService) == null || e.clearTextureAtlas();
  }
  _reportFocus() {
    var e;
    (e = this.element) != null && e.classList.contains("focus") ? this.coreService.triggerDataEvent(M.ESC + "[I") : this.coreService.triggerDataEvent(M.ESC + "[O");
  }
  _reportWindowsOptions(e) {
    if (this._renderService) switch (e) {
      case 0:
        let i = this._renderService.dimensions.css.canvas.width.toFixed(0), s = this._renderService.dimensions.css.canvas.height.toFixed(0);
        this.coreService.triggerDataEvent(`${M.ESC}[4;${s};${i}t`);
        break;
      case 1:
        let r = this._renderService.dimensions.css.cell.width.toFixed(0), n = this._renderService.dimensions.css.cell.height.toFixed(0);
        this.coreService.triggerDataEvent(`${M.ESC}[6;${n};${r}t`);
        break;
    }
  }
  cancel(e, i) {
    if (!(!this.options.cancelEvents && !i)) return e.preventDefault(), e.stopPropagation(), !1;
  }
};
function xu(t) {
  return t.keyCode === 16 || t.keyCode === 17 || t.keyCode === 18;
}
var ku = class {
  constructor() {
    this._addons = [];
  }
  dispose() {
    for (let e = this._addons.length - 1; e >= 0; e--) this._addons[e].instance.dispose();
  }
  loadAddon(e, i) {
    let s = { instance: i, dispose: i.dispose, isDisposed: !1 };
    this._addons.push(s), i.dispose = () => this._wrappedAddonDispose(s), i.activate(e);
  }
  _wrappedAddonDispose(e) {
    if (e.isDisposed) return;
    let i = -1;
    for (let s = 0; s < this._addons.length; s++) if (this._addons[s] === e) {
      i = s;
      break;
    }
    if (i === -1) throw new Error("Could not dispose an addon that has not been loaded");
    e.isDisposed = !0, e.dispose.apply(e.instance), this._addons.splice(i, 1);
  }
}, Lu = class {
  constructor(e) {
    this._line = e;
  }
  get isWrapped() {
    return this._line.isWrapped;
  }
  get length() {
    return this._line.length;
  }
  getCell(e, i) {
    if (!(e < 0 || e >= this._line.length)) return i ? (this._line.loadCell(e, i), i) : this._line.loadCell(e, new _t());
  }
  translateToString(e, i, s) {
    return this._line.translateToString(e, i, s);
  }
}, Yo = class {
  constructor(t, e) {
    this._buffer = t, this.type = e;
  }
  init(t) {
    return this._buffer = t, this;
  }
  get cursorY() {
    return this._buffer.y;
  }
  get cursorX() {
    return this._buffer.x;
  }
  get viewportY() {
    return this._buffer.ydisp;
  }
  get baseY() {
    return this._buffer.ybase;
  }
  get length() {
    return this._buffer.lines.length;
  }
  getLine(t) {
    let e = this._buffer.lines.get(t);
    if (e) return new Lu(e);
  }
  getNullCell() {
    return new _t();
  }
}, Eu = class extends K {
  constructor(t) {
    super(), this._core = t, this._onBufferChange = this._register(new O()), this.onBufferChange = this._onBufferChange.event, this._normal = new Yo(this._core.buffers.normal, "normal"), this._alternate = new Yo(this._core.buffers.alt, "alternate"), this._core.buffers.onBufferActivate(() => this._onBufferChange.fire(this.active));
  }
  get active() {
    if (this._core.buffers.active === this._core.buffers.normal) return this.normal;
    if (this._core.buffers.active === this._core.buffers.alt) return this.alternate;
    throw new Error("Active buffer is neither normal nor alternate");
  }
  get normal() {
    return this._normal.init(this._core.buffers.normal);
  }
  get alternate() {
    return this._alternate.init(this._core.buffers.alt);
  }
}, Mu = class {
  constructor(t) {
    this._core = t;
  }
  registerCsiHandler(t, e) {
    return this._core.registerCsiHandler(t, (i) => e(i.toArray()));
  }
  addCsiHandler(t, e) {
    return this.registerCsiHandler(t, e);
  }
  registerDcsHandler(t, e) {
    return this._core.registerDcsHandler(t, (i, s) => e(i, s.toArray()));
  }
  addDcsHandler(t, e) {
    return this.registerDcsHandler(t, e);
  }
  registerEscHandler(t, e) {
    return this._core.registerEscHandler(t, e);
  }
  addEscHandler(t, e) {
    return this.registerEscHandler(t, e);
  }
  registerOscHandler(t, e) {
    return this._core.registerOscHandler(t, e);
  }
  addOscHandler(t, e) {
    return this.registerOscHandler(t, e);
  }
}, Ru = class {
  constructor(e) {
    this._core = e;
  }
  register(e) {
    this._core.unicodeService.register(e);
  }
  get versions() {
    return this._core.unicodeService.versions;
  }
  get activeVersion() {
    return this._core.unicodeService.activeVersion;
  }
  set activeVersion(e) {
    this._core.unicodeService.activeVersion = e;
  }
}, Bu = ["cols", "rows"], St = 0, Du = class extends K {
  constructor(t) {
    super(), this._core = this._register(new yu(t)), this._addonManager = this._register(new ku()), this._publicOptions = { ...this._core.options };
    let e = (s) => this._core.options[s], i = (s, r) => {
      this._checkReadonlyOptions(s), this._core.options[s] = r;
    };
    for (let s in this._core.options) {
      let r = { get: e.bind(this, s), set: i.bind(this, s) };
      Object.defineProperty(this._publicOptions, s, r);
    }
  }
  _checkReadonlyOptions(t) {
    if (Bu.includes(t)) throw new Error(`Option "${t}" can only be set in the constructor`);
  }
  _checkProposedApi() {
    if (!this._core.optionsService.rawOptions.allowProposedApi) throw new Error("You must set the allowProposedApi option to true to use proposed API");
  }
  get onBell() {
    return this._core.onBell;
  }
  get onBinary() {
    return this._core.onBinary;
  }
  get onCursorMove() {
    return this._core.onCursorMove;
  }
  get onData() {
    return this._core.onData;
  }
  get onKey() {
    return this._core.onKey;
  }
  get onLineFeed() {
    return this._core.onLineFeed;
  }
  get onRender() {
    return this._core.onRender;
  }
  get onResize() {
    return this._core.onResize;
  }
  get onScroll() {
    return this._core.onScroll;
  }
  get onSelectionChange() {
    return this._core.onSelectionChange;
  }
  get onTitleChange() {
    return this._core.onTitleChange;
  }
  get onWriteParsed() {
    return this._core.onWriteParsed;
  }
  get element() {
    return this._core.element;
  }
  get parser() {
    return this._parser || (this._parser = new Mu(this._core)), this._parser;
  }
  get unicode() {
    return this._checkProposedApi(), new Ru(this._core);
  }
  get textarea() {
    return this._core.textarea;
  }
  get rows() {
    return this._core.rows;
  }
  get cols() {
    return this._core.cols;
  }
  get buffer() {
    return this._buffer || (this._buffer = this._register(new Eu(this._core))), this._buffer;
  }
  get markers() {
    return this._checkProposedApi(), this._core.markers;
  }
  get modes() {
    let t = this._core.coreService.decPrivateModes, e = "none";
    switch (this._core.coreMouseService.activeProtocol) {
      case "X10":
        e = "x10";
        break;
      case "VT200":
        e = "vt200";
        break;
      case "DRAG":
        e = "drag";
        break;
      case "ANY":
        e = "any";
        break;
    }
    return { applicationCursorKeysMode: t.applicationCursorKeys, applicationKeypadMode: t.applicationKeypad, bracketedPasteMode: t.bracketedPasteMode, insertMode: this._core.coreService.modes.insertMode, mouseTrackingMode: e, originMode: t.origin, reverseWraparoundMode: t.reverseWraparound, sendFocusMode: t.sendFocus, synchronizedOutputMode: t.synchronizedOutput, wraparoundMode: t.wraparound };
  }
  get options() {
    return this._publicOptions;
  }
  set options(t) {
    for (let e in t) this._publicOptions[e] = t[e];
  }
  blur() {
    this._core.blur();
  }
  focus() {
    this._core.focus();
  }
  input(t, e = !0) {
    this._core.input(t, e);
  }
  resize(t, e) {
    this._verifyIntegers(t, e), this._core.resize(t, e);
  }
  open(t) {
    this._core.open(t);
  }
  attachCustomKeyEventHandler(t) {
    this._core.attachCustomKeyEventHandler(t);
  }
  attachCustomWheelEventHandler(t) {
    this._core.attachCustomWheelEventHandler(t);
  }
  registerLinkProvider(t) {
    return this._core.registerLinkProvider(t);
  }
  registerCharacterJoiner(t) {
    return this._checkProposedApi(), this._core.registerCharacterJoiner(t);
  }
  deregisterCharacterJoiner(t) {
    this._checkProposedApi(), this._core.deregisterCharacterJoiner(t);
  }
  registerMarker(t = 0) {
    return this._verifyIntegers(t), this._core.registerMarker(t);
  }
  registerDecoration(t) {
    return this._checkProposedApi(), this._verifyPositiveIntegers(t.x ?? 0, t.width ?? 0, t.height ?? 0), this._core.registerDecoration(t);
  }
  hasSelection() {
    return this._core.hasSelection();
  }
  select(t, e, i) {
    this._verifyIntegers(t, e, i), this._core.select(t, e, i);
  }
  getSelection() {
    return this._core.getSelection();
  }
  getSelectionPosition() {
    return this._core.getSelectionPosition();
  }
  clearSelection() {
    this._core.clearSelection();
  }
  selectAll() {
    this._core.selectAll();
  }
  selectLines(t, e) {
    this._verifyIntegers(t, e), this._core.selectLines(t, e);
  }
  dispose() {
    super.dispose();
  }
  scrollLines(t) {
    this._verifyIntegers(t), this._core.scrollLines(t);
  }
  scrollPages(t) {
    this._verifyIntegers(t), this._core.scrollPages(t);
  }
  scrollToTop() {
    this._core.scrollToTop();
  }
  scrollToBottom() {
    this._core.scrollToBottom();
  }
  scrollToLine(t) {
    this._verifyIntegers(t), this._core.scrollToLine(t);
  }
  clear() {
    this._core.clear();
  }
  write(t, e) {
    this._core.write(t, e);
  }
  writeln(t, e) {
    this._core.write(t), this._core.write(`\r
`, e);
  }
  paste(t) {
    this._core.paste(t);
  }
  refresh(t, e) {
    this._verifyIntegers(t, e), this._core.refresh(t, e);
  }
  reset() {
    this._core.reset();
  }
  clearTextureAtlas() {
    this._core.clearTextureAtlas();
  }
  loadAddon(t) {
    this._addonManager.loadAddon(this, t);
  }
  static get strings() {
    return { get promptLabel() {
      return Br.get();
    }, set promptLabel(t) {
      Br.set(t);
    }, get tooMuchOutput() {
      return Dr.get();
    }, set tooMuchOutput(t) {
      Dr.set(t);
    } };
  }
  _verifyIntegers(...t) {
    for (St of t) if (St === 1 / 0 || isNaN(St) || St % 1 !== 0) throw new Error("This API only accepts integers");
  }
  _verifyPositiveIntegers(...t) {
    for (St of t) if (St && (St === 1 / 0 || isNaN(St) || St % 1 !== 0 || St < 0)) throw new Error("This API only accepts positive integers");
  }
};
/**
 * Copyright (c) 2014-2024 The xterm.js authors. All rights reserved.
 * @license MIT
 *
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * @license MIT
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 */
var Tu = 2, Au = 1, Pu = class {
  activate(t) {
    this._terminal = t;
  }
  dispose() {
  }
  fit() {
    let t = this.proposeDimensions();
    if (!t || !this._terminal || isNaN(t.cols) || isNaN(t.rows)) return;
    let e = this._terminal._core;
    (this._terminal.rows !== t.rows || this._terminal.cols !== t.cols) && (e._renderService.clear(), this._terminal.resize(t.cols, t.rows));
  }
  proposeDimensions() {
    var d;
    if (!this._terminal || !this._terminal.element || !this._terminal.element.parentElement) return;
    let t = this._terminal._core._renderService.dimensions;
    if (t.css.cell.width === 0 || t.css.cell.height === 0) return;
    let e = this._terminal.options.scrollback === 0 ? 0 : ((d = this._terminal.options.overviewRuler) == null ? void 0 : d.width) || 14, i = window.getComputedStyle(this._terminal.element.parentElement), s = parseInt(i.getPropertyValue("height")), r = Math.max(0, parseInt(i.getPropertyValue("width"))), n = window.getComputedStyle(this._terminal.element), o = { top: parseInt(n.getPropertyValue("padding-top")), bottom: parseInt(n.getPropertyValue("padding-bottom")), right: parseInt(n.getPropertyValue("padding-right")), left: parseInt(n.getPropertyValue("padding-left")) }, a = o.top + o.bottom, l = o.right + o.left, h = s - a, c = r - l - e;
    return { cols: Math.max(Tu, Math.floor(c / t.css.cell.width)), rows: Math.max(Au, Math.floor(h / t.css.cell.height)) };
  }
};
/**
 * Copyright (c) 2014-2024 The xterm.js authors. All rights reserved.
 * @license MIT
 *
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * @license MIT
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 */
var Ou = (t, e, i, s) => {
  for (var r = e, n = t.length - 1, o; n >= 0; n--) (o = t[n]) && (r = o(r) || r);
  return r;
}, Iu = (t, e) => (i, s) => e(i, s, t), $u = class {
  constructor() {
    this.listeners = [], this.unexpectedErrorHandler = function(t) {
      setTimeout(() => {
        throw t.stack ? Go.isErrorNoTelemetry(t) ? new Go(t.message + `

` + t.stack) : new Error(t.message + `

` + t.stack) : t;
      }, 0);
    };
  }
  addListener(t) {
    return this.listeners.push(t), () => {
      this._removeListener(t);
    };
  }
  emit(t) {
    this.listeners.forEach((e) => {
      e(t);
    });
  }
  _removeListener(t) {
    this.listeners.splice(this.listeners.indexOf(t), 1);
  }
  setUnexpectedErrorHandler(t) {
    this.unexpectedErrorHandler = t;
  }
  getUnexpectedErrorHandler() {
    return this.unexpectedErrorHandler;
  }
  onUnexpectedError(t) {
    this.unexpectedErrorHandler(t), this.emit(t);
  }
  onUnexpectedExternalError(t) {
    this.unexpectedErrorHandler(t);
  }
}, Fu = new $u();
function fr(t) {
  Nu(t) || Fu.onUnexpectedError(t);
}
var fn = "Canceled";
function Nu(t) {
  return t instanceof Wu ? !0 : t instanceof Error && t.name === fn && t.message === fn;
}
var Wu = class extends Error {
  constructor() {
    super(fn), this.name = this.message;
  }
}, Go = class gn extends Error {
  constructor(e) {
    super(e), this.name = "CodeExpectedError";
  }
  static fromError(e) {
    if (e instanceof gn) return e;
    let i = new gn();
    return i.message = e.message, i.stack = e.stack, i;
  }
  static isErrorNoTelemetry(e) {
    return e.name === "CodeExpectedError";
  }
}, zu;
((t) => {
  function e(n) {
    return n < 0;
  }
  t.isLessThan = e;
  function i(n) {
    return n <= 0;
  }
  t.isLessThanOrEqual = i;
  function s(n) {
    return n > 0;
  }
  t.isGreaterThan = s;
  function r(n) {
    return n === 0;
  }
  t.isNeitherLessOrGreaterThan = r, t.greaterThan = 1, t.lessThan = -1, t.neitherLessOrGreaterThan = 0;
})(zu || (zu = {}));
function Hu(t, e) {
  let i = this, s = !1, r;
  return function() {
    return s || (s = !0, e || (r = t.apply(i, arguments))), r;
  };
}
var kh;
((t) => {
  function e(w) {
    return w && typeof w == "object" && typeof w[Symbol.iterator] == "function";
  }
  t.is = e;
  let i = Object.freeze([]);
  function s() {
    return i;
  }
  t.empty = s;
  function* r(w) {
    yield w;
  }
  t.single = r;
  function n(w) {
    return e(w) ? w : r(w);
  }
  t.wrap = n;
  function o(w) {
    return w || i;
  }
  t.from = o;
  function* a(w) {
    for (let L = w.length - 1; L >= 0; L--) yield w[L];
  }
  t.reverse = a;
  function l(w) {
    return !w || w[Symbol.iterator]().next().done === !0;
  }
  t.isEmpty = l;
  function h(w) {
    return w[Symbol.iterator]().next().value;
  }
  t.first = h;
  function c(w, L) {
    let D = 0;
    for (let F of w) if (L(F, D++)) return !0;
    return !1;
  }
  t.some = c;
  function d(w, L) {
    for (let D of w) if (L(D)) return D;
  }
  t.find = d;
  function* u(w, L) {
    for (let D of w) L(D) && (yield D);
  }
  t.filter = u;
  function* g(w, L) {
    let D = 0;
    for (let F of w) yield L(F, D++);
  }
  t.map = g;
  function* f(w, L) {
    let D = 0;
    for (let F of w) yield* L(F, D++);
  }
  t.flatMap = f;
  function* b(...w) {
    for (let L of w) yield* L;
  }
  t.concat = b;
  function E(w, L, D) {
    let F = D;
    for (let V of w) F = L(F, V);
    return F;
  }
  t.reduce = E;
  function* T(w, L, D = w.length) {
    for (L < 0 && (L += w.length), D < 0 ? D += w.length : D > w.length && (D = w.length); L < D; L++) yield w[L];
  }
  t.slice = T;
  function A(w, L = Number.POSITIVE_INFINITY) {
    let D = [];
    if (L === 0) return [D, w];
    let F = w[Symbol.iterator]();
    for (let V = 0; V < L; V++) {
      let ee = F.next();
      if (ee.done) return [D, t.empty()];
      D.push(ee.value);
    }
    return [D, { [Symbol.iterator]() {
      return F;
    } }];
  }
  t.consume = A;
  async function P(w) {
    let L = [];
    for await (let D of w) L.push(D);
    return Promise.resolve(L);
  }
  t.asyncToArray = P;
})(kh || (kh = {}));
function Lh(t) {
  if (kh.is(t)) {
    let e = [];
    for (let i of t) if (i) try {
      i.dispose();
    } catch (s) {
      e.push(s);
    }
    if (e.length === 1) throw e[0];
    if (e.length > 1) throw new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(t) ? [] : t;
  } else if (t) return t.dispose(), t;
}
function Eh(...t) {
  return ze(() => Lh(t));
}
function ze(t) {
  return { dispose: Hu(() => {
    t();
  }) };
}
var Mh = class Rh {
  constructor() {
    this._toDispose = /* @__PURE__ */ new Set(), this._isDisposed = !1;
  }
  dispose() {
    this._isDisposed || (this._isDisposed = !0, this.clear());
  }
  get isDisposed() {
    return this._isDisposed;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      Lh(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(e) {
    if (!e) return e;
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    return this._isDisposed ? Rh.DISABLE_DISPOSED_WARNING || console.warn(new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!").stack) : this._toDispose.add(e), e;
  }
  delete(e) {
    if (e) {
      if (e === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(e), e.dispose();
    }
  }
  deleteAndLeak(e) {
    e && this._toDispose.has(e) && (this._toDispose.delete(e), void 0);
  }
};
Mh.DISABLE_DISPOSED_WARNING = !1;
var Ei = Mh, vt = class {
  constructor() {
    this._store = new Ei(), this._store;
  }
  dispose() {
    this._store.dispose();
  }
  _register(e) {
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    return this._store.add(e);
  }
};
vt.None = Object.freeze({ dispose() {
} });
var qi = class {
  constructor() {
    this._isDisposed = !1;
  }
  get value() {
    return this._isDisposed ? void 0 : this._value;
  }
  set value(e) {
    var i;
    this._isDisposed || e === this._value || ((i = this._value) == null || i.dispose(), this._value = e);
  }
  clear() {
    this.value = void 0;
  }
  dispose() {
    var e;
    this._isDisposed = !0, (e = this._value) == null || e.dispose(), this._value = void 0;
  }
  clearAndLeak() {
    let e = this._value;
    return this._value = void 0, e;
  }
}, Pn = typeof process < "u" && "title" in process, Gs = Pn ? "node" : navigator.userAgent, Uu = Pn ? "node" : navigator.platform, qu = Gs.includes("Firefox"), Ku = Gs.includes("Edge"), Bh = /^((?!chrome|android).)*safari/i.test(Gs);
function Vu() {
  if (!Bh) return 0;
  let t = Gs.match(/Version\/(\d+)/);
  return t === null || t.length < 2 ? 0 : parseInt(t[1]);
}
Uu.indexOf("Linux") >= 0;
var Yu = "", De = 0, Te = 0, Ae = 0, _e = 0, ht = { css: "#00000000", rgba: 0 }, Ge;
((t) => {
  function e(r, n, o, a) {
    return a !== void 0 ? `#${ei(r)}${ei(n)}${ei(o)}${ei(a)}` : `#${ei(r)}${ei(n)}${ei(o)}`;
  }
  t.toCss = e;
  function i(r, n, o, a = 255) {
    return (r << 24 | n << 16 | o << 8 | a) >>> 0;
  }
  t.toRgba = i;
  function s(r, n, o, a) {
    return { css: t.toCss(r, n, o, a), rgba: t.toRgba(r, n, o, a) };
  }
  t.toColor = s;
})(Ge || (Ge = {}));
var Qi;
((t) => {
  function e(l, h) {
    if (_e = (h.rgba & 255) / 255, _e === 1) return { css: h.css, rgba: h.rgba };
    let c = h.rgba >> 24 & 255, d = h.rgba >> 16 & 255, u = h.rgba >> 8 & 255, g = l.rgba >> 24 & 255, f = l.rgba >> 16 & 255, b = l.rgba >> 8 & 255;
    De = g + Math.round((c - g) * _e), Te = f + Math.round((d - f) * _e), Ae = b + Math.round((u - b) * _e);
    let E = Ge.toCss(De, Te, Ae), T = Ge.toRgba(De, Te, Ae);
    return { css: E, rgba: T };
  }
  t.blend = e;
  function i(l) {
    return (l.rgba & 255) === 255;
  }
  t.isOpaque = i;
  function s(l, h, c) {
    let d = oi.ensureContrastRatio(l.rgba, h.rgba, c);
    if (d) return Ge.toColor(d >> 24 & 255, d >> 16 & 255, d >> 8 & 255);
  }
  t.ensureContrastRatio = s;
  function r(l) {
    let h = (l.rgba | 255) >>> 0;
    return [De, Te, Ae] = oi.toChannels(h), { css: Ge.toCss(De, Te, Ae), rgba: h };
  }
  t.opaque = r;
  function n(l, h) {
    return _e = Math.round(h * 255), [De, Te, Ae] = oi.toChannels(l.rgba), { css: Ge.toCss(De, Te, Ae, _e), rgba: Ge.toRgba(De, Te, Ae, _e) };
  }
  t.opacity = n;
  function o(l, h) {
    return _e = l.rgba & 255, n(l, _e * h / 255);
  }
  t.multiplyOpacity = o;
  function a(l) {
    return [l.rgba >> 24 & 255, l.rgba >> 16 & 255, l.rgba >> 8 & 255];
  }
  t.toColorRGB = a;
})(Qi || (Qi = {}));
var Gu;
((t) => {
  let e, i;
  try {
    let r = document.createElement("canvas");
    r.width = 1, r.height = 1;
    let n = r.getContext("2d", { willReadFrequently: !0 });
    n && (e = n, e.globalCompositeOperation = "copy", i = e.createLinearGradient(0, 0, 1, 1));
  } catch {
  }
  function s(r) {
    if (r.match(/#[\da-f]{3,8}/i)) switch (r.length) {
      case 4:
        return De = parseInt(r.slice(1, 2).repeat(2), 16), Te = parseInt(r.slice(2, 3).repeat(2), 16), Ae = parseInt(r.slice(3, 4).repeat(2), 16), Ge.toColor(De, Te, Ae);
      case 5:
        return De = parseInt(r.slice(1, 2).repeat(2), 16), Te = parseInt(r.slice(2, 3).repeat(2), 16), Ae = parseInt(r.slice(3, 4).repeat(2), 16), _e = parseInt(r.slice(4, 5).repeat(2), 16), Ge.toColor(De, Te, Ae, _e);
      case 7:
        return { css: r, rgba: (parseInt(r.slice(1), 16) << 8 | 255) >>> 0 };
      case 9:
        return { css: r, rgba: parseInt(r.slice(1), 16) >>> 0 };
    }
    let n = r.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);
    if (n) return De = parseInt(n[1]), Te = parseInt(n[2]), Ae = parseInt(n[3]), _e = Math.round((n[5] === void 0 ? 1 : parseFloat(n[5])) * 255), Ge.toColor(De, Te, Ae, _e);
    if (!e || !i) throw new Error("css.toColor: Unsupported css format");
    if (e.fillStyle = i, e.fillStyle = r, typeof e.fillStyle != "string") throw new Error("css.toColor: Unsupported css format");
    if (e.fillRect(0, 0, 1, 1), [De, Te, Ae, _e] = e.getImageData(0, 0, 1, 1).data, _e !== 255) throw new Error("css.toColor: Unsupported css format");
    return { rgba: Ge.toRgba(De, Te, Ae, _e), css: r };
  }
  t.toColor = s;
})(Gu || (Gu = {}));
var Ye;
((t) => {
  function e(s) {
    return i(s >> 16 & 255, s >> 8 & 255, s & 255);
  }
  t.relativeLuminance = e;
  function i(s, r, n) {
    let o = s / 255, a = r / 255, l = n / 255, h = o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4), c = a <= 0.03928 ? a / 12.92 : Math.pow((a + 0.055) / 1.055, 2.4), d = l <= 0.03928 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4);
    return h * 0.2126 + c * 0.7152 + d * 0.0722;
  }
  t.relativeLuminance2 = i;
})(Ye || (Ye = {}));
var oi;
((t) => {
  function e(o, a) {
    if (_e = (a & 255) / 255, _e === 1) return a;
    let l = a >> 24 & 255, h = a >> 16 & 255, c = a >> 8 & 255, d = o >> 24 & 255, u = o >> 16 & 255, g = o >> 8 & 255;
    return De = d + Math.round((l - d) * _e), Te = u + Math.round((h - u) * _e), Ae = g + Math.round((c - g) * _e), Ge.toRgba(De, Te, Ae);
  }
  t.blend = e;
  function i(o, a, l) {
    let h = Ye.relativeLuminance(o >> 8), c = Ye.relativeLuminance(a >> 8);
    if (At(h, c) < l) {
      if (c < h) {
        let g = s(o, a, l), f = At(h, Ye.relativeLuminance(g >> 8));
        if (f < l) {
          let b = r(o, a, l), E = At(h, Ye.relativeLuminance(b >> 8));
          return f > E ? g : b;
        }
        return g;
      }
      let d = r(o, a, l), u = At(h, Ye.relativeLuminance(d >> 8));
      if (u < l) {
        let g = s(o, a, l), f = At(h, Ye.relativeLuminance(g >> 8));
        return u > f ? d : g;
      }
      return d;
    }
  }
  t.ensureContrastRatio = i;
  function s(o, a, l) {
    let h = o >> 24 & 255, c = o >> 16 & 255, d = o >> 8 & 255, u = a >> 24 & 255, g = a >> 16 & 255, f = a >> 8 & 255, b = At(Ye.relativeLuminance2(u, g, f), Ye.relativeLuminance2(h, c, d));
    for (; b < l && (u > 0 || g > 0 || f > 0); ) u -= Math.max(0, Math.ceil(u * 0.1)), g -= Math.max(0, Math.ceil(g * 0.1)), f -= Math.max(0, Math.ceil(f * 0.1)), b = At(Ye.relativeLuminance2(u, g, f), Ye.relativeLuminance2(h, c, d));
    return (u << 24 | g << 16 | f << 8 | 255) >>> 0;
  }
  t.reduceLuminance = s;
  function r(o, a, l) {
    let h = o >> 24 & 255, c = o >> 16 & 255, d = o >> 8 & 255, u = a >> 24 & 255, g = a >> 16 & 255, f = a >> 8 & 255, b = At(Ye.relativeLuminance2(u, g, f), Ye.relativeLuminance2(h, c, d));
    for (; b < l && (u < 255 || g < 255 || f < 255); ) u = Math.min(255, u + Math.ceil((255 - u) * 0.1)), g = Math.min(255, g + Math.ceil((255 - g) * 0.1)), f = Math.min(255, f + Math.ceil((255 - f) * 0.1)), b = At(Ye.relativeLuminance2(u, g, f), Ye.relativeLuminance2(h, c, d));
    return (u << 24 | g << 16 | f << 8 | 255) >>> 0;
  }
  t.increaseLuminance = r;
  function n(o) {
    return [o >> 24 & 255, o >> 16 & 255, o >> 8 & 255, o & 255];
  }
  t.toChannels = n;
})(oi || (oi = {}));
function ei(t) {
  let e = t.toString(16);
  return e.length < 2 ? "0" + e : e;
}
function At(t, e) {
  return t < e ? (e + 0.05) / (t + 0.05) : (t + 0.05) / (e + 0.05);
}
function Se(t) {
  if (!t) throw new Error("value must not be falsy");
  return t;
}
function On(t) {
  return 57508 <= t && t <= 57558;
}
function ju(t) {
  return 57520 <= t && t <= 57527;
}
function Xu(t) {
  return 57344 <= t && t <= 63743;
}
function Zu(t) {
  return 9472 <= t && t <= 9631;
}
function Ju(t) {
  return t >= 128512 && t <= 128591 || t >= 127744 && t <= 128511 || t >= 128640 && t <= 128767 || t >= 9728 && t <= 9983 || t >= 9984 && t <= 10175 || t >= 65024 && t <= 65039 || t >= 129280 && t <= 129535 || t >= 127462 && t <= 127487;
}
function Qu(t, e, i, s) {
  return e === 1 && i > Math.ceil(s * 1.5) && t !== void 0 && t > 255 && !Ju(t) && !On(t) && !Xu(t);
}
function Dh(t) {
  return On(t) || Zu(t);
}
function e_() {
  return { css: { canvas: ws(), cell: ws() }, device: { canvas: ws(), cell: ws(), char: { width: 0, height: 0, left: 0, top: 0 } } };
}
function ws() {
  return { width: 0, height: 0 };
}
function t_(t, e, i = 0) {
  return (t - (Math.round(e) * 2 - i)) % (Math.round(e) * 2);
}
var Oe = 0, Le = 0, wt = !1, Pt = !1, Cs = !1, et, gr = 0, i_ = class {
  constructor(t, e, i, s, r, n) {
    this._terminal = t, this._optionService = e, this._selectionRenderModel = i, this._decorationService = s, this._coreBrowserService = r, this._themeService = n, this.result = { fg: 0, bg: 0, ext: 0 };
  }
  resolve(t, e, i, s) {
    if (this.result.bg = t.bg, this.result.fg = t.fg, this.result.ext = t.bg & 268435456 ? t.extended.ext : 0, Le = 0, Oe = 0, Pt = !1, wt = !1, Cs = !1, et = this._themeService.colors, gr = 0, t.getCode() !== 0 && t.extended.underlineStyle === 4) {
      let r = Math.max(1, Math.floor(this._optionService.rawOptions.fontSize * this._coreBrowserService.dpr / 15));
      gr = e * s % (Math.round(r) * 2);
    }
    if (this._decorationService.forEachDecorationAtCell(e, i, "bottom", (r) => {
      r.backgroundColorRGB && (Le = r.backgroundColorRGB.rgba >> 8 & 16777215, Pt = !0), r.foregroundColorRGB && (Oe = r.foregroundColorRGB.rgba >> 8 & 16777215, wt = !0);
    }), Cs = this._selectionRenderModel.isCellSelected(this._terminal, e, i), Cs) {
      if (this.result.fg & 67108864 || this.result.bg & 50331648) {
        if (this.result.fg & 67108864) switch (this.result.fg & 50331648) {
          case 16777216:
          case 33554432:
            Le = this._themeService.colors.ansi[this.result.fg & 255].rgba;
            break;
          case 50331648:
            Le = (this.result.fg & 16777215) << 8 | 255;
            break;
          case 0:
          default:
            Le = this._themeService.colors.foreground.rgba;
        }
        else switch (this.result.bg & 50331648) {
          case 16777216:
          case 33554432:
            Le = this._themeService.colors.ansi[this.result.bg & 255].rgba;
            break;
          case 50331648:
            Le = (this.result.bg & 16777215) << 8 | 255;
            break;
        }
        Le = oi.blend(Le, (this._coreBrowserService.isFocused ? et.selectionBackgroundOpaque : et.selectionInactiveBackgroundOpaque).rgba & 4294967040 | 128) >> 8 & 16777215;
      } else Le = (this._coreBrowserService.isFocused ? et.selectionBackgroundOpaque : et.selectionInactiveBackgroundOpaque).rgba >> 8 & 16777215;
      if (Pt = !0, et.selectionForeground && (Oe = et.selectionForeground.rgba >> 8 & 16777215, wt = !0), Dh(t.getCode())) {
        if (this.result.fg & 67108864 && !(this.result.bg & 50331648)) Oe = (this._coreBrowserService.isFocused ? et.selectionBackgroundOpaque : et.selectionInactiveBackgroundOpaque).rgba >> 8 & 16777215;
        else {
          if (this.result.fg & 67108864) switch (this.result.bg & 50331648) {
            case 16777216:
            case 33554432:
              Oe = this._themeService.colors.ansi[this.result.bg & 255].rgba;
              break;
            case 50331648:
              Oe = (this.result.bg & 16777215) << 8 | 255;
              break;
          }
          else switch (this.result.fg & 50331648) {
            case 16777216:
            case 33554432:
              Oe = this._themeService.colors.ansi[this.result.fg & 255].rgba;
              break;
            case 50331648:
              Oe = (this.result.fg & 16777215) << 8 | 255;
              break;
            case 0:
            default:
              Oe = this._themeService.colors.foreground.rgba;
          }
          Oe = oi.blend(Oe, (this._coreBrowserService.isFocused ? et.selectionBackgroundOpaque : et.selectionInactiveBackgroundOpaque).rgba & 4294967040 | 128) >> 8 & 16777215;
        }
        wt = !0;
      }
    }
    this._decorationService.forEachDecorationAtCell(e, i, "top", (r) => {
      r.backgroundColorRGB && (Le = r.backgroundColorRGB.rgba >> 8 & 16777215, Pt = !0), r.foregroundColorRGB && (Oe = r.foregroundColorRGB.rgba >> 8 & 16777215, wt = !0);
    }), Pt && (Cs ? Le = t.bg & -16777216 & -134217729 | Le | 50331648 : Le = t.bg & -16777216 | Le | 50331648), wt && (Oe = t.fg & -16777216 & -67108865 | Oe | 50331648), this.result.fg & 67108864 && (Pt && !wt && (this.result.bg & 50331648 ? Oe = this.result.fg & -134217728 | this.result.bg & 67108863 : Oe = this.result.fg & -134217728 | et.background.rgba >> 8 & 16777215 & 16777215 | 50331648, wt = !0), !Pt && wt && (this.result.fg & 50331648 ? Le = this.result.bg & -67108864 | this.result.fg & 67108863 : Le = this.result.bg & -67108864 | et.foreground.rgba >> 8 & 16777215 & 16777215 | 50331648, Pt = !0)), et = void 0, this.result.bg = Pt ? Le : this.result.bg, this.result.fg = wt ? Oe : this.result.fg, this.result.ext &= 536870911, this.result.ext |= gr << 29 & 3758096384;
  }
}, s_ = 0.5, Th = qu || Ku ? "bottom" : "ideographic", r_ = { "▀": [{ x: 0, y: 0, w: 8, h: 4 }], "▁": [{ x: 0, y: 7, w: 8, h: 1 }], "▂": [{ x: 0, y: 6, w: 8, h: 2 }], "▃": [{ x: 0, y: 5, w: 8, h: 3 }], "▄": [{ x: 0, y: 4, w: 8, h: 4 }], "▅": [{ x: 0, y: 3, w: 8, h: 5 }], "▆": [{ x: 0, y: 2, w: 8, h: 6 }], "▇": [{ x: 0, y: 1, w: 8, h: 7 }], "█": [{ x: 0, y: 0, w: 8, h: 8 }], "▉": [{ x: 0, y: 0, w: 7, h: 8 }], "▊": [{ x: 0, y: 0, w: 6, h: 8 }], "▋": [{ x: 0, y: 0, w: 5, h: 8 }], "▌": [{ x: 0, y: 0, w: 4, h: 8 }], "▍": [{ x: 0, y: 0, w: 3, h: 8 }], "▎": [{ x: 0, y: 0, w: 2, h: 8 }], "▏": [{ x: 0, y: 0, w: 1, h: 8 }], "▐": [{ x: 4, y: 0, w: 4, h: 8 }], "▔": [{ x: 0, y: 0, w: 8, h: 1 }], "▕": [{ x: 7, y: 0, w: 1, h: 8 }], "▖": [{ x: 0, y: 4, w: 4, h: 4 }], "▗": [{ x: 4, y: 4, w: 4, h: 4 }], "▘": [{ x: 0, y: 0, w: 4, h: 4 }], "▙": [{ x: 0, y: 0, w: 4, h: 8 }, { x: 0, y: 4, w: 8, h: 4 }], "▚": [{ x: 0, y: 0, w: 4, h: 4 }, { x: 4, y: 4, w: 4, h: 4 }], "▛": [{ x: 0, y: 0, w: 4, h: 8 }, { x: 4, y: 0, w: 4, h: 4 }], "▜": [{ x: 0, y: 0, w: 8, h: 4 }, { x: 4, y: 0, w: 4, h: 8 }], "▝": [{ x: 4, y: 0, w: 4, h: 4 }], "▞": [{ x: 4, y: 0, w: 4, h: 4 }, { x: 0, y: 4, w: 4, h: 4 }], "▟": [{ x: 4, y: 0, w: 4, h: 8 }, { x: 0, y: 4, w: 8, h: 4 }], "🭰": [{ x: 1, y: 0, w: 1, h: 8 }], "🭱": [{ x: 2, y: 0, w: 1, h: 8 }], "🭲": [{ x: 3, y: 0, w: 1, h: 8 }], "🭳": [{ x: 4, y: 0, w: 1, h: 8 }], "🭴": [{ x: 5, y: 0, w: 1, h: 8 }], "🭵": [{ x: 6, y: 0, w: 1, h: 8 }], "🭶": [{ x: 0, y: 1, w: 8, h: 1 }], "🭷": [{ x: 0, y: 2, w: 8, h: 1 }], "🭸": [{ x: 0, y: 3, w: 8, h: 1 }], "🭹": [{ x: 0, y: 4, w: 8, h: 1 }], "🭺": [{ x: 0, y: 5, w: 8, h: 1 }], "🭻": [{ x: 0, y: 6, w: 8, h: 1 }], "🭼": [{ x: 0, y: 0, w: 1, h: 8 }, { x: 0, y: 7, w: 8, h: 1 }], "🭽": [{ x: 0, y: 0, w: 1, h: 8 }, { x: 0, y: 0, w: 8, h: 1 }], "🭾": [{ x: 7, y: 0, w: 1, h: 8 }, { x: 0, y: 0, w: 8, h: 1 }], "🭿": [{ x: 7, y: 0, w: 1, h: 8 }, { x: 0, y: 7, w: 8, h: 1 }], "🮀": [{ x: 0, y: 0, w: 8, h: 1 }, { x: 0, y: 7, w: 8, h: 1 }], "🮁": [{ x: 0, y: 0, w: 8, h: 1 }, { x: 0, y: 2, w: 8, h: 1 }, { x: 0, y: 4, w: 8, h: 1 }, { x: 0, y: 7, w: 8, h: 1 }], "🮂": [{ x: 0, y: 0, w: 8, h: 2 }], "🮃": [{ x: 0, y: 0, w: 8, h: 3 }], "🮄": [{ x: 0, y: 0, w: 8, h: 5 }], "🮅": [{ x: 0, y: 0, w: 8, h: 6 }], "🮆": [{ x: 0, y: 0, w: 8, h: 7 }], "🮇": [{ x: 6, y: 0, w: 2, h: 8 }], "🮈": [{ x: 5, y: 0, w: 3, h: 8 }], "🮉": [{ x: 3, y: 0, w: 5, h: 8 }], "🮊": [{ x: 2, y: 0, w: 6, h: 8 }], "🮋": [{ x: 1, y: 0, w: 7, h: 8 }], "🮕": [{ x: 0, y: 0, w: 2, h: 2 }, { x: 4, y: 0, w: 2, h: 2 }, { x: 2, y: 2, w: 2, h: 2 }, { x: 6, y: 2, w: 2, h: 2 }, { x: 0, y: 4, w: 2, h: 2 }, { x: 4, y: 4, w: 2, h: 2 }, { x: 2, y: 6, w: 2, h: 2 }, { x: 6, y: 6, w: 2, h: 2 }], "🮖": [{ x: 2, y: 0, w: 2, h: 2 }, { x: 6, y: 0, w: 2, h: 2 }, { x: 0, y: 2, w: 2, h: 2 }, { x: 4, y: 2, w: 2, h: 2 }, { x: 2, y: 4, w: 2, h: 2 }, { x: 6, y: 4, w: 2, h: 2 }, { x: 0, y: 6, w: 2, h: 2 }, { x: 4, y: 6, w: 2, h: 2 }], "🮗": [{ x: 0, y: 2, w: 8, h: 2 }, { x: 0, y: 6, w: 8, h: 2 }] }, n_ = { "░": [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]], "▒": [[1, 0], [0, 0], [0, 1], [0, 0]], "▓": [[0, 1], [1, 1], [1, 0], [1, 1]] }, o_ = { "─": { 1: "M0,.5 L1,.5" }, "━": { 3: "M0,.5 L1,.5" }, "│": { 1: "M.5,0 L.5,1" }, "┃": { 3: "M.5,0 L.5,1" }, "┌": { 1: "M0.5,1 L.5,.5 L1,.5" }, "┏": { 3: "M0.5,1 L.5,.5 L1,.5" }, "┐": { 1: "M0,.5 L.5,.5 L.5,1" }, "┓": { 3: "M0,.5 L.5,.5 L.5,1" }, "└": { 1: "M.5,0 L.5,.5 L1,.5" }, "┗": { 3: "M.5,0 L.5,.5 L1,.5" }, "┘": { 1: "M.5,0 L.5,.5 L0,.5" }, "┛": { 3: "M.5,0 L.5,.5 L0,.5" }, "├": { 1: "M.5,0 L.5,1 M.5,.5 L1,.5" }, "┣": { 3: "M.5,0 L.5,1 M.5,.5 L1,.5" }, "┤": { 1: "M.5,0 L.5,1 M.5,.5 L0,.5" }, "┫": { 3: "M.5,0 L.5,1 M.5,.5 L0,.5" }, "┬": { 1: "M0,.5 L1,.5 M.5,.5 L.5,1" }, "┳": { 3: "M0,.5 L1,.5 M.5,.5 L.5,1" }, "┴": { 1: "M0,.5 L1,.5 M.5,.5 L.5,0" }, "┻": { 3: "M0,.5 L1,.5 M.5,.5 L.5,0" }, "┼": { 1: "M0,.5 L1,.5 M.5,0 L.5,1" }, "╋": { 3: "M0,.5 L1,.5 M.5,0 L.5,1" }, "╴": { 1: "M.5,.5 L0,.5" }, "╸": { 3: "M.5,.5 L0,.5" }, "╵": { 1: "M.5,.5 L.5,0" }, "╹": { 3: "M.5,.5 L.5,0" }, "╶": { 1: "M.5,.5 L1,.5" }, "╺": { 3: "M.5,.5 L1,.5" }, "╷": { 1: "M.5,.5 L.5,1" }, "╻": { 3: "M.5,.5 L.5,1" }, "═": { 1: (t, e) => `M0,${0.5 - e} L1,${0.5 - e} M0,${0.5 + e} L1,${0.5 + e}` }, "║": { 1: (t, e) => `M${0.5 - t},0 L${0.5 - t},1 M${0.5 + t},0 L${0.5 + t},1` }, "╒": { 1: (t, e) => `M.5,1 L.5,${0.5 - e} L1,${0.5 - e} M.5,${0.5 + e} L1,${0.5 + e}` }, "╓": { 1: (t, e) => `M${0.5 - t},1 L${0.5 - t},.5 L1,.5 M${0.5 + t},.5 L${0.5 + t},1` }, "╔": { 1: (t, e) => `M1,${0.5 - e} L${0.5 - t},${0.5 - e} L${0.5 - t},1 M1,${0.5 + e} L${0.5 + t},${0.5 + e} L${0.5 + t},1` }, "╕": { 1: (t, e) => `M0,${0.5 - e} L.5,${0.5 - e} L.5,1 M0,${0.5 + e} L.5,${0.5 + e}` }, "╖": { 1: (t, e) => `M${0.5 + t},1 L${0.5 + t},.5 L0,.5 M${0.5 - t},.5 L${0.5 - t},1` }, "╗": { 1: (t, e) => `M0,${0.5 + e} L${0.5 - t},${0.5 + e} L${0.5 - t},1 M0,${0.5 - e} L${0.5 + t},${0.5 - e} L${0.5 + t},1` }, "╘": { 1: (t, e) => `M.5,0 L.5,${0.5 + e} L1,${0.5 + e} M.5,${0.5 - e} L1,${0.5 - e}` }, "╙": { 1: (t, e) => `M1,.5 L${0.5 - t},.5 L${0.5 - t},0 M${0.5 + t},.5 L${0.5 + t},0` }, "╚": { 1: (t, e) => `M1,${0.5 - e} L${0.5 + t},${0.5 - e} L${0.5 + t},0 M1,${0.5 + e} L${0.5 - t},${0.5 + e} L${0.5 - t},0` }, "╛": { 1: (t, e) => `M0,${0.5 + e} L.5,${0.5 + e} L.5,0 M0,${0.5 - e} L.5,${0.5 - e}` }, "╜": { 1: (t, e) => `M0,.5 L${0.5 + t},.5 L${0.5 + t},0 M${0.5 - t},.5 L${0.5 - t},0` }, "╝": { 1: (t, e) => `M0,${0.5 - e} L${0.5 - t},${0.5 - e} L${0.5 - t},0 M0,${0.5 + e} L${0.5 + t},${0.5 + e} L${0.5 + t},0` }, "╞": { 1: (t, e) => `M.5,0 L.5,1 M.5,${0.5 - e} L1,${0.5 - e} M.5,${0.5 + e} L1,${0.5 + e}` }, "╟": { 1: (t, e) => `M${0.5 - t},0 L${0.5 - t},1 M${0.5 + t},0 L${0.5 + t},1 M${0.5 + t},.5 L1,.5` }, "╠": { 1: (t, e) => `M${0.5 - t},0 L${0.5 - t},1 M1,${0.5 + e} L${0.5 + t},${0.5 + e} L${0.5 + t},1 M1,${0.5 - e} L${0.5 + t},${0.5 - e} L${0.5 + t},0` }, "╡": { 1: (t, e) => `M.5,0 L.5,1 M0,${0.5 - e} L.5,${0.5 - e} M0,${0.5 + e} L.5,${0.5 + e}` }, "╢": { 1: (t, e) => `M0,.5 L${0.5 - t},.5 M${0.5 - t},0 L${0.5 - t},1 M${0.5 + t},0 L${0.5 + t},1` }, "╣": { 1: (t, e) => `M${0.5 + t},0 L${0.5 + t},1 M0,${0.5 + e} L${0.5 - t},${0.5 + e} L${0.5 - t},1 M0,${0.5 - e} L${0.5 - t},${0.5 - e} L${0.5 - t},0` }, "╤": { 1: (t, e) => `M0,${0.5 - e} L1,${0.5 - e} M0,${0.5 + e} L1,${0.5 + e} M.5,${0.5 + e} L.5,1` }, "╥": { 1: (t, e) => `M0,.5 L1,.5 M${0.5 - t},.5 L${0.5 - t},1 M${0.5 + t},.5 L${0.5 + t},1` }, "╦": { 1: (t, e) => `M0,${0.5 - e} L1,${0.5 - e} M0,${0.5 + e} L${0.5 - t},${0.5 + e} L${0.5 - t},1 M1,${0.5 + e} L${0.5 + t},${0.5 + e} L${0.5 + t},1` }, "╧": { 1: (t, e) => `M.5,0 L.5,${0.5 - e} M0,${0.5 - e} L1,${0.5 - e} M0,${0.5 + e} L1,${0.5 + e}` }, "╨": { 1: (t, e) => `M0,.5 L1,.5 M${0.5 - t},.5 L${0.5 - t},0 M${0.5 + t},.5 L${0.5 + t},0` }, "╩": { 1: (t, e) => `M0,${0.5 + e} L1,${0.5 + e} M0,${0.5 - e} L${0.5 - t},${0.5 - e} L${0.5 - t},0 M1,${0.5 - e} L${0.5 + t},${0.5 - e} L${0.5 + t},0` }, "╪": { 1: (t, e) => `M.5,0 L.5,1 M0,${0.5 - e} L1,${0.5 - e} M0,${0.5 + e} L1,${0.5 + e}` }, "╫": { 1: (t, e) => `M0,.5 L1,.5 M${0.5 - t},0 L${0.5 - t},1 M${0.5 + t},0 L${0.5 + t},1` }, "╬": { 1: (t, e) => `M0,${0.5 + e} L${0.5 - t},${0.5 + e} L${0.5 - t},1 M1,${0.5 + e} L${0.5 + t},${0.5 + e} L${0.5 + t},1 M0,${0.5 - e} L${0.5 - t},${0.5 - e} L${0.5 - t},0 M1,${0.5 - e} L${0.5 + t},${0.5 - e} L${0.5 + t},0` }, "╱": { 1: "M1,0 L0,1" }, "╲": { 1: "M0,0 L1,1" }, "╳": { 1: "M1,0 L0,1 M0,0 L1,1" }, "╼": { 1: "M.5,.5 L0,.5", 3: "M.5,.5 L1,.5" }, "╽": { 1: "M.5,.5 L.5,0", 3: "M.5,.5 L.5,1" }, "╾": { 1: "M.5,.5 L1,.5", 3: "M.5,.5 L0,.5" }, "╿": { 1: "M.5,.5 L.5,1", 3: "M.5,.5 L.5,0" }, "┍": { 1: "M.5,.5 L.5,1", 3: "M.5,.5 L1,.5" }, "┎": { 1: "M.5,.5 L1,.5", 3: "M.5,.5 L.5,1" }, "┑": { 1: "M.5,.5 L.5,1", 3: "M.5,.5 L0,.5" }, "┒": { 1: "M.5,.5 L0,.5", 3: "M.5,.5 L.5,1" }, "┕": { 1: "M.5,.5 L.5,0", 3: "M.5,.5 L1,.5" }, "┖": { 1: "M.5,.5 L1,.5", 3: "M.5,.5 L.5,0" }, "┙": { 1: "M.5,.5 L.5,0", 3: "M.5,.5 L0,.5" }, "┚": { 1: "M.5,.5 L0,.5", 3: "M.5,.5 L.5,0" }, "┝": { 1: "M.5,0 L.5,1", 3: "M.5,.5 L1,.5" }, "┞": { 1: "M0.5,1 L.5,.5 L1,.5", 3: "M.5,.5 L.5,0" }, "┟": { 1: "M.5,0 L.5,.5 L1,.5", 3: "M.5,.5 L.5,1" }, "┠": { 1: "M.5,.5 L1,.5", 3: "M.5,0 L.5,1" }, "┡": { 1: "M.5,.5 L.5,1", 3: "M.5,0 L.5,.5 L1,.5" }, "┢": { 1: "M.5,.5 L.5,0", 3: "M0.5,1 L.5,.5 L1,.5" }, "┥": { 1: "M.5,0 L.5,1", 3: "M.5,.5 L0,.5" }, "┦": { 1: "M0,.5 L.5,.5 L.5,1", 3: "M.5,.5 L.5,0" }, "┧": { 1: "M.5,0 L.5,.5 L0,.5", 3: "M.5,.5 L.5,1" }, "┨": { 1: "M.5,.5 L0,.5", 3: "M.5,0 L.5,1" }, "┩": { 1: "M.5,.5 L.5,1", 3: "M.5,0 L.5,.5 L0,.5" }, "┪": { 1: "M.5,.5 L.5,0", 3: "M0,.5 L.5,.5 L.5,1" }, "┭": { 1: "M0.5,1 L.5,.5 L1,.5", 3: "M.5,.5 L0,.5" }, "┮": { 1: "M0,.5 L.5,.5 L.5,1", 3: "M.5,.5 L1,.5" }, "┯": { 1: "M.5,.5 L.5,1", 3: "M0,.5 L1,.5" }, "┰": { 1: "M0,.5 L1,.5", 3: "M.5,.5 L.5,1" }, "┱": { 1: "M.5,.5 L1,.5", 3: "M0,.5 L.5,.5 L.5,1" }, "┲": { 1: "M.5,.5 L0,.5", 3: "M0.5,1 L.5,.5 L1,.5" }, "┵": { 1: "M.5,0 L.5,.5 L1,.5", 3: "M.5,.5 L0,.5" }, "┶": { 1: "M.5,0 L.5,.5 L0,.5", 3: "M.5,.5 L1,.5" }, "┷": { 1: "M.5,.5 L.5,0", 3: "M0,.5 L1,.5" }, "┸": { 1: "M0,.5 L1,.5", 3: "M.5,.5 L.5,0" }, "┹": { 1: "M.5,.5 L1,.5", 3: "M.5,0 L.5,.5 L0,.5" }, "┺": { 1: "M.5,.5 L0,.5", 3: "M.5,0 L.5,.5 L1,.5" }, "┽": { 1: "M.5,0 L.5,1 M.5,.5 L1,.5", 3: "M.5,.5 L0,.5" }, "┾": { 1: "M.5,0 L.5,1 M.5,.5 L0,.5", 3: "M.5,.5 L1,.5" }, "┿": { 1: "M.5,0 L.5,1", 3: "M0,.5 L1,.5" }, "╀": { 1: "M0,.5 L1,.5 M.5,.5 L.5,1", 3: "M.5,.5 L.5,0" }, "╁": { 1: "M.5,.5 L.5,0 M0,.5 L1,.5", 3: "M.5,.5 L.5,1" }, "╂": { 1: "M0,.5 L1,.5", 3: "M.5,0 L.5,1" }, "╃": { 1: "M0.5,1 L.5,.5 L1,.5", 3: "M.5,0 L.5,.5 L0,.5" }, "╄": { 1: "M0,.5 L.5,.5 L.5,1", 3: "M.5,0 L.5,.5 L1,.5" }, "╅": { 1: "M.5,0 L.5,.5 L1,.5", 3: "M0,.5 L.5,.5 L.5,1" }, "╆": { 1: "M.5,0 L.5,.5 L0,.5", 3: "M0.5,1 L.5,.5 L1,.5" }, "╇": { 1: "M.5,.5 L.5,1", 3: "M.5,.5 L.5,0 M0,.5 L1,.5" }, "╈": { 1: "M.5,.5 L.5,0", 3: "M0,.5 L1,.5 M.5,.5 L.5,1" }, "╉": { 1: "M.5,.5 L1,.5", 3: "M.5,0 L.5,1 M.5,.5 L0,.5" }, "╊": { 1: "M.5,.5 L0,.5", 3: "M.5,0 L.5,1 M.5,.5 L1,.5" }, "╌": { 1: "M.1,.5 L.4,.5 M.6,.5 L.9,.5" }, "╍": { 3: "M.1,.5 L.4,.5 M.6,.5 L.9,.5" }, "┄": { 1: "M.0667,.5 L.2667,.5 M.4,.5 L.6,.5 M.7333,.5 L.9333,.5" }, "┅": { 3: "M.0667,.5 L.2667,.5 M.4,.5 L.6,.5 M.7333,.5 L.9333,.5" }, "┈": { 1: "M.05,.5 L.2,.5 M.3,.5 L.45,.5 M.55,.5 L.7,.5 M.8,.5 L.95,.5" }, "┉": { 3: "M.05,.5 L.2,.5 M.3,.5 L.45,.5 M.55,.5 L.7,.5 M.8,.5 L.95,.5" }, "╎": { 1: "M.5,.1 L.5,.4 M.5,.6 L.5,.9" }, "╏": { 3: "M.5,.1 L.5,.4 M.5,.6 L.5,.9" }, "┆": { 1: "M.5,.0667 L.5,.2667 M.5,.4 L.5,.6 M.5,.7333 L.5,.9333" }, "┇": { 3: "M.5,.0667 L.5,.2667 M.5,.4 L.5,.6 M.5,.7333 L.5,.9333" }, "┊": { 1: "M.5,.05 L.5,.2 M.5,.3 L.5,.45 L.5,.55 M.5,.7 L.5,.95" }, "┋": { 3: "M.5,.05 L.5,.2 M.5,.3 L.5,.45 L.5,.55 M.5,.7 L.5,.95" }, "╭": { 1: (t, e) => `M.5,1 L.5,${0.5 + e / 0.15 * 0.5} C.5,${0.5 + e / 0.15 * 0.5},.5,.5,1,.5` }, "╮": { 1: (t, e) => `M.5,1 L.5,${0.5 + e / 0.15 * 0.5} C.5,${0.5 + e / 0.15 * 0.5},.5,.5,0,.5` }, "╯": { 1: (t, e) => `M.5,0 L.5,${0.5 - e / 0.15 * 0.5} C.5,${0.5 - e / 0.15 * 0.5},.5,.5,0,.5` }, "╰": { 1: (t, e) => `M.5,0 L.5,${0.5 - e / 0.15 * 0.5} C.5,${0.5 - e / 0.15 * 0.5},.5,.5,1,.5` } }, ns = { "": { d: "M.3,1 L.03,1 L.03,.88 C.03,.82,.06,.78,.11,.73 C.15,.7,.2,.68,.28,.65 L.43,.6 C.49,.58,.53,.56,.56,.53 C.59,.5,.6,.47,.6,.43 L.6,.27 L.4,.27 L.69,.1 L.98,.27 L.78,.27 L.78,.46 C.78,.52,.76,.56,.72,.61 C.68,.66,.63,.67,.56,.7 L.48,.72 C.42,.74,.38,.76,.35,.78 C.32,.8,.31,.84,.31,.88 L.31,1 M.3,.5 L.03,.59 L.03,.09 L.3,.09 L.3,.655", type: 0 }, "": { d: "M.7,.4 L.7,.47 L.2,.47 L.2,.03 L.355,.03 L.355,.4 L.705,.4 M.7,.5 L.86,.5 L.86,.95 L.69,.95 L.44,.66 L.46,.86 L.46,.95 L.3,.95 L.3,.49 L.46,.49 L.71,.78 L.69,.565 L.69,.5", type: 0 }, "": { d: "M.25,.94 C.16,.94,.11,.92,.11,.87 L.11,.53 C.11,.48,.15,.455,.23,.45 L.23,.3 C.23,.25,.26,.22,.31,.19 C.36,.16,.43,.15,.51,.15 C.59,.15,.66,.16,.71,.19 C.77,.22,.79,.26,.79,.3 L.79,.45 C.87,.45,.91,.48,.91,.53 L.91,.87 C.91,.92,.86,.94,.77,.94 L.24,.94 M.53,.2 C.49,.2,.45,.21,.42,.23 C.39,.25,.38,.27,.38,.3 L.38,.45 L.68,.45 L.68,.3 C.68,.27,.67,.25,.64,.23 C.61,.21,.58,.2,.53,.2 M.58,.82 L.58,.66 C.63,.65,.65,.63,.65,.6 C.65,.58,.64,.57,.61,.56 C.58,.55,.56,.54,.52,.54 C.48,.54,.46,.55,.43,.56 C.4,.57,.39,.59,.39,.6 C.39,.63,.41,.64,.46,.66 L.46,.82 L.57,.82", type: 0 }, "": { d: "M0,0 L1,.5 L0,1", type: 0, rightPadding: 2 }, "": { d: "M-1,-.5 L1,.5 L-1,1.5", type: 1, leftPadding: 1, rightPadding: 1 }, "": { d: "M1,0 L0,.5 L1,1", type: 0, leftPadding: 2 }, "": { d: "M2,-.5 L0,.5 L2,1.5", type: 1, leftPadding: 1, rightPadding: 1 }, "": { d: "M0,0 L0,1 C0.552,1,1,0.776,1,.5 C1,0.224,0.552,0,0,0", type: 0, rightPadding: 1 }, "": { d: "M.2,1 C.422,1,.8,.826,.78,.5 C.8,.174,0.422,0,.2,0", type: 1, rightPadding: 1 }, "": { d: "M1,0 L1,1 C0.448,1,0,0.776,0,.5 C0,0.224,0.448,0,1,0", type: 0, leftPadding: 1 }, "": { d: "M.8,1 C0.578,1,0.2,.826,.22,.5 C0.2,0.174,0.578,0,0.8,0", type: 1, leftPadding: 1 }, "": { d: "M-.5,-.5 L1.5,1.5 L-.5,1.5", type: 0 }, "": { d: "M-.5,-.5 L1.5,1.5", type: 1, leftPadding: 1, rightPadding: 1 }, "": { d: "M1.5,-.5 L-.5,1.5 L1.5,1.5", type: 0 }, "": { d: "M1.5,-.5 L-.5,1.5 L-.5,-.5", type: 0 }, "": { d: "M1.5,-.5 L-.5,1.5", type: 1, leftPadding: 1, rightPadding: 1 }, "": { d: "M-.5,-.5 L1.5,1.5 L1.5,-.5", type: 0 } };
ns[""] = ns[""];
ns[""] = ns[""];
function a_(t, e, i, s, r, n, o, a) {
  let l = r_[e];
  if (l) return h_(t, l, i, s, r, n), !0;
  let h = n_[e];
  if (h) return l_(t, h, i, s, r, n), !0;
  let c = o_[e];
  if (c) return c_(t, c, i, s, r, n, a), !0;
  let d = ns[e];
  return d ? (d_(t, d, i, s, r, n, o, a), !0) : !1;
}
function h_(t, e, i, s, r, n) {
  for (let o = 0; o < e.length; o++) {
    let a = e[o], l = r / 8, h = n / 8;
    t.fillRect(i + a.x * l, s + a.y * h, a.w * l, a.h * h);
  }
}
var jo = /* @__PURE__ */ new Map();
function l_(t, e, i, s, r, n) {
  let o = jo.get(e);
  o || (o = /* @__PURE__ */ new Map(), jo.set(e, o));
  let a = t.fillStyle;
  if (typeof a != "string") throw new Error(`Unexpected fillStyle type "${a}"`);
  let l = o.get(a);
  if (!l) {
    let h = e[0].length, c = e.length, d = t.canvas.ownerDocument.createElement("canvas");
    d.width = h, d.height = c;
    let u = Se(d.getContext("2d")), g = new ImageData(h, c), f, b, E, T;
    if (a.startsWith("#")) f = parseInt(a.slice(1, 3), 16), b = parseInt(a.slice(3, 5), 16), E = parseInt(a.slice(5, 7), 16), T = a.length > 7 && parseInt(a.slice(7, 9), 16) || 1;
    else if (a.startsWith("rgba")) [f, b, E, T] = a.substring(5, a.length - 1).split(",").map((A) => parseFloat(A));
    else throw new Error(`Unexpected fillStyle color format "${a}" when drawing pattern glyph`);
    for (let A = 0; A < c; A++) for (let P = 0; P < h; P++) g.data[(A * h + P) * 4] = f, g.data[(A * h + P) * 4 + 1] = b, g.data[(A * h + P) * 4 + 2] = E, g.data[(A * h + P) * 4 + 3] = e[A][P] * (T * 255);
    u.putImageData(g, 0, 0), l = Se(t.createPattern(d, null)), o.set(a, l);
  }
  t.fillStyle = l, t.fillRect(i, s, r, n);
}
function c_(t, e, i, s, r, n, o) {
  t.strokeStyle = t.fillStyle;
  for (let [a, l] of Object.entries(e)) {
    t.beginPath(), t.lineWidth = o * Number.parseInt(a);
    let h;
    if (typeof l == "function") {
      let c = 0.15 / n * r;
      h = l(0.15, c);
    } else h = l;
    for (let c of h.split(" ")) {
      let d = c[0], u = Ah[d];
      if (!u) {
        console.error(`Could not find drawing instructions for "${d}"`);
        continue;
      }
      let g = c.substring(1).split(",");
      !g[0] || !g[1] || u(t, Ph(g, r, n, i, s, !0, o));
    }
    t.stroke(), t.closePath();
  }
}
function d_(t, e, i, s, r, n, o, a) {
  let l = new Path2D();
  l.rect(i, s, r, n), t.clip(l), t.beginPath();
  let h = o / 12;
  t.lineWidth = a * h;
  for (let c of e.d.split(" ")) {
    let d = c[0], u = Ah[d];
    if (!u) {
      console.error(`Could not find drawing instructions for "${d}"`);
      continue;
    }
    let g = c.substring(1).split(",");
    !g[0] || !g[1] || u(t, Ph(g, r, n, i, s, !1, a, (e.leftPadding ?? 0) * (h / 2), (e.rightPadding ?? 0) * (h / 2)));
  }
  e.type === 1 ? (t.strokeStyle = t.fillStyle, t.stroke()) : t.fill(), t.closePath();
}
function Xo(t, e, i = 0) {
  return Math.max(Math.min(t, e), i);
}
var Ah = { C: (t, e) => t.bezierCurveTo(e[0], e[1], e[2], e[3], e[4], e[5]), L: (t, e) => t.lineTo(e[0], e[1]), M: (t, e) => t.moveTo(e[0], e[1]) };
function Ph(t, e, i, s, r, n, o, a = 0, l = 0) {
  let h = t.map((c) => parseFloat(c) || parseInt(c));
  if (h.length < 2) throw new Error("Too few arguments for instruction");
  for (let c = 0; c < h.length; c += 2) h[c] *= e - a * o - l * o, n && h[c] !== 0 && (h[c] = Xo(Math.round(h[c] + 0.5) - 0.5, e, 0)), h[c] += s + a * o;
  for (let c = 1; c < h.length; c += 2) h[c] *= i, n && h[c] !== 0 && (h[c] = Xo(Math.round(h[c] + 0.5) - 0.5, i, 0)), h[c] += r;
  return h;
}
var Zo = class {
  constructor() {
    this._data = {};
  }
  set(e, i, s) {
    this._data[e] || (this._data[e] = {}), this._data[e][i] = s;
  }
  get(e, i) {
    return this._data[e] ? this._data[e][i] : void 0;
  }
  clear() {
    this._data = {};
  }
}, Jo = class {
  constructor() {
    this._data = new Zo();
  }
  set(t, e, i, s, r) {
    this._data.get(t, e) || this._data.set(t, e, new Zo()), this._data.get(t, e).set(i, s, r);
  }
  get(t, e, i, s) {
    var r;
    return (r = this._data.get(t, e)) == null ? void 0 : r.get(i, s);
  }
  clear() {
    this._data.clear();
  }
}, Oh = class {
  constructor() {
    this._tasks = [], this._i = 0;
  }
  enqueue(e) {
    this._tasks.push(e), this._start();
  }
  flush() {
    for (; this._i < this._tasks.length; ) this._tasks[this._i]() || this._i++;
    this.clear();
  }
  clear() {
    this._idleCallback && (this._cancelCallback(this._idleCallback), this._idleCallback = void 0), this._i = 0, this._tasks.length = 0;
  }
  _start() {
    this._idleCallback || (this._idleCallback = this._requestCallback(this._process.bind(this)));
  }
  _process(e) {
    this._idleCallback = void 0;
    let i = 0, s = 0, r = e.timeRemaining(), n = 0;
    for (; this._i < this._tasks.length; ) {
      if (i = performance.now(), this._tasks[this._i]() || this._i++, i = Math.max(1, performance.now() - i), s = Math.max(i, s), n = e.timeRemaining(), s * 1.5 > n) {
        r - i < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(r - i))}ms`), this._start();
        return;
      }
      r = n;
    }
    this.clear();
  }
}, u_ = class extends Oh {
  _requestCallback(t) {
    return setTimeout(() => t(this._createDeadline(16)));
  }
  _cancelCallback(t) {
    clearTimeout(t);
  }
  _createDeadline(t) {
    let e = performance.now() + t;
    return { timeRemaining: () => Math.max(0, e - performance.now()) };
  }
}, __ = class extends Oh {
  _requestCallback(t) {
    return requestIdleCallback(t);
  }
  _cancelCallback(t) {
    cancelIdleCallback(t);
  }
}, f_ = !Pn && "requestIdleCallback" in window ? __ : u_, xi = class Ih {
  constructor() {
    this.fg = 0, this.bg = 0, this.extended = new $h();
  }
  static toColorRGB(e) {
    return [e >>> 16 & 255, e >>> 8 & 255, e & 255];
  }
  static fromColorRGB(e) {
    return (e[0] & 255) << 16 | (e[1] & 255) << 8 | e[2] & 255;
  }
  clone() {
    let e = new Ih();
    return e.fg = this.fg, e.bg = this.bg, e.extended = this.extended.clone(), e;
  }
  isInverse() {
    return this.fg & 67108864;
  }
  isBold() {
    return this.fg & 134217728;
  }
  isUnderline() {
    return this.hasExtendedAttrs() && this.extended.underlineStyle !== 0 ? 1 : this.fg & 268435456;
  }
  isBlink() {
    return this.fg & 536870912;
  }
  isInvisible() {
    return this.fg & 1073741824;
  }
  isItalic() {
    return this.bg & 67108864;
  }
  isDim() {
    return this.bg & 134217728;
  }
  isStrikethrough() {
    return this.fg & 2147483648;
  }
  isProtected() {
    return this.bg & 536870912;
  }
  isOverline() {
    return this.bg & 1073741824;
  }
  getFgColorMode() {
    return this.fg & 50331648;
  }
  getBgColorMode() {
    return this.bg & 50331648;
  }
  isFgRGB() {
    return (this.fg & 50331648) === 50331648;
  }
  isBgRGB() {
    return (this.bg & 50331648) === 50331648;
  }
  isFgPalette() {
    return (this.fg & 50331648) === 16777216 || (this.fg & 50331648) === 33554432;
  }
  isBgPalette() {
    return (this.bg & 50331648) === 16777216 || (this.bg & 50331648) === 33554432;
  }
  isFgDefault() {
    return (this.fg & 50331648) === 0;
  }
  isBgDefault() {
    return (this.bg & 50331648) === 0;
  }
  isAttributeDefault() {
    return this.fg === 0 && this.bg === 0;
  }
  getFgColor() {
    switch (this.fg & 50331648) {
      case 16777216:
      case 33554432:
        return this.fg & 255;
      case 50331648:
        return this.fg & 16777215;
      default:
        return -1;
    }
  }
  getBgColor() {
    switch (this.bg & 50331648) {
      case 16777216:
      case 33554432:
        return this.bg & 255;
      case 50331648:
        return this.bg & 16777215;
      default:
        return -1;
    }
  }
  hasExtendedAttrs() {
    return this.bg & 268435456;
  }
  updateExtended() {
    this.extended.isEmpty() ? this.bg &= -268435457 : this.bg |= 268435456;
  }
  getUnderlineColor() {
    if (this.bg & 268435456 && ~this.extended.underlineColor) switch (this.extended.underlineColor & 50331648) {
      case 16777216:
      case 33554432:
        return this.extended.underlineColor & 255;
      case 50331648:
        return this.extended.underlineColor & 16777215;
      default:
        return this.getFgColor();
    }
    return this.getFgColor();
  }
  getUnderlineColorMode() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? this.extended.underlineColor & 50331648 : this.getFgColorMode();
  }
  isUnderlineColorRGB() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 50331648 : this.isFgRGB();
  }
  isUnderlineColorPalette() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 16777216 || (this.extended.underlineColor & 50331648) === 33554432 : this.isFgPalette();
  }
  isUnderlineColorDefault() {
    return this.bg & 268435456 && ~this.extended.underlineColor ? (this.extended.underlineColor & 50331648) === 0 : this.isFgDefault();
  }
  getUnderlineStyle() {
    return this.fg & 268435456 ? this.bg & 268435456 ? this.extended.underlineStyle : 1 : 0;
  }
  getUnderlineVariantOffset() {
    return this.extended.underlineVariantOffset;
  }
}, $h = class Fh {
  constructor(e = 0, i = 0) {
    this._ext = 0, this._urlId = 0, this._ext = e, this._urlId = i;
  }
  get ext() {
    return this._urlId ? this._ext & -469762049 | this.underlineStyle << 26 : this._ext;
  }
  set ext(e) {
    this._ext = e;
  }
  get underlineStyle() {
    return this._urlId ? 5 : (this._ext & 469762048) >> 26;
  }
  set underlineStyle(e) {
    this._ext &= -469762049, this._ext |= e << 26 & 469762048;
  }
  get underlineColor() {
    return this._ext & 67108863;
  }
  set underlineColor(e) {
    this._ext &= -67108864, this._ext |= e & 67108863;
  }
  get urlId() {
    return this._urlId;
  }
  set urlId(e) {
    this._urlId = e;
  }
  get underlineVariantOffset() {
    let e = (this._ext & 3758096384) >> 29;
    return e < 0 ? e ^ 4294967288 : e;
  }
  set underlineVariantOffset(e) {
    this._ext &= 536870911, this._ext |= e << 29 & 3758096384;
  }
  clone() {
    return new Fh(this._ext, this._urlId);
  }
  isEmpty() {
    return this.underlineStyle === 0 && this._urlId === 0;
  }
}, g_ = globalThis.performance && typeof globalThis.performance.now == "function", p_ = class Nh {
  static create(e) {
    return new Nh(e);
  }
  constructor(e) {
    this._now = g_ && e === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
  }
  stop() {
    this._stopTime = this._now();
  }
  reset() {
    this._startTime = this._now(), this._stopTime = -1;
  }
  elapsed() {
    return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
  }
}, Ft;
((t) => {
  t.None = () => vt.None;
  function e(v, _) {
    return d(v, () => {
    }, 0, void 0, !0, void 0, _);
  }
  t.defer = e;
  function i(v) {
    return (_, p = null, m) => {
      let S = !1, C;
      return C = v((x) => {
        if (!S) return C ? C.dispose() : S = !0, _.call(p, x);
      }, null, m), S && C.dispose(), C;
    };
  }
  t.once = i;
  function s(v, _, p) {
    return h((m, S = null, C) => v((x) => m.call(S, _(x)), null, C), p);
  }
  t.map = s;
  function r(v, _, p) {
    return h((m, S = null, C) => v((x) => {
      _(x), m.call(S, x);
    }, null, C), p);
  }
  t.forEach = r;
  function n(v, _, p) {
    return h((m, S = null, C) => v((x) => _(x) && m.call(S, x), null, C), p);
  }
  t.filter = n;
  function o(v) {
    return v;
  }
  t.signal = o;
  function a(...v) {
    return (_, p = null, m) => {
      let S = Eh(...v.map((C) => C((x) => _.call(p, x))));
      return c(S, m);
    };
  }
  t.any = a;
  function l(v, _, p, m) {
    let S = p;
    return s(v, (C) => (S = _(S, C), S), m);
  }
  t.reduce = l;
  function h(v, _) {
    let p, m = { onWillAddFirstListener() {
      p = v(S.fire, S);
    }, onDidRemoveLastListener() {
      p == null || p.dispose();
    } }, S = new re(m);
    return _ == null || _.add(S), S.event;
  }
  function c(v, _) {
    return _ instanceof Array ? _.push(v) : _ && _.add(v), v;
  }
  function d(v, _, p = 100, m = !1, S = !1, C, x) {
    let y, B, W, X = 0, z, ge = { leakWarningThreshold: C, onWillAddFirstListener() {
      y = v((le) => {
        X++, B = _(B, le), m && !W && (Y.fire(B), B = void 0), z = () => {
          let j = B;
          B = void 0, W = void 0, (!m || X > 1) && Y.fire(j), X = 0;
        }, typeof p == "number" ? (clearTimeout(W), W = setTimeout(z, p)) : W === void 0 && (W = 0, queueMicrotask(z));
      });
    }, onWillRemoveListener() {
      S && X > 0 && (z == null || z());
    }, onDidRemoveLastListener() {
      z = void 0, y.dispose();
    } }, Y = new re(ge);
    return x == null || x.add(Y), Y.event;
  }
  t.debounce = d;
  function u(v, _ = 0, p) {
    return t.debounce(v, (m, S) => m ? (m.push(S), m) : [S], _, void 0, !0, void 0, p);
  }
  t.accumulate = u;
  function g(v, _ = (m, S) => m === S, p) {
    let m = !0, S;
    return n(v, (C) => {
      let x = m || !_(C, S);
      return m = !1, S = C, x;
    }, p);
  }
  t.latch = g;
  function f(v, _, p) {
    return [t.filter(v, _, p), t.filter(v, (m) => !_(m), p)];
  }
  t.split = f;
  function b(v, _ = !1, p = [], m) {
    let S = p.slice(), C = v((B) => {
      S ? S.push(B) : y.fire(B);
    });
    m && m.add(C);
    let x = () => {
      S == null || S.forEach((B) => y.fire(B)), S = null;
    }, y = new re({ onWillAddFirstListener() {
      C || (C = v((B) => y.fire(B)), m && m.add(C));
    }, onDidAddFirstListener() {
      S && (_ ? setTimeout(x) : x());
    }, onDidRemoveLastListener() {
      C && C.dispose(), C = null;
    } });
    return m && m.add(y), y.event;
  }
  t.buffer = b;
  function E(v, _) {
    return (p, m, S) => {
      let C = _(new A());
      return v(function(x) {
        let y = C.evaluate(x);
        y !== T && p.call(m, y);
      }, void 0, S);
    };
  }
  t.chain = E;
  let T = Symbol("HaltChainable");
  class A {
    constructor() {
      this.steps = [];
    }
    map(_) {
      return this.steps.push(_), this;
    }
    forEach(_) {
      return this.steps.push((p) => (_(p), p)), this;
    }
    filter(_) {
      return this.steps.push((p) => _(p) ? p : T), this;
    }
    reduce(_, p) {
      let m = p;
      return this.steps.push((S) => (m = _(m, S), m)), this;
    }
    latch(_ = (p, m) => p === m) {
      let p = !0, m;
      return this.steps.push((S) => {
        let C = p || !_(S, m);
        return p = !1, m = S, C ? S : T;
      }), this;
    }
    evaluate(_) {
      for (let p of this.steps) if (_ = p(_), _ === T) break;
      return _;
    }
  }
  function P(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.on(_, m), C = () => v.removeListener(_, m), x = new re({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromNodeEventEmitter = P;
  function w(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.addEventListener(_, m), C = () => v.removeEventListener(_, m), x = new re({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromDOMEventEmitter = w;
  function L(v) {
    return new Promise((_) => i(v)(_));
  }
  t.toPromise = L;
  function D(v) {
    let _ = new re();
    return v.then((p) => {
      _.fire(p);
    }, () => {
      _.fire(void 0);
    }).finally(() => {
      _.dispose();
    }), _.event;
  }
  t.fromPromise = D;
  function F(v, _) {
    return v((p) => _.fire(p));
  }
  t.forward = F;
  function V(v, _, p) {
    return _(p), v((m) => _(m));
  }
  t.runAndSubscribe = V;
  class ee {
    constructor(_, p) {
      this._observable = _, this._counter = 0, this._hasChanged = !1;
      let m = { onWillAddFirstListener: () => {
        _.addObserver(this);
      }, onDidRemoveLastListener: () => {
        _.removeObserver(this);
      } };
      this.emitter = new re(m), p && p.add(this.emitter);
    }
    beginUpdate(_) {
      this._counter++;
    }
    handlePossibleChange(_) {
    }
    handleChange(_, p) {
      this._hasChanged = !0;
    }
    endUpdate(_) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function he(v, _) {
    return new ee(v, _).emitter.event;
  }
  t.fromObservable = he;
  function U(v) {
    return (_, p, m) => {
      let S = 0, C = !1, x = { beginUpdate() {
        S++;
      }, endUpdate() {
        S--, S === 0 && (v.reportChanges(), C && (C = !1, _.call(p)));
      }, handlePossibleChange() {
      }, handleChange() {
        C = !0;
      } };
      v.addObserver(x), v.reportChanges();
      let y = { dispose() {
        v.removeObserver(x);
      } };
      return m instanceof Ei ? m.add(y) : Array.isArray(m) && m.push(y), y;
    };
  }
  t.fromObservableLight = U;
})(Ft || (Ft = {}));
var pn = class vn {
  constructor(e) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${vn._idPool++}`, vn.all.add(this);
  }
  start(e) {
    this._stopWatch = new p_(), this.listenerCount = e;
  }
  stop() {
    if (this._stopWatch) {
      let e = this._stopWatch.elapsed();
      this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
pn.all = /* @__PURE__ */ new Set(), pn._idPool = 0;
var v_ = pn, m_ = -1, Wh = class zh {
  constructor(e, i, s = (zh._idPool++).toString(16).padStart(3, "0")) {
    this._errorHandler = e, this.threshold = i, this.name = s, this._warnCountdown = 0;
  }
  dispose() {
    var e;
    (e = this._stacks) == null || e.clear();
  }
  check(e, i) {
    let s = this.threshold;
    if (s <= 0 || i < s) return;
    this._stacks || (this._stacks = /* @__PURE__ */ new Map());
    let r = this._stacks.get(e.value) || 0;
    if (this._stacks.set(e.value, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
      this._warnCountdown = s * 0.5;
      let [n, o] = this.getMostFrequentStack(), a = `[${this.name}] potential listener LEAK detected, having ${i} listeners already. MOST frequent listener (${o}):`;
      console.warn(a), console.warn(n);
      let l = new C_(a, n);
      this._errorHandler(l);
    }
    return () => {
      let n = this._stacks.get(e.value) || 0;
      this._stacks.set(e.value, n - 1);
    };
  }
  getMostFrequentStack() {
    if (!this._stacks) return;
    let e, i = 0;
    for (let [s, r] of this._stacks) (!e || i < r) && (e = [s, r], i = r);
    return e;
  }
};
Wh._idPool = 1;
var S_ = Wh, w_ = class Hh {
  constructor(e) {
    this.value = e;
  }
  static create() {
    let e = new Error();
    return new Hh(e.stack ?? "");
  }
  print() {
    console.warn(this.value.split(`
`).slice(2).join(`
`));
  }
}, C_ = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerLeakError", this.stack = e;
  }
}, b_ = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerRefusalError", this.stack = e;
  }
}, y_ = 0, pr = class {
  constructor(t) {
    this.value = t, this.id = y_++;
  }
}, x_ = 2, k_, re = class {
  constructor(t) {
    var e, i, s, r;
    this._size = 0, this._options = t, this._leakageMon = (e = this._options) != null && e.leakWarningThreshold ? new S_((t == null ? void 0 : t.onListenerError) ?? fr, ((i = this._options) == null ? void 0 : i.leakWarningThreshold) ?? m_) : void 0, this._perfMon = (s = this._options) != null && s._profName ? new v_(this._options._profName) : void 0, this._deliveryQueue = (r = this._options) == null ? void 0 : r.deliveryQueue;
  }
  dispose() {
    var t, e, i, s;
    this._disposed || (this._disposed = !0, ((t = this._deliveryQueue) == null ? void 0 : t.current) === this && this._deliveryQueue.reset(), this._listeners && (this._listeners = void 0, this._size = 0), (i = (e = this._options) == null ? void 0 : e.onDidRemoveLastListener) == null || i.call(e), (s = this._leakageMon) == null || s.dispose());
  }
  get event() {
    return this._event ?? (this._event = (t, e, i) => {
      var o, a, l, h, c;
      if (this._leakageMon && this._size > this._leakageMon.threshold ** 2) {
        let d = `[${this._leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this._leakageMon.threshold})`;
        console.warn(d);
        let u = this._leakageMon.getMostFrequentStack() ?? ["UNKNOWN stack", -1], g = new b_(`${d}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0]);
        return (((o = this._options) == null ? void 0 : o.onListenerError) || fr)(g), vt.None;
      }
      if (this._disposed) return vt.None;
      e && (t = t.bind(e));
      let s = new pr(t), r;
      this._leakageMon && this._size >= Math.ceil(this._leakageMon.threshold * 0.2) && (s.stack = w_.create(), r = this._leakageMon.check(s.stack, this._size + 1)), this._listeners ? this._listeners instanceof pr ? (this._deliveryQueue ?? (this._deliveryQueue = new L_()), this._listeners = [this._listeners, s]) : this._listeners.push(s) : ((l = (a = this._options) == null ? void 0 : a.onWillAddFirstListener) == null || l.call(a, this), this._listeners = s, (c = (h = this._options) == null ? void 0 : h.onDidAddFirstListener) == null || c.call(h, this)), this._size++;
      let n = ze(() => {
        r == null || r(), this._removeListener(s);
      });
      return i instanceof Ei ? i.add(n) : Array.isArray(i) && i.push(n), n;
    }), this._event;
  }
  _removeListener(t) {
    var r, n, o, a;
    if ((n = (r = this._options) == null ? void 0 : r.onWillRemoveListener) == null || n.call(r, this), !this._listeners) return;
    if (this._size === 1) {
      this._listeners = void 0, (a = (o = this._options) == null ? void 0 : o.onDidRemoveLastListener) == null || a.call(o, this), this._size = 0;
      return;
    }
    let e = this._listeners, i = e.indexOf(t);
    if (i === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
    this._size--, e[i] = void 0;
    let s = this._deliveryQueue.current === this;
    if (this._size * x_ <= e.length) {
      let l = 0;
      for (let h = 0; h < e.length; h++) e[h] ? e[l++] = e[h] : s && (this._deliveryQueue.end--, l < this._deliveryQueue.i && this._deliveryQueue.i--);
      e.length = l;
    }
  }
  _deliver(t, e) {
    var s;
    if (!t) return;
    let i = ((s = this._options) == null ? void 0 : s.onListenerError) || fr;
    if (!i) {
      t.value(e);
      return;
    }
    try {
      t.value(e);
    } catch (r) {
      i(r);
    }
  }
  _deliverQueue(t) {
    let e = t.current._listeners;
    for (; t.i < t.end; ) this._deliver(e[t.i++], t.value);
    t.reset();
  }
  fire(t) {
    var e, i, s, r;
    if ((e = this._deliveryQueue) != null && e.current && (this._deliverQueue(this._deliveryQueue), (i = this._perfMon) == null || i.stop()), (s = this._perfMon) == null || s.start(this._size), this._listeners) if (this._listeners instanceof pr) this._deliver(this._listeners, t);
    else {
      let n = this._deliveryQueue;
      n.enqueue(this, t, this._listeners.length), this._deliverQueue(n);
    }
    (r = this._perfMon) == null || r.stop();
  }
  hasListeners() {
    return this._size > 0;
  }
}, L_ = class {
  constructor() {
    this.i = -1, this.end = 0;
  }
  enqueue(t, e, i) {
    this.i = 0, this.end = i, this.current = t, this.value = e;
  }
  reset() {
    this.i = this.end, this.current = void 0, this.value = void 0;
  }
}, Qo = { texturePage: 0, texturePosition: { x: 0, y: 0 }, texturePositionClipSpace: { x: 0, y: 0 }, offset: { x: 0, y: 0 }, size: { x: 0, y: 0 }, sizeClipSpace: { x: 0, y: 0 } }, Ki = 2, Vi, Yt = class bi {
  constructor(e, i, s) {
    this._document = e, this._config = i, this._unicodeService = s, this._didWarmUp = !1, this._cacheMap = new Jo(), this._cacheMapCombined = new Jo(), this._pages = [], this._activePages = [], this._workBoundingBox = { top: 0, left: 0, bottom: 0, right: 0 }, this._workAttributeData = new xi(), this._textureSize = 512, this._onAddTextureAtlasCanvas = new re(), this.onAddTextureAtlasCanvas = this._onAddTextureAtlasCanvas.event, this._onRemoveTextureAtlasCanvas = new re(), this.onRemoveTextureAtlasCanvas = this._onRemoveTextureAtlasCanvas.event, this._requestClearModel = !1, this._createNewPage(), this._tmpCanvas = Uh(e, this._config.deviceCellWidth * 4 + Ki * 2, this._config.deviceCellHeight + Ki * 2), this._tmpCtx = Se(this._tmpCanvas.getContext("2d", { alpha: this._config.allowTransparency, willReadFrequently: !0 }));
  }
  get pages() {
    return this._pages;
  }
  dispose() {
    this._tmpCanvas.remove();
    for (let e of this.pages) e.canvas.remove();
    this._onAddTextureAtlasCanvas.dispose();
  }
  warmUp() {
    this._didWarmUp || (this._doWarmUp(), this._didWarmUp = !0);
  }
  _doWarmUp() {
    let e = new f_();
    for (let i = 33; i < 126; i++) e.enqueue(() => {
      if (!this._cacheMap.get(i, 0, 0, 0)) {
        let s = this._drawToCache(i, 0, 0, 0, !1, void 0);
        this._cacheMap.set(i, 0, 0, 0, s);
      }
    });
  }
  beginFrame() {
    return this._requestClearModel;
  }
  clearTexture() {
    if (!(this._pages[0].currentRow.x === 0 && this._pages[0].currentRow.y === 0)) {
      for (let e of this._pages) e.clear();
      this._cacheMap.clear(), this._cacheMapCombined.clear(), this._didWarmUp = !1;
    }
  }
  _createNewPage() {
    if (bi.maxAtlasPages && this._pages.length >= Math.max(4, bi.maxAtlasPages)) {
      let i = this._pages.filter((h) => h.canvas.width * 2 <= (bi.maxTextureSize || 4096)).sort((h, c) => c.canvas.width !== h.canvas.width ? c.canvas.width - h.canvas.width : c.percentageUsed - h.percentageUsed), s = -1, r = 0;
      for (let h = 0; h < i.length; h++) if (i[h].canvas.width !== r) s = h, r = i[h].canvas.width;
      else if (h - s === 3) break;
      let n = i.slice(s, s + 4), o = n.map((h) => h.glyphs[0].texturePage).sort((h, c) => h > c ? 1 : -1), a = this.pages.length - n.length, l = this._mergePages(n, a);
      l.version++;
      for (let h = o.length - 1; h >= 0; h--) this._deletePage(o[h]);
      this.pages.push(l), this._requestClearModel = !0, this._onAddTextureAtlasCanvas.fire(l.canvas);
    }
    let e = new vr(this._document, this._textureSize);
    return this._pages.push(e), this._activePages.push(e), this._onAddTextureAtlasCanvas.fire(e.canvas), e;
  }
  _mergePages(e, i) {
    let s = e[0].canvas.width * 2, r = new vr(this._document, s, e);
    for (let [n, o] of e.entries()) {
      let a = n * o.canvas.width % s, l = Math.floor(n / 2) * o.canvas.height;
      r.ctx.drawImage(o.canvas, a, l);
      for (let c of o.glyphs) c.texturePage = i, c.sizeClipSpace.x = c.size.x / s, c.sizeClipSpace.y = c.size.y / s, c.texturePosition.x += a, c.texturePosition.y += l, c.texturePositionClipSpace.x = c.texturePosition.x / s, c.texturePositionClipSpace.y = c.texturePosition.y / s;
      this._onRemoveTextureAtlasCanvas.fire(o.canvas);
      let h = this._activePages.indexOf(o);
      h !== -1 && this._activePages.splice(h, 1);
    }
    return r;
  }
  _deletePage(e) {
    this._pages.splice(e, 1);
    for (let i = e; i < this._pages.length; i++) {
      let s = this._pages[i];
      for (let r of s.glyphs) r.texturePage--;
      s.version++;
    }
  }
  getRasterizedGlyphCombinedChar(e, i, s, r, n, o) {
    return this._getFromCacheMap(this._cacheMapCombined, e, i, s, r, n, o);
  }
  getRasterizedGlyph(e, i, s, r, n, o) {
    return this._getFromCacheMap(this._cacheMap, e, i, s, r, n, o);
  }
  _getFromCacheMap(e, i, s, r, n, o, a) {
    return Vi = e.get(i, s, r, n), Vi || (Vi = this._drawToCache(i, s, r, n, o, a), e.set(i, s, r, n, Vi)), Vi;
  }
  _getColorFromAnsiIndex(e) {
    if (e >= this._config.colors.ansi.length) throw new Error("No color found for idx " + e);
    return this._config.colors.ansi[e];
  }
  _getBackgroundColor(e, i, s, r) {
    if (this._config.allowTransparency) return ht;
    let n;
    switch (e) {
      case 16777216:
      case 33554432:
        n = this._getColorFromAnsiIndex(i);
        break;
      case 50331648:
        let o = xi.toColorRGB(i);
        n = Ge.toColor(o[0], o[1], o[2]);
        break;
      case 0:
      default:
        s ? n = Qi.opaque(this._config.colors.foreground) : n = this._config.colors.background;
        break;
    }
    return this._config.allowTransparency || (n = Qi.opaque(n)), n;
  }
  _getForegroundColor(e, i, s, r, n, o, a, l, h, c) {
    let d = this._getMinimumContrastColor(e, i, s, r, n, o, a, h, l, c);
    if (d) return d;
    let u;
    switch (n) {
      case 16777216:
      case 33554432:
        this._config.drawBoldTextInBrightColors && h && o < 8 && (o += 8), u = this._getColorFromAnsiIndex(o);
        break;
      case 50331648:
        let g = xi.toColorRGB(o);
        u = Ge.toColor(g[0], g[1], g[2]);
        break;
      case 0:
      default:
        a ? u = this._config.colors.background : u = this._config.colors.foreground;
    }
    return this._config.allowTransparency && (u = Qi.opaque(u)), l && (u = Qi.multiplyOpacity(u, s_)), u;
  }
  _resolveBackgroundRgba(e, i, s) {
    switch (e) {
      case 16777216:
      case 33554432:
        return this._getColorFromAnsiIndex(i).rgba;
      case 50331648:
        return i << 8;
      case 0:
      default:
        return s ? this._config.colors.foreground.rgba : this._config.colors.background.rgba;
    }
  }
  _resolveForegroundRgba(e, i, s, r) {
    switch (e) {
      case 16777216:
      case 33554432:
        return this._config.drawBoldTextInBrightColors && r && i < 8 && (i += 8), this._getColorFromAnsiIndex(i).rgba;
      case 50331648:
        return i << 8;
      case 0:
      default:
        return s ? this._config.colors.background.rgba : this._config.colors.foreground.rgba;
    }
  }
  _getMinimumContrastColor(e, i, s, r, n, o, a, l, h, c) {
    if (this._config.minimumContrastRatio === 1 || c) return;
    let d = this._getContrastCache(h), u = d.getColor(e, r);
    if (u !== void 0) return u || void 0;
    let g = this._resolveBackgroundRgba(i, s, a), f = this._resolveForegroundRgba(n, o, a, l), b = oi.ensureContrastRatio(g, f, this._config.minimumContrastRatio / (h ? 2 : 1));
    if (!b) {
      d.setColor(e, r, null);
      return;
    }
    let E = Ge.toColor(b >> 24 & 255, b >> 16 & 255, b >> 8 & 255);
    return d.setColor(e, r, E), E;
  }
  _getContrastCache(e) {
    return e ? this._config.colors.halfContrastCache : this._config.colors.contrastCache;
  }
  _drawToCache(e, i, s, r, n, o) {
    let a = typeof e == "number" ? String.fromCharCode(e) : e;
    o && this._tmpCanvas.parentElement !== o && (this._tmpCanvas.style.display = "none", o.append(this._tmpCanvas));
    let l = Math.min(this._config.deviceCellWidth * Math.max(a.length, 2) + Ki * 2, this._config.deviceMaxTextureSize);
    this._tmpCanvas.width < l && (this._tmpCanvas.width = l);
    let h = Math.min(this._config.deviceCellHeight + Ki * 4, this._textureSize);
    if (this._tmpCanvas.height < h && (this._tmpCanvas.height = h), this._tmpCtx.save(), this._workAttributeData.fg = s, this._workAttributeData.bg = i, this._workAttributeData.extended.ext = r, !!this._workAttributeData.isInvisible()) return Qo;
    let c = !!this._workAttributeData.isBold(), d = !!this._workAttributeData.isInverse(), u = !!this._workAttributeData.isDim(), g = !!this._workAttributeData.isItalic(), f = !!this._workAttributeData.isUnderline(), b = !!this._workAttributeData.isStrikethrough(), E = !!this._workAttributeData.isOverline(), T = this._workAttributeData.getFgColor(), A = this._workAttributeData.getFgColorMode(), P = this._workAttributeData.getBgColor(), w = this._workAttributeData.getBgColorMode();
    if (d) {
      let B = T;
      T = P, P = B;
      let W = A;
      A = w, w = W;
    }
    let L = this._getBackgroundColor(w, P, d, u);
    this._tmpCtx.globalCompositeOperation = "copy", this._tmpCtx.fillStyle = L.css, this._tmpCtx.fillRect(0, 0, this._tmpCanvas.width, this._tmpCanvas.height), this._tmpCtx.globalCompositeOperation = "source-over";
    let D = c ? this._config.fontWeightBold : this._config.fontWeight, F = g ? "italic" : "";
    this._tmpCtx.font = `${F} ${D} ${this._config.fontSize * this._config.devicePixelRatio}px ${this._config.fontFamily}`, this._tmpCtx.textBaseline = Th;
    let V = a.length === 1 && On(a.charCodeAt(0)), ee = a.length === 1 && ju(a.charCodeAt(0)), he = this._getForegroundColor(i, w, P, s, A, T, d, u, c, Dh(a.charCodeAt(0)));
    this._tmpCtx.fillStyle = he.css;
    let U = ee ? 0 : Ki * 2, v = !1;
    this._config.customGlyphs !== !1 && (v = a_(this._tmpCtx, a, U, U, this._config.deviceCellWidth, this._config.deviceCellHeight, this._config.fontSize, this._config.devicePixelRatio));
    let _ = !V, p;
    if (typeof e == "number" ? p = this._unicodeService.wcwidth(e) : p = this._unicodeService.getStringCellWidth(e), f) {
      this._tmpCtx.save();
      let B = Math.max(1, Math.floor(this._config.fontSize * this._config.devicePixelRatio / 15)), W = B % 2 === 1 ? 0.5 : 0;
      if (this._tmpCtx.lineWidth = B, this._workAttributeData.isUnderlineColorDefault()) this._tmpCtx.strokeStyle = this._tmpCtx.fillStyle;
      else if (this._workAttributeData.isUnderlineColorRGB()) _ = !1, this._tmpCtx.strokeStyle = `rgb(${xi.toColorRGB(this._workAttributeData.getUnderlineColor()).join(",")})`;
      else {
        _ = !1;
        let j = this._workAttributeData.getUnderlineColor();
        this._config.drawBoldTextInBrightColors && this._workAttributeData.isBold() && j < 8 && (j += 8), this._tmpCtx.strokeStyle = this._getColorFromAnsiIndex(j).css;
      }
      this._tmpCtx.beginPath();
      let X = U, z = Math.ceil(U + this._config.deviceCharHeight) - W - (n ? B * 2 : 0), ge = z + B, Y = z + B * 2, le = this._workAttributeData.getUnderlineVariantOffset();
      for (let j = 0; j < p; j++) {
        this._tmpCtx.save();
        let Z = X + j * this._config.deviceCellWidth, ve = X + (j + 1) * this._config.deviceCellWidth, He = Z + this._config.deviceCellWidth / 2;
        switch (this._workAttributeData.extended.underlineStyle) {
          case 2:
            this._tmpCtx.moveTo(Z, z), this._tmpCtx.lineTo(ve, z), this._tmpCtx.moveTo(Z, Y), this._tmpCtx.lineTo(ve, Y);
            break;
          case 3:
            let ke = B <= 1 ? Y : Math.ceil(U + this._config.deviceCharHeight - B / 2) - W, rt = B <= 1 ? z : Math.ceil(U + this._config.deviceCharHeight + B / 2) - W, tt = new Path2D();
            tt.rect(Z, z, this._config.deviceCellWidth, Y - z), this._tmpCtx.clip(tt), this._tmpCtx.moveTo(Z - this._config.deviceCellWidth / 2, ge), this._tmpCtx.bezierCurveTo(Z - this._config.deviceCellWidth / 2, rt, Z, rt, Z, ge), this._tmpCtx.bezierCurveTo(Z, ke, He, ke, He, ge), this._tmpCtx.bezierCurveTo(He, rt, ve, rt, ve, ge), this._tmpCtx.bezierCurveTo(ve, ke, ve + this._config.deviceCellWidth / 2, ke, ve + this._config.deviceCellWidth / 2, ge);
            break;
          case 4:
            let G = le === 0 ? 0 : le >= B ? B * 2 - le : B - le;
            le >= B || G === 0 ? (this._tmpCtx.setLineDash([Math.round(B), Math.round(B)]), this._tmpCtx.moveTo(Z + G, z), this._tmpCtx.lineTo(ve, z)) : (this._tmpCtx.setLineDash([Math.round(B), Math.round(B)]), this._tmpCtx.moveTo(Z, z), this._tmpCtx.lineTo(Z + G, z), this._tmpCtx.moveTo(Z + G + B, z), this._tmpCtx.lineTo(ve, z)), le = t_(ve - Z, B, le);
            break;
          case 5:
            let Ze = 0.6, cs = 0.3, Ai = ve - Z, ui = Math.floor(Ze * Ai), _i = Math.floor(cs * Ai), ds = Ai - ui - _i;
            this._tmpCtx.setLineDash([ui, _i, ds]), this._tmpCtx.moveTo(Z, z), this._tmpCtx.lineTo(ve, z);
            break;
          case 1:
          default:
            this._tmpCtx.moveTo(Z, z), this._tmpCtx.lineTo(ve, z);
            break;
        }
        this._tmpCtx.stroke(), this._tmpCtx.restore();
      }
      if (this._tmpCtx.restore(), !v && this._config.fontSize >= 12 && !this._config.allowTransparency && a !== " ") {
        this._tmpCtx.save(), this._tmpCtx.textBaseline = "alphabetic";
        let j = this._tmpCtx.measureText(a);
        if (this._tmpCtx.restore(), "actualBoundingBoxDescent" in j && j.actualBoundingBoxDescent > 0) {
          this._tmpCtx.save();
          let Z = new Path2D();
          Z.rect(X, z - Math.ceil(B / 2), this._config.deviceCellWidth * p, Y - z + Math.ceil(B / 2)), this._tmpCtx.clip(Z), this._tmpCtx.lineWidth = this._config.devicePixelRatio * 3, this._tmpCtx.strokeStyle = L.css, this._tmpCtx.strokeText(a, U, U + this._config.deviceCharHeight), this._tmpCtx.restore();
        }
      }
    }
    if (E) {
      let B = Math.max(1, Math.floor(this._config.fontSize * this._config.devicePixelRatio / 15)), W = B % 2 === 1 ? 0.5 : 0;
      this._tmpCtx.lineWidth = B, this._tmpCtx.strokeStyle = this._tmpCtx.fillStyle, this._tmpCtx.beginPath(), this._tmpCtx.moveTo(U, U + W), this._tmpCtx.lineTo(U + this._config.deviceCharWidth * p, U + W), this._tmpCtx.stroke();
    }
    if (v || this._tmpCtx.fillText(a, U, U + this._config.deviceCharHeight), a === "_" && !this._config.allowTransparency) {
      let B = mr(this._tmpCtx.getImageData(U, U, this._config.deviceCellWidth, this._config.deviceCellHeight), L, he, _);
      if (B) for (let W = 1; W <= 5 && (this._tmpCtx.save(), this._tmpCtx.fillStyle = L.css, this._tmpCtx.fillRect(0, 0, this._tmpCanvas.width, this._tmpCanvas.height), this._tmpCtx.restore(), this._tmpCtx.fillText(a, U, U + this._config.deviceCharHeight - W), B = mr(this._tmpCtx.getImageData(U, U, this._config.deviceCellWidth, this._config.deviceCellHeight), L, he, _), !!B); W++) ;
    }
    if (b) {
      let B = Math.max(1, Math.floor(this._config.fontSize * this._config.devicePixelRatio / 10)), W = this._tmpCtx.lineWidth % 2 === 1 ? 0.5 : 0;
      this._tmpCtx.lineWidth = B, this._tmpCtx.strokeStyle = this._tmpCtx.fillStyle, this._tmpCtx.beginPath(), this._tmpCtx.moveTo(U, U + Math.floor(this._config.deviceCharHeight / 2) - W), this._tmpCtx.lineTo(U + this._config.deviceCharWidth * p, U + Math.floor(this._config.deviceCharHeight / 2) - W), this._tmpCtx.stroke();
    }
    this._tmpCtx.restore();
    let m = this._tmpCtx.getImageData(0, 0, this._tmpCanvas.width, this._tmpCanvas.height), S;
    if (this._config.allowTransparency ? S = E_(m) : S = mr(m, L, he, _), S) return Qo;
    let C = this._findGlyphBoundingBox(m, this._workBoundingBox, l, ee, v, U), x, y;
    for (; ; ) {
      if (this._activePages.length === 0) {
        let B = this._createNewPage();
        x = B, y = B.currentRow, y.height = C.size.y;
        break;
      }
      x = this._activePages[this._activePages.length - 1], y = x.currentRow;
      for (let B of this._activePages) C.size.y <= B.currentRow.height && (x = B, y = B.currentRow);
      for (let B = this._activePages.length - 1; B >= 0; B--) for (let W of this._activePages[B].fixedRows) W.height <= y.height && C.size.y <= W.height && (x = this._activePages[B], y = W);
      if (C.size.x > this._textureSize) {
        this._overflowSizePage || (this._overflowSizePage = new vr(this._document, this._config.deviceMaxTextureSize), this.pages.push(this._overflowSizePage), this._requestClearModel = !0, this._onAddTextureAtlasCanvas.fire(this._overflowSizePage.canvas)), x = this._overflowSizePage, y = this._overflowSizePage.currentRow, y.x + C.size.x >= x.canvas.width && (y.x = 0, y.y += y.height, y.height = 0);
        break;
      }
      if (y.y + C.size.y >= x.canvas.height || y.height > C.size.y + 2) {
        let B = !1;
        if (x.currentRow.y + x.currentRow.height + C.size.y >= x.canvas.height) {
          let W;
          for (let X of this._activePages) if (X.currentRow.y + X.currentRow.height + C.size.y < X.canvas.height) {
            W = X;
            break;
          }
          if (W) x = W;
          else if (bi.maxAtlasPages && this._pages.length >= bi.maxAtlasPages && y.y + C.size.y <= x.canvas.height && y.height >= C.size.y && y.x + C.size.x <= x.canvas.width) B = !0;
          else {
            let X = this._createNewPage();
            x = X, y = X.currentRow, y.height = C.size.y, B = !0;
          }
        }
        B || (x.currentRow.height > 0 && x.fixedRows.push(x.currentRow), y = { x: 0, y: x.currentRow.y + x.currentRow.height, height: C.size.y }, x.fixedRows.push(y), x.currentRow = { x: 0, y: y.y + y.height, height: 0 });
      }
      if (y.x + C.size.x <= x.canvas.width) break;
      y === x.currentRow ? (y.x = 0, y.y += y.height, y.height = 0) : x.fixedRows.splice(x.fixedRows.indexOf(y), 1);
    }
    return C.texturePage = this._pages.indexOf(x), C.texturePosition.x = y.x, C.texturePosition.y = y.y, C.texturePositionClipSpace.x = y.x / x.canvas.width, C.texturePositionClipSpace.y = y.y / x.canvas.height, C.sizeClipSpace.x /= x.canvas.width, C.sizeClipSpace.y /= x.canvas.height, y.height = Math.max(y.height, C.size.y), y.x += C.size.x, x.ctx.putImageData(m, C.texturePosition.x - this._workBoundingBox.left, C.texturePosition.y - this._workBoundingBox.top, this._workBoundingBox.left, this._workBoundingBox.top, C.size.x, C.size.y), x.addGlyph(C), x.version++, C;
  }
  _findGlyphBoundingBox(e, i, s, r, n, o) {
    i.top = 0;
    let a = r ? this._config.deviceCellHeight : this._tmpCanvas.height, l = r ? this._config.deviceCellWidth : s, h = !1;
    for (let c = 0; c < a; c++) {
      for (let d = 0; d < l; d++) {
        let u = c * this._tmpCanvas.width * 4 + d * 4 + 3;
        if (e.data[u] !== 0) {
          i.top = c, h = !0;
          break;
        }
      }
      if (h) break;
    }
    i.left = 0, h = !1;
    for (let c = 0; c < o + l; c++) {
      for (let d = 0; d < a; d++) {
        let u = d * this._tmpCanvas.width * 4 + c * 4 + 3;
        if (e.data[u] !== 0) {
          i.left = c, h = !0;
          break;
        }
      }
      if (h) break;
    }
    i.right = l, h = !1;
    for (let c = o + l - 1; c >= o; c--) {
      for (let d = 0; d < a; d++) {
        let u = d * this._tmpCanvas.width * 4 + c * 4 + 3;
        if (e.data[u] !== 0) {
          i.right = c, h = !0;
          break;
        }
      }
      if (h) break;
    }
    i.bottom = a, h = !1;
    for (let c = a - 1; c >= 0; c--) {
      for (let d = 0; d < l; d++) {
        let u = c * this._tmpCanvas.width * 4 + d * 4 + 3;
        if (e.data[u] !== 0) {
          i.bottom = c, h = !0;
          break;
        }
      }
      if (h) break;
    }
    return { texturePage: 0, texturePosition: { x: 0, y: 0 }, texturePositionClipSpace: { x: 0, y: 0 }, size: { x: i.right - i.left + 1, y: i.bottom - i.top + 1 }, sizeClipSpace: { x: i.right - i.left + 1, y: i.bottom - i.top + 1 }, offset: { x: -i.left + o + (r || n ? Math.floor((this._config.deviceCellWidth - this._config.deviceCharWidth) / 2) : 0), y: -i.top + o + (r || n ? this._config.lineHeight === 1 ? 0 : Math.round((this._config.deviceCellHeight - this._config.deviceCharHeight) / 2) : 0) } };
  }
}, vr = class {
  constructor(e, i, s) {
    if (this._usedPixels = 0, this._glyphs = [], this.version = 0, this.currentRow = { x: 0, y: 0, height: 0 }, this.fixedRows = [], s) for (let r of s) this._glyphs.push(...r.glyphs), this._usedPixels += r._usedPixels;
    this.canvas = Uh(e, i, i), this.ctx = Se(this.canvas.getContext("2d", { alpha: !0 }));
  }
  get percentageUsed() {
    return this._usedPixels / (this.canvas.width * this.canvas.height);
  }
  get glyphs() {
    return this._glyphs;
  }
  addGlyph(e) {
    this._glyphs.push(e), this._usedPixels += e.size.x * e.size.y;
  }
  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height), this.currentRow.x = 0, this.currentRow.y = 0, this.currentRow.height = 0, this.fixedRows.length = 0, this.version++;
  }
};
function mr(t, e, i, s) {
  let r = e.rgba >>> 24, n = e.rgba >>> 16 & 255, o = e.rgba >>> 8 & 255, a = i.rgba >>> 24, l = i.rgba >>> 16 & 255, h = i.rgba >>> 8 & 255, c = Math.floor((Math.abs(r - a) + Math.abs(n - l) + Math.abs(o - h)) / 12), d = !0;
  for (let u = 0; u < t.data.length; u += 4) t.data[u] === r && t.data[u + 1] === n && t.data[u + 2] === o || s && Math.abs(t.data[u] - r) + Math.abs(t.data[u + 1] - n) + Math.abs(t.data[u + 2] - o) < c ? t.data[u + 3] = 0 : d = !1;
  return d;
}
function E_(t) {
  for (let e = 0; e < t.data.length; e += 4) if (t.data[e + 3] > 0) return !1;
  return !0;
}
function Uh(t, e, i) {
  let s = t.createElement("canvas");
  return s.width = e, s.height = i, s;
}
function M_(t, e, i, s, r, n, o, a) {
  let l = { foreground: n.foreground, background: n.background, cursor: ht, cursorAccent: ht, selectionForeground: ht, selectionBackgroundTransparent: ht, selectionBackgroundOpaque: ht, selectionInactiveBackgroundTransparent: ht, selectionInactiveBackgroundOpaque: ht, overviewRulerBorder: ht, scrollbarSliderBackground: ht, scrollbarSliderHoverBackground: ht, scrollbarSliderActiveBackground: ht, ansi: n.ansi.slice(), contrastCache: n.contrastCache, halfContrastCache: n.halfContrastCache };
  return { customGlyphs: r.customGlyphs, devicePixelRatio: o, deviceMaxTextureSize: a, letterSpacing: r.letterSpacing, lineHeight: r.lineHeight, deviceCellWidth: t, deviceCellHeight: e, deviceCharWidth: i, deviceCharHeight: s, fontFamily: r.fontFamily, fontSize: r.fontSize, fontWeight: r.fontWeight, fontWeightBold: r.fontWeightBold, allowTransparency: r.allowTransparency, drawBoldTextInBrightColors: r.drawBoldTextInBrightColors, minimumContrastRatio: r.minimumContrastRatio, colors: l };
}
function ea(t, e) {
  for (let i = 0; i < t.colors.ansi.length; i++) if (t.colors.ansi[i].rgba !== e.colors.ansi[i].rgba) return !1;
  return t.devicePixelRatio === e.devicePixelRatio && t.customGlyphs === e.customGlyphs && t.lineHeight === e.lineHeight && t.letterSpacing === e.letterSpacing && t.fontFamily === e.fontFamily && t.fontSize === e.fontSize && t.fontWeight === e.fontWeight && t.fontWeightBold === e.fontWeightBold && t.allowTransparency === e.allowTransparency && t.deviceCharWidth === e.deviceCharWidth && t.deviceCharHeight === e.deviceCharHeight && t.drawBoldTextInBrightColors === e.drawBoldTextInBrightColors && t.minimumContrastRatio === e.minimumContrastRatio && t.colors.foreground.rgba === e.colors.foreground.rgba && t.colors.background.rgba === e.colors.background.rgba;
}
function R_(t) {
  return (t & 50331648) === 16777216 || (t & 50331648) === 33554432;
}
var ut = [];
function qh(t, e, i, s, r, n, o, a, l) {
  let h = M_(s, r, n, o, e, i, a, l);
  for (let u = 0; u < ut.length; u++) {
    let g = ut[u], f = g.ownedBy.indexOf(t);
    if (f >= 0) {
      if (ea(g.config, h)) return g.atlas;
      g.ownedBy.length === 1 ? (g.atlas.dispose(), ut.splice(u, 1)) : g.ownedBy.splice(f, 1);
      break;
    }
  }
  for (let u = 0; u < ut.length; u++) {
    let g = ut[u];
    if (ea(g.config, h)) return g.ownedBy.push(t), g.atlas;
  }
  let c = t._core, d = { atlas: new Yt(document, h, c.unicodeService), config: h, ownedBy: [t] };
  return ut.push(d), d.atlas;
}
function ta(t) {
  for (let e = 0; e < ut.length; e++) {
    let i = ut[e].ownedBy.indexOf(t);
    if (i !== -1) {
      ut[e].ownedBy.length === 1 ? (ut[e].atlas.dispose(), ut.splice(e, 1)) : ut[e].ownedBy.splice(i, 1);
      break;
    }
  }
}
var bs = 600, B_ = class {
  constructor(t, e) {
    this._renderCallback = t, this._coreBrowserService = e, this.isCursorVisible = !0, this._coreBrowserService.isFocused && this._restartInterval();
  }
  get isPaused() {
    return !(this._blinkStartTimeout || this._blinkInterval);
  }
  dispose() {
    this._blinkInterval && (this._coreBrowserService.window.clearInterval(this._blinkInterval), this._blinkInterval = void 0), this._blinkStartTimeout && (this._coreBrowserService.window.clearTimeout(this._blinkStartTimeout), this._blinkStartTimeout = void 0), this._animationFrame && (this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame), this._animationFrame = void 0);
  }
  restartBlinkAnimation() {
    this.isPaused || (this._animationTimeRestarted = Date.now(), this.isCursorVisible = !0, this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => {
      this._renderCallback(), this._animationFrame = void 0;
    })));
  }
  _restartInterval(t = bs) {
    this._blinkInterval && (this._coreBrowserService.window.clearInterval(this._blinkInterval), this._blinkInterval = void 0), this._blinkStartTimeout = this._coreBrowserService.window.setTimeout(() => {
      if (this._animationTimeRestarted) {
        let e = bs - (Date.now() - this._animationTimeRestarted);
        if (this._animationTimeRestarted = void 0, e > 0) {
          this._restartInterval(e);
          return;
        }
      }
      this.isCursorVisible = !1, this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => {
        this._renderCallback(), this._animationFrame = void 0;
      }), this._blinkInterval = this._coreBrowserService.window.setInterval(() => {
        if (this._animationTimeRestarted) {
          let e = bs - (Date.now() - this._animationTimeRestarted);
          this._animationTimeRestarted = void 0, this._restartInterval(e);
          return;
        }
        this.isCursorVisible = !this.isCursorVisible, this._animationFrame = this._coreBrowserService.window.requestAnimationFrame(() => {
          this._renderCallback(), this._animationFrame = void 0;
        });
      }, bs);
    }, t);
  }
  pause() {
    this.isCursorVisible = !0, this._blinkInterval && (this._coreBrowserService.window.clearInterval(this._blinkInterval), this._blinkInterval = void 0), this._blinkStartTimeout && (this._coreBrowserService.window.clearTimeout(this._blinkStartTimeout), this._blinkStartTimeout = void 0), this._animationFrame && (this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame), this._animationFrame = void 0);
  }
  resume() {
    this.pause(), this._animationTimeRestarted = void 0, this._restartInterval(), this.restartBlinkAnimation();
  }
};
function ia(t, e, i) {
  let s = new e.ResizeObserver((r) => {
    let n = r.find((l) => l.target === t);
    if (!n) return;
    if (!("devicePixelContentBoxSize" in n)) {
      s == null || s.disconnect(), s = void 0;
      return;
    }
    let o = n.devicePixelContentBoxSize[0].inlineSize, a = n.devicePixelContentBoxSize[0].blockSize;
    o > 0 && a > 0 && i(o, a);
  });
  try {
    s.observe(t, { box: ["device-pixel-content-box"] });
  } catch {
    s.disconnect(), s = void 0;
  }
  return ze(() => s == null ? void 0 : s.disconnect());
}
function D_(t) {
  return t > 65535 ? (t -= 65536, String.fromCharCode((t >> 10) + 55296) + String.fromCharCode(t % 1024 + 56320)) : String.fromCharCode(t);
}
var sa = class Kh extends xi {
  constructor() {
    super(...arguments), this.content = 0, this.fg = 0, this.bg = 0, this.extended = new $h(), this.combinedData = "";
  }
  static fromCharData(e) {
    let i = new Kh();
    return i.setFromCharData(e), i;
  }
  isCombined() {
    return this.content & 2097152;
  }
  getWidth() {
    return this.content >> 22;
  }
  getChars() {
    return this.content & 2097152 ? this.combinedData : this.content & 2097151 ? D_(this.content & 2097151) : "";
  }
  getCode() {
    return this.isCombined() ? this.combinedData.charCodeAt(this.combinedData.length - 1) : this.content & 2097151;
  }
  setFromCharData(e) {
    this.fg = e[0], this.bg = 0;
    let i = !1;
    if (e[1].length > 2) i = !0;
    else if (e[1].length === 2) {
      let s = e[1].charCodeAt(0);
      if (55296 <= s && s <= 56319) {
        let r = e[1].charCodeAt(1);
        56320 <= r && r <= 57343 ? this.content = (s - 55296) * 1024 + r - 56320 + 65536 | e[2] << 22 : i = !0;
      } else i = !0;
    } else this.content = e[1].charCodeAt(0) | e[2] << 22;
    i && (this.combinedData = e[1], this.content = 2097152 | e[2] << 22);
  }
  getAsCharData() {
    return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
  }
}, Vh = new Float32Array([2, 0, 0, 0, 0, -2, 0, 0, 0, 0, 1, 0, -1, 1, 0, 1]);
function Yh(t, e, i) {
  let s = Se(t.createProgram());
  if (t.attachShader(s, Se(ra(t, t.VERTEX_SHADER, e))), t.attachShader(s, Se(ra(t, t.FRAGMENT_SHADER, i))), t.linkProgram(s), t.getProgramParameter(s, t.LINK_STATUS)) return s;
  console.error(t.getProgramInfoLog(s)), t.deleteProgram(s);
}
function ra(t, e, i) {
  let s = Se(t.createShader(e));
  if (t.shaderSource(s, i), t.compileShader(s), t.getShaderParameter(s, t.COMPILE_STATUS)) return s;
  console.error(t.getShaderInfoLog(s)), t.deleteShader(s);
}
function T_(t, e) {
  let i = Math.min(t.length * 2, e), s = new Float32Array(i);
  for (let r = 0; r < t.length; r++) s[r] = t[r];
  return s;
}
var A_ = class {
  constructor(t) {
    this.texture = t, this.version = -1;
  }
}, P_ = `#version 300 es
layout (location = 0) in vec2 a_unitquad;
layout (location = 1) in vec2 a_cellpos;
layout (location = 2) in vec2 a_offset;
layout (location = 3) in vec2 a_size;
layout (location = 4) in float a_texpage;
layout (location = 5) in vec2 a_texcoord;
layout (location = 6) in vec2 a_texsize;

uniform mat4 u_projection;
uniform vec2 u_resolution;

out vec2 v_texcoord;
flat out int v_texpage;

void main() {
  vec2 zeroToOne = (a_offset / u_resolution) + a_cellpos + (a_unitquad * a_size);
  gl_Position = u_projection * vec4(zeroToOne, 0.0, 1.0);
  v_texpage = int(a_texpage);
  v_texcoord = a_texcoord + a_unitquad * a_texsize;
}`;
function O_(t) {
  let e = "";
  for (let i = 1; i < t; i++) e += ` else if (v_texpage == ${i}) { outColor = texture(u_texture[${i}], v_texcoord); }`;
  return `#version 300 es
precision lowp float;

in vec2 v_texcoord;
flat in int v_texpage;

uniform sampler2D u_texture[${t}];

out vec4 outColor;

void main() {
  if (v_texpage == 0) {
    outColor = texture(u_texture[0], v_texcoord);
  } ${e}
}`;
}
var Gt = 11, wi = Gt * Float32Array.BYTES_PER_ELEMENT, I_ = 2, ce = 0, ie, Sr = 0, Yi = 0, $_ = class extends vt {
  constructor(t, e, i, s) {
    super(), this._terminal = t, this._gl = e, this._dimensions = i, this._optionsService = s, this._activeBuffer = 0, this._vertices = { count: 0, attributes: new Float32Array(0), attributesBuffers: [new Float32Array(0), new Float32Array(0)] };
    let r = this._gl;
    Yt.maxAtlasPages === void 0 && (Yt.maxAtlasPages = Math.min(32, Se(r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS))), Yt.maxTextureSize = Se(r.getParameter(r.MAX_TEXTURE_SIZE))), this._program = Se(Yh(r, P_, O_(Yt.maxAtlasPages))), this._register(ze(() => r.deleteProgram(this._program))), this._projectionLocation = Se(r.getUniformLocation(this._program, "u_projection")), this._resolutionLocation = Se(r.getUniformLocation(this._program, "u_resolution")), this._textureLocation = Se(r.getUniformLocation(this._program, "u_texture")), this._vertexArrayObject = r.createVertexArray(), r.bindVertexArray(this._vertexArrayObject);
    let n = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), o = r.createBuffer();
    this._register(ze(() => r.deleteBuffer(o))), r.bindBuffer(r.ARRAY_BUFFER, o), r.bufferData(r.ARRAY_BUFFER, n, r.STATIC_DRAW), r.enableVertexAttribArray(0), r.vertexAttribPointer(0, 2, this._gl.FLOAT, !1, 0, 0);
    let a = new Uint8Array([0, 1, 2, 3]), l = r.createBuffer();
    this._register(ze(() => r.deleteBuffer(l))), r.bindBuffer(r.ELEMENT_ARRAY_BUFFER, l), r.bufferData(r.ELEMENT_ARRAY_BUFFER, a, r.STATIC_DRAW), this._attributesBuffer = Se(r.createBuffer()), this._register(ze(() => r.deleteBuffer(this._attributesBuffer))), r.bindBuffer(r.ARRAY_BUFFER, this._attributesBuffer), r.enableVertexAttribArray(2), r.vertexAttribPointer(2, 2, r.FLOAT, !1, wi, 0), r.vertexAttribDivisor(2, 1), r.enableVertexAttribArray(3), r.vertexAttribPointer(3, 2, r.FLOAT, !1, wi, 2 * Float32Array.BYTES_PER_ELEMENT), r.vertexAttribDivisor(3, 1), r.enableVertexAttribArray(4), r.vertexAttribPointer(4, 1, r.FLOAT, !1, wi, 4 * Float32Array.BYTES_PER_ELEMENT), r.vertexAttribDivisor(4, 1), r.enableVertexAttribArray(5), r.vertexAttribPointer(5, 2, r.FLOAT, !1, wi, 5 * Float32Array.BYTES_PER_ELEMENT), r.vertexAttribDivisor(5, 1), r.enableVertexAttribArray(6), r.vertexAttribPointer(6, 2, r.FLOAT, !1, wi, 7 * Float32Array.BYTES_PER_ELEMENT), r.vertexAttribDivisor(6, 1), r.enableVertexAttribArray(1), r.vertexAttribPointer(1, 2, r.FLOAT, !1, wi, 9 * Float32Array.BYTES_PER_ELEMENT), r.vertexAttribDivisor(1, 1), r.useProgram(this._program);
    let h = new Int32Array(Yt.maxAtlasPages);
    for (let c = 0; c < Yt.maxAtlasPages; c++) h[c] = c;
    r.uniform1iv(this._textureLocation, h), r.uniformMatrix4fv(this._projectionLocation, !1, Vh), this._atlasTextures = [];
    for (let c = 0; c < Yt.maxAtlasPages; c++) {
      let d = new A_(Se(r.createTexture()));
      this._register(ze(() => r.deleteTexture(d.texture))), r.activeTexture(r.TEXTURE0 + c), r.bindTexture(r.TEXTURE_2D, d.texture), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array([255, 0, 0, 255])), this._atlasTextures[c] = d;
    }
    r.enable(r.BLEND), r.blendFunc(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA), this.handleResize();
  }
  beginFrame() {
    return this._atlas ? this._atlas.beginFrame() : !0;
  }
  updateCell(t, e, i, s, r, n, o, a, l) {
    this._updateCell(this._vertices.attributes, t, e, i, s, r, n, o, a, l);
  }
  _updateCell(t, e, i, s, r, n, o, a, l, h) {
    if (ce = (i * this._terminal.cols + e) * Gt, s === 0 || s === void 0) {
      t.fill(0, ce, ce + Gt - 1 - I_);
      return;
    }
    this._atlas && (a && a.length > 1 ? ie = this._atlas.getRasterizedGlyphCombinedChar(a, r, n, o, !1, this._terminal.element) : ie = this._atlas.getRasterizedGlyph(s, r, n, o, !1, this._terminal.element), Sr = Math.floor((this._dimensions.device.cell.width - this._dimensions.device.char.width) / 2), r !== h && ie.offset.x > Sr ? (Yi = ie.offset.x - Sr, t[ce] = -(ie.offset.x - Yi) + this._dimensions.device.char.left, t[ce + 1] = -ie.offset.y + this._dimensions.device.char.top, t[ce + 2] = (ie.size.x - Yi) / this._dimensions.device.canvas.width, t[ce + 3] = ie.size.y / this._dimensions.device.canvas.height, t[ce + 4] = ie.texturePage, t[ce + 5] = ie.texturePositionClipSpace.x + Yi / this._atlas.pages[ie.texturePage].canvas.width, t[ce + 6] = ie.texturePositionClipSpace.y, t[ce + 7] = ie.sizeClipSpace.x - Yi / this._atlas.pages[ie.texturePage].canvas.width, t[ce + 8] = ie.sizeClipSpace.y) : (t[ce] = -ie.offset.x + this._dimensions.device.char.left, t[ce + 1] = -ie.offset.y + this._dimensions.device.char.top, t[ce + 2] = ie.size.x / this._dimensions.device.canvas.width, t[ce + 3] = ie.size.y / this._dimensions.device.canvas.height, t[ce + 4] = ie.texturePage, t[ce + 5] = ie.texturePositionClipSpace.x, t[ce + 6] = ie.texturePositionClipSpace.y, t[ce + 7] = ie.sizeClipSpace.x, t[ce + 8] = ie.sizeClipSpace.y), this._optionsService.rawOptions.rescaleOverlappingGlyphs && Qu(s, l, ie.size.x, this._dimensions.device.cell.width) && (t[ce + 2] = (this._dimensions.device.cell.width - 1) / this._dimensions.device.canvas.width));
  }
  clear() {
    let t = this._terminal, e = t.cols * t.rows * Gt;
    this._vertices.count !== e ? this._vertices.attributes = new Float32Array(e) : this._vertices.attributes.fill(0);
    let i = 0;
    for (; i < this._vertices.attributesBuffers.length; i++) this._vertices.count !== e ? this._vertices.attributesBuffers[i] = new Float32Array(e) : this._vertices.attributesBuffers[i].fill(0);
    this._vertices.count = e, i = 0;
    for (let s = 0; s < t.rows; s++) for (let r = 0; r < t.cols; r++) this._vertices.attributes[i + 9] = r / t.cols, this._vertices.attributes[i + 10] = s / t.rows, i += Gt;
  }
  handleResize() {
    let t = this._gl;
    t.useProgram(this._program), t.viewport(0, 0, t.canvas.width, t.canvas.height), t.uniform2f(this._resolutionLocation, t.canvas.width, t.canvas.height), this.clear();
  }
  render(t) {
    if (!this._atlas) return;
    let e = this._gl;
    e.useProgram(this._program), e.bindVertexArray(this._vertexArrayObject), this._activeBuffer = (this._activeBuffer + 1) % 2;
    let i = this._vertices.attributesBuffers[this._activeBuffer], s = 0;
    for (let r = 0; r < t.lineLengths.length; r++) {
      let n = r * this._terminal.cols * Gt, o = this._vertices.attributes.subarray(n, n + t.lineLengths[r] * Gt);
      i.set(o, s), s += o.length;
    }
    e.bindBuffer(e.ARRAY_BUFFER, this._attributesBuffer), e.bufferData(e.ARRAY_BUFFER, i.subarray(0, s), e.STREAM_DRAW);
    for (let r = 0; r < this._atlas.pages.length; r++) this._atlas.pages[r].version !== this._atlasTextures[r].version && this._bindAtlasPageTexture(e, this._atlas, r);
    e.drawElementsInstanced(e.TRIANGLE_STRIP, 4, e.UNSIGNED_BYTE, 0, s / Gt);
  }
  setAtlas(t) {
    this._atlas = t;
    for (let e of this._atlasTextures) e.version = -1;
  }
  _bindAtlasPageTexture(t, e, i) {
    t.activeTexture(t.TEXTURE0 + i), t.bindTexture(t.TEXTURE_2D, this._atlasTextures[i].texture), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, e.pages[i].canvas), t.generateMipmap(t.TEXTURE_2D), this._atlasTextures[i].version = e.pages[i].version;
  }
  setDimensions(t) {
    this._dimensions = t;
  }
}, F_ = class {
  constructor() {
    this.clear();
  }
  clear() {
    this.hasSelection = !1, this.columnSelectMode = !1, this.viewportStartRow = 0, this.viewportEndRow = 0, this.viewportCappedStartRow = 0, this.viewportCappedEndRow = 0, this.startCol = 0, this.endCol = 0, this.selectionStart = void 0, this.selectionEnd = void 0;
  }
  update(t, e, i, s = !1) {
    if (this.selectionStart = e, this.selectionEnd = i, !e || !i || e[0] === i[0] && e[1] === i[1]) {
      this.clear();
      return;
    }
    let r = t.buffers.active.ydisp, n = e[1] - r, o = i[1] - r, a = Math.max(n, 0), l = Math.min(o, t.rows - 1);
    if (a >= t.rows || l < 0) {
      this.clear();
      return;
    }
    this.hasSelection = !0, this.columnSelectMode = s, this.viewportStartRow = n, this.viewportEndRow = o, this.viewportCappedStartRow = a, this.viewportCappedEndRow = l, this.startCol = e[0], this.endCol = i[0];
  }
  isCellSelected(t, e, i) {
    return this.hasSelection ? (i -= t.buffer.active.viewportY, this.columnSelectMode ? this.startCol <= this.endCol ? e >= this.startCol && i >= this.viewportCappedStartRow && e < this.endCol && i <= this.viewportCappedEndRow : e < this.startCol && i >= this.viewportCappedStartRow && e >= this.endCol && i <= this.viewportCappedEndRow : i > this.viewportStartRow && i < this.viewportEndRow || this.viewportStartRow === this.viewportEndRow && i === this.viewportStartRow && e >= this.startCol && e < this.endCol || this.viewportStartRow < this.viewportEndRow && i === this.viewportEndRow && e < this.endCol || this.viewportStartRow < this.viewportEndRow && i === this.viewportStartRow && e >= this.startCol) : !1;
  }
};
function N_() {
  return new F_();
}
var Hs = 4, Ds = 1, Ts = 2, wr = 3, W_ = 2147483648, z_ = class {
  constructor() {
    this.cells = new Uint32Array(0), this.lineLengths = new Uint32Array(0), this.selection = N_();
  }
  resize(t, e) {
    let i = t * e * Hs;
    i !== this.cells.length && (this.cells = new Uint32Array(i), this.lineLengths = new Uint32Array(e));
  }
  clear() {
    this.cells.fill(0, 0), this.lineLengths.fill(0, 0);
  }
}, H_ = `#version 300 es
layout (location = 0) in vec2 a_position;
layout (location = 1) in vec2 a_size;
layout (location = 2) in vec4 a_color;
layout (location = 3) in vec2 a_unitquad;

uniform mat4 u_projection;

out vec4 v_color;

void main() {
  vec2 zeroToOne = a_position + (a_unitquad * a_size);
  gl_Position = u_projection * vec4(zeroToOne, 0.0, 1.0);
  v_color = a_color;
}`, U_ = `#version 300 es
precision lowp float;

in vec4 v_color;

out vec4 outColor;

void main() {
  outColor = v_color;
}`, It = 8, Cr = It * Float32Array.BYTES_PER_ELEMENT, q_ = 20 * It, na = class {
  constructor() {
    this.attributes = new Float32Array(q_), this.count = 0;
  }
}, Ot = 0, oa = 0, aa = 0, ha = 0, la = 0, ca = 0, da = 0, K_ = class extends vt {
  constructor(e, i, s, r) {
    super(), this._terminal = e, this._gl = i, this._dimensions = s, this._themeService = r, this._vertices = new na(), this._verticesCursor = new na();
    let n = this._gl;
    this._program = Se(Yh(n, H_, U_)), this._register(ze(() => n.deleteProgram(this._program))), this._projectionLocation = Se(n.getUniformLocation(this._program, "u_projection")), this._vertexArrayObject = n.createVertexArray(), n.bindVertexArray(this._vertexArrayObject);
    let o = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), a = n.createBuffer();
    this._register(ze(() => n.deleteBuffer(a))), n.bindBuffer(n.ARRAY_BUFFER, a), n.bufferData(n.ARRAY_BUFFER, o, n.STATIC_DRAW), n.enableVertexAttribArray(3), n.vertexAttribPointer(3, 2, this._gl.FLOAT, !1, 0, 0);
    let l = new Uint8Array([0, 1, 2, 3]), h = n.createBuffer();
    this._register(ze(() => n.deleteBuffer(h))), n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, h), n.bufferData(n.ELEMENT_ARRAY_BUFFER, l, n.STATIC_DRAW), this._attributesBuffer = Se(n.createBuffer()), this._register(ze(() => n.deleteBuffer(this._attributesBuffer))), n.bindBuffer(n.ARRAY_BUFFER, this._attributesBuffer), n.enableVertexAttribArray(0), n.vertexAttribPointer(0, 2, n.FLOAT, !1, Cr, 0), n.vertexAttribDivisor(0, 1), n.enableVertexAttribArray(1), n.vertexAttribPointer(1, 2, n.FLOAT, !1, Cr, 2 * Float32Array.BYTES_PER_ELEMENT), n.vertexAttribDivisor(1, 1), n.enableVertexAttribArray(2), n.vertexAttribPointer(2, 4, n.FLOAT, !1, Cr, 4 * Float32Array.BYTES_PER_ELEMENT), n.vertexAttribDivisor(2, 1), this._updateCachedColors(r.colors), this._register(this._themeService.onChangeColors((c) => {
      this._updateCachedColors(c), this._updateViewportRectangle();
    }));
  }
  renderBackgrounds() {
    this._renderVertices(this._vertices);
  }
  renderCursor() {
    this._renderVertices(this._verticesCursor);
  }
  _renderVertices(e) {
    let i = this._gl;
    i.useProgram(this._program), i.bindVertexArray(this._vertexArrayObject), i.uniformMatrix4fv(this._projectionLocation, !1, Vh), i.bindBuffer(i.ARRAY_BUFFER, this._attributesBuffer), i.bufferData(i.ARRAY_BUFFER, e.attributes, i.DYNAMIC_DRAW), i.drawElementsInstanced(this._gl.TRIANGLE_STRIP, 4, i.UNSIGNED_BYTE, 0, e.count);
  }
  handleResize() {
    this._updateViewportRectangle();
  }
  setDimensions(e) {
    this._dimensions = e;
  }
  _updateCachedColors(e) {
    this._bgFloat = this._colorToFloat32Array(e.background), this._cursorFloat = this._colorToFloat32Array(e.cursor);
  }
  _updateViewportRectangle() {
    this._addRectangleFloat(this._vertices.attributes, 0, 0, 0, this._terminal.cols * this._dimensions.device.cell.width, this._terminal.rows * this._dimensions.device.cell.height, this._bgFloat);
  }
  updateBackgrounds(e) {
    let i = this._terminal, s = this._vertices, r = 1, n, o, a, l, h, c, d, u, g, f, b;
    for (n = 0; n < i.rows; n++) {
      for (a = -1, l = 0, h = 0, c = !1, o = 0; o < i.cols; o++) d = (n * i.cols + o) * Hs, u = e.cells[d + Ds], g = e.cells[d + Ts], f = !!(g & 67108864), (u !== l || g !== h && (c || f)) && ((l !== 0 || c && h !== 0) && (b = r++ * It, this._updateRectangle(s, b, h, l, a, o, n)), a = o, l = u, h = g, c = f);
      (l !== 0 || c && h !== 0) && (b = r++ * It, this._updateRectangle(s, b, h, l, a, i.cols, n));
    }
    s.count = r;
  }
  updateCursor(e) {
    let i = this._verticesCursor, s = e.cursor;
    if (!s || s.style === "block") {
      i.count = 0;
      return;
    }
    let r, n = 0;
    (s.style === "bar" || s.style === "outline") && (r = n++ * It, this._addRectangleFloat(i.attributes, r, s.x * this._dimensions.device.cell.width, s.y * this._dimensions.device.cell.height, s.style === "bar" ? s.dpr * s.cursorWidth : s.dpr, this._dimensions.device.cell.height, this._cursorFloat)), (s.style === "underline" || s.style === "outline") && (r = n++ * It, this._addRectangleFloat(i.attributes, r, s.x * this._dimensions.device.cell.width, (s.y + 1) * this._dimensions.device.cell.height - s.dpr, s.width * this._dimensions.device.cell.width, s.dpr, this._cursorFloat)), s.style === "outline" && (r = n++ * It, this._addRectangleFloat(i.attributes, r, s.x * this._dimensions.device.cell.width, s.y * this._dimensions.device.cell.height, s.width * this._dimensions.device.cell.width, s.dpr, this._cursorFloat), r = n++ * It, this._addRectangleFloat(i.attributes, r, (s.x + s.width) * this._dimensions.device.cell.width - s.dpr, s.y * this._dimensions.device.cell.height, s.dpr, this._dimensions.device.cell.height, this._cursorFloat)), i.count = n;
  }
  _updateRectangle(e, i, s, r, n, o, a) {
    if (s & 67108864) switch (s & 50331648) {
      case 16777216:
      case 33554432:
        Ot = this._themeService.colors.ansi[s & 255].rgba;
        break;
      case 50331648:
        Ot = (s & 16777215) << 8;
        break;
      case 0:
      default:
        Ot = this._themeService.colors.foreground.rgba;
    }
    else switch (r & 50331648) {
      case 16777216:
      case 33554432:
        Ot = this._themeService.colors.ansi[r & 255].rgba;
        break;
      case 50331648:
        Ot = (r & 16777215) << 8;
        break;
      case 0:
      default:
        Ot = this._themeService.colors.background.rgba;
    }
    e.attributes.length < i + 4 && (e.attributes = T_(e.attributes, this._terminal.rows * this._terminal.cols * It)), oa = n * this._dimensions.device.cell.width, aa = a * this._dimensions.device.cell.height, ha = (Ot >> 24 & 255) / 255, la = (Ot >> 16 & 255) / 255, ca = (Ot >> 8 & 255) / 255, da = 1, this._addRectangle(e.attributes, i, oa, aa, (o - n) * this._dimensions.device.cell.width, this._dimensions.device.cell.height, ha, la, ca, da);
  }
  _addRectangle(e, i, s, r, n, o, a, l, h, c) {
    e[i] = s / this._dimensions.device.canvas.width, e[i + 1] = r / this._dimensions.device.canvas.height, e[i + 2] = n / this._dimensions.device.canvas.width, e[i + 3] = o / this._dimensions.device.canvas.height, e[i + 4] = a, e[i + 5] = l, e[i + 6] = h, e[i + 7] = c;
  }
  _addRectangleFloat(e, i, s, r, n, o, a) {
    e[i] = s / this._dimensions.device.canvas.width, e[i + 1] = r / this._dimensions.device.canvas.height, e[i + 2] = n / this._dimensions.device.canvas.width, e[i + 3] = o / this._dimensions.device.canvas.height, e[i + 4] = a[0], e[i + 5] = a[1], e[i + 6] = a[2], e[i + 7] = a[3];
  }
  _colorToFloat32Array(e) {
    return new Float32Array([(e.rgba >> 24 & 255) / 255, (e.rgba >> 16 & 255) / 255, (e.rgba >> 8 & 255) / 255, (e.rgba & 255) / 255]);
  }
}, V_ = class extends vt {
  constructor(t, e, i, s, r, n, o, a) {
    super(), this._container = e, this._alpha = r, this._coreBrowserService = n, this._optionsService = o, this._themeService = a, this._deviceCharWidth = 0, this._deviceCharHeight = 0, this._deviceCellWidth = 0, this._deviceCellHeight = 0, this._deviceCharLeft = 0, this._deviceCharTop = 0, this._canvas = this._coreBrowserService.mainDocument.createElement("canvas"), this._canvas.classList.add(`xterm-${i}-layer`), this._canvas.style.zIndex = s.toString(), this._initCanvas(), this._container.appendChild(this._canvas), this._register(this._themeService.onChangeColors((l) => {
      this._refreshCharAtlas(t, l), this.reset(t);
    })), this._register(ze(() => {
      this._canvas.remove();
    }));
  }
  _initCanvas() {
    this._ctx = Se(this._canvas.getContext("2d", { alpha: this._alpha })), this._alpha || this._clearAll();
  }
  handleBlur(t) {
  }
  handleFocus(t) {
  }
  handleCursorMove(t) {
  }
  handleGridChanged(t, e, i) {
  }
  handleSelectionChanged(t, e, i, s = !1) {
  }
  _setTransparency(t, e) {
    if (e === this._alpha) return;
    let i = this._canvas;
    this._alpha = e, this._canvas = this._canvas.cloneNode(), this._initCanvas(), this._container.replaceChild(this._canvas, i), this._refreshCharAtlas(t, this._themeService.colors), this.handleGridChanged(t, 0, t.rows - 1);
  }
  _refreshCharAtlas(t, e) {
    this._deviceCharWidth <= 0 && this._deviceCharHeight <= 0 || (this._charAtlas = qh(t, this._optionsService.rawOptions, e, this._deviceCellWidth, this._deviceCellHeight, this._deviceCharWidth, this._deviceCharHeight, this._coreBrowserService.dpr, 2048), this._charAtlas.warmUp());
  }
  resize(t, e) {
    this._deviceCellWidth = e.device.cell.width, this._deviceCellHeight = e.device.cell.height, this._deviceCharWidth = e.device.char.width, this._deviceCharHeight = e.device.char.height, this._deviceCharLeft = e.device.char.left, this._deviceCharTop = e.device.char.top, this._canvas.width = e.device.canvas.width, this._canvas.height = e.device.canvas.height, this._canvas.style.width = `${e.css.canvas.width}px`, this._canvas.style.height = `${e.css.canvas.height}px`, this._alpha || this._clearAll(), this._refreshCharAtlas(t, this._themeService.colors);
  }
  _fillBottomLineAtCells(t, e, i = 1) {
    this._ctx.fillRect(t * this._deviceCellWidth, (e + 1) * this._deviceCellHeight - this._coreBrowserService.dpr - 1, i * this._deviceCellWidth, this._coreBrowserService.dpr);
  }
  _clearAll() {
    this._alpha ? this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height) : (this._ctx.fillStyle = this._themeService.colors.background.css, this._ctx.fillRect(0, 0, this._canvas.width, this._canvas.height));
  }
  _clearCells(t, e, i, s) {
    this._alpha ? this._ctx.clearRect(t * this._deviceCellWidth, e * this._deviceCellHeight, i * this._deviceCellWidth, s * this._deviceCellHeight) : (this._ctx.fillStyle = this._themeService.colors.background.css, this._ctx.fillRect(t * this._deviceCellWidth, e * this._deviceCellHeight, i * this._deviceCellWidth, s * this._deviceCellHeight));
  }
  _fillCharTrueColor(t, e, i, s) {
    this._ctx.font = this._getFont(t, !1, !1), this._ctx.textBaseline = Th, this._clipCell(i, s, e.getWidth()), this._ctx.fillText(e.getChars(), i * this._deviceCellWidth + this._deviceCharLeft, s * this._deviceCellHeight + this._deviceCharTop + this._deviceCharHeight);
  }
  _clipCell(t, e, i) {
    this._ctx.beginPath(), this._ctx.rect(t * this._deviceCellWidth, e * this._deviceCellHeight, i * this._deviceCellWidth, this._deviceCellHeight), this._ctx.clip();
  }
  _getFont(t, e, i) {
    let s = e ? t.options.fontWeightBold : t.options.fontWeight;
    return `${i ? "italic" : ""} ${s} ${t.options.fontSize * this._coreBrowserService.dpr}px ${t.options.fontFamily}`;
  }
}, Y_ = class extends V_ {
  constructor(t, e, i, s, r, n, o) {
    super(i, t, "link", e, !0, r, n, o), this._register(s.onShowLinkUnderline((a) => this._handleShowLinkUnderline(a))), this._register(s.onHideLinkUnderline((a) => this._handleHideLinkUnderline(a)));
  }
  resize(t, e) {
    super.resize(t, e), this._state = void 0;
  }
  reset(t) {
    this._clearCurrentLink();
  }
  _clearCurrentLink() {
    if (this._state) {
      this._clearCells(this._state.x1, this._state.y1, this._state.cols - this._state.x1, 1);
      let t = this._state.y2 - this._state.y1 - 1;
      t > 0 && this._clearCells(0, this._state.y1 + 1, this._state.cols, t), this._clearCells(0, this._state.y2, this._state.x2, 1), this._state = void 0;
    }
  }
  _handleShowLinkUnderline(t) {
    if (t.fg === 257 ? this._ctx.fillStyle = this._themeService.colors.background.css : t.fg !== void 0 && R_(t.fg) ? this._ctx.fillStyle = this._themeService.colors.ansi[t.fg].css : this._ctx.fillStyle = this._themeService.colors.foreground.css, t.y1 === t.y2) this._fillBottomLineAtCells(t.x1, t.y1, t.x2 - t.x1);
    else {
      this._fillBottomLineAtCells(t.x1, t.y1, t.cols - t.x1);
      for (let e = t.y1 + 1; e < t.y2; e++) this._fillBottomLineAtCells(0, e, t.cols);
      this._fillBottomLineAtCells(0, t.y2, t.x2);
    }
    this._state = t;
  }
  _handleHideLinkUnderline(t) {
    this._clearCurrentLink();
  }
}, ri = typeof window == "object" ? window : globalThis, mn = class {
  constructor() {
    this.mapWindowIdToZoomLevel = /* @__PURE__ */ new Map(), this._onDidChangeZoomLevel = new re(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = /* @__PURE__ */ new Map(), this._onDidChangeFullscreen = new re(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = /* @__PURE__ */ new Map();
  }
  getZoomLevel(e) {
    return this.mapWindowIdToZoomLevel.get(this.getWindowId(e)) ?? 0;
  }
  setZoomLevel(e, i) {
    if (this.getZoomLevel(i) === e) return;
    let s = this.getWindowId(i);
    this.mapWindowIdToZoomLevel.set(s, e), this._onDidChangeZoomLevel.fire(s);
  }
  getZoomFactor(e) {
    return this.mapWindowIdToZoomFactor.get(this.getWindowId(e)) ?? 1;
  }
  setZoomFactor(e, i) {
    this.mapWindowIdToZoomFactor.set(this.getWindowId(i), e);
  }
  setFullscreen(e, i) {
    if (this.isFullscreen(i) === e) return;
    let s = this.getWindowId(i);
    this.mapWindowIdToFullScreen.set(s, e), this._onDidChangeFullscreen.fire(s);
  }
  isFullscreen(e) {
    return !!this.mapWindowIdToFullScreen.get(this.getWindowId(e));
  }
  getWindowId(e) {
    return e.vscodeWindowId;
  }
};
mn.INSTANCE = new mn();
var Gh = mn;
function G_(t, e, i) {
  typeof e == "string" && (e = t.matchMedia(e)), e.addEventListener("change", i);
}
Gh.INSTANCE.onDidChangeZoomLevel;
Gh.INSTANCE.onDidChangeFullscreen;
var Di = typeof navigator == "object" ? navigator.userAgent : "";
Di.indexOf("Firefox") >= 0;
Di.indexOf("AppleWebKit") >= 0;
var j_ = Di.indexOf("Chrome") >= 0;
!j_ && Di.indexOf("Safari") >= 0;
Di.indexOf("Electron/") >= 0;
Di.indexOf("Android") >= 0;
var br = !1;
if (typeof ri.matchMedia == "function") {
  let t = ri.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"), e = ri.matchMedia("(display-mode: fullscreen)");
  br = t.matches, G_(ri, t, ({ matches: i }) => {
    br && e.matches || (br = i);
  });
}
var ki = "en", yr = !1, jh = !1, ys, As = ki, ua = ki, X_, gt, ai = globalThis, $e, Ra;
typeof ai.vscode < "u" && typeof ai.vscode.process < "u" ? $e = ai.vscode.process : typeof process < "u" && typeof ((Ra = process == null ? void 0 : process.versions) == null ? void 0 : Ra.node) == "string" && ($e = process);
var Ba, Z_ = typeof ((Ba = $e == null ? void 0 : $e.versions) == null ? void 0 : Ba.electron) == "string", J_ = Z_ && ($e == null ? void 0 : $e.type) === "renderer", Da;
if (typeof $e == "object") {
  $e.platform, $e.platform, yr = $e.platform === "linux", yr && $e.env.SNAP && $e.env.SNAP_REVISION, $e.env.CI || $e.env.BUILD_ARTIFACTSTAGINGDIRECTORY, ys = ki, As = ki;
  let t = $e.env.VSCODE_NLS_CONFIG;
  if (t) try {
    let e = JSON.parse(t);
    ys = e.userLocale, ua = e.osLocale, As = e.resolvedLanguage || ki, X_ = (Da = e.languagePack) == null ? void 0 : Da.translationsConfigFile;
  } catch {
  }
  jh = !0;
} else typeof navigator == "object" && !J_ ? (gt = navigator.userAgent, gt.indexOf("Windows") >= 0, gt.indexOf("Macintosh") >= 0, (gt.indexOf("Macintosh") >= 0 || gt.indexOf("iPad") >= 0 || gt.indexOf("iPhone") >= 0) && navigator.maxTouchPoints && navigator.maxTouchPoints > 0, yr = gt.indexOf("Linux") >= 0, (gt == null ? void 0 : gt.indexOf("Mobi")) >= 0, As = globalThis._VSCODE_NLS_LANGUAGE || ki, ys = navigator.language.toLowerCase(), ua = ys) : console.error("Unable to resolve platform.");
var _a = jh, Mt = gt, Kt = As, Q_;
((t) => {
  function e() {
    return Kt;
  }
  t.value = e;
  function i() {
    return Kt.length === 2 ? Kt === "en" : Kt.length >= 3 ? Kt[0] === "e" && Kt[1] === "n" && Kt[2] === "-" : !1;
  }
  t.isDefaultVariant = i;
  function s() {
    return Kt === "en";
  }
  t.isDefault = s;
})(Q_ || (Q_ = {}));
var ef = typeof ai.postMessage == "function" && !ai.importScripts;
(() => {
  if (ef) {
    let t = [];
    ai.addEventListener("message", (i) => {
      if (i.data && i.data.vscodeScheduleAsyncWork) for (let s = 0, r = t.length; s < r; s++) {
        let n = t[s];
        if (n.id === i.data.vscodeScheduleAsyncWork) {
          t.splice(s, 1), n.callback();
          return;
        }
      }
    });
    let e = 0;
    return (i) => {
      let s = ++e;
      t.push({ id: s, callback: i }), ai.postMessage({ vscodeScheduleAsyncWork: s }, "*");
    };
  }
  return (t) => setTimeout(t);
})();
var tf = !!(Mt && Mt.indexOf("Chrome") >= 0);
Mt && Mt.indexOf("Firefox") >= 0;
!tf && Mt && Mt.indexOf("Safari") >= 0;
Mt && Mt.indexOf("Edg/") >= 0;
Mt && Mt.indexOf("Android") >= 0;
var Ci = typeof navigator == "object" ? navigator : {};
_a || document.queryCommandSupported && document.queryCommandSupported("copy") || Ci && Ci.clipboard && Ci.clipboard.writeText, _a || Ci && Ci.clipboard && Ci.clipboard.readText;
var In = class {
  constructor() {
    this._keyCodeToStr = [], this._strToKeyCode = /* @__PURE__ */ Object.create(null);
  }
  define(t, e) {
    this._keyCodeToStr[t] = e, this._strToKeyCode[e.toLowerCase()] = t;
  }
  keyCodeToStr(t) {
    return this._keyCodeToStr[t];
  }
  strToKeyCode(t) {
    return this._strToKeyCode[t.toLowerCase()] || 0;
  }
}, xr = new In(), fa = new In(), ga = new In();
new Array(230);
var sf;
((t) => {
  function e(a) {
    return xr.keyCodeToStr(a);
  }
  t.toString = e;
  function i(a) {
    return xr.strToKeyCode(a);
  }
  t.fromString = i;
  function s(a) {
    return fa.keyCodeToStr(a);
  }
  t.toUserSettingsUS = s;
  function r(a) {
    return ga.keyCodeToStr(a);
  }
  t.toUserSettingsGeneral = r;
  function n(a) {
    return fa.strToKeyCode(a) || ga.strToKeyCode(a);
  }
  t.fromUserSettings = n;
  function o(a) {
    if (a >= 98 && a <= 113) return null;
    switch (a) {
      case 16:
        return "Up";
      case 18:
        return "Down";
      case 15:
        return "Left";
      case 17:
        return "Right";
    }
    return xr.keyCodeToStr(a);
  }
  t.toElectronAccelerator = o;
})(sf || (sf = {}));
var Xh = Object.freeze(function(t, e) {
  let i = setTimeout(t.bind(e), 0);
  return { dispose() {
    clearTimeout(i);
  } };
}), rf;
((t) => {
  function e(i) {
    return i === t.None || i === t.Cancelled || i instanceof nf ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  t.isCancellationToken = e, t.None = Object.freeze({ isCancellationRequested: !1, onCancellationRequested: Ft.None }), t.Cancelled = Object.freeze({ isCancellationRequested: !0, onCancellationRequested: Xh });
})(rf || (rf = {}));
var nf = class {
  constructor() {
    this._isCancelled = !1, this._emitter = null;
  }
  cancel() {
    this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
  }
  get isCancellationRequested() {
    return this._isCancelled;
  }
  get onCancellationRequested() {
    return this._isCancelled ? Xh : (this._emitter || (this._emitter = new re()), this._emitter.event);
  }
  dispose() {
    this._emitter && (this._emitter.dispose(), this._emitter = null);
  }
}, of;
((t) => {
  async function e(s) {
    let r, n = await Promise.all(s.map((o) => o.then((a) => a, (a) => {
      r || (r = a);
    })));
    if (typeof r < "u") throw r;
    return n;
  }
  t.settled = e;
  function i(s) {
    return new Promise(async (r, n) => {
      try {
        await s(r, n);
      } catch (o) {
        n(o);
      }
    });
  }
  t.withAsyncBody = i;
})(of || (of = {}));
var pa = class lt {
  static fromArray(e) {
    return new lt((i) => {
      i.emitMany(e);
    });
  }
  static fromPromise(e) {
    return new lt(async (i) => {
      i.emitMany(await e);
    });
  }
  static fromPromises(e) {
    return new lt(async (i) => {
      await Promise.all(e.map(async (s) => i.emitOne(await s)));
    });
  }
  static merge(e) {
    return new lt(async (i) => {
      await Promise.all(e.map(async (s) => {
        for await (let r of s) i.emitOne(r);
      }));
    });
  }
  constructor(e, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new re(), queueMicrotask(async () => {
      let s = { emitOne: (r) => this.emitOne(r), emitMany: (r) => this.emitMany(r), reject: (r) => this.reject(r) };
      try {
        await Promise.resolve(e(s)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let e = 0;
    return { next: async () => {
      do {
        if (this._state === 2) throw this._error;
        if (e < this._results.length) return { done: !1, value: this._results[e++] };
        if (this._state === 1) return { done: !0, value: void 0 };
        await Ft.toPromise(this._onStateChanged.event);
      } while (!0);
    }, return: async () => {
      var i;
      return (i = this._onReturn) == null || i.call(this), { done: !0, value: void 0 };
    } };
  }
  static map(e, i) {
    return new lt(async (s) => {
      for await (let r of e) s.emitOne(i(r));
    });
  }
  map(e) {
    return lt.map(this, e);
  }
  static filter(e, i) {
    return new lt(async (s) => {
      for await (let r of e) i(r) && s.emitOne(r);
    });
  }
  filter(e) {
    return lt.filter(this, e);
  }
  static coalesce(e) {
    return lt.filter(e, (i) => !!i);
  }
  coalesce() {
    return lt.coalesce(this);
  }
  static async toPromise(e) {
    let i = [];
    for await (let s of e) i.push(s);
    return i;
  }
  toPromise() {
    return lt.toPromise(this);
  }
  emitOne(e) {
    this._state === 0 && (this._results.push(e), this._onStateChanged.fire());
  }
  emitMany(e) {
    this._state === 0 && (this._results = this._results.concat(e), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(e) {
    this._state === 0 && (this._state = 2, this._error = e, this._onStateChanged.fire());
  }
};
pa.EMPTY = pa.fromArray([]);
var { getWindow: af } = function() {
  let t = /* @__PURE__ */ new Map(), e = { window: ri, disposables: new Ei() };
  t.set(ri.vscodeWindowId, e);
  let i = new re(), s = new re(), r = new re();
  function n(o, a) {
    return (typeof o == "number" ? t.get(o) : void 0) ?? (a ? e : void 0);
  }
  return { onDidRegisterWindow: i.event, onWillUnregisterWindow: r.event, onDidUnregisterWindow: s.event, registerWindow(o) {
    if (t.has(o.vscodeWindowId)) return vt.None;
    let a = new Ei(), l = { window: o, disposables: a.add(new Ei()) };
    return t.set(o.vscodeWindowId, l), a.add(ze(() => {
      t.delete(o.vscodeWindowId), s.fire(o);
    })), a.add(Sn(o, lf.BEFORE_UNLOAD, () => {
      r.fire(o);
    })), i.fire(l), a;
  }, getWindows() {
    return t.values();
  }, getWindowsCount() {
    return t.size;
  }, getWindowId(o) {
    return o.vscodeWindowId;
  }, hasWindow(o) {
    return t.has(o);
  }, getWindowById: n, getWindow(o) {
    var h;
    let a = o;
    if ((h = a == null ? void 0 : a.ownerDocument) != null && h.defaultView) return a.ownerDocument.defaultView.window;
    let l = o;
    return l != null && l.view ? l.view.window : ri;
  }, getDocument(o) {
    return af(o).document;
  } };
}(), hf = class {
  constructor(t, e, i, s) {
    this._node = t, this._type = e, this._handler = i, this._options = s || !1, this._node.addEventListener(this._type, this._handler, this._options);
  }
  dispose() {
    this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
  }
};
function Sn(t, e, i, s) {
  return new hf(t, e, i, s);
}
var lf = { BEFORE_UNLOAD: "beforeunload" }, cf = class extends vt {
  constructor(t, e, i, s, r, n, o, a, l) {
    super(), this._terminal = t, this._characterJoinerService = e, this._charSizeService = i, this._coreBrowserService = s, this._coreService = r, this._decorationService = n, this._optionsService = o, this._themeService = a, this._cursorBlinkStateManager = new qi(), this._charAtlasDisposable = this._register(new qi()), this._observerDisposable = this._register(new qi()), this._model = new z_(), this._workCell = new sa(), this._workCell2 = new sa(), this._rectangleRenderer = this._register(new qi()), this._glyphRenderer = this._register(new qi()), this._onChangeTextureAtlas = this._register(new re()), this.onChangeTextureAtlas = this._onChangeTextureAtlas.event, this._onAddTextureAtlasCanvas = this._register(new re()), this.onAddTextureAtlasCanvas = this._onAddTextureAtlasCanvas.event, this._onRemoveTextureAtlasCanvas = this._register(new re()), this.onRemoveTextureAtlasCanvas = this._onRemoveTextureAtlasCanvas.event, this._onRequestRedraw = this._register(new re()), this.onRequestRedraw = this._onRequestRedraw.event, this._onContextLoss = this._register(new re()), this.onContextLoss = this._onContextLoss.event, this._canvas = this._coreBrowserService.mainDocument.createElement("canvas");
    let h = { antialias: !1, depth: !1, preserveDrawingBuffer: l };
    if (this._gl = this._canvas.getContext("webgl2", h), !this._gl) throw new Error("WebGL2 not supported " + this._gl);
    this._register(this._themeService.onChangeColors(() => this._handleColorChange())), this._cellColorResolver = new i_(this._terminal, this._optionsService, this._model.selection, this._decorationService, this._coreBrowserService, this._themeService), this._core = this._terminal._core, this._renderLayers = [new Y_(this._core.screenElement, 2, this._terminal, this._core.linkifier, this._coreBrowserService, o, this._themeService)], this.dimensions = e_(), this._devicePixelRatio = this._coreBrowserService.dpr, this._updateDimensions(), this._updateCursorBlink(), this._register(o.onOptionChange(() => this._handleOptionsChanged())), this._deviceMaxTextureSize = this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE), this._register(Sn(this._canvas, "webglcontextlost", (c) => {
      console.log("webglcontextlost event received"), c.preventDefault(), this._contextRestorationTimeout = setTimeout(() => {
        this._contextRestorationTimeout = void 0, console.warn("webgl context not restored; firing onContextLoss"), this._onContextLoss.fire(c);
      }, 3e3);
    })), this._register(Sn(this._canvas, "webglcontextrestored", (c) => {
      console.warn("webglcontextrestored event received"), clearTimeout(this._contextRestorationTimeout), this._contextRestorationTimeout = void 0, ta(this._terminal), this._initializeWebGLState(), this._requestRedrawViewport();
    })), this._observerDisposable.value = ia(this._canvas, this._coreBrowserService.window, (c, d) => this._setCanvasDevicePixelDimensions(c, d)), this._register(this._coreBrowserService.onWindowChange((c) => {
      this._observerDisposable.value = ia(this._canvas, c, (d, u) => this._setCanvasDevicePixelDimensions(d, u));
    })), this._core.screenElement.appendChild(this._canvas), [this._rectangleRenderer.value, this._glyphRenderer.value] = this._initializeWebGLState(), this._isAttached = this._core.screenElement.isConnected, this._register(ze(() => {
      var c;
      for (let d of this._renderLayers) d.dispose();
      (c = this._canvas.parentElement) == null || c.removeChild(this._canvas), ta(this._terminal);
    }));
  }
  get textureAtlas() {
    var t;
    return (t = this._charAtlas) == null ? void 0 : t.pages[0].canvas;
  }
  _handleColorChange() {
    this._refreshCharAtlas(), this._clearModel(!0);
  }
  handleDevicePixelRatioChange() {
    this._devicePixelRatio !== this._coreBrowserService.dpr && (this._devicePixelRatio = this._coreBrowserService.dpr, this.handleResize(this._terminal.cols, this._terminal.rows));
  }
  handleResize(t, e) {
    var i, s, r, n;
    this._updateDimensions(), this._model.resize(this._terminal.cols, this._terminal.rows);
    for (let o of this._renderLayers) o.resize(this._terminal, this.dimensions);
    this._canvas.width = this.dimensions.device.canvas.width, this._canvas.height = this.dimensions.device.canvas.height, this._canvas.style.width = `${this.dimensions.css.canvas.width}px`, this._canvas.style.height = `${this.dimensions.css.canvas.height}px`, this._core.screenElement.style.width = `${this.dimensions.css.canvas.width}px`, this._core.screenElement.style.height = `${this.dimensions.css.canvas.height}px`, (i = this._rectangleRenderer.value) == null || i.setDimensions(this.dimensions), (s = this._rectangleRenderer.value) == null || s.handleResize(), (r = this._glyphRenderer.value) == null || r.setDimensions(this.dimensions), (n = this._glyphRenderer.value) == null || n.handleResize(), this._refreshCharAtlas(), this._clearModel(!1);
  }
  handleCharSizeChanged() {
    this.handleResize(this._terminal.cols, this._terminal.rows);
  }
  handleBlur() {
    var t;
    for (let e of this._renderLayers) e.handleBlur(this._terminal);
    (t = this._cursorBlinkStateManager.value) == null || t.pause(), this._requestRedrawViewport();
  }
  handleFocus() {
    var t;
    for (let e of this._renderLayers) e.handleFocus(this._terminal);
    (t = this._cursorBlinkStateManager.value) == null || t.resume(), this._requestRedrawViewport();
  }
  handleSelectionChanged(t, e, i) {
    for (let s of this._renderLayers) s.handleSelectionChanged(this._terminal, t, e, i);
    this._model.selection.update(this._core, t, e, i), this._requestRedrawViewport();
  }
  handleCursorMove() {
    var t;
    for (let e of this._renderLayers) e.handleCursorMove(this._terminal);
    (t = this._cursorBlinkStateManager.value) == null || t.restartBlinkAnimation();
  }
  _handleOptionsChanged() {
    this._updateDimensions(), this._refreshCharAtlas(), this._updateCursorBlink();
  }
  _initializeWebGLState() {
    return this._rectangleRenderer.value = new K_(this._terminal, this._gl, this.dimensions, this._themeService), this._glyphRenderer.value = new $_(this._terminal, this._gl, this.dimensions, this._optionsService), this.handleCharSizeChanged(), [this._rectangleRenderer.value, this._glyphRenderer.value];
  }
  _refreshCharAtlas() {
    var e;
    if (this.dimensions.device.char.width <= 0 && this.dimensions.device.char.height <= 0) {
      this._isAttached = !1;
      return;
    }
    let t = qh(this._terminal, this._optionsService.rawOptions, this._themeService.colors, this.dimensions.device.cell.width, this.dimensions.device.cell.height, this.dimensions.device.char.width, this.dimensions.device.char.height, this._coreBrowserService.dpr, this._deviceMaxTextureSize);
    this._charAtlas !== t && (this._onChangeTextureAtlas.fire(t.pages[0].canvas), this._charAtlasDisposable.value = Eh(Ft.forward(t.onAddTextureAtlasCanvas, this._onAddTextureAtlasCanvas), Ft.forward(t.onRemoveTextureAtlasCanvas, this._onRemoveTextureAtlasCanvas))), this._charAtlas = t, this._charAtlas.warmUp(), (e = this._glyphRenderer.value) == null || e.setAtlas(this._charAtlas);
  }
  _clearModel(t) {
    var e;
    this._model.clear(), t && ((e = this._glyphRenderer.value) == null || e.clear());
  }
  clearTextureAtlas() {
    var t;
    (t = this._charAtlas) == null || t.clearTexture(), this._clearModel(!0), this._requestRedrawViewport();
  }
  clear() {
    var t;
    this._clearModel(!0);
    for (let e of this._renderLayers) e.reset(this._terminal);
    (t = this._cursorBlinkStateManager.value) == null || t.restartBlinkAnimation(), this._updateCursorBlink();
  }
  renderRows(t, e) {
    var i;
    if (!this._isAttached) if ((i = this._core.screenElement) != null && i.isConnected && this._charSizeService.width && this._charSizeService.height) this._updateDimensions(), this._refreshCharAtlas(), this._isAttached = !0;
    else return;
    for (let s of this._renderLayers) s.handleGridChanged(this._terminal, t, e);
    !this._glyphRenderer.value || !this._rectangleRenderer.value || (this._glyphRenderer.value.beginFrame() ? (this._clearModel(!0), this._updateModel(0, this._terminal.rows - 1)) : this._updateModel(t, e), this._rectangleRenderer.value.renderBackgrounds(), this._glyphRenderer.value.render(this._model), (!this._cursorBlinkStateManager.value || this._cursorBlinkStateManager.value.isCursorVisible) && this._rectangleRenderer.value.renderCursor());
  }
  _updateCursorBlink() {
    this._coreService.decPrivateModes.cursorBlink ?? this._terminal.options.cursorBlink ? this._cursorBlinkStateManager.value = new B_(() => {
      this._requestRedrawCursor();
    }, this._coreBrowserService) : this._cursorBlinkStateManager.clear(), this._requestRedrawCursor();
  }
  _updateModel(t, e) {
    let i = this._core, s = this._workCell, r, n, o, a, l, h, c = 0, d = !0, u, g, f, b, E, T, A, P, w;
    t = va(t, i.rows - 1, 0), e = va(e, i.rows - 1, 0);
    let L = this._coreService.decPrivateModes.cursorStyle ?? i.options.cursorStyle ?? "block", D = this._terminal.buffer.active.baseY + this._terminal.buffer.active.cursorY, F = D - i.buffer.ydisp, V = Math.min(this._terminal.buffer.active.cursorX, i.cols - 1), ee = -1, he = this._coreService.isCursorInitialized && !this._coreService.isCursorHidden && (!this._cursorBlinkStateManager.value || this._cursorBlinkStateManager.value.isCursorVisible);
    this._model.cursor = void 0;
    let U = !1;
    for (n = t; n <= e; n++) for (o = n + i.buffer.ydisp, a = i.buffer.lines.get(o), this._model.lineLengths[n] = 0, f = D === o, c = 0, l = this._characterJoinerService.getJoinedCharacters(o), P = 0; P < i.cols; P++) {
      if (r = this._cellColorResolver.result.bg, a.loadCell(P, s), P === 0 && (r = this._cellColorResolver.result.bg), h = !1, d = P >= c, u = P, l.length > 0 && P === l[0][0] && d) {
        g = l.shift();
        let v = this._model.selection.isCellSelected(this._terminal, g[0], o);
        for (A = g[0] + 1; A < g[1]; A++) d && (d = v === this._model.selection.isCellSelected(this._terminal, A, o));
        d && (d = !f || V < g[0] || V >= g[1]), d ? (h = !0, s = new df(s, a.translateToString(!0, g[0], g[1]), g[1] - g[0]), u = g[1] - 1) : c = g[1];
      }
      if (b = s.getChars(), E = s.getCode(), A = (n * i.cols + P) * Hs, this._cellColorResolver.resolve(s, P, o, this.dimensions.device.cell.width), he && o === D && (P === V && (this._model.cursor = { x: V, y: F, width: s.getWidth(), style: this._coreBrowserService.isFocused ? L : i.options.cursorInactiveStyle, cursorWidth: i.options.cursorWidth, dpr: this._devicePixelRatio }, ee = V + s.getWidth() - 1), P >= V && P <= ee && (this._coreBrowserService.isFocused && L === "block" || this._coreBrowserService.isFocused === !1 && i.options.cursorInactiveStyle === "block") && (this._cellColorResolver.result.fg = 50331648 | this._themeService.colors.cursorAccent.rgba >> 8 & 16777215, this._cellColorResolver.result.bg = 50331648 | this._themeService.colors.cursor.rgba >> 8 & 16777215)), E !== 0 && (this._model.lineLengths[n] = P + 1), !(this._model.cells[A] === E && this._model.cells[A + Ds] === this._cellColorResolver.result.bg && this._model.cells[A + Ts] === this._cellColorResolver.result.fg && this._model.cells[A + wr] === this._cellColorResolver.result.ext) && (U = !0, b.length > 1 && (E |= W_), this._model.cells[A] = E, this._model.cells[A + Ds] = this._cellColorResolver.result.bg, this._model.cells[A + Ts] = this._cellColorResolver.result.fg, this._model.cells[A + wr] = this._cellColorResolver.result.ext, T = s.getWidth(), this._glyphRenderer.value.updateCell(P, n, E, this._cellColorResolver.result.bg, this._cellColorResolver.result.fg, this._cellColorResolver.result.ext, b, T, r), h)) {
        for (s = this._workCell, P++; P <= u; P++) w = (n * i.cols + P) * Hs, this._glyphRenderer.value.updateCell(P, n, 0, 0, 0, 0, Yu, 0, 0), this._model.cells[w] = 0, this._model.cells[w + Ds] = this._cellColorResolver.result.bg, this._model.cells[w + Ts] = this._cellColorResolver.result.fg, this._model.cells[w + wr] = this._cellColorResolver.result.ext;
        P--;
      }
    }
    U && this._rectangleRenderer.value.updateBackgrounds(this._model), this._rectangleRenderer.value.updateCursor(this._model);
  }
  _updateDimensions() {
    !this._charSizeService.width || !this._charSizeService.height || (this.dimensions.device.char.width = Math.floor(this._charSizeService.width * this._devicePixelRatio), this.dimensions.device.char.height = Math.ceil(this._charSizeService.height * this._devicePixelRatio), this.dimensions.device.cell.height = Math.floor(this.dimensions.device.char.height * this._optionsService.rawOptions.lineHeight), this.dimensions.device.char.top = this._optionsService.rawOptions.lineHeight === 1 ? 0 : Math.round((this.dimensions.device.cell.height - this.dimensions.device.char.height) / 2), this.dimensions.device.cell.width = this.dimensions.device.char.width + Math.round(this._optionsService.rawOptions.letterSpacing), this.dimensions.device.char.left = Math.floor(this._optionsService.rawOptions.letterSpacing / 2), this.dimensions.device.canvas.height = this._terminal.rows * this.dimensions.device.cell.height, this.dimensions.device.canvas.width = this._terminal.cols * this.dimensions.device.cell.width, this.dimensions.css.canvas.height = Math.round(this.dimensions.device.canvas.height / this._devicePixelRatio), this.dimensions.css.canvas.width = Math.round(this.dimensions.device.canvas.width / this._devicePixelRatio), this.dimensions.css.cell.height = this.dimensions.device.cell.height / this._devicePixelRatio, this.dimensions.css.cell.width = this.dimensions.device.cell.width / this._devicePixelRatio);
  }
  _setCanvasDevicePixelDimensions(t, e) {
    this._canvas.width === t && this._canvas.height === e || (this._canvas.width = t, this._canvas.height = e, this._requestRedrawViewport());
  }
  _requestRedrawViewport() {
    this._onRequestRedraw.fire({ start: 0, end: this._terminal.rows - 1 });
  }
  _requestRedrawCursor() {
    let t = this._terminal.buffer.active.cursorY;
    this._onRequestRedraw.fire({ start: t, end: t });
  }
}, df = class extends xi {
  constructor(t, e, i) {
    super(), this.content = 0, this.combinedData = "", this.fg = t.fg, this.bg = t.bg, this.combinedData = e, this._width = i;
  }
  isCombined() {
    return 2097152;
  }
  getWidth() {
    return this._width;
  }
  getChars() {
    return this.combinedData;
  }
  getCode() {
    return 2097151;
  }
  setFromCharData(t) {
    throw new Error("not implemented");
  }
  getAsCharData() {
    return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
  }
};
function va(t, e, i = 0) {
  return Math.max(Math.min(t, e), i);
}
var ma = "di$target", Sa = "di$dependencies", kr = /* @__PURE__ */ new Map();
function Bt(t) {
  if (kr.has(t)) return kr.get(t);
  let e = function(i, s, r) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    uf(e, i, r);
  };
  return e._id = t, kr.set(t, e), e;
}
function uf(t, e, i) {
  e[ma] === e ? e[Sa].push({ id: t, index: i }) : (e[Sa] = [{ id: t, index: i }], e[ma] = e);
}
Bt("BufferService");
Bt("CoreMouseService");
Bt("CoreService");
Bt("CharsetService");
Bt("InstantiationService");
Bt("LogService");
var _f = Bt("OptionsService");
Bt("OscLinkService");
Bt("UnicodeService");
Bt("DecorationService");
var ff = { trace: 0, debug: 1, info: 2, warn: 3, error: 4, off: 5 }, gf = "xterm.js: ", wa = class extends vt {
  constructor(t) {
    super(), this._optionsService = t, this._logLevel = 5, this._updateLogLevel(), this._register(this._optionsService.onSpecificOptionChange("logLevel", () => this._updateLogLevel()));
  }
  get logLevel() {
    return this._logLevel;
  }
  _updateLogLevel() {
    this._logLevel = ff[this._optionsService.rawOptions.logLevel];
  }
  _evalLazyOptionalParams(t) {
    for (let e = 0; e < t.length; e++) typeof t[e] == "function" && (t[e] = t[e]());
  }
  _log(t, e, i) {
    this._evalLazyOptionalParams(i), t.call(console, (this._optionsService.options.logger ? "" : gf) + e, ...i);
  }
  trace(t, ...e) {
    var i;
    this._logLevel <= 0 && this._log(((i = this._optionsService.options.logger) == null ? void 0 : i.trace.bind(this._optionsService.options.logger)) ?? console.log, t, e);
  }
  debug(t, ...e) {
    var i;
    this._logLevel <= 1 && this._log(((i = this._optionsService.options.logger) == null ? void 0 : i.debug.bind(this._optionsService.options.logger)) ?? console.log, t, e);
  }
  info(t, ...e) {
    var i;
    this._logLevel <= 2 && this._log(((i = this._optionsService.options.logger) == null ? void 0 : i.info.bind(this._optionsService.options.logger)) ?? console.info, t, e);
  }
  warn(t, ...e) {
    var i;
    this._logLevel <= 3 && this._log(((i = this._optionsService.options.logger) == null ? void 0 : i.warn.bind(this._optionsService.options.logger)) ?? console.warn, t, e);
  }
  error(t, ...e) {
    var i;
    this._logLevel <= 4 && this._log(((i = this._optionsService.options.logger) == null ? void 0 : i.error.bind(this._optionsService.options.logger)) ?? console.error, t, e);
  }
};
wa = Ou([Iu(0, _f)], wa);
var pf = class extends vt {
  constructor(t) {
    if (Bh && Vu() < 16) {
      let e = { antialias: !1, depth: !1, preserveDrawingBuffer: !0 };
      if (!document.createElement("canvas").getContext("webgl2", e)) throw new Error("Webgl2 is only supported on Safari 16 and above");
    }
    super(), this._preserveDrawingBuffer = t, this._onChangeTextureAtlas = this._register(new re()), this.onChangeTextureAtlas = this._onChangeTextureAtlas.event, this._onAddTextureAtlasCanvas = this._register(new re()), this.onAddTextureAtlasCanvas = this._onAddTextureAtlasCanvas.event, this._onRemoveTextureAtlasCanvas = this._register(new re()), this.onRemoveTextureAtlasCanvas = this._onRemoveTextureAtlasCanvas.event, this._onContextLoss = this._register(new re()), this.onContextLoss = this._onContextLoss.event;
  }
  activate(t) {
    let e = t._core;
    if (!t.element) {
      this._register(e.onWillOpen(() => this.activate(t)));
      return;
    }
    this._terminal = t;
    let i = e.coreService, s = e.optionsService, r = e, n = r._renderService, o = r._characterJoinerService, a = r._charSizeService, l = r._coreBrowserService, h = r._decorationService;
    r._logService;
    let c = r._themeService;
    this._renderer = this._register(new cf(t, o, a, l, i, h, s, c, this._preserveDrawingBuffer)), this._register(Ft.forward(this._renderer.onContextLoss, this._onContextLoss)), this._register(Ft.forward(this._renderer.onChangeTextureAtlas, this._onChangeTextureAtlas)), this._register(Ft.forward(this._renderer.onAddTextureAtlasCanvas, this._onAddTextureAtlasCanvas)), this._register(Ft.forward(this._renderer.onRemoveTextureAtlasCanvas, this._onRemoveTextureAtlasCanvas)), n.setRenderer(this._renderer), this._register(ze(() => {
      if (this._terminal._core._store._isDisposed) return;
      let d = this._terminal._core._renderService;
      d.setRenderer(this._terminal._core._createRenderer()), d.handleResize(t.cols, t.rows);
    }));
  }
  get textureAtlas() {
    var t;
    return (t = this._renderer) == null ? void 0 : t.textureAtlas;
  }
  clearTextureAtlas() {
    var t;
    (t = this._renderer) == null || t.clearTextureAtlas();
  }
};
/**
 * Copyright (c) 2014-2024 The xterm.js authors. All rights reserved.
 * @license MIT
 *
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * @license MIT
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 */
var vf = class {
  constructor(t, e, i, s = {}) {
    this._terminal = t, this._regex = e, this._handler = i, this._options = s;
  }
  provideLinks(t, e) {
    let i = Sf.computeLink(t, this._regex, this._terminal, this._handler);
    e(this._addCallbacks(i));
  }
  _addCallbacks(t) {
    return t.map((e) => (e.leave = this._options.leave, e.hover = (i, s) => {
      if (this._options.hover) {
        let { range: r } = e;
        this._options.hover(i, s, r);
      }
    }, e));
  }
};
function mf(t) {
  try {
    let e = new URL(t), i = e.password && e.username ? `${e.protocol}//${e.username}:${e.password}@${e.host}` : e.username ? `${e.protocol}//${e.username}@${e.host}` : `${e.protocol}//${e.host}`;
    return t.toLocaleLowerCase().startsWith(i.toLocaleLowerCase());
  } catch {
    return !1;
  }
}
var Sf = class Ps {
  static computeLink(e, i, s, r) {
    let n = new RegExp(i.source, (i.flags || "") + "g"), [o, a] = Ps._getWindowedLineStrings(e - 1, s), l = o.join(""), h, c = [];
    for (; h = n.exec(l); ) {
      let d = h[0];
      if (!mf(d)) continue;
      let [u, g] = Ps._mapStrIdx(s, a, 0, h.index), [f, b] = Ps._mapStrIdx(s, u, g, d.length);
      if (u === -1 || g === -1 || f === -1 || b === -1) continue;
      let E = { start: { x: g + 1, y: u + 1 }, end: { x: b, y: f + 1 } };
      c.push({ range: E, text: d, activate: r });
    }
    return c;
  }
  static _getWindowedLineStrings(e, i) {
    let s, r = e, n = e, o = 0, a = "", l = [];
    if (s = i.buffer.active.getLine(e)) {
      let h = s.translateToString(!0);
      if (s.isWrapped && h[0] !== " ") {
        for (o = 0; (s = i.buffer.active.getLine(--r)) && o < 2048 && (a = s.translateToString(!0), o += a.length, l.push(a), !(!s.isWrapped || a.indexOf(" ") !== -1)); ) ;
        l.reverse();
      }
      for (l.push(h), o = 0; (s = i.buffer.active.getLine(++n)) && s.isWrapped && o < 2048 && (a = s.translateToString(!0), o += a.length, l.push(a), a.indexOf(" ") === -1); ) ;
    }
    return [l, r];
  }
  static _mapStrIdx(e, i, s, r) {
    let n = e.buffer.active, o = n.getNullCell(), a = s;
    for (; r; ) {
      let l = n.getLine(i);
      if (!l) return [-1, -1];
      for (let h = a; h < l.length; ++h) {
        l.getCell(h, o);
        let c = o.getChars();
        if (o.getWidth() && (r -= c.length || 1, h === l.length - 1 && c === "")) {
          let d = n.getLine(i + 1);
          d && d.isWrapped && (d.getCell(0, o), o.getWidth() === 2 && (r += 1));
        }
        if (r < 0) return [i, h];
      }
      i++, a = 0;
    }
    return [i, a];
  }
}, wf = /(https?|HTTPS?):[/]{2}[^\s"'!*(){}|\\\^<>`]*[^\s"':,.!?{}|\\\^~\[\]`()<>]/;
function Cf(t, e) {
  let i = window.open();
  if (i) {
    try {
      i.opener = null;
    } catch {
    }
    i.location.href = e;
  } else console.warn("Opening link blocked as opener could not be cleared");
}
var bf = class {
  constructor(t = Cf, e = {}) {
    this._handler = t, this._options = e;
  }
  activate(t) {
    this._terminal = t;
    let e = this._options, i = e.urlRegex || wf;
    this._linkProvider = this._terminal.registerLinkProvider(new vf(this._terminal, i, this._handler, e));
  }
  dispose() {
    var t;
    (t = this._linkProvider) == null || t.dispose();
  }
};
/**
 * Copyright (c) 2014-2024 The xterm.js authors. All rights reserved.
 * @license MIT
 *
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * @license MIT
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 */
var yf = class {
  constructor() {
    this.listeners = [], this.unexpectedErrorHandler = function(t) {
      setTimeout(() => {
        throw t.stack ? Ca.isErrorNoTelemetry(t) ? new Ca(t.message + `

` + t.stack) : new Error(t.message + `

` + t.stack) : t;
      }, 0);
    };
  }
  addListener(t) {
    return this.listeners.push(t), () => {
      this._removeListener(t);
    };
  }
  emit(t) {
    this.listeners.forEach((e) => {
      e(t);
    });
  }
  _removeListener(t) {
    this.listeners.splice(this.listeners.indexOf(t), 1);
  }
  setUnexpectedErrorHandler(t) {
    this.unexpectedErrorHandler = t;
  }
  getUnexpectedErrorHandler() {
    return this.unexpectedErrorHandler;
  }
  onUnexpectedError(t) {
    this.unexpectedErrorHandler(t), this.emit(t);
  }
  onUnexpectedExternalError(t) {
    this.unexpectedErrorHandler(t);
  }
}, xf = new yf();
function Lr(t) {
  kf(t) || xf.onUnexpectedError(t);
}
var wn = "Canceled";
function kf(t) {
  return t instanceof Lf ? !0 : t instanceof Error && t.name === wn && t.message === wn;
}
var Lf = class extends Error {
  constructor() {
    super(wn), this.name = this.message;
  }
}, Ca = class Cn extends Error {
  constructor(e) {
    super(e), this.name = "CodeExpectedError";
  }
  static fromError(e) {
    if (e instanceof Cn) return e;
    let i = new Cn();
    return i.message = e.message, i.stack = e.stack, i;
  }
  static isErrorNoTelemetry(e) {
    return e.name === "CodeExpectedError";
  }
}, Ef;
((t) => {
  function e(n) {
    return n < 0;
  }
  t.isLessThan = e;
  function i(n) {
    return n <= 0;
  }
  t.isLessThanOrEqual = i;
  function s(n) {
    return n > 0;
  }
  t.isGreaterThan = s;
  function r(n) {
    return n === 0;
  }
  t.isNeitherLessOrGreaterThan = r, t.greaterThan = 1, t.lessThan = -1, t.neitherLessOrGreaterThan = 0;
})(Ef || (Ef = {}));
function Mf(t, e) {
  let i = this, s = !1, r;
  return function() {
    return s || (s = !0, e || (r = t.apply(i, arguments))), r;
  };
}
var Zh;
((t) => {
  function e(w) {
    return w && typeof w == "object" && typeof w[Symbol.iterator] == "function";
  }
  t.is = e;
  let i = Object.freeze([]);
  function s() {
    return i;
  }
  t.empty = s;
  function* r(w) {
    yield w;
  }
  t.single = r;
  function n(w) {
    return e(w) ? w : r(w);
  }
  t.wrap = n;
  function o(w) {
    return w || i;
  }
  t.from = o;
  function* a(w) {
    for (let L = w.length - 1; L >= 0; L--) yield w[L];
  }
  t.reverse = a;
  function l(w) {
    return !w || w[Symbol.iterator]().next().done === !0;
  }
  t.isEmpty = l;
  function h(w) {
    return w[Symbol.iterator]().next().value;
  }
  t.first = h;
  function c(w, L) {
    let D = 0;
    for (let F of w) if (L(F, D++)) return !0;
    return !1;
  }
  t.some = c;
  function d(w, L) {
    for (let D of w) if (L(D)) return D;
  }
  t.find = d;
  function* u(w, L) {
    for (let D of w) L(D) && (yield D);
  }
  t.filter = u;
  function* g(w, L) {
    let D = 0;
    for (let F of w) yield L(F, D++);
  }
  t.map = g;
  function* f(w, L) {
    let D = 0;
    for (let F of w) yield* L(F, D++);
  }
  t.flatMap = f;
  function* b(...w) {
    for (let L of w) yield* L;
  }
  t.concat = b;
  function E(w, L, D) {
    let F = D;
    for (let V of w) F = L(F, V);
    return F;
  }
  t.reduce = E;
  function* T(w, L, D = w.length) {
    for (L < 0 && (L += w.length), D < 0 ? D += w.length : D > w.length && (D = w.length); L < D; L++) yield w[L];
  }
  t.slice = T;
  function A(w, L = Number.POSITIVE_INFINITY) {
    let D = [];
    if (L === 0) return [D, w];
    let F = w[Symbol.iterator]();
    for (let V = 0; V < L; V++) {
      let ee = F.next();
      if (ee.done) return [D, t.empty()];
      D.push(ee.value);
    }
    return [D, { [Symbol.iterator]() {
      return F;
    } }];
  }
  t.consume = A;
  async function P(w) {
    let L = [];
    for await (let D of w) L.push(D);
    return Promise.resolve(L);
  }
  t.asyncToArray = P;
})(Zh || (Zh = {}));
function ts(t) {
  if (Zh.is(t)) {
    let e = [];
    for (let i of t) if (i) try {
      i.dispose();
    } catch (s) {
      e.push(s);
    }
    if (e.length === 1) throw e[0];
    if (e.length > 1) throw new AggregateError(e, "Encountered errors while disposing of store");
    return Array.isArray(t) ? [] : t;
  } else if (t) return t.dispose(), t;
}
function Jh(...t) {
  return Ti(() => ts(t));
}
function Ti(t) {
  return { dispose: Mf(() => {
    t();
  }) };
}
var Qh = class el {
  constructor() {
    this._toDispose = /* @__PURE__ */ new Set(), this._isDisposed = !1;
  }
  dispose() {
    this._isDisposed || (this._isDisposed = !0, this.clear());
  }
  get isDisposed() {
    return this._isDisposed;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      ts(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(e) {
    if (!e) return e;
    if (e === this) throw new Error("Cannot register a disposable on itself!");
    return this._isDisposed ? el.DISABLE_DISPOSED_WARNING || console.warn(new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!").stack) : this._toDispose.add(e), e;
  }
  delete(e) {
    if (e) {
      if (e === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(e), e.dispose();
    }
  }
  deleteAndLeak(e) {
    e && this._toDispose.has(e) && (this._toDispose.delete(e), void 0);
  }
};
Qh.DISABLE_DISPOSED_WARNING = !1;
var $n = Qh, Jt = class {
  constructor() {
    this._store = new $n(), this._store;
  }
  dispose() {
    this._store.dispose();
  }
  _register(t) {
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    return this._store.add(t);
  }
};
Jt.None = Object.freeze({ dispose() {
} });
var Us = class {
  constructor() {
    this._isDisposed = !1;
  }
  get value() {
    return this._isDisposed ? void 0 : this._value;
  }
  set value(t) {
    var e;
    this._isDisposed || t === this._value || ((e = this._value) == null || e.dispose(), this._value = t);
  }
  clear() {
    this.value = void 0;
  }
  dispose() {
    var t;
    this._isDisposed = !0, (t = this._value) == null || t.dispose(), this._value = void 0;
  }
  clearAndLeak() {
    let t = this._value;
    return this._value = void 0, t;
  }
}, Rf = globalThis.performance && typeof globalThis.performance.now == "function", Bf = class tl {
  static create(e) {
    return new tl(e);
  }
  constructor(e) {
    this._now = Rf && e === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
  }
  stop() {
    this._stopTime = this._now();
  }
  reset() {
    this._startTime = this._now(), this._stopTime = -1;
  }
  elapsed() {
    return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
  }
}, Fn;
((t) => {
  t.None = () => Jt.None;
  function e(v, _) {
    return d(v, () => {
    }, 0, void 0, !0, void 0, _);
  }
  t.defer = e;
  function i(v) {
    return (_, p = null, m) => {
      let S = !1, C;
      return C = v((x) => {
        if (!S) return C ? C.dispose() : S = !0, _.call(p, x);
      }, null, m), S && C.dispose(), C;
    };
  }
  t.once = i;
  function s(v, _, p) {
    return h((m, S = null, C) => v((x) => m.call(S, _(x)), null, C), p);
  }
  t.map = s;
  function r(v, _, p) {
    return h((m, S = null, C) => v((x) => {
      _(x), m.call(S, x);
    }, null, C), p);
  }
  t.forEach = r;
  function n(v, _, p) {
    return h((m, S = null, C) => v((x) => _(x) && m.call(S, x), null, C), p);
  }
  t.filter = n;
  function o(v) {
    return v;
  }
  t.signal = o;
  function a(...v) {
    return (_, p = null, m) => {
      let S = Jh(...v.map((C) => C((x) => _.call(p, x))));
      return c(S, m);
    };
  }
  t.any = a;
  function l(v, _, p, m) {
    let S = p;
    return s(v, (C) => (S = _(S, C), S), m);
  }
  t.reduce = l;
  function h(v, _) {
    let p, m = { onWillAddFirstListener() {
      p = v(S.fire, S);
    }, onDidRemoveLastListener() {
      p == null || p.dispose();
    } }, S = new xt(m);
    return _ == null || _.add(S), S.event;
  }
  function c(v, _) {
    return _ instanceof Array ? _.push(v) : _ && _.add(v), v;
  }
  function d(v, _, p = 100, m = !1, S = !1, C, x) {
    let y, B, W, X = 0, z, ge = { leakWarningThreshold: C, onWillAddFirstListener() {
      y = v((le) => {
        X++, B = _(B, le), m && !W && (Y.fire(B), B = void 0), z = () => {
          let j = B;
          B = void 0, W = void 0, (!m || X > 1) && Y.fire(j), X = 0;
        }, typeof p == "number" ? (clearTimeout(W), W = setTimeout(z, p)) : W === void 0 && (W = 0, queueMicrotask(z));
      });
    }, onWillRemoveListener() {
      S && X > 0 && (z == null || z());
    }, onDidRemoveLastListener() {
      z = void 0, y.dispose();
    } }, Y = new xt(ge);
    return x == null || x.add(Y), Y.event;
  }
  t.debounce = d;
  function u(v, _ = 0, p) {
    return t.debounce(v, (m, S) => m ? (m.push(S), m) : [S], _, void 0, !0, void 0, p);
  }
  t.accumulate = u;
  function g(v, _ = (m, S) => m === S, p) {
    let m = !0, S;
    return n(v, (C) => {
      let x = m || !_(C, S);
      return m = !1, S = C, x;
    }, p);
  }
  t.latch = g;
  function f(v, _, p) {
    return [t.filter(v, _, p), t.filter(v, (m) => !_(m), p)];
  }
  t.split = f;
  function b(v, _ = !1, p = [], m) {
    let S = p.slice(), C = v((B) => {
      S ? S.push(B) : y.fire(B);
    });
    m && m.add(C);
    let x = () => {
      S == null || S.forEach((B) => y.fire(B)), S = null;
    }, y = new xt({ onWillAddFirstListener() {
      C || (C = v((B) => y.fire(B)), m && m.add(C));
    }, onDidAddFirstListener() {
      S && (_ ? setTimeout(x) : x());
    }, onDidRemoveLastListener() {
      C && C.dispose(), C = null;
    } });
    return m && m.add(y), y.event;
  }
  t.buffer = b;
  function E(v, _) {
    return (p, m, S) => {
      let C = _(new A());
      return v(function(x) {
        let y = C.evaluate(x);
        y !== T && p.call(m, y);
      }, void 0, S);
    };
  }
  t.chain = E;
  let T = Symbol("HaltChainable");
  class A {
    constructor() {
      this.steps = [];
    }
    map(_) {
      return this.steps.push(_), this;
    }
    forEach(_) {
      return this.steps.push((p) => (_(p), p)), this;
    }
    filter(_) {
      return this.steps.push((p) => _(p) ? p : T), this;
    }
    reduce(_, p) {
      let m = p;
      return this.steps.push((S) => (m = _(m, S), m)), this;
    }
    latch(_ = (p, m) => p === m) {
      let p = !0, m;
      return this.steps.push((S) => {
        let C = p || !_(S, m);
        return p = !1, m = S, C ? S : T;
      }), this;
    }
    evaluate(_) {
      for (let p of this.steps) if (_ = p(_), _ === T) break;
      return _;
    }
  }
  function P(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.on(_, m), C = () => v.removeListener(_, m), x = new xt({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromNodeEventEmitter = P;
  function w(v, _, p = (m) => m) {
    let m = (...y) => x.fire(p(...y)), S = () => v.addEventListener(_, m), C = () => v.removeEventListener(_, m), x = new xt({ onWillAddFirstListener: S, onDidRemoveLastListener: C });
    return x.event;
  }
  t.fromDOMEventEmitter = w;
  function L(v) {
    return new Promise((_) => i(v)(_));
  }
  t.toPromise = L;
  function D(v) {
    let _ = new xt();
    return v.then((p) => {
      _.fire(p);
    }, () => {
      _.fire(void 0);
    }).finally(() => {
      _.dispose();
    }), _.event;
  }
  t.fromPromise = D;
  function F(v, _) {
    return v((p) => _.fire(p));
  }
  t.forward = F;
  function V(v, _, p) {
    return _(p), v((m) => _(m));
  }
  t.runAndSubscribe = V;
  class ee {
    constructor(_, p) {
      this._observable = _, this._counter = 0, this._hasChanged = !1;
      let m = { onWillAddFirstListener: () => {
        _.addObserver(this);
      }, onDidRemoveLastListener: () => {
        _.removeObserver(this);
      } };
      this.emitter = new xt(m), p && p.add(this.emitter);
    }
    beginUpdate(_) {
      this._counter++;
    }
    handlePossibleChange(_) {
    }
    handleChange(_, p) {
      this._hasChanged = !0;
    }
    endUpdate(_) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function he(v, _) {
    return new ee(v, _).emitter.event;
  }
  t.fromObservable = he;
  function U(v) {
    return (_, p, m) => {
      let S = 0, C = !1, x = { beginUpdate() {
        S++;
      }, endUpdate() {
        S--, S === 0 && (v.reportChanges(), C && (C = !1, _.call(p)));
      }, handlePossibleChange() {
      }, handleChange() {
        C = !0;
      } };
      v.addObserver(x), v.reportChanges();
      let y = { dispose() {
        v.removeObserver(x);
      } };
      return m instanceof $n ? m.add(y) : Array.isArray(m) && m.push(y), y;
    };
  }
  t.fromObservableLight = U;
})(Fn || (Fn = {}));
var bn = class yn {
  constructor(e) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${yn._idPool++}`, yn.all.add(this);
  }
  start(e) {
    this._stopWatch = new Bf(), this.listenerCount = e;
  }
  stop() {
    if (this._stopWatch) {
      let e = this._stopWatch.elapsed();
      this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
bn.all = /* @__PURE__ */ new Set(), bn._idPool = 0;
var Df = bn, Tf = -1, il = class sl {
  constructor(e, i, s = (sl._idPool++).toString(16).padStart(3, "0")) {
    this._errorHandler = e, this.threshold = i, this.name = s, this._warnCountdown = 0;
  }
  dispose() {
    var e;
    (e = this._stacks) == null || e.clear();
  }
  check(e, i) {
    let s = this.threshold;
    if (s <= 0 || i < s) return;
    this._stacks || (this._stacks = /* @__PURE__ */ new Map());
    let r = this._stacks.get(e.value) || 0;
    if (this._stacks.set(e.value, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
      this._warnCountdown = s * 0.5;
      let [n, o] = this.getMostFrequentStack(), a = `[${this.name}] potential listener LEAK detected, having ${i} listeners already. MOST frequent listener (${o}):`;
      console.warn(a), console.warn(n);
      let l = new Of(a, n);
      this._errorHandler(l);
    }
    return () => {
      let n = this._stacks.get(e.value) || 0;
      this._stacks.set(e.value, n - 1);
    };
  }
  getMostFrequentStack() {
    if (!this._stacks) return;
    let e, i = 0;
    for (let [s, r] of this._stacks) (!e || i < r) && (e = [s, r], i = r);
    return e;
  }
};
il._idPool = 1;
var Af = il, Pf = class rl {
  constructor(e) {
    this.value = e;
  }
  static create() {
    let e = new Error();
    return new rl(e.stack ?? "");
  }
  print() {
    console.warn(this.value.split(`
`).slice(2).join(`
`));
  }
}, Of = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerLeakError", this.stack = e;
  }
}, If = class extends Error {
  constructor(t, e) {
    super(t), this.name = "ListenerRefusalError", this.stack = e;
  }
}, $f = 0, Er = class {
  constructor(t) {
    this.value = t, this.id = $f++;
  }
}, Ff = 2, Nf, xt = class {
  constructor(t) {
    var e, i, s, r;
    this._size = 0, this._options = t, this._leakageMon = (e = this._options) != null && e.leakWarningThreshold ? new Af((t == null ? void 0 : t.onListenerError) ?? Lr, ((i = this._options) == null ? void 0 : i.leakWarningThreshold) ?? Tf) : void 0, this._perfMon = (s = this._options) != null && s._profName ? new Df(this._options._profName) : void 0, this._deliveryQueue = (r = this._options) == null ? void 0 : r.deliveryQueue;
  }
  dispose() {
    var t, e, i, s;
    this._disposed || (this._disposed = !0, ((t = this._deliveryQueue) == null ? void 0 : t.current) === this && this._deliveryQueue.reset(), this._listeners && (this._listeners = void 0, this._size = 0), (i = (e = this._options) == null ? void 0 : e.onDidRemoveLastListener) == null || i.call(e), (s = this._leakageMon) == null || s.dispose());
  }
  get event() {
    return this._event ?? (this._event = (t, e, i) => {
      var o, a, l, h, c;
      if (this._leakageMon && this._size > this._leakageMon.threshold ** 2) {
        let d = `[${this._leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this._leakageMon.threshold})`;
        console.warn(d);
        let u = this._leakageMon.getMostFrequentStack() ?? ["UNKNOWN stack", -1], g = new If(`${d}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0]);
        return (((o = this._options) == null ? void 0 : o.onListenerError) || Lr)(g), Jt.None;
      }
      if (this._disposed) return Jt.None;
      e && (t = t.bind(e));
      let s = new Er(t), r;
      this._leakageMon && this._size >= Math.ceil(this._leakageMon.threshold * 0.2) && (s.stack = Pf.create(), r = this._leakageMon.check(s.stack, this._size + 1)), this._listeners ? this._listeners instanceof Er ? (this._deliveryQueue ?? (this._deliveryQueue = new Wf()), this._listeners = [this._listeners, s]) : this._listeners.push(s) : ((l = (a = this._options) == null ? void 0 : a.onWillAddFirstListener) == null || l.call(a, this), this._listeners = s, (c = (h = this._options) == null ? void 0 : h.onDidAddFirstListener) == null || c.call(h, this)), this._size++;
      let n = Ti(() => {
        r == null || r(), this._removeListener(s);
      });
      return i instanceof $n ? i.add(n) : Array.isArray(i) && i.push(n), n;
    }), this._event;
  }
  _removeListener(t) {
    var r, n, o, a;
    if ((n = (r = this._options) == null ? void 0 : r.onWillRemoveListener) == null || n.call(r, this), !this._listeners) return;
    if (this._size === 1) {
      this._listeners = void 0, (a = (o = this._options) == null ? void 0 : o.onDidRemoveLastListener) == null || a.call(o, this), this._size = 0;
      return;
    }
    let e = this._listeners, i = e.indexOf(t);
    if (i === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
    this._size--, e[i] = void 0;
    let s = this._deliveryQueue.current === this;
    if (this._size * Ff <= e.length) {
      let l = 0;
      for (let h = 0; h < e.length; h++) e[h] ? e[l++] = e[h] : s && (this._deliveryQueue.end--, l < this._deliveryQueue.i && this._deliveryQueue.i--);
      e.length = l;
    }
  }
  _deliver(t, e) {
    var s;
    if (!t) return;
    let i = ((s = this._options) == null ? void 0 : s.onListenerError) || Lr;
    if (!i) {
      t.value(e);
      return;
    }
    try {
      t.value(e);
    } catch (r) {
      i(r);
    }
  }
  _deliverQueue(t) {
    let e = t.current._listeners;
    for (; t.i < t.end; ) this._deliver(e[t.i++], t.value);
    t.reset();
  }
  fire(t) {
    var e, i, s, r;
    if ((e = this._deliveryQueue) != null && e.current && (this._deliverQueue(this._deliveryQueue), (i = this._perfMon) == null || i.stop()), (s = this._perfMon) == null || s.start(this._size), this._listeners) if (this._listeners instanceof Er) this._deliver(this._listeners, t);
    else {
      let n = this._deliveryQueue;
      n.enqueue(this, t, this._listeners.length), this._deliverQueue(n);
    }
    (r = this._perfMon) == null || r.stop();
  }
  hasListeners() {
    return this._size > 0;
  }
}, Wf = class {
  constructor() {
    this.i = -1, this.end = 0;
  }
  enqueue(t, e, i) {
    this.i = 0, this.end = i, this.current = t, this.value = e;
  }
  reset() {
    this.i = this.end, this.current = void 0, this.value = void 0;
  }
}, nl = Object.freeze(function(t, e) {
  let i = setTimeout(t.bind(e), 0);
  return { dispose() {
    clearTimeout(i);
  } };
}), zf;
((t) => {
  function e(i) {
    return i === t.None || i === t.Cancelled || i instanceof Hf ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  t.isCancellationToken = e, t.None = Object.freeze({ isCancellationRequested: !1, onCancellationRequested: Fn.None }), t.Cancelled = Object.freeze({ isCancellationRequested: !0, onCancellationRequested: nl });
})(zf || (zf = {}));
var Hf = class {
  constructor() {
    this._isCancelled = !1, this._emitter = null;
  }
  cancel() {
    this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
  }
  get isCancellationRequested() {
    return this._isCancelled;
  }
  get onCancellationRequested() {
    return this._isCancelled ? nl : (this._emitter || (this._emitter = new xt()), this._emitter.event);
  }
  dispose() {
    this._emitter && (this._emitter.dispose(), this._emitter = null);
  }
}, Li = "en", Mr = !1, xs, Os = Li, ba = Li, Uf, pt, hi = globalThis, Fe, Ta;
typeof hi.vscode < "u" && typeof hi.vscode.process < "u" ? Fe = hi.vscode.process : typeof process < "u" && typeof ((Ta = process == null ? void 0 : process.versions) == null ? void 0 : Ta.node) == "string" && (Fe = process);
var Aa, qf = typeof ((Aa = Fe == null ? void 0 : Fe.versions) == null ? void 0 : Aa.electron) == "string", Kf = qf && (Fe == null ? void 0 : Fe.type) === "renderer", Pa;
if (typeof Fe == "object") {
  Fe.platform, Fe.platform, Mr = Fe.platform === "linux", Mr && Fe.env.SNAP && Fe.env.SNAP_REVISION, Fe.env.CI || Fe.env.BUILD_ARTIFACTSTAGINGDIRECTORY, xs = Li, Os = Li;
  let t = Fe.env.VSCODE_NLS_CONFIG;
  if (t) try {
    let e = JSON.parse(t);
    xs = e.userLocale, ba = e.osLocale, Os = e.resolvedLanguage || Li, Uf = (Pa = e.languagePack) == null ? void 0 : Pa.translationsConfigFile;
  } catch {
  }
} else typeof navigator == "object" && !Kf ? (pt = navigator.userAgent, pt.indexOf("Windows") >= 0, pt.indexOf("Macintosh") >= 0, (pt.indexOf("Macintosh") >= 0 || pt.indexOf("iPad") >= 0 || pt.indexOf("iPhone") >= 0) && navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Mr = pt.indexOf("Linux") >= 0, (pt == null ? void 0 : pt.indexOf("Mobi")) >= 0, Os = globalThis._VSCODE_NLS_LANGUAGE || Li, xs = navigator.language.toLowerCase(), ba = xs) : console.error("Unable to resolve platform.");
var Rt = pt, Vt = Os, Vf;
((t) => {
  function e() {
    return Vt;
  }
  t.value = e;
  function i() {
    return Vt.length === 2 ? Vt === "en" : Vt.length >= 3 ? Vt[0] === "e" && Vt[1] === "n" && Vt[2] === "-" : !1;
  }
  t.isDefaultVariant = i;
  function s() {
    return Vt === "en";
  }
  t.isDefault = s;
})(Vf || (Vf = {}));
var Yf = typeof hi.postMessage == "function" && !hi.importScripts;
(() => {
  if (Yf) {
    let t = [];
    hi.addEventListener("message", (i) => {
      if (i.data && i.data.vscodeScheduleAsyncWork) for (let s = 0, r = t.length; s < r; s++) {
        let n = t[s];
        if (n.id === i.data.vscodeScheduleAsyncWork) {
          t.splice(s, 1), n.callback();
          return;
        }
      }
    });
    let e = 0;
    return (i) => {
      let s = ++e;
      t.push({ id: s, callback: i }), hi.postMessage({ vscodeScheduleAsyncWork: s }, "*");
    };
  }
  return (t) => setTimeout(t);
})();
var Gf = !!(Rt && Rt.indexOf("Chrome") >= 0);
Rt && Rt.indexOf("Firefox") >= 0;
!Gf && Rt && Rt.indexOf("Safari") >= 0;
Rt && Rt.indexOf("Edg/") >= 0;
Rt && Rt.indexOf("Android") >= 0;
function ol(t, e = 0, i) {
  let s = setTimeout(() => {
    t();
  }, e);
  return Ti(() => {
    clearTimeout(s);
  });
}
var jf;
((t) => {
  async function e(s) {
    let r, n = await Promise.all(s.map((o) => o.then((a) => a, (a) => {
      r || (r = a);
    })));
    if (typeof r < "u") throw r;
    return n;
  }
  t.settled = e;
  function i(s) {
    return new Promise(async (r, n) => {
      try {
        await s(r, n);
      } catch (o) {
        n(o);
      }
    });
  }
  t.withAsyncBody = i;
})(jf || (jf = {}));
var ya = class ct {
  static fromArray(e) {
    return new ct((i) => {
      i.emitMany(e);
    });
  }
  static fromPromise(e) {
    return new ct(async (i) => {
      i.emitMany(await e);
    });
  }
  static fromPromises(e) {
    return new ct(async (i) => {
      await Promise.all(e.map(async (s) => i.emitOne(await s)));
    });
  }
  static merge(e) {
    return new ct(async (i) => {
      await Promise.all(e.map(async (s) => {
        for await (let r of s) i.emitOne(r);
      }));
    });
  }
  constructor(e, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new xt(), queueMicrotask(async () => {
      let s = { emitOne: (r) => this.emitOne(r), emitMany: (r) => this.emitMany(r), reject: (r) => this.reject(r) };
      try {
        await Promise.resolve(e(s)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let e = 0;
    return { next: async () => {
      do {
        if (this._state === 2) throw this._error;
        if (e < this._results.length) return { done: !1, value: this._results[e++] };
        if (this._state === 1) return { done: !0, value: void 0 };
        await Fn.toPromise(this._onStateChanged.event);
      } while (!0);
    }, return: async () => {
      var i;
      return (i = this._onReturn) == null || i.call(this), { done: !0, value: void 0 };
    } };
  }
  static map(e, i) {
    return new ct(async (s) => {
      for await (let r of e) s.emitOne(i(r));
    });
  }
  map(e) {
    return ct.map(this, e);
  }
  static filter(e, i) {
    return new ct(async (s) => {
      for await (let r of e) i(r) && s.emitOne(r);
    });
  }
  filter(e) {
    return ct.filter(this, e);
  }
  static coalesce(e) {
    return ct.filter(e, (i) => !!i);
  }
  coalesce() {
    return ct.coalesce(this);
  }
  static async toPromise(e) {
    let i = [];
    for await (let s of e) i.push(s);
    return i;
  }
  toPromise() {
    return ct.toPromise(this);
  }
  emitOne(e) {
    this._state === 0 && (this._results.push(e), this._onStateChanged.fire());
  }
  emitMany(e) {
    this._state === 0 && (this._results = this._results.concat(e), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(e) {
    this._state === 0 && (this._state = 2, this._error = e, this._onStateChanged.fire());
  }
};
ya.EMPTY = ya.fromArray([]);
var Xf = class extends Jt {
  constructor(t) {
    super(), this._terminal = t, this._linesCacheTimeout = this._register(new Us()), this._linesCacheDisposables = this._register(new Us()), this._register(Ti(() => this._destroyLinesCache()));
  }
  initLinesCache() {
    this._linesCache || (this._linesCache = new Array(this._terminal.buffer.active.length), this._linesCacheDisposables.value = Jh(this._terminal.onLineFeed(() => this._destroyLinesCache()), this._terminal.onCursorMove(() => this._destroyLinesCache()), this._terminal.onResize(() => this._destroyLinesCache()))), this._linesCacheTimeout.value = ol(() => this._destroyLinesCache(), 15e3);
  }
  _destroyLinesCache() {
    this._linesCache = void 0, this._linesCacheDisposables.clear(), this._linesCacheTimeout.clear();
  }
  getLineFromCache(t) {
    var e;
    return (e = this._linesCache) == null ? void 0 : e[t];
  }
  setLineInCache(t, e) {
    this._linesCache && (this._linesCache[t] = e);
  }
  translateBufferLineToStringWithWrap(t, e) {
    var n;
    let i = [], s = [0], r = this._terminal.buffer.active.getLine(t);
    for (; r; ) {
      let o = this._terminal.buffer.active.getLine(t + 1), a = o ? o.isWrapped : !1, l = r.translateToString(!a && e);
      if (a && o) {
        let h = r.getCell(r.length - 1);
        h && h.getCode() === 0 && h.getWidth() === 1 && ((n = o.getCell(0)) == null ? void 0 : n.getWidth()) === 2 && (l = l.slice(0, -1));
      }
      if (i.push(l), a) s.push(s[s.length - 1] + l.length);
      else break;
      t++, r = o;
    }
    return [i.join(""), s];
  }
}, Zf = class {
  get cachedSearchTerm() {
    return this._cachedSearchTerm;
  }
  set cachedSearchTerm(t) {
    this._cachedSearchTerm = t;
  }
  get lastSearchOptions() {
    return this._lastSearchOptions;
  }
  set lastSearchOptions(t) {
    this._lastSearchOptions = t;
  }
  isValidSearchTerm(t) {
    return !!(t && t.length > 0);
  }
  didOptionsChange(t) {
    return this._lastSearchOptions ? t ? this._lastSearchOptions.caseSensitive !== t.caseSensitive || this._lastSearchOptions.regex !== t.regex || this._lastSearchOptions.wholeWord !== t.wholeWord : !1 : !0;
  }
  shouldUpdateHighlighting(t, e) {
    return e != null && e.decorations ? this._cachedSearchTerm === void 0 || t !== this._cachedSearchTerm || this.didOptionsChange(e) : !1;
  }
  clearCachedTerm() {
    this._cachedSearchTerm = void 0;
  }
  reset() {
    this._cachedSearchTerm = void 0, this._lastSearchOptions = void 0;
  }
}, Jf = class {
  constructor(t, e) {
    this._terminal = t, this._lineCache = e;
  }
  find(t, e, i, s) {
    if (!t || t.length === 0) {
      this._terminal.clearSelection();
      return;
    }
    if (i > this._terminal.cols) throw new Error(`Invalid col: ${i} to search in terminal of ${this._terminal.cols} cols`);
    this._lineCache.initLinesCache();
    let r = { startRow: e, startCol: i }, n = this._findInLine(t, r, s);
    if (!n) for (let o = e + 1; o < this._terminal.buffer.active.baseY + this._terminal.rows && (r.startRow = o, r.startCol = 0, n = this._findInLine(t, r, s), !n); o++) ;
    return n;
  }
  findNextWithSelection(t, e, i) {
    if (!t || t.length === 0) {
      this._terminal.clearSelection();
      return;
    }
    let s = this._terminal.getSelectionPosition();
    this._terminal.clearSelection();
    let r = 0, n = 0;
    s && (i === t ? (r = s.end.x, n = s.end.y) : (r = s.start.x, n = s.start.y)), this._lineCache.initLinesCache();
    let o = { startRow: n, startCol: r }, a = this._findInLine(t, o, e);
    if (!a) for (let l = n + 1; l < this._terminal.buffer.active.baseY + this._terminal.rows && (o.startRow = l, o.startCol = 0, a = this._findInLine(t, o, e), !a); l++) ;
    if (!a && n !== 0) for (let l = 0; l < n && (o.startRow = l, o.startCol = 0, a = this._findInLine(t, o, e), !a); l++) ;
    return !a && s && (o.startRow = s.start.y, o.startCol = 0, a = this._findInLine(t, o, e)), a;
  }
  findPreviousWithSelection(t, e, i) {
    if (!t || t.length === 0) {
      this._terminal.clearSelection();
      return;
    }
    let s = this._terminal.getSelectionPosition();
    this._terminal.clearSelection();
    let r = this._terminal.buffer.active.baseY + this._terminal.rows - 1, n = this._terminal.cols, o = !0;
    this._lineCache.initLinesCache();
    let a = { startRow: r, startCol: n }, l;
    if (s && (a.startRow = r = s.start.y, a.startCol = n = s.start.x, i !== t && (l = this._findInLine(t, a, e, !1), l || (a.startRow = r = s.end.y, a.startCol = n = s.end.x))), l || (l = this._findInLine(t, a, e, o)), !l) {
      a.startCol = Math.max(a.startCol, this._terminal.cols);
      for (let h = r - 1; h >= 0 && (a.startRow = h, l = this._findInLine(t, a, e, o), !l); h--) ;
    }
    if (!l && r !== this._terminal.buffer.active.baseY + this._terminal.rows - 1) for (let h = this._terminal.buffer.active.baseY + this._terminal.rows - 1; h >= r && (a.startRow = h, l = this._findInLine(t, a, e, o), !l); h--) ;
    return l;
  }
  _isWholeWord(t, e, i) {
    return (t === 0 || " ~!@#$%^&*()+`-=[]{}|\\;:\"',./<>?".includes(e[t - 1])) && (t + i.length === e.length || " ~!@#$%^&*()+`-=[]{}|\\;:\"',./<>?".includes(e[t + i.length]));
  }
  _findInLine(t, e, i = {}, s = !1) {
    var g;
    let r = e.startRow, n = e.startCol;
    if ((g = this._terminal.buffer.active.getLine(r)) != null && g.isWrapped) {
      if (s) {
        e.startCol += this._terminal.cols;
        return;
      }
      return e.startRow--, e.startCol += this._terminal.cols, this._findInLine(t, e, i);
    }
    let o = this._lineCache.getLineFromCache(r);
    o || (o = this._lineCache.translateBufferLineToStringWithWrap(r, !0), this._lineCache.setLineInCache(r, o));
    let [a, l] = o, h = this._bufferColsToStringOffset(r, n), c = t, d = a;
    i.regex || (c = i.caseSensitive ? t : t.toLowerCase(), d = i.caseSensitive ? a : a.toLowerCase());
    let u = -1;
    if (i.regex) {
      let f = RegExp(c, i.caseSensitive ? "g" : "gi"), b;
      if (s) for (; b = f.exec(d.slice(0, h)); ) u = f.lastIndex - b[0].length, t = b[0], f.lastIndex -= t.length - 1;
      else b = f.exec(d.slice(h)), b && b[0].length > 0 && (u = h + (f.lastIndex - b[0].length), t = b[0]);
    } else s ? h - c.length >= 0 && (u = d.lastIndexOf(c, h - c.length)) : u = d.indexOf(c, h);
    if (u >= 0) {
      if (i.wholeWord && !this._isWholeWord(u, d, t)) return;
      let f = 0;
      for (; f < l.length - 1 && u >= l[f + 1]; ) f++;
      let b = f;
      for (; b < l.length - 1 && u + t.length >= l[b + 1]; ) b++;
      let E = u - l[f], T = u + t.length - l[b], A = this._stringLengthToBufferSize(r + f, E), P = this._stringLengthToBufferSize(r + b, T) - A + this._terminal.cols * (b - f);
      return { term: t, col: A, row: r + f, size: P };
    }
  }
  _stringLengthToBufferSize(t, e) {
    let i = this._terminal.buffer.active.getLine(t);
    if (!i) return 0;
    for (let s = 0; s < e; s++) {
      let r = i.getCell(s);
      if (!r) break;
      let n = r.getChars();
      n.length > 1 && (e -= n.length - 1);
      let o = i.getCell(s + 1);
      o && o.getWidth() === 0 && e++;
    }
    return e;
  }
  _bufferColsToStringOffset(t, e) {
    let i = t, s = 0, r = this._terminal.buffer.active.getLine(i);
    for (; e > 0 && r; ) {
      for (let n = 0; n < e && n < this._terminal.cols; n++) {
        let o = r.getCell(n);
        if (!o) break;
        o.getWidth() && (s += o.getCode() === 0 ? 1 : o.getChars().length);
      }
      if (i++, r = this._terminal.buffer.active.getLine(i), r && !r.isWrapped) break;
      e -= this._terminal.cols;
    }
    return s;
  }
}, Qf = class extends Jt {
  constructor(t) {
    super(), this._terminal = t, this._highlightDecorations = [], this._highlightedLines = /* @__PURE__ */ new Set(), this._register(Ti(() => this.clearHighlightDecorations()));
  }
  createHighlightDecorations(t, e) {
    this.clearHighlightDecorations();
    for (let i of t) {
      let s = this._createResultDecorations(i, e, !1);
      if (s) for (let r of s) this._storeDecoration(r, i);
    }
  }
  createActiveDecoration(t, e) {
    let i = this._createResultDecorations(t, e, !0);
    if (i) return { decorations: i, match: t, dispose() {
      ts(i);
    } };
  }
  clearHighlightDecorations() {
    ts(this._highlightDecorations), this._highlightDecorations = [], this._highlightedLines.clear();
  }
  _storeDecoration(t, e) {
    this._highlightedLines.add(t.marker.line), this._highlightDecorations.push({ decoration: t, match: e, dispose() {
      t.dispose();
    } });
  }
  _applyStyles(t, e, i) {
    t.classList.contains("xterm-find-result-decoration") || (t.classList.add("xterm-find-result-decoration"), e && (t.style.outline = `1px solid ${e}`)), i && t.classList.add("xterm-find-active-result-decoration");
  }
  _createResultDecorations(t, e, i) {
    let s = [], r = t.col, n = t.size, o = -this._terminal.buffer.active.baseY - this._terminal.buffer.active.cursorY + t.row;
    for (; n > 0; ) {
      let l = Math.min(this._terminal.cols - r, n);
      s.push([o, r, l]), r = 0, n -= l, o++;
    }
    let a = [];
    for (let l of s) {
      let h = this._terminal.registerMarker(l[0]), c = this._terminal.registerDecoration({ marker: h, x: l[1], width: l[2], backgroundColor: i ? e.activeMatchBackground : e.matchBackground, overviewRulerOptions: this._highlightedLines.has(h.line) ? void 0 : { color: i ? e.activeMatchColorOverviewRuler : e.matchOverviewRuler, position: "center" } });
      if (c) {
        let d = [];
        d.push(h), d.push(c.onRender((u) => this._applyStyles(u, i ? e.activeMatchBorder : e.matchBorder, !1))), d.push(c.onDispose(() => ts(d))), a.push(c);
      }
    }
    return a.length === 0 ? void 0 : a;
  }
}, eg = class extends Jt {
  constructor() {
    super(...arguments), this._searchResults = [], this._onDidChangeResults = this._register(new xt());
  }
  get onDidChangeResults() {
    return this._onDidChangeResults.event;
  }
  get searchResults() {
    return this._searchResults;
  }
  get selectedDecoration() {
    return this._selectedDecoration;
  }
  set selectedDecoration(t) {
    this._selectedDecoration = t;
  }
  updateResults(t, e) {
    this._searchResults = t.slice(0, e);
  }
  clearResults() {
    this._searchResults = [];
  }
  clearSelectedDecoration() {
    this._selectedDecoration && (this._selectedDecoration.dispose(), this._selectedDecoration = void 0);
  }
  findResultIndex(t) {
    for (let e = 0; e < this._searchResults.length; e++) {
      let i = this._searchResults[e];
      if (i.row === t.row && i.col === t.col && i.size === t.size) return e;
    }
    return -1;
  }
  fireResultsChanged(t) {
    if (!t) return;
    let e = -1;
    this._selectedDecoration && (e = this.findResultIndex(this._selectedDecoration.match)), this._onDidChangeResults.fire({ resultIndex: e, resultCount: this._searchResults.length });
  }
  reset() {
    this.clearSelectedDecoration(), this.clearResults();
  }
}, tg = class extends Jt {
  constructor(t) {
    super(), this._highlightTimeout = this._register(new Us()), this._lineCache = this._register(new Us()), this._state = new Zf(), this._resultTracker = this._register(new eg()), this._highlightLimit = (t == null ? void 0 : t.highlightLimit) ?? 1e3;
  }
  get onDidChangeResults() {
    return this._resultTracker.onDidChangeResults;
  }
  activate(t) {
    this._terminal = t, this._lineCache.value = new Xf(t), this._engine = new Jf(t, this._lineCache.value), this._decorationManager = new Qf(t), this._register(this._terminal.onWriteParsed(() => this._updateMatches())), this._register(this._terminal.onResize(() => this._updateMatches())), this._register(Ti(() => this.clearDecorations()));
  }
  _updateMatches() {
    var t;
    this._highlightTimeout.clear(), this._state.cachedSearchTerm && ((t = this._state.lastSearchOptions) != null && t.decorations) && (this._highlightTimeout.value = ol(() => {
      let e = this._state.cachedSearchTerm;
      this._state.clearCachedTerm(), this.findPrevious(e, { ...this._state.lastSearchOptions, incremental: !0 }, { noScroll: !0 });
    }, 200));
  }
  clearDecorations(t) {
    var e;
    this._resultTracker.clearSelectedDecoration(), (e = this._decorationManager) == null || e.clearHighlightDecorations(), this._resultTracker.clearResults(), t || this._state.clearCachedTerm();
  }
  clearActiveDecoration() {
    this._resultTracker.clearSelectedDecoration();
  }
  findNext(t, e, i) {
    if (!this._terminal || !this._engine) throw new Error("Cannot use addon until it has been loaded");
    this._state.lastSearchOptions = e, this._state.shouldUpdateHighlighting(t, e) && this._highlightAllMatches(t, e);
    let s = this._findNextAndSelect(t, e, i);
    return this._fireResults(e), this._state.cachedSearchTerm = t, s;
  }
  _highlightAllMatches(t, e) {
    if (!this._terminal || !this._engine || !this._decorationManager) throw new Error("Cannot use addon until it has been loaded");
    if (!this._state.isValidSearchTerm(t)) {
      this.clearDecorations();
      return;
    }
    this.clearDecorations(!0);
    let i = [], s, r = this._engine.find(t, 0, 0, e);
    for (; r && ((s == null ? void 0 : s.row) !== r.row || (s == null ? void 0 : s.col) !== r.col) && !(i.length >= this._highlightLimit); ) s = r, i.push(s), r = this._engine.find(t, s.col + s.term.length >= this._terminal.cols ? s.row + 1 : s.row, s.col + s.term.length >= this._terminal.cols ? 0 : s.col + 1, e);
    this._resultTracker.updateResults(i, this._highlightLimit), e.decorations && this._decorationManager.createHighlightDecorations(i, e.decorations);
  }
  _findNextAndSelect(t, e, i) {
    if (!this._terminal || !this._engine) return !1;
    if (!this._state.isValidSearchTerm(t)) return this._terminal.clearSelection(), this.clearDecorations(), !1;
    let s = this._engine.findNextWithSelection(t, e, this._state.cachedSearchTerm);
    return this._selectResult(s, e == null ? void 0 : e.decorations, i == null ? void 0 : i.noScroll);
  }
  findPrevious(t, e, i) {
    if (!this._terminal || !this._engine) throw new Error("Cannot use addon until it has been loaded");
    this._state.lastSearchOptions = e, this._state.shouldUpdateHighlighting(t, e) && this._highlightAllMatches(t, e);
    let s = this._findPreviousAndSelect(t, e, i);
    return this._fireResults(e), this._state.cachedSearchTerm = t, s;
  }
  _fireResults(t) {
    this._resultTracker.fireResultsChanged(!!(t != null && t.decorations));
  }
  _findPreviousAndSelect(t, e, i) {
    if (!this._terminal || !this._engine) return !1;
    if (!this._state.isValidSearchTerm(t)) return this._terminal.clearSelection(), this.clearDecorations(), !1;
    let s = this._engine.findPreviousWithSelection(t, e, this._state.cachedSearchTerm);
    return this._selectResult(s, e == null ? void 0 : e.decorations, i == null ? void 0 : i.noScroll);
  }
  _selectResult(t, e, i) {
    if (!this._terminal || !this._decorationManager) return !1;
    if (this._resultTracker.clearSelectedDecoration(), !t) return this._terminal.clearSelection(), !1;
    if (this._terminal.select(t.col, t.row, t.size), e) {
      let s = this._decorationManager.createActiveDecoration(t, e);
      s && (this._resultTracker.selectedDecoration = s);
    }
    if (!i && (t.row >= this._terminal.buffer.active.viewportY + this._terminal.rows || t.row < this._terminal.buffer.active.viewportY)) {
      let s = t.row - this._terminal.buffer.active.viewportY;
      s -= Math.floor(this._terminal.rows / 2), this._terminal.scrollLines(s);
    }
    return !0;
  }
};
function ig({ images: t, onRemove: e }) {
  var n;
  const [i, s] = Ct(null), r = ((n = t.find((o) => o.id === i)) == null ? void 0 : n.url) ?? null;
  return /* @__PURE__ */ yt(Cl, { children: [
    /* @__PURE__ */ de("div", { className: "image-layer", children: t.map((o) => /* @__PURE__ */ yt(
      "div",
      {
        className: "pasted-image",
        style: {
          top: `${o.topPx}px`,
          left: `${o.leftPx}px`,
          maxWidth: `${o.maxWidthPx}px`,
          display: o.visible ? "block" : "none"
        },
        children: [
          /* @__PURE__ */ de("img", { src: o.url, alt: "pasted", onClick: () => s(o.id) }),
          /* @__PURE__ */ de(
            "button",
            {
              className: "pasted-image-close",
              title: "Remove image",
              onClick: () => e(o.id),
              children: "×"
            }
          )
        ]
      },
      o.id
    )) }),
    r && /* @__PURE__ */ de("div", { className: "image-modal", onClick: () => s(null), children: /* @__PURE__ */ de("img", { src: r, alt: "pasted (enlarged)" }) })
  ] });
}
const xa = "Consolas, ui-monospace, monospace", ka = 24, sg = /[\s&()[\]{}^=;!'+,`~@#$%]/, Rr = {
  matchBackground: "rgba(255, 221, 87, 0.28)",
  matchBorder: "rgba(255, 221, 87, 0.5)",
  matchOverviewRuler: "#ffdd57",
  activeMatchBackground: "rgba(255, 162, 0, 0.55)",
  activeMatchBorder: "#ffa200",
  activeMatchColorOverviewRuler: "#ffa200"
};
function Tp(t) {
  var Nn;
  const { ptyApi: e, theme: i, fontFamily: s = xa, fontSize: r = 14, active: n = !1 } = t, o = nt(null), a = nt(null), l = nt(null), h = nt(t);
  h.current = t;
  const [c, d] = Ct([]), [u, g] = Ct(0), [f, b] = Ct(
    null
  ), [, E] = bl((R) => R + 1, 0), T = nt(null), A = nt(null), [P, w] = Ct(!1), [L, D] = Ct(""), [F, V] = Ct({ index: -1, count: 0 }), ee = nt(L);
  ee.current = L;
  const he = nt(null), [U, v] = Ct(!1), [_, p] = Ct(""), [m, S] = Ct(0), C = nt(!0), x = nt(!0), y = nt(null), B = () => {
    var R, I;
    (R = a.current) == null || R.scrollToTop(), (I = a.current) == null || I.focus();
  }, W = () => {
    var R, I;
    (R = a.current) == null || R.scrollToBottom(), (I = a.current) == null || I.focus();
  }, X = () => {
    const R = a.current, I = y.current;
    !R || !I || I.line < 0 || (R.scrollToLine(I.line), R.focus());
  };
  vi(() => {
    var Zn;
    const R = o.current;
    if (!R) return;
    const I = new Du({
      theme: h.current.theme,
      fontFamily: h.current.fontFamily ?? xa,
      fontSize: h.current.fontSize ?? 14,
      cursorBlink: !0,
      allowProposedApi: !0,
      scrollback: 5e3,
      drawBoldTextInBrightColors: !0
    });
    a.current = I;
    const Q = new Pu();
    l.current = Q, I.loadAddon(Q), I.loadAddon(
      new bf((k, N) => {
        const J = h.current.openLink;
        J ? J(N) : window.open(N, "_blank", "noopener");
      })
    ), I.open(R);
    try {
      const k = new pf();
      k.onContextLoss(() => k.dispose()), I.loadAddon(k);
    } catch {
    }
    const Ue = new tg();
    I.loadAddon(Ue), T.current = Ue;
    const Dt = Ue.onDidChangeResults(
      (k) => V({ index: k.resultIndex, count: k.resultCount })
    );
    try {
      Q.fit();
    } catch {
    }
    let fi = 0;
    const Pi = () => {
      fi || (fi = requestAnimationFrame(() => {
        fi = 0, a.current && E();
      }));
    }, Wn = () => {
      const k = R.querySelector(".xterm-screen");
      if (k && I.rows > 0) {
        const N = k.clientHeight / I.rows;
        N > 0 && g(N);
      }
    }, al = (k) => {
      const N = I.buffer.active, J = N.baseY + N.cursorY, Ce = I.registerMarker(0), qe = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
      d((Ke) => {
        const Je = [...Ke, { id: qe, url: k, marker: Ce, line: J }];
        if (Je.length <= ka) return Je;
        const $i = Je.length - ka;
        return Je.slice(0, $i).forEach((wl) => {
          var Jn;
          return (Jn = wl.marker) == null ? void 0 : Jn.dispose();
        }), Je.slice($i);
      }), Pi();
    }, zn = () => {
      var k;
      C.current = !1, (k = y.current) == null || k.dispose(), y.current = I.registerMarker(0) ?? null, Pi();
    };
    let zt = !1, js;
    const hl = e.onData((k, N) => {
      if (!N) return I.write(k);
      zt = !0, I.write(k, () => {
        var J, Ce;
        zt = !1, js !== void 0 && ((Ce = (J = h.current).onTitle) == null || Ce.call(J, js));
      });
    }), ll = I.onData((k) => {
      if (zt) return;
      k === "\r" && zn();
      const N = k.charCodeAt(0);
      N >= 32 && N !== 127 && (x.current = !1), e.write(k);
    }), cl = I.onBinary((k) => {
      zt || e.write(k);
    }), Xs = (Zn = e.onExit) == null ? void 0 : Zn.call(e, (k) => {
      I.write(`\r
\x1B[2m[process exited with code ${k}]\x1B[0m\r
`);
    });
    e.resize(I.cols, I.rows);
    const dl = I.onTitleChange((k) => {
      var N, J;
      zt ? js = k : (J = (N = h.current).onTitle) == null || J.call(N, k);
    }), ul = I.onBell(() => {
      var k, N;
      zt || (N = (k = h.current).onBell) == null || N.call(k);
    }), _l = I.onScroll(() => Pi()), fl = I.onRender(() => Pi()), gl = I.parser.registerOscHandler(133, (k) => {
      var J, Ce;
      const N = k.split(";");
      if (N[0] === "A") {
        if (zt) return !0;
        C.current = !0, x.current = !0;
      } else if (!zt && N[0] === "D") {
        const qe = parseInt(N[1] ?? "0", 10) || 0, Ke = parseInt(N[2] ?? "0", 10) || 0;
        (Ce = (J = h.current).onCommandFinished) == null || Ce.call(J, qe, Ke);
      }
      return !0;
    }), pl = () => {
      const k = I.getSelection();
      k && !k.includes(`
`) && D(k), v(!1), w(!0);
    }, Hn = () => {
      w(!1), p(""), S(0), v(!0);
    };
    let Un = 0;
    const Zs = () => {
      var Ce;
      const k = performance.now();
      if (k - Un < 300) return;
      Un = k;
      const N = h.current.readClipboardText;
      (N ? N().catch(() => null) : ((Ce = navigator.clipboard) == null ? void 0 : Ce.readText().catch(() => null)) ?? Promise.resolve(null)).then((qe) => {
        if (qe) {
          I.paste(qe);
          return;
        }
        if (C.current) {
          const Ke = h.current.getClipboardImage;
          Ke && Ke().then((Je) => {
            Je && al(Je);
          }).catch(() => {
          });
        } else {
          const Ke = h.current.saveClipboardImageToFile;
          Ke && Ke().then((Je) => {
            Je && e.write(Je + " ");
          }).catch(() => {
          });
        }
      });
    }, Js = (k) => {
      var J;
      const N = h.current.copyText;
      N ? N(k) : (J = navigator.clipboard) == null || J.writeText(k).catch(() => {
      });
    }, vl = I.onSelectionChange(() => {
      const k = I.getSelection();
      k && Js(k);
    });
    I.attachCustomKeyEventHandler((k) => {
      var J, Ce, qe, Ke, Je, $i;
      return k.type !== "keydown" ? !0 : k.key === "/" && !k.ctrlKey && !k.metaKey && !k.altKey && C.current && x.current ? (k.preventDefault(), Hn(), !1) : (k.ctrlKey || k.metaKey) && !k.altKey ? k.shiftKey && (k.key === "p" || k.key === "P") ? (Hn(), !1) : k.shiftKey && k.key === "Home" ? (k.preventDefault(), B(), !1) : k.shiftKey && (k.key === "End" || k.key === "ArrowDown") ? (k.preventDefault(), W(), !1) : k.shiftKey && k.key === "ArrowUp" ? (k.preventDefault(), X(), !1) : !k.shiftKey && (k.key === "c" || k.key === "C") && I.hasSelection() ? (k.preventDefault(), Js(I.getSelection()), I.clearSelection(), !1) : !k.shiftKey && (k.key === "f" || k.key === "F") ? (pl(), !1) : k.key === "=" || k.key === "+" ? (k.preventDefault(), (Ce = (J = h.current).onZoom) == null || Ce.call(J, 1), !1) : k.key === "-" ? (k.preventDefault(), (Ke = (qe = h.current).onZoom) == null || Ke.call(qe, -1), !1) : k.key === "0" ? (k.preventDefault(), ($i = (Je = h.current).onResetZoom) == null || $i.call(Je), !1) : k.key === "v" || k.key === "V" ? (k.preventDefault(), Zs(), !1) : !0 : !0;
    });
    const qn = (k) => {
      k.preventDefault(), k.stopPropagation();
      const N = I.getSelection();
      N ? (Js(N), I.clearSelection()) : Zs(), I.focus();
    };
    R.addEventListener("contextmenu", qn, { capture: !0 });
    const gi = (k) => {
      k.button === 2 && (!(k.target instanceof Node) || !R.contains(k.target) || (k.stopPropagation(), k.preventDefault()));
    };
    window.addEventListener("mousedown", gi, { capture: !0 }), window.addEventListener("mouseup", gi, { capture: !0 }), window.addEventListener("auxclick", gi, { capture: !0 });
    const Kn = (k) => {
      k.preventDefault(), k.stopPropagation(), Zs();
    };
    R.addEventListener("paste", Kn, { capture: !0 });
    let us = 0, pi = null;
    const ml = (k, N) => {
      window.clearTimeout(us), (!pi || pi.mode !== k || pi.shiftable !== N) && (pi = { mode: k, shiftable: N }, b(pi)), us = window.setTimeout(_s, 180);
    }, _s = () => {
      window.clearTimeout(us), pi = null, b(null);
    }, Qs = (k, N) => k && N && !!h.current.resolveDropDir && C.current, Sl = (k) => {
      const N = h.current.getFilePath;
      return !k || !N ? [] : Array.from(k.files).map((J) => {
        try {
          return N(J);
        } catch {
          return null;
        }
      }).filter((J) => !!J);
    }, Vn = (k) => sg.test(k) ? `"${k}"` : k, Yn = (k) => {
      k.preventDefault(), k.stopPropagation(), k.dataTransfer && (k.dataTransfer.dropEffect = "copy");
      const N = !!k.dataTransfer && Array.from(k.dataTransfer.types).includes("Files");
      ml(Qs(k.shiftKey, N) ? "cd" : "path", Qs(!0, N));
    }, Gn = (k) => {
      var qe;
      k.preventDefault(), k.stopPropagation(), _s();
      const N = Sl(k.dataTransfer), J = h.current.resolveDropDir;
      if (N.length && J && Qs(k.shiftKey, !0)) {
        J(N).then((Ke) => {
          Ke && (I.paste(`cd ${Vn(Ke)}`), zn(), e.write("\r"), I.focus());
        }).catch(() => {
        });
        return;
      }
      const Ce = N.length ? N.map(Vn).join(" ") + " " : ((qe = k.dataTransfer) == null ? void 0 : qe.getData("text/plain")) ?? "";
      Ce && (I.paste(Ce), I.focus());
    };
    R.addEventListener("dragover", Yn, { capture: !0 }), R.addEventListener("drop", Gn, { capture: !0 }), R.addEventListener("dragleave", _s, { capture: !0 });
    let Oi = 0;
    const Ii = 100, jn = (k) => {
      var N, J, Ce, qe;
      if (k.ctrlKey || k.metaKey) {
        for (k.preventDefault(), k.stopPropagation(), Oi += k.deltaMode === 1 ? k.deltaY * Ii : k.deltaY; Oi <= -Ii; )
          (J = (N = h.current).onZoom) == null || J.call(N, 1), Oi += Ii;
        for (; Oi >= Ii; )
          (qe = (Ce = h.current).onZoom) == null || qe.call(Ce, -1), Oi -= Ii;
      }
    };
    R.addEventListener("wheel", jn, { passive: !1, capture: !0 });
    let er = 0;
    const Xn = new ResizeObserver(() => {
      cancelAnimationFrame(er), er = requestAnimationFrame(() => {
        if (a.current && !(R.clientWidth === 0 || R.clientHeight === 0)) {
          try {
            Q.fit();
          } catch {
          }
          e.resize(I.cols, I.rows), Wn(), Pi();
        }
      });
    });
    return Xn.observe(R), Wn(), I.focus(), () => {
      cancelAnimationFrame(fi), cancelAnimationFrame(er), R.removeEventListener("contextmenu", qn, {
        capture: !0
      }), window.removeEventListener("mousedown", gi, {
        capture: !0
      }), window.removeEventListener("mouseup", gi, {
        capture: !0
      }), window.removeEventListener("auxclick", gi, {
        capture: !0
      }), R.removeEventListener("paste", Kn, {
        capture: !0
      }), window.clearTimeout(us), R.removeEventListener("dragover", Yn, {
        capture: !0
      }), R.removeEventListener("drop", Gn, { capture: !0 }), R.removeEventListener("dragleave", _s, {
        capture: !0
      }), R.removeEventListener("wheel", jn, { capture: !0 }), Xn.disconnect(), hl(), Xs == null || Xs(), ll.dispose(), cl.dispose(), dl.dispose(), ul.dispose(), _l.dispose(), fl.dispose(), vl.dispose(), gl.dispose(), Dt.dispose(), I.dispose(), a.current = null, l.current = null, T.current = null;
    };
  }, []), vi(() => {
    var Q;
    const R = a.current;
    if (!R) return;
    R.options.theme = i, R.options.fontFamily = s, R.options.fontSize = r;
    const I = o.current;
    if (I && I.clientWidth > 0 && I.clientHeight > 0) {
      try {
        (Q = l.current) == null || Q.fit();
      } catch {
      }
      h.current.ptyApi.resize(R.cols, R.rows);
      const Ue = I.querySelector(".xterm-screen");
      Ue && R.rows > 0 && g(Ue.clientHeight / R.rows);
    }
  }, [i, s, r]), vi(() => {
    if (!n) return;
    const R = requestAnimationFrame(() => {
      var Ue;
      const I = a.current, Q = o.current;
      if (!(!I || !Q || Q.clientWidth === 0 || Q.clientHeight === 0)) {
        try {
          (Ue = l.current) == null || Ue.fit();
        } catch {
        }
        h.current.ptyApi.resize(I.cols, I.rows), I.focus();
      }
    });
    return () => cancelAnimationFrame(R);
  }, [n]);
  const z = nt(!0);
  vi(() => {
    if (z.current) {
      z.current = !1;
      return;
    }
    !C.current || !x.current || h.current.ptyApi.write("\r");
  }, [t.promptRefreshToken]);
  const ge = (R, I) => {
    const Q = T.current;
    if (Q) {
      if (!R) {
        Q.clearDecorations(), V({ index: -1, count: 0 });
        return;
      }
      I === "prev" ? Q.findPrevious(R, { decorations: Rr }) : Q.findNext(R, {
        decorations: Rr,
        incremental: I === "incremental"
      });
    }
  }, Y = () => {
    var R, I;
    (R = T.current) == null || R.clearDecorations(), w(!1), V({ index: -1, count: 0 }), (I = a.current) == null || I.focus();
  };
  vi(() => {
    var Q;
    if (!P) return;
    const R = A.current;
    R == null || R.focus(), R == null || R.select();
    const I = ee.current;
    I && ((Q = T.current) == null || Q.findNext(I, { decorations: Rr, incremental: !0 }));
  }, [P]);
  const le = [
    {
      name: "clear",
      description: "Clear the terminal buffer and scrollback",
      run: () => {
        var R;
        return (R = a.current) == null ? void 0 : R.clear();
      }
    },
    {
      name: "commands",
      description: "Show every available Conduit command",
      run: () => {
        p(""), S(0);
      }
    },
    ...t.commands ?? []
  ], j = _ ? le.filter((R) => R.name.toLowerCase().includes(_.toLowerCase())) : le, Z = Math.min(m, Math.max(0, j.length - 1)), ve = () => {
    var R;
    v(!1), p(""), S(0), (R = a.current) == null || R.focus();
  }, He = (R) => {
    var I, Q;
    if (R) {
      if (R.run(), R.name === "commands") {
        (I = he.current) == null || I.focus();
        return;
      }
      v(!1), p(""), S(0), R.name !== "clear" && C.current && e.write(`# /${R.name}\r`), (Q = a.current) == null || Q.focus();
    }
  };
  vi(() => {
    var R;
    U && ((R = he.current) == null || R.focus());
  }, [U]);
  const ke = a.current, rt = ((Nn = o.current) == null ? void 0 : Nn.clientWidth) ?? 800, tt = ke && u > 0 ? c.map((R) => {
    const I = ke.buffer.active, Q = R.marker ? R.marker.line : R.line, Ue = R.marker && R.marker.line < 0 ? -1 : Q, Dt = Ue - I.viewportY, fi = Ue >= 0 && Dt > -60 && Dt < ke.rows + 2;
    return {
      id: R.id,
      url: R.url,
      topPx: Dt * u + 2,
      leftPx: 12,
      maxWidthPx: Math.max(140, rt - 64),
      visible: fi
    };
  }) : [], G = (R) => d((I) => {
    var Q, Ue;
    return (Ue = (Q = I.find((Dt) => Dt.id === R)) == null ? void 0 : Q.marker) == null || Ue.dispose(), I.filter((Dt) => Dt.id !== R);
  }), Ze = ke == null ? void 0 : ke.buffer.active, cs = !!Ze && Ze.viewportY < Ze.baseY, Ai = !Ze || Ze.viewportY <= 0, ui = y.current, _i = ui && ui.line >= 0 ? ui.line : -1, ds = !!ke && !!Ze && _i >= 0 && (_i < Ze.viewportY || _i >= Ze.viewportY + ke.rows);
  return /* @__PURE__ */ yt("div", { className: `terminal-host${f ? " drop-active" : ""}`, children: [
    /* @__PURE__ */ de("div", { className: "terminal-mount", ref: o }),
    /* @__PURE__ */ de(ig, { images: tt, onRemove: G }),
    f && // pointer-events: none (in CSS) — the overlay must never become the drag
    // target, or the drop would land on it instead of the terminal.
    /* @__PURE__ */ yt("div", { className: "term-drop", children: [
      /* @__PURE__ */ de("span", { className: "term-drop-label", children: f.mode === "cd" ? "Drop to go there" : "Drop to insert path" }),
      f.mode === "path" && f.shiftable && /* @__PURE__ */ de("span", { className: "term-drop-sub", children: "hold Shift to cd there instead" })
    ] }),
    (cs || ds) && /* @__PURE__ */ yt("div", { className: "term-nav", children: [
      !Ai && /* @__PURE__ */ de(
        "button",
        {
          className: "term-nav-btn",
          title: "Jump to top (Ctrl+Shift+Home)",
          onClick: B,
          children: "⤒"
        }
      ),
      ds && /* @__PURE__ */ de(
        "button",
        {
          className: "term-nav-btn term-nav-btn-prompt",
          title: "Jump to last prompt (Ctrl+Shift+↑)",
          onClick: X,
          children: "❯"
        }
      ),
      cs && /* @__PURE__ */ de(
        "button",
        {
          className: "term-nav-btn",
          title: "Jump to bottom (Ctrl+Shift+End)",
          onClick: W,
          children: "⤓"
        }
      )
    ] }),
    P && /* @__PURE__ */ yt("div", { className: "term-search", children: [
      /* @__PURE__ */ de(
        "input",
        {
          ref: A,
          className: "term-search-input",
          placeholder: "Find",
          spellCheck: !1,
          value: L,
          onChange: (R) => {
            D(R.target.value), ge(R.target.value, "incremental");
          },
          onKeyDown: (R) => {
            R.key === "Enter" ? (R.preventDefault(), ge(L, R.shiftKey ? "prev" : "next")) : R.key === "Escape" && (R.preventDefault(), Y());
          }
        }
      ),
      /* @__PURE__ */ de("span", { className: "term-search-count", children: L ? F.count > 0 ? `${F.index + 1}/${F.count}` : "No results" : "" }),
      /* @__PURE__ */ de(
        "button",
        {
          className: "term-search-btn",
          title: "Previous match (Shift+Enter)",
          onClick: () => ge(L, "prev"),
          children: "↑"
        }
      ),
      /* @__PURE__ */ de(
        "button",
        {
          className: "term-search-btn",
          title: "Next match (Enter)",
          onClick: () => ge(L, "next"),
          children: "↓"
        }
      ),
      /* @__PURE__ */ de("button", { className: "term-search-btn", title: "Close (Esc)", onClick: Y, children: "✕" })
    ] }),
    U && /* @__PURE__ */ yt("div", { className: "term-cmd", children: [
      /* @__PURE__ */ yt("div", { className: "term-cmd-field", children: [
        /* @__PURE__ */ de("span", { className: "term-cmd-prefix", children: "/" }),
        /* @__PURE__ */ de(
          "input",
          {
            ref: he,
            className: "term-cmd-input",
            placeholder: "command",
            spellCheck: !1,
            value: _,
            onChange: (R) => {
              p(R.target.value.replace(/^\/+/, "")), S(0);
            },
            onKeyDown: (R) => {
              R.key === "Enter" ? (R.preventDefault(), He(j[Z])) : R.key === "Escape" || R.key === "Backspace" && _ === "" ? (R.preventDefault(), ve()) : R.key === "ArrowDown" ? (R.preventDefault(), S(Math.min(Z + 1, j.length - 1))) : R.key === "ArrowUp" && (R.preventDefault(), S(Math.max(Z - 1, 0)));
            }
          }
        )
      ] }),
      /* @__PURE__ */ de("ul", { className: "term-cmd-list", children: j.length === 0 ? /* @__PURE__ */ de("li", { className: "term-cmd-empty", children: "No matching command" }) : j.map((R, I) => /* @__PURE__ */ yt(
        "li",
        {
          className: `term-cmd-item${I === Z ? " active" : ""}`,
          onMouseEnter: () => S(I),
          onMouseDown: (Q) => {
            Q.preventDefault(), He(R);
          },
          children: [
            /* @__PURE__ */ yt("span", { className: "term-cmd-name", children: [
              "/",
              R.name
            ] }),
            /* @__PURE__ */ de("span", { className: "term-cmd-desc", children: R.description })
          ]
        },
        R.name
      )) })
    ] })
  ] });
}
export {
  Tp as Terminal
};
