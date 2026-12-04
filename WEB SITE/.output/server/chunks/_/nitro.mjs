import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import http__default from 'node:http';
import node_https__default from 'node:https';
import invariant from 'vinxi/lib/invariant';
import { join, virtualId, handlerModule } from 'vinxi/lib/path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { promises, existsSync } from 'node:fs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { fromJSON, crossSerializeStream, getCrossReferenceHeader } from 'seroval';
import { CustomEventPlugin, DOMExceptionPlugin, EventPlugin, FormDataPlugin, HeadersPlugin, ReadableStreamPlugin, RequestPlugin, ResponsePlugin, URLSearchParamsPlugin, URLPlugin } from 'seroval-plugins/web';
import { sharedConfig, lazy, createComponent, createContext as createContext$1, useContext, createMemo, createSignal, createRenderEffect, on, runWithOwner, getOwner, startTransition, resetErrorBoundaries, batch, untrack, createRoot, For, Show, Suspense, ErrorBoundary, catchError, createEffect, onMount, onCleanup, children, Switch, Match } from 'solid-js';
import { renderToString, isServer, getRequestEvent, ssrElement, escape, mergeProps, ssr, createComponent as createComponent$1, ssrHydrationKey, ssrAttribute, Dynamic, renderToStream, NoHydration, useAssets, HydrationScript, Hydration, delegateEvents, ssrStyle } from 'solid-js/web';
import { provideRequestEvent } from 'solid-js/web/storage';
import { createStore, produce } from 'solid-js/store';
import { io } from 'socket.io-client';
import { dirname as dirname$1, resolve as resolve$1, join as join$1 } from 'node:path';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  const _value = value.trim();
  if (
    // eslint-disable-next-line unicorn/prefer-at
    value[0] === '"' && value.endsWith('"') && !value.includes("\\")
  ) {
    return _value.slice(1, -1);
  }
  if (_value.length <= 9) {
    const _lval = _value.toLowerCase();
    if (_lval === "true") {
      return true;
    }
    if (_lval === "false") {
      return false;
    }
    if (_lval === "undefined") {
      return void 0;
    }
    if (_lval === "null") {
      return null;
    }
    if (_lval === "nan") {
      return Number.NaN;
    }
    if (_lval === "infinity") {
      return Number.POSITIVE_INFINITY;
    }
    if (_lval === "-infinity") {
      return Number.NEGATIVE_INFINITY;
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode$1(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$1(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = {};
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/");
  }
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/") ? input : input + "/";
  }
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    return input;
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const trimmed = input.slice(_base.length);
  return trimmed[0] === "/" ? trimmed : "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

function parse(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = {};
  const opt = {};
  const dec = opt.decode || decode;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const fieldContentRegExp = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function serialize(name, value, options) {
  const opt = options || {};
  const enc = opt.encode || encodeURIComponent;
  if (typeof enc !== "function") {
    throw new TypeError("option encode is invalid");
  }
  if (!fieldContentRegExp.test(name)) {
    throw new TypeError("argument name is invalid");
  }
  const encodedValue = enc(value);
  if (encodedValue && !fieldContentRegExp.test(encodedValue)) {
    throw new TypeError("argument val is invalid");
  }
  let str = name + "=" + encodedValue;
  if (void 0 !== opt.maxAge && opt.maxAge !== null) {
    const maxAge = opt.maxAge - 0;
    if (Number.isNaN(maxAge) || !Number.isFinite(maxAge)) {
      throw new TypeError("option maxAge is invalid");
    }
    str += "; Max-Age=" + Math.floor(maxAge);
  }
  if (opt.domain) {
    if (!fieldContentRegExp.test(opt.domain)) {
      throw new TypeError("option domain is invalid");
    }
    str += "; Domain=" + opt.domain;
  }
  if (opt.path) {
    if (!fieldContentRegExp.test(opt.path)) {
      throw new TypeError("option path is invalid");
    }
    str += "; Path=" + opt.path;
  }
  if (opt.expires) {
    if (!isDate(opt.expires) || Number.isNaN(opt.expires.valueOf())) {
      throw new TypeError("option expires is invalid");
    }
    str += "; Expires=" + opt.expires.toUTCString();
  }
  if (opt.httpOnly) {
    str += "; HttpOnly";
  }
  if (opt.secure) {
    str += "; Secure";
  }
  if (opt.priority) {
    const priority = typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority;
    switch (priority) {
      case "low": {
        str += "; Priority=Low";
        break;
      }
      case "medium": {
        str += "; Priority=Medium";
        break;
      }
      case "high": {
        str += "; Priority=High";
        break;
      }
      default: {
        throw new TypeError("option priority is invalid");
      }
    }
  }
  if (opt.sameSite) {
    const sameSite = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
    switch (sameSite) {
      case true: {
        str += "; SameSite=Strict";
        break;
      }
      case "lax": {
        str += "; SameSite=Lax";
        break;
      }
      case "strict": {
        str += "; SameSite=Strict";
        break;
      }
      case "none": {
        str += "; SameSite=None";
        break;
      }
      default: {
        throw new TypeError("option sameSite is invalid");
      }
    }
  }
  if (opt.partitioned) {
    str += "; Partitioned";
  }
  return str;
}
function isDate(val) {
  return Object.prototype.toString.call(val) === "[object Date]" || val instanceof Date;
}

const defaults = Object.freeze({
  ignoreUnknown: false,
  respectType: false,
  respectFunctionNames: false,
  respectFunctionProperties: false,
  unorderedObjects: true,
  unorderedArrays: false,
  unorderedSets: false,
  excludeKeys: void 0,
  excludeValues: void 0,
  replacer: void 0
});
function objectHash(object, options) {
  if (options) {
    options = { ...defaults, ...options };
  } else {
    options = defaults;
  }
  const hasher = createHasher(options);
  hasher.dispatch(object);
  return hasher.toString();
}
const defaultPrototypesKeys = Object.freeze([
  "prototype",
  "__proto__",
  "constructor"
]);
function createHasher(options) {
  let buff = "";
  let context = /* @__PURE__ */ new Map();
  const write = (str) => {
    buff += str;
  };
  return {
    toString() {
      return buff;
    },
    getContext() {
      return context;
    },
    dispatch(value) {
      if (options.replacer) {
        value = options.replacer(value);
      }
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    },
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      if (objectLength < 10) {
        objType = "unknown:[" + objString + "]";
      } else {
        objType = objString.slice(8, objectLength - 1);
      }
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = context.get(object)) === void 0) {
        context.set(object, context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        write("buffer:");
        return write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else if (!options.ignoreUnknown) {
          this.unkown(object, objType);
        }
      } else {
        let keys = Object.keys(object);
        if (options.unorderedObjects) {
          keys = keys.sort();
        }
        let extraKeys = [];
        if (options.respectType !== false && !isNativeFunction(object)) {
          extraKeys = defaultPrototypesKeys;
        }
        if (options.excludeKeys) {
          keys = keys.filter((key) => {
            return !options.excludeKeys(key);
          });
          extraKeys = extraKeys.filter((key) => {
            return !options.excludeKeys(key);
          });
        }
        write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          write(":");
          if (!options.excludeValues) {
            this.dispatch(object[key]);
          }
          write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    },
    array(arr, unordered) {
      unordered = unordered === void 0 ? options.unorderedArrays !== false : unordered;
      write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = createHasher(options);
        hasher.dispatch(entry);
        for (const [key, value] of hasher.getContext()) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    },
    date(date) {
      return write("date:" + date.toJSON());
    },
    symbol(sym) {
      return write("symbol:" + sym.toString());
    },
    unkown(value, type) {
      write(type);
      if (!value) {
        return;
      }
      write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          Array.from(value.entries()),
          true
          /* ordered */
        );
      }
    },
    error(err) {
      return write("error:" + err.toString());
    },
    boolean(bool) {
      return write("bool:" + bool);
    },
    string(string) {
      write("string:" + string.length + ":");
      write(string);
    },
    function(fn) {
      write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
      if (options.respectFunctionNames !== false) {
        this.dispatch("function-name:" + String(fn.name));
      }
      if (options.respectFunctionProperties) {
        this.object(fn);
      }
    },
    number(number) {
      return write("number:" + number);
    },
    xml(xml) {
      return write("xml:" + xml.toString());
    },
    null() {
      return write("Null");
    },
    undefined() {
      return write("Undefined");
    },
    regexp(regex) {
      return write("regex:" + regex.toString());
    },
    uint8array(arr) {
      write("uint8array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint8clampedarray(arr) {
      write("uint8clampedarray:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int8array(arr) {
      write("int8array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint16array(arr) {
      write("uint16array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int16array(arr) {
      write("int16array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint32array(arr) {
      write("uint32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int32array(arr) {
      write("int32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    float32array(arr) {
      write("float32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    float64array(arr) {
      write("float64array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    arraybuffer(arr) {
      write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    },
    url(url) {
      return write("url:" + url.toString());
    },
    map(map) {
      write("map:");
      const arr = [...map];
      return this.array(arr, options.unorderedSets !== false);
    },
    set(set) {
      write("set:");
      const arr = [...set];
      return this.array(arr, options.unorderedSets !== false);
    },
    file(file) {
      write("file:");
      return this.dispatch([file.name, file.size, file.type, file.lastModfied]);
    },
    blob() {
      if (options.ignoreUnknown) {
        return write("[blob]");
      }
      throw new Error(
        'Hashing Blob objects is currently not supported\nUse "options.replacer" or "options.ignoreUnknown"\n'
      );
    },
    domwindow() {
      return write("domwindow");
    },
    bigint(number) {
      return write("bigint:" + number.toString());
    },
    /* Node.js standard native objects */
    process() {
      return write("process");
    },
    timer() {
      return write("timer");
    },
    pipe() {
      return write("pipe");
    },
    tcp() {
      return write("tcp");
    },
    udp() {
      return write("udp");
    },
    tty() {
      return write("tty");
    },
    statwatcher() {
      return write("statwatcher");
    },
    securecontext() {
      return write("securecontext");
    },
    connection() {
      return write("connection");
    },
    zlib() {
      return write("zlib");
    },
    context() {
      return write("context");
    },
    nodescript() {
      return write("nodescript");
    },
    httpparser() {
      return write("httpparser");
    },
    dataview() {
      return write("dataview");
    },
    signal() {
      return write("signal");
    },
    fsevent() {
      return write("fsevent");
    },
    tlswrap() {
      return write("tlswrap");
    }
  };
}
const nativeFunc = "[native code] }";
const nativeFuncLength = nativeFunc.length;
function isNativeFunction(f) {
  if (typeof f !== "function") {
    return false;
  }
  return Function.prototype.toString.call(f).slice(-nativeFuncLength) === nativeFunc;
}

var __defProp$1$1 = Object.defineProperty;
var __defNormalProp$1$1 = (obj, key, value) => key in obj ? __defProp$1$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1$1 = (obj, key, value) => {
  __defNormalProp$1$1(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
class WordArray {
  constructor(words, sigBytes) {
    __publicField$1$1(this, "words");
    __publicField$1$1(this, "sigBytes");
    words = this.words = words || [];
    this.sigBytes = sigBytes === void 0 ? words.length * 4 : sigBytes;
  }
  toString(encoder) {
    return (encoder || Hex).stringify(this);
  }
  concat(wordArray) {
    this.clamp();
    if (this.sigBytes % 4) {
      for (let i = 0; i < wordArray.sigBytes; i++) {
        const thatByte = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
        this.words[this.sigBytes + i >>> 2] |= thatByte << 24 - (this.sigBytes + i) % 4 * 8;
      }
    } else {
      for (let j = 0; j < wordArray.sigBytes; j += 4) {
        this.words[this.sigBytes + j >>> 2] = wordArray.words[j >>> 2];
      }
    }
    this.sigBytes += wordArray.sigBytes;
    return this;
  }
  clamp() {
    this.words[this.sigBytes >>> 2] &= 4294967295 << 32 - this.sigBytes % 4 * 8;
    this.words.length = Math.ceil(this.sigBytes / 4);
  }
  clone() {
    return new WordArray([...this.words]);
  }
}
const Hex = {
  stringify(wordArray) {
    const hexChars = [];
    for (let i = 0; i < wordArray.sigBytes; i++) {
      const bite = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
      hexChars.push((bite >>> 4).toString(16), (bite & 15).toString(16));
    }
    return hexChars.join("");
  }
};
const Base64 = {
  stringify(wordArray) {
    const keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const base64Chars = [];
    for (let i = 0; i < wordArray.sigBytes; i += 3) {
      const byte1 = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
      const byte2 = wordArray.words[i + 1 >>> 2] >>> 24 - (i + 1) % 4 * 8 & 255;
      const byte3 = wordArray.words[i + 2 >>> 2] >>> 24 - (i + 2) % 4 * 8 & 255;
      const triplet = byte1 << 16 | byte2 << 8 | byte3;
      for (let j = 0; j < 4 && i * 8 + j * 6 < wordArray.sigBytes * 8; j++) {
        base64Chars.push(keyStr.charAt(triplet >>> 6 * (3 - j) & 63));
      }
    }
    return base64Chars.join("");
  }
};
const Latin1 = {
  parse(latin1Str) {
    const latin1StrLength = latin1Str.length;
    const words = [];
    for (let i = 0; i < latin1StrLength; i++) {
      words[i >>> 2] |= (latin1Str.charCodeAt(i) & 255) << 24 - i % 4 * 8;
    }
    return new WordArray(words, latin1StrLength);
  }
};
const Utf8 = {
  parse(utf8Str) {
    return Latin1.parse(unescape(encodeURIComponent(utf8Str)));
  }
};
class BufferedBlockAlgorithm {
  constructor() {
    __publicField$1$1(this, "_data", new WordArray());
    __publicField$1$1(this, "_nDataBytes", 0);
    __publicField$1$1(this, "_minBufferSize", 0);
    __publicField$1$1(this, "blockSize", 512 / 32);
  }
  reset() {
    this._data = new WordArray();
    this._nDataBytes = 0;
  }
  _append(data) {
    if (typeof data === "string") {
      data = Utf8.parse(data);
    }
    this._data.concat(data);
    this._nDataBytes += data.sigBytes;
  }
  _doProcessBlock(_dataWords, _offset) {
  }
  _process(doFlush) {
    let processedWords;
    let nBlocksReady = this._data.sigBytes / (this.blockSize * 4);
    if (doFlush) {
      nBlocksReady = Math.ceil(nBlocksReady);
    } else {
      nBlocksReady = Math.max((nBlocksReady | 0) - this._minBufferSize, 0);
    }
    const nWordsReady = nBlocksReady * this.blockSize;
    const nBytesReady = Math.min(nWordsReady * 4, this._data.sigBytes);
    if (nWordsReady) {
      for (let offset = 0; offset < nWordsReady; offset += this.blockSize) {
        this._doProcessBlock(this._data.words, offset);
      }
      processedWords = this._data.words.splice(0, nWordsReady);
      this._data.sigBytes -= nBytesReady;
    }
    return new WordArray(processedWords, nBytesReady);
  }
}
class Hasher extends BufferedBlockAlgorithm {
  update(messageUpdate) {
    this._append(messageUpdate);
    this._process();
    return this;
  }
  finalize(messageUpdate) {
    if (messageUpdate) {
      this._append(messageUpdate);
    }
  }
}

var __defProp$4 = Object.defineProperty;
var __defNormalProp$4 = (obj, key, value) => key in obj ? __defProp$4(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$4 = (obj, key, value) => {
  __defNormalProp$4(obj, key + "" , value);
  return value;
};
const H$2 = [
  1779033703,
  -1150833019,
  1013904242,
  -1521486534,
  1359893119,
  -1694144372,
  528734635,
  1541459225
];
const K$3 = [
  1116352408,
  1899447441,
  -1245643825,
  -373957723,
  961987163,
  1508970993,
  -1841331548,
  -1424204075,
  -670586216,
  310598401,
  607225278,
  1426881987,
  1925078388,
  -2132889090,
  -1680079193,
  -1046744716,
  -459576895,
  -272742522,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  -1740746414,
  -1473132947,
  -1341970488,
  -1084653625,
  -958395405,
  -710438585,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  -2117940946,
  -1838011259,
  -1564481375,
  -1474664885,
  -1035236496,
  -949202525,
  -778901479,
  -694614492,
  -200395387,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  -2067236844,
  -1933114872,
  -1866530822,
  -1538233109,
  -1090935817,
  -965641998
];
const W$3 = [];
class SHA256 extends Hasher {
  constructor() {
    super(...arguments);
    __publicField$4(this, "_hash", new WordArray([...H$2]));
  }
  /**
   * Resets the internal state of the hash object to initial values.
   */
  reset() {
    super.reset();
    this._hash = new WordArray([...H$2]);
  }
  _doProcessBlock(M, offset) {
    const H2 = this._hash.words;
    let a = H2[0];
    let b = H2[1];
    let c = H2[2];
    let d = H2[3];
    let e = H2[4];
    let f = H2[5];
    let g = H2[6];
    let h = H2[7];
    for (let i = 0; i < 64; i++) {
      if (i < 16) {
        W$3[i] = M[offset + i] | 0;
      } else {
        const gamma0x = W$3[i - 15];
        const gamma0 = (gamma0x << 25 | gamma0x >>> 7) ^ (gamma0x << 14 | gamma0x >>> 18) ^ gamma0x >>> 3;
        const gamma1x = W$3[i - 2];
        const gamma1 = (gamma1x << 15 | gamma1x >>> 17) ^ (gamma1x << 13 | gamma1x >>> 19) ^ gamma1x >>> 10;
        W$3[i] = gamma0 + W$3[i - 7] + gamma1 + W$3[i - 16];
      }
      const ch = e & f ^ ~e & g;
      const maj = a & b ^ a & c ^ b & c;
      const sigma0 = (a << 30 | a >>> 2) ^ (a << 19 | a >>> 13) ^ (a << 10 | a >>> 22);
      const sigma1 = (e << 26 | e >>> 6) ^ (e << 21 | e >>> 11) ^ (e << 7 | e >>> 25);
      const t1 = h + sigma1 + ch + K$3[i] + W$3[i];
      const t2 = sigma0 + maj;
      h = g;
      g = f;
      f = e;
      e = d + t1 | 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 | 0;
    }
    H2[0] = H2[0] + a | 0;
    H2[1] = H2[1] + b | 0;
    H2[2] = H2[2] + c | 0;
    H2[3] = H2[3] + d | 0;
    H2[4] = H2[4] + e | 0;
    H2[5] = H2[5] + f | 0;
    H2[6] = H2[6] + g | 0;
    H2[7] = H2[7] + h | 0;
  }
  /**
   * Finishes the hash calculation and returns the hash as a WordArray.
   *
   * @param {string} messageUpdate - Additional message content to include in the hash.
   * @returns {WordArray} The finalised hash as a WordArray.
   */
  finalize(messageUpdate) {
    super.finalize(messageUpdate);
    const nBitsTotal = this._nDataBytes * 8;
    const nBitsLeft = this._data.sigBytes * 8;
    this._data.words[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
    this._data.words[(nBitsLeft + 64 >>> 9 << 4) + 14] = Math.floor(
      nBitsTotal / 4294967296
    );
    this._data.words[(nBitsLeft + 64 >>> 9 << 4) + 15] = nBitsTotal;
    this._data.sigBytes = this._data.words.length * 4;
    this._process();
    return this._hash;
  }
}
function sha256base64(message) {
  return new SHA256().finalize(message).toString(Base64);
}

function hash(object, options = {}) {
  const hashed = typeof object === "string" ? object : objectHash(object, options);
  return sha256base64(hashed).slice(0, 10);
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = Object.assign({}, defaults);
  for (const key in baseObject) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function rawHeaders(headers) {
  const rawHeaders2 = [];
  for (const key in headers) {
    if (Array.isArray(headers[key])) {
      for (const h of headers[key]) {
        rawHeaders2.push(key, h);
      }
    } else {
      rawHeaders2.push(key, headers[key]);
    }
  }
  return rawHeaders2;
}
function mergeFns(...functions) {
  return function(...args) {
    for (const fn of functions) {
      fn(...args);
    }
  };
}
function createNotImplementedError(name) {
  throw new Error(`[unenv] ${name} is not implemented yet!`);
}

let defaultMaxListeners = 10;
let EventEmitter$1 = class EventEmitter {
  __unenv__ = true;
  _events = /* @__PURE__ */ Object.create(null);
  _maxListeners;
  static get defaultMaxListeners() {
    return defaultMaxListeners;
  }
  static set defaultMaxListeners(arg) {
    if (typeof arg !== "number" || arg < 0 || Number.isNaN(arg)) {
      throw new RangeError(
        'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + "."
      );
    }
    defaultMaxListeners = arg;
  }
  setMaxListeners(n) {
    if (typeof n !== "number" || n < 0 || Number.isNaN(n)) {
      throw new RangeError(
        'The value of "n" is out of range. It must be a non-negative number. Received ' + n + "."
      );
    }
    this._maxListeners = n;
    return this;
  }
  getMaxListeners() {
    return _getMaxListeners(this);
  }
  emit(type, ...args) {
    if (!this._events[type] || this._events[type].length === 0) {
      return false;
    }
    if (type === "error") {
      let er;
      if (args.length > 0) {
        er = args[0];
      }
      if (er instanceof Error) {
        throw er;
      }
      const err = new Error(
        "Unhandled error." + (er ? " (" + er.message + ")" : "")
      );
      err.context = er;
      throw err;
    }
    for (const _listener of this._events[type]) {
      (_listener.listener || _listener).apply(this, args);
    }
    return true;
  }
  addListener(type, listener) {
    return _addListener(this, type, listener, false);
  }
  on(type, listener) {
    return _addListener(this, type, listener, false);
  }
  prependListener(type, listener) {
    return _addListener(this, type, listener, true);
  }
  once(type, listener) {
    return this.on(type, _wrapOnce(this, type, listener));
  }
  prependOnceListener(type, listener) {
    return this.prependListener(type, _wrapOnce(this, type, listener));
  }
  removeListener(type, listener) {
    return _removeListener(this, type, listener);
  }
  off(type, listener) {
    return this.removeListener(type, listener);
  }
  removeAllListeners(type) {
    return _removeAllListeners(this, type);
  }
  listeners(type) {
    return _listeners(this, type, true);
  }
  rawListeners(type) {
    return _listeners(this, type, false);
  }
  listenerCount(type) {
    return this.rawListeners(type).length;
  }
  eventNames() {
    return Object.keys(this._events);
  }
};
function _addListener(target, type, listener, prepend) {
  _checkListener(listener);
  if (target._events.newListener !== void 0) {
    target.emit("newListener", type, listener.listener || listener);
  }
  if (!target._events[type]) {
    target._events[type] = [];
  }
  if (prepend) {
    target._events[type].unshift(listener);
  } else {
    target._events[type].push(listener);
  }
  const maxListeners = _getMaxListeners(target);
  if (maxListeners > 0 && target._events[type].length > maxListeners && !target._events[type].warned) {
    target._events[type].warned = true;
    const warning = new Error(
      `[unenv] Possible EventEmitter memory leak detected. ${target._events[type].length} ${type} listeners added. Use emitter.setMaxListeners() to increase limit`
    );
    warning.name = "MaxListenersExceededWarning";
    warning.emitter = target;
    warning.type = type;
    warning.count = target._events[type]?.length;
    console.warn(warning);
  }
  return target;
}
function _removeListener(target, type, listener) {
  _checkListener(listener);
  if (!target._events[type] || target._events[type].length === 0) {
    return target;
  }
  const lenBeforeFilter = target._events[type].length;
  target._events[type] = target._events[type].filter((fn) => fn !== listener);
  if (lenBeforeFilter === target._events[type].length) {
    return target;
  }
  if (target._events.removeListener) {
    target.emit("removeListener", type, listener.listener || listener);
  }
  if (target._events[type].length === 0) {
    delete target._events[type];
  }
  return target;
}
function _removeAllListeners(target, type) {
  if (!target._events[type] || target._events[type].length === 0) {
    return target;
  }
  if (target._events.removeListener) {
    for (const _listener of target._events[type]) {
      target.emit("removeListener", type, _listener.listener || _listener);
    }
  }
  delete target._events[type];
  return target;
}
function _wrapOnce(target, type, listener) {
  let fired = false;
  const wrapper = (...args) => {
    if (fired) {
      return;
    }
    target.removeListener(type, wrapper);
    fired = true;
    return args.length === 0 ? listener.call(target) : listener.apply(target, args);
  };
  wrapper.listener = listener;
  return wrapper;
}
function _getMaxListeners(target) {
  return target._maxListeners ?? EventEmitter$1.defaultMaxListeners;
}
function _listeners(target, type, unwrap) {
  let listeners = target._events[type];
  if (typeof listeners === "function") {
    listeners = [listeners];
  }
  return unwrap ? listeners.map((l) => l.listener || l) : listeners;
}
function _checkListener(listener) {
  if (typeof listener !== "function") {
    throw new TypeError(
      'The "listener" argument must be of type Function. Received type ' + typeof listener
    );
  }
}

const EventEmitter = globalThis.EventEmitter || EventEmitter$1;

class _Readable extends EventEmitter {
  __unenv__ = true;
  readableEncoding = null;
  readableEnded = true;
  readableFlowing = false;
  readableHighWaterMark = 0;
  readableLength = 0;
  readableObjectMode = false;
  readableAborted = false;
  readableDidRead = false;
  closed = false;
  errored = null;
  readable = false;
  destroyed = false;
  static from(_iterable, options) {
    return new _Readable(options);
  }
  constructor(_opts) {
    super();
  }
  _read(_size) {
  }
  read(_size) {
  }
  setEncoding(_encoding) {
    return this;
  }
  pause() {
    return this;
  }
  resume() {
    return this;
  }
  isPaused() {
    return true;
  }
  unpipe(_destination) {
    return this;
  }
  unshift(_chunk, _encoding) {
  }
  wrap(_oldStream) {
    return this;
  }
  push(_chunk, _encoding) {
    return false;
  }
  _destroy(_error, _callback) {
    this.removeAllListeners();
  }
  destroy(error) {
    this.destroyed = true;
    this._destroy(error);
    return this;
  }
  pipe(_destenition, _options) {
    return {};
  }
  compose(stream, options) {
    throw new Error("[unenv] Method not implemented.");
  }
  [Symbol.asyncDispose]() {
    this.destroy();
    return Promise.resolve();
  }
  // eslint-disable-next-line require-yield
  async *[Symbol.asyncIterator]() {
    throw createNotImplementedError("Readable.asyncIterator");
  }
  iterator(options) {
    throw createNotImplementedError("Readable.iterator");
  }
  map(fn, options) {
    throw createNotImplementedError("Readable.map");
  }
  filter(fn, options) {
    throw createNotImplementedError("Readable.filter");
  }
  forEach(fn, options) {
    throw createNotImplementedError("Readable.forEach");
  }
  reduce(fn, initialValue, options) {
    throw createNotImplementedError("Readable.reduce");
  }
  find(fn, options) {
    throw createNotImplementedError("Readable.find");
  }
  findIndex(fn, options) {
    throw createNotImplementedError("Readable.findIndex");
  }
  some(fn, options) {
    throw createNotImplementedError("Readable.some");
  }
  toArray(options) {
    throw createNotImplementedError("Readable.toArray");
  }
  every(fn, options) {
    throw createNotImplementedError("Readable.every");
  }
  flatMap(fn, options) {
    throw createNotImplementedError("Readable.flatMap");
  }
  drop(limit, options) {
    throw createNotImplementedError("Readable.drop");
  }
  take(limit, options) {
    throw createNotImplementedError("Readable.take");
  }
  asIndexedPairs(options) {
    throw createNotImplementedError("Readable.asIndexedPairs");
  }
}
const Readable = globalThis.Readable || _Readable;

class _Writable extends EventEmitter {
  __unenv__ = true;
  writable = true;
  writableEnded = false;
  writableFinished = false;
  writableHighWaterMark = 0;
  writableLength = 0;
  writableObjectMode = false;
  writableCorked = 0;
  closed = false;
  errored = null;
  writableNeedDrain = false;
  destroyed = false;
  _data;
  _encoding = "utf-8";
  constructor(_opts) {
    super();
  }
  pipe(_destenition, _options) {
    return {};
  }
  _write(chunk, encoding, callback) {
    if (this.writableEnded) {
      if (callback) {
        callback();
      }
      return;
    }
    if (this._data === void 0) {
      this._data = chunk;
    } else {
      const a = typeof this._data === "string" ? Buffer.from(this._data, this._encoding || encoding || "utf8") : this._data;
      const b = typeof chunk === "string" ? Buffer.from(chunk, encoding || this._encoding || "utf8") : chunk;
      this._data = Buffer.concat([a, b]);
    }
    this._encoding = encoding;
    if (callback) {
      callback();
    }
  }
  _writev(_chunks, _callback) {
  }
  _destroy(_error, _callback) {
  }
  _final(_callback) {
  }
  write(chunk, arg2, arg3) {
    const encoding = typeof arg2 === "string" ? this._encoding : "utf-8";
    const cb = typeof arg2 === "function" ? arg2 : typeof arg3 === "function" ? arg3 : void 0;
    this._write(chunk, encoding, cb);
    return true;
  }
  setDefaultEncoding(_encoding) {
    return this;
  }
  end(arg1, arg2, arg3) {
    const callback = typeof arg1 === "function" ? arg1 : typeof arg2 === "function" ? arg2 : typeof arg3 === "function" ? arg3 : void 0;
    if (this.writableEnded) {
      if (callback) {
        callback();
      }
      return this;
    }
    const data = arg1 === callback ? void 0 : arg1;
    if (data) {
      const encoding = arg2 === callback ? void 0 : arg2;
      this.write(data, encoding, callback);
    }
    this.writableEnded = true;
    this.writableFinished = true;
    this.emit("close");
    this.emit("finish");
    return this;
  }
  cork() {
  }
  uncork() {
  }
  destroy(_error) {
    this.destroyed = true;
    delete this._data;
    this.removeAllListeners();
    return this;
  }
  compose(stream, options) {
    throw new Error("[h3] Method not implemented.");
  }
}
const Writable = globalThis.Writable || _Writable;

const __Duplex = class {
  allowHalfOpen = true;
  _destroy;
  constructor(readable = new Readable(), writable = new Writable()) {
    Object.assign(this, readable);
    Object.assign(this, writable);
    this._destroy = mergeFns(readable._destroy, writable._destroy);
  }
};
function getDuplex() {
  Object.assign(__Duplex.prototype, Readable.prototype);
  Object.assign(__Duplex.prototype, Writable.prototype);
  return __Duplex;
}
const _Duplex = /* @__PURE__ */ getDuplex();
const Duplex = globalThis.Duplex || _Duplex;

class Socket extends Duplex {
  __unenv__ = true;
  bufferSize = 0;
  bytesRead = 0;
  bytesWritten = 0;
  connecting = false;
  destroyed = false;
  pending = false;
  localAddress = "";
  localPort = 0;
  remoteAddress = "";
  remoteFamily = "";
  remotePort = 0;
  autoSelectFamilyAttemptedAddresses = [];
  readyState = "readOnly";
  constructor(_options) {
    super();
  }
  write(_buffer, _arg1, _arg2) {
    return false;
  }
  connect(_arg1, _arg2, _arg3) {
    return this;
  }
  end(_arg1, _arg2, _arg3) {
    return this;
  }
  setEncoding(_encoding) {
    return this;
  }
  pause() {
    return this;
  }
  resume() {
    return this;
  }
  setTimeout(_timeout, _callback) {
    return this;
  }
  setNoDelay(_noDelay) {
    return this;
  }
  setKeepAlive(_enable, _initialDelay) {
    return this;
  }
  address() {
    return {};
  }
  unref() {
    return this;
  }
  ref() {
    return this;
  }
  destroySoon() {
    this.destroy();
  }
  resetAndDestroy() {
    const err = new Error("ERR_SOCKET_CLOSED");
    err.code = "ERR_SOCKET_CLOSED";
    this.destroy(err);
    return this;
  }
}

class IncomingMessage extends Readable {
  __unenv__ = {};
  aborted = false;
  httpVersion = "1.1";
  httpVersionMajor = 1;
  httpVersionMinor = 1;
  complete = true;
  connection;
  socket;
  headers = {};
  trailers = {};
  method = "GET";
  url = "/";
  statusCode = 200;
  statusMessage = "";
  closed = false;
  errored = null;
  readable = false;
  constructor(socket) {
    super();
    this.socket = this.connection = socket || new Socket();
  }
  get rawHeaders() {
    return rawHeaders(this.headers);
  }
  get rawTrailers() {
    return [];
  }
  setTimeout(_msecs, _callback) {
    return this;
  }
  get headersDistinct() {
    return _distinct(this.headers);
  }
  get trailersDistinct() {
    return _distinct(this.trailers);
  }
}
function _distinct(obj) {
  const d = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key) {
      d[key] = (Array.isArray(value) ? value : [value]).filter(
        Boolean
      );
    }
  }
  return d;
}

class ServerResponse extends Writable {
  __unenv__ = true;
  statusCode = 200;
  statusMessage = "";
  upgrading = false;
  chunkedEncoding = false;
  shouldKeepAlive = false;
  useChunkedEncodingByDefault = false;
  sendDate = false;
  finished = false;
  headersSent = false;
  strictContentLength = false;
  connection = null;
  socket = null;
  req;
  _headers = {};
  constructor(req) {
    super();
    this.req = req;
  }
  assignSocket(socket) {
    socket._httpMessage = this;
    this.socket = socket;
    this.connection = socket;
    this.emit("socket", socket);
    this._flush();
  }
  _flush() {
    this.flushHeaders();
  }
  detachSocket(_socket) {
  }
  writeContinue(_callback) {
  }
  writeHead(statusCode, arg1, arg2) {
    if (statusCode) {
      this.statusCode = statusCode;
    }
    if (typeof arg1 === "string") {
      this.statusMessage = arg1;
      arg1 = void 0;
    }
    const headers = arg2 || arg1;
    if (headers) {
      if (Array.isArray(headers)) ; else {
        for (const key in headers) {
          this.setHeader(key, headers[key]);
        }
      }
    }
    this.headersSent = true;
    return this;
  }
  writeProcessing() {
  }
  setTimeout(_msecs, _callback) {
    return this;
  }
  appendHeader(name, value) {
    name = name.toLowerCase();
    const current = this._headers[name];
    const all = [
      ...Array.isArray(current) ? current : [current],
      ...Array.isArray(value) ? value : [value]
    ].filter(Boolean);
    this._headers[name] = all.length > 1 ? all : all[0];
    return this;
  }
  setHeader(name, value) {
    this._headers[name.toLowerCase()] = value;
    return this;
  }
  getHeader(name) {
    return this._headers[name.toLowerCase()];
  }
  getHeaders() {
    return this._headers;
  }
  getHeaderNames() {
    return Object.keys(this._headers);
  }
  hasHeader(name) {
    return name.toLowerCase() in this._headers;
  }
  removeHeader(name) {
    delete this._headers[name.toLowerCase()];
  }
  addTrailers(_headers) {
  }
  flushHeaders() {
  }
  writeEarlyHints(_headers, cb) {
    if (typeof cb === "function") {
      cb();
    }
  }
}

function hasProp$1(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

var __defProp$2$1 = Object.defineProperty;
var __defNormalProp$2$1 = (obj, key, value) => key in obj ? __defProp$2$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$2$1 = (obj, key, value) => {
  __defNormalProp$2$1(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
let H3Error$1 = class H3Error extends Error {
  constructor(message, opts = {}) {
    super(message, opts);
    __publicField$2$1(this, "statusCode", 500);
    __publicField$2$1(this, "fatal", false);
    __publicField$2$1(this, "unhandled", false);
    __publicField$2$1(this, "statusMessage");
    __publicField$2$1(this, "data");
    __publicField$2$1(this, "cause");
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode$1(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage$1(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
};
__publicField$2$1(H3Error$1, "__h3_error__", true);
function createError$2(input) {
  if (typeof input === "string") {
    return new H3Error$1(input);
  }
  if (isError$1(input)) {
    return input;
  }
  const err = new H3Error$1(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp$1(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode$1(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode$1(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage$1(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError$1(error) ? error : createError$2(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus$1(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES$1.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError$1(input) {
  return input?.constructor?.__h3_error__ === true;
}
function isMethod$1(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod$1(event, expected, allowHead) {
  if (!isMethod$1(event, expected)) {
    throw createError$2({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders$1(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader$1(event, name) {
  const headers = getRequestHeaders$1(event);
  const value = headers[name.toLowerCase()];
  return value;
}

const RawBodySymbol$1 = Symbol.for("h3RawBody");
const PayloadMethods$1$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody$1(event, encoding = "utf8") {
  assertMethod$1(event, PayloadMethods$1$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol$1] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !String(event.node.req.headers["transfer-encoding"] ?? "").split(",").map((e) => e.trim()).filter(Boolean).includes("chunked")) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol$1] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream$1(event) {
  if (!PayloadMethods$1$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol$1 in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody$1(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= opts.modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES$1 = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS$1 = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage$1(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS$1, "");
}
function sanitizeStatusCode$1(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}
function splitCookiesString$1(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString$1(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer$1 = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send$1(event, data, type) {
  if (type) {
    defaultContentType$1(event, type);
  }
  return new Promise((resolve) => {
    defer$1(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode$1(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus$1(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode$1(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage$1(text);
  }
}
function defaultContentType$1(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect$1(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode$1(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send$1(event, html, MIMES$1.html);
}
function getResponseHeader$1(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader$1(event, name, value) {
  event.node.res.setHeader(name, value);
}
function appendResponseHeader$1(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader$1(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream$1(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp$1(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp$1(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
function sendWebResponse$1(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString$1(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode$1(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage$1(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream$1(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream$1(event);
      duplex = "half";
    } else {
      body = await readRawBody$1(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$2({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode$1(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage$1(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString$1(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders$1(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name)) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    for (const [key, value] of Object.entries(input)) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

var __defProp$3 = Object.defineProperty;
var __defNormalProp$3 = (obj, key, value) => key in obj ? __defProp$3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$3 = (obj, key, value) => {
  __defNormalProp$3(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
let H3Event$1 = class H3Event {
  constructor(req, res) {
    __publicField$3(this, "__is_event__", true);
    // Context
    __publicField$3(this, "node");
    // Node
    __publicField$3(this, "web");
    // Web
    __publicField$3(this, "context", {});
    // Shared
    // Request
    __publicField$3(this, "_method");
    __publicField$3(this, "_path");
    __publicField$3(this, "_headers");
    __publicField$3(this, "_requestBody");
    // Response
    __publicField$3(this, "_handled", false);
    // Hooks
    __publicField$3(this, "_onBeforeResponseCalled");
    __publicField$3(this, "_onAfterResponseCalled");
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders$1(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse$1(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
};
function isEvent(input) {
  return hasProp$1(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event$1(req, res);
}
function _normalizeNodeHeaders$1(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler$1(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray$1(handler.onRequest),
    onBeforeResponse: _normalizeArray$1(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler$1(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray$1(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler$1(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler$1 = defineEventHandler$1;
function isEventHandler(input) {
  return hasProp$1(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  if (!isEventHandler(input)) {
    console.warn(
      "[h3] Implicit event handler conversion is deprecated. Use `eventHandler()` or `fromNodeMiddleware()` to define event handlers.",
      _route && _route !== "/" ? `
     Route: ${_route}` : "",
      `
     Handler: ${input}`
    );
  }
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler$1((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler$1(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _reqPath = event._path || event.node.req.url || "/";
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$2({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse$1(event, val);
    }
    if (isStream(val)) {
      return sendStream$1(event, val);
    }
    if (val.buffer) {
      return send$1(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send$1(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$2(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send$1(event, val, MIMES$1.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send$1(event, JSON.stringify(val, void 0, jsonSpace), MIMES$1.json);
  }
  if (valType === "bigint") {
    return send$1(event, val.toString(), MIMES$1.json);
  }
  throw createError$2({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler, void 0, path);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$2({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$2({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler$1((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$2(_error);
      if (!isError$1(_error)) {
        error.unhandled = true;
      }
      setResponseStatus$1(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

const s=globalThis.Headers,i$1=globalThis.AbortController,l$1=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses$1 = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch$1(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        context.options.body = typeof context.options.body === "string" ? context.options.body : JSON.stringify(context.options.body);
        context.options.headers = new Headers(context.options.headers || {});
        if (!context.options.headers.has("content-type")) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses$1.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch$1({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l$1;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new http__default.Agent(agentOptions);
  const httpsAgent = new node_https__default.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l$1(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch$1 = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i$1;
createFetch$1({ fetch: fetch$1, Headers: Headers$1, AbortController: AbortController$1 });

const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createCall(handle) {
  return function callHandle(context) {
    const req = new IncomingMessage();
    const res = new ServerResponse(req);
    req.url = context.url || "/";
    req.method = context.method || "GET";
    req.headers = {};
    if (context.headers) {
      const headerEntries = typeof context.headers.entries === "function" ? context.headers.entries() : Object.entries(context.headers);
      for (const [name, value] of headerEntries) {
        if (!value) {
          continue;
        }
        req.headers[name.toLowerCase()] = value;
      }
    }
    req.headers.host = req.headers.host || context.host || "localhost";
    req.connection.encrypted = // @ts-ignore
    req.connection.encrypted || context.protocol === "https";
    req.body = context.body || null;
    req.__unenv__ = context.context;
    return handle(req, res).then(() => {
      let body = res._data;
      if (nullBodyResponses.has(res.statusCode) || req.method.toUpperCase() === "HEAD") {
        body = null;
        delete res._headers["content-length"];
      }
      const r = {
        body,
        headers: res._headers,
        status: res.statusCode,
        statusText: res.statusMessage
      };
      req.destroy();
      res.destroy();
      return r;
    });
  };
}

function createFetch(call, _fetch = global.fetch) {
  return async function ufetch(input, init) {
    const url = input.toString();
    if (!url.startsWith("/")) {
      return _fetch(url, init);
    }
    try {
      const r = await call({ url, ...init });
      return new Response(r.body, {
        status: r.status,
        statusText: r.statusText,
        headers: Object.fromEntries(
          Object.entries(r.headers).map(([name, value]) => [
            name,
            Array.isArray(value) ? value.join(",") : String(value) || ""
          ])
        )
      });
    } catch (error) {
      return new Response(error.toString(), {
        status: Number.parseInt(error.statusCode || error.code) || 500,
        statusText: error.statusText
      });
    }
  };
}

function hasReqHeader(event, name, includes) {
  const value = getRequestHeader$1(event, name);
  return value && typeof value === "string" && value.toLowerCase().includes(includes);
}
function isJsonRequest(event) {
  if (hasReqHeader(event, "accept", "text/html")) {
    return false;
  }
  return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function normalizeError(error, isDev) {
  const cwd = typeof process.cwd === "function" ? process.cwd() : "/";
  const stack = (error.unhandled || error.fatal) ? [] : (error.stack || "").split("\n").splice(1).filter((line) => line.includes("at ")).map((line) => {
    const text = line.replace(cwd + "/", "./").replace("webpack:/", "").replace("file://", "").trim();
    return {
      text,
      internal: line.includes("node_modules") && !line.includes(".cache") || line.includes("internal") || line.includes("new Promise")
    };
  });
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage ?? (statusCode === 404 ? "Not Found" : "");
  const message = error.unhandled ? "internal server error" : error.message || error.toString();
  return {
    stack,
    statusCode,
    statusMessage,
    message
  };
}
function _captureError(error, type) {
  console.error(`[nitro] [${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString$1(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function defineNitroErrorHandler(handler) {
  return handler;
}
const errorHandler = defineNitroErrorHandler(
  function defaultNitroErrorHandler(error, event) {
    const { stack, statusCode, statusMessage, message } = normalizeError(
      error);
    const errorObject = {
      url: event.path || "",
      statusCode,
      statusMessage,
      message,
      stack: void 0
    };
    if (error.unhandled || error.fatal) {
      const tags = [
        "[nitro]",
        "[request error]",
        error.unhandled && "[unhandled]",
        error.fatal && "[fatal]"
      ].filter(Boolean).join(" ");
      console.error(
        tags,
        error.message + "\n" + stack.map((l) => "  " + l.text).join("  \n")
      );
    }
    if (statusCode === 404) {
      setResponseHeader$1(event, "Cache-Control", "no-cache");
    }
    setResponseStatus$1(event, statusCode, statusMessage);
    if (isJsonRequest(event)) {
      setResponseHeader$1(event, "Content-Type", "application/json");
      return send$1(event, JSON.stringify(errorObject));
    }
    setResponseHeader$1(event, "Content-Type", "text/html");
    return send$1(event, renderHTMLError(errorObject));
  }
);
function renderHTMLError(error) {
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Request Error";
  return `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${statusCode} ${statusMessage}</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico/css/pico.min.css">
  </head>
  <body>
    <main class="container">
      <dialog open>
        <article>
          <header>
            <h2>${statusCode} ${statusMessage}</h2>
          </header>
          <code>
            ${error.message}<br><br>
            ${"\n" + (error.stack || []).map((i) => `&nbsp;&nbsp;${i}`).join("<br>")}
          </code>
          <footer>
            <a href="/" onclick="event.preventDefault();history.back();">Go Back</a>
          </footer>
        </article>
      </dialog>
    </main>
  </body>
</html>
`;
}

const appConfig$1 = {"name":"vinxi","routers":[{"name":"public","type":"static","base":"/","dir":"./public","root":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE","order":0,"outDir":"C:/Users/Victus/Downloads/WEB/WEB SITE/.vinxi/build/public"},{"name":"ssr","type":"http","link":{"client":"client"},"handler":"src/entry-server.jsx","middleware":"src/middleware.jsx","extensions":["js","jsx","ts","tsx"],"target":"server","root":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE","base":"/","outDir":"C:/Users/Victus/Downloads/WEB/WEB SITE/.vinxi/build/ssr","order":1},{"name":"client","type":"client","base":"/_build","handler":"src/entry-client.jsx","extensions":["js","jsx","ts","tsx"],"target":"browser","root":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE","outDir":"C:/Users/Victus/Downloads/WEB/WEB SITE/.vinxi/build/client","order":2},{"name":"server-fns","type":"http","base":"/_server","handler":"node_modules/@solidjs/start/dist/runtime/server-handler.js","middleware":"src/middleware.jsx","target":"server","root":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE","outDir":"C:/Users/Victus/Downloads/WEB/WEB SITE/.vinxi/build/server-fns","order":3}],"server":{"compressPublicAssets":{"brotli":true},"routeRules":{"/_build/assets/**":{"headers":{"cache-control":"public, immutable, max-age=31536000"}}},"experimental":{"asyncContext":true}},"root":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE"};
				const buildManifest = {"ssr":{"_GrafikTrent-D7trzM2P.js":{"file":"assets/GrafikTrent-D7trzM2P.js","name":"GrafikTrent"},"_PageHeader-D4REBsYq.js":{"file":"assets/PageHeader-D4REBsYq.js","name":"PageHeader","imports":["_auth.context-BJNpgmHi.js","_index-BP-m5hjT.js"]},"_SimToggle-DND31_kE.js":{"file":"assets/SimToggle-DND31_kE.js","name":"SimToggle"},"_auth.context-BJNpgmHi.js":{"file":"assets/auth.context-BJNpgmHi.js","name":"auth.context","imports":["_routing-CPHHXbp7.js"]},"_components-SsghoEtJ.js":{"file":"assets/components-SsghoEtJ.js","name":"components","imports":["_routing-CPHHXbp7.js"]},"_content.layout-CFGC4ZWq.js":{"file":"assets/content.layout-CFGC4ZWq.js","name":"content.layout"},"_data.context-B-FgE1Z0.js":{"file":"assets/data.context-B-FgE1Z0.js","name":"data.context","imports":["_auth.context-BJNpgmHi.js"]},"_index-BP-m5hjT.js":{"file":"assets/index-BP-m5hjT.js","name":"index"},"_live-source-O3WwJ6ni.js":{"file":"assets/live-source-O3WwJ6ni.js","name":"live-source","imports":["_index-BP-m5hjT.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js"]},"_routing-CPHHXbp7.js":{"file":"assets/routing-CPHHXbp7.js","name":"routing"},"_sidebar.responsive-DiHZ2p26.js":{"file":"assets/sidebar.responsive-DiHZ2p26.js","name":"sidebar.responsive","imports":["_auth.context-BJNpgmHi.js","_index-BP-m5hjT.js","_routing-CPHHXbp7.js"]},"_smartgrid-DFx68aFs.js":{"file":"assets/smartgrid-DFx68aFs.js","name":"smartgrid"},"_wrapper.histories-BudJrQcM.js":{"file":"assets/wrapper.histories-BudJrQcM.js","name":"wrapper.histories","imports":["_auth.context-BJNpgmHi.js"]},"src/routes/[...404].jsx?pick=default&pick=$css":{"file":"_...404_.js","name":"_...404_","src":"src/routes/[...404].jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_components-SsghoEtJ.js","_routing-CPHHXbp7.js"]},"src/routes/about.jsx?pick=default&pick=$css":{"file":"about.js","name":"about","src":"src/routes/about.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true},"src/routes/dashboard.jsx?pick=default&pick=$css":{"file":"dashboard.js","name":"dashboard","src":"src/routes/dashboard.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_auth.context-BJNpgmHi.js","_PageHeader-D4REBsYq.js","_index-BP-m5hjT.js","_sidebar.responsive-DiHZ2p26.js","_smartgrid-DFx68aFs.js","_content.layout-CFGC4ZWq.js","_routing-CPHHXbp7.js"],"css":["assets/dashboard-BQfM-Iuk.css"]},"src/routes/histories/offgrid.jsx?pick=default&pick=$css":{"file":"offgrid.js","name":"offgrid","src":"src/routes/histories/offgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_auth.context-BJNpgmHi.js","_wrapper.histories-BudJrQcM.js","_routing-CPHHXbp7.js"]},"src/routes/histories/ongrid.jsx?pick=default&pick=$css":{"file":"ongrid.js","name":"ongrid","src":"src/routes/histories/ongrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_wrapper.histories-BudJrQcM.js","_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"]},"src/routes/histories/pltb.jsx?pick=default&pick=$css":{"file":"pltb2.js","name":"pltb","src":"src/routes/histories/pltb.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_auth.context-BJNpgmHi.js","_wrapper.histories-BudJrQcM.js","_routing-CPHHXbp7.js"]},"src/routes/histories/pltmh.jsx?pick=default&pick=$css":{"file":"pltmh2.js","name":"pltmh","src":"src/routes/histories/pltmh.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_auth.context-BJNpgmHi.js","_wrapper.histories-BudJrQcM.js","_routing-CPHHXbp7.js"]},"src/routes/histories/pv.jsx?pick=default&pick=$css":{"file":"pv.js","name":"pv","src":"src/routes/histories/pv.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_wrapper.histories-BudJrQcM.js","_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"]},"src/routes/index.jsx?pick=default&pick=$css":{"file":"index.js","name":"index","src":"src/routes/index.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"]},"src/routes/login.jsx?pick=default&pick=$css":{"file":"login.js","name":"login","src":"src/routes/login.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"],"css":["assets/login-CkqLVSAh.css"]},"src/routes/pltb.jsx?pick=default&pick=$css":{"file":"pltb.js","name":"pltb","src":"src/routes/pltb.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_PageHeader-D4REBsYq.js","_index-BP-m5hjT.js","_live-source-O3WwJ6ni.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_content.layout-CFGC4ZWq.js","_routing-CPHHXbp7.js"]},"src/routes/pltmh.jsx?pick=default&pick=$css":{"file":"pltmh.js","name":"pltmh","src":"src/routes/pltmh.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_PageHeader-D4REBsYq.js","_index-BP-m5hjT.js","_live-source-O3WwJ6ni.js","_SimToggle-DND31_kE.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_content.layout-CFGC4ZWq.js","_routing-CPHHXbp7.js"]},"src/routes/plts/index.jsx?pick=default&pick=$css":{"file":"index2.js","name":"index","src":"src/routes/plts/index.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_PageHeader-D4REBsYq.js","_index-BP-m5hjT.js","_live-source-O3WwJ6ni.js","_SimToggle-DND31_kE.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_components-SsghoEtJ.js","_content.layout-CFGC4ZWq.js","_routing-CPHHXbp7.js"]},"src/routes/plts/offgrid.jsx?pick=default&pick=$css":{"file":"offgrid2.js","name":"offgrid","src":"src/routes/plts/offgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_GrafikTrent-D7trzM2P.js","_data.context-B-FgE1Z0.js","_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"]},"src/routes/plts/ongrid.jsx?pick=default&pick=$css":{"file":"ongrid2.js","name":"ongrid","src":"src/routes/plts/ongrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_data.context-B-FgE1Z0.js","_auth.context-BJNpgmHi.js","_GrafikTrent-D7trzM2P.js","_routing-CPHHXbp7.js"]},"src/routes/plts/pv.jsx?pick=default&pick=$css":{"file":"pv2.js","name":"pv","src":"src/routes/plts/pv.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_components-SsghoEtJ.js","_routing-CPHHXbp7.js"]},"src/routes/profile.jsx?pick=default&pick=$css":{"file":"profile.js","name":"profile","src":"src/routes/profile.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_routing-CPHHXbp7.js"]},"src/routes/smartgrid.jsx?pick=default&pick=$css":{"file":"smartgrid.js","name":"smartgrid","src":"src/routes/smartgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_PageHeader-D4REBsYq.js","_index-BP-m5hjT.js","_smartgrid-DFx68aFs.js","_auth.context-BJNpgmHi.js","_routing-CPHHXbp7.js"],"css":["assets/smartgrid-DlkFyV5C.css"]},"src/routes/users.jsx?pick=default&pick=$css":{"file":"users.js","name":"users","src":"src/routes/users.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CFGC4ZWq.js","_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_routing-CPHHXbp7.js"]},"virtual:$vinxi/handler/ssr":{"file":"ssr.js","name":"ssr","src":"virtual:$vinxi/handler/ssr","isEntry":true,"imports":["_auth.context-BJNpgmHi.js","_data.context-B-FgE1Z0.js","_routing-CPHHXbp7.js","_sidebar.responsive-DiHZ2p26.js","_index-BP-m5hjT.js"],"dynamicImports":["src/routes/about.jsx?pick=default&pick=$css","src/routes/about.jsx?pick=default&pick=$css","src/routes/dashboard.jsx?pick=default&pick=$css","src/routes/dashboard.jsx?pick=default&pick=$css","src/routes/index.jsx?pick=default&pick=$css","src/routes/index.jsx?pick=default&pick=$css","src/routes/login.jsx?pick=default&pick=$css","src/routes/login.jsx?pick=default&pick=$css","src/routes/pltb.jsx?pick=default&pick=$css","src/routes/pltb.jsx?pick=default&pick=$css","src/routes/pltmh.jsx?pick=default&pick=$css","src/routes/pltmh.jsx?pick=default&pick=$css","src/routes/profile.jsx?pick=default&pick=$css","src/routes/profile.jsx?pick=default&pick=$css","src/routes/smartgrid.jsx?pick=default&pick=$css","src/routes/smartgrid.jsx?pick=default&pick=$css","src/routes/users.jsx?pick=default&pick=$css","src/routes/users.jsx?pick=default&pick=$css","src/routes/[...404].jsx?pick=default&pick=$css","src/routes/[...404].jsx?pick=default&pick=$css","src/routes/histories/offgrid.jsx?pick=default&pick=$css","src/routes/histories/offgrid.jsx?pick=default&pick=$css","src/routes/histories/ongrid.jsx?pick=default&pick=$css","src/routes/histories/ongrid.jsx?pick=default&pick=$css","src/routes/histories/pltb.jsx?pick=default&pick=$css","src/routes/histories/pltb.jsx?pick=default&pick=$css","src/routes/histories/pltmh.jsx?pick=default&pick=$css","src/routes/histories/pltmh.jsx?pick=default&pick=$css","src/routes/histories/pv.jsx?pick=default&pick=$css","src/routes/histories/pv.jsx?pick=default&pick=$css","src/routes/plts/index.jsx?pick=default&pick=$css","src/routes/plts/index.jsx?pick=default&pick=$css","src/routes/plts/offgrid.jsx?pick=default&pick=$css","src/routes/plts/offgrid.jsx?pick=default&pick=$css","src/routes/plts/ongrid.jsx?pick=default&pick=$css","src/routes/plts/ongrid.jsx?pick=default&pick=$css","src/routes/plts/pv.jsx?pick=default&pick=$css","src/routes/plts/pv.jsx?pick=default&pick=$css"],"css":["assets/ssr-DosVPzL-.css"]}},"client":{"_GrafikTrent-CsV4vNM2.js":{"file":"assets/GrafikTrent-CsV4vNM2.js","name":"GrafikTrent","imports":["_web-DUor_dFZ.js","_preload-helper-CM3UJVvY.js"],"dynamicImports":["_apexcharts.common-CHlwIwOl.js"]},"_PageHeader-Ep2l3wMm.js":{"file":"assets/PageHeader-Ep2l3wMm.js","name":"PageHeader","imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_index-CR8mkBzH.js"]},"_SimToggle-Dn2UZlCk.js":{"file":"assets/SimToggle-Dn2UZlCk.js","name":"SimToggle","imports":["_web-DUor_dFZ.js"]},"__commonjsHelpers-C4iS2aBk.js":{"file":"assets/_commonjsHelpers-C4iS2aBk.js","name":"_commonjsHelpers"},"_apexcharts.common-CHlwIwOl.js":{"file":"assets/apexcharts.common-CHlwIwOl.js","name":"apexcharts.common","isDynamicEntry":true,"imports":["__commonjsHelpers-C4iS2aBk.js"]},"_auth.context-C3Qb0CLa.js":{"file":"assets/auth.context-C3Qb0CLa.js","name":"auth.context","imports":["_web-DUor_dFZ.js","_routing-DiycDyvT.js"]},"_components-Cgpa5VTl.js":{"file":"assets/components-Cgpa5VTl.js","name":"components","imports":["_web-DUor_dFZ.js","_routing-DiycDyvT.js"]},"_content.layout-CjitRkW6.js":{"file":"assets/content.layout-CjitRkW6.js","name":"content.layout","imports":["_web-DUor_dFZ.js"]},"_data.context-BEaPVehj.js":{"file":"assets/data.context-BEaPVehj.js","name":"data.context","imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_store-CxWXdQBi.js"]},"_index-CJSZi9UN.js":{"file":"assets/index-CJSZi9UN.js","name":"index","imports":["__commonjsHelpers-C4iS2aBk.js"]},"_index-CR8mkBzH.js":{"file":"assets/index-CR8mkBzH.js","name":"index","imports":["_web-DUor_dFZ.js"]},"_index-CfxiQAHA.js":{"file":"assets/index-CfxiQAHA.js","name":"index","imports":["_web-DUor_dFZ.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_live-source-Cosn-BwJ.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js"]},"_live-source-Cosn-BwJ.js":{"file":"assets/live-source-Cosn-BwJ.js","name":"live-source","imports":["_preload-helper-CM3UJVvY.js","_web-DUor_dFZ.js","_index-CR8mkBzH.js","_index-CJSZi9UN.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js"],"dynamicImports":["node_modules/three/build/three.module.js","node_modules/three/examples/jsm/controls/OrbitControls.js","_apexcharts.common-CHlwIwOl.js"]},"_preload-helper-CM3UJVvY.js":{"file":"assets/preload-helper-CM3UJVvY.js","name":"preload-helper"},"_routing-DiycDyvT.js":{"file":"assets/routing-DiycDyvT.js","name":"routing","imports":["_web-DUor_dFZ.js"]},"_sidebar.responsive-CYAwW_mB.js":{"file":"assets/sidebar.responsive-CYAwW_mB.js","name":"sidebar.responsive","imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_index-CR8mkBzH.js","_routing-DiycDyvT.js"]},"_smartgrid-DU2se6fk.js":{"file":"assets/smartgrid-DU2se6fk.js","name":"smartgrid"},"_store-CxWXdQBi.js":{"file":"assets/store-CxWXdQBi.js","name":"store","imports":["_web-DUor_dFZ.js"]},"_web-DUor_dFZ.js":{"file":"assets/web-DUor_dFZ.js","name":"web"},"_wrapper.histories-CsToEv1m.js":{"file":"assets/wrapper.histories-CsToEv1m.js","name":"wrapper.histories","imports":["_web-DUor_dFZ.js","_store-CxWXdQBi.js","_index-CJSZi9UN.js","_auth.context-C3Qb0CLa.js"]},"node_modules/three/build/three.module.js":{"file":"assets/three.module-AHad8qPC.js","name":"three.module","src":"node_modules/three/build/three.module.js","isDynamicEntry":true},"node_modules/three/examples/jsm/controls/OrbitControls.js":{"file":"assets/OrbitControls-DBnBN1DF.js","name":"OrbitControls","src":"node_modules/three/examples/jsm/controls/OrbitControls.js","isDynamicEntry":true,"imports":["node_modules/three/build/three.module.js"]},"node_modules/three/examples/jsm/renderers/SVGRenderer.js":{"file":"assets/SVGRenderer-C8RCmimK.js","name":"SVGRenderer","src":"node_modules/three/examples/jsm/renderers/SVGRenderer.js","isDynamicEntry":true,"imports":["node_modules/three/build/three.module.js"]},"src/routes/[...404].jsx?pick=default&pick=$css":{"file":"assets/_...404_-QJyUKsS7.js","name":"_...404_","src":"src/routes/[...404].jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_components-Cgpa5VTl.js","_routing-DiycDyvT.js"]},"src/routes/about.jsx?pick=default&pick=$css":{"file":"assets/about-JcSAKsV6.js","name":"about","src":"src/routes/about.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js"]},"src/routes/dashboard.jsx?pick=default&pick=$css":{"file":"assets/dashboard-DhqlxFd6.js","name":"dashboard","src":"src/routes/dashboard.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_sidebar.responsive-CYAwW_mB.js","_smartgrid-DU2se6fk.js","_content.layout-CjitRkW6.js","_routing-DiycDyvT.js"],"css":["assets/dashboard-BQfM-Iuk.css"]},"src/routes/histories/offgrid.jsx?pick=default&pick=$css":{"file":"assets/offgrid-XsLzT1rO.js","name":"offgrid","src":"src/routes/histories/offgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CJSZi9UN.js","_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_wrapper.histories-CsToEv1m.js","__commonjsHelpers-C4iS2aBk.js","_routing-DiycDyvT.js","_store-CxWXdQBi.js"]},"src/routes/histories/ongrid.jsx?pick=default&pick=$css":{"file":"assets/ongrid-C34Iv3S0.js","name":"ongrid","src":"src/routes/histories/ongrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CJSZi9UN.js","_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_wrapper.histories-CsToEv1m.js","_auth.context-C3Qb0CLa.js","__commonjsHelpers-C4iS2aBk.js","_store-CxWXdQBi.js","_routing-DiycDyvT.js"]},"src/routes/histories/pltb.jsx?pick=default&pick=$css":{"file":"assets/pltb-BXueWb6W.js","name":"pltb","src":"src/routes/histories/pltb.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CJSZi9UN.js","_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_wrapper.histories-CsToEv1m.js","__commonjsHelpers-C4iS2aBk.js","_routing-DiycDyvT.js","_store-CxWXdQBi.js"]},"src/routes/histories/pltmh.jsx?pick=default&pick=$css":{"file":"assets/pltmh-B_hB3BXP.js","name":"pltmh","src":"src/routes/histories/pltmh.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CJSZi9UN.js","_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_wrapper.histories-CsToEv1m.js","__commonjsHelpers-C4iS2aBk.js","_routing-DiycDyvT.js","_store-CxWXdQBi.js"]},"src/routes/histories/pv.jsx?pick=default&pick=$css":{"file":"assets/pv-DViKEIEO.js","name":"pv","src":"src/routes/histories/pv.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CJSZi9UN.js","_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_wrapper.histories-CsToEv1m.js","_auth.context-C3Qb0CLa.js","__commonjsHelpers-C4iS2aBk.js","_store-CxWXdQBi.js","_routing-DiycDyvT.js"]},"src/routes/index.jsx?pick=default&pick=$css":{"file":"assets/index-DC96Xcu_.js","name":"index","src":"src/routes/index.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_routing-DiycDyvT.js"]},"src/routes/login.jsx?pick=default&pick=$css":{"file":"assets/login-CruD4wJa.js","name":"login","src":"src/routes/login.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_routing-DiycDyvT.js"],"css":["assets/login-CkqLVSAh.css"]},"src/routes/pltb.jsx?pick=default&pick=$css":{"file":"assets/pltb-YeW5lMPM.js","name":"pltb","src":"src/routes/pltb.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_index-CfxiQAHA.js","_content.layout-CjitRkW6.js","_auth.context-C3Qb0CLa.js","_routing-DiycDyvT.js","_web-DUor_dFZ.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_live-source-Cosn-BwJ.js","_preload-helper-CM3UJVvY.js","_index-CJSZi9UN.js","__commonjsHelpers-C4iS2aBk.js","_data.context-BEaPVehj.js","_store-CxWXdQBi.js"]},"src/routes/pltmh.jsx?pick=default&pick=$css":{"file":"assets/pltmh-DsGaGXXb.js","name":"pltmh","src":"src/routes/pltmh.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_live-source-Cosn-BwJ.js","_SimToggle-Dn2UZlCk.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js","_content.layout-CjitRkW6.js","_routing-DiycDyvT.js","_preload-helper-CM3UJVvY.js","_index-CJSZi9UN.js","__commonjsHelpers-C4iS2aBk.js","_store-CxWXdQBi.js"]},"src/routes/plts/index.jsx?pick=default&pick=$css":{"file":"assets/index-CD4TJVBk.js","name":"index","src":"src/routes/plts/index.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_live-source-Cosn-BwJ.js","_SimToggle-Dn2UZlCk.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js","_components-Cgpa5VTl.js","_content.layout-CjitRkW6.js","_routing-DiycDyvT.js","_preload-helper-CM3UJVvY.js","_index-CJSZi9UN.js","__commonjsHelpers-C4iS2aBk.js","_store-CxWXdQBi.js"]},"src/routes/plts/offgrid.jsx?pick=default&pick=$css":{"file":"assets/offgrid-Crc1lgu3.js","name":"offgrid","src":"src/routes/plts/offgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_GrafikTrent-CsV4vNM2.js","_data.context-BEaPVehj.js","_auth.context-C3Qb0CLa.js","_routing-DiycDyvT.js","_preload-helper-CM3UJVvY.js","_store-CxWXdQBi.js"]},"src/routes/plts/ongrid.jsx?pick=default&pick=$css":{"file":"assets/ongrid-DjpItZSr.js","name":"ongrid","src":"src/routes/plts/ongrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_data.context-BEaPVehj.js","_auth.context-C3Qb0CLa.js","_GrafikTrent-CsV4vNM2.js","_routing-DiycDyvT.js","_store-CxWXdQBi.js","_preload-helper-CM3UJVvY.js"]},"src/routes/plts/pv.jsx?pick=default&pick=$css":{"file":"assets/pv-B-M5Re1k.js","name":"pv","src":"src/routes/plts/pv.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_components-Cgpa5VTl.js","_routing-DiycDyvT.js"]},"src/routes/profile.jsx?pick=default&pick=$css":{"file":"assets/profile-C7Zhpp6h.js","name":"profile","src":"src/routes/profile.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CjitRkW6.js","_index-CfxiQAHA.js","_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_live-source-Cosn-BwJ.js","_preload-helper-CM3UJVvY.js","_index-CJSZi9UN.js","__commonjsHelpers-C4iS2aBk.js","_data.context-BEaPVehj.js","_store-CxWXdQBi.js","_routing-DiycDyvT.js"]},"src/routes/smartgrid.jsx?pick=default&pick=$css":{"file":"assets/smartgrid-OjWjylVg.js","name":"smartgrid","src":"src/routes/smartgrid.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-DUor_dFZ.js","_content.layout-CjitRkW6.js","_PageHeader-Ep2l3wMm.js","_index-CR8mkBzH.js","_preload-helper-CM3UJVvY.js","_smartgrid-DU2se6fk.js","_auth.context-C3Qb0CLa.js","_routing-DiycDyvT.js"],"dynamicImports":["_apexcharts.common-CHlwIwOl.js","node_modules/three/build/three.module.js","node_modules/three/examples/jsm/controls/OrbitControls.js","node_modules/three/examples/jsm/renderers/SVGRenderer.js"],"css":["assets/smartgrid-DlkFyV5C.css"]},"src/routes/users.jsx?pick=default&pick=$css":{"file":"assets/users-CL3HxSK6.js","name":"users","src":"src/routes/users.jsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_content.layout-CjitRkW6.js","_web-DUor_dFZ.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js","_routing-DiycDyvT.js","_store-CxWXdQBi.js"]},"virtual:$vinxi/handler/client":{"file":"assets/client-SYP5SZmX.js","name":"client","src":"virtual:$vinxi/handler/client","isEntry":true,"imports":["_web-DUor_dFZ.js","_preload-helper-CM3UJVvY.js","_auth.context-C3Qb0CLa.js","_data.context-BEaPVehj.js","_routing-DiycDyvT.js","_sidebar.responsive-CYAwW_mB.js","_store-CxWXdQBi.js","_index-CR8mkBzH.js"],"dynamicImports":["src/routes/about.jsx?pick=default&pick=$css","src/routes/dashboard.jsx?pick=default&pick=$css","src/routes/index.jsx?pick=default&pick=$css","src/routes/login.jsx?pick=default&pick=$css","src/routes/pltb.jsx?pick=default&pick=$css","src/routes/pltmh.jsx?pick=default&pick=$css","src/routes/profile.jsx?pick=default&pick=$css","src/routes/smartgrid.jsx?pick=default&pick=$css","src/routes/users.jsx?pick=default&pick=$css","src/routes/[...404].jsx?pick=default&pick=$css","src/routes/histories/offgrid.jsx?pick=default&pick=$css","src/routes/histories/ongrid.jsx?pick=default&pick=$css","src/routes/histories/pltb.jsx?pick=default&pick=$css","src/routes/histories/pltmh.jsx?pick=default&pick=$css","src/routes/histories/pv.jsx?pick=default&pick=$css","src/routes/plts/index.jsx?pick=default&pick=$css","src/routes/plts/offgrid.jsx?pick=default&pick=$css","src/routes/plts/ongrid.jsx?pick=default&pick=$css","src/routes/plts/pv.jsx?pick=default&pick=$css"],"css":["assets/client-DosVPzL-.css"]}},"server-fns":{"_GrafikTrent.mjs":{"file":"GrafikTrent.mjs","name":"GrafikTrent"},"_PageHeader.mjs":{"file":"PageHeader.mjs","name":"PageHeader","imports":["_auth.context.mjs","_index3.mjs"]},"_SimToggle.mjs":{"file":"SimToggle.mjs","name":"SimToggle"},"_auth.context.mjs":{"file":"auth.context.mjs","name":"auth.context","imports":["_routing.mjs"]},"_components.mjs":{"file":"components.mjs","name":"components","imports":["_routing.mjs"]},"_content.layout.mjs":{"file":"content.layout.mjs","name":"content.layout"},"_data.context.mjs":{"file":"data.context.mjs","name":"data.context","imports":["_auth.context.mjs"]},"_index3.mjs":{"file":"index3.mjs","name":"index"},"_live-source.mjs":{"file":"live-source.mjs","name":"live-source","imports":["_index3.mjs","_auth.context.mjs","_data.context.mjs"]},"_routing.mjs":{"file":"routing.mjs","name":"routing"},"_server-fns.mjs":{"file":"server-fns.mjs","name":"server-fns","dynamicImports":["src/routes/about.jsx?pick=default&pick=$css","src/routes/about.jsx?pick=default&pick=$css","src/routes/dashboard.jsx?pick=default&pick=$css","src/routes/dashboard.jsx?pick=default&pick=$css","src/routes/index.jsx?pick=default&pick=$css","src/routes/index.jsx?pick=default&pick=$css","src/routes/login.jsx?pick=default&pick=$css","src/routes/login.jsx?pick=default&pick=$css","src/routes/pltb.jsx?pick=default&pick=$css","src/routes/pltb.jsx?pick=default&pick=$css","src/routes/pltmh.jsx?pick=default&pick=$css","src/routes/pltmh.jsx?pick=default&pick=$css","src/routes/profile.jsx?pick=default&pick=$css","src/routes/profile.jsx?pick=default&pick=$css","src/routes/smartgrid.jsx?pick=default&pick=$css","src/routes/smartgrid.jsx?pick=default&pick=$css","src/routes/users.jsx?pick=default&pick=$css","src/routes/users.jsx?pick=default&pick=$css","src/routes/[...404].jsx?pick=default&pick=$css","src/routes/[...404].jsx?pick=default&pick=$css","src/routes/histories/offgrid.jsx?pick=default&pick=$css","src/routes/histories/offgrid.jsx?pick=default&pick=$css","src/routes/histories/ongrid.jsx?pick=default&pick=$css","src/routes/histories/ongrid.jsx?pick=default&pick=$css","src/routes/histories/pltb.jsx?pick=default&pick=$css","src/routes/histories/pltb.jsx?pick=default&pick=$css","src/routes/histories/pltmh.jsx?pick=default&pick=$css","src/routes/histories/pltmh.jsx?pick=default&pick=$css","src/routes/histories/pv.jsx?pick=default&pick=$css","src/routes/histories/pv.jsx?pick=default&pick=$css","src/routes/plts/index.jsx?pick=default&pick=$css","src/routes/plts/index.jsx?pick=default&pick=$css","src/routes/plts/offgrid.jsx?pick=default&pick=$css","src/routes/plts/offgrid.jsx?pick=default&pick=$css","src/routes/plts/ongrid.jsx?pick=default&pick=$css","src/routes/plts/ongrid.jsx?pick=default&pick=$css","src/routes/plts/pv.jsx?pick=default&pick=$css","src/routes/plts/pv.jsx?pick=default&pick=$css","src/app.jsx"]},"_sidebar.responsive.mjs":{"file":"sidebar.responsive.mjs","name":"sidebar.responsive","imports":["_auth.context.mjs","_index3.mjs","_routing.mjs"]},"_smartgrid2.mjs":{"file":"smartgrid2.mjs","name":"smartgrid"},"_wrapper.histories.mjs":{"file":"wrapper.histories.mjs","name":"wrapper.histories","imports":["_auth.context.mjs"]},"src/app.jsx":{"file":"app.mjs","name":"app","src":"src/app.jsx","isDynamicEntry":true,"imports":["_server-fns.mjs","_auth.context.mjs","_data.context.mjs","_routing.mjs","_sidebar.responsive.mjs","_index3.mjs"],"css":["assets/app-DosVPzL-.css"]},"src/routes/[...404].jsx?pick=default&pick=$css":{"file":"_...404_.mjs","name":"_...404_","src":"src/routes/[...404].jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_components.mjs","_routing.mjs"]},"src/routes/about.jsx?pick=default&pick=$css":{"file":"about.mjs","name":"about","src":"src/routes/about.jsx?pick=default&pick=$css","isDynamicEntry":true},"src/routes/dashboard.jsx?pick=default&pick=$css":{"file":"dashboard.mjs","name":"dashboard","src":"src/routes/dashboard.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_auth.context.mjs","_PageHeader.mjs","_index3.mjs","_sidebar.responsive.mjs","_smartgrid2.mjs","_content.layout.mjs","_routing.mjs"],"css":["assets/dashboard-BQfM-Iuk.css"]},"src/routes/histories/offgrid.jsx?pick=default&pick=$css":{"file":"offgrid.mjs","name":"offgrid","src":"src/routes/histories/offgrid.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_auth.context.mjs","_wrapper.histories.mjs","_routing.mjs"]},"src/routes/histories/ongrid.jsx?pick=default&pick=$css":{"file":"ongrid.mjs","name":"ongrid","src":"src/routes/histories/ongrid.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_wrapper.histories.mjs","_auth.context.mjs","_routing.mjs"]},"src/routes/histories/pltb.jsx?pick=default&pick=$css":{"file":"pltb2.mjs","name":"pltb","src":"src/routes/histories/pltb.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_auth.context.mjs","_wrapper.histories.mjs","_routing.mjs"]},"src/routes/histories/pltmh.jsx?pick=default&pick=$css":{"file":"pltmh2.mjs","name":"pltmh","src":"src/routes/histories/pltmh.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_auth.context.mjs","_wrapper.histories.mjs","_routing.mjs"]},"src/routes/histories/pv.jsx?pick=default&pick=$css":{"file":"pv.mjs","name":"pv","src":"src/routes/histories/pv.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_wrapper.histories.mjs","_auth.context.mjs","_routing.mjs"]},"src/routes/index.jsx?pick=default&pick=$css":{"file":"index.mjs","name":"index","src":"src/routes/index.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_auth.context.mjs","_routing.mjs"]},"src/routes/login.jsx?pick=default&pick=$css":{"file":"login.mjs","name":"login","src":"src/routes/login.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_auth.context.mjs","_routing.mjs"],"css":["assets/login-CkqLVSAh.css"]},"src/routes/pltb.jsx?pick=default&pick=$css":{"file":"pltb.mjs","name":"pltb","src":"src/routes/pltb.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_PageHeader.mjs","_index3.mjs","_live-source.mjs","_auth.context.mjs","_data.context.mjs","_content.layout.mjs","_routing.mjs"]},"src/routes/pltmh.jsx?pick=default&pick=$css":{"file":"pltmh.mjs","name":"pltmh","src":"src/routes/pltmh.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_PageHeader.mjs","_index3.mjs","_live-source.mjs","_SimToggle.mjs","_auth.context.mjs","_data.context.mjs","_content.layout.mjs","_routing.mjs"]},"src/routes/plts/index.jsx?pick=default&pick=$css":{"file":"index2.mjs","name":"index","src":"src/routes/plts/index.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_PageHeader.mjs","_index3.mjs","_live-source.mjs","_SimToggle.mjs","_auth.context.mjs","_data.context.mjs","_components.mjs","_content.layout.mjs","_routing.mjs"]},"src/routes/plts/offgrid.jsx?pick=default&pick=$css":{"file":"offgrid2.mjs","name":"offgrid","src":"src/routes/plts/offgrid.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_GrafikTrent.mjs","_data.context.mjs","_auth.context.mjs","_routing.mjs"]},"src/routes/plts/ongrid.jsx?pick=default&pick=$css":{"file":"ongrid2.mjs","name":"ongrid","src":"src/routes/plts/ongrid.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_data.context.mjs","_auth.context.mjs","_GrafikTrent.mjs","_routing.mjs"]},"src/routes/plts/pv.jsx?pick=default&pick=$css":{"file":"pv2.mjs","name":"pv","src":"src/routes/plts/pv.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_components.mjs","_routing.mjs"]},"src/routes/profile.jsx?pick=default&pick=$css":{"file":"profile.mjs","name":"profile","src":"src/routes/profile.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_auth.context.mjs","_data.context.mjs","_routing.mjs"]},"src/routes/smartgrid.jsx?pick=default&pick=$css":{"file":"smartgrid.mjs","name":"smartgrid","src":"src/routes/smartgrid.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_PageHeader.mjs","_index3.mjs","_smartgrid2.mjs","_auth.context.mjs","_routing.mjs"],"css":["assets/smartgrid-DlkFyV5C.css"]},"src/routes/users.jsx?pick=default&pick=$css":{"file":"users.mjs","name":"users","src":"src/routes/users.jsx?pick=default&pick=$css","isDynamicEntry":true,"imports":["_content.layout.mjs","_auth.context.mjs","_data.context.mjs","_routing.mjs"]},"virtual:$vinxi/handler/server-fns":{"file":"entry.mjs","name":"entry","src":"virtual:$vinxi/handler/server-fns","isEntry":true,"imports":["_server-fns.mjs"]}}};

				const routeManifest = {"ssr":{},"client":{},"server-fns":{}};

        function createProdApp(appConfig) {
          return {
            config: { ...appConfig, buildManifest, routeManifest },
            getRouter(name) {
              return appConfig.routers.find(router => router.name === name)
            }
          }
        }

        function plugin$2(app) {
          const prodApp = createProdApp(appConfig$1);
          globalThis.app = prodApp;
        }

function plugin$1(app) {
	globalThis.$handle = (event) => app.h3App.handler(event);
}

/**
 * Traverses the module graph and collects assets for a given chunk
 *
 * @param {any} manifest Client manifest
 * @param {string} id Chunk id
 * @param {Map<string, string[]>} assetMap Cache of assets
 * @param {string[]} stack Stack of chunk ids to prevent circular dependencies
 * @returns Array of asset URLs
 */
function findAssetsInViteManifest(manifest, id, assetMap = new Map(), stack = []) {
	if (stack.includes(id)) {
		return [];
	}

	const cached = assetMap.get(id);
	if (cached) {
		return cached;
	}
	const chunk = manifest[id];
	if (!chunk) {
		return [];
	}

	const assets = [
		...(chunk.assets?.filter(Boolean) || []),
		...(chunk.css?.filter(Boolean) || [])
	];
	if (chunk.imports) {
		stack.push(id);
		for (let i = 0, l = chunk.imports.length; i < l; i++) {
			assets.push(...findAssetsInViteManifest(manifest, chunk.imports[i], assetMap, stack));
		}
		stack.pop();
	}
	assets.push(chunk.file);
	const all = Array.from(new Set(assets));
	assetMap.set(id, all);

	return all;
}

/** @typedef {import("../app.js").App & { config: { buildManifest: { [key:string]: any } }}} ProdApp */

function createHtmlTagsForAssets(router, app, assets) {
	return assets
		.filter(
			(asset) =>
				asset.endsWith(".css") ||
				asset.endsWith(".js") ||
				asset.endsWith(".mjs"),
		)
		.map((asset) => ({
			tag: "link",
			attrs: {
				href: joinURL(app.config.server.baseURL ?? "/", router.base, asset),
				key: join(app.config.server.baseURL ?? "", router.base, asset),
				...(asset.endsWith(".css")
					? { rel: "stylesheet", fetchPriority: "high" }
					: { rel: "modulepreload" }),
			},
		}));
}

/**
 *
 * @param {ProdApp} app
 * @returns
 */
function createProdManifest(app) {
	const manifest = new Proxy(
		{},
		{
			get(target, routerName) {
				invariant(typeof routerName === "string", "Bundler name expected");
				const router = app.getRouter(routerName);
				const bundlerManifest = app.config.buildManifest[routerName];

				invariant(
					router.type !== "static",
					"manifest not available for static router",
				);
				return {
					handler: router.handler,
					async assets() {
						/** @type {{ [key: string]: string[] }} */
						let assets = {};
						assets[router.handler] = await this.inputs[router.handler].assets();
						for (const route of (await router.internals.routes?.getRoutes()) ??
							[]) {
							assets[route.filePath] = await this.inputs[
								route.filePath
							].assets();
						}
						return assets;
					},
					async routes() {
						return (await router.internals.routes?.getRoutes()) ?? [];
					},
					async json() {
						/** @type {{ [key: string]: { output: string; assets: string[]} }} */
						let json = {};
						for (const input of Object.keys(this.inputs)) {
							json[input] = {
								output: this.inputs[input].output.path,
								assets: await this.inputs[input].assets(),
							};
						}
						return json;
					},
					chunks: new Proxy(
						{},
						{
							get(target, chunk) {
								invariant(typeof chunk === "string", "Chunk expected");
								const chunkPath = join(
									router.outDir,
									router.base,
									chunk + ".mjs",
								);
								return {
									import() {
										if (globalThis.$$chunks[chunk + ".mjs"]) {
											return globalThis.$$chunks[chunk + ".mjs"];
										}
										return import(
											/* @vite-ignore */ pathToFileURL(chunkPath).href
										);
									},
									output: {
										path: chunkPath,
									},
								};
							},
						},
					),
					inputs: new Proxy(
						{},
						{
							ownKeys(target) {
								const keys = Object.keys(bundlerManifest)
									.filter((id) => bundlerManifest[id].isEntry)
									.map((id) => id);
								return keys;
							},
							getOwnPropertyDescriptor(k) {
								return {
									enumerable: true,
									configurable: true,
								};
							},
							get(target, input) {
								invariant(typeof input === "string", "Input expected");
								if (router.target === "server") {
									const id =
										input === router.handler
											? virtualId(handlerModule(router))
											: input;
									return {
										assets() {
											return createHtmlTagsForAssets(
												router,
												app,
												findAssetsInViteManifest(bundlerManifest, id),
											);
										},
										output: {
											path: join(
												router.outDir,
												router.base,
												bundlerManifest[id].file,
											),
										},
									};
								} else if (router.target === "browser") {
									const id =
										input === router.handler && !input.endsWith(".html")
											? virtualId(handlerModule(router))
											: input;
									return {
										import() {
											return import(
												/* @vite-ignore */ joinURL(
													app.config.server.baseURL ?? "",
													router.base,
													bundlerManifest[id].file,
												)
											);
										},
										assets() {
											return createHtmlTagsForAssets(
												router,
												app,
												findAssetsInViteManifest(bundlerManifest, id),
											);
										},
										output: {
											path: joinURL(
												app.config.server.baseURL ?? "",
												router.base,
												bundlerManifest[id].file,
											),
										},
									};
								}
							},
						},
					),
				};
			},
		},
	);

	return manifest;
}

function plugin() {
	globalThis.MANIFEST =
		createProdManifest(globalThis.app)
			;
}

const chunks = {};
			 



			 function app() {
				 globalThis.$$chunks = chunks;
			 }

const plugins = [
  plugin$2,
plugin$1,
plugin,
app
];

const assets$1 = {
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"410dc-D57kvSDIrYFantyQY9K524skJKU\"",
    "mtime": "2026-12-04T02:03:29.112Z",
    "size": 266460,
    "path": "../public/favicon.ico"
  },
  "/favicon.png": {
    "type": "image/png",
    "etag": "\"298-hdW7/pL89QptiszdYCHH67XxLxs\"",
    "mtime": "2026-12-04T02:03:29.120Z",
    "size": 664,
    "path": "../public/favicon.png"
  },
  "/faviconn.png": {
    "type": "image/png",
    "etag": "\"45cd5-kZnKlN9qTmljZd3MsjxN1CAKTsc\"",
    "mtime": "2026-12-04T02:03:29.127Z",
    "size": 285909,
    "path": "../public/faviconn.png"
  },
  "/hamburger.png": {
    "type": "image/png",
    "etag": "\"121d-ZGOSS/+TRWUEJyUEhtQFaKg2hBg\"",
    "mtime": "2026-12-04T02:03:29.131Z",
    "size": 4637,
    "path": "../public/hamburger.png"
  },
  "/iconhome.png": {
    "type": "image/png",
    "etag": "\"1a53-hH7UfxZctIW4ouCxBTHJzQvG4j4\"",
    "mtime": "2026-12-04T02:03:29.136Z",
    "size": 6739,
    "path": "../public/iconhome.png"
  },
  "/iconlogout.png": {
    "type": "image/png",
    "etag": "\"238e-wGuuoa7YVgPWbNmrCTT/J+hVuJs\"",
    "mtime": "2026-12-04T02:03:29.142Z",
    "size": 9102,
    "path": "../public/iconlogout.png"
  },
  "/iconoffgrid.png": {
    "type": "image/png",
    "etag": "\"2a5e-yoWsoy3GGBalz1VjDHecSnbZrFs\"",
    "mtime": "2026-12-04T02:03:29.147Z",
    "size": 10846,
    "path": "../public/iconoffgrid.png"
  },
  "/iconongrid.png": {
    "type": "image/png",
    "etag": "\"4e2b-xXPfXhzGd/WtiwA+IzET/FlIpbM\"",
    "mtime": "2026-12-04T02:03:29.152Z",
    "size": 20011,
    "path": "../public/iconongrid.png"
  },
  "/iconplts.png": {
    "type": "image/png",
    "etag": "\"22ee-uQuTudwsjrezro1T+uaXrwWzzVs\"",
    "mtime": "2026-12-04T02:03:29.157Z",
    "size": 8942,
    "path": "../public/iconplts.png"
  },
  "/iconpraktikum.png": {
    "type": "image/png",
    "etag": "\"2a99-hlQWz2ZQJwke6s5jOWTEBzhX3qY\"",
    "mtime": "2026-12-04T02:03:29.162Z",
    "size": 10905,
    "path": "../public/iconpraktikum.png"
  },
  "/iconpv.png": {
    "type": "image/png",
    "etag": "\"4591-+0qGzS/xdJXE5eyTNpzHa0s7ZNU\"",
    "mtime": "2026-12-04T02:03:29.169Z",
    "size": 17809,
    "path": "../public/iconpv.png"
  },
  "/lengkap-utama.png": {
    "type": "image/png",
    "etag": "\"108f4-DQN8SWKGwhEhE6avBP+a3j83iSo\"",
    "mtime": "2026-12-04T02:03:29.174Z",
    "size": 67828,
    "path": "../public/lengkap-utama.png"
  },
  "/offgrid.jpg": {
    "type": "image/jpeg",
    "etag": "\"178c7-grIE67kt3efXDOqiVRBo2//+KBA\"",
    "mtime": "2026-12-04T02:03:29.181Z",
    "size": 96455,
    "path": "../public/offgrid.jpg"
  },
  "/ongrid.jpg": {
    "type": "image/jpeg",
    "etag": "\"1e377-VWG2n6X2SJilb7fzPAMf/3bPXoA\"",
    "mtime": "2026-12-04T02:03:29.189Z",
    "size": 123767,
    "path": "../public/ongrid.jpg"
  },
  "/pltb.jpg": {
    "type": "image/jpeg",
    "etag": "\"9321-pLb/t9auKhj1rE0xX0/vrlksvNY\"",
    "mtime": "2026-12-04T02:03:29.195Z",
    "size": 37665,
    "path": "../public/pltb.jpg"
  },
  "/pltmh.jpg": {
    "type": "image/jpeg",
    "etag": "\"fc72-PQDa9tUOx0Py8x4ZRt9yF5ZH73Y\"",
    "mtime": "2026-12-04T02:03:29.199Z",
    "size": 64626,
    "path": "../public/pltmh.jpg"
  },
  "/plts.jpg": {
    "type": "image/jpeg",
    "etag": "\"12c19-5fTt8gM4hWKqhOpCHUswfaG38XQ\"",
    "mtime": "2026-12-04T02:03:29.204Z",
    "size": 76825,
    "path": "../public/plts.jpg"
  },
  "/popupoff.png": {
    "type": "image/png",
    "etag": "\"a795-EOZqrvHL9uSO9IAIgoH7kBI7FYk\"",
    "mtime": "2026-12-04T02:03:29.210Z",
    "size": 42901,
    "path": "../public/popupoff.png"
  },
  "/popupon.png": {
    "type": "image/png",
    "etag": "\"f420-kwSI/9r3PXk6qq4az1ffTN4Bw6s\"",
    "mtime": "2026-12-04T02:03:29.215Z",
    "size": 62496,
    "path": "../public/popupon.png"
  },
  "/power-button-icon-8344.png": {
    "type": "image/png",
    "etag": "\"1217c-vWPFN9E+6L+25LFS3Ecq1Rj3kv0\"",
    "mtime": "2026-12-04T02:03:29.223Z",
    "size": 74108,
    "path": "../public/power-button-icon-8344.png"
  },
  "/profile.png": {
    "type": "image/png",
    "etag": "\"3010-HJnzOWq/TXN8UKSF4UpdA+BtGTc\"",
    "mtime": "2026-12-04T02:03:29.228Z",
    "size": 12304,
    "path": "../public/profile.png"
  },
  "/pv.jpg": {
    "type": "image/jpeg",
    "etag": "\"c30e-LfE/4k3CSVGeJw2GMzrGWoJjo40\"",
    "mtime": "2026-12-04T02:03:29.233Z",
    "size": 49934,
    "path": "../public/pv.jpg"
  },
  "/sisgrid-logo.svg": {
    "type": "image/svg+xml",
    "etag": "\"5217d-OccYt9ghqyn+nzpD5SM1KvlIuKs\"",
    "mtime": "2026-12-04T02:03:29.241Z",
    "size": 336253,
    "path": "../public/sisgrid-logo.svg"
  },
  "/sisgrid-logo.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"3b066-h8The3Nf8M8U/A+Kp0rvlUaRzfE\"",
    "mtime": "2026-12-04T02:14:19.355Z",
    "size": 241766,
    "path": "../public/sisgrid-logo.svg.br"
  },
  "/sisgrid-logo.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"3b7ed-tCeERhigd1bv+MChYUHHqV8W3lQ\"",
    "mtime": "2026-12-04T02:14:19.354Z",
    "size": 243693,
    "path": "../public/sisgrid-logo.svg.gz"
  },
  "/update.jpg": {
    "type": "image/jpeg",
    "etag": "\"1db58-NZdobm5BxwLFFN1+iygl1HGPVj8\"",
    "mtime": "2026-12-04T02:03:29.247Z",
    "size": 121688,
    "path": "../public/update.jpg"
  },
  "/WhatsApp Image 2024-11-20 at 14.05.16_42a9701e.jpg": {
    "type": "image/jpeg",
    "etag": "\"33db8-rvjVMWC7QsGq+mSAPgUXFlcK2ko\"",
    "mtime": "2026-12-04T02:03:29.255Z",
    "size": 212408,
    "path": "../public/WhatsApp Image 2024-11-20 at 14.05.16_42a9701e.jpg"
  },
  "/assets/auth.context-BJNpgmHi.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"546-6bIQUKExqLRo4jaiMXFYu1dKvNA\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 1350,
    "path": "../public/assets/auth.context-BJNpgmHi.js.br"
  },
  "/assets/auth.context-BJNpgmHi.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5d8-wNcaJFOlpOVXBVWgfx77o83oz5Q\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 1496,
    "path": "../public/assets/auth.context-BJNpgmHi.js.gz"
  },
  "/assets/dashboard-BQfM-Iuk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"15c8-BE3p3f88eWjNpKxM/PMTaXsS9eM\"",
    "mtime": "2026-12-04T02:14:03.810Z",
    "size": 5576,
    "path": "../public/assets/dashboard-BQfM-Iuk.css"
  },
  "/assets/dashboard-BQfM-Iuk.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"549-35qKJXE7sE6ZIOoBuJi94e31h6M\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 1353,
    "path": "../public/assets/dashboard-BQfM-Iuk.css.br"
  },
  "/assets/dashboard-BQfM-Iuk.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"64f-Fm7VK0aN+B1/WsZ1JtKAbiPbfaw\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 1615,
    "path": "../public/assets/dashboard-BQfM-Iuk.css.gz"
  },
  "/assets/data.context-B-FgE1Z0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"791-rPR5M1UWNmd5wFYudp68FnDTbQU\"",
    "mtime": "2026-12-04T02:14:18.071Z",
    "size": 1937,
    "path": "../public/assets/data.context-B-FgE1Z0.js.br"
  },
  "/assets/data.context-B-FgE1Z0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"85e-i//ypcOO1zcuAYs6toX3hwwUYas\"",
    "mtime": "2026-12-04T02:14:18.071Z",
    "size": 2142,
    "path": "../public/assets/data.context-B-FgE1Z0.js.gz"
  },
  "/assets/GrafikTrent-D7trzM2P.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"24f-DeXAbFUgq5OoK22RFWyOGNgknJM\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 591,
    "path": "../public/assets/GrafikTrent-D7trzM2P.js.br"
  },
  "/assets/GrafikTrent-D7trzM2P.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2a4-9hOD0A3lg+CEVVLhGBybben+NNo\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 676,
    "path": "../public/assets/GrafikTrent-D7trzM2P.js.gz"
  },
  "/assets/index-BP-m5hjT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"67f-foxt+RTarCK+/95YYcyxh8JOtLs\"",
    "mtime": "2026-12-04T02:14:18.086Z",
    "size": 1663,
    "path": "../public/assets/index-BP-m5hjT.js.br"
  },
  "/assets/index-BP-m5hjT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"748-w2vLhpCPuIoVmAU0deXSfW7+8NA\"",
    "mtime": "2026-12-04T02:14:18.085Z",
    "size": 1864,
    "path": "../public/assets/index-BP-m5hjT.js.gz"
  },
  "/assets/live-source-O3WwJ6ni.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"21e3-m+z/ex7+YN7LpmCU+TbfG5Gi+iE\"",
    "mtime": "2026-12-04T02:14:18.071Z",
    "size": 8675,
    "path": "../public/assets/live-source-O3WwJ6ni.js.br"
  },
  "/assets/live-source-O3WwJ6ni.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"25ad-uM4lI7stCzYTauBfoRFesyUIcnQ\"",
    "mtime": "2026-12-04T02:14:18.069Z",
    "size": 9645,
    "path": "../public/assets/live-source-O3WwJ6ni.js.gz"
  },
  "/assets/login-CkqLVSAh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"12d-6ww/E1PDgBqLsYAzLxKeQBo4GfU\"",
    "mtime": "2026-12-04T02:14:03.811Z",
    "size": 301,
    "path": "../public/assets/login-CkqLVSAh.css"
  },
  "/assets/PageHeader-D4REBsYq.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3a6-HokYk79DJNS6qCDJAS4NFrE0JiQ\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 934,
    "path": "../public/assets/PageHeader-D4REBsYq.js.br"
  },
  "/assets/PageHeader-D4REBsYq.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"448-Se0K7CvEN+GGs6JTMi0fR1vYkCI\"",
    "mtime": "2026-12-04T02:14:18.071Z",
    "size": 1096,
    "path": "../public/assets/PageHeader-D4REBsYq.js.gz"
  },
  "/assets/routing-CPHHXbp7.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ced-ZeB/iZk8S84vV3xoQ8twL82zdXg\"",
    "mtime": "2026-12-04T02:14:18.087Z",
    "size": 3309,
    "path": "../public/assets/routing-CPHHXbp7.js.br"
  },
  "/assets/routing-CPHHXbp7.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e34-wAjnUcapPbaggrQj2in5jtYgb3M\"",
    "mtime": "2026-12-04T02:14:18.087Z",
    "size": 3636,
    "path": "../public/assets/routing-CPHHXbp7.js.gz"
  },
  "/assets/sidebar.responsive-DiHZ2p26.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"41b-fZdvTzC+sNJ+NEjftDmD35u9BT0\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 1051,
    "path": "../public/assets/sidebar.responsive-DiHZ2p26.js.br"
  },
  "/assets/sidebar.responsive-DiHZ2p26.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4ca-za5aWT/oYCFRzRichOZ5gfO2BLQ\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 1226,
    "path": "../public/assets/sidebar.responsive-DiHZ2p26.js.gz"
  },
  "/assets/smartgrid-DFx68aFs.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"36e-Sq/VZ/4d9GwnsvfBAYe0G1JRy44\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 878,
    "path": "../public/assets/smartgrid-DFx68aFs.js.br"
  },
  "/assets/smartgrid-DFx68aFs.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3c8-3/GN/ghOn8/GTq0lb3LIc+hEcn4\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 968,
    "path": "../public/assets/smartgrid-DFx68aFs.js.gz"
  },
  "/assets/smartgrid-DlkFyV5C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4df1-ZIDXfNNKiJvfKwuse4Y56/cqCRE\"",
    "mtime": "2026-12-04T02:14:03.811Z",
    "size": 19953,
    "path": "../public/assets/smartgrid-DlkFyV5C.css"
  },
  "/assets/smartgrid-DlkFyV5C.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"fa2-otF0oK52XtgsdiatB66AKrI3C5A\"",
    "mtime": "2026-12-04T02:14:18.073Z",
    "size": 4002,
    "path": "../public/assets/smartgrid-DlkFyV5C.css.br"
  },
  "/assets/smartgrid-DlkFyV5C.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11f1-kXx9pTL1DU4ZIHqY9UowTSU2bbc\"",
    "mtime": "2026-12-04T02:14:18.073Z",
    "size": 4593,
    "path": "../public/assets/smartgrid-DlkFyV5C.css.gz"
  },
  "/assets/ssr-DosVPzL-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9148-dkU/Fpek443wc86H/7pCAzE9mt8\"",
    "mtime": "2026-12-04T02:14:03.803Z",
    "size": 37192,
    "path": "../public/assets/ssr-DosVPzL-.css"
  },
  "/assets/ssr-DosVPzL-.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1948-1OLulUCGc6dRK4EaQpfIpmtdqlk\"",
    "mtime": "2026-12-04T02:14:18.074Z",
    "size": 6472,
    "path": "../public/assets/ssr-DosVPzL-.css.br"
  },
  "/assets/ssr-DosVPzL-.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1d0f-ASS73qAINnW/AOobgjsCn+1UmdE\"",
    "mtime": "2026-12-04T02:14:18.072Z",
    "size": 7439,
    "path": "../public/assets/ssr-DosVPzL-.css.gz"
  },
  "/assets/wrapper.histories-BudJrQcM.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7ee-ZbKYQDdjUw0kjNSrb1fisYB3818\"",
    "mtime": "2026-12-04T02:14:18.073Z",
    "size": 2030,
    "path": "../public/assets/wrapper.histories-BudJrQcM.js.br"
  },
  "/assets/wrapper.histories-BudJrQcM.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"908-JyOb9JJklkf78/qhEgGbOBLWqAg\"",
    "mtime": "2026-12-04T02:14:18.073Z",
    "size": 2312,
    "path": "../public/assets/wrapper.histories-BudJrQcM.js.gz"
  },
  "/images/smartgrid-panel.webp": {
    "type": "image/webp",
    "etag": "\"d10-weiK38uR0ZKzt7JNknnjKdg99gs\"",
    "mtime": "2026-12-04T02:03:29.264Z",
    "size": 3344,
    "path": "../public/images/smartgrid-panel.webp"
  },
  "/_build/server-functions-manifest.json": {
    "type": "application/json",
    "etag": "\"19-U+evudgPW1yE9kGumdxd/vtvk2s\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 25,
    "path": "../public/_build/server-functions-manifest.json"
  },
  "/_build/.vite/manifest.json": {
    "type": "application/json",
    "etag": "\"3ffb-6g+fG2Sc5A9jCZNMiN3nA4HJmTU\"",
    "mtime": "2026-12-04T02:14:12.784Z",
    "size": 16379,
    "path": "../public/_build/.vite/manifest.json"
  },
  "/_build/.vite/manifest.json.br": {
    "type": "application/json",
    "encoding": "br",
    "etag": "\"629-0vqvGltZaTUH0ob8B1fZxTSsIxQ\"",
    "mtime": "2026-12-04T02:14:18.081Z",
    "size": 1577,
    "path": "../public/_build/.vite/manifest.json.br"
  },
  "/_build/.vite/manifest.json.gz": {
    "type": "application/json",
    "encoding": "gzip",
    "etag": "\"6fb-tLuTHFOJ33XUHzUFF8p6cguTyE4\"",
    "mtime": "2026-12-04T02:14:18.080Z",
    "size": 1787,
    "path": "../public/_build/.vite/manifest.json.gz"
  },
  "/models/pltb-reference/design-3d-pltb.pdf": {
    "type": "application/pdf",
    "etag": "\"3b33a-b4ztr2nAIKUv5fKWP3aSYvUNXQs\"",
    "mtime": "2026-12-04T02:03:29.280Z",
    "size": 242490,
    "path": "../public/models/pltb-reference/design-3d-pltb.pdf"
  },
  "/models/pltb-reference/design-3d-pltb.pdf.br": {
    "type": "application/pdf",
    "encoding": "br",
    "etag": "\"35704-wnvMEDhOQ9/ArVRIXL+359rQS4Y\"",
    "mtime": "2026-12-04T02:14:19.356Z",
    "size": 218884,
    "path": "../public/models/pltb-reference/design-3d-pltb.pdf.br"
  },
  "/models/pltb-reference/design-3d-pltb.pdf.gz": {
    "type": "application/pdf",
    "encoding": "gzip",
    "etag": "\"35e45-/wKgF490MVsvAyEOX6AhIlKUywU\"",
    "mtime": "2026-12-04T02:14:19.353Z",
    "size": 220741,
    "path": "../public/models/pltb-reference/design-3d-pltb.pdf.gz"
  },
  "/models/pltb-reference/page-1.png": {
    "type": "image/png",
    "etag": "\"864cf-xu+tWa4ADY+7z5GhxA7p/leSGD4\"",
    "mtime": "2026-12-04T02:03:29.291Z",
    "size": 550095,
    "path": "../public/models/pltb-reference/page-1.png"
  },
  "/models/pltb-reference/page-2.png": {
    "type": "image/png",
    "etag": "\"3e622-PGVA9ZHrASnR06Ig7d8TzWnRu0E\"",
    "mtime": "2026-12-04T02:03:29.298Z",
    "size": 255522,
    "path": "../public/models/pltb-reference/page-2.png"
  },
  "/models/pltb-reference/page-3.png": {
    "type": "image/png",
    "etag": "\"ea0a-4j8IgexVt0XpgBUT+Uu+WQ3lVco\"",
    "mtime": "2026-12-04T02:03:29.302Z",
    "size": 59914,
    "path": "../public/models/pltb-reference/page-3.png"
  },
  "/_build/assets/about-JcSAKsV6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"cba-x/wxC0LxTcWicRW/uu4CTTv/bCQ\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 3258,
    "path": "../public/_build/assets/about-JcSAKsV6.js"
  },
  "/_build/assets/about-JcSAKsV6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"54e-VA2yWvcEqyVXze7qsVWC25fqvLw\"",
    "mtime": "2026-12-04T02:14:18.081Z",
    "size": 1358,
    "path": "../public/_build/assets/about-JcSAKsV6.js.br"
  },
  "/_build/assets/about-JcSAKsV6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5f2-+08ifBCttb8vUumUw7KJrQVtVKM\"",
    "mtime": "2026-12-04T02:14:18.081Z",
    "size": 1522,
    "path": "../public/_build/assets/about-JcSAKsV6.js.gz"
  },
  "/_build/assets/apexcharts.common-CHlwIwOl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8ac75-OGk2rNTnvFRmjt5Q3SyQ5Yrm1Io\"",
    "mtime": "2026-12-04T02:14:12.787Z",
    "size": 568437,
    "path": "../public/_build/assets/apexcharts.common-CHlwIwOl.js"
  },
  "/_build/assets/apexcharts.common-CHlwIwOl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1f0c8-ZUTyd0Mcrvljl+4FSMO6SL2NAR0\"",
    "mtime": "2026-12-04T02:14:19.351Z",
    "size": 127176,
    "path": "../public/_build/assets/apexcharts.common-CHlwIwOl.js.br"
  },
  "/_build/assets/apexcharts.common-CHlwIwOl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2577e-Txy9uRKvJRCTIK/19jdsdk/ia1I\"",
    "mtime": "2026-12-04T02:14:19.351Z",
    "size": 153470,
    "path": "../public/_build/assets/apexcharts.common-CHlwIwOl.js.gz"
  },
  "/_build/assets/auth.context-C3Qb0CLa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dca-8uL8UO3jxbkn4g9fUtXS3Y5qYTM\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 3530,
    "path": "../public/_build/assets/auth.context-C3Qb0CLa.js"
  },
  "/_build/assets/auth.context-C3Qb0CLa.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"537-iQXi28/2egXXwiJoRwvYFbJcxZs\"",
    "mtime": "2026-12-04T02:14:18.083Z",
    "size": 1335,
    "path": "../public/_build/assets/auth.context-C3Qb0CLa.js.br"
  },
  "/_build/assets/auth.context-C3Qb0CLa.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5c8-P2UBXxphYEkn9KEwhdL316eTeEk\"",
    "mtime": "2026-12-04T02:14:18.082Z",
    "size": 1480,
    "path": "../public/_build/assets/auth.context-C3Qb0CLa.js.gz"
  },
  "/_build/assets/client-DosVPzL-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9148-dkU/Fpek443wc86H/7pCAzE9mt8\"",
    "mtime": "2026-12-04T02:14:12.774Z",
    "size": 37192,
    "path": "../public/_build/assets/client-DosVPzL-.css"
  },
  "/_build/assets/client-DosVPzL-.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1948-1OLulUCGc6dRK4EaQpfIpmtdqlk\"",
    "mtime": "2026-12-04T02:14:18.083Z",
    "size": 6472,
    "path": "../public/_build/assets/client-DosVPzL-.css.br"
  },
  "/_build/assets/client-DosVPzL-.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1d0f-ASS73qAINnW/AOobgjsCn+1UmdE\"",
    "mtime": "2026-12-04T02:14:18.082Z",
    "size": 7439,
    "path": "../public/_build/assets/client-DosVPzL-.css.gz"
  },
  "/_build/assets/client-SYP5SZmX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1201d-xVn1VbPhgfpU2EYe4JvEdwxtSa0\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 73757,
    "path": "../public/_build/assets/client-SYP5SZmX.js"
  },
  "/_build/assets/client-SYP5SZmX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"51f1-MGEYP9n76cFaWzEIJ4hWlmTDnGo\"",
    "mtime": "2026-12-04T02:14:18.562Z",
    "size": 20977,
    "path": "../public/_build/assets/client-SYP5SZmX.js.br"
  },
  "/_build/assets/client-SYP5SZmX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5bf0-Z9xXukODAl1WjbAWnwHf4ZptRCs\"",
    "mtime": "2026-12-04T02:14:18.561Z",
    "size": 23536,
    "path": "../public/_build/assets/client-SYP5SZmX.js.gz"
  },
  "/_build/assets/components-Cgpa5VTl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e8-/NGcIaLXq8ye6oQIBkFe8Y6bCEo\"",
    "mtime": "2026-12-04T02:14:12.790Z",
    "size": 1000,
    "path": "../public/_build/assets/components-Cgpa5VTl.js"
  },
  "/_build/assets/content.layout-CjitRkW6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"153-JPeMG53AtZzjuDgjf8puawcM5tg\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 339,
    "path": "../public/_build/assets/content.layout-CjitRkW6.js"
  },
  "/_build/assets/dashboard-BQfM-Iuk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"15c8-BE3p3f88eWjNpKxM/PMTaXsS9eM\"",
    "mtime": "2026-12-04T02:14:12.776Z",
    "size": 5576,
    "path": "../public/_build/assets/dashboard-BQfM-Iuk.css"
  },
  "/_build/assets/dashboard-BQfM-Iuk.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"549-35qKJXE7sE6ZIOoBuJi94e31h6M\"",
    "mtime": "2026-12-04T02:14:18.083Z",
    "size": 1353,
    "path": "../public/_build/assets/dashboard-BQfM-Iuk.css.br"
  },
  "/_build/assets/dashboard-BQfM-Iuk.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"64f-Fm7VK0aN+B1/WsZ1JtKAbiPbfaw\"",
    "mtime": "2026-12-04T02:14:18.083Z",
    "size": 1615,
    "path": "../public/_build/assets/dashboard-BQfM-Iuk.css.gz"
  },
  "/_build/assets/dashboard-DhqlxFd6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ba7-c77GmAY2B21uFSBCT2bcf8y3ILc\"",
    "mtime": "2026-12-04T02:14:12.778Z",
    "size": 7079,
    "path": "../public/_build/assets/dashboard-DhqlxFd6.js"
  },
  "/_build/assets/dashboard-DhqlxFd6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"aa2-Yu6F8ocRUAM3HtT+NqTbbgO/uz4\"",
    "mtime": "2026-12-04T02:14:18.085Z",
    "size": 2722,
    "path": "../public/_build/assets/dashboard-DhqlxFd6.js.br"
  },
  "/_build/assets/dashboard-DhqlxFd6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b9e-EC3bvpzSpQpIO3Kjvb8WI+TT67Q\"",
    "mtime": "2026-12-04T02:14:18.084Z",
    "size": 2974,
    "path": "../public/_build/assets/dashboard-DhqlxFd6.js.gz"
  },
  "/_build/assets/data.context-BEaPVehj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1380-NYQib2wcH1qbNy8NwGr6mgujLDI\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 4992,
    "path": "../public/_build/assets/data.context-BEaPVehj.js"
  },
  "/_build/assets/data.context-BEaPVehj.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7cd-uuK1E3fa0on0n5751YYuhuWh4uY\"",
    "mtime": "2026-12-04T02:14:18.084Z",
    "size": 1997,
    "path": "../public/_build/assets/data.context-BEaPVehj.js.br"
  },
  "/_build/assets/data.context-BEaPVehj.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"892-LN0IgfXDDuDwG2NXszhqtHxry/0\"",
    "mtime": "2026-12-04T02:14:18.084Z",
    "size": 2194,
    "path": "../public/_build/assets/data.context-BEaPVehj.js.gz"
  },
  "/_build/assets/GrafikTrent-CsV4vNM2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"603-kLgCtUvf+SWxs/ipxj9mWDaQmG8\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 1539,
    "path": "../public/_build/assets/GrafikTrent-CsV4vNM2.js"
  },
  "/_build/assets/GrafikTrent-CsV4vNM2.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"329-fbwquciKHnUXM2I60SnK62Y9Rik\"",
    "mtime": "2026-12-04T02:14:18.085Z",
    "size": 809,
    "path": "../public/_build/assets/GrafikTrent-CsV4vNM2.js.br"
  },
  "/_build/assets/GrafikTrent-CsV4vNM2.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"37c-YxP98tId6ZRIcZw4Yr2hZ/QAYuo\"",
    "mtime": "2026-12-04T02:14:18.085Z",
    "size": 892,
    "path": "../public/_build/assets/GrafikTrent-CsV4vNM2.js.gz"
  },
  "/_build/assets/index-CD4TJVBk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7d38-n7djVhtT7KJxj6zGc/IJqsaE1l0\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 32056,
    "path": "../public/_build/assets/index-CD4TJVBk.js"
  },
  "/_build/assets/index-CD4TJVBk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2bf2-hh3lIW+QSOh9/RuPPE1O/MTyon4\"",
    "mtime": "2026-12-04T02:14:18.087Z",
    "size": 11250,
    "path": "../public/_build/assets/index-CD4TJVBk.js.br"
  },
  "/_build/assets/index-CD4TJVBk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"30c9-cqHNuXi0wz2aVvBY1UrPk1hAGvE\"",
    "mtime": "2026-12-04T02:14:18.086Z",
    "size": 12489,
    "path": "../public/_build/assets/index-CD4TJVBk.js.gz"
  },
  "/_build/assets/index-CfxiQAHA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7548-HU5GBUUj+H3tjJVgbjLZwv3nH9Q\"",
    "mtime": "2026-12-04T02:14:12.778Z",
    "size": 30024,
    "path": "../public/_build/assets/index-CfxiQAHA.js"
  },
  "/_build/assets/index-CfxiQAHA.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2aeb-VPVYDf376DeEJf7iu6Bib5txQg8\"",
    "mtime": "2026-12-04T02:14:18.088Z",
    "size": 10987,
    "path": "../public/_build/assets/index-CfxiQAHA.js.br"
  },
  "/_build/assets/index-CfxiQAHA.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2fca-qU2JlecvrLKOnlK0zzBwEiiM1C8\"",
    "mtime": "2026-12-04T02:14:18.086Z",
    "size": 12234,
    "path": "../public/_build/assets/index-CfxiQAHA.js.gz"
  },
  "/_build/assets/index-CJSZi9UN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c2def-7kNoJYGi5PqLuNiVQnBRjZLVL9Q\"",
    "mtime": "2026-12-04T02:14:12.785Z",
    "size": 798191,
    "path": "../public/_build/assets/index-CJSZi9UN.js"
  },
  "/_build/assets/index-CJSZi9UN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ac6f-8K3pMs4mclbT8GqFB+yTw56dUvg\"",
    "mtime": "2026-12-04T02:14:19.618Z",
    "size": 44143,
    "path": "../public/_build/assets/index-CJSZi9UN.js.br"
  },
  "/_build/assets/index-CJSZi9UN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"dc51-h5qOdm1gbWwoSrPMuhCw2z9pZZg\"",
    "mtime": "2026-12-04T02:14:19.327Z",
    "size": 56401,
    "path": "../public/_build/assets/index-CJSZi9UN.js.gz"
  },
  "/_build/assets/index-CR8mkBzH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15c0-DNJThJ1YCvk91TjMks7xpMcVfXg\"",
    "mtime": "2026-12-04T02:14:12.782Z",
    "size": 5568,
    "path": "../public/_build/assets/index-CR8mkBzH.js"
  },
  "/_build/assets/index-CR8mkBzH.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"64d-cBBsVo2kANIxnC5AWVt1vg2n4kM\"",
    "mtime": "2026-12-04T02:14:18.102Z",
    "size": 1613,
    "path": "../public/_build/assets/index-CR8mkBzH.js.br"
  },
  "/_build/assets/index-CR8mkBzH.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"702-w4nZkIof1U/VEWDKe4QbRMG8VVc\"",
    "mtime": "2026-12-04T02:14:18.102Z",
    "size": 1794,
    "path": "../public/_build/assets/index-CR8mkBzH.js.gz"
  },
  "/_build/assets/index-DC96Xcu_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ed-9s1GdvpSB7w19UvFREciecyOSVI\"",
    "mtime": "2026-12-04T02:14:12.778Z",
    "size": 1261,
    "path": "../public/_build/assets/index-DC96Xcu_.js"
  },
  "/_build/assets/index-DC96Xcu_.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"272-up23zWKfGeQTR4Wh1RdQ2UZU60k\"",
    "mtime": "2026-12-04T02:14:18.088Z",
    "size": 626,
    "path": "../public/_build/assets/index-DC96Xcu_.js.br"
  },
  "/_build/assets/index-DC96Xcu_.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2df-ZhqQ/Gw+YAt65m5XbFge5SjbpMg\"",
    "mtime": "2026-12-04T02:14:18.088Z",
    "size": 735,
    "path": "../public/_build/assets/index-DC96Xcu_.js.gz"
  },
  "/_build/assets/live-source-Cosn-BwJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"87a4-g56MIkVzpI2034MlgMuF3s49NFc\"",
    "mtime": "2026-12-04T02:14:12.782Z",
    "size": 34724,
    "path": "../public/_build/assets/live-source-Cosn-BwJ.js"
  },
  "/_build/assets/live-source-Cosn-BwJ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b6d-F1X/8DKjK833a/2dRoCliY5Pq3Y\"",
    "mtime": "2026-12-04T02:14:18.091Z",
    "size": 11117,
    "path": "../public/_build/assets/live-source-Cosn-BwJ.js.br"
  },
  "/_build/assets/live-source-Cosn-BwJ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3080-jWVK6sydE2DPEU6Uz0saCWqi2QE\"",
    "mtime": "2026-12-04T02:14:18.087Z",
    "size": 12416,
    "path": "../public/_build/assets/live-source-Cosn-BwJ.js.gz"
  },
  "/_build/assets/login-CkqLVSAh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"12d-6ww/E1PDgBqLsYAzLxKeQBo4GfU\"",
    "mtime": "2026-12-04T02:14:12.776Z",
    "size": 301,
    "path": "../public/_build/assets/login-CkqLVSAh.css"
  },
  "/_build/assets/login-CruD4wJa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a05-ESJuzNNnYleHJLlbbBtsXJoIdN4\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 2565,
    "path": "../public/_build/assets/login-CruD4wJa.js"
  },
  "/_build/assets/login-CruD4wJa.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"40d-uX8AlHlUyyAPOH10IJSYgSeUuPg\"",
    "mtime": "2026-12-04T02:14:18.089Z",
    "size": 1037,
    "path": "../public/_build/assets/login-CruD4wJa.js.br"
  },
  "/_build/assets/login-CruD4wJa.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4b8-PJMT0d1WsJOrS3qPRamNrlHR4aI\"",
    "mtime": "2026-12-04T02:14:18.089Z",
    "size": 1208,
    "path": "../public/_build/assets/login-CruD4wJa.js.gz"
  },
  "/_build/assets/offgrid-Crc1lgu3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f44-so0/PFC3cV4/TpGDFNZQ4SCDXOE\"",
    "mtime": "2026-12-04T02:14:12.782Z",
    "size": 3908,
    "path": "../public/_build/assets/offgrid-Crc1lgu3.js"
  },
  "/_build/assets/offgrid-Crc1lgu3.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c4-Ep4AGi4lop1BafuX4hQXRIOzzfQ\"",
    "mtime": "2026-12-04T02:14:18.090Z",
    "size": 1476,
    "path": "../public/_build/assets/offgrid-Crc1lgu3.js.br"
  },
  "/_build/assets/offgrid-Crc1lgu3.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"685-2siAKJ4PHuoT4yC+9t2b0sm/Ff0\"",
    "mtime": "2026-12-04T02:14:18.090Z",
    "size": 1669,
    "path": "../public/_build/assets/offgrid-Crc1lgu3.js.gz"
  },
  "/_build/assets/offgrid-XsLzT1rO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1074-zqeCB2Pv6ruUMmhYI6wg9kGH8Yk\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 4212,
    "path": "../public/_build/assets/offgrid-XsLzT1rO.js"
  },
  "/_build/assets/offgrid-XsLzT1rO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5ea-qZFM6nIeUM7YBHe7pO+KBZpHQo4\"",
    "mtime": "2026-12-04T02:14:18.090Z",
    "size": 1514,
    "path": "../public/_build/assets/offgrid-XsLzT1rO.js.br"
  },
  "/_build/assets/offgrid-XsLzT1rO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6ca-67eSBhFNpJBFh8+xP2E5KU4joDk\"",
    "mtime": "2026-12-04T02:14:18.089Z",
    "size": 1738,
    "path": "../public/_build/assets/offgrid-XsLzT1rO.js.gz"
  },
  "/_build/assets/ongrid-C34Iv3S0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1027-ncGISkPSdFkUo0hMh3A0k+cn9Nw\"",
    "mtime": "2026-12-04T02:14:12.779Z",
    "size": 4135,
    "path": "../public/_build/assets/ongrid-C34Iv3S0.js"
  },
  "/_build/assets/ongrid-C34Iv3S0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5df-oizBr4G5DGdvtEjaUG0eMUYvXhs\"",
    "mtime": "2026-12-04T02:14:18.091Z",
    "size": 1503,
    "path": "../public/_build/assets/ongrid-C34Iv3S0.js.br"
  },
  "/_build/assets/ongrid-C34Iv3S0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6a5-ojt2/sD27ToTUHVnVTN/ZI5wLXk\"",
    "mtime": "2026-12-04T02:14:18.090Z",
    "size": 1701,
    "path": "../public/_build/assets/ongrid-C34Iv3S0.js.gz"
  },
  "/_build/assets/ongrid-DjpItZSr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c35-lr7sEzWuknC9FWGuaMxhNumSPNY\"",
    "mtime": "2026-12-04T02:14:12.782Z",
    "size": 3125,
    "path": "../public/_build/assets/ongrid-DjpItZSr.js"
  },
  "/_build/assets/ongrid-DjpItZSr.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4c7-HDFfMNqe2+cDA2SscuMqg6cyjeA\"",
    "mtime": "2026-12-04T02:14:18.105Z",
    "size": 1223,
    "path": "../public/_build/assets/ongrid-DjpItZSr.js.br"
  },
  "/_build/assets/ongrid-DjpItZSr.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"565-bySEipP+9pfAnuAsrx7XD4cxdxc\"",
    "mtime": "2026-12-04T02:14:18.104Z",
    "size": 1381,
    "path": "../public/_build/assets/ongrid-DjpItZSr.js.gz"
  },
  "/_build/assets/OrbitControls-DBnBN1DF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e24-ocXbCL96IHVKp6VNj6D251xZqkE\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 20004,
    "path": "../public/_build/assets/OrbitControls-DBnBN1DF.js"
  },
  "/_build/assets/OrbitControls-DBnBN1DF.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"fde-rBwf76qD4fT9+cG1xp3eFFGY/g8\"",
    "mtime": "2026-12-04T02:14:18.094Z",
    "size": 4062,
    "path": "../public/_build/assets/OrbitControls-DBnBN1DF.js.br"
  },
  "/_build/assets/OrbitControls-DBnBN1DF.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1175-+m5/OMOUvvQrKytsb6sSyixbMk4\"",
    "mtime": "2026-12-04T02:14:18.091Z",
    "size": 4469,
    "path": "../public/_build/assets/OrbitControls-DBnBN1DF.js.gz"
  },
  "/_build/assets/PageHeader-Ep2l3wMm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a7e-UW5UAnO6CTa4lQUBLjy2KpaR8AE\"",
    "mtime": "2026-12-04T02:14:12.782Z",
    "size": 2686,
    "path": "../public/_build/assets/PageHeader-Ep2l3wMm.js"
  },
  "/_build/assets/PageHeader-Ep2l3wMm.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"467-H5G+f72XlDQALi1/P6ABARKki2w\"",
    "mtime": "2026-12-04T02:14:18.092Z",
    "size": 1127,
    "path": "../public/_build/assets/PageHeader-Ep2l3wMm.js.br"
  },
  "/_build/assets/PageHeader-Ep2l3wMm.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"51e-9iK3w78pZEkirBEk7iec+zSj0do\"",
    "mtime": "2026-12-04T02:14:18.092Z",
    "size": 1310,
    "path": "../public/_build/assets/PageHeader-Ep2l3wMm.js.gz"
  },
  "/_build/assets/pltb-BXueWb6W.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11e9-VYXMM9PuG9ZfHUWIXUGGddEydLY\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 4585,
    "path": "../public/_build/assets/pltb-BXueWb6W.js"
  },
  "/_build/assets/pltb-BXueWb6W.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"694-OUhx6D5Vgv1LB5qpqOq3yVbVBnQ\"",
    "mtime": "2026-12-04T02:14:18.092Z",
    "size": 1684,
    "path": "../public/_build/assets/pltb-BXueWb6W.js.br"
  },
  "/_build/assets/pltb-BXueWb6W.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"787-BPNzkSdqxAYuh+ekO42gceMPMLQ\"",
    "mtime": "2026-12-04T02:14:18.092Z",
    "size": 1927,
    "path": "../public/_build/assets/pltb-BXueWb6W.js.gz"
  },
  "/_build/assets/pltb-YeW5lMPM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"287-W0hqlWFQXWVMHtgFQmwoGMkgj10\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 647,
    "path": "../public/_build/assets/pltb-YeW5lMPM.js"
  },
  "/_build/assets/pltmh-B_hB3BXP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"100b-/GJ6UGTI+NXnGLFs0R5QsVQ6RX0\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 4107,
    "path": "../public/_build/assets/pltmh-B_hB3BXP.js"
  },
  "/_build/assets/pltmh-B_hB3BXP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5df-5v/UnWjvb/nLQNmzcSINQyUQ0w8\"",
    "mtime": "2026-12-04T02:14:18.093Z",
    "size": 1503,
    "path": "../public/_build/assets/pltmh-B_hB3BXP.js.br"
  },
  "/_build/assets/pltmh-B_hB3BXP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6b4-6isc77iEnW9HFO5ATBBnJ8VfbL0\"",
    "mtime": "2026-12-04T02:14:18.093Z",
    "size": 1716,
    "path": "../public/_build/assets/pltmh-B_hB3BXP.js.gz"
  },
  "/_build/assets/pltmh-DsGaGXXb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"876c-KtwKQI8oCErp7OjI3BNWB8aS2cU\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 34668,
    "path": "../public/_build/assets/pltmh-DsGaGXXb.js"
  },
  "/_build/assets/pltmh-DsGaGXXb.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3089-aikGNYyQJ8otJRRvcTrsXAhIgp0\"",
    "mtime": "2026-12-04T02:14:18.097Z",
    "size": 12425,
    "path": "../public/_build/assets/pltmh-DsGaGXXb.js.br"
  },
  "/_build/assets/pltmh-DsGaGXXb.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3628-/QGjQL/rt4SorJkoXe0RSWWP+yM\"",
    "mtime": "2026-12-04T02:14:18.093Z",
    "size": 13864,
    "path": "../public/_build/assets/pltmh-DsGaGXXb.js.gz"
  },
  "/_build/assets/preload-helper-CM3UJVvY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e0-Q0Bp0QjKFMyDOuO3rqIIPlfnrHI\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 992,
    "path": "../public/_build/assets/preload-helper-CM3UJVvY.js"
  },
  "/_build/assets/profile-C7Zhpp6h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b3a-OSVVVR1glgDmzuzhbe89DCawfIw\"",
    "mtime": "2026-12-04T02:14:12.779Z",
    "size": 2874,
    "path": "../public/_build/assets/profile-C7Zhpp6h.js"
  },
  "/_build/assets/profile-C7Zhpp6h.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"455-I+gVNZJvCLKE+tCf1IGwlW4eGnQ\"",
    "mtime": "2026-12-04T02:14:18.094Z",
    "size": 1109,
    "path": "../public/_build/assets/profile-C7Zhpp6h.js.br"
  },
  "/_build/assets/profile-C7Zhpp6h.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"50b-qA2eYrnbepxYGK0h/gvq8PpUxzo\"",
    "mtime": "2026-12-04T02:14:18.094Z",
    "size": 1291,
    "path": "../public/_build/assets/profile-C7Zhpp6h.js.gz"
  },
  "/_build/assets/pv-B-M5Re1k.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af-Z4BpqOsJQNMQvi2ZNYgLckm1HNM\"",
    "mtime": "2026-12-04T02:14:12.784Z",
    "size": 175,
    "path": "../public/_build/assets/pv-B-M5Re1k.js"
  },
  "/_build/assets/pv-DViKEIEO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1084-Vy2hkLZGnzcsLGKUiV38+h7zfn4\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 4228,
    "path": "../public/_build/assets/pv-DViKEIEO.js"
  },
  "/_build/assets/pv-DViKEIEO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"61c-vVtlOWb6pYZ42dbYtYF3/vK7zTE\"",
    "mtime": "2026-12-04T02:14:18.095Z",
    "size": 1564,
    "path": "../public/_build/assets/pv-DViKEIEO.js.br"
  },
  "/_build/assets/pv-DViKEIEO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6f4-A3I6t8A8c+/rCxhftERtQji/bK8\"",
    "mtime": "2026-12-04T02:14:18.094Z",
    "size": 1780,
    "path": "../public/_build/assets/pv-DViKEIEO.js.gz"
  },
  "/_build/assets/routing-DiycDyvT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ceb-FaXZVV5EIsejdJJuen5B7cLGgHY\"",
    "mtime": "2026-12-04T02:14:12.785Z",
    "size": 7403,
    "path": "../public/_build/assets/routing-DiycDyvT.js"
  },
  "/_build/assets/routing-DiycDyvT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"c5f-aPfIVv866JHOziQvQR/bpT8f4H0\"",
    "mtime": "2026-12-04T02:14:18.095Z",
    "size": 3167,
    "path": "../public/_build/assets/routing-DiycDyvT.js.br"
  },
  "/_build/assets/routing-DiycDyvT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d91-bVGzHTWV49nkC/bZwiPc8HMH0h4\"",
    "mtime": "2026-12-04T02:14:18.095Z",
    "size": 3473,
    "path": "../public/_build/assets/routing-DiycDyvT.js.gz"
  },
  "/_build/assets/sidebar.responsive-CYAwW_mB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bff-l0HH9lzaL6xiLq5fT4YgCy5BDpc\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 3071,
    "path": "../public/_build/assets/sidebar.responsive-CYAwW_mB.js"
  },
  "/_build/assets/sidebar.responsive-CYAwW_mB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4ef-jmzzz55IXc2V8C67Y3viotv/xds\"",
    "mtime": "2026-12-04T02:14:18.096Z",
    "size": 1263,
    "path": "../public/_build/assets/sidebar.responsive-CYAwW_mB.js.br"
  },
  "/_build/assets/sidebar.responsive-CYAwW_mB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5c1-AAXP55eDYm0HHffMuCt92JaMoGw\"",
    "mtime": "2026-12-04T02:14:18.095Z",
    "size": 1473,
    "path": "../public/_build/assets/sidebar.responsive-CYAwW_mB.js.gz"
  },
  "/_build/assets/SimToggle-Dn2UZlCk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4fc-yJuItB/7ggHTWyaluBsDzuwyYCE\"",
    "mtime": "2026-12-04T02:14:12.780Z",
    "size": 1276,
    "path": "../public/_build/assets/SimToggle-Dn2UZlCk.js"
  },
  "/_build/assets/SimToggle-Dn2UZlCk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"25d-1bAIupjGM0T1Q7KrST+PvO7eAFI\"",
    "mtime": "2026-12-04T02:14:18.096Z",
    "size": 605,
    "path": "../public/_build/assets/SimToggle-Dn2UZlCk.js.br"
  },
  "/_build/assets/SimToggle-Dn2UZlCk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d7-8QwgW9hpL5vZ1rBXO/Nl98f7IA8\"",
    "mtime": "2026-12-04T02:14:18.096Z",
    "size": 727,
    "path": "../public/_build/assets/SimToggle-Dn2UZlCk.js.gz"
  },
  "/_build/assets/smartgrid-DlkFyV5C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4df1-ZIDXfNNKiJvfKwuse4Y56/cqCRE\"",
    "mtime": "2026-12-04T02:14:12.777Z",
    "size": 19953,
    "path": "../public/_build/assets/smartgrid-DlkFyV5C.css"
  },
  "/_build/assets/smartgrid-DlkFyV5C.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"fa2-otF0oK52XtgsdiatB66AKrI3C5A\"",
    "mtime": "2026-12-04T02:14:18.098Z",
    "size": 4002,
    "path": "../public/_build/assets/smartgrid-DlkFyV5C.css.br"
  },
  "/_build/assets/smartgrid-DlkFyV5C.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11f1-kXx9pTL1DU4ZIHqY9UowTSU2bbc\"",
    "mtime": "2026-12-04T02:14:18.096Z",
    "size": 4593,
    "path": "../public/_build/assets/smartgrid-DlkFyV5C.css.gz"
  },
  "/_build/assets/smartgrid-DU2se6fk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"709-gQMTB0FIU7phP2M8ybb4TDCky+0\"",
    "mtime": "2026-12-04T02:14:12.779Z",
    "size": 1801,
    "path": "../public/_build/assets/smartgrid-DU2se6fk.js"
  },
  "/_build/assets/smartgrid-DU2se6fk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"36e-XIq9x9x7sAYSe0IGurMQH3jowdE\"",
    "mtime": "2026-12-04T02:14:18.097Z",
    "size": 878,
    "path": "../public/_build/assets/smartgrid-DU2se6fk.js.br"
  },
  "/_build/assets/smartgrid-DU2se6fk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3c8-dnIn6L/IM1POejHaJ9oqf1OlbP4\"",
    "mtime": "2026-12-04T02:14:18.097Z",
    "size": 968,
    "path": "../public/_build/assets/smartgrid-DU2se6fk.js.gz"
  },
  "/_build/assets/smartgrid-OjWjylVg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b449-JS7lrU49cPyZTSd4alo5LP9c4+g\"",
    "mtime": "2026-12-04T02:14:12.778Z",
    "size": 46153,
    "path": "../public/_build/assets/smartgrid-OjWjylVg.js"
  },
  "/_build/assets/smartgrid-OjWjylVg.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3c27-uzyclTpT2pUnf1nSkbdMZkx7xT8\"",
    "mtime": "2026-12-04T02:14:18.101Z",
    "size": 15399,
    "path": "../public/_build/assets/smartgrid-OjWjylVg.js.br"
  },
  "/_build/assets/smartgrid-OjWjylVg.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"43a8-IAyxicJWzSwKrDhIib5PMc3C3A4\"",
    "mtime": "2026-12-04T02:14:18.562Z",
    "size": 17320,
    "path": "../public/_build/assets/smartgrid-OjWjylVg.js.gz"
  },
  "/_build/assets/store-CxWXdQBi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e3f-xWgpNbeFrii44Y6UJmCAA3EKdck\"",
    "mtime": "2026-12-04T02:14:12.783Z",
    "size": 3647,
    "path": "../public/_build/assets/store-CxWXdQBi.js"
  },
  "/_build/assets/store-CxWXdQBi.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5a1-3PU5LMtzxhrvP1zWEbQav5Arpvk\"",
    "mtime": "2026-12-04T02:14:18.098Z",
    "size": 1441,
    "path": "../public/_build/assets/store-CxWXdQBi.js.br"
  },
  "/_build/assets/store-CxWXdQBi.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"616-hprHxlz+WP5JL6ZwdPgxf/3FoL4\"",
    "mtime": "2026-12-04T02:14:18.097Z",
    "size": 1558,
    "path": "../public/_build/assets/store-CxWXdQBi.js.gz"
  },
  "/_build/assets/SVGRenderer-C8RCmimK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4076-BmUijZN3vvFexwe2n5CPwbYIHeY\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 16502,
    "path": "../public/_build/assets/SVGRenderer-C8RCmimK.js"
  },
  "/_build/assets/SVGRenderer-C8RCmimK.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1398-NcwxmOqXxDbh0sy/afE7e8mKUmQ\"",
    "mtime": "2026-12-04T02:14:18.099Z",
    "size": 5016,
    "path": "../public/_build/assets/SVGRenderer-C8RCmimK.js.br"
  },
  "/_build/assets/SVGRenderer-C8RCmimK.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1639-jLTTGqWStCbQdoiWU5MT4HT635o\"",
    "mtime": "2026-12-04T02:14:18.098Z",
    "size": 5689,
    "path": "../public/_build/assets/SVGRenderer-C8RCmimK.js.gz"
  },
  "/_build/assets/three.module-AHad8qPC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b651d-vwfohtK3D68yVYc8ftOM8kegPxU\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 746781,
    "path": "../public/_build/assets/three.module-AHad8qPC.js"
  },
  "/_build/assets/three.module-AHad8qPC.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"26036-nCpPQzolEikto09ytYgLpfigmTY\"",
    "mtime": "2026-12-04T02:14:19.965Z",
    "size": 155702,
    "path": "../public/_build/assets/three.module-AHad8qPC.js.br"
  },
  "/_build/assets/three.module-AHad8qPC.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ea29-d4JrqrRCKLtbd2HhfXBbvL+UV+w\"",
    "mtime": "2026-12-04T02:14:19.355Z",
    "size": 191017,
    "path": "../public/_build/assets/three.module-AHad8qPC.js.gz"
  },
  "/_build/assets/users-CL3HxSK6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8d3-E6ih87LlFXiFDPCzzl6ekDysKVA\"",
    "mtime": "2026-12-04T02:14:12.779Z",
    "size": 2259,
    "path": "../public/_build/assets/users-CL3HxSK6.js"
  },
  "/_build/assets/users-CL3HxSK6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3b6-LcUfjpbS/uwqm9O0AMTDtywMPYQ\"",
    "mtime": "2026-12-04T02:14:18.099Z",
    "size": 950,
    "path": "../public/_build/assets/users-CL3HxSK6.js.br"
  },
  "/_build/assets/users-CL3HxSK6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"44a-ynzGOyiGbi42z2k0ZBejl6jx8HM\"",
    "mtime": "2026-12-04T02:14:18.098Z",
    "size": 1098,
    "path": "../public/_build/assets/users-CL3HxSK6.js.gz"
  },
  "/_build/assets/web-DUor_dFZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c6a-PvTQBKRaPi8ZfX2hlUrrSNpRS1E\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 27754,
    "path": "../public/_build/assets/web-DUor_dFZ.js"
  },
  "/_build/assets/web-DUor_dFZ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2640-bqmJj4xyOgLnjrjH3DT9U9UnkPk\"",
    "mtime": "2026-12-04T02:14:18.100Z",
    "size": 9792,
    "path": "../public/_build/assets/web-DUor_dFZ.js.br"
  },
  "/_build/assets/web-DUor_dFZ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2a15-Vd3FKQG4T0OZ9mQ6EsKZ0M7PiUA\"",
    "mtime": "2026-12-04T02:14:18.099Z",
    "size": 10773,
    "path": "../public/_build/assets/web-DUor_dFZ.js.gz"
  },
  "/_build/assets/wrapper.histories-CsToEv1m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c551-/R3ACEysQIyhoAsCvVYDKnLcngE\"",
    "mtime": "2026-12-04T02:14:12.784Z",
    "size": 574801,
    "path": "../public/_build/assets/wrapper.histories-CsToEv1m.js"
  },
  "/_build/assets/wrapper.histories-CsToEv1m.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1f871-YKHXEP8g3IWQkGovZjtDM9qZiG8\"",
    "mtime": "2026-12-04T02:14:19.736Z",
    "size": 129137,
    "path": "../public/_build/assets/wrapper.histories-CsToEv1m.js.br"
  },
  "/_build/assets/wrapper.histories-CsToEv1m.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2612a-PIzipyutsyV9L+K4tu+FT7zyvWQ\"",
    "mtime": "2026-12-04T02:14:19.352Z",
    "size": 155946,
    "path": "../public/_build/assets/wrapper.histories-CsToEv1m.js.gz"
  },
  "/_build/assets/_...404_-QJyUKsS7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"353-r1Y2bZXmFH6QaT/H8TUnCC18G6k\"",
    "mtime": "2026-12-04T02:14:12.779Z",
    "size": 851,
    "path": "../public/_build/assets/_...404_-QJyUKsS7.js"
  },
  "/_build/assets/_commonjsHelpers-C4iS2aBk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b3-o9Id3CDTZiyHMt0DQm8BH8tn/R4\"",
    "mtime": "2026-12-04T02:14:12.786Z",
    "size": 691,
    "path": "../public/_build/assets/_commonjsHelpers-C4iS2aBk.js"
  },
  "/_server/assets/app-DosVPzL-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9148-dkU/Fpek443wc86H/7pCAzE9mt8\"",
    "mtime": "2026-12-04T02:14:16.850Z",
    "size": 37192,
    "path": "../public/_server/assets/app-DosVPzL-.css"
  },
  "/_server/assets/app-DosVPzL-.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1948-1OLulUCGc6dRK4EaQpfIpmtdqlk\"",
    "mtime": "2026-12-04T02:14:18.102Z",
    "size": 6472,
    "path": "../public/_server/assets/app-DosVPzL-.css.br"
  },
  "/_server/assets/app-DosVPzL-.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1d0f-ASS73qAINnW/AOobgjsCn+1UmdE\"",
    "mtime": "2026-12-04T02:14:18.100Z",
    "size": 7439,
    "path": "../public/_server/assets/app-DosVPzL-.css.gz"
  },
  "/_server/assets/dashboard-BQfM-Iuk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"15c8-BE3p3f88eWjNpKxM/PMTaXsS9eM\"",
    "mtime": "2026-12-04T02:14:16.855Z",
    "size": 5576,
    "path": "../public/_server/assets/dashboard-BQfM-Iuk.css"
  },
  "/_server/assets/dashboard-BQfM-Iuk.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"549-35qKJXE7sE6ZIOoBuJi94e31h6M\"",
    "mtime": "2026-12-04T02:14:18.100Z",
    "size": 1353,
    "path": "../public/_server/assets/dashboard-BQfM-Iuk.css.br"
  },
  "/_server/assets/dashboard-BQfM-Iuk.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"64f-Fm7VK0aN+B1/WsZ1JtKAbiPbfaw\"",
    "mtime": "2026-12-04T02:14:18.100Z",
    "size": 1615,
    "path": "../public/_server/assets/dashboard-BQfM-Iuk.css.gz"
  },
  "/_server/assets/login-CkqLVSAh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"12d-6ww/E1PDgBqLsYAzLxKeQBo4GfU\"",
    "mtime": "2026-12-04T02:14:16.857Z",
    "size": 301,
    "path": "../public/_server/assets/login-CkqLVSAh.css"
  },
  "/_server/assets/smartgrid-DlkFyV5C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4df1-ZIDXfNNKiJvfKwuse4Y56/cqCRE\"",
    "mtime": "2026-12-04T02:14:16.858Z",
    "size": 19953,
    "path": "../public/_server/assets/smartgrid-DlkFyV5C.css"
  },
  "/_server/assets/smartgrid-DlkFyV5C.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"fa2-otF0oK52XtgsdiatB66AKrI3C5A\"",
    "mtime": "2026-12-04T02:14:18.104Z",
    "size": 4002,
    "path": "../public/_server/assets/smartgrid-DlkFyV5C.css.br"
  },
  "/_server/assets/smartgrid-DlkFyV5C.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11f1-kXx9pTL1DU4ZIHqY9UowTSU2bbc\"",
    "mtime": "2026-12-04T02:14:18.101Z",
    "size": 4593,
    "path": "../public/_server/assets/smartgrid-DlkFyV5C.css.gz"
  },
  "/models/plts-reference/design-3d-plts.pdf": {
    "type": "application/pdf",
    "etag": "\"4ca4a-R/7jRIE5XskEX5dY4XtUKL6FtbA\"",
    "mtime": "2026-12-04T02:03:29.357Z",
    "size": 313930,
    "path": "../public/models/plts-reference/design-3d-plts.pdf"
  },
  "/models/plts-reference/design-3d-plts.pdf.br": {
    "type": "application/pdf",
    "encoding": "br",
    "etag": "\"3e635-Hwxa2lFGd6ZrB7L4+M4hHHH4dAI\"",
    "mtime": "2026-12-04T02:14:19.358Z",
    "size": 255541,
    "path": "../public/models/plts-reference/design-3d-plts.pdf.br"
  },
  "/models/plts-reference/design-3d-plts.pdf.gz": {
    "type": "application/pdf",
    "encoding": "gzip",
    "etag": "\"3f97a-jH63w2wpmWTP2/kwWI0PAF/1Khw\"",
    "mtime": "2026-12-04T02:14:19.356Z",
    "size": 260474,
    "path": "../public/models/plts-reference/design-3d-plts.pdf.gz"
  },
  "/models/plts-reference/page-1.png": {
    "type": "image/png",
    "etag": "\"290e7-5o7V/9X6ZaSk3ZHLMEYASL6Ijts\"",
    "mtime": "2026-12-04T02:03:29.364Z",
    "size": 168167,
    "path": "../public/models/plts-reference/page-1.png"
  },
  "/models/plts-reference/page-2.png": {
    "type": "image/png",
    "etag": "\"62bdf-SB0iNSBS03cDhJ36LUmQhfcuTr0\"",
    "mtime": "2026-12-04T02:03:29.372Z",
    "size": 404447,
    "path": "../public/models/plts-reference/page-2.png"
  },
  "/models/plts-reference/page-3.png": {
    "type": "image/png",
    "etag": "\"4b91e-zI97FT8q9exMmvXRDswwS0SrCys\"",
    "mtime": "2026-12-04T02:03:29.379Z",
    "size": 309534,
    "path": "../public/models/plts-reference/page-3.png"
  },
  "/models/plts-reference/page-4.png": {
    "type": "image/png",
    "etag": "\"15ee9-+sVa3Wf+BVFKdSQopgtNgEQ5YR0\"",
    "mtime": "2026-12-04T02:03:29.385Z",
    "size": 89833,
    "path": "../public/models/plts-reference/page-4.png"
  },
  "/models/plts-reference/page-5.png": {
    "type": "image/png",
    "etag": "\"40f49-qGtnf7457Uq4ZXcHWQLxeMzNUJA\"",
    "mtime": "2026-12-04T02:03:29.394Z",
    "size": 266057,
    "path": "../public/models/plts-reference/page-5.png"
  },
  "/models/pltmh-reference/design-3d-pltmh.pdf": {
    "type": "application/pdf",
    "etag": "\"411dc-z8KR8v9WvytWJDQtwtjBv0EI5CE\"",
    "mtime": "2026-12-04T02:03:29.314Z",
    "size": 266716,
    "path": "../public/models/pltmh-reference/design-3d-pltmh.pdf"
  },
  "/models/pltmh-reference/design-3d-pltmh.pdf.br": {
    "type": "application/pdf",
    "encoding": "br",
    "etag": "\"3900a-F5BPRP4alWNZitGrXHi2mChbPac\"",
    "mtime": "2026-12-04T02:14:19.357Z",
    "size": 233482,
    "path": "../public/models/pltmh-reference/design-3d-pltmh.pdf.br"
  },
  "/models/pltmh-reference/design-3d-pltmh.pdf.gz": {
    "type": "application/pdf",
    "encoding": "gzip",
    "etag": "\"39a09-D6pQ8Lkl5qyJZ6dID9EYk1QXMpM\"",
    "mtime": "2026-12-04T02:14:19.354Z",
    "size": 236041,
    "path": "../public/models/pltmh-reference/design-3d-pltmh.pdf.gz"
  },
  "/models/pltmh-reference/page-1.png": {
    "type": "image/png",
    "etag": "\"43138-COL8srhNXe4i2kqpcHKCdwAmAO8\"",
    "mtime": "2026-12-04T02:03:29.323Z",
    "size": 274744,
    "path": "../public/models/pltmh-reference/page-1.png"
  },
  "/models/pltmh-reference/page-2.png": {
    "type": "image/png",
    "etag": "\"dd43-OZc/hJ2McQgssnXTjPydQbzta6o\"",
    "mtime": "2026-12-04T02:03:29.329Z",
    "size": 56643,
    "path": "../public/models/pltmh-reference/page-2.png"
  },
  "/models/pltmh-reference/page-3.png": {
    "type": "image/png",
    "etag": "\"91af-QlRWj6OacKdOHEjHDocSiLzUWvw\"",
    "mtime": "2026-12-04T02:03:29.334Z",
    "size": 37295,
    "path": "../public/models/pltmh-reference/page-3.png"
  },
  "/models/pltmh-reference/page-4.png": {
    "type": "image/png",
    "etag": "\"150b8-rz8DyYqEUix8WtF41GNdQA08Yhw\"",
    "mtime": "2026-12-04T02:03:29.339Z",
    "size": 86200,
    "path": "../public/models/pltmh-reference/page-4.png"
  },
  "/models/pltmh-reference/page-5.png": {
    "type": "image/png",
    "etag": "\"200b8-HNiN08E+f9vAlqz0Hjov+4kemgs\"",
    "mtime": "2026-12-04T02:03:29.345Z",
    "size": 131256,
    "path": "../public/models/pltmh-reference/page-5.png"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  return promises.readFile(resolve(serverDir, assets$1[id].path))
}

const publicAssetBases = {};

function isPublicAssetURL(id = '') {
  if (assets$1[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets$1[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _aOCCw1 = eventHandler$1((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader$1(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  if (encodings.length > 1) {
    appendResponseHeader$1(event, "Vary", "Accept-Encoding");
  }
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader$1(event, "Cache-Control");
      throw createError$2({
        statusMessage: "Cannot find static asset " + id,
        statusCode: 404
      });
    }
    return;
  }
  const ifNotMatch = getRequestHeader$1(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus$1(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader$1(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus$1(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader$1(event, "Content-Type")) {
    setResponseHeader$1(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader$1(event, "ETag")) {
    setResponseHeader$1(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader$1(event, "Last-Modified")) {
    setResponseHeader$1(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader$1(event, "Content-Encoding")) {
    setResponseHeader$1(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader$1(event, "Content-Length")) {
    setResponseHeader$1(event, "Content-Length", asset.size);
  }
  return readAsset(id);
});

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

var __defProp$2 = Object.defineProperty;
var __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$2 = (obj, key, value) => {
  __defNormalProp$2(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
class H3Error extends Error {
  constructor(message, opts = {}) {
    super(message, opts);
    __publicField$2(this, "statusCode", 500);
    __publicField$2(this, "fatal", false);
    __publicField$2(this, "unhandled", false);
    __publicField$2(this, "statusMessage");
    __publicField$2(this, "data");
    __publicField$2(this, "cause");
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
__publicField$2(H3Error, "__h3_error__", true);
function createError$1(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$1({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const xForwardedHost = event.node.req.headers["x-forwarded-host"];
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}
function getRequestIP(event, opts = {}) {
  if (event.context.clientAddress) {
    return event.context.clientAddress;
  }
  if (opts.xForwardedFor) {
    const xForwardedFor = getRequestHeader(event, "x-forwarded-for")?.split(",").shift()?.trim();
    if (xForwardedFor) {
      return xForwardedFor;
    }
  }
  if (event.node.req.socket.remoteAddress) {
    return event.node.req.socket.remoteAddress;
  }
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "")) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function parseCookies(event) {
  return parse(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function setCookie(event, name, value, serializeOptions) {
  serializeOptions = { path: "/", ...serializeOptions };
  const cookieStr = serialize(name, value, serializeOptions);
  let setCookies = event.node.res.getHeader("set-cookie");
  if (!Array.isArray(setCookies)) {
    setCookies = [setCookies];
  }
  const _optionsHash = objectHash(serializeOptions);
  setCookies = setCookies.filter((cookieValue) => {
    return cookieValue && _optionsHash !== objectHash(parse(cookieValue));
  });
  event.node.res.setHeader("set-cookie", [...setCookies, cookieStr]);
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start, cookiesString.length));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function getResponseStatusText(event) {
  return event.node.res.statusMessage;
}
function defaultContentType(event, type) {
  if (event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeaders(event) {
  return event.node.res.getHeaders();
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
const setHeader = setResponseHeader;
function appendResponseHeader(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => {
  __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
class H3Event {
  constructor(req, res) {
    __publicField$1(this, "__is_event__", true);
    // Context
    __publicField$1(this, "node");
    // Node
    __publicField$1(this, "web");
    // Web
    __publicField$1(this, "context", {});
    // Shared
    // Request
    __publicField$1(this, "_method");
    __publicField$1(this, "_path");
    __publicField$1(this, "_headers");
    __publicField$1(this, "_requestBody");
    // Response
    __publicField$1(this, "_handled", false);
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. **/
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. **/
  get res() {
    return this.node.res;
  }
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;

function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) {
      throw new Error("Context conflict");
    }
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    if (_AsyncLocalStorage) {
      als = new _AsyncLocalStorage();
    } else {
      console.warn("[unctx] `AsyncLocalStorage` is not provided.");
    }
  }
  const _getCurrentInstance = () => {
    if (als && currentInstance === void 0) {
      const instance = als.getStore();
      if (instance !== void 0) {
        return instance;
      }
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) {
        throw new Error("Context is not available");
      }
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance();
    },
    set: (instance, replace) => {
      if (!replace) {
        checkConflict(instance);
      }
      currentInstance = instance;
      isSingleton = true;
    },
    unset: () => {
      currentInstance = void 0;
      isSingleton = false;
    },
    call: (instance, callback) => {
      checkConflict(instance);
      currentInstance = instance;
      try {
        return als ? als.run(instance, callback) : callback();
      } finally {
        if (!isSingleton) {
          currentInstance = void 0;
        }
      }
    },
    async callAsync(instance, callback) {
      currentInstance = instance;
      const onRestore = () => {
        currentInstance = instance;
      };
      const onLeave = () => currentInstance === instance ? onRestore : void 0;
      asyncHandlers.add(onLeave);
      try {
        const r = als ? als.run(instance, callback) : callback();
        if (!isSingleton) {
          currentInstance = void 0;
        }
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return {
    get(key, opts = {}) {
      if (!contexts[key]) {
        contexts[key] = createContext({ ...defaultOpts, ...opts });
      }
      contexts[key];
      return contexts[key];
    }
  };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());

function qe$1(e){let t;const s=ee$1(e),r={duplex:"half",method:e.method,headers:e.headers};return e.node.req.body instanceof ArrayBuffer?new Request(s,{...r,body:e.node.req.body}):new Request(s,{...r,get body(){return t||(t=Ve(e),t)}})}function He(e){return e.web??={request:qe$1(e),url:ee$1(e)},e.web.request}function Ae$1(){return Xe()}const Z$3=Symbol("$HTTPEvent");function Ie$1(e){return typeof e=="object"&&(e instanceof H3Event||e?.[Z$3]instanceof H3Event||e?.__is_event__===!0)}function u$1(e){return function(...t){let s=t[0];if(Ie$1(s))t[0]=s instanceof H3Event||s.__is_event__?s:s[Z$3];else {if(!globalThis.app.config.server.experimental?.asyncContext)throw new Error("AsyncLocalStorage was not enabled. Use the `server.experimental.asyncContext: true` option in your app configuration to enable it. Or, pass the instance of HTTPEvent that you have as the first argument to the function.");if(s=Ae$1(),!s)throw new Error("No HTTPEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.");t.unshift(s);}return e(...t)}}const ee$1=u$1(getRequestURL),Ue$1=u$1(getRequestIP),E$1=u$1(setResponseStatus),L$2=u$1(getResponseStatus),De$1=u$1(getResponseStatusText),g$1=u$1(getResponseHeaders),F$3=u$1(getResponseHeader),Le$1=u$1(setResponseHeader),te$2=u$1(appendResponseHeader),Fe$1=u$1(getCookie),_e$1=u$1(setCookie),se$1=u$1(sendWebResponse),y$2=u$1(setHeader),Ve=u$1(getRequestWebStream),Oe$1=u$1(removeResponseHeader),Me$1=u$1(He);function Ne(){return getContext("nitro-app",{asyncContext:!!globalThis.app.config.server.experimental?.asyncContext,AsyncLocalStorage:AsyncLocalStorage})}function Xe(){return Ne().use().event}const R$2="solidFetchEvent";function ze$1(e){return {request:Me$1(e),response:Ke(e),clientAddress:Ue$1(e),locals:{},nativeEvent:e}}function Je(e){return {...e}}function q$2(e){if(!e.context[R$2]){const t=ze$1(e);e.context[R$2]=t;}return e.context[R$2]}function _$4(e,t){for(const[s,r]of t.entries())te$2(e,s,r);}class Ge{event;constructor(t){this.event=t;}get(t){const s=F$3(this.event,t);return Array.isArray(s)?s.join(", "):s||null}has(t){return this.get(t)!==void 0}set(t,s){return Le$1(this.event,t,s)}delete(t){return Oe$1(this.event,t)}append(t,s){te$2(this.event,t,s);}getSetCookie(){const t=F$3(this.event,"Set-Cookie");return Array.isArray(t)?t:[t]}forEach(t){return Object.entries(g$1(this.event)).forEach(([s,r])=>t(Array.isArray(r)?r.join(", "):r,s,this))}entries(){return Object.entries(g$1(this.event)).map(([t,s])=>[t,Array.isArray(s)?s.join(", "):s])[Symbol.iterator]()}keys(){return Object.keys(g$1(this.event))[Symbol.iterator]()}values(){return Object.values(g$1(this.event)).map(t=>Array.isArray(t)?t.join(", "):t)[Symbol.iterator]()}[Symbol.iterator](){return this.entries()[Symbol.iterator]()}}function Ke(e){return {get status(){return L$2(e)},set status(t){E$1(e,t);},get statusText(){return De$1(e)},set statusText(t){E$1(e,L$2(e),t);},headers:new Ge(e)}}function V$2(e){return async t=>{const s=q$2(t),r=await e(s);if(r)se$1(t,r);else return}}function O$4(e){return async(t,s)=>{const r=q$2(t),n=await e(r,s);if(n)se$1(t,n);else return}}function Qe({onRequest:e,onBeforeResponse:t}){return {onRequest:typeof e=="function"?V$2(e):Array.isArray(e)?e.map(V$2):void 0,onBeforeResponse:typeof t=="function"?O$4(t):Array.isArray(t)?t.map(O$4):void 0}}const M$3=Qe({onRequest:[e=>{console.log("src/middleware.jsx",e.request.url);}]}),w$2="Invariant Violation",{setPrototypeOf:Ye=function(e,t){return e.__proto__=t,e}}=Object;let H$1 = class H extends Error{framesToPop=1;name=w$2;constructor(t=w$2){super(typeof t=="number"?`${w$2}: ${t} (see https://github.com/apollographql/invariant-packages)`:t),Ye(this,H.prototype);}};function Ze(e,t){if(!e)throw new H$1(t)}const re$1=[{page:!0,$component:{src:"src/routes/about.jsx?pick=default&pick=$css",build:()=>import('../build/about.mjs'),import:()=>import('../build/about.mjs')},path:"/about",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/about.jsx"},{page:!0,$component:{src:"src/routes/dashboard.jsx?pick=default&pick=$css",build:()=>import('../build/dashboard.mjs'),import:()=>import('../build/dashboard.mjs')},path:"/dashboard",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/dashboard.jsx"},{page:!0,$component:{src:"src/routes/index.jsx?pick=default&pick=$css",build:()=>import('../build/index.mjs'),import:()=>import('../build/index.mjs')},path:"/",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/index.jsx"},{page:!0,$component:{src:"src/routes/login.jsx?pick=default&pick=$css",build:()=>import('../build/login.mjs'),import:()=>import('../build/login.mjs')},path:"/login",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/login.jsx"},{page:!0,$component:{src:"src/routes/pltb.jsx?pick=default&pick=$css",build:()=>import('../build/pltb.mjs'),import:()=>import('../build/pltb.mjs')},path:"/pltb",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/pltb.jsx"},{page:!0,$component:{src:"src/routes/pltmh.jsx?pick=default&pick=$css",build:()=>import('../build/pltmh.mjs'),import:()=>import('../build/pltmh.mjs')},path:"/pltmh",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/pltmh.jsx"},{page:!0,$component:{src:"src/routes/profile.jsx?pick=default&pick=$css",build:()=>import('../build/profile.mjs'),import:()=>import('../build/profile.mjs')},path:"/profile",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/profile.jsx"},{page:!0,$component:{src:"src/routes/smartgrid.jsx?pick=default&pick=$css",build:()=>import('../build/smartgrid.mjs'),import:()=>import('../build/smartgrid.mjs')},path:"/smartgrid",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/smartgrid.jsx"},{page:!0,$component:{src:"src/routes/users.jsx?pick=default&pick=$css",build:()=>import('../build/users.mjs'),import:()=>import('../build/users.mjs')},path:"/users",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/users.jsx"},{page:!0,$component:{src:"src/routes/[...404].jsx?pick=default&pick=$css",build:()=>import('../build/_...404_.mjs'),import:()=>import('../build/_...404_.mjs')},path:"/*404",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/[...404].jsx"},{page:!0,$component:{src:"src/routes/histories/offgrid.jsx?pick=default&pick=$css",build:()=>import('../build/offgrid.mjs'),import:()=>import('../build/offgrid.mjs')},path:"/histories/offgrid",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/offgrid.jsx"},{page:!0,$component:{src:"src/routes/histories/ongrid.jsx?pick=default&pick=$css",build:()=>import('../build/ongrid.mjs'),import:()=>import('../build/ongrid.mjs')},path:"/histories/ongrid",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/ongrid.jsx"},{page:!0,$component:{src:"src/routes/histories/pltb.jsx?pick=default&pick=$css",build:()=>import('../build/pltb2.mjs'),import:()=>import('../build/pltb2.mjs')},path:"/histories/pltb",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pltb.jsx"},{page:!0,$component:{src:"src/routes/histories/pltmh.jsx?pick=default&pick=$css",build:()=>import('../build/pltmh2.mjs'),import:()=>import('../build/pltmh2.mjs')},path:"/histories/pltmh",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pltmh.jsx"},{page:!0,$component:{src:"src/routes/histories/pv.jsx?pick=default&pick=$css",build:()=>import('../build/pv.mjs'),import:()=>import('../build/pv.mjs')},path:"/histories/pv",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pv.jsx"},{page:!0,$component:{src:"src/routes/plts/index.jsx?pick=default&pick=$css",build:()=>import('../build/index2.mjs'),import:()=>import('../build/index2.mjs')},path:"/plts/",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/index.jsx"},{page:!0,$component:{src:"src/routes/plts/offgrid.jsx?pick=default&pick=$css",build:()=>import('../build/offgrid2.mjs'),import:()=>import('../build/offgrid2.mjs')},path:"/plts/offgrid",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/offgrid.jsx"},{page:!0,$component:{src:"src/routes/plts/ongrid.jsx?pick=default&pick=$css",build:()=>import('../build/ongrid2.mjs'),import:()=>import('../build/ongrid2.mjs')},path:"/plts/ongrid",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/ongrid.jsx"},{page:!0,$component:{src:"src/routes/plts/pv.jsx?pick=default&pick=$css",build:()=>import('../build/pv2.mjs'),import:()=>import('../build/pv2.mjs')},path:"/plts/pv",filePath:"C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/pv.jsx"}],et$2=tt$2(re$1.filter(e=>e.page));function tt$2(e){function t(s,r,n,a){const c=Object.values(s).find(i=>n.startsWith(i.id+"/"));return c?(t(c.children||(c.children=[]),r,n.slice(c.id.length)),s):(s.push({...r,id:n,path:n.replace(/\/\([^)/]+\)/g,"").replace(/\([^)/]+\)/g,"")}),s)}return e.sort((s,r)=>s.path.length-r.path.length).reduce((s,r)=>t(s,r,r.path,r.path),[])}function st$1(e){return e.$HEAD||e.$GET||e.$POST||e.$PUT||e.$PATCH||e.$DELETE}createRouter$1({routes:re$1.reduce((e,t)=>{if(!st$1(t))return e;let s=t.path.replace(/\/\([^)/]+\)/g,"").replace(/\([^)/]+\)/g,"").replace(/\*([^/]*)/g,(r,n)=>`**:${n}`).split("/").map(r=>r.startsWith(":")||r.startsWith("*")?r:encodeURIComponent(r)).join("/");if(/:[^/]*\?/g.test(s))throw new Error(`Optional parameters are not supported in API routes: ${s}`);if(e[s])throw new Error(`Duplicate API routes for "${s}" found at "${e[s].route.path}" and "${t.path}"`);return e[s]={route:t},e},{})});var ot$1=" ";const nt$1={style:e=>ssrElement("style",e.attrs,()=>escape(e.children),!0),link:e=>ssrElement("link",e.attrs,void 0,!0),script:e=>e.attrs.src?ssrElement("script",mergeProps(()=>e.attrs,{get id(){return e.key}}),()=>ssr(ot$1),!0):null,noscript:e=>ssrElement("noscript",e.attrs,()=>escape(e.children),!0)};function it$1(e,t){let{tag:s,attrs:{key:r,...n}={key:void 0},children:a}=e;return nt$1[s]({attrs:{...n,nonce:t},key:r,children:a})}function at$1(e,t,s,r="default"){return lazy(async()=>{{const a=(await e.import())[r],i=(await t.inputs?.[e.src].assets()).filter(f=>f.tag==="style"||f.attrs.rel==="stylesheet");return {default:f=>[...i.map(l=>it$1(l)),createComponent(a,f)]}}})}function oe$1(){function e(s){return {...s,...s.$$route?s.$$route.require().route:void 0,info:{...s.$$route?s.$$route.require().route.info:{},filesystem:!0},component:s.$component&&at$1(s.$component,globalThis.MANIFEST.client,globalThis.MANIFEST.ssr),children:s.children?s.children.map(e):void 0}}return et$2.map(e)}let N$2;const $t$1=isServer?()=>getRequestEvent().routes:()=>N$2||(N$2=oe$1());function ct$1(e){const t=Fe$1(e.nativeEvent,"flash");if(t)try{let s=JSON.parse(t);if(!s||!s.result)return;const r=[...s.input.slice(0,-1),new Map(s.input[s.input.length-1])],n=s.error?new Error(s.result):s.result;return {input:r,url:s.url,pending:!1,result:s.thrown?void 0:n,error:s.thrown?n:void 0}}catch(s){console.error(s);}finally{_e$1(e.nativeEvent,"flash","",{maxAge:0});}}async function ut$1(e){const t=globalThis.MANIFEST.client;return globalThis.MANIFEST.ssr,e.response.headers.set("Content-Type","text/html"),Object.assign(e,{manifest:await t.json(),assets:[...await t.inputs[t.handler].assets()],router:{submission:ct$1(e)},routes:oe$1(),complete:!1,$islands:new Set})}const pt$1=new Set([301,302,303,307,308]);function lt$1(e){return e.status&&pt$1.has(e.status)?e.status:302}function dt$1(e){const t=new TextEncoder().encode(e),s=t.length,r=s.toString(16),n="00000000".substring(0,8-r.length)+r,a=new TextEncoder().encode(`;0x${n};`),c=new Uint8Array(12+s);return c.set(a),c.set(t,12),c}function X$2(e,t){return new ReadableStream({start(s){crossSerializeStream(t,{scopeId:e,plugins:[CustomEventPlugin,DOMExceptionPlugin,EventPlugin,FormDataPlugin,HeadersPlugin,ReadableStreamPlugin,RequestPlugin,ResponsePlugin,URLSearchParamsPlugin,URLPlugin],onSerialize(r,n){s.enqueue(dt$1(n?`(${getCrossReferenceHeader(e)},${r})`:r));},onDone(){s.close();},onError(r){s.error(r);}});}})}async function ft(e){const t=q$2(e),s=t.request,r=s.headers.get("X-Server-Id"),n=s.headers.get("X-Server-Instance"),a=s.headers.has("X-Single-Flight"),c=new URL(s.url);let i,d;if(r)Ze(typeof r=="string","Invalid server function"),[i,d]=r.split("#");else if(i=c.searchParams.get("id"),d=c.searchParams.get("name"),!i||!d)throw new Error("Invalid request");const f=(await globalThis.MANIFEST["server-fns"].chunks[i].import())[d];let l=[];if(!n||e.method==="GET"){const o=c.searchParams.get("args");if(o){const p=JSON.parse(o);(p.t?fromJSON(p,{plugins:[CustomEventPlugin,DOMExceptionPlugin,EventPlugin,FormDataPlugin,HeadersPlugin,ReadableStreamPlugin,RequestPlugin,ResponsePlugin,URLSearchParamsPlugin,URLPlugin]}):p).forEach(h=>l.push(h));}}if(e.method==="POST"){const o=s.headers.get("content-type"),p=e.node.req,h=p instanceof ReadableStream,A=h&&p.locked,I=h?p:p.body;if(o?.startsWith("multipart/form-data")||o?.startsWith("application/x-www-form-urlencoded"))l.push(await(A?s:new Request(s,{...s,body:I})).formData());else if(o?.startsWith("application/json")){const ne=A?s:new Request(s,{...s,body:I});l=fromJSON(await ne.json(),{plugins:[CustomEventPlugin,DOMExceptionPlugin,EventPlugin,FormDataPlugin,HeadersPlugin,ReadableStreamPlugin,RequestPlugin,ResponsePlugin,URLSearchParamsPlugin,URLPlugin]});}}try{let o=await provideRequestEvent(t,async()=>(sharedConfig.context={event:t},t.locals.serverFunctionMeta={id:i+"#"+d},f(...l)));if(a&&n&&(o=await J$2(t,o)),o instanceof Response){if(o.headers&&o.headers.has("X-Content-Raw"))return o;n&&(o.headers&&_$4(e,o.headers),o.status&&(o.status<300||o.status>=400)&&E$1(e,o.status),o.customBody?o=await o.customBody():o.body==null&&(o=null));}return n?(y$2(e,"content-type","text/javascript"),X$2(n,o)):z$2(o,s,l)}catch(o){if(o instanceof Response)a&&n&&(o=await J$2(t,o)),o.headers&&_$4(e,o.headers),o.status&&(!n||o.status<300||o.status>=400)&&E$1(e,o.status),o.customBody?o=o.customBody():o.body==null&&(o=null),y$2(e,"X-Error","true");else if(n){const p=o instanceof Error?o.message:typeof o=="string"?o:"true";y$2(e,"X-Error",p.replace(/[\r\n]+/g,""));}else o=z$2(o,s,l,!0);return n?(y$2(e,"content-type","text/javascript"),X$2(n,o)):o}}function z$2(e,t,s,r){const n=new URL(t.url),a=e instanceof Error;let c=302,i;return e instanceof Response?(i=new Headers(e.headers),e.headers.has("Location")&&(i.set("Location",new URL(e.headers.get("Location"),n.origin+"").toString()),c=lt$1(e))):i=new Headers({Location:new URL(t.headers.get("referer")).toString()}),e&&i.append("Set-Cookie",`flash=${encodeURIComponent(JSON.stringify({url:n.pathname+n.search,result:a?e.message:e,thrown:r,error:a,input:[...s.slice(0,-1),[...s[s.length-1].entries()]]}))}; Secure; HttpOnly;`),new Response(null,{status:c,headers:i})}let b$4;async function J$2(e,t){let s,r=new URL(e.request.headers.get("referer")).toString();t instanceof Response&&(t.headers.has("X-Revalidate")&&(s=t.headers.get("X-Revalidate").split(",")),t.headers.has("Location")&&(r=new URL(t.headers.get("Location"),new URL(e.request.url).origin+"").toString()));const n=Je(e);return n.request=new Request(r,{headers:e.request.headers}),await provideRequestEvent(n,async()=>{await ut$1(n),b$4||(b$4=(await import('../build/app.mjs')).default),n.router.dataOnly=s||!0,n.router.previousUrl=e.request.headers.get("referer");try{renderToString(()=>{sharedConfig.context.event=n,b$4();});}catch(i){console.log(i);}const a=n.router.data;if(!a)return t;let c=!1;for(const i in a)a[i]===void 0?delete a[i]:c=!0;return c&&(t instanceof Response?t.customBody&&(a._$value=t.customBody()):(a._$value=t,t=new Response(null,{status:200})),t.customBody=()=>a,t.headers.set("X-Single-Flight","true")),t})}const G$2=eventHandler(ft),xt=eventHandler({onRequest:M$3.onRequest,onBeforeResponse:M$3.onBeforeResponse,handler:G$2,websocket:G$2.__websocket__});

function ge() {
  let t = /* @__PURE__ */ new Set();
  function e(s) {
    return t.add(s), () => t.delete(s);
  }
  let n = false;
  function r(s, o) {
    if (n) return !(n = false);
    const a = { to: s, options: o, defaultPrevented: false, preventDefault: () => a.defaultPrevented = true };
    for (const c of t) c.listener({ ...a, from: c.location, retry: (f) => {
      f && (n = true), c.navigate(s, { ...o, resolve: false });
    } });
    return !a.defaultPrevented;
  }
  return { subscribe: e, confirm: r };
}
let M$2;
function Q$2() {
  (!window.history.state || window.history.state._depth == null) && window.history.replaceState({ ...window.history.state, _depth: window.history.length - 1 }, ""), M$2 = window.history.state._depth;
}
isServer || Q$2();
function _e(t) {
  return { ...t, _depth: window.history.state && window.history.state._depth };
}
function qe(t, e) {
  let n = false;
  return () => {
    const r = M$2;
    Q$2();
    const s = r == null ? null : M$2 - r;
    if (n) {
      n = false;
      return;
    }
    s && e(s) ? (n = true, window.history.go(-s)) : t();
  };
}
const ye$1 = /^(?:[a-z0-9]+:)?\/\//i, we$1 = /^\/+|(\/)\/+$/g, ve$1 = "http://sr";
function C$2(t, e = false) {
  const n = t.replace(we$1, "$1");
  return n ? e || /^[?#]/.test(n) ? n : "/" + n : "";
}
function q$1(t, e, n) {
  if (ye$1.test(e)) return;
  const r = C$2(t), s = n && C$2(n);
  let o = "";
  return !s || e.startsWith("/") ? o = r : s.toLowerCase().indexOf(r.toLowerCase()) !== 0 ? o = r + s : o = s, (o || "/") + C$2(e, !o);
}
function Re$1(t, e) {
  if (t == null) throw new Error(e);
  return t;
}
function Pe(t, e) {
  return C$2(t).replace(/\/*(\*.*)?$/g, "") + C$2(e);
}
function V$1(t) {
  const e = {};
  return t.searchParams.forEach((n, r) => {
    r in e ? Array.isArray(e[r]) ? e[r].push(n) : e[r] = [e[r], n] : e[r] = n;
  }), e;
}
function xe$1(t, e, n) {
  const [r, s] = t.split("/*", 2), o = r.split("/").filter(Boolean), a = o.length;
  return (c) => {
    const f = c.split("/").filter(Boolean), h = f.length - a;
    if (h < 0 || h > 0 && s === void 0 && !e) return null;
    const l = { path: a ? "" : "/", params: {} }, m = (d) => n === void 0 ? void 0 : n[d];
    for (let d = 0; d < a; d++) {
      const p = o[d], g = p[0] === ":", v = g ? f[d] : f[d].toLowerCase(), A = g ? p.slice(1) : p.toLowerCase();
      if (g && $$2(v, m(A))) l.params[A] = v;
      else if (g || !$$2(v, A)) return null;
      l.path += `/${v}`;
    }
    if (s) {
      const d = h ? f.slice(-h).join("/") : "";
      if ($$2(d, m(s))) l.params[s] = d;
      else return null;
    }
    return l;
  };
}
function $$2(t, e) {
  const n = (r) => r === t;
  return e === void 0 ? true : typeof e == "string" ? n(e) : typeof e == "function" ? e(t) : Array.isArray(e) ? e.some(n) : e instanceof RegExp ? e.test(t) : false;
}
function be(t) {
  const [e, n] = t.pattern.split("/*", 2), r = e.split("/").filter(Boolean);
  return r.reduce((s, o) => s + (o.startsWith(":") ? 2 : 3), r.length - (n === void 0 ? 0 : 1));
}
function Y$2(t) {
  const e = /* @__PURE__ */ new Map(), n = getOwner();
  return new Proxy({}, { get(r, s) {
    return e.has(s) || runWithOwner(n, () => e.set(s, createMemo(() => t()[s]))), e.get(s)();
  }, getOwnPropertyDescriptor() {
    return { enumerable: true, configurable: true };
  }, ownKeys() {
    return Reflect.ownKeys(t());
  } });
}
function Z$2(t) {
  let e = /(\/?\:[^\/]+)\?/.exec(t);
  if (!e) return [t];
  let n = t.slice(0, e.index), r = t.slice(e.index + e[0].length);
  const s = [n, n += e[1]];
  for (; e = /^(\/\:[^\/]+)\?/.exec(r); ) s.push(n += e[1]), r = r.slice(e[0].length);
  return Z$2(r).reduce((o, a) => [...o, ...s.map((c) => c + a)], []);
}
const Ae = 100, Ce = createContext$1(), ee = createContext$1(), W$2 = () => Re$1(useContext(Ce), "<A> and 'use' router primitives can be only used inside a Route."), Ee$1 = () => useContext(ee) || W$2().base, We = (t) => {
  const e = Ee$1();
  return createMemo(() => e.resolvePath(t()));
}, $e$1 = (t) => {
  const e = W$2();
  return createMemo(() => {
    const n = t();
    return n !== void 0 ? e.renderPath(n) : n;
  });
}, Ie = () => W$2().navigatorFactory(), Me = () => W$2().location;
function Le(t, e = "") {
  const { component: n, preload: r, load: s, children: o, info: a } = t, c = !o || Array.isArray(o) && !o.length, f = { key: t, component: n, preload: r || s, info: a };
  return te$1(t.path).reduce((h, l) => {
    for (const m of Z$2(l)) {
      const d = Pe(e, m);
      let p = c ? d : d.split("/*", 1)[0];
      p = p.split("/").map((g) => g.startsWith(":") || g.startsWith("*") ? g : encodeURIComponent(g)).join("/"), h.push({ ...f, originalPath: l, pattern: p, matcher: xe$1(p, !c, t.matchFilters) });
    }
    return h;
  }, []);
}
function Se$1(t, e = 0) {
  return { routes: t, score: be(t[t.length - 1]) * 1e4 - e, matcher(n) {
    const r = [];
    for (let s = t.length - 1; s >= 0; s--) {
      const o = t[s], a = o.matcher(n);
      if (!a) return null;
      r.unshift({ ...a, route: o });
    }
    return r;
  } };
}
function te$1(t) {
  return Array.isArray(t) ? t : [t];
}
function Oe(t, e = "", n = [], r = []) {
  const s = te$1(t);
  for (let o = 0, a = s.length; o < a; o++) {
    const c = s[o];
    if (c && typeof c == "object") {
      c.hasOwnProperty("path") || (c.path = "");
      const f = Le(c, e);
      for (const h of f) {
        n.push(h);
        const l = Array.isArray(c.children) && c.children.length === 0;
        if (c.children && !l) Oe(c.children, h.pattern, n, r);
        else {
          const m = Se$1([...n], r.length);
          r.push(m);
        }
        n.pop();
      }
    }
  }
  return n.length ? r : r.sort((o, a) => a.score - o.score);
}
function I$3(t, e) {
  for (let n = 0, r = t.length; n < r; n++) {
    const s = t[n].matcher(e);
    if (s) return s;
  }
  return [];
}
function Fe(t, e, n) {
  const r = new URL(ve$1), s = createMemo((l) => {
    const m = t();
    try {
      return new URL(m, r);
    } catch {
      return console.error(`Invalid path ${m}`), l;
    }
  }, r, { equals: (l, m) => l.href === m.href }), o = createMemo(() => s().pathname), a = createMemo(() => s().search, true), c = createMemo(() => s().hash), f = () => "", h = on(a, () => V$1(s()));
  return { get pathname() {
    return o();
  }, get search() {
    return a();
  }, get hash() {
    return c();
  }, get state() {
    return e();
  }, get key() {
    return f();
  }, query: n ? n(h) : Y$2(h) };
}
let R$1;
function De() {
  return R$1;
}
function Ue(t, e, n, r = {}) {
  const { signal: [s, o], utils: a = {} } = t, c = a.parsePath || ((i) => i), f = a.renderPath || ((i) => i), h = a.beforeLeave || ge(), l = q$1("", r.base || "");
  if (l === void 0) throw new Error(`${l} is not a valid base path`);
  l && !s().value && o({ value: l, replace: true, scroll: false });
  const [m, d] = createSignal(false);
  let p;
  const g = (i, u) => {
    u.value === v() && u.state === E() || (p === void 0 && d(true), R$1 = i, p = u, startTransition(() => {
      p === u && (A(p.value), ne(p.state), resetErrorBoundaries(), isServer || U[1]([]));
    }).finally(() => {
      p === u && batch(() => {
        R$1 = void 0, i === "navigate" && ae(p), d(false), p = void 0;
      });
    }));
  }, [v, A] = createSignal(s().value), [E, ne] = createSignal(s().state), L = Fe(v, E, a.queryWrapper), S = [], U = createSignal(isServer ? ce() : []), z = createMemo(() => typeof r.transformUrl == "function" ? I$3(e(), r.transformUrl(L.pathname)) : I$3(e(), L.pathname)), H = () => {
    const i = z(), u = {};
    for (let y = 0; y < i.length; y++) Object.assign(u, i[y].params);
    return u;
  }, re = a.paramsWrapper ? a.paramsWrapper(H, e) : Y$2(H), K = { pattern: l, path: () => l, outlet: () => null, resolvePath(i) {
    return q$1(l, i);
  } };
  return createRenderEffect(on(s, (i) => g("native", i), { defer: true })), { base: K, location: L, params: re, isRouting: m, renderPath: f, parsePath: c, navigatorFactory: oe, matches: z, beforeLeave: h, preloadRoute: ie, singleFlight: r.singleFlight === void 0 ? true : r.singleFlight, submissions: U };
  function se(i, u, y) {
    untrack(() => {
      if (typeof u == "number") {
        u && (a.go ? a.go(u) : console.warn("Router integration does not support relative routing"));
        return;
      }
      const O = !u || u[0] === "?", { replace: F, resolve: P, scroll: j, state: x } = { replace: false, resolve: !O, scroll: true, ...y }, b = P ? i.resolvePath(u) : q$1(O && L.pathname || "", u);
      if (b === void 0) throw new Error(`Path '${u}' is not a routable path`);
      if (S.length >= Ae) throw new Error("Too many redirects");
      const N = v();
      if (b !== N || x !== E()) if (isServer) {
        const T = getRequestEvent();
        T && (T.response = { status: 302, headers: new Headers({ Location: b }) }), o({ value: b, replace: F, scroll: j, state: x });
      } else h.confirm(b, y) && (S.push({ value: N, replace: F, scroll: j, state: E() }), g("navigate", { value: b, state: x }));
    });
  }
  function oe(i) {
    return i = i || useContext(ee) || K, (u, y) => se(i, u, y);
  }
  function ae(i) {
    const u = S[0];
    u && (o({ ...i, replace: u.replace, scroll: u.scroll }), S.length = 0);
  }
  function ie(i, u) {
    const y = I$3(e(), i.pathname), O = R$1;
    R$1 = "preload";
    for (let F in y) {
      const { route: P, params: j } = y[F];
      P.component && P.component.preload && P.component.preload();
      const { preload: x } = P;
      u && x && runWithOwner(n(), () => x({ params: j, location: { pathname: i.pathname, search: i.search, hash: i.hash, query: V$1(i), state: null, key: "" }, intent: "preload" }));
    }
    R$1 = O;
  }
  function ce() {
    const i = getRequestEvent();
    return i && i.router && i.router.submission ? [i.router.submission] : [];
  }
}
function ze(t, e, n, r) {
  const { base: s, location: o, params: a } = t, { pattern: c, component: f, preload: h } = r().route, l = createMemo(() => r().path);
  f && f.preload && f.preload();
  const m = h ? h({ params: a, location: o, intent: R$1 || "initial" }) : void 0;
  return { parent: e, pattern: c, path: l, outlet: () => f ? createComponent(f, { params: a, location: o, data: m, get children() {
    return n();
  } }) : n(), resolvePath(p) {
    return q$1(s.path(), p, l());
  } };
}

const S$1 = { pltsPV: "monitoring32122", pltsPVCmd: "control", pltsOnGrid: "ongrid", pltsOffGrid: "offgrid", pltb: "pltb", pltmh: "pltmh" }, T$2 = { user: { async login(t) {
  const o = await fetch("undefined/user/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) });
  console.log("db.jsx", o.statusText);
  let n = await o.json();
  return console.log("db.jsx", n), n;
}, async findByToken(t) {
  return await (await fetch("undefined/user/byToken", { method: "POST", headers: { "Content-Type": "application/json", Authorization: t.token }, body: JSON.stringify(t) })).json();
}, async findAll(t) {
  return await (await fetch("undefined/user", { method: "GET", headers: { "Content-Type": "application/json", Authorization: t } })).json();
} }, command: { async [S$1.pltsPV](t, e) {
  const o = "undefined/command/pv";
  return console.log("db.jsx/command:pv", o, t), await (await fetch(o, { method: "POST", headers: { "Content-Type": "application/json", Authorization: e }, body: JSON.stringify(t) })).json();
}, async pltb(t, e) {
  return await (await fetch("undefined/command/pltb", { method: "POST", headers: { "Content-Type": "application/json", Authorization: e }, body: JSON.stringify(t) })).json();
}, async pltmh(t, e) {
  const o = "undefined/command/pltmh", n = async (i, l) => await (await fetch(i, l)).json(), r = { method: "POST", headers: { "Content-Type": "application/json", Authorization: e }, body: JSON.stringify(t) };
  return await n(o, r);
} }, log: { async devicePage({ token: t, plant: e, date: o, before: n, limit: r = 20, signal: a }) {
  const i = new URLSearchParams({ plant: e, date: o, limit: String(r) });
  n != null && i.set("before", String(n));
  const l = new AbortController(), u = () => l.abort();
  (a == null ? void 0 : a.aborted) && u(), a == null ? void 0 : a.addEventListener("abort", u, { once: true });
  const d = setTimeout(u, 15e3);
  try {
    const c = await fetch(`undefined/log/device?${i}`, { headers: { Authorization: t }, signal: l.signal, cache: "no-store" });
    if (c.status === 401 || c.status === 403) throw new Error("Sesi berakhir. Masuk kembali untuk membaca log alat.");
    if (!c.ok) throw new Error("Log alat belum dapat dimuat. Coba muat ulang atau periksa layanan server.");
    const s = await c.json();
    if (s.error || !Array.isArray(s.data) || !s.meta) throw new Error("Respons log alat tidak valid.");
    return s;
  } catch (c) {
    throw l.signal.aborted && !(a == null ? void 0 : a.aborted) ? new Error("Server log belum merespons. Coba muat ulang.") : c;
  } finally {
    clearTimeout(d), a == null ? void 0 : a.removeEventListener("abort", u);
  }
}, async findAll(t, e, o, n, r = -1, a = -1) {
  const i = `undefined/log/daily?limit=${r}&offset=${a}&periode=${n}&group=${e}&date=${o}`;
  return console.log("db.jsx/log", i), await (await fetch(i, { method: "GET", headers: { "Content-Type": "application/json", Authorization: t } })).json();
}, async findLoop(t, e) {
} } }, j$2 = createContext$1();
function k$1(t) {
  const [e, o] = createSignal([]), n = (a) => {
    o((i) => [...i, a]);
  }, r = () => e().length > 0;
  return createComponent$1(j$2.Provider, { value: { msg: e, setMsg: o, MsgExist: r, MsgInsert: n }, get children() {
    return t.children;
  } });
}
function C$1() {
  return useContext(j$2);
}
const b$3 = createContext$1();
function O$3(t) {
  const e = Ie(), o = "user", [n, r] = createSignal({}), { setMsg: a } = C$1(), i = () => n() && n().username, l = (c) => {
    T$2.user.login(c).then((s) => {
      if (s.data && s.data.name) {
        const m = { id: s.data.id, username: s.data.name, role: s.data.role, token: s.data.token };
        r(m), localStorage.setItem(o, JSON.stringify(m)), a(), e("/dashboard");
      } else console.log("auth.context.jsx", s), a(s.message);
    });
  }, u = () => {
    r(null), localStorage.removeItem(o);
  }, d = () => new Promise((s, m) => {
    const p = localStorage.getItem(o);
    p && (r(JSON.parse(p)), s({ state: true, msg: "Load user session ok" }));
  });
  return createComponent$1(b$3.Provider, { value: { auth: n, login: l, logout: u, isLogin: i, loadUser: d }, get children() {
    return t.children;
  } });
}
function P$2() {
  return useContext(b$3);
}

const $$1 = (t) => typeof t == "function", P$1 = (t, s) => $$1(t) ? t(s) : t;
var a;
(function(t) {
  t[t.ADD_TOAST = 0] = "ADD_TOAST", t[t.UPDATE_TOAST = 1] = "UPDATE_TOAST", t[t.UPSERT_TOAST = 2] = "UPSERT_TOAST", t[t.DISMISS_TOAST = 3] = "DISMISS_TOAST", t[t.REMOVE_TOAST = 4] = "REMOVE_TOAST", t[t.START_PAUSE = 5] = "START_PAUSE", t[t.END_PAUSE = 6] = "END_PAUSE";
})(a || (a = {}));
const [T$1, d$1] = createStore({ toasts: [], pausedAt: void 0 }), J$1 = () => {
  const { pausedAt: t, toasts: s } = T$1;
  if (t) return;
  const o = Date.now();
  return s.map((e) => {
    if (e.duration === 1 / 0) return;
    const n = (e.duration || 0) + e.pauseDuration - (o - e.createdAt);
    if (n <= 0) {
      e.visible && l({ type: a.DISMISS_TOAST, toastId: e.id });
      return;
    }
    return setTimeout(() => {
      l({ type: a.DISMISS_TOAST, toastId: e.id });
    }, n);
  });
}, O$2 = /* @__PURE__ */ new Map(), x$2 = (t, s) => {
  if (O$2.has(t)) return;
  const o = setTimeout(() => {
    O$2.delete(t), l({ type: a.REMOVE_TOAST, toastId: t });
  }, s);
  O$2.set(t, o);
}, j$1 = (t) => {
  const s = O$2.get(t);
  O$2.delete(t), s && clearTimeout(s);
}, l = (t) => {
  switch (t.type) {
    case a.ADD_TOAST:
      d$1("toasts", (e) => {
        const n = e;
        return [t.toast, ...n];
      });
      break;
    case a.DISMISS_TOAST:
      const { toastId: s } = t, o = T$1.toasts;
      if (s) {
        const e = o.find((n) => n.id === s);
        e && x$2(s, e.unmountDelay), d$1("toasts", (n) => n.id === s, produce((n) => n.visible = false));
      } else o.forEach((e) => {
        x$2(e.id, e.unmountDelay);
      }), d$1("toasts", (e) => e.id !== void 0, produce((e) => e.visible = false));
      break;
    case a.REMOVE_TOAST:
      if (!t.toastId) {
        d$1("toasts", []);
        break;
      }
      d$1("toasts", (e) => e.filter((p) => p.id !== t.toastId));
      break;
    case a.UPDATE_TOAST:
      t.toast.id && j$1(t.toast.id), d$1("toasts", (e) => e.id === t.toast.id, (e) => ({ ...e, ...t.toast }));
      break;
    case a.UPSERT_TOAST:
      T$1.toasts.find((e) => e.id === t.toast.id) ? l({ type: a.UPDATE_TOAST, toast: t.toast }) : l({ type: a.ADD_TOAST, toast: t.toast });
      break;
    case a.START_PAUSE:
      d$1(produce((e) => {
        e.pausedAt = Date.now(), e.toasts.forEach((n) => {
          n.paused = true;
        });
      }));
      break;
    case a.END_PAUSE:
      const r = t.time - (T$1.pausedAt || 0);
      d$1(produce((e) => {
        e.pausedAt = void 0, e.toasts.forEach((n) => {
          n.pauseDuration += r, n.paused = false;
        });
      }));
      break;
  }
}, W$1 = { blank: 4e3, error: 4e3, success: 2e3, loading: 1 / 0, custom: 4e3 }, b$2 = { id: "", icon: "", unmountDelay: 500, duration: 3e3, ariaProps: { role: "status", "aria-live": "polite" }, className: "", style: {}, position: "top-right", iconTheme: {} }, I$2 = { position: "top-right", toastOptions: b$2, gutter: 8, containerStyle: {}, containerClassName: "" }, _$3 = "16px", K$2 = { position: "fixed", "z-index": 9999, top: _$3, bottom: _$3, left: _$3, right: _$3, "pointer-events": "none" }, B$1 = /* @__PURE__ */ (() => {
  let t = 0;
  return () => String(++t);
})(), X$1 = (t) => {
  L$1((s) => {
    var _a, _b, _c, _d;
    return { containerClassName: (_a = t.containerClassName) != null ? _a : s.containerClassName, containerStyle: (_b = t.containerStyle) != null ? _b : s.containerStyle, gutter: (_c = t.gutter) != null ? _c : s.gutter, position: (_d = t.position) != null ? _d : s.position, toastOptions: { ...t.toastOptions } };
  });
}, Z$1 = (t, s) => {
  const r = t.includes("top") ? { top: 0, "margin-top": `${s}px` } : { bottom: 0, "margin-bottom": `${s}px` }, e = t.includes("center") ? { "justify-content": "center" } : t.includes("right") ? { "justify-content": "flex-end" } : {};
  return { left: 0, right: 0, display: "flex", position: "absolute", transition: "all 230ms cubic-bezier(.21,1.02,.73,1)", ...r, ...e };
}, F$2 = (t, s) => {
  const { toasts: o } = T$1, r = f$1().gutter || I$2.gutter || 8, e = o.filter((u) => (u.position || s) === s && u.height), n = e.findIndex((u) => u.id === t.id), p = e.filter((u, m) => m < n && u.visible).length;
  return e.slice(0, p).reduce((u, m) => u + r + (m.height || 0), 0);
}, [f$1, L$1] = createSignal(I$2), Q$1 = (t, s = "blank", o) => {
  var _a, _b, _c;
  return { ...b$2, ...f$1().toastOptions, ...o, type: s, message: t, pauseDuration: 0, createdAt: Date.now(), visible: true, id: o.id || B$1(), paused: false, style: { ...b$2.style, ...(_a = f$1().toastOptions) == null ? void 0 : _a.style, ...o.style }, duration: o.duration || ((_b = f$1().toastOptions) == null ? void 0 : _b.duration) || W$1[s], position: o.position || ((_c = f$1().toastOptions) == null ? void 0 : _c.position) || f$1().position || b$2.position };
}, A$1 = (t) => (s, o = {}) => createRoot(() => {
  const r = T$1.toasts.find((n) => n.id === o.id), e = Q$1(s, t, { ...r, duration: void 0, ...o });
  return l({ type: a.UPSERT_TOAST, toast: e }), e.id;
}), i = (t, s) => A$1("blank")(t, s);
untrack(() => i);
i.error = A$1("error");
i.success = A$1("success");
i.loading = A$1("loading");
i.custom = A$1("custom");
i.dismiss = (t) => {
  l({ type: a.DISMISS_TOAST, toastId: t });
};
i.promise = (t, s, o) => {
  const r = i.loading(s.loading, { ...o });
  return t.then((e) => (i.success(P$1(s.success, e), { id: r, ...o }), e)).catch((e) => {
    i.error(P$1(s.error, e), { id: r, ...o });
  }), t;
};
i.remove = (t) => {
  l({ type: a.REMOVE_TOAST, toastId: t });
};
const v$3 = createContext$1();
function tt$1(t) {
  const [s] = createSignal(), [o] = createSignal(), [r] = createSignal(), [e, n] = createSignal([]), p = { plts: s, pltb: o, pltmh: r }, h = (g) => {
    n(e().map((c) => c.id === g ? { ...c, showPassword: !c.showPassword } : c));
  }, u = async (g) => {
    const c = await T$2.user.findAll(g);
    c.data && n(c.data);
  }, m = async (g, c, R) => {
    const D = await T$2.command[g](c, R);
    return D.error && i.success(`send ${c.tag} command, ${D.message}`, { position: "top-center", style: { backgroundColor: "red", fontSize: "24px" } }), D.data && i.success(`send ${c.tag} command`, { position: "top-center", style: { backgroundColor: "green", fontSize: "24px" } }), D;
  }, [U, C] = createSignal(p);
  return createComponent$1(v$3.Provider, { value: { data: U, setData: C, command: m, findAllUser: u, users: e, togglePassword: h }, get children() {
    return t.children;
  } });
}
function et$1() {
  return useContext(v$3);
}

var $ = '<circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"></circle>', _$2 = ["<line", ' x1="12" y1="2.2" x2="12" y2="4.6" transform="', '"></line>'], M$1 = '<path d="M12 2.8c3.6 4.3 6.2 7.5 6.2 10.8a6.2 6.2 0 0 1-12.4 0c0-3.3 2.6-6.5 6.2-10.8z" fill="currentColor" stroke="none"></path>', v$2 = '<path d="M3 8.5h10.5a2.75 2.75 0 1 0-2.75-2.75"></path>', g = '<path d="M3 12.5h15a2.75 2.75 0 1 1-2.75 2.75"></path>', k = '<path d="M3 16.5h6.5a2.5 2.5 0 1 1-2.5 2.5"></path>', w$1 = '<rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="currentColor" stroke="none"></rect>', I$1 = '<rect x="13.5" y="3" width="7.5" height="7.5" rx="2" fill="currentColor" stroke="none"></rect>', x$1 = '<rect x="3" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" stroke="none"></rect>', y$1 = '<rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" stroke="none"></rect>', C = '<path d="m3 10 9-7 9 7M5 9v12h14V9"></path>', z$1 = '<path d="M9 21v-8h6v8"></path>', b$1 = '<circle cx="12" cy="12" r="9"></circle>', A = '<path d="M12 11v6"></path>', P = '<circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"></circle>', D = ["<svg", ' viewBox="0 0 40 40" aria-hidden="true"', '><circle cx="20" cy="20" r="20" fill="#004d5c"></circle><circle cx="20" cy="15" r="6.5" fill="#ffffff"></circle><path d="M7.5 33.5c1.6-6.4 6.4-9.6 12.5-9.6s10.9 3.2 12.5 9.6A19.9 19.9 0 0 1 20 40a19.9 19.9 0 0 1-12.5-6.5z" fill="#ffffff"></path></svg>'], N$1 = '<path d="M9.5 14.6V5a2.5 2.5 0 0 1 5 0v9.6a4.3 4.3 0 1 1-5 0z"></path>', V = '<path d="M12 9v8.2"></path>', B = '<circle cx="12" cy="17.6" r="1.6" fill="currentColor" stroke="none"></circle>', R = '<path d="M16.5 6h2M16.5 9h2M16.5 12h2"></path>', S = '<path d="M8.5 2.8c2.6 3.1 4.5 5.4 4.5 7.8a4.5 4.5 0 0 1-9 0c0-2.4 1.9-4.7 4.5-7.8z"></path>', H = '<path d="M17 2c1.5 1.8 2.5 3.1 2.5 4.4a2.5 2.5 0 0 1-5 0c0-1.3 1-2.6 2.5-4.4z"></path>', G$1 = '<path d="M2.5 16.5c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"></path>', O$1 = '<path d="M2.5 20.5c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"></path>', U = '<path d="M12 4.5a5.5 5.5 0 0 0-3.2 10c.7.5 1.2 1.3 1.2 2.2v.5h4v-.5c0-.9.5-1.7 1.2-2.2A5.5 5.5 0 0 0 12 4.5z"></path>', W = '<path d="M9.6 19.6h4.8M10.6 22h2.8"></path>', j = '<path d="M12 1.2v1.4M4.6 4.2l1 1M19.4 4.2l-1 1M1.8 10.2h1.4M20.8 10.2h1.4"></path>', E = '<path d="M13.6 1.8 4.8 13.4h5.6L9.4 22.2 19.2 9.8h-5.9z" fill="currentColor" stroke="none"></path>', F$1 = '<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"></path>', K$1 = '<path d="M3.5 17a8.5 8.5 0 1 1 17 0"></path>', L = '<path d="M12 17 16.2 9.8"></path>', T = '<circle cx="12" cy="17" r="1.4" fill="currentColor" stroke="none"></circle>', q = '<path d="M6.2 11.2l1.3.8M12 6.8v1.5M17.8 11.2l-1.3.8"></path>', J = '<path d="M4 11.5 12 4.5l8 7M6.5 10v9.5h11V10"></path>', Q = '<path d="M10 19.5v-5h4v5"></path>', X = '<path d="M20 12a8 8 0 1 1-2.6-5.9"></path>', Y$1 = '<path d="M20.5 3.5v4.8h-4.8"></path>', Z = '<path d="M12 3v8"></path>', tt = '<path d="M6.3 6.9a8 8 0 1 0 11.4 0"></path>', rt = '<circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"></circle>', et = ["<path", ' transform="', '"></path>'], nt = '<path d="m6 9 6 6 6-6"></path>';
const n = (t) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", class: t.class || "w-6 h-6" });
function ot(t) {
  const a = [0, 45, 90, 135, 180, 225, 270, 315];
  return ssrElement("svg", n(t), () => [ssr($), "<!--$-->", escape(a.map((l) => ssr(_$2, ssrHydrationKey(), `rotate(${escape(l, true)} 12 12)`))), "<!--/-->"], true);
}
function u(t) {
  return ssrElement("svg", n(t), () => ssr(M$1), true);
}
function m(t) {
  return ssrElement("svg", n(t), () => [ssr(v$2), ssr(g), ssr(k)], true);
}
function d(t) {
  return ssrElement("svg", n(t), () => [ssr(w$1), ssr(I$1), ssr(x$1), ssr(y$1)], true);
}
function ct(t) {
  return ssrElement("svg", n(t), () => [ssr(C), ssr(z$1)], true);
}
function at(t) {
  return ssrElement("svg", n(t), () => [ssr(b$1), ssr(A), ssr(P)], true);
}
function $t(t) {
  return ssr(D, ssrHydrationKey(), ssrAttribute("class", escape(t.class, true) || "w-10 h-10", false));
}
function lt(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "1.5" }), () => [ssr(N$1), ssr(V), ssr(B), ssr(R)], true);
}
function pt(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "1.5" }), () => [ssr(S), ssr(H), ssr(G$1), ssr(O$1)], true);
}
function ht(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "1.5" }), () => [ssr(U), ssr(W), ssr(j)], true);
}
function f(t) {
  return ssrElement("svg", n(t), () => ssr(E), true);
}
function _t$1(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.2" }), () => ssr(F$1), true);
}
function st(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.2" }), () => [ssr(K$1), ssr(L), ssr(T), ssr(q)], true);
}
function Mt$1(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.2" }), () => [ssr(J), ssr(Q)], true);
}
function it(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.2" }), () => [ssr(X), ssr(Y$1)], true);
}
function vt(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.2" }), () => [ssr(Z), ssr(tt)], true);
}
function ut(t) {
  const a = "M12 12C9.4 9.6 9.2 5 12 2.6c2.8 2.4 2.6 7 0 9.4z";
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "1.5" }), () => ["<!--$-->", escape([0, 120, 240].map((l) => ssr(et, ssrHydrationKey() + ssrAttribute("d", escape(a, true), false), `rotate(${escape(l, true)} 12 12)`))), "<!--/-->", ssr(rt)], true);
}
function gt(t) {
  return ssrElement("svg", mergeProps(() => n(t), { "stroke-width": "2.5" }), () => ssr(nt), true);
}
const mt = { thermometer: lt, humidity: pt, bulb: ht, bolt: f, drop: u, gauge: st, rotate: it, wind: m, fan: ut };
function kt(t) {
  return createComponent$1(Dynamic, { get component() {
    return mt[t.name] || f;
  }, get class() {
    return t.class;
  } });
}
const dt = { home: ct, info: at, sun: ot, drop: u, wind: m, grid: d };
function wt(t) {
  return createComponent$1(Dynamic, { get component() {
    return dt[t.name] || d;
  }, get class() {
    return t.class;
  } });
}

var v$1 = ["<nav", ' aria-label="Informasi website"', "><ul", ">", "</ul></nav>"], b = ["<li", "><a", ' class="', '"><!--$-->', "<!--/--><!--$-->", "<!--/--></a></li>"], x = ["<aside", ' class="hidden md:flex w-[216px] shrink-0 h-full min-h-0 flex-col overflow-y-auto overscroll-y-none bg-sisgrid text-white font-poppins"><a href="/dashboard" aria-label="Dashboard SISGRID" class="flex shrink-0 items-center justify-center px-6 pt-7 pb-9 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"><img src="/sisgrid-logo.svg" alt="Logo SISGRID" width="168" height="56" class="w-full h-16 object-contain"></a><nav class="shrink-0 px-2.5 pb-4" aria-label="Menu utama"><ul class="space-y-2">', "</ul></nav><!--$-->", "<!--/--></aside>"];
const w = ["root", "admin", "dosen", "asisten"], y = [{ label: "Beranda", url: "/", icon: "home" }, { label: "Tentang", url: "/about", icon: "info" }];
function I(r) {
  const l = Me(), i = (s) => (l.pathname.replace(/\/+$/, "") || "/") === s.url;
  return ssr(v$1, ssrHydrationKey(), ssrAttribute("class", r.compact ? "w-full" : "mt-auto shrink-0 border-t border-white/20 px-2.5 py-4", false), ssrAttribute("class", r.compact ? "grid grid-cols-2 gap-2" : "space-y-2", false), escape(createComponent$1(For, { each: y, children: (s) => ssr(b, ssrHydrationKey(), ssrAttribute("href", escape(s.url, true), false) + ssrAttribute("aria-current", i(s) ? "page" : escape(void 0, true), false), `flex min-h-11 items-center gap-3 rounded-full font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${r.compact ? "justify-center px-3 py-2 text-sm" : "px-5 py-2.5 text-[15px]"} ${i(s) ? "bg-white text-sisgrid" : "text-white hover:bg-white/10"}`, escape(createComponent$1(wt, { get name() {
    return s.icon;
  }, get class() {
    return r.compact ? "w-5 h-5 shrink-0" : "w-6 h-6 shrink-0";
  } })), escape(s.label)) })));
}
function _$1(r) {
  const { auth: l } = P$2(), i = Me(), s = (e) => {
    const u = l() && l().role;
    return u ? w.includes(u) ? true : !!(e.roles && e.roles.includes(u)) : false;
  }, f = (e) => i.pathname === e.url || i.pathname.startsWith(`${e.url}/`);
  return ssr(x, ssrHydrationKey(), escape(createComponent$1(For, { get each() {
    return r.items;
  }, children: (e) => createComponent$1(Show, { get when() {
    return s(e);
  }, get children() {
    return ssr(b, ssrHydrationKey(), ssrAttribute("href", escape(e.url, true), false) + ssrAttribute("aria-current", f(e) ? "page" : escape(void 0, true), false), `flex items-center gap-3 rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${f(e) ? "bg-white text-sisgrid" : "text-white hover:bg-white/10"}`, escape(createComponent$1(wt, { get name() {
      return e.icon;
    }, class: "w-6 h-6 shrink-0" })), escape(e.label));
  } }) })), escape(createComponent$1(I, {})));
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
function Ut(e) {
  let t;
  const r = ve(e), n = { duplex: "half", method: e.method, headers: e.headers };
  return e.node.req.body instanceof ArrayBuffer ? new Request(r, { ...n, body: e.node.req.body }) : new Request(r, { ...n, get body() {
    return t || (t = Kt(e), t);
  } });
}
function Dt(e) {
  var _a;
  return (_a = e.web) != null ? _a : e.web = { request: Ut(e), url: ve(e) }, e.web.request;
}
function _t() {
  return Xt();
}
const ye = Symbol("$HTTPEvent");
function Ft(e) {
  return typeof e == "object" && (e instanceof H3Event || (e == null ? void 0 : e[ye]) instanceof H3Event || (e == null ? void 0 : e.__is_event__) === true);
}
function v(e) {
  return function(...t) {
    var _a;
    let r = t[0];
    if (Ft(r)) t[0] = r instanceof H3Event || r.__is_event__ ? r : r[ye];
    else {
      if (!((_a = globalThis.app.config.server.experimental) == null ? void 0 : _a.asyncContext)) throw new Error("AsyncLocalStorage was not enabled. Use the `server.experimental.asyncContext: true` option in your app configuration to enable it. Or, pass the instance of HTTPEvent that you have as the first argument to the function.");
      if (r = _t(), !r) throw new Error("No HTTPEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.");
      t.unshift(r);
    }
    return e(...t);
  };
}
const ve = v(getRequestURL), Mt = v(getRequestIP), z = v(setResponseStatus), te = v(getResponseStatus), qt = v(getResponseStatusText), _ = v(getResponseHeaders), re = v(getResponseHeader), Ot = v(setResponseHeader), Nt = v(appendResponseHeader), se = v(sendRedirect), Vt = v(getCookie), zt = v(setCookie), we = v(sendWebResponse), Gt = v(setHeader), Kt = v(getRequestWebStream), Jt = v(removeResponseHeader), Yt = v(Dt);
function Qt() {
  var _a;
  return getContext("nitro-app", { asyncContext: !!((_a = globalThis.app.config.server.experimental) == null ? void 0 : _a.asyncContext), AsyncLocalStorage: AsyncLocalStorage });
}
function Xt() {
  return Qt().use().event;
}
const N = "solidFetchEvent";
function Zt(e) {
  return { request: Yt(e), response: tr(e), clientAddress: Mt(e), locals: {}, nativeEvent: e };
}
function Y(e) {
  if (!e.context[N]) {
    const t = Zt(e);
    e.context[N] = t;
  }
  return e.context[N];
}
class er {
  constructor(t) {
    __publicField(this, "event");
    this.event = t;
  }
  get(t) {
    const r = re(this.event, t);
    return Array.isArray(r) ? r.join(", ") : r || null;
  }
  has(t) {
    return this.get(t) !== void 0;
  }
  set(t, r) {
    return Ot(this.event, t, r);
  }
  delete(t) {
    return Jt(this.event, t);
  }
  append(t, r) {
    Nt(this.event, t, r);
  }
  getSetCookie() {
    const t = re(this.event, "Set-Cookie");
    return Array.isArray(t) ? t : [t];
  }
  forEach(t) {
    return Object.entries(_(this.event)).forEach(([r, n]) => t(Array.isArray(n) ? n.join(", ") : n, r, this));
  }
  entries() {
    return Object.entries(_(this.event)).map(([t, r]) => [t, Array.isArray(r) ? r.join(", ") : r])[Symbol.iterator]();
  }
  keys() {
    return Object.keys(_(this.event))[Symbol.iterator]();
  }
  values() {
    return Object.values(_(this.event)).map((t) => Array.isArray(t) ? t.join(", ") : t)[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.entries()[Symbol.iterator]();
  }
}
function tr(e) {
  return { get status() {
    return te(e);
  }, set status(t) {
    z(e, t);
  }, get statusText() {
    return qt(e);
  }, set statusText(t) {
    z(e, te(e), t);
  }, headers: new er(e) };
}
function ne(e) {
  return async (t) => {
    const r = Y(t), n = await e(r);
    if (n) we(t, n);
    else return;
  };
}
function oe(e) {
  return async (t, r) => {
    const n = Y(t), s = await e(n, r);
    if (s) we(t, s);
    else return;
  };
}
function rr({ onRequest: e, onBeforeResponse: t }) {
  return { onRequest: typeof e == "function" ? ne(e) : Array.isArray(e) ? e.map(ne) : void 0, onBeforeResponse: typeof t == "function" ? oe(t) : Array.isArray(t) ? t.map(oe) : void 0 };
}
const ie = rr({ onRequest: [(e) => {
  console.log("src/middleware.jsx", e.request.url);
}] }), ke = (e) => (t) => {
  const { base: r } = t, n = children(() => t.children), s = createMemo(() => Oe(n(), t.base || ""));
  let i;
  const o = Ue(e, s, () => i, { base: r, singleFlight: t.singleFlight, transformUrl: t.transformUrl });
  return e.create && e.create(o), createComponent$1(Ce.Provider, { value: o, get children() {
    return createComponent$1(sr, { routerState: o, get root() {
      return t.root;
    }, get preload() {
      return t.rootPreload || t.rootLoad;
    }, get children() {
      return [(i = getOwner()) && null, createComponent$1(nr, { routerState: o, get branches() {
        return s();
      } })];
    } });
  } });
};
function sr(e) {
  const t = e.routerState.location, r = e.routerState.params, n = createMemo(() => e.preload && untrack(() => {
    e.preload({ params: r, location: t, intent: De() || "initial" });
  }));
  return createComponent$1(Show, { get when() {
    return e.root;
  }, keyed: true, get fallback() {
    return e.children;
  }, children: (s) => createComponent$1(s, { params: r, location: t, get data() {
    return n();
  }, get children() {
    return e.children;
  } }) });
}
function nr(e) {
  if (isServer) {
    const s = getRequestEvent();
    if (s && s.router && s.router.dataOnly) {
      or(s, e.routerState, e.branches);
      return;
    }
    s && ((s.router || (s.router = {})).matches || (s.router.matches = e.routerState.matches().map(({ route: i, path: o, params: l }) => ({ path: i.originalPath, pattern: i.pattern, match: o, params: l, info: i.info }))));
  }
  const t = [];
  let r;
  const n = createMemo(on(e.routerState.matches, (s, i, o) => {
    let l = i && s.length === i.length;
    const g = [];
    for (let p = 0, $ = s.length; p < $; p++) {
      const R = i && i[p], u = s[p];
      o && R && u.route.key === R.route.key ? g[p] = o[p] : (l = false, t[p] && t[p](), createRoot((y) => {
        t[p] = y, g[p] = ze(e.routerState, g[p - 1] || e.routerState.base, ae(() => n()[p + 1]), () => e.routerState.matches()[p]);
      }));
    }
    return t.splice(s.length).forEach((p) => p()), o && l ? o : (r = g[0], g);
  }));
  return ae(() => n() && r)();
}
const ae = (e) => () => createComponent$1(Show, { get when() {
  return e();
}, keyed: true, children: (t) => createComponent$1(ee.Provider, { value: t, get children() {
  return t.outlet();
} }) });
function or(e, t, r) {
  const n = new URL(e.request.url), s = I$3(r, new URL(e.router.previousUrl || e.request.url).pathname), i = I$3(r, n.pathname);
  for (let o = 0; o < i.length; o++) {
    (!s[o] || i[o].route !== s[o].route) && (e.router.dataOnly = true);
    const { route: l, params: g } = i[o];
    l.preload && l.preload({ params: g, location: t.location, intent: "preload" });
  }
}
function ir([e, t], r, n) {
  return [e, n ? (s) => t(n(s)) : t];
}
function ar(e) {
  let t = false;
  const r = (s) => typeof s == "string" ? { value: s } : s, n = ir(createSignal(r(e.get()), { equals: (s, i) => s.value === i.value && s.state === i.state }), void 0, (s) => (!t && e.set(s), sharedConfig.registry && !sharedConfig.done && (sharedConfig.done = true), s));
  return e.init && onCleanup(e.init((s = e.get()) => {
    t = true, n[1](r(s)), t = false;
  })), ke({ signal: n, create: e.create, utils: e.utils });
}
function cr(e, t, r) {
  return e.addEventListener(t, r), () => e.removeEventListener(t, r);
}
function lr(e, t) {
  const r = e && document.getElementById(e);
  r ? r.scrollIntoView() : t && window.scrollTo(0, 0);
}
function ur(e) {
  const t = new URL(e);
  return t.pathname + t.search;
}
function dr(e) {
  let t;
  const r = { value: e.url || (t = getRequestEvent()) && ur(t.request.url) || "" };
  return ke({ signal: [() => r, (n) => Object.assign(r, n)] })(e);
}
const pr = /* @__PURE__ */ new Map();
function mr(e = true, t = false, r = "/_server", n) {
  return (s) => {
    const i = s.base.path(), o = s.navigatorFactory(s.base);
    let l, g;
    function p(d) {
      return d.namespaceURI === "http://www.w3.org/2000/svg";
    }
    function $(d) {
      if (d.defaultPrevented || d.button !== 0 || d.metaKey || d.altKey || d.ctrlKey || d.shiftKey) return;
      const m = d.composedPath().find((X) => X instanceof Node && X.nodeName.toUpperCase() === "A");
      if (!m || t && !m.hasAttribute("link")) return;
      const w = p(m), b = w ? m.href.baseVal : m.href;
      if ((w ? m.target.baseVal : m.target) || !b && !m.hasAttribute("state")) return;
      const B = (m.getAttribute("rel") || "").split(/\s+/);
      if (m.hasAttribute("download") || B && B.includes("external")) return;
      const U = w ? new URL(b, document.baseURI) : new URL(b);
      if (!(U.origin !== window.location.origin || i && U.pathname && !U.pathname.toLowerCase().startsWith(i.toLowerCase()))) return [m, U];
    }
    function R(d) {
      const m = $(d);
      if (!m) return;
      const [w, b] = m, Q = s.parsePath(b.pathname + b.search + b.hash), B = w.getAttribute("state");
      d.preventDefault(), o(Q, { resolve: false, replace: w.hasAttribute("replace"), scroll: !w.hasAttribute("noscroll"), state: B ? JSON.parse(B) : void 0 });
    }
    function u(d) {
      const m = $(d);
      if (!m) return;
      const [w, b] = m;
      n && (b.pathname = n(b.pathname)), s.preloadRoute(b, w.getAttribute("preload") !== "false");
    }
    function y(d) {
      clearTimeout(l);
      const m = $(d);
      if (!m) return g = null;
      const [w, b] = m;
      g !== w && (n && (b.pathname = n(b.pathname)), l = setTimeout(() => {
        s.preloadRoute(b, w.getAttribute("preload") !== "false"), g = w;
      }, 20));
    }
    function k(d) {
      if (d.defaultPrevented) return;
      let m = d.submitter && d.submitter.hasAttribute("formaction") ? d.submitter.getAttribute("formaction") : d.target.getAttribute("action");
      if (!m) return;
      if (!m.startsWith("https://action/")) {
        const b = new URL(m, ve$1);
        if (m = s.parsePath(b.pathname + b.search), !m.startsWith(r)) return;
      }
      if (d.target.method.toUpperCase() !== "POST") throw new Error("Only POST forms are supported for Actions");
      const w = pr.get(m);
      if (w) {
        d.preventDefault();
        const b = new FormData(d.target, d.submitter);
        w.call({ r: s, f: d.target }, d.target.enctype === "multipart/form-data" ? b : new URLSearchParams(b));
      }
    }
    delegateEvents(["click", "submit"]), document.addEventListener("click", R), e && (document.addEventListener("mousemove", y, { passive: true }), document.addEventListener("focusin", u, { passive: true }), document.addEventListener("touchstart", u, { passive: true })), document.addEventListener("submit", k), onCleanup(() => {
      document.removeEventListener("click", R), e && (document.removeEventListener("mousemove", y), document.removeEventListener("focusin", u), document.removeEventListener("touchstart", u)), document.removeEventListener("submit", k);
    });
  };
}
function hr(e) {
  if (isServer) return dr(e);
  const t = () => {
    const n = window.location.pathname.replace(/^\/+/, "/") + window.location.search, s = window.history.state && window.history.state._depth && Object.keys(window.history.state).length === 1 ? void 0 : window.history.state;
    return { value: n + window.location.hash, state: s };
  }, r = ge();
  return ar({ get: t, set({ value: n, replace: s, scroll: i, state: o }) {
    s ? window.history.replaceState(_e(o), "", n) : window.history.pushState(o, "", n), lr(decodeURIComponent(window.location.hash.slice(1)), i), Q$2();
  }, init: (n) => cr(window, "popstate", qe(n, (s) => {
    if (s && s < 0) return !r.confirm(s);
    {
      const i = t();
      return !r.confirm(i.value, { state: i.state });
    }
  })), create: mr(e.preload, e.explicitLinks, e.actionBase, e.transformUrl), utils: { go: (n) => window.history.go(n), beforeLeave: r } })(e);
}
var gr = " ";
const br = { style: (e) => ssrElement("style", e.attrs, () => escape(e.children), true), link: (e) => ssrElement("link", e.attrs, void 0, true), script: (e) => e.attrs.src ? ssrElement("script", mergeProps(() => e.attrs, { get id() {
  return e.key;
} }), () => ssr(gr), true) : null, noscript: (e) => ssrElement("noscript", e.attrs, () => escape(e.children), true) };
function G(e, t) {
  let { tag: r, attrs: { key: n, ...s } = { key: void 0 }, children: i } = e;
  return br[r]({ attrs: { ...s, nonce: t }, key: n, children: i });
}
function yr(e, t, r, n = "default") {
  return lazy(async () => {
    var _a;
    {
      const i = (await e.import())[n], l = (await ((_a = t.inputs) == null ? void 0 : _a[e.src].assets())).filter((p) => p.tag === "style" || p.attrs.rel === "stylesheet");
      return { default: (p) => [...l.map(($) => G($)), createComponent(i, p)] };
    }
  });
}
const Ee = [{ page: true, $component: { src: "src/routes/about.jsx?pick=default&pick=$css", build: () => import('../build/about2.mjs'), import: () => import('../build/about2.mjs') }, path: "/about", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/about.jsx" }, { page: true, $component: { src: "src/routes/dashboard.jsx?pick=default&pick=$css", build: () => import('../build/dashboard2.mjs'), import: () => import('../build/dashboard2.mjs') }, path: "/dashboard", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/dashboard.jsx" }, { page: true, $component: { src: "src/routes/index.jsx?pick=default&pick=$css", build: () => import('../build/index3.mjs'), import: () => import('../build/index3.mjs') }, path: "/", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/index.jsx" }, { page: true, $component: { src: "src/routes/login.jsx?pick=default&pick=$css", build: () => import('../build/login2.mjs'), import: () => import('../build/login2.mjs') }, path: "/login", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/login.jsx" }, { page: true, $component: { src: "src/routes/pltb.jsx?pick=default&pick=$css", build: () => import('../build/pltb3.mjs'), import: () => import('../build/pltb3.mjs') }, path: "/pltb", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/pltb.jsx" }, { page: true, $component: { src: "src/routes/pltmh.jsx?pick=default&pick=$css", build: () => import('../build/pltmh3.mjs'), import: () => import('../build/pltmh3.mjs') }, path: "/pltmh", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/pltmh.jsx" }, { page: true, $component: { src: "src/routes/profile.jsx?pick=default&pick=$css", build: () => import('../build/profile2.mjs'), import: () => import('../build/profile2.mjs') }, path: "/profile", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/profile.jsx" }, { page: true, $component: { src: "src/routes/smartgrid.jsx?pick=default&pick=$css", build: () => import('../build/smartgrid2.mjs'), import: () => import('../build/smartgrid2.mjs') }, path: "/smartgrid", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/smartgrid.jsx" }, { page: true, $component: { src: "src/routes/users.jsx?pick=default&pick=$css", build: () => import('../build/users2.mjs'), import: () => import('../build/users2.mjs') }, path: "/users", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/users.jsx" }, { page: true, $component: { src: "src/routes/[...404].jsx?pick=default&pick=$css", build: () => import('../build/_...404_2.mjs'), import: () => import('../build/_...404_2.mjs') }, path: "/*404", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/[...404].jsx" }, { page: true, $component: { src: "src/routes/histories/offgrid.jsx?pick=default&pick=$css", build: () => import('../build/offgrid3.mjs'), import: () => import('../build/offgrid3.mjs') }, path: "/histories/offgrid", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/offgrid.jsx" }, { page: true, $component: { src: "src/routes/histories/ongrid.jsx?pick=default&pick=$css", build: () => import('../build/ongrid3.mjs'), import: () => import('../build/ongrid3.mjs') }, path: "/histories/ongrid", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/ongrid.jsx" }, { page: true, $component: { src: "src/routes/histories/pltb.jsx?pick=default&pick=$css", build: () => import('../build/pltb22.mjs'), import: () => import('../build/pltb22.mjs') }, path: "/histories/pltb", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pltb.jsx" }, { page: true, $component: { src: "src/routes/histories/pltmh.jsx?pick=default&pick=$css", build: () => import('../build/pltmh22.mjs'), import: () => import('../build/pltmh22.mjs') }, path: "/histories/pltmh", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pltmh.jsx" }, { page: true, $component: { src: "src/routes/histories/pv.jsx?pick=default&pick=$css", build: () => import('../build/pv3.mjs'), import: () => import('../build/pv3.mjs') }, path: "/histories/pv", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/histories/pv.jsx" }, { page: true, $component: { src: "src/routes/plts/index.jsx?pick=default&pick=$css", build: () => import('../build/index22.mjs'), import: () => import('../build/index22.mjs') }, path: "/plts/", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/index.jsx" }, { page: true, $component: { src: "src/routes/plts/offgrid.jsx?pick=default&pick=$css", build: () => import('../build/offgrid22.mjs'), import: () => import('../build/offgrid22.mjs') }, path: "/plts/offgrid", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/offgrid.jsx" }, { page: true, $component: { src: "src/routes/plts/ongrid.jsx?pick=default&pick=$css", build: () => import('../build/ongrid22.mjs'), import: () => import('../build/ongrid22.mjs') }, path: "/plts/ongrid", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/ongrid.jsx" }, { page: true, $component: { src: "src/routes/plts/pv.jsx?pick=default&pick=$css", build: () => import('../build/pv22.mjs'), import: () => import('../build/pv22.mjs') }, path: "/plts/pv", filePath: "C:/Users/Victus/Downloads/WEB/WEB SITE/src/routes/plts/pv.jsx" }], vr = wr(Ee.filter((e) => e.page));
function wr(e) {
  function t(r, n, s, i) {
    const o = Object.values(r).find((l) => s.startsWith(l.id + "/"));
    return o ? (t(o.children || (o.children = []), n, s.slice(o.id.length)), r) : (r.push({ ...n, id: s, path: s.replace(/\/\([^)/]+\)/g, "").replace(/\([^)/]+\)/g, "") }), r);
  }
  return e.sort((r, n) => r.path.length - n.path.length).reduce((r, n) => t(r, n, n.path, n.path), []);
}
function kr(e, t) {
  const r = $r.lookup(e);
  if (r && r.route) {
    const n = t === "HEAD" ? r.route.$HEAD || r.route.$GET : r.route[`$${t}`];
    return n === void 0 ? void 0 : { handler: n, params: r.params };
  }
}
function Er(e) {
  return e.$HEAD || e.$GET || e.$POST || e.$PUT || e.$PATCH || e.$DELETE;
}
const $r = createRouter$1({ routes: Ee.reduce((e, t) => {
  if (!Er(t)) return e;
  let r = t.path.replace(/\/\([^)/]+\)/g, "").replace(/\([^)/]+\)/g, "").replace(/\*([^/]*)/g, (n, s) => `**:${s}`).split("/").map((n) => n.startsWith(":") || n.startsWith("*") ? n : encodeURIComponent(n)).join("/");
  if (/:[^/]*\?/g.test(r)) throw new Error(`Optional parameters are not supported in API routes: ${r}`);
  if (e[r]) throw new Error(`Duplicate API routes for "${r}" found at "${e[r].route.path}" and "${t.path}"`);
  return e[r] = { route: t }, e;
}, {}) });
function $e() {
  function e(r) {
    return { ...r, ...r.$$route ? r.$$route.require().route : void 0, info: { ...r.$$route ? r.$$route.require().route.info : {}, filesystem: true }, component: r.$component && yr(r.$component, globalThis.MANIFEST.client, globalThis.MANIFEST.ssr), children: r.children ? r.children.map(e) : void 0 };
  }
  return vr.map(e);
}
let ce;
const xr = isServer ? () => getRequestEvent().routes : () => ce || (ce = $e()), Sr = { display: "flex", "align-items": "center", color: "#363636", background: "white", "box-shadow": "0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05)", "max-width": "350px", "pointer-events": "auto", padding: "8px 10px", "border-radius": "4px", "line-height": "1.3", "will-change": "transform" }, Rr = { display: "flex", "align-items": "center", flex: "1 1 auto", margin: "4px 10px", "white-space": "pre-line" }, F = { "flex-shrink": 0, "min-width": "20px", "min-height": "20px", display: "flex", "align-items": "center", "justify-content": "center", "text-align": "center" }, O = (e) => ({ calcMode: "spline", keyTimes: "0; 1", keySplines: e });
var Tr = ["<div", ' style="', '"', "><style>.sldt-active{z-index:9999;}.sldt-active>*{pointer-events:auto;}</style><!--$-->", "<!--/--></div>"];
const Cr = (e) => (createEffect(() => {
  X$1(e);
}), createEffect(() => {
  const t = J$1();
  onCleanup(() => {
    t && t.forEach((r) => r && clearTimeout(r));
  });
}), ssr(Tr, ssrHydrationKey(), ssrStyle({ ...K$2, ...e.containerStyle }), ssrAttribute("class", escape(e.containerClassName, true), false), escape(createComponent$1(For, { get each() {
  return T$1.toasts;
}, children: (t) => createComponent$1(jr, { toast: t }) }))));
var M = ["<div", ' style="', '">', "</div>"], Ar = ["<div", ' style="', '"><!--$-->', "<!--/-->", "</div>"];
const Pr = (e) => (createEffect(() => {
}), ssr(Ar, ssrHydrationKey() + ssrAttribute("class", escape(e.toast.className, true), false), ssrStyle({ ...Sr, ...e.toast.style }), escape(createComponent$1(Switch, { get children() {
  return [createComponent$1(Match, { get when() {
    return e.toast.icon;
  }, get children() {
    return ssr(M, ssrHydrationKey(), ssrStyle(F), escape(e.toast.icon));
  } }), createComponent$1(Match, { get when() {
    return e.toast.type === "loading";
  }, get children() {
    return ssr(M, ssrHydrationKey(), ssrStyle(F), escape(createComponent$1(Fr, mergeProps(() => e.toast.iconTheme))));
  } }), createComponent$1(Match, { get when() {
    return e.toast.type === "success";
  }, get children() {
    return ssr(M, ssrHydrationKey(), ssrStyle(F), escape(createComponent$1(Hr, mergeProps(() => e.toast.iconTheme))));
  } }), createComponent$1(Match, { get when() {
    return e.toast.type === "error";
  }, get children() {
    return ssr(M, ssrHydrationKey(), ssrStyle(F), escape(createComponent$1(Dr, mergeProps(() => e.toast.iconTheme))));
  } })];
} })), ssrElement("div", mergeProps({ style: Rr }, () => e.toast.ariaProps), () => escape(P$1(e.toast.message, e.toast)), false)));
var Br = ["<div", ' style="', '"', ">", "</div>"];
const jr = (e) => {
  const t = () => {
    const n = e.toast.position || b$2.position, s = F$2(e.toast, n);
    return Z$1(n, s);
  }, r = createMemo(() => t());
  return onMount(() => {
  }), ssr(Br, ssrHydrationKey(), ssrStyle(r()), ssrAttribute("class", e.toast.visible ? "sldt-active" : "", false), e.toast.type === "custom" ? escape(P$1(e.toast.message, e.toast)) : escape(createComponent$1(Pr, { get toast() {
    return e.toast;
  }, get position() {
    return e.toast.position || b$2.position;
  } })));
};
var Wr = ["<circle", ' cx="16" cy="16" r="0">', "", "</circle>"], Lr = ["<circle", ' cx="16" cy="16" r="12" opacity="0">', "", "</circle>"];
const xe = (e) => {
  const t = { dur: "0.35s", begin: "100ms", fill: "freeze", calcMode: "spline", keyTimes: "0; 0.6; 1", keySplines: "0.25 0.71 0.4 0.88; .59 .22 .87 .63" };
  return ssr(Wr, ssrHydrationKey() + ssrAttribute("fill", escape(e.fill, true), false), ssrElement("animate", mergeProps({ attributeName: "opacity", values: "0; 1; 1" }, t), void 0, false), ssrElement("animate", mergeProps({ attributeName: "r", values: "0; 17.5; 16" }, t), void 0, false));
}, Se = (e) => {
  const t = { dur: "1s", begin: e.begin || "320ms", fill: "freeze", ...O("0.0 0.0 0.2 1") };
  return ssr(Lr, ssrHydrationKey() + ssrAttribute("fill", escape(e.fill, true), false), ssrElement("animate", mergeProps({ attributeName: "opacity", values: "1; 0" }, t), void 0, false), ssrElement("animate", mergeProps({ attributeName: "r", values: "12; 26" }, t), void 0, false));
};
var Ir = ["<svg", ' style="', '" viewBox="0 0 32 32" width="1.25rem" height="1.25rem"><!--$-->', "<!--/--><!--$-->", '<!--/--><path fill="none"', ' stroke-width="4" stroke-dasharray="22" stroke-dashoffset="22" stroke-linecap="round" stroke-miterlimit="10" d="M9.8,17.2l3.8,3.6c0.1,0.1,0.3,0.1,0.4,0l9.6-9.7">', "</path></svg>"];
const Hr = (e) => {
  const t = e.primary || "#34C759";
  return ssr(Ir, ssrHydrationKey(), "overflow:visible", escape(createComponent$1(xe, { fill: t })), escape(createComponent$1(Se, { fill: t, begin: "350ms" })), ssrAttribute("stroke", escape(e.secondary, true) || "#FCFCFC", false), ssrElement("animate", mergeProps({ attributeName: "stroke-dashoffset", values: "22;0", dur: "0.25s", begin: "250ms", fill: "freeze" }, () => O("0.0, 0.0, 0.58, 1.0")), void 0, false));
};
var Ur = ["<svg", ' style="', '" viewBox="0 0 32 32" width="1.25rem" height="1.25rem"><!--$-->', "<!--/--><!--$-->", '<!--/--><path fill="none"', ' stroke-width="4" stroke-dasharray="9" stroke-dashoffset="9" stroke-linecap="round" d="M16,7l0,9">', "</path><circle", ' cx="16" cy="23" r="2.5" opacity="0">', "</circle></svg>"];
const Dr = (e) => {
  const t = e.primary || "#FF3B30";
  return ssr(Ur, ssrHydrationKey(), "overflow:visible", escape(createComponent$1(xe, { fill: t })), escape(createComponent$1(Se, { fill: t })), ssrAttribute("stroke", escape(e.secondary, true) || "#FFFFFF", false), ssrElement("animate", mergeProps({ attributeName: "stroke-dashoffset", values: "9;0", dur: "0.2s", begin: "250ms", fill: "freeze" }, () => O("0.0, 0.0, 0.58, 1.0")), void 0, false), ssrAttribute("fill", escape(e.secondary, true) || "#FFFFFF", false), ssrElement("animate", mergeProps({ attributeName: "opacity", values: "0;1", dur: "0.25s", begin: "350ms", fill: "freeze" }, () => O("0.0, 0.0, 0.58, 1.0")), void 0, false));
};
var _r = ["<svg", ' style="', '" viewBox="0 0 32 32" width="1.25rem" height="1.25rem"><path fill="none"', ' stroke-width="4" stroke-miterlimit="10" d="M16,6c3,0,5.7,1.3,7.5,3.4c1.5,1.8,2.5,4,2.5,6.6c0,5.5-4.5,10-10,10S6,21.6,6,16S10.5,6,16,6z"></path><path fill="none"', ' stroke-width="4" stroke-linecap="round" stroke-miterlimit="10" d="M16,6c3,0,5.7,1.3,7.5,3.4c0.6,0.7,1.1,1.4,1.5,2.2"><animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="0.75s" repeatCount="indefinite"></animateTransform></path></svg>'];
const Fr = (e) => ssr(_r, ssrHydrationKey(), "overflow:visible", ssrAttribute("stroke", escape(e.primary, true) || "#E5E7EB", false), ssrAttribute("stroke", escape(e.secondary, true) || "#4b5563", false)), Mr = createContext$1();
function qr(e) {
  const [t, r] = createSignal(), { data: n, setData: s } = et$1(), { auth: i } = P$2(), [o, l] = createSignal(1.5), [g, p] = createSignal(), $ = () => {
    var u = (/* @__PURE__ */ new Date()).getMilliseconds() - o() < 1500 ? "Online" : "Offline";
    return l((/* @__PURE__ */ new Date()).getMilliseconds()), u;
  }, R = createMemo(() => i() && i().token);
  return createEffect(() => {
    const u = t(), y = i();
    u && y && y.token && u.emit(S$1.refresh, { userId: y.id, name: y.username, role: y.role });
  }), createEffect(() => {
    if (!R()) return;
    const u = io("undefined");
    [S$1.pltsPV, S$1.pltsOffGrid, S$1.pltsOnGrid, S$1.pltb, S$1.pltmh].forEach((k) => {
      u.on(k, (d) => {
        d.payload.state = $(), s({ ...n(), [k]: d.payload });
      });
    }), u.on("webcam", (k) => {
      p(k);
    }), u.on("connect", () => {
      console.log("connected to socket server");
    }), u.on("disconnect", (k) => {
      console.log(`disconnecting from socket server undefined (${k})`);
    }), u.on("connect_error", (k) => {
      console.warn(`socket connect_error: ${k.message}`);
    }), r(u), onCleanup(() => {
      u.off(), u.disconnect(), r(void 0);
    });
  }), createComponent$1(Mr.Provider, { value: { nodeSocket: t, setNodeSocket: r, millis: o, image: g }, get children() {
    return e.children;
  } });
}
function Or(e) {
  return createComponent$1(k$1, { get children() {
    return createComponent$1(tt$1, { get children() {
      return createComponent$1(O$3, { get children() {
        return createComponent$1(qr, { get children() {
          return e.children;
        } });
      } });
    } });
  } });
}
const Nr = [{ label: "PLTS", description: "sistem pembangkit listrik tenaga surya (PLTS)", url: "/plts", icon: "sun", childs: [{ label: "On Grid", description: "sistem pembangkit listrik tenaga surya (PLTS) yang terhubung ke jaringan listrik umum", url: "/plts/ongrid" }, { label: "Off Grid", description: "sistem pembangkit listrik tenaga surya (PLTS) yang tidak terhubung ke jaringan listrik umum", url: "/plts/offgrid" }], roles: ["dosen", "asisten", "plts"] }, { label: "PLTMH", description: "sistem pembangkit listrik tenaga MICRO HYDRO", url: "/pltmh", icon: "drop", roles: ["dosen", "asisten", "pltmh"] }, { label: "PLTB", description: "sistem pembangkit listrik tenaga Angin", url: "/pltb", icon: "wind", roles: ["dosen", "asisten", "pltb"] }, { label: "Smart Grid", description: "praktikum virtual beban dan monitoring gabungan pembangkit", url: "/smartgrid", icon: "grid", roles: ["dosen", "asisten", "praktikan", "plts", "pltmh", "pltb"] }], Vr = { admin: "admin", dosen: "dosen", asisten: "asisten", praktikan: "praktikan" };
var zr = ["<header", ' class="flex justify-between items-center bg-white shadow-md"><div class=""><ul class="container flex h-full items-center p-3 text-black"><li class="', '"><a href="/">Home</a></li><li class="', '"><a href="/about">About</a></li></ul></div><div class="flex flex-row justify-center items-center h-full"><img src="../lengkap-utama.png" alt="Logo" class="w-45 h-12 mb-4"></div></header>'];
const Gr = () => {
  const e = Me();
  P$2(), createSignal(true);
  const t = (r) => r == e.pathname ? "border-sky-600" : "border-transparent hover:border-sky-600";
  return ssr(zr, ssrHydrationKey(), `border-b-2 ${escape(t("/"), true)} mx-1.5 sm:mx-6`, `border-b-2 ${escape(t("/about"), true)} mx-1.5 sm:mx-6`);
};
var Kr = ["<div", ' class="shrink-0">', "</div>"], Jr = ["<div", ' class="sisgrid-shell flex w-full bg-sisgrid-bg"><!--$-->', '<!--/--><div class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"><!--$-->', '<!--/--><main id="page-content" tabindex="0" aria-label="Konten halaman" class="', '"><div class="min-h-full min-w-0"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></main></div></div>"];
function Yr(e) {
  const t = Me(), r = Ie(), { auth: n, loadUser: s } = P$2(), i = ["/dashboard", "/plts", "/pltmh", "/pltb", "/smartgrid"], o = () => i.includes(t.pathname.replace(/\/+$/, ""));
  return createEffect(() => {
    t.pathname;
  }), onMount(async () => {
    s().then((l) => {
      n() && n().username === void 0 && r(void 0);
    });
  }), createEffect(() => {
    t.pathname !== "/" && t.pathname !== "/about" && (!n() || !n().username) && r(void 0), t.pathname === "/users" && n() && n().role === Vr.praktikan && r(void 0);
  }), ssr(Jr, ssrHydrationKey(), escape(createComponent$1(Show, { get when() {
    return t.pathname !== "/" && t.pathname !== "/about" && t.pathname !== "/login";
  }, get children() {
    return createComponent$1(_$1, { items: Nr });
  } })), escape(createComponent$1(Show, { get when() {
    return !o();
  }, get children() {
    return ssr(Kr, ssrHydrationKey(), escape(createComponent$1(Gr, {})));
  } })), `sisgrid-page-scroll flex-1 w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sisgrid ${o() ? "bg-sisgrid-bg" : "bg-gray-100"}`, escape(createComponent$1(Cr, {})), escape(e.children));
}
function Qr() {
  return createComponent$1(hr, { root: (e) => createComponent$1(Or, { get children() {
    return createComponent$1(Yr, { get children() {
      return createComponent$1(Suspense, { get children() {
        return e.children;
      } });
    } });
  } }), get children() {
    return createComponent$1(xr, {});
  } });
}
const Re = isServer ? (e) => {
  const t = getRequestEvent();
  return t.response.status = e.code, t.response.statusText = e.text, onCleanup(() => !t.nativeEvent.handled && !t.complete && (t.response.status = 200)), null;
} : (e) => null;
var Xr = ["<span", ' style="font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;">', "</span>"], Zr = ["<span", ' style="font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;">500 | Internal Server Error</span>'];
const es = (e) => {
  const t = isServer ? "500 | Internal Server Error" : "Error | Uncaught Client Exception";
  return createComponent$1(ErrorBoundary, { fallback: (r) => (console.error(r), [ssr(Xr, ssrHydrationKey(), escape(t)), createComponent$1(Re, { code: 500 })]), get children() {
    return e.children;
  } });
}, ts = (e) => {
  let t = false;
  const r = catchError(() => e.children, (n) => {
    console.error(n), t = !!n;
  });
  return t ? [ssr(Zr, ssrHydrationKey()), createComponent$1(Re, { code: 500 })] : r;
};
var le = ["<script", ">", "<\/script>"], rs = ["<script", ' type="module"', " async", "><\/script>"], ss = ["<script", ' type="module" async', "><\/script>"];
const ns = ssr("<!DOCTYPE html>");
function Te(e, t, r = []) {
  for (let n = 0; n < t.length; n++) {
    const s = t[n];
    if (s.path !== e[0].path) continue;
    let i = [...r, s];
    if (s.children) {
      const o = e.slice(1);
      if (o.length === 0 || (i = Te(o, s.children, i), !i)) continue;
    }
    return i;
  }
}
function os(e) {
  const t = getRequestEvent(), r = t.nonce;
  let n = [];
  return Promise.resolve().then(async () => {
    let s = [];
    if (t.router && t.router.matches) {
      const i = [...t.router.matches];
      for (; i.length && (!i[0].info || !i[0].info.filesystem); ) i.shift();
      const o = i.length && Te(i, t.routes);
      if (o) {
        const l = globalThis.MANIFEST.client.inputs;
        for (let g = 0; g < o.length; g++) {
          const p = o[g], $ = l[p.$component.src];
          s.push($.assets());
        }
      }
    }
    n = await Promise.all(s).then((i) => [...new Map(i.flat().map((o) => [o.attrs.key, o])).values()].filter((o) => o.attrs.rel === "modulepreload" && !t.assets.find((l) => l.attrs.key === o.attrs.key)));
  }), useAssets(() => n.length ? n.map((s) => G(s)) : void 0), createComponent$1(NoHydration, { get children() {
    return [ns, createComponent$1(ts, { get children() {
      return createComponent$1(e.document, { get assets() {
        return [createComponent$1(HydrationScript, {}), t.assets.map((s) => G(s, r))];
      }, get scripts() {
        return r ? [ssr(le, ssrHydrationKey() + ssrAttribute("nonce", escape(r, true), false), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(rs, ssrHydrationKey(), ssrAttribute("nonce", escape(r, true), false), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))] : [ssr(le, ssrHydrationKey(), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(ss, ssrHydrationKey(), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))];
      }, get children() {
        return createComponent$1(Hydration, { get children() {
          return createComponent$1(es, { get children() {
            return createComponent$1(Qr, {});
          } });
        } });
      } });
    } })];
  } });
}
function is(e) {
  const t = Vt(e.nativeEvent, "flash");
  if (t) try {
    let r = JSON.parse(t);
    if (!r || !r.result) return;
    const n = [...r.input.slice(0, -1), new Map(r.input[r.input.length - 1])], s = r.error ? new Error(r.result) : r.result;
    return { input: n, url: r.url, pending: false, result: r.thrown ? void 0 : s, error: r.thrown ? s : void 0 };
  } catch (r) {
    console.error(r);
  } finally {
    zt(e.nativeEvent, "flash", "", { maxAge: 0 });
  }
}
async function as(e) {
  const t = globalThis.MANIFEST.client;
  return globalThis.MANIFEST.ssr, e.response.headers.set("Content-Type", "text/html"), Object.assign(e, { manifest: await t.json(), assets: [...await t.inputs[t.handler].assets()], router: { submission: is(e) }, routes: $e(), complete: false, $islands: /* @__PURE__ */ new Set() });
}
const cs = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function K(e) {
  return e.status && cs.has(e.status) ? e.status : 302;
}
function ls(e, t, r = {}) {
  return eventHandler({ handler: (n) => {
    const s = Y(n);
    return provideRequestEvent(s, async () => {
      const i = kr(new URL(s.request.url).pathname, s.request.method);
      if (i) {
        const u = await i.handler.import(), y = s.request.method === "HEAD" ? u.HEAD || u.GET : u[s.request.method];
        s.params = i.params || {}, sharedConfig.context = { event: s };
        const k = await y(s);
        if (k !== void 0) return k;
        if (s.request.method !== "GET") throw new Error(`API handler for ${s.request.method} "${s.request.url}" did not return a response.`);
      }
      const o = await t(s), l = typeof r == "function" ? await r(o) : { ...r }, g = l.mode || "stream";
      if (l.nonce && (o.nonce = l.nonce), g === "sync") {
        const u = renderToString(() => (sharedConfig.context.event = o, e(o)), l);
        if (o.complete = true, o.response && o.response.headers.get("Location")) {
          const y = K(o.response);
          return se(n, o.response.headers.get("Location"), y);
        }
        return u;
      }
      if (l.onCompleteAll) {
        const u = l.onCompleteAll;
        l.onCompleteAll = (y) => {
          de(o)(y), u(y);
        };
      } else l.onCompleteAll = de(o);
      if (l.onCompleteShell) {
        const u = l.onCompleteShell;
        l.onCompleteShell = (y) => {
          ue(o, n)(), u(y);
        };
      } else l.onCompleteShell = ue(o, n);
      const p = renderToStream(() => (sharedConfig.context.event = o, e(o)), l);
      if (o.response && o.response.headers.get("Location")) {
        const u = K(o.response);
        return se(n, o.response.headers.get("Location"), u);
      }
      if (g === "async") return p;
      const { writable: $, readable: R } = new TransformStream();
      return p.pipeTo($), R;
    });
  } });
}
function ue(e, t) {
  return () => {
    if (e.response && e.response.headers.get("Location")) {
      const r = K(e.response);
      z(t, r), Gt(t, "Location", e.response.headers.get("Location"));
    }
  };
}
function de(e) {
  return ({ write: t }) => {
    e.complete = true;
    const r = e.response && e.response.headers.get("Location");
    r && t(`<script>window.location="${r}"<\/script>`);
  };
}
function us(e, t) {
  return ls(e, as, t);
}
var ds = ['<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="/favicon.ico"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&amp;display=swap">', "</head>"], ps = ["<html", ' lang="en">', '<body><div id="app">', "</div><!--$-->", "<!--/--></body></html>"];
const pe = us(() => createComponent$1(os, { document: ({ assets: e, children: t, scripts: r }) => ssr(ps, ssrHydrationKey(), createComponent$1(NoHydration, { get children() {
  return ssr(ds, escape(e));
} }), escape(t), escape(r)) })), Ts = eventHandler({ onRequest: ie.onRequest, onBeforeResponse: ie.onBeforeResponse, handler: pe, websocket: pe.__websocket__ });

const handlers = [
  { route: '', handler: _aOCCw1, lazy: false, middleware: true, method: undefined },
  { route: '/_server', handler: xt, lazy: false, middleware: true, method: undefined },
  { route: '/', handler: Ts, lazy: false, middleware: true, method: undefined }
];

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
function checkBufferSupport() {
  if (typeof Buffer === "undefined") {
    throw new TypeError("[unstorage] Buffer is not supported!");
  }
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  checkBufferSupport();
  const base64 = Buffer.from(value).toString("base64");
  return BASE64_PREFIX + base64;
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  checkBufferSupport();
  return Buffer.from(value.slice(BASE64_PREFIX.length), "base64");
}

const storageKeyProperties = [
  "hasItem",
  "getItem",
  "getItemRaw",
  "setItem",
  "setItemRaw",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
function prefixStorage(storage, base) {
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0].replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeKey$1(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    hasItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    getItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    getItems(items, commonOptions) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    getItemRaw(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    setMeta(key, value, opts = {}) {
      return this.setItem(key + "$", value, opts);
    },
    removeMeta(key, opts = {}) {
      return this.removeItem(key + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBaseKey(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      for (const mount of mounts) {
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      return base ? allKeys.filter(
        (key) => key.startsWith(base) && key[key.length - 1] !== "$"
      ) : allKeys.filter((key) => key[key.length - 1] !== "$");
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBaseKey(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBaseKey(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {

};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0].replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "");
};

const assets = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        const dirFiles = await readdirRecursive(entryPath, ignore);
        files.push(...dirFiles.map((f) => entry.name + "/" + f));
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$1(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join$1(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys() {
      return readdirRecursive(r("."), opts.ignore);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage = createStorage({});

storage.mount('/assets', assets);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"C:\\Users\\Victus\\Downloads\\WEB\\WEB SITE\\.data\\kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[nitro] [cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[nitro] [cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[nitro] [cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[nitro] [cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args, {}) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler$1(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString$1(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /{{(.*?)}}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/"
  },
  "nitro": {
    "routeRules": {
      "/_build/assets/**": {
        "headers": {
          "cache-control": "public, immutable, max-age=31536000"
        }
      }
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  {
    return _sharedRuntimeConfig;
  }
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

const nitroAsyncContext = getContext("nitro-app", {
  asyncContext: true,
  AsyncLocalStorage: AsyncLocalStorage 
});

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter$1({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler$1((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          targetPath = withoutBase(targetPath, strpBase);
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect$1(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          targetPath = withoutBase(targetPath, strpBase);
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      await nitroApp.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter({
    preemptive: true
  });
  const localCall = createCall(toNodeListener(h3App));
  const _localFetch = createFetch(localCall, globalThis.fetch);
  const localFetch = (input, init) => _localFetch(input, init).then(
    (response) => normalizeFetchResponse(response)
  );
  const $fetch = createFetch$1({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  h3App.use(
    eventHandler$1((event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const envContext = event.node.req?.__unenv__;
      if (envContext) {
        Object.assign(event.context, envContext);
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (envContext?.waitUntil) {
          envContext.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
    })
  );
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  {
    const _handler = h3App.handler;
    h3App.handler = (event) => {
      const ctx = { event };
      return nitroAsyncContext.callAsync(ctx, () => _handler(event));
    };
  }
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp = createNitroApp();
function useNitroApp() {
  return nitroApp;
}
runNitroPlugins(nitroApp);

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((error) => {
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof http__default.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        destroy(socket);
      }
    }
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        destroy(socket);
      }
    }
  }
  server.on("request", (req, res) => {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", () => {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", () => {
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    if (options.development) {
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        return Promise.resolve(false);
      }
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((error) => {
      const errString = typeof error === "string" ? error : JSON.stringify(error);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT || "", 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((error) => {
          console.error(error);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

export { $t$1 as $, C$1 as C, I, Mt$1 as M, P$2 as P, S$1 as S, T$2 as T, We as W, _t$1 as _, trapUnhandledNodeErrors as a, useNitroApp as b, defu as c, destr as d, d as e, Ie as f, et$1 as g, u as h, $t as i, gt as j, kt as k, it as l, m, $e$1 as n, ot as o, Me as p, C$2 as q, setupGracefulShutdown as s, toNodeListener as t, useRuntimeConfig as u, vt as v, wt as w };
//# sourceMappingURL=nitro.mjs.map
