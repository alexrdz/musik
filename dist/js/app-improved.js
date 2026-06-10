// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"89CKq":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "d6ea1d42532a7575";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "5059f2aaddcf3e1b";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
}
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && ![
        "localhost",
        "127.0.0.1",
        "0.0.0.0"
    ].includes(hostname) ? "wss" : "ws";
    var ws;
    if (HMR_USE_SSE) ws = new EventSource("/__parcel_hmr");
    else try {
        ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/");
    } catch (err) {
        if (err.message) console.error(err.message);
        ws = {};
    }
    // Web extension context
    var extCtx = typeof browser === "undefined" ? typeof chrome === "undefined" ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    }
    // $FlowFixMe
    ws.onmessage = async function(event /*: {data: string, ...} */ ) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        assetsToDispose = [];
        var data /*: HMRMessage */  = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH);
            // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear();
                // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                // Dispose all old assets.
                let processedAssets = {} /*: {|[string]: boolean|} */ ;
                for(let i = 0; i < assetsToDispose.length; i++){
                    let id = assetsToDispose[i][1];
                    if (!processedAssets[id]) {
                        hmrDispose(assetsToDispose[i][0], id);
                        processedAssets[id] = true;
                    }
                }
                // Run accept callbacks. This will also re-execute other disposed assets in topological order.
                processedAssets = {};
                for(let i = 0; i < assetsToAccept.length; i++){
                    let id = assetsToAccept[i][1];
                    if (!processedAssets[id]) {
                        hmrAccept(assetsToAccept[i][0], id);
                        processedAssets[id] = true;
                    }
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html);
                // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    if (ws instanceof WebSocket) {
        ws.onerror = function(e) {
            if (e.message) console.error(e.message);
        };
        ws.onclose = function() {
            console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
        };
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", // $FlowFixMe
    href.split("?")[0] + "?" + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) {
            assetsToAlsoAccept.forEach(function(a) {
                hmrDispose(a[0], a[1]);
            });
            // $FlowFixMe[method-unbinding]
            assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
        }
    });
}

},{}],"8RQpd":[function(require,module,exports) {
var _petiteVue = require("petite-vue");
var _utilsJs = require("./utils.js");
var _liteYtEmbedJs = require("./lite-yt-embed.js");
(0, _petiteVue.createApp)({
    // state
    items: [],
    videoIds: [],
    video: {},
    newItem: {
        title: "",
        content: ""
    },
    editingItem: null,
    isEditing: false,
    isCreating: false,
    isLoading: false,
    postTags: [],
    endOfList: false,
    offset: 0,
    tag: null,
    checked: JSON.parse(localStorage.getItem("darkMode")) || false,
    // lifecycle
    async mounted (tag = null) {
        if (tag) this.tag = tag;
        await this.fetchItems();
        await (0, _utilsJs.observeEmbeds)();
    },
    // post crud operations
    async fetchItems (loadAmount = 0) {
        if (this.endOfList) return;
        this.offset += loadAmount;
        try {
            const response = await fetch(`/api/posts/?limit=2&by=created_at&order=desc&offset=${this.offset}`);
            if (!response.ok) throw new Error(`http error! status: ${response.status}`);
            const data = await response.json();
            if (data.error) {
                this.endOfList = true;
                this.isLoading = false;
                return;
            }
            this.items = [
                ...this.items,
                ...data
            ];
            (0, _utilsJs.observeEmbeds)();
            // filter by tag if needed
            if (this.tag) this.items = this.items.filter((item)=>{
                const tags = this.safeParseTags(item.tags);
                return tags?.includes(this.tag);
            });
            this.setupInfiniteScroll();
        } catch (error) {
            this.handleError("failed to fetch posts", error);
        }
    },
    // fetch a single post for the /v/{id} view
    async getItem (id) {
        try {
            const response = await fetch(`/api/posts/${id}`);
            if (!response.ok) throw new Error(`http error! status: ${response.status}`);
            this.video = await response.json();
            await (0, _petiteVue.nextTick)();
            (0, _utilsJs.observeEmbeds)();
        } catch (error) {
            this.handleError("failed to fetch post", error);
        }
    },
    async createItem () {
        if (!this.newItem.content) return;
        this.isLoading = true;
        try {
            const { content, youtube_id } = (0, _utilsJs.embedYoutubeVideos)(this.newItem.content);
            const tags = this.extractTags(content);
            const processedPost = {
                ...this.newItem,
                content: this.transformHashtagsToLinks(content),
                youtube_id,
                tags: JSON.stringify(tags),
                created_at: new Date().toISOString(),
                updated_at: null
            };
            const response = await fetch("/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(processedPost)
            });
            if (!response.ok) {
                if (response.status === 409) {
                    const errorData = await response.json();
                    throw new Error(errorData.error);
                }
                throw new Error(`http error! status: ${response.status}`);
            }
            this.items = [
                processedPost,
                ...this.items
            ];
            this.resetForm();
        } catch (error) {
            this.handleError("failed to create post", error);
        } finally{
            this.isLoading = false;
        }
    },
    async updateItem () {
        if (!this.isEditing || !this.editingItem) return;
        this.isLoading = true;
        try {
            const tags = this.extractTags(this.editingItem.content);
            const processedPost = {
                ...this.editingItem,
                content: this.transformHashtagsToLinks(this.editingItem.content),
                tags: JSON.stringify(tags),
                updated_at: new Date().toISOString()
            };
            const response = await fetch(`/api/posts/${this.editingItem.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(processedPost)
            });
            if (!response.ok) throw new Error(`http error! status: ${response.status}`);
            const index = this.items.findIndex((item)=>item.id === this.editingItem.id);
            if (index !== -1) this.items.splice(index, 1, processedPost);
            this.isEditing = false;
        } catch (error) {
            this.handleError("failed to update post", error);
        } finally{
            this.isLoading = false;
        }
    },
    async deleteItem (id) {
        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (!response.ok) throw new Error(`http error! status: ${response.status}`);
            this.items = this.items.filter((item)=>item.id !== id);
        } catch (error) {
            this.handleError("failed to delete post", error);
        }
    },
    // editor management
    async newPost () {
        if (this.isCreating) return;
        this.isCreating = true;
        this.isLoading = true;
        await (0, _petiteVue.nextTick)();
        await this.setupEditor("editor", "editor-output");
        this.clearEditor();
        this.isLoading = false;
    },
    startEditing (item) {
        this.isEditing = true;
        this.editingItem = {
            ...item
        };
        (0, _petiteVue.nextTick)(()=>{
            this.setupEditor("edit-editor", "edit-editor-output");
        });
    },
    cancelEditing () {
        this.isEditing = false;
        this.editingItem = null;
    },
    async setupEditor (editorEl, outputEl) {
        const element = document.getElementById(editorEl);
        const outputElement = document.getElementById(outputEl);
        const editor = pell.init({
            element,
            onChange: (html)=>{
                outputElement.value = html;
                if (this.isEditing) this.editingItem.content = html;
                else this.newItem.content = html;
            },
            defaultParagraphSeparator: "p",
            actions: [
                "bold",
                "italic",
                "underline",
                "heading1",
                "heading2",
                "paragraph",
                "quote",
                "link",
                {
                    name: "center",
                    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-center">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>`,
                    title: "justify center",
                    result: ()=>pell.exec("justifyCenter")
                },
                {
                    name: "left",
                    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-left">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                </svg>`,
                    title: "justify left",
                    result: ()=>pell.exec("justifyLeft")
                }
            ],
            styleWithCSS: true
        });
        editor.content.innerHTML = this.editingItem?.content || "";
    },
    // utility methods
    extractTags (content) {
        const hashtagRegex = /#[a-z\d-]+/gi;
        const matches = content.match(hashtagRegex) || [];
        return matches.map((tag)=>tag.slice(1));
    },
    transformHashtagsToLinks (text) {
        const hashtagRegex = /#[a-z\d-]+/gi;
        return text.replace(hashtagRegex, (match)=>{
            const tag = match.slice(1);
            return `<a class="tag" href="/tags/${tag}">${match}</a>`;
        });
    },
    safeParseTags (tagsString) {
        try {
            return JSON.parse(tagsString || "[]");
        } catch  {
            return [];
        }
    },
    setupInfiniteScroll () {
        const observer = (0, _utilsJs.intersectionObserver)(()=>{
            if (!this.isEditing) this.fetchItems(2);
        });
        const loadNext = document.querySelector(".load-next");
        if (loadNext) observer.observe(loadNext);
    },
    clearEditor () {
        const pellContent = document.querySelector(".pell-content");
        if (pellContent) pellContent.innerHTML = "";
    },
    resetForm () {
        this.newItem = {
            title: "",
            content: ""
        };
        this.isCreating = false;
        this.postTags = [];
    },
    handleDarkMode () {
        this.checked = !this.checked;
        localStorage.setItem("darkMode", JSON.stringify(this.checked));
    },
    // error handling
    handleError (context, error) {
        console.error(`${context}:`, error);
        alert(`${context}. please try again.`);
    }
}).mount();

},{"petite-vue":"2Gzlr","./utils.js":"eYK4L","./lite-yt-embed.js":"jD1Rm"}],"2Gzlr":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "createApp", ()=>Qe);
parcelHelpers.export(exports, "nextTick", ()=>V);
parcelHelpers.export(exports, "reactive", ()=>D);
var tt = Object.defineProperty;
var nt = (e, t, n)=>t in e ? tt(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n;
var $ = (e, t, n)=>(nt(e, typeof t != "symbol" ? t + "" : t, n), n);
function st(e, t) {
    const n = Object.create(null), s = e.split(",");
    for(let r = 0; r < s.length; r++)n[s[r]] = !0;
    return t ? (r)=>!!n[r.toLowerCase()] : (r)=>!!n[r];
}
function de(e) {
    if (y(e)) {
        const t = {};
        for(let n = 0; n < e.length; n++){
            const s = e[n], r = N(s) ? it(s) : de(s);
            if (r) for(const i in r)t[i] = r[i];
        }
        return t;
    } else {
        if (N(e)) return e;
        if (S(e)) return e;
    }
}
const rt = /;(?![^(]*\))/g, ot = /:(.+)/;
function it(e) {
    const t = {};
    return e.split(rt).forEach((n)=>{
        if (n) {
            const s = n.split(ot);
            s.length > 1 && (t[s[0].trim()] = s[1].trim());
        }
    }), t;
}
function me(e) {
    let t = "";
    if (N(e)) t = e;
    else if (y(e)) for(let n = 0; n < e.length; n++){
        const s = me(e[n]);
        s && (t += s + " ");
    }
    else if (S(e)) for(const n in e)e[n] && (t += n + " ");
    return t.trim();
}
function ct(e, t) {
    if (e.length !== t.length) return !1;
    let n = !0;
    for(let s = 0; n && s < e.length; s++)n = I(e[s], t[s]);
    return n;
}
function I(e, t) {
    if (e === t) return !0;
    let n = ge(e), s = ge(t);
    if (n || s) return n && s ? e.getTime() === t.getTime() : !1;
    if (n = y(e), s = y(t), n || s) return n && s ? ct(e, t) : !1;
    if (n = S(e), s = S(t), n || s) {
        if (!n || !s) return !1;
        const r = Object.keys(e).length, i = Object.keys(t).length;
        if (r !== i) return !1;
        for(const c in e){
            const o = e.hasOwnProperty(c), l = t.hasOwnProperty(c);
            if (o && !l || !o && l || !I(e[c], t[c])) return !1;
        }
    }
    return String(e) === String(t);
}
function G(e, t) {
    return e.findIndex((n)=>I(n, t));
}
const lt = Object.assign, ft = (e, t)=>{
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
}, at = Object.prototype.hasOwnProperty, U = (e, t)=>at.call(e, t), y = Array.isArray, Y = (e)=>ye(e) === "[object Map]", ge = (e)=>e instanceof Date, N = (e)=>typeof e == "string", Q = (e)=>typeof e == "symbol", S = (e)=>e !== null && typeof e == "object", ut = Object.prototype.toString, ye = (e)=>ut.call(e), pt = (e)=>ye(e).slice(8, -1), X = (e)=>N(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, be = (e)=>{
    const t = Object.create(null);
    return (n)=>t[n] || (t[n] = e(n));
}, ht = /-(\w)/g, dt = be((e)=>e.replace(ht, (t, n)=>n ? n.toUpperCase() : "")), mt = /\B([A-Z])/g, xe = be((e)=>e.replace(mt, "-$1").toLowerCase()), gt = (e, t)=>!Object.is(e, t), ve = (e)=>{
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
};
let yt;
function we(e, t) {
    t = t || yt, t && t.active && t.effects.push(e);
}
const _e = (e)=>{
    const t = new Set(e);
    return t.w = 0, t.n = 0, t;
}, Ee = (e)=>(e.w & O) > 0, $e = (e)=>(e.n & O) > 0, bt = ({ deps: e })=>{
    if (e.length) for(let t = 0; t < e.length; t++)e[t].w |= O;
}, xt = (e)=>{
    const { deps: t } = e;
    if (t.length) {
        let n = 0;
        for(let s = 0; s < t.length; s++){
            const r = t[s];
            Ee(r) && !$e(r) ? r.delete(e) : t[n++] = r, r.w &= ~O, r.n &= ~O;
        }
        t.length = n;
    }
}, ee = new WeakMap;
let B = 0, O = 1;
const te = 30, z = [];
let C;
const W = Symbol(""), Se = Symbol("");
class vt {
    constructor(t, n = null, s){
        this.fn = t, this.scheduler = n, this.active = !0, this.deps = [], we(this, s);
    }
    run() {
        if (!this.active) return this.fn();
        if (!z.includes(this)) try {
            return z.push(C = this), $t(), O = 1 << ++B, B <= te ? bt(this) : Oe(this), this.fn();
        } finally{
            B <= te && xt(this), O = 1 << --B, ke(), z.pop();
            const t = z.length;
            C = t > 0 ? z[t - 1] : void 0;
        }
    }
    stop() {
        this.active && (Oe(this), this.onStop && this.onStop(), this.active = !1);
    }
}
function Oe(e) {
    const { deps: t } = e;
    if (t.length) {
        for(let n = 0; n < t.length; n++)t[n].delete(e);
        t.length = 0;
    }
}
function wt(e, t) {
    e.effect && (e = e.effect.fn);
    const n = new vt(e);
    t && (lt(n, t), t.scope && we(n, t.scope)), (!t || !t.lazy) && n.run();
    const s = n.run.bind(n);
    return s.effect = n, s;
}
function _t(e) {
    e.effect.stop();
}
let K = !0;
const ne = [];
function Et() {
    ne.push(K), K = !1;
}
function $t() {
    ne.push(K), K = !0;
}
function ke() {
    const e = ne.pop();
    K = e === void 0 ? !0 : e;
}
function F(e, t, n) {
    if (!St()) return;
    let s = ee.get(e);
    s || ee.set(e, s = new Map);
    let r = s.get(n);
    r || s.set(n, r = _e()), Ot(r);
}
function St() {
    return K && C !== void 0;
}
function Ot(e, t) {
    let n = !1;
    B <= te ? $e(e) || (e.n |= O, n = !Ee(e)) : n = !e.has(C), n && (e.add(C), C.deps.push(e));
}
function se(e, t, n, s, r, i) {
    const c = ee.get(e);
    if (!c) return;
    let o = [];
    if (t === "clear") o = [
        ...c.values()
    ];
    else if (n === "length" && y(e)) c.forEach((l, f)=>{
        (f === "length" || f >= s) && o.push(l);
    });
    else switch(n !== void 0 && o.push(c.get(n)), t){
        case "add":
            y(e) ? X(n) && o.push(c.get("length")) : (o.push(c.get(W)), Y(e) && o.push(c.get(Se)));
            break;
        case "delete":
            y(e) || (o.push(c.get(W)), Y(e) && o.push(c.get(Se)));
            break;
        case "set":
            Y(e) && o.push(c.get(W));
            break;
    }
    if (o.length === 1) o[0] && Te(o[0]);
    else {
        const l = [];
        for (const f of o)f && l.push(...f);
        Te(_e(l));
    }
}
function Te(e, t) {
    for (const n of y(e) ? e : [
        ...e
    ])(n !== C || n.allowRecurse) && (n.scheduler ? n.scheduler() : n.run());
}
const kt = st("__proto__,__v_isRef,__isVue"), Ae = new Set(Object.getOwnPropertyNames(Symbol).map((e)=>Symbol[e]).filter(Q)), Tt = Me(), At = Me(!0), Re = Rt();
function Rt() {
    const e = {};
    return [
        "includes",
        "indexOf",
        "lastIndexOf"
    ].forEach((t)=>{
        e[t] = function(...n) {
            const s = j(this);
            for(let i = 0, c = this.length; i < c; i++)F(s, "get", i + "");
            const r = s[t](...n);
            return r === -1 || r === !1 ? s[t](...n.map(j)) : r;
        };
    }), [
        "push",
        "pop",
        "shift",
        "unshift",
        "splice"
    ].forEach((t)=>{
        e[t] = function(...n) {
            Et();
            const s = j(this)[t].apply(this, n);
            return ke(), s;
        };
    }), e;
}
function Me(e = !1, t = !1) {
    return function(s, r, i) {
        if (r === "__v_isReactive") return !e;
        if (r === "__v_isReadonly") return e;
        if (r === "__v_raw" && i === (e ? t ? zt : je : t ? Bt : Ce).get(s)) return s;
        const c = y(s);
        if (!e && c && U(Re, r)) return Reflect.get(Re, r, i);
        const o = Reflect.get(s, r, i);
        return (Q(r) ? Ae.has(r) : kt(r)) || (e || F(s, "get", r), t) ? o : re(o) ? !c || !X(r) ? o.value : o : S(o) ? e ? Ht(o) : D(o) : o;
    };
}
const Mt = Ct();
function Ct(e = !1) {
    return function(n, s, r, i) {
        let c = n[s];
        if (!e && !Lt(r) && (r = j(r), c = j(c), !y(n) && re(c) && !re(r))) return c.value = r, !0;
        const o = y(n) && X(s) ? Number(s) < n.length : U(n, s), l = Reflect.set(n, s, r, i);
        return n === j(i) && (o ? gt(r, c) && se(n, "set", s, r) : se(n, "add", s, r)), l;
    };
}
function jt(e, t) {
    const n = U(e, t);
    e[t];
    const s = Reflect.deleteProperty(e, t);
    return s && n && se(e, "delete", t, void 0), s;
}
function Pt(e, t) {
    const n = Reflect.has(e, t);
    return (!Q(t) || !Ae.has(t)) && F(e, "has", t), n;
}
function It(e) {
    return F(e, "iterate", y(e) ? "length" : W), Reflect.ownKeys(e);
}
const Nt = {
    get: Tt,
    set: Mt,
    deleteProperty: jt,
    has: Pt,
    ownKeys: It
}, Kt = {
    get: At,
    set (e, t) {
        return !0;
    },
    deleteProperty (e, t) {
        return !0;
    }
}, Ce = new WeakMap, Bt = new WeakMap, je = new WeakMap, zt = new WeakMap;
function Dt(e) {
    switch(e){
        case "Object":
        case "Array":
            return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
            return 2;
        default:
            return 0;
    }
}
function Vt(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : Dt(pt(e));
}
function D(e) {
    return e && e.__v_isReadonly ? e : Pe(e, !1, Nt, null, Ce);
}
function Ht(e) {
    return Pe(e, !0, Kt, null, je);
}
function Pe(e, t, n, s, r) {
    if (!S(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
    const i = r.get(e);
    if (i) return i;
    const c = Vt(e);
    if (c === 0) return e;
    const o = new Proxy(e, c === 2 ? s : n);
    return r.set(e, o), o;
}
function Lt(e) {
    return !!(e && e.__v_isReadonly);
}
function j(e) {
    const t = e && e.__v_raw;
    return t ? j(t) : e;
}
function re(e) {
    return Boolean(e && e.__v_isRef === !0);
}
Promise.resolve();
let oe = !1;
const q = [], Wt = Promise.resolve(), V = (e)=>Wt.then(e), Ie = (e)=>{
    q.includes(e) || q.push(e), oe || (oe = !0, V(Ft));
}, Ft = ()=>{
    for (const e of q)e();
    q.length = 0, oe = !1;
}, qt = /^(spellcheck|draggable|form|list|type)$/, ie = ({ el: e, get: t, effect: n, arg: s, modifiers: r })=>{
    let i;
    s === "class" && (e._class = e.className), n(()=>{
        let c = t();
        if (s) (r == null ? void 0 : r.camel) && (s = dt(s)), ce(e, s, c, i);
        else {
            for(const o in c)ce(e, o, c[o], i && i[o]);
            for(const o in i)(!c || !(o in c)) && ce(e, o, null);
        }
        i = c;
    });
}, ce = (e, t, n, s)=>{
    if (t === "class") e.setAttribute("class", me(e._class ? [
        e._class,
        n
    ] : n) || "");
    else if (t === "style") {
        n = de(n);
        const { style: r } = e;
        if (!n) e.removeAttribute("style");
        else if (N(n)) n !== s && (r.cssText = n);
        else {
            for(const i in n)le(r, i, n[i]);
            if (s && !N(s)) for(const i in s)n[i] == null && le(r, i, "");
        }
    } else !(e instanceof SVGElement) && t in e && !qt.test(t) ? (e[t] = n, t === "value" && (e._value = n)) : t === "true-value" ? e._trueValue = n : t === "false-value" ? e._falseValue = n : n != null ? e.setAttribute(t, n) : e.removeAttribute(t);
}, Ne = /\s*!important$/, le = (e, t, n)=>{
    y(n) ? n.forEach((s)=>le(e, t, s)) : t.startsWith("--") ? e.setProperty(t, n) : Ne.test(n) ? e.setProperty(xe(t), n.replace(Ne, ""), "important") : e[t] = n;
}, k = (e, t)=>{
    const n = e.getAttribute(t);
    return n != null && e.removeAttribute(t), n;
}, T = (e, t, n, s)=>{
    e.addEventListener(t, n, s);
}, Jt = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\['[^']*?']|\["[^"]*?"]|\[\d+]|\[[A-Za-z_$][\w$]*])*$/, Zt = [
    "ctrl",
    "shift",
    "alt",
    "meta"
], Gt = {
    stop: (e)=>e.stopPropagation(),
    prevent: (e)=>e.preventDefault(),
    self: (e)=>e.target !== e.currentTarget,
    ctrl: (e)=>!e.ctrlKey,
    shift: (e)=>!e.shiftKey,
    alt: (e)=>!e.altKey,
    meta: (e)=>!e.metaKey,
    left: (e)=>"button" in e && e.button !== 0,
    middle: (e)=>"button" in e && e.button !== 1,
    right: (e)=>"button" in e && e.button !== 2,
    exact: (e, t)=>Zt.some((n)=>e[`${n}Key`] && !t[n])
}, Ke = ({ el: e, get: t, exp: n, arg: s, modifiers: r })=>{
    if (!s) return;
    let i = Jt.test(n) ? t(`(e => ${n}(e))`) : t(`($event => { ${n} })`);
    if (s === "vue:mounted") {
        V(i);
        return;
    } else if (s === "vue:unmounted") return ()=>i();
    if (r) {
        s === "click" && (r.right && (s = "contextmenu"), r.middle && (s = "mouseup"));
        const c = i;
        i = (o)=>{
            if (!("key" in o && !(xe(o.key) in r))) {
                for(const l in r){
                    const f = Gt[l];
                    if (f && f(o, r)) return;
                }
                return c(o);
            }
        };
    }
    T(e, s, i, r);
}, Ut = ({ el: e, get: t, effect: n })=>{
    const s = e.style.display;
    n(()=>{
        e.style.display = t() ? s : "none";
    });
}, Be = ({ el: e, get: t, effect: n })=>{
    n(()=>{
        e.textContent = ze(t());
    });
}, ze = (e)=>e == null ? "" : S(e) ? JSON.stringify(e, null, 2) : String(e), Yt = ({ el: e, get: t, effect: n })=>{
    n(()=>{
        e.innerHTML = t();
    });
}, Qt = ({ el: e, exp: t, get: n, effect: s, modifiers: r })=>{
    const i = e.type, c = n(`(val) => { ${t} = val }`), { trim: o, number: l = i === "number" } = r || {};
    if (e.tagName === "SELECT") {
        const f = e;
        T(e, "change", ()=>{
            const a = Array.prototype.filter.call(f.options, (u)=>u.selected).map((u)=>l ? ve(A(u)) : A(u));
            c(f.multiple ? a : a[0]);
        }), s(()=>{
            const a = n(), u = f.multiple;
            for(let p = 0, x = f.options.length; p < x; p++){
                const b = f.options[p], v = A(b);
                if (u) y(a) ? b.selected = G(a, v) > -1 : b.selected = a.has(v);
                else if (I(A(b), a)) {
                    f.selectedIndex !== p && (f.selectedIndex = p);
                    return;
                }
            }
            !u && f.selectedIndex !== -1 && (f.selectedIndex = -1);
        });
    } else if (i === "checkbox") {
        T(e, "change", ()=>{
            const a = n(), u = e.checked;
            if (y(a)) {
                const p = A(e), x = G(a, p), b = x !== -1;
                if (u && !b) c(a.concat(p));
                else if (!u && b) {
                    const v = [
                        ...a
                    ];
                    v.splice(x, 1), c(v);
                }
            } else c(De(e, u));
        });
        let f;
        s(()=>{
            const a = n();
            y(a) ? e.checked = G(a, A(e)) > -1 : a !== f && (e.checked = I(a, De(e, !0))), f = a;
        });
    } else if (i === "radio") {
        T(e, "change", ()=>{
            c(A(e));
        });
        let f;
        s(()=>{
            const a = n();
            a !== f && (e.checked = I(a, A(e)));
        });
    } else {
        const f = (a)=>o ? a.trim() : l ? ve(a) : a;
        T(e, "compositionstart", Xt), T(e, "compositionend", en), T(e, (r == null ? void 0 : r.lazy) ? "change" : "input", ()=>{
            e.composing || c(f(e.value));
        }), o && T(e, "change", ()=>{
            e.value = e.value.trim();
        }), s(()=>{
            if (e.composing) return;
            const a = e.value, u = n();
            document.activeElement === e && f(a) === u || a !== u && (e.value = u);
        });
    }
}, A = (e)=>"_value" in e ? e._value : e.value, De = (e, t)=>{
    const n = t ? "_trueValue" : "_falseValue";
    return n in e ? e[n] : t;
}, Xt = (e)=>{
    e.target.composing = !0;
}, en = (e)=>{
    const t = e.target;
    t.composing && (t.composing = !1, tn(t, "input"));
}, tn = (e, t)=>{
    const n = document.createEvent("HTMLEvents");
    n.initEvent(t, !0, !0), e.dispatchEvent(n);
}, Ve = Object.create(null), H = (e, t, n)=>He(e, `return(${t})`, n), He = (e, t, n)=>{
    const s = Ve[t] || (Ve[t] = nn(t));
    try {
        return s(e, n);
    } catch (r) {
        console.error(r);
    }
}, nn = (e)=>{
    try {
        return new Function("$data", "$el", `with($data){${e}}`);
    } catch (t) {
        return console.error(`${t.message} in expression: ${e}`), ()=>{};
    }
}, sn = ({ el: e, ctx: t, exp: n, effect: s })=>{
    V(()=>s(()=>He(t.scope, n, e)));
}, rn = {
    bind: ie,
    on: Ke,
    show: Ut,
    text: Be,
    html: Yt,
    model: Qt,
    effect: sn
}, on = (e, t, n)=>{
    const s = e.parentElement, r = new Comment("v-if");
    s.insertBefore(r, e);
    const i = [
        {
            exp: t,
            el: e
        }
    ];
    let c, o;
    for(; (c = e.nextElementSibling) && (o = null, k(c, "v-else") === "" || (o = k(c, "v-else-if")));)s.removeChild(c), i.push({
        exp: o,
        el: c
    });
    const l = e.nextSibling;
    s.removeChild(e);
    let f, a = -1;
    const u = ()=>{
        f && (s.insertBefore(r, f.el), f.remove(), f = void 0);
    };
    return n.effect(()=>{
        for(let p = 0; p < i.length; p++){
            const { exp: x, el: b } = i[p];
            if (!x || H(n.scope, x)) {
                p !== a && (u(), f = new ue(b, n), f.insert(s, r), s.removeChild(r), a = p);
                return;
            }
        }
        a = -1, u();
    }), l;
}, cn = /([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/, Le = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/, ln = /^\(|\)$/g, fn = /^[{[]\s*((?:[\w_$]+\s*,?\s*)+)[\]}]$/, an = (e, t, n)=>{
    const s = t.match(cn);
    if (!s) return;
    const r = e.nextSibling, i = e.parentElement, c = new Text("");
    i.insertBefore(c, e), i.removeChild(e);
    const o = s[2].trim();
    let l = s[1].trim().replace(ln, "").trim(), f, a = !1, u, p, x = "key", b = e.getAttribute(x) || e.getAttribute(x = ":key") || e.getAttribute(x = "v-bind:key");
    b && (e.removeAttribute(x), x === "key" && (b = JSON.stringify(b)));
    let v;
    (v = l.match(Le)) && (l = l.replace(Le, "").trim(), u = v[1].trim(), v[2] && (p = v[2].trim())), (v = l.match(fn)) && (f = v[1].split(",").map((m)=>m.trim()), a = l[0] === "[");
    let pe = !1, R, L, J;
    const et = (m)=>{
        const w = new Map, h = [];
        if (y(m)) for(let d = 0; d < m.length; d++)h.push(Z(w, m[d], d));
        else if (typeof m == "number") for(let d = 0; d < m; d++)h.push(Z(w, d + 1, d));
        else if (S(m)) {
            let d = 0;
            for(const g in m)h.push(Z(w, m[g], d++, g));
        }
        return [
            h,
            w
        ];
    }, Z = (m, w, h, d)=>{
        const g = {};
        f ? f.forEach((M, E)=>g[M] = w[a ? E : M]) : g[l] = w, d ? (u && (g[u] = d), p && (g[p] = h)) : u && (g[u] = h);
        const P = Ge(n, g), _ = b ? H(P.scope, b) : h;
        return m.set(_, h), P.key = _, P;
    }, he = (m, w)=>{
        const h = new ue(e, m);
        return h.key = m.key, h.insert(i, w), h;
    };
    return n.effect(()=>{
        const m = H(n.scope, o), w = J;
        if ([L, J] = et(m), !pe) R = L.map((h)=>he(h, c)), pe = !0;
        else {
            for(let _ = 0; _ < R.length; _++)J.has(R[_].key) || R[_].remove();
            const h = [];
            let d = L.length, g, P;
            for(; d--;){
                const _ = L[d], M = w.get(_.key);
                let E;
                M == null ? E = he(_, g ? g.el : c) : (E = R[M], Object.assign(E.ctx.scope, _.scope), M !== d && (R[M + 1] !== g || P === g) && (P = E, E.insert(i, g ? g.el : c))), h.unshift(g = E);
            }
            R = h;
        }
    }), r;
}, We = ({ el: e, ctx: { scope: { $refs: t } }, get: n, effect: s })=>{
    let r;
    return s(()=>{
        const i = n();
        t[i] = e, r && i !== r && delete t[r], r = i;
    }), ()=>{
        r && delete t[r];
    };
}, un = /^(?:v-|:|@)/, pn = /\.([\w-]+)/g;
let fe = !1;
const Fe = (e, t)=>{
    const n = e.nodeType;
    if (n === 1) {
        const s = e;
        if (s.hasAttribute("v-pre")) return;
        k(s, "v-cloak");
        let r;
        if (r = k(s, "v-if")) return on(s, r, t);
        if (r = k(s, "v-for")) return an(s, r, t);
        if ((r = k(s, "v-scope")) || r === "") {
            const o = r ? H(t.scope, r) : {};
            t = Ge(t, o), o.$template && hn(s, o.$template);
        }
        const i = k(s, "v-once") != null;
        i && (fe = !0), (r = k(s, "ref")) && ae(s, We, `"${r}"`, t), qe(s, t);
        const c = [];
        for (const { name: o, value: l } of [
            ...s.attributes
        ])un.test(o) && o !== "v-cloak" && (o === "v-model" ? c.unshift([
            o,
            l
        ]) : o[0] === "@" || /^v-on\b/.test(o) ? c.push([
            o,
            l
        ]) : Je(s, o, l, t));
        for (const [o, l] of c)Je(s, o, l, t);
        i && (fe = !1);
    } else if (n === 3) {
        const s = e.data;
        if (s.includes(t.delimiters[0])) {
            let r = [], i = 0, c;
            for(; c = t.delimitersRE.exec(s);){
                const o = s.slice(i, c.index);
                o && r.push(JSON.stringify(o)), r.push(`$s(${c[1]})`), i = c.index + c[0].length;
            }
            i < s.length && r.push(JSON.stringify(s.slice(i))), ae(e, Be, r.join("+"), t);
        }
    } else n === 11 && qe(e, t);
}, qe = (e, t)=>{
    let n = e.firstChild;
    for(; n;)n = Fe(n, t) || n.nextSibling;
}, Je = (e, t, n, s)=>{
    let r, i, c;
    if (t = t.replace(pn, (o, l)=>((c || (c = {}))[l] = !0, "")), t[0] === ":") r = ie, i = t.slice(1);
    else if (t[0] === "@") r = Ke, i = t.slice(1);
    else {
        const o = t.indexOf(":"), l = o > 0 ? t.slice(2, o) : t.slice(2);
        r = rn[l] || s.dirs[l], i = o > 0 ? t.slice(o + 1) : void 0;
    }
    r && (r === ie && i === "ref" && (r = We), ae(e, r, n, s, i, c), e.removeAttribute(t));
}, ae = (e, t, n, s, r, i)=>{
    const c = t({
        el: e,
        get: (o = n)=>H(s.scope, o, e),
        effect: s.effect,
        ctx: s,
        exp: n,
        arg: r,
        modifiers: i
    });
    c && s.cleanups.push(c);
}, hn = (e, t)=>{
    if (t[0] === "#") {
        const n = document.querySelector(t);
        e.appendChild(n.content.cloneNode(!0));
        return;
    }
    e.innerHTML = t;
}, Ze = (e)=>{
    const t = {
        delimiters: [
            "{{",
            "}}"
        ],
        delimitersRE: /\{\{([^]+?)\}\}/g,
        ...e,
        scope: e ? e.scope : D({}),
        dirs: e ? e.dirs : {},
        effects: [],
        blocks: [],
        cleanups: [],
        effect: (n)=>{
            if (fe) return Ie(n), n;
            const s = wt(n, {
                scheduler: ()=>Ie(s)
            });
            return t.effects.push(s), s;
        }
    };
    return t;
}, Ge = (e, t = {})=>{
    const n = e.scope, s = Object.create(n);
    Object.defineProperties(s, Object.getOwnPropertyDescriptors(t)), s.$refs = Object.create(n.$refs);
    const r = D(new Proxy(s, {
        set (i, c, o, l) {
            return l === r && !i.hasOwnProperty(c) ? Reflect.set(n, c, o) : Reflect.set(i, c, o, l);
        }
    }));
    return Ue(r), {
        ...e,
        scope: r
    };
}, Ue = (e)=>{
    for (const t of Object.keys(e))typeof e[t] == "function" && (e[t] = e[t].bind(e));
};
class ue {
    constructor(t, n, s = !1){
        $(this, "template");
        $(this, "ctx");
        $(this, "key");
        $(this, "parentCtx");
        $(this, "isFragment");
        $(this, "start");
        $(this, "end");
        this.isFragment = t instanceof HTMLTemplateElement, s ? this.template = t : this.isFragment ? this.template = t.content.cloneNode(!0) : this.template = t.cloneNode(!0), s ? this.ctx = n : (this.parentCtx = n, n.blocks.push(this), this.ctx = Ze(n)), Fe(this.template, this.ctx);
    }
    get el() {
        return this.start || this.template;
    }
    insert(t, n = null) {
        if (this.isFragment) {
            if (this.start) {
                let s = this.start, r;
                for(; s && (r = s.nextSibling, t.insertBefore(s, n), s !== this.end);)s = r;
            } else this.start = new Text(""), this.end = new Text(""), t.insertBefore(this.end, n), t.insertBefore(this.start, this.end), t.insertBefore(this.template, this.end);
        } else t.insertBefore(this.template, n);
    }
    remove() {
        if (this.parentCtx && ft(this.parentCtx.blocks, this), this.start) {
            const t = this.start.parentNode;
            let n = this.start, s;
            for(; n && (s = n.nextSibling, t.removeChild(n), n !== this.end);)n = s;
        } else this.template.parentNode.removeChild(this.template);
        this.teardown();
    }
    teardown() {
        this.ctx.blocks.forEach((t)=>{
            t.teardown();
        }), this.ctx.effects.forEach(_t), this.ctx.cleanups.forEach((t)=>t());
    }
}
const Ye = (e)=>e.replace(/[-.*+?^${}()|[\]\/\\]/g, "\\$&"), Qe = (e)=>{
    const t = Ze();
    if (e && (t.scope = D(e), Ue(t.scope), e.$delimiters)) {
        const [s, r] = t.delimiters = e.$delimiters;
        t.delimitersRE = new RegExp(Ye(s) + "([^]+?)" + Ye(r), "g");
    }
    t.scope.$s = ze, t.scope.$nextTick = V, t.scope.$refs = Object.create(null);
    let n;
    return {
        directive (s, r) {
            return r ? (t.dirs[s] = r, this) : t.dirs[s];
        },
        mount (s) {
            if (typeof s == "string" && (s = document.querySelector(s), !s)) return;
            s = s || document.documentElement;
            let r;
            return s.hasAttribute("v-scope") ? r = [
                s
            ] : r = [
                ...s.querySelectorAll("[v-scope]")
            ].filter((i)=>!i.matches("[v-scope] [v-scope]")), r.length || (r = [
                s
            ]), n = r.map((i)=>new ue(i, t, !0)), this;
        },
        unmount () {
            n.forEach((s)=>s.teardown());
        }
    };
}, Xe = document.currentScript;
Xe && Xe.hasAttribute("init") && Qe().mount();

},{"@parcel/transformer-js/src/esmodule-helpers.js":"bArT6"}],"bArT6":[function(require,module,exports) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, "__esModule", {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === "default" || key === "__esModule" || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"eYK4L":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "embedYoutubeVideos", ()=>embedYoutubeVideos);
parcelHelpers.export(exports, "observeEmbeds", ()=>observeEmbeds);
parcelHelpers.export(exports, "intersectionObserver", ()=>intersectionObserver);
function embedYoutubeVideos(text) {
    const youtubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/g;
    let youtube_id;
    const content = text.replace(youtubeRegex, (match, videoId)=>{
        youtube_id = videoId;
        return `<lite-youtube videoid="${videoId}" playlabel="Play"></lite-youtube>`;
    });
    return {
        content,
        youtube_id
    };
}
function observeEmbeds() {
    const embeds = document.querySelectorAll("lite-youtube");
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            // If the element is not in the viewport
            if (!entry.isIntersecting) {
                // Remove the iframe containing the YouTube player
                const iframe = entry.target.querySelector("iframe");
                entry.target.classList.remove("lyt-activated");
                entry.target.classList.remove("in-view");
                if (iframe) iframe.remove();
            }
        // else {
        //   entry.target.classList.add("in-view");
        //   addTransform();
        // }
        });
    });
    // Start observing the lite-youtube elements
    embeds.forEach((el)=>observer.observe(el));
}
function addTransform() {
    const els = document.querySelectorAll("lite-youtube");
    els.forEach((el)=>{
        console.log(el);
        el.classList.remove("lyt-activated");
        const iframe = el.querySelector("iframe");
        console.log({
            iframe
        });
        if (iframe) iframe.remove();
        el.addEventListener("click", ()=>{
            el.parentElement.parentElement.parentElement.style.transform = "scale(1.5)";
        });
    });
}
function intersectionObserver(fetchFn) {
    return new IntersectionObserver((entries)=>{
        if (entries[0].intersectionRatio <= 0) return;
        fetchFn();
    });
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"bArT6"}],"jD1Rm":[function(require,module,exports) {
/**
 * A lightweight youtube embed. Still should feel the same to the user, just MUCH faster to initialize and paint.
 *
 * Thx to these as the inspiration
 *   https://storage.googleapis.com/amp-vs-non-amp/youtube-lazy.html
 *   https://autoplay-youtube-player.glitch.me/
 *
 * Once built it, I also found these:
 *   https://github.com/ampproject/amphtml/blob/master/extensions/amp-youtube (👍👍)
 *   https://github.com/Daugilas/lazyYT
 *   https://github.com/vb/lazyframe
 */ class LiteYTEmbed extends HTMLElement {
    connectedCallback() {
        this.videoId = this.getAttribute("videoid");
        let playBtnEl = this.querySelector(".lty-playbtn");
        // A label for the button takes priority over a [playlabel] attribute on the custom-element
        this.playLabel = playBtnEl && playBtnEl.textContent.trim() || this.getAttribute("playlabel") || "Play";
        this.dataset.title = this.getAttribute("title") || "";
        /**
       * Lo, the youtube poster image!  (aka the thumbnail, image placeholder, etc)
       *
       * See https://github.com/paulirish/lite-youtube-embed/blob/master/youtube-thumbnail-urls.md
       */ if (!this.style.backgroundImage) {
            this.style.backgroundImage = `url("https://i.ytimg.com/vi/${this.videoId}/hqdefault.jpg")`;
            this.upgradePosterImage();
        }
        // Set up play button, and its visually hidden label
        if (!playBtnEl) {
            playBtnEl = document.createElement("button");
            playBtnEl.type = "button";
            playBtnEl.classList.add("lty-playbtn");
            this.append(playBtnEl);
        }
        if (!playBtnEl.textContent) {
            const playBtnLabelEl = document.createElement("span");
            playBtnLabelEl.className = "lyt-visually-hidden";
            playBtnLabelEl.textContent = this.playLabel;
            playBtnEl.append(playBtnLabelEl);
        }
        this.addNoscriptIframe();
        playBtnEl.removeAttribute("href");
        // On hover (or tap), warm up the TCP connections we're (likely) about to use.
        this.addEventListener("pointerover", LiteYTEmbed.warmConnections, {
            once: true
        });
        // Once the user clicks, add the real iframe and drop our play button
        // TODO: In the future we could be like amp-youtube and silently swap in the iframe during idle time
        //   We'd want to only do this for in-viewport or near-viewport ones: https://github.com/ampproject/amphtml/pull/5003
        this.addEventListener("click", this.activate);
        // Chrome & Edge desktop have no problem with the basic YouTube Embed with ?autoplay=1
        // However Safari desktop and most/all mobile browsers do not successfully track the user gesture of clicking through the creation/loading of the iframe,
        // so they don't autoplay automatically. Instead we must load an additional 2 sequential JS files (1KB + 165KB) (un-br) for the YT Player API
        // TODO: Try loading the the YT API in parallel with our iframe and then attaching/playing it. #82
        this.needsYTApi = this.hasAttribute("js-api") || navigator.vendor.includes("Apple") || navigator.userAgent.includes("Mobi");
    }
    /**
   * Add a <link rel={preload | preconnect} ...> to the head
   */ static addPrefetch(kind, url, as) {
        const linkEl = document.createElement("link");
        linkEl.rel = kind;
        linkEl.href = url;
        if (as) linkEl.as = as;
        document.head.append(linkEl);
    }
    /**
   * Begin pre-connecting to warm up the iframe load
   * Since the embed's network requests load within its iframe,
   *   preload/prefetch'ing them outside the iframe will only cause double-downloads.
   * So, the best we can do is warm up a few connections to origins that are in the critical path.
   *
   * Maybe `<link rel=preload as=document>` would work, but it's unsupported: http://crbug.com/593267
   * But TBH, I don't think it'll happen soon with Site Isolation and split caches adding serious complexity.
   */ static warmConnections() {
        if (LiteYTEmbed.preconnected) return;
        // The iframe document and most of its subresources come right off youtube.com
        LiteYTEmbed.addPrefetch("preconnect", "https://www.youtube-nocookie.com");
        // The botguard script is fetched off from google.com
        LiteYTEmbed.addPrefetch("preconnect", "https://www.google.com");
        // Not certain if these ad related domains are in the critical path. Could verify with domain-specific throttling.
        LiteYTEmbed.addPrefetch("preconnect", "https://googleads.g.doubleclick.net");
        LiteYTEmbed.addPrefetch("preconnect", "https://static.doubleclick.net");
        LiteYTEmbed.preconnected = true;
    }
    fetchYTPlayerApi() {
        if (window.YT || window.YT && window.YT.Player) return;
        this.ytApiPromise = new Promise((res, rej)=>{
            var el = document.createElement("script");
            el.src = "https://www.youtube.com/iframe_api";
            el.async = true;
            el.onload = (_)=>{
                YT.ready(res);
            };
            el.onerror = rej;
            this.append(el);
        });
    }
    /** Return the YT Player API instance. (Public L-YT-E API) */ async getYTPlayer() {
        if (!this.playerPromise) await this.activate();
        return this.playerPromise;
    }
    async addYTPlayerIframe() {
        this.fetchYTPlayerApi();
        await this.ytApiPromise;
        const videoPlaceholderEl = document.createElement("div");
        this.append(videoPlaceholderEl);
        const paramsObj = Object.fromEntries(this.getParams().entries());
        this.playerPromise = new Promise((resolve)=>{
            let player = new YT.Player(videoPlaceholderEl, {
                width: "100%",
                videoId: this.videoId,
                playerVars: paramsObj,
                events: {
                    "onReady": (event)=>{
                        event.target.playVideo();
                        resolve(player);
                    }
                }
            });
        });
    }
    // Add the iframe within <noscript> for indexability discoverability. See https://github.com/paulirish/lite-youtube-embed/issues/105
    addNoscriptIframe() {
        const iframeEl = this.createBasicIframe();
        const noscriptEl = document.createElement("noscript");
        // Appending into noscript isn't equivalant for mysterious reasons: https://html.spec.whatwg.org/multipage/scripting.html#the-noscript-element
        noscriptEl.innerHTML = iframeEl.outerHTML;
        this.append(noscriptEl);
    }
    getParams() {
        const params = new URLSearchParams(this.getAttribute("params") || []);
        params.append("autoplay", "1");
        params.append("playsinline", "1");
        return params;
    }
    async activate() {
        if (this.classList.contains("lyt-activated")) return;
        this.classList.add("lyt-activated");
        if (this.needsYTApi) return this.addYTPlayerIframe(this.getParams());
        const iframeEl = this.createBasicIframe();
        this.append(iframeEl);
        // Set focus for a11y
        iframeEl.focus();
    }
    createBasicIframe() {
        const iframeEl = document.createElement("iframe");
        iframeEl.width = 560;
        iframeEl.height = 315;
        // No encoding necessary as [title] is safe. https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#:~:text=Safe%20HTML%20Attributes%20include
        iframeEl.title = this.playLabel;
        iframeEl.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
        iframeEl.allowFullscreen = true;
        // AFAIK, the encoding here isn't necessary for XSS, but we'll do it only because this is a URL
        // https://stackoverflow.com/q/64959723/89484
        iframeEl.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(this.videoId)}?${this.getParams().toString()}`;
        return iframeEl;
    }
    /**
   * In the spirit of the `lowsrc` attribute and progressive JPEGs, we'll upgrade the reliable
   * poster image to a higher resolution one, if it's available.
   * Interestingly this sddefault webp is often smaller in filesize, but we will still attempt it second
   * because getting _an_ image in front of the user if our first priority.
   *
   * See https://github.com/paulirish/lite-youtube-embed/blob/master/youtube-thumbnail-urls.md for more details
   */ upgradePosterImage() {
        // Defer to reduce network contention.
        setTimeout(()=>{
            const webpUrl = `https://i.ytimg.com/vi_webp/${this.videoId}/sddefault.webp`;
            const img = new Image();
            img.fetchPriority = "low"; // low priority to reduce network contention
            img.referrerpolicy = "origin"; // Not 100% sure it's needed, but https://github.com/ampproject/amphtml/pull/3940
            img.src = webpUrl;
            img.onload = (e)=>{
                // A pretty ugly hack since onerror won't fire on YouTube image 404. This is (probably) due to
                // Youtube's style of returning data even with a 404 status. That data is a 120x90 placeholder image.
                // … per "annoying yt 404 behavior" in the .md
                const noAvailablePoster = e.target.naturalHeight == 90 && e.target.naturalWidth == 120;
                if (noAvailablePoster) return;
                this.style.backgroundImage = `url("${webpUrl}")`;
            };
        }, 100);
    }
}
// Register custom element
customElements.define("lite-youtube", LiteYTEmbed);

},{}]},["89CKq","8RQpd"], "8RQpd", "parcelRequirefa46")

//# sourceMappingURL=app-improved.js.map
