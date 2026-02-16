(function() {
    const a = document.createElement("link").relList;
    if (a && a.supports && a.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        o(c);
    new MutationObserver(c => {
        for (const f of c)
            if (f.type === "childList")
                for (const d of f.addedNodes)
                    d.tagName === "LINK" && d.rel === "modulepreload" && o(d)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(c) {
        const f = {};
        return c.integrity && (f.integrity = c.integrity),
        c.referrerPolicy && (f.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? f.credentials = "include" : c.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin",
        f
    }
    function o(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const f = r(c);
        fetch(c.href, f)
    }
}
)();
const Ou = [];
let tg = !0;
const ng = console.error;
function Zh(u) {
    Ou.length > 5 || !tg || Ou.push(u)
}
function lg(u) {
    Ou.push({
        type: "runtime",
        args: u
    })
}
function ag(u) {
    u.preventDefault()
}
function gy(u) {
    try {
        const a = u.find(r => r instanceof Error);
        if (a && a.stack)
            Zh({
                type: "console.error",
                args: a
            });
        else if (u.length > 0) {
            const r = u.map(c => typeof c == "object" ? JSON.stringify(c) : String(c)).join(" ")
              , o = new Error(r);
            Zh({
                type: "console.error",
                args: o
            })
        }
    } catch (a) {
        console.warn(a)
    }
}
window.addEventListener("error", lg);
window.addEventListener("unhandledrejection", ag);
console.error = function(...a) {
    gy(a),
    ng.apply(this, a)
}
;
function py() {
    return window.removeEventListener("error", lg),
    window.removeEventListener("unhandledrejection", ag),
    console.error = ng,
    tg = !1,
    Ou
}
const yy = 1e3
  , Kh = Symbol("postMessageResponseTimeout");
let xu = 0;
const no = "*";
class Wa {
    client;
    baseTimeout;
    waitRes = new Map;
    removeListeners = new Set;
    clear;
    constructor(a, r) {
        this.client = a,
        this.baseTimeout = r?.timeout || yy;
        const o = this.emitResponse.bind(this);
        this.clear = () => {
            window.removeEventListener("message", o)
        }
        ,
        window.addEventListener("message", o)
    }
    destroy() {
        this.clear(),
        this.removeListeners.forEach(a => a())
    }
    isTimeout(a) {
        return a === Kh
    }
    post(a, r, o) {
        xu++;
        const {timeout: c, origin: f=no} = o || {};
        return this.client.postMessage({
            data: r,
            id: xu,
            type: a
        }, f),
        new Promise(d => {
            this.waitRes.set(xu, m => {
                d(m)
            }
            ),
            setTimeout( () => {
                this.waitRes.delete(xu),
                d(Kh)
            }
            , c || this.baseTimeout)
        }
        )
    }
    on(a, r, o) {
        const {once: c, origin: f=no} = o || {}
          , d = async g => {
            const {id: p, type: x, data: v} = g.data;
            let S;
            x === a && (S = await r(v),
            console.log(a, c, S, v),
            (p && f === g.origin || f === no) && g.source?.postMessage({
                fromType: a,
                id: p,
                data: S
            }, g.origin),
            c && m())
        }
        ;
        window.addEventListener("message", d);
        const m = () => {
            window.removeEventListener("message", d),
            this.removeListeners.delete(m)
        }
        ;
        return this.removeListeners.add(m),
        m
    }
    emitResponse(a) {
        const r = a.data
          , {id: o, data: c} = r
          , f = this.waitRes.get(o);
        f && f(c)
    }
}
function vy(u) {
    return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u
}
function xy(u) {
    if (Object.prototype.hasOwnProperty.call(u, "__esModule"))
        return u;
    var a = u.default;
    if (typeof a == "function") {
        var r = function o() {
            var c = !1;
            try {
                c = this instanceof o
            } catch {}
            return c ? Reflect.construct(a, arguments, this.constructor) : a.apply(this, arguments)
        };
        r.prototype = a.prototype
    } else
        r = {};
    return Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.keys(u).forEach(function(o) {
        var c = Object.getOwnPropertyDescriptor(u, o);
        Object.defineProperty(r, o, c.get ? c : {
            enumerable: !0,
            get: function() {
                return u[o]
            }
        })
    }),
    r
}
var Ha = {}, lo = {}, ao = {}, io = {}, kh;
function by() {
    if (kh)
        return io;
    kh = 1;
    const u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    return io.encode = function(a) {
        if (0 <= a && a < u.length)
            return u[a];
        throw new TypeError("Must be between 0 and 63: " + a)
    }
    ,
    io
}
var Jh;
function ig() {
    if (Jh)
        return ao;
    Jh = 1;
    const u = by()
      , a = 5
      , r = 1 << a
      , o = r - 1
      , c = r;
    function f(d) {
        return d < 0 ? (-d << 1) + 1 : (d << 1) + 0
    }
    return ao.encode = function(m) {
        let g = "", p, x = f(m);
        do
            p = x & o,
            x >>>= a,
            x > 0 && (p |= c),
            g += u.encode(p);
        while (x > 0);
        return g
    }
    ,
    ao
}
var Lt = {};
const Sy = {}
  , Ey = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Sy
}, Symbol.toStringTag, {
    value: "Module"
}))
  , _y = xy(Ey);
var uo, $h;
function Cy() {
    return $h || ($h = 1,
    uo = typeof URL == "function" ? URL : _y.URL),
    uo
}
var Fh;
function ju() {
    if (Fh)
        return Lt;
    Fh = 1;
    const u = Cy();
    function a(Q, Z, k) {
        if (Z in Q)
            return Q[Z];
        if (arguments.length === 3)
            return k;
        throw new Error('"' + Z + '" is a required argument.')
    }
    Lt.getArg = a;
    const r = (function() {
        return !("__proto__"in Object.create(null))
    }
    )();
    function o(Q) {
        return Q
    }
    function c(Q) {
        return d(Q) ? "$" + Q : Q
    }
    Lt.toSetString = r ? o : c;
    function f(Q) {
        return d(Q) ? Q.slice(1) : Q
    }
    Lt.fromSetString = r ? o : f;
    function d(Q) {
        if (!Q)
            return !1;
        const Z = Q.length;
        if (Z < 9 || Q.charCodeAt(Z - 1) !== 95 || Q.charCodeAt(Z - 2) !== 95 || Q.charCodeAt(Z - 3) !== 111 || Q.charCodeAt(Z - 4) !== 116 || Q.charCodeAt(Z - 5) !== 111 || Q.charCodeAt(Z - 6) !== 114 || Q.charCodeAt(Z - 7) !== 112 || Q.charCodeAt(Z - 8) !== 95 || Q.charCodeAt(Z - 9) !== 95)
            return !1;
        for (let k = Z - 10; k >= 0; k--)
            if (Q.charCodeAt(k) !== 36)
                return !1;
        return !0
    }
    function m(Q, Z) {
        return Q === Z ? 0 : Q === null ? 1 : Z === null ? -1 : Q > Z ? 1 : -1
    }
    function g(Q, Z) {
        let k = Q.generatedLine - Z.generatedLine;
        return k !== 0 || (k = Q.generatedColumn - Z.generatedColumn,
        k !== 0) || (k = m(Q.source, Z.source),
        k !== 0) || (k = Q.originalLine - Z.originalLine,
        k !== 0) || (k = Q.originalColumn - Z.originalColumn,
        k !== 0) ? k : m(Q.name, Z.name)
    }
    Lt.compareByGeneratedPositionsInflated = g;
    function p(Q) {
        return JSON.parse(Q.replace(/^\)]}'[^\n]*\n/, ""))
    }
    Lt.parseSourceMapInput = p;
    const x = "http:"
      , v = `${x}//host`;
    function S(Q) {
        return Z => {
            const k = j(Z)
              , le = O(Z)
              , ce = new u(Z,le);
            Q(ce);
            const we = ce.toString();
            return k === "absolute" ? we : k === "scheme-relative" ? we.slice(x.length) : k === "path-absolute" ? we.slice(v.length) : U(le, we)
        }
    }
    function b(Q, Z) {
        return new u(Q,Z).toString()
    }
    function E(Q, Z) {
        let k = 0;
        do {
            const le = Q + k++;
            if (Z.indexOf(le) === -1)
                return le
        } while (!0)
    }
    function O(Q) {
        const Z = Q.split("..").length - 1
          , k = E("p", Q);
        let le = `${v}/`;
        for (let ce = 0; ce < Z; ce++)
            le += `${k}/`;
        return le
    }
    const w = /^[A-Za-z0-9\+\-\.]+:/;
    function j(Q) {
        return Q[0] === "/" ? Q[1] === "/" ? "scheme-relative" : "path-absolute" : w.test(Q) ? "absolute" : "path-relative"
    }
    function U(Q, Z) {
        typeof Q == "string" && (Q = new u(Q)),
        typeof Z == "string" && (Z = new u(Z));
        const k = Z.pathname.split("/")
          , le = Q.pathname.split("/");
        for (le.length > 0 && !le[le.length - 1] && le.pop(); k.length > 0 && le.length > 0 && k[0] === le[0]; )
            k.shift(),
            le.shift();
        return le.map( () => "..").concat(k).join("/") + Z.search + Z.hash
    }
    const V = S(Q => {
        Q.pathname = Q.pathname.replace(/\/?$/, "/")
    }
    )
      , J = S(Q => {
        Q.href = new u(".",Q.toString()).toString()
    }
    )
      , W = S(Q => {}
    );
    Lt.normalize = W;
    function oe(Q, Z) {
        const k = j(Z)
          , le = j(Q);
        if (Q = V(Q),
        k === "absolute")
            return b(Z, void 0);
        if (le === "absolute")
            return b(Z, Q);
        if (k === "scheme-relative")
            return W(Z);
        if (le === "scheme-relative")
            return b(Z, b(Q, v)).slice(x.length);
        if (k === "path-absolute")
            return W(Z);
        if (le === "path-absolute")
            return b(Z, b(Q, v)).slice(v.length);
        const ce = O(Z + Q)
          , we = b(Z, b(Q, ce));
        return U(ce, we)
    }
    Lt.join = oe;
    function I(Q, Z) {
        const k = pe(Q, Z);
        return typeof k == "string" ? k : W(Z)
    }
    Lt.relative = I;
    function pe(Q, Z) {
        if (j(Q) !== j(Z))
            return null;
        const le = O(Q + Z)
          , ce = new u(Q,le)
          , we = new u(Z,le);
        try {
            new u("",we.toString())
        } catch {
            return null
        }
        return we.protocol !== ce.protocol || we.user !== ce.user || we.password !== ce.password || we.hostname !== ce.hostname || we.port !== ce.port ? null : U(ce, we)
    }
    function Ee(Q, Z, k) {
        Q && j(Z) === "path-absolute" && (Z = Z.replace(/^\//, ""));
        let le = W(Z || "");
        return Q && (le = oe(Q, le)),
        k && (le = oe(J(k), le)),
        le
    }
    return Lt.computeSourceURL = Ee,
    Lt
}
var ro = {}, Wh;
function ug() {
    if (Wh)
        return ro;
    Wh = 1;
    class u {
        constructor() {
            this._array = [],
            this._set = new Map
        }
        static fromArray(r, o) {
            const c = new u;
            for (let f = 0, d = r.length; f < d; f++)
                c.add(r[f], o);
            return c
        }
        size() {
            return this._set.size
        }
        add(r, o) {
            const c = this.has(r)
              , f = this._array.length;
            (!c || o) && this._array.push(r),
            c || this._set.set(r, f)
        }
        has(r) {
            return this._set.has(r)
        }
        indexOf(r) {
            const o = this._set.get(r);
            if (o >= 0)
                return o;
            throw new Error('"' + r + '" is not in the set.')
        }
        at(r) {
            if (r >= 0 && r < this._array.length)
                return this._array[r];
            throw new Error("No element indexed by " + r)
        }
        toArray() {
            return this._array.slice()
        }
    }
    return ro.ArraySet = u,
    ro
}
var so = {}, Ih;
function wy() {
    if (Ih)
        return so;
    Ih = 1;
    const u = ju();
    function a(o, c) {
        const f = o.generatedLine
          , d = c.generatedLine
          , m = o.generatedColumn
          , g = c.generatedColumn;
        return d > f || d == f && g >= m || u.compareByGeneratedPositionsInflated(o, c) <= 0
    }
    class r {
        constructor() {
            this._array = [],
            this._sorted = !0,
            this._last = {
                generatedLine: -1,
                generatedColumn: 0
            }
        }
        unsortedForEach(c, f) {
            this._array.forEach(c, f)
        }
        add(c) {
            a(this._last, c) ? (this._last = c,
            this._array.push(c)) : (this._sorted = !1,
            this._array.push(c))
        }
        toArray() {
            return this._sorted || (this._array.sort(u.compareByGeneratedPositionsInflated),
            this._sorted = !0),
            this._array
        }
    }
    return so.MappingList = r,
    so
}
var Ph;
function rg() {
    if (Ph)
        return lo;
    Ph = 1;
    const u = ig()
      , a = ju()
      , r = ug().ArraySet
      , o = wy().MappingList;
    class c {
        constructor(d) {
            d || (d = {}),
            this._file = a.getArg(d, "file", null),
            this._sourceRoot = a.getArg(d, "sourceRoot", null),
            this._skipValidation = a.getArg(d, "skipValidation", !1),
            this._sources = new r,
            this._names = new r,
            this._mappings = new o,
            this._sourcesContents = null
        }
        static fromSourceMap(d) {
            const m = d.sourceRoot
              , g = new c({
                file: d.file,
                sourceRoot: m
            });
            return d.eachMapping(function(p) {
                const x = {
                    generated: {
                        line: p.generatedLine,
                        column: p.generatedColumn
                    }
                };
                p.source != null && (x.source = p.source,
                m != null && (x.source = a.relative(m, x.source)),
                x.original = {
                    line: p.originalLine,
                    column: p.originalColumn
                },
                p.name != null && (x.name = p.name)),
                g.addMapping(x)
            }),
            d.sources.forEach(function(p) {
                let x = p;
                m != null && (x = a.relative(m, p)),
                g._sources.has(x) || g._sources.add(x);
                const v = d.sourceContentFor(p);
                v != null && g.setSourceContent(p, v)
            }),
            g
        }
        addMapping(d) {
            const m = a.getArg(d, "generated")
              , g = a.getArg(d, "original", null);
            let p = a.getArg(d, "source", null)
              , x = a.getArg(d, "name", null);
            this._skipValidation || this._validateMapping(m, g, p, x),
            p != null && (p = String(p),
            this._sources.has(p) || this._sources.add(p)),
            x != null && (x = String(x),
            this._names.has(x) || this._names.add(x)),
            this._mappings.add({
                generatedLine: m.line,
                generatedColumn: m.column,
                originalLine: g && g.line,
                originalColumn: g && g.column,
                source: p,
                name: x
            })
        }
        setSourceContent(d, m) {
            let g = d;
            this._sourceRoot != null && (g = a.relative(this._sourceRoot, g)),
            m != null ? (this._sourcesContents || (this._sourcesContents = Object.create(null)),
            this._sourcesContents[a.toSetString(g)] = m) : this._sourcesContents && (delete this._sourcesContents[a.toSetString(g)],
            Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null))
        }
        applySourceMap(d, m, g) {
            let p = m;
            if (m == null) {
                if (d.file == null)
                    throw new Error(`SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`);
                p = d.file
            }
            const x = this._sourceRoot;
            x != null && (p = a.relative(x, p));
            const v = this._mappings.toArray().length > 0 ? new r : this._sources
              , S = new r;
            this._mappings.unsortedForEach(function(b) {
                if (b.source === p && b.originalLine != null) {
                    const w = d.originalPositionFor({
                        line: b.originalLine,
                        column: b.originalColumn
                    });
                    w.source != null && (b.source = w.source,
                    g != null && (b.source = a.join(g, b.source)),
                    x != null && (b.source = a.relative(x, b.source)),
                    b.originalLine = w.line,
                    b.originalColumn = w.column,
                    w.name != null && (b.name = w.name))
                }
                const E = b.source;
                E != null && !v.has(E) && v.add(E);
                const O = b.name;
                O != null && !S.has(O) && S.add(O)
            }, this),
            this._sources = v,
            this._names = S,
            d.sources.forEach(function(b) {
                const E = d.sourceContentFor(b);
                E != null && (g != null && (b = a.join(g, b)),
                x != null && (b = a.relative(x, b)),
                this.setSourceContent(b, E))
            }, this)
        }
        _validateMapping(d, m, g, p) {
            if (m && typeof m.line != "number" && typeof m.column != "number")
                throw new Error("original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.");
            if (!(d && "line"in d && "column"in d && d.line > 0 && d.column >= 0 && !m && !g && !p)) {
                if (!(d && "line"in d && "column"in d && m && "line"in m && "column"in m && d.line > 0 && d.column >= 0 && m.line > 0 && m.column >= 0 && g))
                    throw new Error("Invalid mapping: " + JSON.stringify({
                        generated: d,
                        source: g,
                        original: m,
                        name: p
                    }))
            }
        }
        _serializeMappings() {
            let d = 0, m = 1, g = 0, p = 0, x = 0, v = 0, S = "", b, E, O, w;
            const j = this._mappings.toArray();
            for (let U = 0, V = j.length; U < V; U++) {
                if (E = j[U],
                b = "",
                E.generatedLine !== m)
                    for (d = 0; E.generatedLine !== m; )
                        b += ";",
                        m++;
                else if (U > 0) {
                    if (!a.compareByGeneratedPositionsInflated(E, j[U - 1]))
                        continue;
                    b += ","
                }
                b += u.encode(E.generatedColumn - d),
                d = E.generatedColumn,
                E.source != null && (w = this._sources.indexOf(E.source),
                b += u.encode(w - v),
                v = w,
                b += u.encode(E.originalLine - 1 - p),
                p = E.originalLine - 1,
                b += u.encode(E.originalColumn - g),
                g = E.originalColumn,
                E.name != null && (O = this._names.indexOf(E.name),
                b += u.encode(O - x),
                x = O)),
                S += b
            }
            return S
        }
        _generateSourcesContent(d, m) {
            return d.map(function(g) {
                if (!this._sourcesContents)
                    return null;
                m != null && (g = a.relative(m, g));
                const p = a.toSetString(g);
                return Object.prototype.hasOwnProperty.call(this._sourcesContents, p) ? this._sourcesContents[p] : null
            }, this)
        }
        toJSON() {
            const d = {
                version: this._version,
                sources: this._sources.toArray(),
                names: this._names.toArray(),
                mappings: this._serializeMappings()
            };
            return this._file != null && (d.file = this._file),
            this._sourceRoot != null && (d.sourceRoot = this._sourceRoot),
            this._sourcesContents && (d.sourcesContent = this._generateSourcesContent(d.sources, d.sourceRoot)),
            d
        }
        toString() {
            return JSON.stringify(this.toJSON())
        }
    }
    return c.prototype._version = 3,
    lo.SourceMapGenerator = c,
    lo
}
var qa = {}, oo = {}, em;
function Ay() {
    return em || (em = 1,
    (function(u) {
        u.GREATEST_LOWER_BOUND = 1,
        u.LEAST_UPPER_BOUND = 2;
        function a(r, o, c, f, d, m) {
            const g = Math.floor((o - r) / 2) + r
              , p = d(c, f[g], !0);
            return p === 0 ? g : p > 0 ? o - g > 1 ? a(g, o, c, f, d, m) : m === u.LEAST_UPPER_BOUND ? o < f.length ? o : -1 : g : g - r > 1 ? a(r, g, c, f, d, m) : m == u.LEAST_UPPER_BOUND ? g : r < 0 ? -1 : r
        }
        u.search = function(o, c, f, d) {
            if (c.length === 0)
                return -1;
            let m = a(-1, c.length, o, c, f, d || u.GREATEST_LOWER_BOUND);
            if (m < 0)
                return -1;
            for (; m - 1 >= 0 && f(c[m], c[m - 1], !0) === 0; )
                --m;
            return m
        }
    }
    )(oo)),
    oo
}
var bu = {
    exports: {}
}, tm;
function sg() {
    if (tm)
        return bu.exports;
    tm = 1;
    let u = null;
    return bu.exports = function() {
        if (typeof u == "string")
            return fetch(u).then(r => r.arrayBuffer());
        if (u instanceof ArrayBuffer)
            return Promise.resolve(u);
        throw new Error("You must provide the string URL or ArrayBuffer contents of lib/mappings.wasm by calling SourceMapConsumer.initialize({ 'lib/mappings.wasm': ... }) before using SourceMapConsumer")
    }
    ,
    bu.exports.initialize = a => {
        u = a
    }
    ,
    bu.exports
}
var co, nm;
function Ty() {
    if (nm)
        return co;
    nm = 1;
    const u = sg();
    function a() {
        this.generatedLine = 0,
        this.generatedColumn = 0,
        this.lastGeneratedColumn = null,
        this.source = null,
        this.originalLine = null,
        this.originalColumn = null,
        this.name = null
    }
    let r = null;
    return co = function() {
        if (r)
            return r;
        const c = [];
        return r = u().then(f => WebAssembly.instantiate(f, {
            env: {
                mapping_callback(d, m, g, p, x, v, S, b, E, O) {
                    const w = new a;
                    w.generatedLine = d + 1,
                    w.generatedColumn = m,
                    g && (w.lastGeneratedColumn = p - 1),
                    x && (w.source = v,
                    w.originalLine = S + 1,
                    w.originalColumn = b,
                    E && (w.name = O)),
                    c[c.length - 1](w)
                },
                start_all_generated_locations_for() {
                    console.time("all_generated_locations_for")
                },
                end_all_generated_locations_for() {
                    console.timeEnd("all_generated_locations_for")
                },
                start_compute_column_spans() {
                    console.time("compute_column_spans")
                },
                end_compute_column_spans() {
                    console.timeEnd("compute_column_spans")
                },
                start_generated_location_for() {
                    console.time("generated_location_for")
                },
                end_generated_location_for() {
                    console.timeEnd("generated_location_for")
                },
                start_original_location_for() {
                    console.time("original_location_for")
                },
                end_original_location_for() {
                    console.timeEnd("original_location_for")
                },
                start_parse_mappings() {
                    console.time("parse_mappings")
                },
                end_parse_mappings() {
                    console.timeEnd("parse_mappings")
                },
                start_sort_by_generated_location() {
                    console.time("sort_by_generated_location")
                },
                end_sort_by_generated_location() {
                    console.timeEnd("sort_by_generated_location")
                },
                start_sort_by_original_location() {
                    console.time("sort_by_original_location")
                },
                end_sort_by_original_location() {
                    console.timeEnd("sort_by_original_location")
                }
            }
        })).then(f => ({
            exports: f.instance.exports,
            withMappingCallback: (d, m) => {
                c.push(d);
                try {
                    m()
                } finally {
                    c.pop()
                }
            }
        })).then(null, f => {
            throw r = null,
            f
        }
        ),
        r
    }
    ,
    co
}
var lm;
function Oy() {
    if (lm)
        return qa;
    lm = 1;
    const u = ju()
      , a = Ay()
      , r = ug().ArraySet;
    ig();
    const o = sg()
      , c = Ty()
      , f = Symbol("smcInternal");
    class d {
        constructor(S, b) {
            return S == f ? Promise.resolve(this) : p(S, b)
        }
        static initialize(S) {
            o.initialize(S["lib/mappings.wasm"])
        }
        static fromSourceMap(S, b) {
            return x(S, b)
        }
        static async with(S, b, E) {
            const O = await new d(S,b);
            try {
                return await E(O)
            } finally {
                O.destroy()
            }
        }
        eachMapping(S, b, E) {
            throw new Error("Subclasses must implement eachMapping")
        }
        allGeneratedPositionsFor(S) {
            throw new Error("Subclasses must implement allGeneratedPositionsFor")
        }
        destroy() {
            throw new Error("Subclasses must implement destroy")
        }
    }
    d.prototype._version = 3,
    d.GENERATED_ORDER = 1,
    d.ORIGINAL_ORDER = 2,
    d.GREATEST_LOWER_BOUND = 1,
    d.LEAST_UPPER_BOUND = 2,
    qa.SourceMapConsumer = d;
    class m extends d {
        constructor(S, b) {
            return super(f).then(E => {
                let O = S;
                typeof S == "string" && (O = u.parseSourceMapInput(S));
                const w = u.getArg(O, "version")
                  , j = u.getArg(O, "sources").map(String)
                  , U = u.getArg(O, "names", [])
                  , V = u.getArg(O, "sourceRoot", null)
                  , J = u.getArg(O, "sourcesContent", null)
                  , W = u.getArg(O, "mappings")
                  , oe = u.getArg(O, "file", null)
                  , I = u.getArg(O, "x_google_ignoreList", null);
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                return E._sourceLookupCache = new Map,
                E._names = r.fromArray(U.map(String), !0),
                E._sources = r.fromArray(j, !0),
                E._absoluteSources = r.fromArray(E._sources.toArray().map(function(pe) {
                    return u.computeSourceURL(V, pe, b)
                }), !0),
                E.sourceRoot = V,
                E.sourcesContent = J,
                E._mappings = W,
                E._sourceMapURL = b,
                E.file = oe,
                E.x_google_ignoreList = I,
                E._computedColumnSpans = !1,
                E._mappingsPtr = 0,
                E._wasm = null,
                c().then(pe => (E._wasm = pe,
                E))
            }
            )
        }
        _findSourceIndex(S) {
            const b = this._sourceLookupCache.get(S);
            if (typeof b == "number")
                return b;
            const E = u.computeSourceURL(null, S, this._sourceMapURL);
            if (this._absoluteSources.has(E)) {
                const w = this._absoluteSources.indexOf(E);
                return this._sourceLookupCache.set(S, w),
                w
            }
            const O = u.computeSourceURL(this.sourceRoot, S, this._sourceMapURL);
            if (this._absoluteSources.has(O)) {
                const w = this._absoluteSources.indexOf(O);
                return this._sourceLookupCache.set(S, w),
                w
            }
            return -1
        }
        static fromSourceMap(S, b) {
            return new m(S.toString())
        }
        get sources() {
            return this._absoluteSources.toArray()
        }
        _getMappingsPtr() {
            return this._mappingsPtr === 0 && this._parseMappings(),
            this._mappingsPtr
        }
        _parseMappings() {
            const S = this._mappings
              , b = S.length
              , E = this._wasm.exports.allocate_mappings(b) >>> 0
              , O = new Uint8Array(this._wasm.exports.memory.buffer,E,b);
            for (let j = 0; j < b; j++)
                O[j] = S.charCodeAt(j);
            const w = this._wasm.exports.parse_mappings(E);
            if (!w) {
                const j = this._wasm.exports.get_last_error();
                let U = `Error parsing mappings (code ${j}): `;
                switch (j) {
                case 1:
                    U += "the mappings contained a negative line, column, source index, or name index";
                    break;
                case 2:
                    U += "the mappings contained a number larger than 2**32";
                    break;
                case 3:
                    U += "reached EOF while in the middle of parsing a VLQ";
                    break;
                case 4:
                    U += "invalid base 64 character while parsing a VLQ";
                    break;
                default:
                    U += "unknown error code";
                    break
                }
                throw new Error(U)
            }
            this._mappingsPtr = w
        }
        eachMapping(S, b, E) {
            const O = b || null
              , w = E || d.GENERATED_ORDER;
            this._wasm.withMappingCallback(j => {
                j.source !== null && (j.source = this._absoluteSources.at(j.source),
                j.name !== null && (j.name = this._names.at(j.name))),
                this._computedColumnSpans && j.lastGeneratedColumn === null && (j.lastGeneratedColumn = 1 / 0),
                S.call(O, j)
            }
            , () => {
                switch (w) {
                case d.GENERATED_ORDER:
                    this._wasm.exports.by_generated_location(this._getMappingsPtr());
                    break;
                case d.ORIGINAL_ORDER:
                    this._wasm.exports.by_original_location(this._getMappingsPtr());
                    break;
                default:
                    throw new Error("Unknown order of iteration.")
                }
            }
            )
        }
        allGeneratedPositionsFor(S) {
            let b = u.getArg(S, "source");
            const E = u.getArg(S, "line")
              , O = S.column || 0;
            if (b = this._findSourceIndex(b),
            b < 0)
                return [];
            if (E < 1)
                throw new Error("Line numbers must be >= 1");
            if (O < 0)
                throw new Error("Column numbers must be >= 0");
            const w = [];
            return this._wasm.withMappingCallback(j => {
                let U = j.lastGeneratedColumn;
                this._computedColumnSpans && U === null && (U = 1 / 0),
                w.push({
                    line: j.generatedLine,
                    column: j.generatedColumn,
                    lastColumn: U
                })
            }
            , () => {
                this._wasm.exports.all_generated_locations_for(this._getMappingsPtr(), b, E - 1, "column"in S, O)
            }
            ),
            w
        }
        destroy() {
            this._mappingsPtr !== 0 && (this._wasm.exports.free_mappings(this._mappingsPtr),
            this._mappingsPtr = 0)
        }
        computeColumnSpans() {
            this._computedColumnSpans || (this._wasm.exports.compute_column_spans(this._getMappingsPtr()),
            this._computedColumnSpans = !0)
        }
        originalPositionFor(S) {
            const b = {
                generatedLine: u.getArg(S, "line"),
                generatedColumn: u.getArg(S, "column")
            };
            if (b.generatedLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (b.generatedColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let E = u.getArg(S, "bias", d.GREATEST_LOWER_BOUND);
            E == null && (E = d.GREATEST_LOWER_BOUND);
            let O;
            if (this._wasm.withMappingCallback(w => O = w, () => {
                this._wasm.exports.original_location_for(this._getMappingsPtr(), b.generatedLine - 1, b.generatedColumn, E)
            }
            ),
            O && O.generatedLine === b.generatedLine) {
                let w = u.getArg(O, "source", null);
                w !== null && (w = this._absoluteSources.at(w));
                let j = u.getArg(O, "name", null);
                return j !== null && (j = this._names.at(j)),
                {
                    source: w,
                    line: u.getArg(O, "originalLine", null),
                    column: u.getArg(O, "originalColumn", null),
                    name: j
                }
            }
            return {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(S) {
                return S == null
            }) : !1
        }
        sourceContentFor(S, b) {
            if (!this.sourcesContent)
                return null;
            const E = this._findSourceIndex(S);
            if (E >= 0)
                return this.sourcesContent[E];
            if (b)
                return null;
            throw new Error('"' + S + '" is not in the SourceMap.')
        }
        generatedPositionFor(S) {
            let b = u.getArg(S, "source");
            if (b = this._findSourceIndex(b),
            b < 0)
                return {
                    line: null,
                    column: null,
                    lastColumn: null
                };
            const E = {
                source: b,
                originalLine: u.getArg(S, "line"),
                originalColumn: u.getArg(S, "column")
            };
            if (E.originalLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (E.originalColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let O = u.getArg(S, "bias", d.GREATEST_LOWER_BOUND);
            O == null && (O = d.GREATEST_LOWER_BOUND);
            let w;
            if (this._wasm.withMappingCallback(j => w = j, () => {
                this._wasm.exports.generated_location_for(this._getMappingsPtr(), E.source, E.originalLine - 1, E.originalColumn, O)
            }
            ),
            w && w.source === E.source) {
                let j = w.lastGeneratedColumn;
                return this._computedColumnSpans && j === null && (j = 1 / 0),
                {
                    line: u.getArg(w, "generatedLine", null),
                    column: u.getArg(w, "generatedColumn", null),
                    lastColumn: j
                }
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
    }
    m.prototype.consumer = d,
    qa.BasicSourceMapConsumer = m;
    class g extends d {
        constructor(S, b) {
            return super(f).then(E => {
                let O = S;
                typeof S == "string" && (O = u.parseSourceMapInput(S));
                const w = u.getArg(O, "version")
                  , j = u.getArg(O, "sections");
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                let U = {
                    line: -1,
                    column: 0
                };
                return Promise.all(j.map(V => {
                    if (V.url)
                        throw new Error("Support for url field in sections not implemented.");
                    const J = u.getArg(V, "offset")
                      , W = u.getArg(J, "line")
                      , oe = u.getArg(J, "column");
                    if (W < U.line || W === U.line && oe < U.column)
                        throw new Error("Section offsets must be ordered and non-overlapping.");
                    return U = J,
                    new d(u.getArg(V, "map"),b).then(pe => ({
                        generatedOffset: {
                            generatedLine: W + 1,
                            generatedColumn: oe + 1
                        },
                        consumer: pe
                    }))
                }
                )).then(V => (E._sections = V,
                E))
            }
            )
        }
        get sources() {
            const S = [];
            for (let b = 0; b < this._sections.length; b++)
                for (let E = 0; E < this._sections[b].consumer.sources.length; E++)
                    S.push(this._sections[b].consumer.sources[E]);
            return S
        }
        originalPositionFor(S) {
            const b = {
                generatedLine: u.getArg(S, "line"),
                generatedColumn: u.getArg(S, "column")
            }
              , E = a.search(b, this._sections, function(w, j) {
                const U = w.generatedLine - j.generatedOffset.generatedLine;
                return U || w.generatedColumn - (j.generatedOffset.generatedColumn - 1)
            })
              , O = this._sections[E];
            return O ? O.consumer.originalPositionFor({
                line: b.generatedLine - (O.generatedOffset.generatedLine - 1),
                column: b.generatedColumn - (O.generatedOffset.generatedLine === b.generatedLine ? O.generatedOffset.generatedColumn - 1 : 0),
                bias: S.bias
            }) : {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this._sections.every(function(S) {
                return S.consumer.hasContentsOfAllSources()
            })
        }
        sourceContentFor(S, b) {
            for (let E = 0; E < this._sections.length; E++) {
                const w = this._sections[E].consumer.sourceContentFor(S, !0);
                if (w)
                    return w
            }
            if (b)
                return null;
            throw new Error('"' + S + '" is not in the SourceMap.')
        }
        _findSectionIndex(S) {
            for (let b = 0; b < this._sections.length; b++) {
                const {consumer: E} = this._sections[b];
                if (E._findSourceIndex(S) !== -1)
                    return b
            }
            return -1
        }
        generatedPositionFor(S) {
            const b = this._findSectionIndex(u.getArg(S, "source"))
              , E = b >= 0 ? this._sections[b] : null
              , O = b >= 0 && b + 1 < this._sections.length ? this._sections[b + 1] : null
              , w = E && E.consumer.generatedPositionFor(S);
            if (w && w.line !== null) {
                const j = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && O && w.line === O.generatedOffset.generatedLine && (w.lastColumn = O.generatedOffset.generatedColumn - 2),
                w.line += j,
                w
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
        allGeneratedPositionsFor(S) {
            const b = this._findSectionIndex(u.getArg(S, "source"))
              , E = b >= 0 ? this._sections[b] : null
              , O = b >= 0 && b + 1 < this._sections.length ? this._sections[b + 1] : null;
            return E ? E.consumer.allGeneratedPositionsFor(S).map(w => {
                const j = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && O && w.line === O.generatedOffset.generatedLine && (w.lastColumn = O.generatedOffset.generatedColumn - 2),
                w.line += j,
                w
            }
            ) : []
        }
        eachMapping(S, b, E) {
            this._sections.forEach( (O, w) => {
                const j = w + 1 < this._sections.length ? this._sections[w + 1] : null
                  , {generatedOffset: U} = O
                  , V = U.generatedLine - 1
                  , J = U.generatedColumn - 1;
                O.consumer.eachMapping(function(W) {
                    W.generatedLine === 1 && (W.generatedColumn += J,
                    typeof W.lastGeneratedColumn == "number" && (W.lastGeneratedColumn += J)),
                    W.lastGeneratedColumn === 1 / 0 && j && W.generatedLine === j.generatedOffset.generatedLine && (W.lastGeneratedColumn = j.generatedOffset.generatedColumn - 2),
                    W.generatedLine += V,
                    S.call(this, W)
                }, b, E)
            }
            )
        }
        computeColumnSpans() {
            for (let S = 0; S < this._sections.length; S++)
                this._sections[S].consumer.computeColumnSpans()
        }
        destroy() {
            for (let S = 0; S < this._sections.length; S++)
                this._sections[S].consumer.destroy()
        }
    }
    qa.IndexedSourceMapConsumer = g;
    function p(v, S) {
        let b = v;
        typeof v == "string" && (b = u.parseSourceMapInput(v));
        const E = b.sections != null ? new g(b,S) : new m(b,S);
        return Promise.resolve(E)
    }
    function x(v, S) {
        return m.fromSourceMap(v, S)
    }
    return qa
}
var fo = {}, am;
function Ry() {
    if (am)
        return fo;
    am = 1;
    const u = rg().SourceMapGenerator
      , a = ju()
      , r = /(\r?\n)/
      , o = 10
      , c = "$$$isSourceNode$$$";
    class f {
        constructor(m, g, p, x, v) {
            this.children = [],
            this.sourceContents = {},
            this.line = m ?? null,
            this.column = g ?? null,
            this.source = p ?? null,
            this.name = v ?? null,
            this[c] = !0,
            x != null && this.add(x)
        }
        static fromStringWithSourceMap(m, g, p) {
            const x = new f
              , v = m.split(r);
            let S = 0;
            const b = function() {
                const V = W()
                  , J = W() || "";
                return V + J;
                function W() {
                    return S < v.length ? v[S++] : void 0
                }
            };
            let E = 1, O = 0, w = null, j;
            return g.eachMapping(function(V) {
                if (w !== null)
                    if (E < V.generatedLine)
                        U(w, b()),
                        E++,
                        O = 0;
                    else {
                        j = v[S] || "";
                        const J = j.substr(0, V.generatedColumn - O);
                        v[S] = j.substr(V.generatedColumn - O),
                        O = V.generatedColumn,
                        U(w, J),
                        w = V;
                        return
                    }
                for (; E < V.generatedLine; )
                    x.add(b()),
                    E++;
                O < V.generatedColumn && (j = v[S] || "",
                x.add(j.substr(0, V.generatedColumn)),
                v[S] = j.substr(V.generatedColumn),
                O = V.generatedColumn),
                w = V
            }, this),
            S < v.length && (w && U(w, b()),
            x.add(v.splice(S).join(""))),
            g.sources.forEach(function(V) {
                const J = g.sourceContentFor(V);
                J != null && (p != null && (V = a.join(p, V)),
                x.setSourceContent(V, J))
            }),
            x;
            function U(V, J) {
                if (V === null || V.source === void 0)
                    x.add(J);
                else {
                    const W = p ? a.join(p, V.source) : V.source;
                    x.add(new f(V.originalLine,V.originalColumn,W,J,V.name))
                }
            }
        }
        add(m) {
            if (Array.isArray(m))
                m.forEach(function(g) {
                    this.add(g)
                }, this);
            else if (m[c] || typeof m == "string")
                m && this.children.push(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        prepend(m) {
            if (Array.isArray(m))
                for (let g = m.length - 1; g >= 0; g--)
                    this.prepend(m[g]);
            else if (m[c] || typeof m == "string")
                this.children.unshift(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        walk(m) {
            let g;
            for (let p = 0, x = this.children.length; p < x; p++)
                g = this.children[p],
                g[c] ? g.walk(m) : g !== "" && m(g, {
                    source: this.source,
                    line: this.line,
                    column: this.column,
                    name: this.name
                })
        }
        join(m) {
            let g, p;
            const x = this.children.length;
            if (x > 0) {
                for (g = [],
                p = 0; p < x - 1; p++)
                    g.push(this.children[p]),
                    g.push(m);
                g.push(this.children[p]),
                this.children = g
            }
            return this
        }
        replaceRight(m, g) {
            const p = this.children[this.children.length - 1];
            return p[c] ? p.replaceRight(m, g) : typeof p == "string" ? this.children[this.children.length - 1] = p.replace(m, g) : this.children.push("".replace(m, g)),
            this
        }
        setSourceContent(m, g) {
            this.sourceContents[a.toSetString(m)] = g
        }
        walkSourceContents(m) {
            for (let p = 0, x = this.children.length; p < x; p++)
                this.children[p][c] && this.children[p].walkSourceContents(m);
            const g = Object.keys(this.sourceContents);
            for (let p = 0, x = g.length; p < x; p++)
                m(a.fromSetString(g[p]), this.sourceContents[g[p]])
        }
        toString() {
            let m = "";
            return this.walk(function(g) {
                m += g
            }),
            m
        }
        toStringWithSourceMap(m) {
            const g = {
                code: "",
                line: 1,
                column: 0
            }
              , p = new u(m);
            let x = !1
              , v = null
              , S = null
              , b = null
              , E = null;
            return this.walk(function(O, w) {
                g.code += O,
                w.source !== null && w.line !== null && w.column !== null ? ((v !== w.source || S !== w.line || b !== w.column || E !== w.name) && p.addMapping({
                    source: w.source,
                    original: {
                        line: w.line,
                        column: w.column
                    },
                    generated: {
                        line: g.line,
                        column: g.column
                    },
                    name: w.name
                }),
                v = w.source,
                S = w.line,
                b = w.column,
                E = w.name,
                x = !0) : x && (p.addMapping({
                    generated: {
                        line: g.line,
                        column: g.column
                    }
                }),
                v = null,
                x = !1);
                for (let j = 0, U = O.length; j < U; j++)
                    O.charCodeAt(j) === o ? (g.line++,
                    g.column = 0,
                    j + 1 === U ? (v = null,
                    x = !1) : x && p.addMapping({
                        source: w.source,
                        original: {
                            line: w.line,
                            column: w.column
                        },
                        generated: {
                            line: g.line,
                            column: g.column
                        },
                        name: w.name
                    })) : g.column++
            }),
            this.walkSourceContents(function(O, w) {
                p.setSourceContent(O, w)
            }),
            {
                code: g.code,
                map: p
            }
        }
    }
    return fo.SourceNode = f,
    fo
}
var im;
function Ny() {
    return im || (im = 1,
    Ha.SourceMapGenerator = rg().SourceMapGenerator,
    Ha.SourceMapConsumer = Oy().SourceMapConsumer,
    Ha.SourceNode = Ry().SourceNode),
    Ha
}
var Ro = Ny();
function My(u, a, r) {
    const o = u[a];
    if (!o)
        return {
            lineIndex: a,
            column: r
        };
    const c = o.trim()
      , f = /^<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c)
      , d = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c);
    let m = !1;
    if (r != null) {
        const g = o.substring(0, r);
        m = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(g)
    }
    if (f || d || m) {
        if (r != null) {
            const g = o.substring(r)
              , p = g.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (p && g[p.index + 1] !== "/")
                return {
                    lineIndex: a,
                    column: r + p.index + 1
                }
        }
        for (let g = a + 1; g < u.length && g < a + 50; g++) {
            const p = u[g]
              , x = p.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (x && p[x.index + 1] !== "/")
                return {
                    lineIndex: g,
                    column: x.index + 1
                }
        }
    }
    return {
        lineIndex: a,
        column: r
    }
}
function zo(u, a, r) {
    let o = 0;
    for (let c = a; c < u.length; c++) {
        const f = u[c]
          , d = c === a ? r : 0;
        for (let m = d; m < f.length; m++) {
            const g = f[m];
            if (g === "{")
                o++;
            else if (g === "}")
                o--;
            else if (o === 0) {
                if (g === "/" && f[m + 1] === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 2,
                        isSelfClosing: !0
                    };
                if (g === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 1,
                        isSelfClosing: !1
                    }
            }
        }
    }
}
function og(u, a, r, o) {
    let c = 1;
    const f = new RegExp(`<${a}(?=\\s|>|/>)`,"g")
      , d = new RegExp(`</${a}\\s*>`,"g");
    for (let m = r; m < u.length; m++) {
        const g = m === r ? o : 0
          , p = u[m].substring(g)
          , x = [];
        let v;
        for (f.lastIndex = 0; (v = f.exec(p)) !== null; ) {
            const S = zo([p], 0, v.index + v[0].length);
            S && !S.isSelfClosing && x.push({
                type: "open",
                index: v.index,
                length: v[0].length
            })
        }
        for (d.lastIndex = 0; (v = d.exec(p)) !== null; )
            x.push({
                type: "close",
                index: v.index,
                length: v[0].length
            });
        x.sort( (S, b) => S.index - b.index);
        for (const S of x)
            if (S.type === "open")
                c++;
            else if (S.type === "close" && (c--,
            c === 0))
                return {
                    lineIndex: m,
                    columnEnd: g + S.index + S.length
                }
    }
}
function um(u, a, r) {
    let o;
    for (let c = a; c >= 0; c--) {
        const f = u[c]
          , d = /<([A-Za-z][A-Za-z0-9\-_.]*)/g;
        let m;
        for (; (m = d.exec(f)) !== null; ) {
            const g = m.index
              , p = m[1];
            if (f[g + 1] === "/" || !(c < a || c === a && g <= (r ?? f.length)))
                continue;
            const v = g + m[0].length
              , S = zo(u, c, v);
            if (!S)
                continue;
            let b = c
              , E = S.columnEnd;
            if (!S.isSelfClosing) {
                const w = og(u, p, c, S.columnEnd);
                if (!w)
                    continue;
                b = w.lineIndex,
                E = w.columnEnd
            }
            (c < a || c === a && g <= (r ?? f.length)) && (b > a || b === a && E >= (r ?? 0)) && (!o || b - c < o.closeLineIndex - o.lineIndex || b - c === o.closeLineIndex - o.lineIndex && E - g < o.closeColumnEnd - o.columnStart) && (o = {
                tagName: p,
                lineIndex: c,
                columnStart: g,
                columnEnd: S.columnEnd,
                isSelfClosing: S.isSelfClosing,
                closeLineIndex: b,
                closeColumnEnd: E
            })
        }
    }
    return o
}
function Dy(u, a, r) {
    const o = new RegExp(`<(${r})(?=\\s|>|/>)`,"i");
    for (let c = a + 1; c < u.length && c < a + 50; c++) {
        const f = u[c]
          , d = o.exec(f);
        if (d) {
            const m = d.index
              , g = d[1]
              , p = m + d[0].length
              , x = zo(u, c, p);
            if (!x)
                continue;
            let v = c
              , S = x.columnEnd;
            if (!x.isSelfClosing) {
                const b = og(u, g, c, x.columnEnd);
                if (!b)
                    continue;
                v = b.lineIndex,
                S = b.columnEnd
            }
            return {
                tagName: g,
                lineIndex: c,
                columnStart: m,
                columnEnd: x.columnEnd,
                isSelfClosing: x.isSelfClosing,
                closeLineIndex: v,
                closeColumnEnd: S
            }
        }
    }
}
function jy(u, a, r, o, c) {
    if (a === o)
        return u[a].substring(r, c);
    let f = u[a].substring(r);
    for (let d = a + 1; d < o; d++)
        f += `
` + u[d];
    return f += `
` + u[o].substring(0, c),
    f
}
function zy(u, a, r=10) {
    const o = u.split(`
`)
      , c = Math.max(0, a - r - 1)
      , f = Math.min(o.length - 1, a + r - 1)
      , d = [];
    for (let m = c; m <= f; m++) {
        const g = m + 1
          , v = `${g === a ? ">>>" : "   "} ${g.toString().padStart(4, " ")} | ${o[m] || ""}`;
        d.push(v)
    }
    return d.join(`
`)
}
async function Ly(u) {
    try {
        const a = await fetch(u);
        if (!a.ok)
            throw new Error(`Failed to load source map: ${a.status}`);
        return await a.json()
    } catch (a) {
        const r = a instanceof Error ? a.message : String(a);
        console.warn("Error loading source map from", u, r)
    }
}
let ho = !1;
const Ql = new Map
  , Uy = 300 * 1e3
  , By = 1e3;
setInterval( () => {
    const u = Date.now();
    for (const [a,r] of Ql.entries())
        u - r.timestamp > Uy && Ql.delete(a)
}
, 6e4);
async function Hy() {
    if (!ho)
        try {
            await Ro.SourceMapConsumer.initialize({
                "lib/mappings.wasm": "https://unpkg.com/source-map@0.7.6/lib/mappings.wasm"
            }),
            ho = !0
        } catch (u) {
            console.warn("Failed to initialize SourceMapConsumer:", u);
            try {
                await Ro.SourceMapConsumer.initialize({}),
                ho = !0
            } catch (a) {
                throw console.error("SourceMapConsumer initialization failed completely:", a),
                a
            }
        }
}
function qy(u) {
    if (!u || !u.stack)
        return `no-stack-${u?.message || "unknown"}`;
    const o = u.stack.split(`
`).slice(0, 6).map(c => c.replace(/\?t=\d+/g, "").replace(/\?v=[\w\d]+/g, "").replace(/\d{13,}/g, "TIMESTAMP"));
    return `${u.name || "Error"}-${u.message}-${o.join("|")}`
}
const Gy = "preview-inject/";
async function Xa(u, a=10, r) {
    if (!u || !u.stack)
        return {
            errorMessage: u?.message || "",
            mappedStack: u?.stack || "",
            sourceContext: []
        };
    const o = qy(u);
    if (Ql.has(o)) {
        const v = Ql.get(o);
        return console.log("Using cached error mapping for:", o),
        v
    }
    if (Ql.size >= By)
        return null;
    await Hy();
    const c = u.stack.split(`
`)
      , f = []
      , d = []
      , m = new Map
      , g = new Map;
    let p = 0;
    for (const v of c) {
        const S = v.match(/at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)|at\s+(.+?):(\d+):(\d+)|([^@]*)@(.+?):(\d+):(\d+)/);
        if (!S) {
            f.push(v);
            continue
        }
        let b, E, O, w;
        S[1] ? (b = S[1],
        E = S[2],
        O = parseInt(S[3]),
        w = parseInt(S[4])) : S[5] ? (b = "<anonymous>",
        E = S[5],
        O = parseInt(S[6]),
        w = parseInt(S[7])) : (b = S[8],
        E = S[9],
        O = parseInt(S[10]),
        w = parseInt(S[11]));
        try {
            const j = `${E}.map`;
            let U = m.get(j);
            if (!U) {
                const J = await Ly(j);
                U = await new Ro.SourceMapConsumer(J),
                m.set(j, U)
            }
            const V = U.originalPositionFor({
                line: O,
                column: w
            });
            if (V.source) {
                if (V.source.includes(Gy))
                    continue;
                const J = V.source.split("/").filter(I => I !== "..").join("/")
                  , oe = `    at ${V.name || b} (${J}:${V.line}:${V.column})`;
                if (f.push(oe),
                V.line && V.column && p < a) {
                    p++;
                    try {
                        const I = await Yy(U, V.source, g);
                        if (I) {
                            const pe = J.includes("node_modules")
                              , Ee = /\.(tsx|jsx)$/.test(J);
                            let Q;
                            if (!pe && Ee) {
                                const k = Vy(I, V.line, V.column, r);
                                k && (Q = {
                                    tagName: k.tagName,
                                    code: k.code,
                                    context: k.context,
                                    startLine: k.startLine,
                                    endLine: k.endLine
                                })
                            }
                            const Z = zy(I, V.line, pe ? 1 : 10);
                            d.push({
                                file: J,
                                line: V.line,
                                column: V.column,
                                context: Z,
                                closedBlock: Q
                            })
                        }
                    } catch (I) {
                        console.warn("Failed to extract source context:", I)
                    }
                }
            } else
                f.push(v)
        } catch (j) {
            console.warn("Failed to map stack line:", v, j),
            f.push(v)
        }
    }
    for (const v of m.values())
        v.destroy();
    const x = {
        errorMessage: u?.message || "",
        mappedStack: f.join(`
`),
        sourceContext: d
    };
    return x.timestamp = Date.now(),
    Ql.set(o, x),
    x
}
async function Yy(u, a, r) {
    if (r.has(a))
        return r.get(a) || null;
    const o = u.sourceContentFor(a);
    return o ? (r.set(a, o),
    o) : null
}
function Vy(u, a, r, o) {
    const c = u.split(`
`);
    let f = a - 1;
    if (f < 0 || f >= c.length)
        return;
    let d = um(c, f, r);
    if (o && d) {
        const b = o.toLowerCase()
          , E = d.tagName.toLowerCase();
        if (b !== E) {
            const O = Dy(c, f, b);
            O && (d = O)
        }
    } else if (!d) {
        const b = My(c, f, r);
        d = um(c, b.lineIndex, b.column)
    }
    if (!d)
        return;
    const {tagName: m, lineIndex: g, columnStart: p, closeLineIndex: x, closeColumnEnd: v, isSelfClosing: S} = d;
    return {
        tagName: m,
        code: jy(c, g, p, x, v),
        context: c.slice(g, x + 1).join(`
`),
        startLine: g + 1,
        endLine: x + 1,
        isSelfClosing: S
    }
}
class Qy {
    client;
    originalConsoleError;
    constructor() {
        const a = py();
        a.length > 0 && a.forEach(r => {
            r.type === "console.error" ? this.handleConsoleError(r.args) : r.type === "runtime" && this.handleError(r.args)
        }
        ),
        this.client = new Wa(window.parent),
        this.originalConsoleError = console.error,
        this.initErrorHandlers()
    }
    initErrorHandlers() {
        window.addEventListener("error", this.handleError.bind(this)),
        window.addEventListener("unhandledrejection", this.handlePromiseRejection.bind(this)),
        this.interceptConsoleError()
    }
    async handleError(a) {
        const r = a.target;
        if (!(r && r instanceof HTMLElement && r.tagName && ["IMG", "SCRIPT", "LINK", "VIDEO", "AUDIO", "SOURCE", "IFRAME"].includes(r.tagName)) && a.error && a.error.stack)
            try {
                const o = await Xa(a.error);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map error stack:", o)
            }
    }
    async handlePromiseRejection(a) {
        const r = a.reason instanceof Error ? a.reason : new Error(String(a.reason));
        if (r.stack)
            try {
                const o = await Xa(r);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map promise rejection stack:", o)
            }
    }
    interceptConsoleError() {
        console.error = (...a) => {
            this.originalConsoleError.apply(console, a);
            const r = a.find(o => o instanceof Error);
            if (r && r.stack)
                this.handleConsoleError(r);
            else if (a.length > 0) {
                const o = a.map(f => typeof f == "object" ? JSON.stringify(f) : String(f)).join(" ")
                  , c = new Error(o);
                this.handleConsoleError(c)
            }
        }
    }
    async handleConsoleError(a) {
        try {
            const r = await Xa(a);
            this.sendError(r)
        } catch (r) {
            console.warn("Failed to map console error stack:", r)
        }
    }
    reportError(a) {
        this.handleReactError(a)
    }
    async handleReactError(a) {
        try {
            const r = await Xa(a);
            this.sendError(r)
        } catch (r) {
            console.warn("Failed to map React error stack:", r)
        }
    }
    async sendError(a) {
        if (!a) {
            console.warn("error is too many");
            return
        }
        if (a.sourceContext.length !== 0)
            try {
                await this.client.post("runtime-error", a)
            } catch (r) {
                console.warn("Failed to send error to parent:", r)
            }
    }
    destroy() {
        console.error = this.originalConsoleError,
        this.client.destroy()
    }
}
function Xy() {
    const u = new Qy;
    return window.runtimeErrorCollector = u,
    u
}
class Zy {
    _client;
    constructor() {
        this._client = new Wa(window.parent),
        this._domContentLoadedListener()
    }
    _domContentLoadedListener() {
        const a = () => {
            console.log("DOMContentLoaded"),
            this._client.post("DOMContentLoaded"),
            document.removeEventListener("DOMContentLoaded", a)
        }
        ;
        document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : (console.log("DOMContentLoaded"),
        this._client.post("DOMContentLoaded"))
    }
}
function Ky() {
    return new Zy
}
const Lo = u => {
    const a = "/preview/a44ad4e6-8eb8-453f-a2a7-a049908d3cfa/6415304";
    return u.startsWith(a) ? u.replaceAll(a, "") || "/" : u || "/"
}
  , ky = "modulepreload"
  , Jy = function(u) {
    return "/preview/a44ad4e6-8eb8-453f-a2a7-a049908d3cfa/6415304/" + u
}
  , rm = {}
  , cg = function(a, r, o) {
    let c = Promise.resolve();
    if (r && r.length > 0) {
        let p = function(x) {
            return Promise.all(x.map(v => Promise.resolve(v).then(S => ({
                status: "fulfilled",
                value: S
            }), S => ({
                status: "rejected",
                reason: S
            }))))
        };
        var d = p;
        document.getElementsByTagName("link");
        const m = document.querySelector("meta[property=csp-nonce]")
          , g = m?.nonce || m?.getAttribute("nonce");
        c = p(r.map(x => {
            if (x = Jy(x),
            x in rm)
                return;
            rm[x] = !0;
            const v = x.endsWith(".css")
              , S = v ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${x}"]${S}`))
                return;
            const b = document.createElement("link");
            if (b.rel = v ? "stylesheet" : ky,
            v || (b.as = "script"),
            b.crossOrigin = "",
            b.href = x,
            g && b.setAttribute("nonce", g),
            document.head.appendChild(b),
            v)
                return new Promise( (E, O) => {
                    b.addEventListener("load", E),
                    b.addEventListener("error", () => O(new Error(`Unable to preload CSS for ${x}`)))
                }
                )
        }
        ))
    }
    function f(m) {
        const g = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (g.payload = m,
        window.dispatchEvent(g),
        !g.defaultPrevented)
            throw m
    }
    return c.then(m => {
        for (const g of m || [])
            g.status === "rejected" && f(g.reason);
        return a().catch(f)
    }
    )
};
async function $y() {
    await await cg( () => Promise.resolve().then( () => lb), []).then(a => a.navigatePromise).catch(a => (console.error(a),
    Promise.resolve( () => {}
    ))),
    window.REACT_APP_ROUTER = {
        push: (a, r) => {
            window.REACT_APP_NAVIGATE(a, r)
        }
        ,
        replace: (a, r, o) => {
            window.REACT_APP_NAVIGATE(a, {
                replace: !0,
                ...o
            })
        }
        ,
        forward: () => {
            window.REACT_APP_NAVIGATE(1)
        }
        ,
        back: () => {
            window.REACT_APP_NAVIGATE(-1)
        }
        ,
        refresh: () => {
            window.REACT_APP_NAVIGATE(0)
        }
        ,
        prefetch: (a, r) => {
            window.REACT_APP_NAVIGATE(a, r)
        }
    }
}
const fg = new Promise(u => {
    $y().then( () => {
        u(window.REACT_APP_ROUTER)
    }
    )
}
)
  , Uo = () => window.REACT_APP_ROUTER
  , dg = new Wa(window.parent)
  , No = async (u, a) => {
    await dg.post("routeWillChange", {
        next: Lo(u)
    }, a)
}
;
function Fy(u) {
    const a = document.querySelector(u);
    a && a.scrollIntoView({
        behavior: "smooth"
    })
}
function Wy() {
    const u = window.open;
    return window.open = function(a, r, o) {
        return a && typeof a == "string" && a.startsWith("#") ? (Fy(a),
        null) : (u(a, "_blank", o),
        null)
    }
    ,
    () => {
        window.open = u
    }
}
function Iy() {
    const u = async a => {
        const o = a.target.closest("a");
        if (!o || o.tagName !== "A")
            return;
        const c = o.getAttribute("href");
        if (c && !["#", "javascript:void(0)", ""].includes(c) && !c.startsWith("#")) {
            if (a.preventDefault(),
            c.startsWith("/")) {
                const f = Uo();
                await No(c, {
                    timeout: 500
                });
                const d = Lo(c);
                f.push(d);
                return
            }
            window.open(o.href, "_blank")
        }
    }
    ;
    return window.addEventListener("click", u, !0),
    () => {
        window.removeEventListener("click", u, !0)
    }
}
const sm = u => u.startsWith("http://") || u.startsWith("https://");
function Py() {
    const u = () => {
        const a = Uo()
          , r = a.push;
        a.push = async function(c, f, d) {
            return sm(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await No(c, {
                timeout: 500
            }),
            r.call(this, c, f, d))
        }
        ;
        const o = a.replace;
        a.replace = async function(c, f, d) {
            return sm(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await No(c, {
                timeout: 500
            }),
            o.call(this, c, f, d))
        }
    }
    ;
    return window.addEventListener("load", u),
    () => {
        window.removeEventListener("load", u)
    }
}
async function ev() {
    await fg;
    const u = Wy()
      , a = Iy()
      , r = Py();
    return () => {
        dg.destroy(),
        u(),
        a(),
        r()
    }
}
async function tv() {
    const u = await cg( () => Promise.resolve().then( () => tb), void 0).then(f => f.default).catch(f => []);
    let a = []
      , r = 0;
    function o(f, d) {
        const {path: m="", children: g, index: p} = f;
        r++;
        const x = p === !0 || m === ""
          , v = m && m[0] === "/"
          , S = x ? d.path : `${d.path}/${m}`
          , b = v && !x ? m : S
          , E = {
            id: r,
            parentId: d.id,
            path: "/" + b.split("/").filter(Boolean).join("/")
        };
        /\*/.test(E.path) || a.push(E),
        g && g.forEach(O => o(O, E))
    }
    u.forEach(f => o(f, {
        id: 0,
        path: ""
    }));
    const c = new Set;
    return a = a.filter(f => c.has(f.path) ? !1 : (c.add(f.path),
    !0)),
    a
}
async function nv() {
    const u = new Wa(window.parent)
      , a = await tv();
    window.REACT_APP_ROUTES = a,
    u.post("routes", {
        routes: a
    }),
    u.on("getRouteInfo", async v => a),
    await fg,
    u.on("routeAction", async v => {
        const S = Uo()
          , {action: b, route: E} = v;
        switch (b) {
        case "goForward":
            S.forward();
            break;
        case "goBack":
            S.back();
            break;
        case "refresh":
            S.refresh();
            break;
        case "goTo":
            E && S.push(E);
            break;
        default:
            console.warn("Unknown action:", b)
        }
    }
    );
    function r() {
        const v = window.history.state?.index ?? 0
          , S = window.history.length > v + 1
          , b = v > 0
          , E = window.location.pathname;
        u.post("updateNavigationState", {
            canGoForward: S,
            canGoBack: b,
            currentRoute: Lo(E)
        })
    }
    function o() {
        const v = new MutationObserver(b => {
            b.forEach(E => {
                (E.type === "childList" || E.type === "characterData") && u.post("titleChanged", {
                    title: document.title
                })
            }
            )
        }
        )
          , S = document.querySelector("title");
        return u.post("titleChanged", {
            title: document.title
        }),
        S && v.observe(S, {
            childList: !0,
            characterData: !0,
            subtree: !0
        }),
        v
    }
    let c = o();
    function f() {
        c.disconnect(),
        setTimeout( () => {
            c = o()
        }
        , 100)
    }
    const d = window.history.pushState
      , m = window.history.replaceState
      , g = window.history.go
      , p = window.history.back
      , x = window.history.forward;
    return window.history.pushState = function(v, S, b) {
        d.apply(this, arguments),
        r(),
        f()
    }
    ,
    window.history.replaceState = function(v, S, b) {
        m.apply(this, arguments),
        r(),
        f()
    }
    ,
    window.history.go = function(v) {
        g.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    window.history.back = function() {
        p.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    window.history.forward = function() {
        x.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    {
        destroy: () => {
            u.destroy(),
            c.disconnect()
        }
    }
}
var mo = {
    exports: {}
}
  , ie = {};
var om;
function lv() {
    if (om)
        return ie;
    om = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.portal")
      , r = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , f = Symbol.for("react.consumer")
      , d = Symbol.for("react.context")
      , m = Symbol.for("react.forward_ref")
      , g = Symbol.for("react.suspense")
      , p = Symbol.for("react.memo")
      , x = Symbol.for("react.lazy")
      , v = Symbol.for("react.activity")
      , S = Symbol.iterator;
    function b(A) {
        return A === null || typeof A != "object" ? null : (A = S && A[S] || A["@@iterator"],
        typeof A == "function" ? A : null)
    }
    var E = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , O = Object.assign
      , w = {};
    function j(A, q, K) {
        this.props = A,
        this.context = q,
        this.refs = w,
        this.updater = K || E
    }
    j.prototype.isReactComponent = {},
    j.prototype.setState = function(A, q) {
        if (typeof A != "object" && typeof A != "function" && A != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, q, "setState")
    }
    ,
    j.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    }
    ;
    function U() {}
    U.prototype = j.prototype;
    function V(A, q, K) {
        this.props = A,
        this.context = q,
        this.refs = w,
        this.updater = K || E
    }
    var J = V.prototype = new U;
    J.constructor = V,
    O(J, j.prototype),
    J.isPureReactComponent = !0;
    var W = Array.isArray;
    function oe() {}
    var I = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , pe = Object.prototype.hasOwnProperty;
    function Ee(A, q, K) {
        var $ = K.ref;
        return {
            $$typeof: u,
            type: A,
            key: q,
            ref: $ !== void 0 ? $ : null,
            props: K
        }
    }
    function Q(A, q) {
        return Ee(A.type, q, A.props)
    }
    function Z(A) {
        return typeof A == "object" && A !== null && A.$$typeof === u
    }
    function k(A) {
        var q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(K) {
            return q[K]
        })
    }
    var le = /\/+/g;
    function ce(A, q) {
        return typeof A == "object" && A !== null && A.key != null ? k("" + A.key) : q.toString(36)
    }
    function we(A) {
        switch (A.status) {
        case "fulfilled":
            return A.value;
        case "rejected":
            throw A.reason;
        default:
            switch (typeof A.status == "string" ? A.then(oe, oe) : (A.status = "pending",
            A.then(function(q) {
                A.status === "pending" && (A.status = "fulfilled",
                A.value = q)
            }, function(q) {
                A.status === "pending" && (A.status = "rejected",
                A.reason = q)
            })),
            A.status) {
            case "fulfilled":
                return A.value;
            case "rejected":
                throw A.reason
            }
        }
        throw A
    }
    function L(A, q, K, $, ue) {
        var fe = typeof A;
        (fe === "undefined" || fe === "boolean") && (A = null);
        var Ce = !1;
        if (A === null)
            Ce = !0;
        else
            switch (fe) {
            case "bigint":
            case "string":
            case "number":
                Ce = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                case u:
                case a:
                    Ce = !0;
                    break;
                case x:
                    return Ce = A._init,
                    L(Ce(A._payload), q, K, $, ue)
                }
            }
        if (Ce)
            return ue = ue(A),
            Ce = $ === "" ? "." + ce(A, 0) : $,
            W(ue) ? (K = "",
            Ce != null && (K = Ce.replace(le, "$&/") + "/"),
            L(ue, q, K, "", function(Zl) {
                return Zl
            })) : ue != null && (Z(ue) && (ue = Q(ue, K + (ue.key == null || A && A.key === ue.key ? "" : ("" + ue.key).replace(le, "$&/") + "/") + Ce)),
            q.push(ue)),
            1;
        Ce = 0;
        var nt = $ === "" ? "." : $ + ":";
        if (W(A))
            for (var Be = 0; Be < A.length; Be++)
                $ = A[Be],
                fe = nt + ce($, Be),
                Ce += L($, q, K, fe, ue);
        else if (Be = b(A),
        typeof Be == "function")
            for (A = Be.call(A),
            Be = 0; !($ = A.next()).done; )
                $ = $.value,
                fe = nt + ce($, Be++),
                Ce += L($, q, K, fe, ue);
        else if (fe === "object") {
            if (typeof A.then == "function")
                return L(we(A), q, K, $, ue);
            throw q = String(A),
            Error("Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return Ce
    }
    function X(A, q, K) {
        if (A == null)
            return A;
        var $ = []
          , ue = 0;
        return L(A, $, "", "", function(fe) {
            return q.call(K, fe, ue++)
        }),
        $
    }
    function te(A) {
        if (A._status === -1) {
            var q = A._result;
            q = q(),
            q.then(function(K) {
                (A._status === 0 || A._status === -1) && (A._status = 1,
                A._result = K)
            }, function(K) {
                (A._status === 0 || A._status === -1) && (A._status = 2,
                A._result = K)
            }),
            A._status === -1 && (A._status = 0,
            A._result = q)
        }
        if (A._status === 1)
            return A._result.default;
        throw A._result
    }
    var ve = typeof reportError == "function" ? reportError : function(A) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var q = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
                error: A
            });
            if (!window.dispatchEvent(q))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", A);
            return
        }
        console.error(A)
    }
      , _e = {
        map: X,
        forEach: function(A, q, K) {
            X(A, function() {
                q.apply(this, arguments)
            }, K)
        },
        count: function(A) {
            var q = 0;
            return X(A, function() {
                q++
            }),
            q
        },
        toArray: function(A) {
            return X(A, function(q) {
                return q
            }) || []
        },
        only: function(A) {
            if (!Z(A))
                throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    };
    return ie.Activity = v,
    ie.Children = _e,
    ie.Component = j,
    ie.Fragment = r,
    ie.Profiler = c,
    ie.PureComponent = V,
    ie.StrictMode = o,
    ie.Suspense = g,
    ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I,
    ie.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(A) {
            return I.H.useMemoCache(A)
        }
    },
    ie.cache = function(A) {
        return function() {
            return A.apply(null, arguments)
        }
    }
    ,
    ie.cacheSignal = function() {
        return null
    }
    ,
    ie.cloneElement = function(A, q, K) {
        if (A == null)
            throw Error("The argument must be a React element, but you passed " + A + ".");
        var $ = O({}, A.props)
          , ue = A.key;
        if (q != null)
            for (fe in q.key !== void 0 && (ue = "" + q.key),
            q)
                !pe.call(q, fe) || fe === "key" || fe === "__self" || fe === "__source" || fe === "ref" && q.ref === void 0 || ($[fe] = q[fe]);
        var fe = arguments.length - 2;
        if (fe === 1)
            $.children = K;
        else if (1 < fe) {
            for (var Ce = Array(fe), nt = 0; nt < fe; nt++)
                Ce[nt] = arguments[nt + 2];
            $.children = Ce
        }
        return Ee(A.type, ue, $)
    }
    ,
    ie.createContext = function(A) {
        return A = {
            $$typeof: d,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        A.Provider = A,
        A.Consumer = {
            $$typeof: f,
            _context: A
        },
        A
    }
    ,
    ie.createElement = function(A, q, K) {
        var $, ue = {}, fe = null;
        if (q != null)
            for ($ in q.key !== void 0 && (fe = "" + q.key),
            q)
                pe.call(q, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ue[$] = q[$]);
        var Ce = arguments.length - 2;
        if (Ce === 1)
            ue.children = K;
        else if (1 < Ce) {
            for (var nt = Array(Ce), Be = 0; Be < Ce; Be++)
                nt[Be] = arguments[Be + 2];
            ue.children = nt
        }
        if (A && A.defaultProps)
            for ($ in Ce = A.defaultProps,
            Ce)
                ue[$] === void 0 && (ue[$] = Ce[$]);
        return Ee(A, fe, ue)
    }
    ,
    ie.createRef = function() {
        return {
            current: null
        }
    }
    ,
    ie.forwardRef = function(A) {
        return {
            $$typeof: m,
            render: A
        }
    }
    ,
    ie.isValidElement = Z,
    ie.lazy = function(A) {
        return {
            $$typeof: x,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: te
        }
    }
    ,
    ie.memo = function(A, q) {
        return {
            $$typeof: p,
            type: A,
            compare: q === void 0 ? null : q
        }
    }
    ,
    ie.startTransition = function(A) {
        var q = I.T
          , K = {};
        I.T = K;
        try {
            var $ = A()
              , ue = I.S;
            ue !== null && ue(K, $),
            typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(oe, ve)
        } catch (fe) {
            ve(fe)
        } finally {
            q !== null && K.types !== null && (q.types = K.types),
            I.T = q
        }
    }
    ,
    ie.unstable_useCacheRefresh = function() {
        return I.H.useCacheRefresh()
    }
    ,
    ie.use = function(A) {
        return I.H.use(A)
    }
    ,
    ie.useActionState = function(A, q, K) {
        return I.H.useActionState(A, q, K)
    }
    ,
    ie.useCallback = function(A, q) {
        return I.H.useCallback(A, q)
    }
    ,
    ie.useContext = function(A) {
        return I.H.useContext(A)
    }
    ,
    ie.useDebugValue = function() {}
    ,
    ie.useDeferredValue = function(A, q) {
        return I.H.useDeferredValue(A, q)
    }
    ,
    ie.useEffect = function(A, q) {
        return I.H.useEffect(A, q)
    }
    ,
    ie.useEffectEvent = function(A) {
        return I.H.useEffectEvent(A)
    }
    ,
    ie.useId = function() {
        return I.H.useId()
    }
    ,
    ie.useImperativeHandle = function(A, q, K) {
        return I.H.useImperativeHandle(A, q, K)
    }
    ,
    ie.useInsertionEffect = function(A, q) {
        return I.H.useInsertionEffect(A, q)
    }
    ,
    ie.useLayoutEffect = function(A, q) {
        return I.H.useLayoutEffect(A, q)
    }
    ,
    ie.useMemo = function(A, q) {
        return I.H.useMemo(A, q)
    }
    ,
    ie.useOptimistic = function(A, q) {
        return I.H.useOptimistic(A, q)
    }
    ,
    ie.useReducer = function(A, q, K) {
        return I.H.useReducer(A, q, K)
    }
    ,
    ie.useRef = function(A) {
        return I.H.useRef(A)
    }
    ,
    ie.useState = function(A) {
        return I.H.useState(A)
    }
    ,
    ie.useSyncExternalStore = function(A, q, K) {
        return I.H.useSyncExternalStore(A, q, K)
    }
    ,
    ie.useTransition = function() {
        return I.H.useTransition()
    }
    ,
    ie.version = "19.2.4",
    ie
}
var cm;
function Bo() {
    return cm || (cm = 1,
    mo.exports = lv()),
    mo.exports
}
var H = Bo();
const fm = vy(H);
var go = {
    exports: {}
}
  , Ga = {};
var dm;
function av() {
    if (dm)
        return Ga;
    dm = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.fragment");
    function r(o, c, f) {
        var d = null;
        if (f !== void 0 && (d = "" + f),
        c.key !== void 0 && (d = "" + c.key),
        "key"in c) {
            f = {};
            for (var m in c)
                m !== "key" && (f[m] = c[m])
        } else
            f = c;
        return c = f.ref,
        {
            $$typeof: u,
            type: o,
            key: d,
            ref: c !== void 0 ? c : null,
            props: f
        }
    }
    return Ga.Fragment = a,
    Ga.jsx = r,
    Ga.jsxs = r,
    Ga
}
var hm;
function iv() {
    return hm || (hm = 1,
    go.exports = av()),
    go.exports
}
var C = iv()
  , po = {
    exports: {}
}
  , Su = {};
var mm;
function uv() {
    if (mm)
        return Su;
    mm = 1;
    var u = Symbol.for("react.fragment");
    return Su.Fragment = u,
    Su.jsxDEV = void 0,
    Su
}
var gm;
function rv() {
    return gm || (gm = 1,
    po.exports = uv()),
    po.exports
}
var pm = rv();
class hg {
    static getFiberFromDOMNode(a) {
        if (!a)
            return null;
        const r = Object.keys(a).find(o => o.startsWith("__reactFiber$") || o.startsWith("__reactInternalInstance$"));
        return r ? a[r] : null
    }
}
const mg = new WeakMap
  , gg = new WeakMap
  , ym = new WeakMap
  , yo = new WeakMap
  , vm = new WeakMap
  , xm = new WeakMap
  , vo = (u, a) => {
    try {
        gg.set(u, a);
        const r = hg.getFiberFromDOMNode(u);
        r && mg.set(r, a)
    } catch {}
}
  , Eu = (u, a) => {
    if (!u)
        return r => {
            r instanceof HTMLElement && vo(r, a)
        }
        ;
    if (typeof u == "function") {
        let r = yo.get(u);
        r || (r = [],
        yo.set(u, r)),
        r.push(a);
        let o = ym.get(u);
        return o || (o = c => {
            if (c instanceof HTMLElement) {
                const f = yo.get(u);
                if (f && f.length > 0) {
                    const d = f.shift();
                    vo(c, d)
                }
            }
            u(c)
        }
        ,
        ym.set(u, o)),
        o
    }
    if (u && typeof u == "object" && "current"in u) {
        xm.set(u, a);
        let r = vm.get(u);
        return r || (r = o => {
            if (o instanceof HTMLElement) {
                const c = xm.get(u);
                c && vo(o, c)
            }
            u.current = o
        }
        ,
        vm.set(u, r)),
        r
    }
}
;
function sv() {
    const u = fm.createElement
      , a = C.jsx
      , r = C.jsxs
      , o = pm.jsxDEV
      , c = () => {
        const d = new Error;
        return () => d
    }
      , f = d => typeof d == "string";
    fm.createElement = function(d, m, ...g) {
        if (!f(d) && typeof d != "function")
            return u(d, m, ...g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        u(d, x, ...g)
    }
    ,
    C.jsx = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return a(d, m, g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        a(d, x, g)
    }
    ,
    C.jsxs = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return r(d, m, g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        r(d, x, g)
    }
    ,
    o && (pm.jsxDEV = function(d, m, g, p, x, v) {
        if (!f(d) && typeof d != "function")
            return o(d, m, g, p, x, v);
        const S = c()
          , b = m ? {
            ...m
        } : {}
          , E = Eu(b.ref, S);
        return E && (b.ref = E),
        o(d, b, g, p, x, v)
    }
    )
}
function ov(u) {
    const a = document.querySelector(u);
    if (!a)
        return null;
    const r = a.tagName.toLowerCase()
      , o = gg.get(a);
    if (o)
        return {
            element: a,
            tagName: r,
            debugError: o()
        };
    const c = hg.getFiberFromDOMNode(a);
    if (c) {
        const f = mg.get(c);
        if (f)
            return {
                element: a,
                tagName: r,
                debugError: f()
            }
    }
    return null
}
sv();
function cv() {
    const u = new WeakMap
      , a = new Wa(window.parent);
    return a.on("get-element-source", async ({selector: r}) => {
        const o = ov(r);
        if (!o)
            return null;
        const {element: c, tagName: f, debugError: d} = o;
        if (u.has(c))
            return u.get(c);
        const m = await Xa(d, 10, f);
        if (!m)
            return null;
        const p = {
            ...m.sourceContext.filter(x => !x.file.includes("node_modules"))[0],
            domInfo: {
                tagName: c.tagName,
                textContent: c.textContent.slice(0, 300)
            }
        };
        return u.set(c, p),
        p
    }
    ),
    () => {
        a.destroy()
    }
}
const fv = !0;
console.log("Is preview build:", fv);
async function dv() {
    Xy(),
    ev(),
    Ky(),
    nv(),
    cv()
}
dv();
const hv = "phc_V7JMHB0fVJGRu8UHyrsj6pSL1BS76P5zD8qCi7lrTTV"
  , Je = {
    colors: {
        text: "#5D5D5D",
        white: "#FFFFFF",
        border: "rgba(0, 10, 36, 0.08)"
    },
    font: {
        family: '"Geist"',
        weight: "600",
        size: {
            normal: "14px",
            button: "18px"
        },
        lineHeight: "20px"
    },
    button: {
        gradient: "linear-gradient(180deg, #A797FF 0%, #7057FF 100%)"
    },
    shadow: "0px 8px 12px 0px rgba(9, 10, 20, 0.06)",
    zIndex: `${Number.MAX_SAFE_INTEGER}`
}
  , bm = {
    close: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D303D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>')}`,
    generate: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.87 4.94c.227-.71 1.21-.723 1.456-.02l1.177 3.378 3.101 1.013c.708.231.714 1.216.01 1.455l-3.183 1.082-1.105 3.17c-.245.704-1.23.69-1.455-.02l-.989-3.107-3.367-1.203c-.702-.25-.68-1.234.04-1.455l3.282-1.016 1.043-3.277Z" fill="#FFF"/><path fill-rule="evenodd" d="M12.238 1.3c.167-.667 1.1-.667 1.266 0l.388 1.551 1.55.388c.666.166.667 1.1 0 1.266l-1.55.388-.388 1.55c-.167.666-1.1.667-1.266 0l-.388-1.55-1.55-.388c-.667-.166-.667-1.1 0-1.266l1.55-.388.388-1.551Z" fill="#FFF"/></svg>')}`
}
  , Sm = {
    en: {
        prefix: "This Website is Made with",
        suffix: ". You can also get one like this in minutes",
        button: "Get one for FREE"
    },
    zh: {
        prefix: "本网站来自",
        suffix: "你也可以在几分钟内拥有同样的页面",
        button: "立即免费拥有"
    }
}
  , mv = () => navigator.language?.toLowerCase().startsWith("zh") ?? !1
  , xo = () => mv() ? Sm.zh : Sm.en
  , gv = () => window.innerWidth > 768 && !("ontouchstart"in window)
  , pv = () => {
    const u = window.location.hostname;
//     return ["readdy.ai", "dev.readdy.ai", "localhost"].some(r => u === r || u.endsWith(`.${r}`))
// }
;
function yv() {
    if (window.posthog)
        return;
    const u = document.createElement("script");
    u.src = Za.posthogCDN,
    u.async = !0,
    u.onload = () => {
        window.posthog?.init(hv, {
            api_host: "https://us.i.posthog.com",
            autocapture: !1,
            capture_pageview: !1,
            capture_pageleave: !1,
            disable_session_recording: !0,
            disable_scroll_properties: !0,
            capture_performance: {
                web_vitals: !1
            },
            rageclick: !1,
            loaded: function(a) {
                a.sessionRecording && a.sessionRecording.stopRecording()
            }
        })
    }
    ,
    document.head.appendChild(u)
}
function Em(u, a) {
    window.posthog?.capture(u, {
        ...a,
        version: 2
    })
}
function Gt(u, a) {
    Object.assign(u.style, a)
}
function bo(u, a="0") {
    Gt(u, {
        color: Je.colors.text,
        fontFamily: Je.font.family,
        fontSize: Je.font.size.normal,
        lineHeight: Je.font.lineHeight,
        fontWeight: Je.font.weight,
        whiteSpace: "nowrap",
        marginRight: a
    })
}
function _u(u, a="row") {
    Gt(u, {
        display: "flex",
        flexDirection: a,
        alignItems: "center",
        justifyContent: "center"
    })
}
// function vv() {
//     if (pv())
//         return;
//     const u = "https://readdy.ai/api/public/user/is_free"
//       , a = "a44ad4e6-8eb8-453f-a2a7-a049908d3cfa";
//     async function r(b) {
//         try {
//             return !(await (await fetch(`${u}?projectId=${b}`, {
//                 method: "GET",
//                 headers: {
//                     "Content-Type": "application/json"
//                 }
//             })).json()).data.is_free
//         } catch {
//             return !0
//         }
//     }
    // function o() {
    //     document.querySelector('link[rel="icon"]')?.remove();
    //     const b = document.createElement("link");
    //     b.type = "image/png",
    //     b.rel = "icon",
    //     b.href = Za.readdyLogo,
    //     document.head.appendChild(b);
    //     const E = document.createElement("link");
    //     E.rel = "stylesheet",
    //     E.href = Za.fontStylesheet,
    //     document.head.appendChild(E)
    // }
    // function c(b) {
    //     Em(b),
    //     window.open(Za.readdyLink, "_blank")
    // }
    function f() {
        const b = document.createElement("div");
        b.id = "close-button",
        Gt(b, {
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: "32px",
            height: "32px",
            backgroundColor: Je.colors.white,
            borderRadius: "50%",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: Je.colors.border,
            cursor: "pointer",
            boxShadow: Je.shadow
        }),
        _u(b);
        const E = document.createElement("img");
        return E.src = bm.close,
        Gt(E, {
            width: "24px",
            height: "24px"
        }),
        b.appendChild(E),
        b.addEventListener("click", O => {
            O.stopPropagation(),
            Em("watermark_close_button_click"),
            document.getElementById("watermark")?.remove()
        }
        ),
        b
    }
    function d(b) {
        const E = document.createElement("div");
        E.id = "generate-button",
        Gt(E, {
            padding: b ? "8px 16px" : "10px 20px",
            background: Je.button.gradient,
            borderRadius: "999px",
            border: "none",
            gap: "6px",
            cursor: "pointer",
            marginLeft: b ? "12px" : "0",
            whiteSpace: "nowrap",
            width: b ? "auto" : "100%"
        }),
        _u(E);
        const O = document.createElement("img");
        O.src = bm.generate,
        Gt(O, {
            width: "16px",
            height: "16px",
            flexShrink: "0"
        });
        const w = document.createElement("span");
        return w.textContent = xo().button,
        Gt(w, {
            color: Je.colors.white,
            fontFamily: Je.font.family,
            fontSize: Je.font.size.button,
            fontWeight: Je.font.weight,
            lineHeight: Je.font.lineHeight
        }),
        E.append(O, w),
        E.addEventListener("click", j => {
            j.stopPropagation(),
            c("watermark_create_button_click")
        }
        ),
        E
    }
    function m() {
        const b = document.createElement("img");
        return b.src = Za.watermarkLogo,
        Gt(b, {
            width: "92px",
            height: "auto",
            paddingLeft: "8px",
            flexShrink: "0"
        }),
        b
    }
    function g(b) {
        const E = xo()
          , O = document.createElement("div");
        O.textContent = E.prefix,
        bo(O);
        const w = m()
          , j = document.createElement("div");
        j.textContent = E.suffix,
        bo(j, "12px"),
        b.append(O, w, j, d(!0))
    }
    function p(b, E) {
        const O = document.createElement("div");
        return O.textContent = b,
        bo(O),
        E && Gt(O, E),
        O
    }
    function x(b) {
        const {prefix: E, suffix: O} = xo()
          , [w,j] = O.startsWith(".") ? [".", O.slice(1).trim()] : ["", O]
          , U = document.createElement("div");
        _u(U),
        U.style.marginBottom = "4px",
        U.append(p(E, {
            marginRight: "6px"
        }), m(), ...w ? [p(w)] : []),
        b.append(U, p(j, {
            textAlign: "center",
            marginBottom: "12px"
        }), d(!1))
    }
    function v() {
        const b = gv()
          , E = document.createElement("div");
        return E.id = "watermark",
        Gt(E, {
            zIndex: Je.zIndex,
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: b ? "fit-content" : "calc(100% - 32px)",
            maxWidth: b ? "none" : "100%",
            backgroundColor: Je.colors.white,
            borderStyle: "solid",
            borderWidth: "1px",
            borderRadius: b ? "999px" : "36px",
            borderColor: Je.colors.border,
            padding: b ? "12px 20px" : "16px",
            boxShadow: Je.shadow,
            cursor: "pointer"
        }),
        _u(E, b ? "row" : "column"),
        E.appendChild(f()),
        b ? g(E) : x(E),
        E.addEventListener("click", O => {
            O.target.closest("#generate-button, #close-button") || c("watermark_create_button_click")
        }
        ),
        E
    }
    function S(b) {
        const E = document.getElementById("watermark");
        !E && !b ? (document.body.appendChild(v()),
        o(),
        yv()) : b && E && E.remove()
    }
    r(a).then(S)
}
vv();
const ae = u => typeof u == "string"
  , Ya = () => {
    let u, a;
    const r = new Promise( (o, c) => {
        u = o,
        a = c
    }
    );
    return r.resolve = u,
    r.reject = a,
    r
}
  , _m = u => u == null ? "" : "" + u
  , xv = (u, a, r) => {
    u.forEach(o => {
        a[o] && (r[o] = a[o])
    }
    )
}
  , bv = /###/g
  , Cm = u => u && u.indexOf("###") > -1 ? u.replace(bv, ".") : u
  , wm = u => !u || ae(u)
  , ka = (u, a, r) => {
    const o = ae(a) ? a.split(".") : a;
    let c = 0;
    for (; c < o.length - 1; ) {
        if (wm(u))
            return {};
        const f = Cm(o[c]);
        !u[f] && r && (u[f] = new r),
        Object.prototype.hasOwnProperty.call(u, f) ? u = u[f] : u = {},
        ++c
    }
    return wm(u) ? {} : {
        obj: u,
        k: Cm(o[c])
    }
}
  , Am = (u, a, r) => {
    const {obj: o, k: c} = ka(u, a, Object);
    if (o !== void 0 || a.length === 1) {
        o[c] = r;
        return
    }
    let f = a[a.length - 1]
      , d = a.slice(0, a.length - 1)
      , m = ka(u, d, Object);
    for (; m.obj === void 0 && d.length; )
        f = `${d[d.length - 1]}.${f}`,
        d = d.slice(0, d.length - 1),
        m = ka(u, d, Object),
        m?.obj && typeof m.obj[`${m.k}.${f}`] < "u" && (m.obj = void 0);
    m.obj[`${m.k}.${f}`] = r
}
  , Sv = (u, a, r, o) => {
    const {obj: c, k: f} = ka(u, a, Object);
    c[f] = c[f] || [],
    c[f].push(r)
}
  , Ru = (u, a) => {
    const {obj: r, k: o} = ka(u, a);
    if (r && Object.prototype.hasOwnProperty.call(r, o))
        return r[o]
}
  , Ev = (u, a, r) => {
    const o = Ru(u, r);
    return o !== void 0 ? o : Ru(a, r)
}
  , pg = (u, a, r) => {
    for (const o in a)
        o !== "__proto__" && o !== "constructor" && (o in u ? ae(u[o]) || u[o]instanceof String || ae(a[o]) || a[o]instanceof String ? r && (u[o] = a[o]) : pg(u[o], a[o], r) : u[o] = a[o]);
    return u
}
  , Gl = u => u.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var _v = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};
const Cv = u => ae(u) ? u.replace(/[&<>"'\/]/g, a => _v[a]) : u;
class wv {
    constructor(a) {
        this.capacity = a,
        this.regExpMap = new Map,
        this.regExpQueue = []
    }
    getRegExp(a) {
        const r = this.regExpMap.get(a);
        if (r !== void 0)
            return r;
        const o = new RegExp(a);
        return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()),
        this.regExpMap.set(a, o),
        this.regExpQueue.push(a),
        o
    }
}
const Av = [" ", ",", "?", "!", ";"]
  , Tv = new wv(20)
  , Ov = (u, a, r) => {
    a = a || "",
    r = r || "";
    const o = Av.filter(d => a.indexOf(d) < 0 && r.indexOf(d) < 0);
    if (o.length === 0)
        return !0;
    const c = Tv.getRegExp(`(${o.map(d => d === "?" ? "\\?" : d).join("|")})`);
    let f = !c.test(u);
    if (!f) {
        const d = u.indexOf(r);
        d > 0 && !c.test(u.substring(0, d)) && (f = !0)
    }
    return f
}
  , Mo = (u, a, r=".") => {
    if (!u)
        return;
    if (u[a])
        return Object.prototype.hasOwnProperty.call(u, a) ? u[a] : void 0;
    const o = a.split(r);
    let c = u;
    for (let f = 0; f < o.length; ) {
        if (!c || typeof c != "object")
            return;
        let d, m = "";
        for (let g = f; g < o.length; ++g)
            if (g !== f && (m += r),
            m += o[g],
            d = c[m],
            d !== void 0) {
                if (["string", "number", "boolean"].indexOf(typeof d) > -1 && g < o.length - 1)
                    continue;
                f += g - f + 1;
                break
            }
        c = d
    }
    return c
}
  , Ja = u => u?.replace("_", "-")
  , Rv = {
    type: "logger",
    log(u) {
        this.output("log", u)
    },
    warn(u) {
        this.output("warn", u)
    },
    error(u) {
        this.output("error", u)
    },
    output(u, a) {
        console?.[u]?.apply?.(console, a)
    }
};
class Nu {
    constructor(a, r={}) {
        this.init(a, r)
    }
    init(a, r={}) {
        this.prefix = r.prefix || "i18next:",
        this.logger = a || Rv,
        this.options = r,
        this.debug = r.debug
    }
    log(...a) {
        return this.forward(a, "log", "", !0)
    }
    warn(...a) {
        return this.forward(a, "warn", "", !0)
    }
    error(...a) {
        return this.forward(a, "error", "")
    }
    deprecate(...a) {
        return this.forward(a, "warn", "WARNING DEPRECATED: ", !0)
    }
    forward(a, r, o, c) {
        return c && !this.debug ? null : (ae(a[0]) && (a[0] = `${o}${this.prefix} ${a[0]}`),
        this.logger[r](a))
    }
    create(a) {
        return new Nu(this.logger,{
            prefix: `${this.prefix}:${a}:`,
            ...this.options
        })
    }
    clone(a) {
        return a = a || this.options,
        a.prefix = a.prefix || this.prefix,
        new Nu(this.logger,a)
    }
}
var Yt = new Nu;
class zu {
    constructor() {
        this.observers = {}
    }
    on(a, r) {
        return a.split(" ").forEach(o => {
            this.observers[o] || (this.observers[o] = new Map);
            const c = this.observers[o].get(r) || 0;
            this.observers[o].set(r, c + 1)
        }
        ),
        this
    }
    off(a, r) {
        if (this.observers[a]) {
            if (!r) {
                delete this.observers[a];
                return
            }
            this.observers[a].delete(r)
        }
    }
    emit(a, ...r) {
        this.observers[a] && Array.from(this.observers[a].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c(...r)
        }
        ),
        this.observers["*"] && Array.from(this.observers["*"].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c.apply(c, [a, ...r])
        }
        )
    }
}
class Tm extends zu {
    constructor(a, r={
        ns: ["translation"],
        defaultNS: "translation"
    }) {
        super(),
        this.data = a || {},
        this.options = r,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
    }
    addNamespaces(a) {
        this.options.ns.indexOf(a) < 0 && this.options.ns.push(a)
    }
    removeNamespaces(a) {
        const r = this.options.ns.indexOf(a);
        r > -1 && this.options.ns.splice(r, 1)
    }
    getResource(a, r, o, c={}) {
        const f = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , d = c.ignoreJSONStructure !== void 0 ? c.ignoreJSONStructure : this.options.ignoreJSONStructure;
        let m;
        a.indexOf(".") > -1 ? m = a.split(".") : (m = [a, r],
        o && (Array.isArray(o) ? m.push(...o) : ae(o) && f ? m.push(...o.split(f)) : m.push(o)));
        const g = Ru(this.data, m);
        return !g && !r && !o && a.indexOf(".") > -1 && (a = m[0],
        r = m[1],
        o = m.slice(2).join(".")),
        g || !d || !ae(o) ? g : Mo(this.data?.[a]?.[r], o, f)
    }
    addResource(a, r, o, c, f={
        silent: !1
    }) {
        const d = f.keySeparator !== void 0 ? f.keySeparator : this.options.keySeparator;
        let m = [a, r];
        o && (m = m.concat(d ? o.split(d) : o)),
        a.indexOf(".") > -1 && (m = a.split("."),
        c = r,
        r = m[1]),
        this.addNamespaces(r),
        Am(this.data, m, c),
        f.silent || this.emit("added", a, r, o, c)
    }
    addResources(a, r, o, c={
        silent: !1
    }) {
        for (const f in o)
            (ae(o[f]) || Array.isArray(o[f])) && this.addResource(a, r, f, o[f], {
                silent: !0
            });
        c.silent || this.emit("added", a, r, o)
    }
    addResourceBundle(a, r, o, c, f, d={
        silent: !1,
        skipCopy: !1
    }) {
        let m = [a, r];
        a.indexOf(".") > -1 && (m = a.split("."),
        c = o,
        o = r,
        r = m[1]),
        this.addNamespaces(r);
        let g = Ru(this.data, m) || {};
        d.skipCopy || (o = JSON.parse(JSON.stringify(o))),
        c ? pg(g, o, f) : g = {
            ...g,
            ...o
        },
        Am(this.data, m, g),
        d.silent || this.emit("added", a, r, o)
    }
    removeResourceBundle(a, r) {
        this.hasResourceBundle(a, r) && delete this.data[a][r],
        this.removeNamespaces(r),
        this.emit("removed", a, r)
    }
    hasResourceBundle(a, r) {
        return this.getResource(a, r) !== void 0
    }
    getResourceBundle(a, r) {
        return r || (r = this.options.defaultNS),
        this.getResource(a, r)
    }
    getDataByLanguage(a) {
        return this.data[a]
    }
    hasLanguageSomeTranslations(a) {
        const r = this.getDataByLanguage(a);
        return !!(r && Object.keys(r) || []).find(c => r[c] && Object.keys(r[c]).length > 0)
    }
    toJSON() {
        return this.data
    }
}
var yg = {
    processors: {},
    addPostProcessor(u) {
        this.processors[u.name] = u
    },
    handle(u, a, r, o, c) {
        return u.forEach(f => {
            a = this.processors[f]?.process(a, r, o, c) ?? a
        }
        ),
        a
    }
};
const vg = Symbol("i18next/PATH_KEY");
function Nv() {
    const u = []
      , a = Object.create(null);
    let r;
    return a.get = (o, c) => (r?.revoke?.(),
    c === vg ? u : (u.push(c),
    r = Proxy.revocable(o, a),
    r.proxy)),
    Proxy.revocable(Object.create(null), a).proxy
}
function Do(u, a) {
    const {[vg]: r} = u(Nv());
    return r.join(a?.keySeparator ?? ".")
}
const Om = {}
  , Rm = u => !ae(u) && typeof u != "boolean" && typeof u != "number";
class Mu extends zu {
    constructor(a, r={}) {
        super(),
        xv(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], a, this),
        this.options = r,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.logger = Yt.create("translator")
    }
    changeLanguage(a) {
        a && (this.language = a)
    }
    exists(a, r={
        interpolation: {}
    }) {
        const o = {
            ...r
        };
        return a == null ? !1 : this.resolve(a, o)?.res !== void 0
    }
    extractFromKey(a, r) {
        let o = r.nsSeparator !== void 0 ? r.nsSeparator : this.options.nsSeparator;
        o === void 0 && (o = ":");
        const c = r.keySeparator !== void 0 ? r.keySeparator : this.options.keySeparator;
        let f = r.ns || this.options.defaultNS || [];
        const d = o && a.indexOf(o) > -1
          , m = !this.options.userDefinedKeySeparator && !r.keySeparator && !this.options.userDefinedNsSeparator && !r.nsSeparator && !Ov(a, o, c);
        if (d && !m) {
            const g = a.match(this.interpolator.nestingRegexp);
            if (g && g.length > 0)
                return {
                    key: a,
                    namespaces: ae(f) ? [f] : f
                };
            const p = a.split(o);
            (o !== c || o === c && this.options.ns.indexOf(p[0]) > -1) && (f = p.shift()),
            a = p.join(c)
        }
        return {
            key: a,
            namespaces: ae(f) ? [f] : f
        }
    }
    translate(a, r, o) {
        let c = typeof r == "object" ? {
            ...r
        } : r;
        if (typeof c != "object" && this.options.overloadTranslationOptionHandler && (c = this.options.overloadTranslationOptionHandler(arguments)),
        typeof options == "object" && (c = {
            ...c
        }),
        c || (c = {}),
        a == null)
            return "";
        typeof a == "function" && (a = Do(a, c)),
        Array.isArray(a) || (a = [String(a)]);
        const f = c.returnDetails !== void 0 ? c.returnDetails : this.options.returnDetails
          , d = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , {key: m, namespaces: g} = this.extractFromKey(a[a.length - 1], c)
          , p = g[g.length - 1];
        let x = c.nsSeparator !== void 0 ? c.nsSeparator : this.options.nsSeparator;
        x === void 0 && (x = ":");
        const v = c.lng || this.language
          , S = c.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
        if (v?.toLowerCase() === "cimode")
            return S ? f ? {
                res: `${p}${x}${m}`,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : `${p}${x}${m}` : f ? {
                res: m,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : m;
        const b = this.resolve(a, c);
        let E = b?.res;
        const O = b?.usedKey || m
          , w = b?.exactUsedKey || m
          , j = ["[object Number]", "[object Function]", "[object RegExp]"]
          , U = c.joinArrays !== void 0 ? c.joinArrays : this.options.joinArrays
          , V = !this.i18nFormat || this.i18nFormat.handleAsObject
          , J = c.count !== void 0 && !ae(c.count)
          , W = Mu.hasDefaultValue(c)
          , oe = J ? this.pluralResolver.getSuffix(v, c.count, c) : ""
          , I = c.ordinal && J ? this.pluralResolver.getSuffix(v, c.count, {
            ordinal: !1
        }) : ""
          , pe = J && !c.ordinal && c.count === 0
          , Ee = pe && c[`defaultValue${this.options.pluralSeparator}zero`] || c[`defaultValue${oe}`] || c[`defaultValue${I}`] || c.defaultValue;
        let Q = E;
        V && !E && W && (Q = Ee);
        const Z = Rm(Q)
          , k = Object.prototype.toString.apply(Q);
        if (V && Q && Z && j.indexOf(k) < 0 && !(ae(U) && Array.isArray(Q))) {
            if (!c.returnObjects && !this.options.returnObjects) {
                this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                const le = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(O, Q, {
                    ...c,
                    ns: g
                }) : `key '${m} (${this.language})' returned an object instead of string.`;
                return f ? (b.res = le,
                b.usedParams = this.getUsedParamsDetails(c),
                b) : le
            }
            if (d) {
                const le = Array.isArray(Q)
                  , ce = le ? [] : {}
                  , we = le ? w : O;
                for (const L in Q)
                    if (Object.prototype.hasOwnProperty.call(Q, L)) {
                        const X = `${we}${d}${L}`;
                        W && !E ? ce[L] = this.translate(X, {
                            ...c,
                            defaultValue: Rm(Ee) ? Ee[L] : void 0,
                            joinArrays: !1,
                            ns: g
                        }) : ce[L] = this.translate(X, {
                            ...c,
                            joinArrays: !1,
                            ns: g
                        }),
                        ce[L] === X && (ce[L] = Q[L])
                    }
                E = ce
            }
        } else if (V && ae(U) && Array.isArray(E))
            E = E.join(U),
            E && (E = this.extendTranslation(E, a, c, o));
        else {
            let le = !1
              , ce = !1;
            !this.isValidLookup(E) && W && (le = !0,
            E = Ee),
            this.isValidLookup(E) || (ce = !0,
            E = m);
            const L = (c.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && ce ? void 0 : E
              , X = W && Ee !== E && this.options.updateMissing;
            if (ce || le || X) {
                if (this.logger.log(X ? "updateKey" : "missingKey", v, p, m, X ? Ee : E),
                d) {
                    const A = this.resolve(m, {
                        ...c,
                        keySeparator: !1
                    });
                    A && A.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                }
                let te = [];
                const ve = this.languageUtils.getFallbackCodes(this.options.fallbackLng, c.lng || this.language);
                if (this.options.saveMissingTo === "fallback" && ve && ve[0])
                    for (let A = 0; A < ve.length; A++)
                        te.push(ve[A]);
                else
                    this.options.saveMissingTo === "all" ? te = this.languageUtils.toResolveHierarchy(c.lng || this.language) : te.push(c.lng || this.language);
                const _e = (A, q, K) => {
                    const $ = W && K !== E ? K : L;
                    this.options.missingKeyHandler ? this.options.missingKeyHandler(A, p, q, $, X, c) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(A, p, q, $, X, c),
                    this.emit("missingKey", A, p, q, E)
                }
                ;
                this.options.saveMissing && (this.options.saveMissingPlurals && J ? te.forEach(A => {
                    const q = this.pluralResolver.getSuffixes(A, c);
                    pe && c[`defaultValue${this.options.pluralSeparator}zero`] && q.indexOf(`${this.options.pluralSeparator}zero`) < 0 && q.push(`${this.options.pluralSeparator}zero`),
                    q.forEach(K => {
                        _e([A], m + K, c[`defaultValue${K}`] || Ee)
                    }
                    )
                }
                ) : _e(te, m, Ee))
            }
            E = this.extendTranslation(E, a, c, b, o),
            ce && E === m && this.options.appendNamespaceToMissingKey && (E = `${p}${x}${m}`),
            (ce || le) && this.options.parseMissingKeyHandler && (E = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${p}${x}${m}` : m, le ? E : void 0, c))
        }
        return f ? (b.res = E,
        b.usedParams = this.getUsedParamsDetails(c),
        b) : E
    }
    extendTranslation(a, r, o, c, f) {
        if (this.i18nFormat?.parse)
            a = this.i18nFormat.parse(a, {
                ...this.options.interpolation.defaultVariables,
                ...o
            }, o.lng || this.language || c.usedLng, c.usedNS, c.usedKey, {
                resolved: c
            });
        else if (!o.skipInterpolation) {
            o.interpolation && this.interpolator.init({
                ...o,
                interpolation: {
                    ...this.options.interpolation,
                    ...o.interpolation
                }
            });
            const g = ae(a) && (o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let p;
            if (g) {
                const v = a.match(this.interpolator.nestingRegexp);
                p = v && v.length
            }
            let x = o.replace && !ae(o.replace) ? o.replace : o;
            if (this.options.interpolation.defaultVariables && (x = {
                ...this.options.interpolation.defaultVariables,
                ...x
            }),
            a = this.interpolator.interpolate(a, x, o.lng || this.language || c.usedLng, o),
            g) {
                const v = a.match(this.interpolator.nestingRegexp)
                  , S = v && v.length;
                p < S && (o.nest = !1)
            }
            !o.lng && c && c.res && (o.lng = this.language || c.usedLng),
            o.nest !== !1 && (a = this.interpolator.nest(a, (...v) => f?.[0] === v[0] && !o.context ? (this.logger.warn(`It seems you are nesting recursively key: ${v[0]} in key: ${r[0]}`),
            null) : this.translate(...v, r), o)),
            o.interpolation && this.interpolator.reset()
        }
        const d = o.postProcess || this.options.postProcess
          , m = ae(d) ? [d] : d;
        return a != null && m?.length && o.applyPostProcessor !== !1 && (a = yg.handle(m, a, r, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: {
                ...c,
                usedParams: this.getUsedParamsDetails(o)
            },
            ...o
        } : o, this)),
        a
    }
    resolve(a, r={}) {
        let o, c, f, d, m;
        return ae(a) && (a = [a]),
        a.forEach(g => {
            if (this.isValidLookup(o))
                return;
            const p = this.extractFromKey(g, r)
              , x = p.key;
            c = x;
            let v = p.namespaces;
            this.options.fallbackNS && (v = v.concat(this.options.fallbackNS));
            const S = r.count !== void 0 && !ae(r.count)
              , b = S && !r.ordinal && r.count === 0
              , E = r.context !== void 0 && (ae(r.context) || typeof r.context == "number") && r.context !== ""
              , O = r.lngs ? r.lngs : this.languageUtils.toResolveHierarchy(r.lng || this.language, r.fallbackLng);
            v.forEach(w => {
                this.isValidLookup(o) || (m = w,
                !Om[`${O[0]}-${w}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(m) && (Om[`${O[0]}-${w}`] = !0,
                this.logger.warn(`key "${c}" for languages "${O.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),
                O.forEach(j => {
                    if (this.isValidLookup(o))
                        return;
                    d = j;
                    const U = [x];
                    if (this.i18nFormat?.addLookupKeys)
                        this.i18nFormat.addLookupKeys(U, x, j, w, r);
                    else {
                        let J;
                        S && (J = this.pluralResolver.getSuffix(j, r.count, r));
                        const W = `${this.options.pluralSeparator}zero`
                          , oe = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                        if (S && (r.ordinal && J.indexOf(oe) === 0 && U.push(x + J.replace(oe, this.options.pluralSeparator)),
                        U.push(x + J),
                        b && U.push(x + W)),
                        E) {
                            const I = `${x}${this.options.contextSeparator || "_"}${r.context}`;
                            U.push(I),
                            S && (r.ordinal && J.indexOf(oe) === 0 && U.push(I + J.replace(oe, this.options.pluralSeparator)),
                            U.push(I + J),
                            b && U.push(I + W))
                        }
                    }
                    let V;
                    for (; V = U.pop(); )
                        this.isValidLookup(o) || (f = V,
                        o = this.getResource(j, w, V, r))
                }
                ))
            }
            )
        }
        ),
        {
            res: o,
            usedKey: c,
            exactUsedKey: f,
            usedLng: d,
            usedNS: m
        }
    }
    isValidLookup(a) {
        return a !== void 0 && !(!this.options.returnNull && a === null) && !(!this.options.returnEmptyString && a === "")
    }
    getResource(a, r, o, c={}) {
        return this.i18nFormat?.getResource ? this.i18nFormat.getResource(a, r, o, c) : this.resourceStore.getResource(a, r, o, c)
    }
    getUsedParamsDetails(a={}) {
        const r = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"]
          , o = a.replace && !ae(a.replace);
        let c = o ? a.replace : a;
        if (o && typeof a.count < "u" && (c.count = a.count),
        this.options.interpolation.defaultVariables && (c = {
            ...this.options.interpolation.defaultVariables,
            ...c
        }),
        !o) {
            c = {
                ...c
            };
            for (const f of r)
                delete c[f]
        }
        return c
    }
    static hasDefaultValue(a) {
        const r = "defaultValue";
        for (const o in a)
            if (Object.prototype.hasOwnProperty.call(a, o) && r === o.substring(0, r.length) && a[o] !== void 0)
                return !0;
        return !1
    }
}
class Nm {
    constructor(a) {
        this.options = a,
        this.supportedLngs = this.options.supportedLngs || !1,
        this.logger = Yt.create("languageUtils")
    }
    getScriptPartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return null;
        const r = a.split("-");
        return r.length === 2 || (r.pop(),
        r[r.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(r.join("-"))
    }
    getLanguagePartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return a;
        const r = a.split("-");
        return this.formatLanguageCode(r[0])
    }
    formatLanguageCode(a) {
        if (ae(a) && a.indexOf("-") > -1) {
            let r;
            try {
                r = Intl.getCanonicalLocales(a)[0]
            } catch {}
            return r && this.options.lowerCaseLng && (r = r.toLowerCase()),
            r || (this.options.lowerCaseLng ? a.toLowerCase() : a)
        }
        return this.options.cleanCode || this.options.lowerCaseLng ? a.toLowerCase() : a
    }
    isSupportedCode(a) {
        return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (a = this.getLanguagePartFromCode(a)),
        !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(a) > -1
    }
    getBestMatchFromCodes(a) {
        if (!a)
            return null;
        let r;
        return a.forEach(o => {
            if (r)
                return;
            const c = this.formatLanguageCode(o);
            (!this.options.supportedLngs || this.isSupportedCode(c)) && (r = c)
        }
        ),
        !r && this.options.supportedLngs && a.forEach(o => {
            if (r)
                return;
            const c = this.getScriptPartFromCode(o);
            if (this.isSupportedCode(c))
                return r = c;
            const f = this.getLanguagePartFromCode(o);
            if (this.isSupportedCode(f))
                return r = f;
            r = this.options.supportedLngs.find(d => {
                if (d === f)
                    return d;
                if (!(d.indexOf("-") < 0 && f.indexOf("-") < 0) && (d.indexOf("-") > 0 && f.indexOf("-") < 0 && d.substring(0, d.indexOf("-")) === f || d.indexOf(f) === 0 && f.length > 1))
                    return d
            }
            )
        }
        ),
        r || (r = this.getFallbackCodes(this.options.fallbackLng)[0]),
        r
    }
    getFallbackCodes(a, r) {
        if (!a)
            return [];
        if (typeof a == "function" && (a = a(r)),
        ae(a) && (a = [a]),
        Array.isArray(a))
            return a;
        if (!r)
            return a.default || [];
        let o = a[r];
        return o || (o = a[this.getScriptPartFromCode(r)]),
        o || (o = a[this.formatLanguageCode(r)]),
        o || (o = a[this.getLanguagePartFromCode(r)]),
        o || (o = a.default),
        o || []
    }
    toResolveHierarchy(a, r) {
        const o = this.getFallbackCodes((r === !1 ? [] : r) || this.options.fallbackLng || [], a)
          , c = []
          , f = d => {
            d && (this.isSupportedCode(d) ? c.push(d) : this.logger.warn(`rejecting language code not found in supportedLngs: ${d}`))
        }
        ;
        return ae(a) && (a.indexOf("-") > -1 || a.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && f(this.formatLanguageCode(a)),
        this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && f(this.getScriptPartFromCode(a)),
        this.options.load !== "currentOnly" && f(this.getLanguagePartFromCode(a))) : ae(a) && f(this.formatLanguageCode(a)),
        o.forEach(d => {
            c.indexOf(d) < 0 && f(this.formatLanguageCode(d))
        }
        ),
        c
    }
}
const Mm = {
    zero: 0,
    one: 1,
    two: 2,
    few: 3,
    many: 4,
    other: 5
}
  , Dm = {
    select: u => u === 1 ? "one" : "other",
    resolvedOptions: () => ({
        pluralCategories: ["one", "other"]
    })
};
class Mv {
    constructor(a, r={}) {
        this.languageUtils = a,
        this.options = r,
        this.logger = Yt.create("pluralResolver"),
        this.pluralRulesCache = {}
    }
    addRule(a, r) {
        this.rules[a] = r
    }
    clearCache() {
        this.pluralRulesCache = {}
    }
    getRule(a, r={}) {
        const o = Ja(a === "dev" ? "en" : a)
          , c = r.ordinal ? "ordinal" : "cardinal"
          , f = JSON.stringify({
            cleanedCode: o,
            type: c
        });
        if (f in this.pluralRulesCache)
            return this.pluralRulesCache[f];
        let d;
        try {
            d = new Intl.PluralRules(o,{
                type: c
            })
        } catch {
            if (!Intl)
                return this.logger.error("No Intl support, please use an Intl polyfill!"),
                Dm;
            if (!a.match(/-|_/))
                return Dm;
            const g = this.languageUtils.getLanguagePartFromCode(a);
            d = this.getRule(g, r)
        }
        return this.pluralRulesCache[f] = d,
        d
    }
    needsPlural(a, r={}) {
        let o = this.getRule(a, r);
        return o || (o = this.getRule("dev", r)),
        o?.resolvedOptions().pluralCategories.length > 1
    }
    getPluralFormsOfKey(a, r, o={}) {
        return this.getSuffixes(a, o).map(c => `${r}${c}`)
    }
    getSuffixes(a, r={}) {
        let o = this.getRule(a, r);
        return o || (o = this.getRule("dev", r)),
        o ? o.resolvedOptions().pluralCategories.sort( (c, f) => Mm[c] - Mm[f]).map(c => `${this.options.prepend}${r.ordinal ? `ordinal${this.options.prepend}` : ""}${c}`) : []
    }
    getSuffix(a, r, o={}) {
        const c = this.getRule(a, o);
        return c ? `${this.options.prepend}${o.ordinal ? `ordinal${this.options.prepend}` : ""}${c.select(r)}` : (this.logger.warn(`no plural rule found for: ${a}`),
        this.getSuffix("dev", r, o))
    }
}
const jm = (u, a, r, o=".", c=!0) => {
    let f = Ev(u, a, r);
    return !f && c && ae(r) && (f = Mo(u, r, o),
    f === void 0 && (f = Mo(a, r, o))),
    f
}
  , So = u => u.replace(/\$/g, "$$$$");
class Dv {
    constructor(a={}) {
        this.logger = Yt.create("interpolator"),
        this.options = a,
        this.format = a?.interpolation?.format || (r => r),
        this.init(a)
    }
    init(a={}) {
        a.interpolation || (a.interpolation = {
            escapeValue: !0
        });
        const {escape: r, escapeValue: o, useRawValueToEscape: c, prefix: f, prefixEscaped: d, suffix: m, suffixEscaped: g, formatSeparator: p, unescapeSuffix: x, unescapePrefix: v, nestingPrefix: S, nestingPrefixEscaped: b, nestingSuffix: E, nestingSuffixEscaped: O, nestingOptionsSeparator: w, maxReplaces: j, alwaysFormat: U} = a.interpolation;
        this.escape = r !== void 0 ? r : Cv,
        this.escapeValue = o !== void 0 ? o : !0,
        this.useRawValueToEscape = c !== void 0 ? c : !1,
        this.prefix = f ? Gl(f) : d || "{{",
        this.suffix = m ? Gl(m) : g || "}}",
        this.formatSeparator = p || ",",
        this.unescapePrefix = x ? "" : v || "-",
        this.unescapeSuffix = this.unescapePrefix ? "" : x || "",
        this.nestingPrefix = S ? Gl(S) : b || Gl("$t("),
        this.nestingSuffix = E ? Gl(E) : O || Gl(")"),
        this.nestingOptionsSeparator = w || ",",
        this.maxReplaces = j || 1e3,
        this.alwaysFormat = U !== void 0 ? U : !1,
        this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        const a = (r, o) => r?.source === o ? (r.lastIndex = 0,
        r) : new RegExp(o,"g");
        this.regexp = a(this.regexp, `${this.prefix}(.+?)${this.suffix}`),
        this.regexpUnescape = a(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),
        this.nestingRegexp = a(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)
    }
    interpolate(a, r, o, c) {
        let f, d, m;
        const g = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}
          , p = b => {
            if (b.indexOf(this.formatSeparator) < 0) {
                const j = jm(r, g, b, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(j, void 0, o, {
                    ...c,
                    ...r,
                    interpolationkey: b
                }) : j
            }
            const E = b.split(this.formatSeparator)
              , O = E.shift().trim()
              , w = E.join(this.formatSeparator).trim();
            return this.format(jm(r, g, O, this.options.keySeparator, this.options.ignoreJSONStructure), w, o, {
                ...c,
                ...r,
                interpolationkey: O
            })
        }
        ;
        this.resetRegExp();
        const x = c?.missingInterpolationHandler || this.options.missingInterpolationHandler
          , v = c?.interpolation?.skipOnVariables !== void 0 ? c.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: b => So(b)
        }, {
            regex: this.regexp,
            safeValue: b => this.escapeValue ? So(this.escape(b)) : So(b)
        }].forEach(b => {
            for (m = 0; f = b.regex.exec(a); ) {
                const E = f[1].trim();
                if (d = p(E),
                d === void 0)
                    if (typeof x == "function") {
                        const w = x(a, f, c);
                        d = ae(w) ? w : ""
                    } else if (c && Object.prototype.hasOwnProperty.call(c, E))
                        d = "";
                    else if (v) {
                        d = f[0];
                        continue
                    } else
                        this.logger.warn(`missed to pass in variable ${E} for interpolating ${a}`),
                        d = "";
                else
                    !ae(d) && !this.useRawValueToEscape && (d = _m(d));
                const O = b.safeValue(d);
                if (a = a.replace(f[0], O),
                v ? (b.regex.lastIndex += d.length,
                b.regex.lastIndex -= f[0].length) : b.regex.lastIndex = 0,
                m++,
                m >= this.maxReplaces)
                    break
            }
        }
        ),
        a
    }
    nest(a, r, o={}) {
        let c, f, d;
        const m = (g, p) => {
            const x = this.nestingOptionsSeparator;
            if (g.indexOf(x) < 0)
                return g;
            const v = g.split(new RegExp(`${x}[ ]*{`));
            let S = `{${v[1]}`;
            g = v[0],
            S = this.interpolate(S, d);
            const b = S.match(/'/g)
              , E = S.match(/"/g);
            ((b?.length ?? 0) % 2 === 0 && !E || E.length % 2 !== 0) && (S = S.replace(/'/g, '"'));
            try {
                d = JSON.parse(S),
                p && (d = {
                    ...p,
                    ...d
                })
            } catch (O) {
                return this.logger.warn(`failed parsing options string in nesting for key ${g}`, O),
                `${g}${x}${S}`
            }
            return d.defaultValue && d.defaultValue.indexOf(this.prefix) > -1 && delete d.defaultValue,
            g
        }
        ;
        for (; c = this.nestingRegexp.exec(a); ) {
            let g = [];
            d = {
                ...o
            },
            d = d.replace && !ae(d.replace) ? d.replace : d,
            d.applyPostProcessor = !1,
            delete d.defaultValue;
            const p = /{.*}/.test(c[1]) ? c[1].lastIndexOf("}") + 1 : c[1].indexOf(this.formatSeparator);
            if (p !== -1 && (g = c[1].slice(p).split(this.formatSeparator).map(x => x.trim()).filter(Boolean),
            c[1] = c[1].slice(0, p)),
            f = r(m.call(this, c[1].trim(), d), d),
            f && c[0] === a && !ae(f))
                return f;
            ae(f) || (f = _m(f)),
            f || (this.logger.warn(`missed to resolve ${c[1]} for nesting ${a}`),
            f = ""),
            g.length && (f = g.reduce( (x, v) => this.format(x, v, o.lng, {
                ...o,
                interpolationkey: c[1].trim()
            }), f.trim())),
            a = a.replace(c[0], f),
            this.regexp.lastIndex = 0
        }
        return a
    }
}
const jv = u => {
    let a = u.toLowerCase().trim();
    const r = {};
    if (u.indexOf("(") > -1) {
        const o = u.split("(");
        a = o[0].toLowerCase().trim();
        const c = o[1].substring(0, o[1].length - 1);
        a === "currency" && c.indexOf(":") < 0 ? r.currency || (r.currency = c.trim()) : a === "relativetime" && c.indexOf(":") < 0 ? r.range || (r.range = c.trim()) : c.split(";").forEach(d => {
            if (d) {
                const [m,...g] = d.split(":")
                  , p = g.join(":").trim().replace(/^'+|'+$/g, "")
                  , x = m.trim();
                r[x] || (r[x] = p),
                p === "false" && (r[x] = !1),
                p === "true" && (r[x] = !0),
                isNaN(p) || (r[x] = parseInt(p, 10))
            }
        }
        )
    }
    return {
        formatName: a,
        formatOptions: r
    }
}
  , zm = u => {
    const a = {};
    return (r, o, c) => {
        let f = c;
        c && c.interpolationkey && c.formatParams && c.formatParams[c.interpolationkey] && c[c.interpolationkey] && (f = {
            ...f,
            [c.interpolationkey]: void 0
        });
        const d = o + JSON.stringify(f);
        let m = a[d];
        return m || (m = u(Ja(o), c),
        a[d] = m),
        m(r)
    }
}
  , zv = u => (a, r, o) => u(Ja(r), o)(a);
class Lv {
    constructor(a={}) {
        this.logger = Yt.create("formatter"),
        this.options = a,
        this.init(a)
    }
    init(a, r={
        interpolation: {}
    }) {
        this.formatSeparator = r.interpolation.formatSeparator || ",";
        const o = r.cacheInBuiltFormats ? zm : zv;
        this.formats = {
            number: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            currency: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f,
                    style: "currency"
                });
                return m => d.format(m)
            }
            ),
            datetime: o( (c, f) => {
                const d = new Intl.DateTimeFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            relativetime: o( (c, f) => {
                const d = new Intl.RelativeTimeFormat(c,{
                    ...f
                });
                return m => d.format(m, f.range || "day")
            }
            ),
            list: o( (c, f) => {
                const d = new Intl.ListFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            )
        }
    }
    add(a, r) {
        this.formats[a.toLowerCase().trim()] = r
    }
    addCached(a, r) {
        this.formats[a.toLowerCase().trim()] = zm(r)
    }
    format(a, r, o, c={}) {
        const f = r.split(this.formatSeparator);
        if (f.length > 1 && f[0].indexOf("(") > 1 && f[0].indexOf(")") < 0 && f.find(m => m.indexOf(")") > -1)) {
            const m = f.findIndex(g => g.indexOf(")") > -1);
            f[0] = [f[0], ...f.splice(1, m)].join(this.formatSeparator)
        }
        return f.reduce( (m, g) => {
            const {formatName: p, formatOptions: x} = jv(g);
            if (this.formats[p]) {
                let v = m;
                try {
                    const S = c?.formatParams?.[c.interpolationkey] || {}
                      , b = S.locale || S.lng || c.locale || c.lng || o;
                    v = this.formats[p](m, b, {
                        ...x,
                        ...c,
                        ...S
                    })
                } catch (S) {
                    this.logger.warn(S)
                }
                return v
            } else
                this.logger.warn(`there was no format function for ${p}`);
            return m
        }
        , a)
    }
}
const Uv = (u, a) => {
    u.pending[a] !== void 0 && (delete u.pending[a],
    u.pendingCount--)
}
;
class Bv extends zu {
    constructor(a, r, o, c={}) {
        super(),
        this.backend = a,
        this.store = r,
        this.services = o,
        this.languageUtils = o.languageUtils,
        this.options = c,
        this.logger = Yt.create("backendConnector"),
        this.waitingReads = [],
        this.maxParallelReads = c.maxParallelReads || 10,
        this.readingCalls = 0,
        this.maxRetries = c.maxRetries >= 0 ? c.maxRetries : 5,
        this.retryTimeout = c.retryTimeout >= 1 ? c.retryTimeout : 350,
        this.state = {},
        this.queue = [],
        this.backend?.init?.(o, c.backend, c)
    }
    queueLoad(a, r, o, c) {
        const f = {}
          , d = {}
          , m = {}
          , g = {};
        return a.forEach(p => {
            let x = !0;
            r.forEach(v => {
                const S = `${p}|${v}`;
                !o.reload && this.store.hasResourceBundle(p, v) ? this.state[S] = 2 : this.state[S] < 0 || (this.state[S] === 1 ? d[S] === void 0 && (d[S] = !0) : (this.state[S] = 1,
                x = !1,
                d[S] === void 0 && (d[S] = !0),
                f[S] === void 0 && (f[S] = !0),
                g[v] === void 0 && (g[v] = !0)))
            }
            ),
            x || (m[p] = !0)
        }
        ),
        (Object.keys(f).length || Object.keys(d).length) && this.queue.push({
            pending: d,
            pendingCount: Object.keys(d).length,
            loaded: {},
            errors: [],
            callback: c
        }),
        {
            toLoad: Object.keys(f),
            pending: Object.keys(d),
            toLoadLanguages: Object.keys(m),
            toLoadNamespaces: Object.keys(g)
        }
    }
    loaded(a, r, o) {
        const c = a.split("|")
          , f = c[0]
          , d = c[1];
        r && this.emit("failedLoading", f, d, r),
        !r && o && this.store.addResourceBundle(f, d, o, void 0, void 0, {
            skipCopy: !0
        }),
        this.state[a] = r ? -1 : 2,
        r && o && (this.state[a] = 0);
        const m = {};
        this.queue.forEach(g => {
            Sv(g.loaded, [f], d),
            Uv(g, a),
            r && g.errors.push(r),
            g.pendingCount === 0 && !g.done && (Object.keys(g.loaded).forEach(p => {
                m[p] || (m[p] = {});
                const x = g.loaded[p];
                x.length && x.forEach(v => {
                    m[p][v] === void 0 && (m[p][v] = !0)
                }
                )
            }
            ),
            g.done = !0,
            g.errors.length ? g.callback(g.errors) : g.callback())
        }
        ),
        this.emit("loaded", m),
        this.queue = this.queue.filter(g => !g.done)
    }
    read(a, r, o, c=0, f=this.retryTimeout, d) {
        if (!a.length)
            return d(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: a,
                ns: r,
                fcName: o,
                tried: c,
                wait: f,
                callback: d
            });
            return
        }
        this.readingCalls++;
        const m = (p, x) => {
            if (this.readingCalls--,
            this.waitingReads.length > 0) {
                const v = this.waitingReads.shift();
                this.read(v.lng, v.ns, v.fcName, v.tried, v.wait, v.callback)
            }
            if (p && x && c < this.maxRetries) {
                setTimeout( () => {
                    this.read.call(this, a, r, o, c + 1, f * 2, d)
                }
                , f);
                return
            }
            d(p, x)
        }
          , g = this.backend[o].bind(this.backend);
        if (g.length === 2) {
            try {
                const p = g(a, r);
                p && typeof p.then == "function" ? p.then(x => m(null, x)).catch(m) : m(null, p)
            } catch (p) {
                m(p)
            }
            return
        }
        return g(a, r, m)
    }
    prepareLoading(a, r, o={}, c) {
        if (!this.backend)
            return this.logger.warn("No backend was added via i18next.use. Will not load resources."),
            c && c();
        ae(a) && (a = this.languageUtils.toResolveHierarchy(a)),
        ae(r) && (r = [r]);
        const f = this.queueLoad(a, r, o, c);
        if (!f.toLoad.length)
            return f.pending.length || c(),
            null;
        f.toLoad.forEach(d => {
            this.loadOne(d)
        }
        )
    }
    load(a, r, o) {
        this.prepareLoading(a, r, {}, o)
    }
    reload(a, r, o) {
        this.prepareLoading(a, r, {
            reload: !0
        }, o)
    }
    loadOne(a, r="") {
        const o = a.split("|")
          , c = o[0]
          , f = o[1];
        this.read(c, f, "read", void 0, void 0, (d, m) => {
            d && this.logger.warn(`${r}loading namespace ${f} for language ${c} failed`, d),
            !d && m && this.logger.log(`${r}loaded namespace ${f} for language ${c}`, m),
            this.loaded(a, d, m)
        }
        )
    }
    saveMissing(a, r, o, c, f, d={}, m= () => {}
    ) {
        if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(r)) {
            this.logger.warn(`did not save key "${o}" as the namespace "${r}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(o == null || o === "")) {
            if (this.backend?.create) {
                const g = {
                    ...d,
                    isUpdate: f
                }
                  , p = this.backend.create.bind(this.backend);
                if (p.length < 6)
                    try {
                        let x;
                        p.length === 5 ? x = p(a, r, o, c, g) : x = p(a, r, o, c),
                        x && typeof x.then == "function" ? x.then(v => m(null, v)).catch(m) : m(null, x)
                    } catch (x) {
                        m(x)
                    }
                else
                    p(a, r, o, c, m, g)
            }
            !a || !a[0] || this.store.addResource(a[0], r, o, c)
        }
    }
}
const Lm = () => ({
    debug: !1,
    initAsync: !0,
    ns: ["translation"],
    defaultNS: ["translation"],
    fallbackLng: ["dev"],
    fallbackNS: !1,
    supportedLngs: !1,
    nonExplicitSupportedLngs: !1,
    load: "all",
    preload: !1,
    simplifyPluralSuffix: !0,
    keySeparator: ".",
    nsSeparator: ":",
    pluralSeparator: "_",
    contextSeparator: "_",
    partialBundledLanguages: !1,
    saveMissing: !1,
    updateMissing: !1,
    saveMissingTo: "fallback",
    saveMissingPlurals: !0,
    missingKeyHandler: !1,
    missingInterpolationHandler: !1,
    postProcess: !1,
    postProcessPassResolved: !1,
    returnNull: !1,
    returnEmptyString: !0,
    returnObjects: !1,
    joinArrays: !1,
    returnedObjectHandler: !1,
    parseMissingKeyHandler: !1,
    appendNamespaceToMissingKey: !1,
    appendNamespaceToCIMode: !1,
    overloadTranslationOptionHandler: u => {
        let a = {};
        if (typeof u[1] == "object" && (a = u[1]),
        ae(u[1]) && (a.defaultValue = u[1]),
        ae(u[2]) && (a.tDescription = u[2]),
        typeof u[2] == "object" || typeof u[3] == "object") {
            const r = u[3] || u[2];
            Object.keys(r).forEach(o => {
                a[o] = r[o]
            }
            )
        }
        return a
    }
    ,
    interpolation: {
        escapeValue: !0,
        format: u => u,
        prefix: "{{",
        suffix: "}}",
        formatSeparator: ",",
        unescapePrefix: "-",
        nestingPrefix: "$t(",
        nestingSuffix: ")",
        nestingOptionsSeparator: ",",
        maxReplaces: 1e3,
        skipOnVariables: !0
    },
    cacheInBuiltFormats: !0
})
  , Um = u => (ae(u.ns) && (u.ns = [u.ns]),
ae(u.fallbackLng) && (u.fallbackLng = [u.fallbackLng]),
ae(u.fallbackNS) && (u.fallbackNS = [u.fallbackNS]),
u.supportedLngs?.indexOf?.("cimode") < 0 && (u.supportedLngs = u.supportedLngs.concat(["cimode"])),
typeof u.initImmediate == "boolean" && (u.initAsync = u.initImmediate),
u)
  , Cu = () => {}
  , Hv = u => {
    Object.getOwnPropertyNames(Object.getPrototypeOf(u)).forEach(r => {
        typeof u[r] == "function" && (u[r] = u[r].bind(u))
    }
    )
}
;
class $a extends zu {
    constructor(a={}, r) {
        if (super(),
        this.options = Um(a),
        this.services = {},
        this.logger = Yt,
        this.modules = {
            external: []
        },
        Hv(this),
        r && !this.isInitialized && !a.isClone) {
            if (!this.options.initAsync)
                return this.init(a, r),
                this;
            setTimeout( () => {
                this.init(a, r)
            }
            , 0)
        }
    }
    init(a={}, r) {
        this.isInitializing = !0,
        typeof a == "function" && (r = a,
        a = {}),
        a.defaultNS == null && a.ns && (ae(a.ns) ? a.defaultNS = a.ns : a.ns.indexOf("translation") < 0 && (a.defaultNS = a.ns[0]));
        const o = Lm();
        this.options = {
            ...o,
            ...this.options,
            ...Um(a)
        },
        this.options.interpolation = {
            ...o.interpolation,
            ...this.options.interpolation
        },
        a.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = a.keySeparator),
        a.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = a.nsSeparator);
        const c = p => p ? typeof p == "function" ? new p : p : null;
        if (!this.options.isClone) {
            this.modules.logger ? Yt.init(c(this.modules.logger), this.options) : Yt.init(null, this.options);
            let p;
            this.modules.formatter ? p = this.modules.formatter : p = Lv;
            const x = new Nm(this.options);
            this.store = new Tm(this.options.resources,this.options);
            const v = this.services;
            v.logger = Yt,
            v.resourceStore = this.store,
            v.languageUtils = x,
            v.pluralResolver = new Mv(x,{
                prepend: this.options.pluralSeparator,
                simplifyPluralSuffix: this.options.simplifyPluralSuffix
            }),
            this.options.interpolation.format && this.options.interpolation.format !== o.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),
            p && (!this.options.interpolation.format || this.options.interpolation.format === o.interpolation.format) && (v.formatter = c(p),
            v.formatter.init && v.formatter.init(v, this.options),
            this.options.interpolation.format = v.formatter.format.bind(v.formatter)),
            v.interpolator = new Dv(this.options),
            v.utils = {
                hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            },
            v.backendConnector = new Bv(c(this.modules.backend),v.resourceStore,v,this.options),
            v.backendConnector.on("*", (b, ...E) => {
                this.emit(b, ...E)
            }
            ),
            this.modules.languageDetector && (v.languageDetector = c(this.modules.languageDetector),
            v.languageDetector.init && v.languageDetector.init(v, this.options.detection, this.options)),
            this.modules.i18nFormat && (v.i18nFormat = c(this.modules.i18nFormat),
            v.i18nFormat.init && v.i18nFormat.init(this)),
            this.translator = new Mu(this.services,this.options),
            this.translator.on("*", (b, ...E) => {
                this.emit(b, ...E)
            }
            ),
            this.modules.external.forEach(b => {
                b.init && b.init(this)
            }
            )
        }
        if (this.format = this.options.interpolation.format,
        r || (r = Cu),
        this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const p = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            p.length > 0 && p[0] !== "dev" && (this.options.lng = p[0])
        }
        !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"),
        ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(p => {
            this[p] = (...x) => this.store[p](...x)
        }
        ),
        ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(p => {
            this[p] = (...x) => (this.store[p](...x),
            this)
        }
        );
        const m = Ya()
          , g = () => {
            const p = (x, v) => {
                this.isInitializing = !1,
                this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"),
                this.isInitialized = !0,
                this.options.isClone || this.logger.log("initialized", this.options),
                this.emit("initialized", this.options),
                m.resolve(v),
                r(x, v)
            }
            ;
            if (this.languages && !this.isInitialized)
                return p(null, this.t.bind(this));
            this.changeLanguage(this.options.lng, p)
        }
        ;
        return this.options.resources || !this.options.initAsync ? g() : setTimeout(g, 0),
        m
    }
    loadResources(a, r=Cu) {
        let o = r;
        const c = ae(a) ? a : this.language;
        if (typeof a == "function" && (o = a),
        !this.options.resources || this.options.partialBundledLanguages) {
            if (c?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0))
                return o();
            const f = []
              , d = m => {
                if (!m || m === "cimode")
                    return;
                this.services.languageUtils.toResolveHierarchy(m).forEach(p => {
                    p !== "cimode" && f.indexOf(p) < 0 && f.push(p)
                }
                )
            }
            ;
            c ? d(c) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(g => d(g)),
            this.options.preload?.forEach?.(m => d(m)),
            this.services.backendConnector.load(f, this.options.ns, m => {
                !m && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language),
                o(m)
            }
            )
        } else
            o(null)
    }
    reloadResources(a, r, o) {
        const c = Ya();
        return typeof a == "function" && (o = a,
        a = void 0),
        typeof r == "function" && (o = r,
        r = void 0),
        a || (a = this.languages),
        r || (r = this.options.ns),
        o || (o = Cu),
        this.services.backendConnector.reload(a, r, f => {
            c.resolve(),
            o(f)
        }
        ),
        c
    }
    use(a) {
        if (!a)
            throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
        if (!a.type)
            throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
        return a.type === "backend" && (this.modules.backend = a),
        (a.type === "logger" || a.log && a.warn && a.error) && (this.modules.logger = a),
        a.type === "languageDetector" && (this.modules.languageDetector = a),
        a.type === "i18nFormat" && (this.modules.i18nFormat = a),
        a.type === "postProcessor" && yg.addPostProcessor(a),
        a.type === "formatter" && (this.modules.formatter = a),
        a.type === "3rdParty" && this.modules.external.push(a),
        this
    }
    setResolvedLanguage(a) {
        if (!(!a || !this.languages) && !(["cimode", "dev"].indexOf(a) > -1)) {
            for (let r = 0; r < this.languages.length; r++) {
                const o = this.languages[r];
                if (!(["cimode", "dev"].indexOf(o) > -1) && this.store.hasLanguageSomeTranslations(o)) {
                    this.resolvedLanguage = o;
                    break
                }
            }
            !this.resolvedLanguage && this.languages.indexOf(a) < 0 && this.store.hasLanguageSomeTranslations(a) && (this.resolvedLanguage = a,
            this.languages.unshift(a))
        }
    }
    changeLanguage(a, r) {
        this.isLanguageChangingTo = a;
        const o = Ya();
        this.emit("languageChanging", a);
        const c = m => {
            this.language = m,
            this.languages = this.services.languageUtils.toResolveHierarchy(m),
            this.resolvedLanguage = void 0,
            this.setResolvedLanguage(m)
        }
          , f = (m, g) => {
            g ? this.isLanguageChangingTo === a && (c(g),
            this.translator.changeLanguage(g),
            this.isLanguageChangingTo = void 0,
            this.emit("languageChanged", g),
            this.logger.log("languageChanged", g)) : this.isLanguageChangingTo = void 0,
            o.resolve( (...p) => this.t(...p)),
            r && r(m, (...p) => this.t(...p))
        }
          , d = m => {
            !a && !m && this.services.languageDetector && (m = []);
            const g = ae(m) ? m : m && m[0]
              , p = this.store.hasLanguageSomeTranslations(g) ? g : this.services.languageUtils.getBestMatchFromCodes(ae(m) ? [m] : m);
            p && (this.language || c(p),
            this.translator.language || this.translator.changeLanguage(p),
            this.services.languageDetector?.cacheUserLanguage?.(p)),
            this.loadResources(p, x => {
                f(x, p)
            }
            )
        }
        ;
        return !a && this.services.languageDetector && !this.services.languageDetector.async ? d(this.services.languageDetector.detect()) : !a && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(d) : this.services.languageDetector.detect(d) : d(a),
        o
    }
    getFixedT(a, r, o) {
        const c = (f, d, ...m) => {
            let g;
            typeof d != "object" ? g = this.options.overloadTranslationOptionHandler([f, d].concat(m)) : g = {
                ...d
            },
            g.lng = g.lng || c.lng,
            g.lngs = g.lngs || c.lngs,
            g.ns = g.ns || c.ns,
            g.keyPrefix !== "" && (g.keyPrefix = g.keyPrefix || o || c.keyPrefix);
            const p = this.options.keySeparator || ".";
            let x;
            return g.keyPrefix && Array.isArray(f) ? x = f.map(v => (typeof v == "function" && (v = Do(v, d)),
            `${g.keyPrefix}${p}${v}`)) : (typeof f == "function" && (f = Do(f, d)),
            x = g.keyPrefix ? `${g.keyPrefix}${p}${f}` : f),
            this.t(x, g)
        }
        ;
        return ae(a) ? c.lng = a : c.lngs = a,
        c.ns = r,
        c.keyPrefix = o,
        c
    }
    t(...a) {
        return this.translator?.translate(...a)
    }
    exists(...a) {
        return this.translator?.exists(...a)
    }
    setDefaultNamespace(a) {
        this.options.defaultNS = a
    }
    hasLoadedNamespace(a, r={}) {
        if (!this.isInitialized)
            return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages),
            !1;
        if (!this.languages || !this.languages.length)
            return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages),
            !1;
        const o = r.lng || this.resolvedLanguage || this.languages[0]
          , c = this.options ? this.options.fallbackLng : !1
          , f = this.languages[this.languages.length - 1];
        if (o.toLowerCase() === "cimode")
            return !0;
        const d = (m, g) => {
            const p = this.services.backendConnector.state[`${m}|${g}`];
            return p === -1 || p === 0 || p === 2
        }
        ;
        if (r.precheck) {
            const m = r.precheck(this, d);
            if (m !== void 0)
                return m
        }
        return !!(this.hasResourceBundle(o, a) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || d(o, a) && (!c || d(f, a)))
    }
    loadNamespaces(a, r) {
        const o = Ya();
        return this.options.ns ? (ae(a) && (a = [a]),
        a.forEach(c => {
            this.options.ns.indexOf(c) < 0 && this.options.ns.push(c)
        }
        ),
        this.loadResources(c => {
            o.resolve(),
            r && r(c)
        }
        ),
        o) : (r && r(),
        Promise.resolve())
    }
    loadLanguages(a, r) {
        const o = Ya();
        ae(a) && (a = [a]);
        const c = this.options.preload || []
          , f = a.filter(d => c.indexOf(d) < 0 && this.services.languageUtils.isSupportedCode(d));
        return f.length ? (this.options.preload = c.concat(f),
        this.loadResources(d => {
            o.resolve(),
            r && r(d)
        }
        ),
        o) : (r && r(),
        Promise.resolve())
    }
    dir(a) {
        if (a || (a = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)),
        !a)
            return "rtl";
        try {
            const c = new Intl.Locale(a);
            if (c && c.getTextInfo) {
                const f = c.getTextInfo();
                if (f && f.direction)
                    return f.direction
            }
        } catch {}
        const r = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"]
          , o = this.services?.languageUtils || new Nm(Lm());
        return a.toLowerCase().indexOf("-latn") > 1 ? "ltr" : r.indexOf(o.getLanguagePartFromCode(a)) > -1 || a.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
    }
    static createInstance(a={}, r) {
        return new $a(a,r)
    }
    cloneInstance(a={}, r=Cu) {
        const o = a.forkResourceStore;
        o && delete a.forkResourceStore;
        const c = {
            ...this.options,
            ...a,
            isClone: !0
        }
          , f = new $a(c);
        if ((a.debug !== void 0 || a.prefix !== void 0) && (f.logger = f.logger.clone(a)),
        ["store", "services", "language"].forEach(m => {
            f[m] = this[m]
        }
        ),
        f.services = {
            ...this.services
        },
        f.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        o) {
            const m = Object.keys(this.store.data).reduce( (g, p) => (g[p] = {
                ...this.store.data[p]
            },
            g[p] = Object.keys(g[p]).reduce( (x, v) => (x[v] = {
                ...g[p][v]
            },
            x), g[p]),
            g), {});
            f.store = new Tm(m,c),
            f.services.resourceStore = f.store
        }
        return f.translator = new Mu(f.services,c),
        f.translator.on("*", (m, ...g) => {
            f.emit(m, ...g)
        }
        ),
        f.init(c, r),
        f.translator.options = c,
        f.translator.backendConnector.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        f
    }
    toJSON() {
        return {
            options: this.options,
            store: this.store,
            language: this.language,
            languages: this.languages,
            resolvedLanguage: this.resolvedLanguage
        }
    }
}
const et = $a.createInstance();
et.createInstance = $a.createInstance;
et.createInstance;
et.dir;
et.init;
et.loadResources;
et.reloadResources;
et.use;
et.changeLanguage;
et.getFixedT;
et.t;
et.exists;
et.setDefaultNamespace;
et.hasLoadedNamespace;
et.loadNamespaces;
et.loadLanguages;
const qv = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g
  , Gv = {
    "&amp;": "&",
    "&#38;": "&",
    "&lt;": "<",
    "&#60;": "<",
    "&gt;": ">",
    "&#62;": ">",
    "&apos;": "'",
    "&#39;": "'",
    "&quot;": '"',
    "&#34;": '"',
    "&nbsp;": " ",
    "&#160;": " ",
    "&copy;": "©",
    "&#169;": "©",
    "&reg;": "®",
    "&#174;": "®",
    "&hellip;": "…",
    "&#8230;": "…",
    "&#x2F;": "/",
    "&#47;": "/"
}
  , Yv = u => Gv[u]
  , Vv = u => u.replace(qv, Yv);
let Bm = {
    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
    useSuspense: !0,
    unescape: Vv
};
const Qv = (u={}) => {
    Bm = {
        ...Bm,
        ...u
    }
}
  , Xv = {
    type: "3rdParty",
    init(u) {
        Qv(u.options.react)
    }
}
  , Zv = H.createContext();
function Kv({i18n: u, defaultNS: a, children: r}) {
    const o = H.useMemo( () => ({
        i18n: u,
        defaultNS: a
    }), [u, a]);
    return H.createElement(Zv.Provider, {
        value: o
    }, r)
}
const {slice: kv, forEach: Jv} = [];
function $v(u) {
    return Jv.call(kv.call(arguments, 1), a => {
        if (a)
            for (const r in a)
                u[r] === void 0 && (u[r] = a[r])
    }
    ),
    u
}
function Fv(u) {
    return typeof u != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some(r => r.test(u))
}
const Hm = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/
  , Wv = function(u, a) {
    const o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        path: "/"
    }
      , c = encodeURIComponent(a);
    let f = `${u}=${c}`;
    if (o.maxAge > 0) {
        const d = o.maxAge - 0;
        if (Number.isNaN(d))
            throw new Error("maxAge should be a Number");
        f += `; Max-Age=${Math.floor(d)}`
    }
    if (o.domain) {
        if (!Hm.test(o.domain))
            throw new TypeError("option domain is invalid");
        f += `; Domain=${o.domain}`
    }
    if (o.path) {
        if (!Hm.test(o.path))
            throw new TypeError("option path is invalid");
        f += `; Path=${o.path}`
    }
    if (o.expires) {
        if (typeof o.expires.toUTCString != "function")
            throw new TypeError("option expires is invalid");
        f += `; Expires=${o.expires.toUTCString()}`
    }
    if (o.httpOnly && (f += "; HttpOnly"),
    o.secure && (f += "; Secure"),
    o.sameSite)
        switch (typeof o.sameSite == "string" ? o.sameSite.toLowerCase() : o.sameSite) {
        case !0:
            f += "; SameSite=Strict";
            break;
        case "lax":
            f += "; SameSite=Lax";
            break;
        case "strict":
            f += "; SameSite=Strict";
            break;
        case "none":
            f += "; SameSite=None";
            break;
        default:
            throw new TypeError("option sameSite is invalid")
        }
    return o.partitioned && (f += "; Partitioned"),
    f
}
  , qm = {
    create(u, a, r, o) {
        let c = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
            path: "/",
            sameSite: "strict"
        };
        r && (c.expires = new Date,
        c.expires.setTime(c.expires.getTime() + r * 60 * 1e3)),
        o && (c.domain = o),
        document.cookie = Wv(u, a, c)
    },
    read(u) {
        const a = `${u}=`
          , r = document.cookie.split(";");
        for (let o = 0; o < r.length; o++) {
            let c = r[o];
            for (; c.charAt(0) === " "; )
                c = c.substring(1, c.length);
            if (c.indexOf(a) === 0)
                return c.substring(a.length, c.length)
        }
        return null
    },
    remove(u, a) {
        this.create(u, "", -1, a)
    }
};
var Iv = {
    name: "cookie",
    lookup(u) {
        let {lookupCookie: a} = u;
        if (a && typeof document < "u")
            return qm.read(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupCookie: r, cookieMinutes: o, cookieDomain: c, cookieOptions: f} = a;
        r && typeof document < "u" && qm.create(r, u, o, c, f)
    }
}
  , Pv = {
    name: "querystring",
    lookup(u) {
        let {lookupQuerystring: a} = u, r;
        if (typeof window < "u") {
            let {search: o} = window.location;
            !window.location.search && window.location.hash?.indexOf("?") > -1 && (o = window.location.hash.substring(window.location.hash.indexOf("?")));
            const f = o.substring(1).split("&");
            for (let d = 0; d < f.length; d++) {
                const m = f[d].indexOf("=");
                m > 0 && f[d].substring(0, m) === a && (r = f[d].substring(m + 1))
            }
        }
        return r
    }
}
  , e1 = {
    name: "hash",
    lookup(u) {
        let {lookupHash: a, lookupFromHashIndex: r} = u, o;
        if (typeof window < "u") {
            const {hash: c} = window.location;
            if (c && c.length > 2) {
                const f = c.substring(1);
                if (a) {
                    const d = f.split("&");
                    for (let m = 0; m < d.length; m++) {
                        const g = d[m].indexOf("=");
                        g > 0 && d[m].substring(0, g) === a && (o = d[m].substring(g + 1))
                    }
                }
                if (o)
                    return o;
                if (!o && r > -1) {
                    const d = c.match(/\/([a-zA-Z-]*)/g);
                    return Array.isArray(d) ? d[typeof r == "number" ? r : 0]?.replace("/", "") : void 0
                }
            }
        }
        return o
    }
};
let Yl = null;
const Gm = () => {
    if (Yl !== null)
        return Yl;
    try {
        if (Yl = typeof window < "u" && window.localStorage !== null,
        !Yl)
            return !1;
        const u = "i18next.translate.boo";
        window.localStorage.setItem(u, "foo"),
        window.localStorage.removeItem(u)
    } catch {
        Yl = !1
    }
    return Yl
}
;
var t1 = {
    name: "localStorage",
    lookup(u) {
        let {lookupLocalStorage: a} = u;
        if (a && Gm())
            return window.localStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupLocalStorage: r} = a;
        r && Gm() && window.localStorage.setItem(r, u)
    }
};
let Vl = null;
const Ym = () => {
    if (Vl !== null)
        return Vl;
    try {
        if (Vl = typeof window < "u" && window.sessionStorage !== null,
        !Vl)
            return !1;
        const u = "i18next.translate.boo";
        window.sessionStorage.setItem(u, "foo"),
        window.sessionStorage.removeItem(u)
    } catch {
        Vl = !1
    }
    return Vl
}
;
var n1 = {
    name: "sessionStorage",
    lookup(u) {
        let {lookupSessionStorage: a} = u;
        if (a && Ym())
            return window.sessionStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupSessionStorage: r} = a;
        r && Ym() && window.sessionStorage.setItem(r, u)
    }
}
  , l1 = {
    name: "navigator",
    lookup(u) {
        const a = [];
        if (typeof navigator < "u") {
            const {languages: r, userLanguage: o, language: c} = navigator;
            if (r)
                for (let f = 0; f < r.length; f++)
                    a.push(r[f]);
            o && a.push(o),
            c && a.push(c)
        }
        return a.length > 0 ? a : void 0
    }
}
  , a1 = {
    name: "htmlTag",
    lookup(u) {
        let {htmlTag: a} = u, r;
        const o = a || (typeof document < "u" ? document.documentElement : null);
        return o && typeof o.getAttribute == "function" && (r = o.getAttribute("lang")),
        r
    }
}
  , i1 = {
    name: "path",
    lookup(u) {
        let {lookupFromPathIndex: a} = u;
        if (typeof window > "u")
            return;
        const r = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
        return Array.isArray(r) ? r[typeof a == "number" ? a : 0]?.replace("/", "") : void 0
    }
}
  , u1 = {
    name: "subdomain",
    lookup(u) {
        let {lookupFromSubdomainIndex: a} = u;
        const r = typeof a == "number" ? a + 1 : 1
          , o = typeof window < "u" && window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
        if (o)
            return o[r]
    }
};
let xg = !1;
try {
    document.cookie,
    xg = !0
} catch {}
const bg = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
xg || bg.splice(1, 1);
const r1 = () => ({
    order: bg,
    lookupQuerystring: "lng",
    lookupCookie: "i18next",
    lookupLocalStorage: "i18nextLng",
    lookupSessionStorage: "i18nextLng",
    caches: ["localStorage"],
    excludeCacheFor: ["cimode"],
    convertDetectedLanguage: u => u
});
class Sg {
    constructor(a) {
        let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.type = "languageDetector",
        this.detectors = {},
        this.init(a, r)
    }
    init() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
            languageUtils: {}
        }
          , r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
          , o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        this.services = a,
        this.options = $v(r, this.options || {}, r1()),
        typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = c => c.replace("-", "_")),
        this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex),
        this.i18nOptions = o,
        this.addDetector(Iv),
        this.addDetector(Pv),
        this.addDetector(t1),
        this.addDetector(n1),
        this.addDetector(l1),
        this.addDetector(a1),
        this.addDetector(i1),
        this.addDetector(u1),
        this.addDetector(e1)
    }
    addDetector(a) {
        return this.detectors[a.name] = a,
        this
    }
    detect() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order
          , r = [];
        return a.forEach(o => {
            if (this.detectors[o]) {
                let c = this.detectors[o].lookup(this.options);
                c && typeof c == "string" && (c = [c]),
                c && (r = r.concat(c))
            }
        }
        ),
        r = r.filter(o => o != null && !Fv(o)).map(o => this.options.convertDetectedLanguage(o)),
        this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? r : r.length > 0 ? r[0] : null
    }
    cacheUserLanguage(a) {
        let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
        r && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(a) > -1 || r.forEach(o => {
            this.detectors[o] && this.detectors[o].cacheUserLanguage(a, this.options)
        }
        ))
    }
}
Sg.type = "languageDetector";
const Vm = Object.assign({})
  , Ka = {};
Object.keys(Vm).forEach(u => {
    const a = u.match(/\.\/([^/]+)\/([^/]+)\.ts$/);
    if (a) {
        const [,r] = a
          , o = Vm[u];
        Ka[r] || (Ka[r] = {
            translation: {}
        }),
        o.default && (Ka[r].translation = {
            ...Ka[r].translation,
            ...o.default
        })
    }
}
);
et.use(Sg).use(Xv).init({
    lng: "en",
    fallbackLng: "en",
    debug: !1,
    resources: Ka,
    interpolation: {
        escapeValue: !1
    }
});
var Eo = {
    exports: {}
}
  , Va = {}
  , _o = {
    exports: {}
}
  , Co = {};
var Qm;
function s1() {
    return Qm || (Qm = 1,
    (function(u) {
        function a(L, X) {
            var te = L.length;
            L.push(X);
            e: for (; 0 < te; ) {
                var ve = te - 1 >>> 1
                  , _e = L[ve];
                if (0 < c(_e, X))
                    L[ve] = X,
                    L[te] = _e,
                    te = ve;
                else
                    break e
            }
        }
        function r(L) {
            return L.length === 0 ? null : L[0]
        }
        function o(L) {
            if (L.length === 0)
                return null;
            var X = L[0]
              , te = L.pop();
            if (te !== X) {
                L[0] = te;
                e: for (var ve = 0, _e = L.length, A = _e >>> 1; ve < A; ) {
                    var q = 2 * (ve + 1) - 1
                      , K = L[q]
                      , $ = q + 1
                      , ue = L[$];
                    if (0 > c(K, te))
                        $ < _e && 0 > c(ue, K) ? (L[ve] = ue,
                        L[$] = te,
                        ve = $) : (L[ve] = K,
                        L[q] = te,
                        ve = q);
                    else if ($ < _e && 0 > c(ue, te))
                        L[ve] = ue,
                        L[$] = te,
                        ve = $;
                    else
                        break e
                }
            }
            return X
        }
        function c(L, X) {
            var te = L.sortIndex - X.sortIndex;
            return te !== 0 ? te : L.id - X.id
        }
        if (u.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            u.unstable_now = function() {
                return f.now()
            }
        } else {
            var d = Date
              , m = d.now();
            u.unstable_now = function() {
                return d.now() - m
            }
        }
        var g = []
          , p = []
          , x = 1
          , v = null
          , S = 3
          , b = !1
          , E = !1
          , O = !1
          , w = !1
          , j = typeof setTimeout == "function" ? setTimeout : null
          , U = typeof clearTimeout == "function" ? clearTimeout : null
          , V = typeof setImmediate < "u" ? setImmediate : null;
        function J(L) {
            for (var X = r(p); X !== null; ) {
                if (X.callback === null)
                    o(p);
                else if (X.startTime <= L)
                    o(p),
                    X.sortIndex = X.expirationTime,
                    a(g, X);
                else
                    break;
                X = r(p)
            }
        }
        function W(L) {
            if (O = !1,
            J(L),
            !E)
                if (r(g) !== null)
                    E = !0,
                    oe || (oe = !0,
                    k());
                else {
                    var X = r(p);
                    X !== null && we(W, X.startTime - L)
                }
        }
        var oe = !1
          , I = -1
          , pe = 5
          , Ee = -1;
        function Q() {
            return w ? !0 : !(u.unstable_now() - Ee < pe)
        }
        function Z() {
            if (w = !1,
            oe) {
                var L = u.unstable_now();
                Ee = L;
                var X = !0;
                try {
                    e: {
                        E = !1,
                        O && (O = !1,
                        U(I),
                        I = -1),
                        b = !0;
                        var te = S;
                        try {
                            t: {
                                for (J(L),
                                v = r(g); v !== null && !(v.expirationTime > L && Q()); ) {
                                    var ve = v.callback;
                                    if (typeof ve == "function") {
                                        v.callback = null,
                                        S = v.priorityLevel;
                                        var _e = ve(v.expirationTime <= L);
                                        if (L = u.unstable_now(),
                                        typeof _e == "function") {
                                            v.callback = _e,
                                            J(L),
                                            X = !0;
                                            break t
                                        }
                                        v === r(g) && o(g),
                                        J(L)
                                    } else
                                        o(g);
                                    v = r(g)
                                }
                                if (v !== null)
                                    X = !0;
                                else {
                                    var A = r(p);
                                    A !== null && we(W, A.startTime - L),
                                    X = !1
                                }
                            }
                            break e
                        } finally {
                            v = null,
                            S = te,
                            b = !1
                        }
                        X = void 0
                    }
                } finally {
                    X ? k() : oe = !1
                }
            }
        }
        var k;
        if (typeof V == "function")
            k = function() {
                V(Z)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var le = new MessageChannel
              , ce = le.port2;
            le.port1.onmessage = Z,
            k = function() {
                ce.postMessage(null)
            }
        } else
            k = function() {
                j(Z, 0)
            }
            ;
        function we(L, X) {
            I = j(function() {
                L(u.unstable_now())
            }, X)
        }
        u.unstable_IdlePriority = 5,
        u.unstable_ImmediatePriority = 1,
        u.unstable_LowPriority = 4,
        u.unstable_NormalPriority = 3,
        u.unstable_Profiling = null,
        u.unstable_UserBlockingPriority = 2,
        u.unstable_cancelCallback = function(L) {
            L.callback = null
        }
        ,
        u.unstable_forceFrameRate = function(L) {
            0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : pe = 0 < L ? Math.floor(1e3 / L) : 5
        }
        ,
        u.unstable_getCurrentPriorityLevel = function() {
            return S
        }
        ,
        u.unstable_next = function(L) {
            switch (S) {
            case 1:
            case 2:
            case 3:
                var X = 3;
                break;
            default:
                X = S
            }
            var te = S;
            S = X;
            try {
                return L()
            } finally {
                S = te
            }
        }
        ,
        u.unstable_requestPaint = function() {
            w = !0
        }
        ,
        u.unstable_runWithPriority = function(L, X) {
            switch (L) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                L = 3
            }
            var te = S;
            S = L;
            try {
                return X()
            } finally {
                S = te
            }
        }
        ,
        u.unstable_scheduleCallback = function(L, X, te) {
            var ve = u.unstable_now();
            switch (typeof te == "object" && te !== null ? (te = te.delay,
            te = typeof te == "number" && 0 < te ? ve + te : ve) : te = ve,
            L) {
            case 1:
                var _e = -1;
                break;
            case 2:
                _e = 250;
                break;
            case 5:
                _e = 1073741823;
                break;
            case 4:
                _e = 1e4;
                break;
            default:
                _e = 5e3
            }
            return _e = te + _e,
            L = {
                id: x++,
                callback: X,
                priorityLevel: L,
                startTime: te,
                expirationTime: _e,
                sortIndex: -1
            },
            te > ve ? (L.sortIndex = te,
            a(p, L),
            r(g) === null && L === r(p) && (O ? (U(I),
            I = -1) : O = !0,
            we(W, te - ve))) : (L.sortIndex = _e,
            a(g, L),
            E || b || (E = !0,
            oe || (oe = !0,
            k()))),
            L
        }
        ,
        u.unstable_shouldYield = Q,
        u.unstable_wrapCallback = function(L) {
            var X = S;
            return function() {
                var te = S;
                S = X;
                try {
                    return L.apply(this, arguments)
                } finally {
                    S = te
                }
            }
        }
    }
    )(Co)),
    Co
}
var Xm;
function o1() {
    return Xm || (Xm = 1,
    _o.exports = s1()),
    _o.exports
}
var wo = {
    exports: {}
}
  , tt = {};
var Zm;
function c1() {
    if (Zm)
        return tt;
    Zm = 1;
    var u = Bo();
    function a(g) {
        var p = "https://react.dev/errors/" + g;
        if (1 < arguments.length) {
            p += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var x = 2; x < arguments.length; x++)
                p += "&args[]=" + encodeURIComponent(arguments[x])
        }
        return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function r() {}
    var o = {
        d: {
            f: r,
            r: function() {
                throw Error(a(522))
            },
            D: r,
            C: r,
            L: r,
            m: r,
            X: r,
            S: r,
            M: r
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function f(g, p, x) {
        var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: v == null ? null : "" + v,
            children: g,
            containerInfo: p,
            implementation: x
        }
    }
    var d = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function m(g, p) {
        if (g === "font")
            return "";
        if (typeof p == "string")
            return p === "use-credentials" ? p : ""
    }
    return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    tt.createPortal = function(g, p) {
        var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
            throw Error(a(299));
        return f(g, p, null, x)
    }
    ,
    tt.flushSync = function(g) {
        var p = d.T
          , x = o.p;
        try {
            if (d.T = null,
            o.p = 2,
            g)
                return g()
        } finally {
            d.T = p,
            o.p = x,
            o.d.f()
        }
    }
    ,
    tt.preconnect = function(g, p) {
        typeof g == "string" && (p ? (p = p.crossOrigin,
        p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null,
        o.d.C(g, p))
    }
    ,
    tt.prefetchDNS = function(g) {
        typeof g == "string" && o.d.D(g)
    }
    ,
    tt.preinit = function(g, p) {
        if (typeof g == "string" && p && typeof p.as == "string") {
            var x = p.as
              , v = m(x, p.crossOrigin)
              , S = typeof p.integrity == "string" ? p.integrity : void 0
              , b = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
            x === "style" ? o.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
                crossOrigin: v,
                integrity: S,
                fetchPriority: b
            }) : x === "script" && o.d.X(g, {
                crossOrigin: v,
                integrity: S,
                fetchPriority: b,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0
            })
        }
    }
    ,
    tt.preinitModule = function(g, p) {
        if (typeof g == "string")
            if (typeof p == "object" && p !== null) {
                if (p.as == null || p.as === "script") {
                    var x = m(p.as, p.crossOrigin);
                    o.d.M(g, {
                        crossOrigin: x,
                        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                        nonce: typeof p.nonce == "string" ? p.nonce : void 0
                    })
                }
            } else
                p == null && o.d.M(g)
    }
    ,
    tt.preload = function(g, p) {
        if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
            var x = p.as
              , v = m(x, p.crossOrigin);
            o.d.L(g, x, {
                crossOrigin: v,
                integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0,
                type: typeof p.type == "string" ? p.type : void 0,
                fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
                referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
                imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
                imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
                media: typeof p.media == "string" ? p.media : void 0
            })
        }
    }
    ,
    tt.preloadModule = function(g, p) {
        if (typeof g == "string")
            if (p) {
                var x = m(p.as, p.crossOrigin);
                o.d.m(g, {
                    as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
                    crossOrigin: x,
                    integrity: typeof p.integrity == "string" ? p.integrity : void 0
                })
            } else
                o.d.m(g)
    }
    ,
    tt.requestFormReset = function(g) {
        o.d.r(g)
    }
    ,
    tt.unstable_batchedUpdates = function(g, p) {
        return g(p)
    }
    ,
    tt.useFormState = function(g, p, x) {
        return d.H.useFormState(g, p, x)
    }
    ,
    tt.useFormStatus = function() {
        return d.H.useHostTransitionStatus()
    }
    ,
    tt.version = "19.2.4",
    tt
}
var Km;
function f1() {
    if (Km)
        return wo.exports;
    Km = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    wo.exports = c1(),
    wo.exports
}
var km;
function d1() {
    if (km)
        return Va;
    km = 1;
    var u = o1()
      , a = Bo()
      , r = f1();
    function o(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                t += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function f(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function d(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function m(e) {
        if (e.tag === 31) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function g(e) {
        if (f(e) !== e)
            throw Error(o(188))
    }
    function p(e) {
        var t = e.alternate;
        if (!t) {
            if (t = f(e),
            t === null)
                throw Error(o(188));
            return t !== e ? null : e
        }
        for (var n = e, l = t; ; ) {
            var i = n.return;
            if (i === null)
                break;
            var s = i.alternate;
            if (s === null) {
                if (l = i.return,
                l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (i.child === s.child) {
                for (s = i.child; s; ) {
                    if (s === n)
                        return g(i),
                        e;
                    if (s === l)
                        return g(i),
                        t;
                    s = s.sibling
                }
                throw Error(o(188))
            }
            if (n.return !== l.return)
                n = i,
                l = s;
            else {
                for (var h = !1, y = i.child; y; ) {
                    if (y === n) {
                        h = !0,
                        n = i,
                        l = s;
                        break
                    }
                    if (y === l) {
                        h = !0,
                        l = i,
                        n = s;
                        break
                    }
                    y = y.sibling
                }
                if (!h) {
                    for (y = s.child; y; ) {
                        if (y === n) {
                            h = !0,
                            n = s,
                            l = i;
                            break
                        }
                        if (y === l) {
                            h = !0,
                            l = s,
                            n = i;
                            break
                        }
                        y = y.sibling
                    }
                    if (!h)
                        throw Error(o(189))
                }
            }
            if (n.alternate !== l)
                throw Error(o(190))
        }
        if (n.tag !== 3)
            throw Error(o(188));
        return n.stateNode.current === n ? e : t
    }
    function x(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = x(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var v = Object.assign
      , S = Symbol.for("react.element")
      , b = Symbol.for("react.transitional.element")
      , E = Symbol.for("react.portal")
      , O = Symbol.for("react.fragment")
      , w = Symbol.for("react.strict_mode")
      , j = Symbol.for("react.profiler")
      , U = Symbol.for("react.consumer")
      , V = Symbol.for("react.context")
      , J = Symbol.for("react.forward_ref")
      , W = Symbol.for("react.suspense")
      , oe = Symbol.for("react.suspense_list")
      , I = Symbol.for("react.memo")
      , pe = Symbol.for("react.lazy")
      , Ee = Symbol.for("react.activity")
      , Q = Symbol.for("react.memo_cache_sentinel")
      , Z = Symbol.iterator;
    function k(e) {
        return e === null || typeof e != "object" ? null : (e = Z && e[Z] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var le = Symbol.for("react.client.reference");
    function ce(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === le ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case O:
            return "Fragment";
        case j:
            return "Profiler";
        case w:
            return "StrictMode";
        case W:
            return "Suspense";
        case oe:
            return "SuspenseList";
        case Ee:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case E:
                return "Portal";
            case V:
                return e.displayName || "Context";
            case U:
                return (e._context.displayName || "Context") + ".Consumer";
            case J:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case I:
                return t = e.displayName || null,
                t !== null ? t : ce(e.type) || "Memo";
            case pe:
                t = e._payload,
                e = e._init;
                try {
                    return ce(e(t))
                } catch {}
            }
        return null
    }
    var we = Array.isArray
      , L = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , te = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ve = []
      , _e = -1;
    function A(e) {
        return {
            current: e
        }
    }
    function q(e) {
        0 > _e || (e.current = ve[_e],
        ve[_e] = null,
        _e--)
    }
    function K(e, t) {
        _e++,
        ve[_e] = e.current,
        e.current = t
    }
    var $ = A(null)
      , ue = A(null)
      , fe = A(null)
      , Ce = A(null);
    function nt(e, t) {
        switch (K(fe, t),
        K(ue, e),
        K($, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? mh(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = mh(t),
                e = gh(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        q($),
        K($, e)
    }
    function Be() {
        q($),
        q(ue),
        q(fe)
    }
    function Zl(e) {
        e.memoizedState !== null && K(Ce, e);
        var t = $.current
          , n = gh(t, e.type);
        t !== n && (K(ue, e),
        K($, n))
    }
    function ti(e) {
        ue.current === e && (q($),
        q(ue)),
        Ce.current === e && (q(Ce),
        za._currentValue = te)
    }
    var Hu, Qo;
    function Bn(e) {
        if (Hu === void 0)
            try {
                throw Error()
            } catch (n) {
                var t = n.stack.trim().match(/\n( *(at )?)/);
                Hu = t && t[1] || "",
                Qo = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Hu + e + Qo
    }
    var qu = !1;
    function Gu(e, t) {
        if (!e || qu)
            return "";
        qu = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var Y = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(Y.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(Y, [])
                                } catch (z) {
                                    var D = z
                                }
                                Reflect.construct(e, [], Y)
                            } else {
                                try {
                                    Y.call()
                                } catch (z) {
                                    D = z
                                }
                                e.call(Y.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (z) {
                                D = z
                            }
                            (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {})
                        }
                    } catch (z) {
                        if (z && D && typeof z.stack == "string")
                            return [z.stack, D.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var s = l.DetermineComponentFrameRoot()
              , h = s[0]
              , y = s[1];
            if (h && y) {
                var _ = h.split(`
`)
                  , M = y.split(`
`);
                for (i = l = 0; l < _.length && !_[l].includes("DetermineComponentFrameRoot"); )
                    l++;
                for (; i < M.length && !M[i].includes("DetermineComponentFrameRoot"); )
                    i++;
                if (l === _.length || i === M.length)
                    for (l = _.length - 1,
                    i = M.length - 1; 1 <= l && 0 <= i && _[l] !== M[i]; )
                        i--;
                for (; 1 <= l && 0 <= i; l--,
                i--)
                    if (_[l] !== M[i]) {
                        if (l !== 1 || i !== 1)
                            do
                                if (l--,
                                i--,
                                0 > i || _[l] !== M[i]) {
                                    var B = `
` + _[l].replace(" at new ", " at ");
                                    return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)),
                                    B
                                }
                            while (1 <= l && 0 <= i);
                        break
                    }
            }
        } finally {
            qu = !1,
            Error.prepareStackTrace = n
        }
        return (n = e ? e.displayName || e.name : "") ? Bn(n) : ""
    }
    function Kg(e, t) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return Bn(e.type);
        case 16:
            return Bn("Lazy");
        case 13:
            return e.child !== t && t !== null ? Bn("Suspense Fallback") : Bn("Suspense");
        case 19:
            return Bn("SuspenseList");
        case 0:
        case 15:
            return Gu(e.type, !1);
        case 11:
            return Gu(e.type.render, !1);
        case 1:
            return Gu(e.type, !0);
        case 31:
            return Bn("Activity");
        default:
            return ""
        }
    }
    function Xo(e) {
        try {
            var t = ""
              , n = null;
            do
                t += Kg(e, n),
                n = e,
                e = e.return;
            while (e);
            return t
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var Yu = Object.prototype.hasOwnProperty
      , Vu = u.unstable_scheduleCallback
      , Qu = u.unstable_cancelCallback
      , kg = u.unstable_shouldYield
      , Jg = u.unstable_requestPaint
      , ft = u.unstable_now
      , $g = u.unstable_getCurrentPriorityLevel
      , Zo = u.unstable_ImmediatePriority
      , Ko = u.unstable_UserBlockingPriority
      , ni = u.unstable_NormalPriority
      , Fg = u.unstable_LowPriority
      , ko = u.unstable_IdlePriority
      , Wg = u.log
      , Ig = u.unstable_setDisableYieldValue
      , Kl = null
      , dt = null;
    function fn(e) {
        if (typeof Wg == "function" && Ig(e),
        dt && typeof dt.setStrictMode == "function")
            try {
                dt.setStrictMode(Kl, e)
            } catch {}
    }
    var ht = Math.clz32 ? Math.clz32 : tp
      , Pg = Math.log
      , ep = Math.LN2;
    function tp(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Pg(e) / ep | 0) | 0
    }
    var li = 256
      , ai = 262144
      , ii = 4194304;
    function Hn(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function ui(e, t, n) {
        var l = e.pendingLanes;
        if (l === 0)
            return 0;
        var i = 0
          , s = e.suspendedLanes
          , h = e.pingedLanes;
        e = e.warmLanes;
        var y = l & 134217727;
        return y !== 0 ? (l = y & ~s,
        l !== 0 ? i = Hn(l) : (h &= y,
        h !== 0 ? i = Hn(h) : n || (n = y & ~e,
        n !== 0 && (i = Hn(n))))) : (y = l & ~s,
        y !== 0 ? i = Hn(y) : h !== 0 ? i = Hn(h) : n || (n = l & ~e,
        n !== 0 && (i = Hn(n)))),
        i === 0 ? 0 : t !== 0 && t !== i && (t & s) === 0 && (s = i & -i,
        n = t & -t,
        s >= n || s === 32 && (n & 4194048) !== 0) ? t : i
    }
    function kl(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function np(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Jo() {
        var e = ii;
        return ii <<= 1,
        (ii & 62914560) === 0 && (ii = 4194304),
        e
    }
    function Xu(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function Jl(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function lp(e, t, n, l, i, s) {
        var h = e.pendingLanes;
        e.pendingLanes = n,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= n,
        e.entangledLanes &= n,
        e.errorRecoveryDisabledLanes &= n,
        e.shellSuspendCounter = 0;
        var y = e.entanglements
          , _ = e.expirationTimes
          , M = e.hiddenUpdates;
        for (n = h & ~n; 0 < n; ) {
            var B = 31 - ht(n)
              , Y = 1 << B;
            y[B] = 0,
            _[B] = -1;
            var D = M[B];
            if (D !== null)
                for (M[B] = null,
                B = 0; B < D.length; B++) {
                    var z = D[B];
                    z !== null && (z.lane &= -536870913)
                }
            n &= ~Y
        }
        l !== 0 && $o(e, l, 0),
        s !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(h & ~t))
    }
    function $o(e, t, n) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var l = 31 - ht(t);
        e.entangledLanes |= t,
        e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930
    }
    function Fo(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var l = 31 - ht(n)
              , i = 1 << l;
            i & t | e[l] & t && (e[l] |= t),
            n &= ~i
        }
    }
    function Wo(e, t) {
        var n = t & -t;
        return n = (n & 42) !== 0 ? 1 : Zu(n),
        (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    }
    function Zu(e) {
        switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function Ku(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Io() {
        var e = X.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : Hh(e.type))
    }
    function Po(e, t) {
        var n = X.p;
        try {
            return X.p = e,
            t()
        } finally {
            X.p = n
        }
    }
    var dn = Math.random().toString(36).slice(2)
      , $e = "__reactFiber$" + dn
      , at = "__reactProps$" + dn
      , nl = "__reactContainer$" + dn
      , ku = "__reactEvents$" + dn
      , ap = "__reactListeners$" + dn
      , ip = "__reactHandles$" + dn
      , ec = "__reactResources$" + dn
      , $l = "__reactMarker$" + dn;
    function Ju(e) {
        delete e[$e],
        delete e[at],
        delete e[ku],
        delete e[ap],
        delete e[ip]
    }
    function ll(e) {
        var t = e[$e];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[nl] || n[$e]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = Eh(e); e !== null; ) {
                        if (n = e[$e])
                            return n;
                        e = Eh(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function al(e) {
        if (e = e[$e] || e[nl]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function Fl(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(o(33))
    }
    function il(e) {
        var t = e[ec];
        return t || (t = e[ec] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function Ke(e) {
        e[$l] = !0
    }
    var tc = new Set
      , nc = {};
    function qn(e, t) {
        ul(e, t),
        ul(e + "Capture", t)
    }
    function ul(e, t) {
        for (nc[e] = t,
        e = 0; e < t.length; e++)
            tc.add(t[e])
    }
    var up = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , lc = {}
      , ac = {};
    function rp(e) {
        return Yu.call(ac, e) ? !0 : Yu.call(lc, e) ? !1 : up.test(e) ? ac[e] = !0 : (lc[e] = !0,
        !1)
    }
    function ri(e, t, n) {
        if (rp(t))
            if (n === null)
                e.removeAttribute(t);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var l = t.toLowerCase().slice(0, 5);
                    if (l !== "data-" && l !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + n)
            }
    }
    function si(e, t, n) {
        if (n === null)
            e.removeAttribute(t);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + n)
        }
    }
    function Qt(e, t, n, l) {
        if (l === null)
            e.removeAttribute(n);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(n);
                return
            }
            e.setAttributeNS(t, n, "" + l)
        }
    }
    function St(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function ic(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function sp(e, t, n) {
        var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
        if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var i = l.get
              , s = l.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(h) {
                    n = "" + h,
                    s.call(this, h)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(h) {
                    n = "" + h
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function $u(e) {
        if (!e._valueTracker) {
            var t = ic(e) ? "checked" : "value";
            e._valueTracker = sp(e, t, "" + e[t])
        }
    }
    function uc(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , l = "";
        return e && (l = ic(e) ? e.checked ? "true" : "false" : e.value),
        e = l,
        e !== n ? (t.setValue(e),
        !0) : !1
    }
    function oi(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var op = /[\n"\\]/g;
    function Et(e) {
        return e.replace(op, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function Fu(e, t, n, l, i, s, h, y) {
        e.name = "",
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"),
        t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + St(t)) : e.value !== "" + St(t) && (e.value = "" + St(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"),
        t != null ? Wu(e, h, St(t)) : n != null ? Wu(e, h, St(n)) : l != null && e.removeAttribute("value"),
        i == null && s != null && (e.defaultChecked = !!s),
        i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"),
        y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + St(y) : e.removeAttribute("name")
    }
    function rc(e, t, n, l, i, s, h, y) {
        if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s),
        t != null || n != null) {
            if (!(s !== "submit" && s !== "reset" || t != null)) {
                $u(e);
                return
            }
            n = n != null ? "" + St(n) : "",
            t = t != null ? "" + St(t) : n,
            y || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        l = l ?? i,
        l = typeof l != "function" && typeof l != "symbol" && !!l,
        e.checked = y ? e.checked : !!l,
        e.defaultChecked = !!l,
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h),
        $u(e)
    }
    function Wu(e, t, n) {
        t === "number" && oi(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }
    function rl(e, t, n, l) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t["$" + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty("$" + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && l && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + St(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    l && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function sc(e, t, n) {
        if (t != null && (t = "" + St(t),
        t !== e.value && (e.value = t),
        n == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = n != null ? "" + St(n) : ""
    }
    function oc(e, t, n, l) {
        if (t == null) {
            if (l != null) {
                if (n != null)
                    throw Error(o(92));
                if (we(l)) {
                    if (1 < l.length)
                        throw Error(o(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""),
            t = n
        }
        n = St(t),
        e.defaultValue = n,
        l = e.textContent,
        l === n && l !== "" && l !== null && (e.value = l),
        $u(e)
    }
    function sl(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var cp = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function cc(e, t, n) {
        var l = t.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cp.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }
    function fc(e, t, n) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (e = e.style,
        n != null) {
            for (var l in n)
                !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
            for (var i in t)
                l = t[i],
                t.hasOwnProperty(i) && n[i] !== l && cc(e, i, l)
        } else
            for (var s in t)
                t.hasOwnProperty(s) && cc(e, s, t[s])
    }
    function Iu(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var fp = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , dp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ci(e) {
        return dp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    function Xt() {}
    var Pu = null;
    function er(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var ol = null
      , cl = null;
    function dc(e) {
        var t = al(e);
        if (t && (e = t.stateNode)) {
            var n = e[at] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (Fu(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                t = n.name,
                n.type === "radio" && t != null) {
                    for (n = e; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + Et("" + t) + '"][type="radio"]'),
                    t = 0; t < n.length; t++) {
                        var l = n[t];
                        if (l !== e && l.form === e.form) {
                            var i = l[at] || null;
                            if (!i)
                                throw Error(o(90));
                            Fu(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                        }
                    }
                    for (t = 0; t < n.length; t++)
                        l = n[t],
                        l.form === e.form && uc(l)
                }
                break e;
            case "textarea":
                sc(e, n.value, n.defaultValue);
                break e;
            case "select":
                t = n.value,
                t != null && rl(e, !!n.multiple, t, !1)
            }
        }
    }
    var tr = !1;
    function hc(e, t, n) {
        if (tr)
            return e(t, n);
        tr = !0;
        try {
            var l = e(t);
            return l
        } finally {
            if (tr = !1,
            (ol !== null || cl !== null) && (Wi(),
            ol && (t = ol,
            e = cl,
            cl = ol = null,
            dc(t),
            e)))
                for (t = 0; t < e.length; t++)
                    dc(e[t])
        }
    }
    function Wl(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var l = n[at] || null;
        if (l === null)
            return null;
        n = l[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (e = e.type,
            l = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !l;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != "function")
            throw Error(o(231, t, typeof n));
        return n
    }
    var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , nr = !1;
    if (Zt)
        try {
            var Il = {};
            Object.defineProperty(Il, "passive", {
                get: function() {
                    nr = !0
                }
            }),
            window.addEventListener("test", Il, Il),
            window.removeEventListener("test", Il, Il)
        } catch {
            nr = !1
        }
    var hn = null
      , lr = null
      , fi = null;
    function mc() {
        if (fi)
            return fi;
        var e, t = lr, n = t.length, l, i = "value"in hn ? hn.value : hn.textContent, s = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var h = n - e;
        for (l = 1; l <= h && t[n - l] === i[s - l]; l++)
            ;
        return fi = i.slice(e, 1 < l ? 1 - l : void 0)
    }
    function di(e) {
        var t = e.keyCode;
        return "charCode"in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function hi() {
        return !0
    }
    function gc() {
        return !1
    }
    function it(e) {
        function t(n, l, i, s, h) {
            this._reactName = n,
            this._targetInst = i,
            this.type = l,
            this.nativeEvent = s,
            this.target = h,
            this.currentTarget = null;
            for (var y in e)
                e.hasOwnProperty(y) && (n = e[y],
                this[y] = n ? n(s) : s[y]);
            return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? hi : gc,
            this.isPropagationStopped = gc,
            this
        }
        return v(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = hi)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = hi)
            },
            persist: function() {},
            isPersistent: hi
        }),
        t
    }
    var Gn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, mi = it(Gn), Pl = v({}, Gn, {
        view: 0,
        detail: 0
    }), hp = it(Pl), ar, ir, ea, gi = v({}, Pl, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: rr,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX"in e ? e.movementX : (e !== ea && (ea && e.type === "mousemove" ? (ar = e.screenX - ea.screenX,
            ir = e.screenY - ea.screenY) : ir = ar = 0,
            ea = e),
            ar)
        },
        movementY: function(e) {
            return "movementY"in e ? e.movementY : ir
        }
    }), pc = it(gi), mp = v({}, gi, {
        dataTransfer: 0
    }), gp = it(mp), pp = v({}, Pl, {
        relatedTarget: 0
    }), ur = it(pp), yp = v({}, Gn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), vp = it(yp), xp = v({}, Gn, {
        clipboardData: function(e) {
            return "clipboardData"in e ? e.clipboardData : window.clipboardData
        }
    }), bp = it(xp), Sp = v({}, Gn, {
        data: 0
    }), yc = it(Sp), Ep = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, _p = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, Cp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function wp(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = Cp[e]) ? !!t[e] : !1
    }
    function rr() {
        return wp
    }
    var Ap = v({}, Pl, {
        key: function(e) {
            if (e.key) {
                var t = Ep[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = di(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? _p[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: rr,
        charCode: function(e) {
            return e.type === "keypress" ? di(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , Tp = it(Ap)
      , Op = v({}, gi, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , vc = it(Op)
      , Rp = v({}, Pl, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: rr
    })
      , Np = it(Rp)
      , Mp = v({}, Gn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , Dp = it(Mp)
      , jp = v({}, gi, {
        deltaX: function(e) {
            return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , zp = it(jp)
      , Lp = v({}, Gn, {
        newState: 0,
        oldState: 0
    })
      , Up = it(Lp)
      , Bp = [9, 13, 27, 32]
      , sr = Zt && "CompositionEvent"in window
      , ta = null;
    Zt && "documentMode"in document && (ta = document.documentMode);
    var Hp = Zt && "TextEvent"in window && !ta
      , xc = Zt && (!sr || ta && 8 < ta && 11 >= ta)
      , bc = " "
      , Sc = !1;
    function Ec(e, t) {
        switch (e) {
        case "keyup":
            return Bp.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function _c(e) {
        return e = e.detail,
        typeof e == "object" && "data"in e ? e.data : null
    }
    var fl = !1;
    function qp(e, t) {
        switch (e) {
        case "compositionend":
            return _c(t);
        case "keypress":
            return t.which !== 32 ? null : (Sc = !0,
            bc);
        case "textInput":
            return e = t.data,
            e === bc && Sc ? null : e;
        default:
            return null
        }
    }
    function Gp(e, t) {
        if (fl)
            return e === "compositionend" || !sr && Ec(e, t) ? (e = mc(),
            fi = lr = hn = null,
            fl = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return xc && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var Yp = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function Cc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!Yp[e.type] : t === "textarea"
    }
    function wc(e, t, n, l) {
        ol ? cl ? cl.push(l) : cl = [l] : ol = l,
        t = au(t, "onChange"),
        0 < t.length && (n = new mi("onChange","change",null,n,l),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var na = null
      , la = null;
    function Vp(e) {
        sh(e, 0)
    }
    function pi(e) {
        var t = Fl(e);
        if (uc(t))
            return e
    }
    function Ac(e, t) {
        if (e === "change")
            return t
    }
    var Tc = !1;
    if (Zt) {
        var or;
        if (Zt) {
            var cr = "oninput"in document;
            if (!cr) {
                var Oc = document.createElement("div");
                Oc.setAttribute("oninput", "return;"),
                cr = typeof Oc.oninput == "function"
            }
            or = cr
        } else
            or = !1;
        Tc = or && (!document.documentMode || 9 < document.documentMode)
    }
    function Rc() {
        na && (na.detachEvent("onpropertychange", Nc),
        la = na = null)
    }
    function Nc(e) {
        if (e.propertyName === "value" && pi(la)) {
            var t = [];
            wc(t, la, e, er(e)),
            hc(Vp, t)
        }
    }
    function Qp(e, t, n) {
        e === "focusin" ? (Rc(),
        na = t,
        la = n,
        na.attachEvent("onpropertychange", Nc)) : e === "focusout" && Rc()
    }
    function Xp(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return pi(la)
    }
    function Zp(e, t) {
        if (e === "click")
            return pi(t)
    }
    function Kp(e, t) {
        if (e === "input" || e === "change")
            return pi(t)
    }
    function kp(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var mt = typeof Object.is == "function" ? Object.is : kp;
    function aa(e, t) {
        if (mt(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var n = Object.keys(e)
          , l = Object.keys(t);
        if (n.length !== l.length)
            return !1;
        for (l = 0; l < n.length; l++) {
            var i = n[l];
            if (!Yu.call(t, i) || !mt(e[i], t[i]))
                return !1
        }
        return !0
    }
    function Mc(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Dc(e, t) {
        var n = Mc(e);
        e = 0;
        for (var l; n; ) {
            if (n.nodeType === 3) {
                if (l = e + n.textContent.length,
                e <= t && l >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = l
            }
            e: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Mc(n)
        }
    }
    function jc(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? jc(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function zc(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = oi(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = oi(e.document)
        }
        return t
    }
    function fr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var Jp = Zt && "documentMode"in document && 11 >= document.documentMode
      , dl = null
      , dr = null
      , ia = null
      , hr = !1;
    function Lc(e, t, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        hr || dl == null || dl !== oi(l) || (l = dl,
        "selectionStart"in l && fr(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        ia && aa(ia, l) || (ia = l,
        l = au(dr, "onSelect"),
        0 < l.length && (t = new mi("onSelect","select",null,t,n),
        e.push({
            event: t,
            listeners: l
        }),
        t.target = dl)))
    }
    function Yn(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
    }
    var hl = {
        animationend: Yn("Animation", "AnimationEnd"),
        animationiteration: Yn("Animation", "AnimationIteration"),
        animationstart: Yn("Animation", "AnimationStart"),
        transitionrun: Yn("Transition", "TransitionRun"),
        transitionstart: Yn("Transition", "TransitionStart"),
        transitioncancel: Yn("Transition", "TransitionCancel"),
        transitionend: Yn("Transition", "TransitionEnd")
    }
      , mr = {}
      , Uc = {};
    Zt && (Uc = document.createElement("div").style,
    "AnimationEvent"in window || (delete hl.animationend.animation,
    delete hl.animationiteration.animation,
    delete hl.animationstart.animation),
    "TransitionEvent"in window || delete hl.transitionend.transition);
    function Vn(e) {
        if (mr[e])
            return mr[e];
        if (!hl[e])
            return e;
        var t = hl[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Uc)
                return mr[e] = t[n];
        return e
    }
    var Bc = Vn("animationend")
      , Hc = Vn("animationiteration")
      , qc = Vn("animationstart")
      , $p = Vn("transitionrun")
      , Fp = Vn("transitionstart")
      , Wp = Vn("transitioncancel")
      , Gc = Vn("transitionend")
      , Yc = new Map
      , gr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    gr.push("scrollEnd");
    function Dt(e, t) {
        Yc.set(e, t),
        qn(t, [e])
    }
    var yi = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
      , _t = []
      , ml = 0
      , pr = 0;
    function vi() {
        for (var e = ml, t = pr = ml = 0; t < e; ) {
            var n = _t[t];
            _t[t++] = null;
            var l = _t[t];
            _t[t++] = null;
            var i = _t[t];
            _t[t++] = null;
            var s = _t[t];
            if (_t[t++] = null,
            l !== null && i !== null) {
                var h = l.pending;
                h === null ? i.next = i : (i.next = h.next,
                h.next = i),
                l.pending = i
            }
            s !== 0 && Vc(n, i, s)
        }
    }
    function xi(e, t, n, l) {
        _t[ml++] = e,
        _t[ml++] = t,
        _t[ml++] = n,
        _t[ml++] = l,
        pr |= l,
        e.lanes |= l,
        e = e.alternate,
        e !== null && (e.lanes |= l)
    }
    function yr(e, t, n, l) {
        return xi(e, t, n, l),
        bi(e)
    }
    function Qn(e, t) {
        return xi(e, null, null, t),
        bi(e)
    }
    function Vc(e, t, n) {
        e.lanes |= n;
        var l = e.alternate;
        l !== null && (l.lanes |= n);
        for (var i = !1, s = e.return; s !== null; )
            s.childLanes |= n,
            l = s.alternate,
            l !== null && (l.childLanes |= n),
            s.tag === 22 && (e = s.stateNode,
            e === null || e._visibility & 1 || (i = !0)),
            e = s,
            s = s.return;
        return e.tag === 3 ? (s = e.stateNode,
        i && t !== null && (i = 31 - ht(n),
        e = s.hiddenUpdates,
        l = e[i],
        l === null ? e[i] = [t] : l.push(t),
        t.lane = n | 536870912),
        s) : null
    }
    function bi(e) {
        if (50 < Ta)
            throw Ta = 0,
            As = null,
            Error(o(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var gl = {};
    function Ip(e, t, n, l) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function gt(e, t, n, l) {
        return new Ip(e,t,n,l)
    }
    function vr(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function Kt(e, t) {
        var n = e.alternate;
        return n === null ? (n = gt(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 65011712,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n.refCleanup = e.refCleanup,
        n
    }
    function Qc(e, t) {
        e.flags &= 65011714;
        var n = e.alternate;
        return n === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = n.childLanes,
        e.lanes = n.lanes,
        e.child = n.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = n.memoizedProps,
        e.memoizedState = n.memoizedState,
        e.updateQueue = n.updateQueue,
        e.type = n.type,
        t = n.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function Si(e, t, n, l, i, s) {
        var h = 0;
        if (l = e,
        typeof e == "function")
            vr(e) && (h = 1);
        else if (typeof e == "string")
            h = ly(e, n, $.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case Ee:
                return e = gt(31, n, t, i),
                e.elementType = Ee,
                e.lanes = s,
                e;
            case O:
                return Xn(n.children, i, s, t);
            case w:
                h = 8,
                i |= 24;
                break;
            case j:
                return e = gt(12, n, t, i | 2),
                e.elementType = j,
                e.lanes = s,
                e;
            case W:
                return e = gt(13, n, t, i),
                e.elementType = W,
                e.lanes = s,
                e;
            case oe:
                return e = gt(19, n, t, i),
                e.elementType = oe,
                e.lanes = s,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case V:
                        h = 10;
                        break e;
                    case U:
                        h = 9;
                        break e;
                    case J:
                        h = 11;
                        break e;
                    case I:
                        h = 14;
                        break e;
                    case pe:
                        h = 16,
                        l = null;
                        break e
                    }
                h = 29,
                n = Error(o(130, e === null ? "null" : typeof e, "")),
                l = null
            }
        return t = gt(h, n, t, i),
        t.elementType = e,
        t.type = l,
        t.lanes = s,
        t
    }
    function Xn(e, t, n, l) {
        return e = gt(7, e, l, t),
        e.lanes = n,
        e
    }
    function xr(e, t, n) {
        return e = gt(6, e, null, t),
        e.lanes = n,
        e
    }
    function Xc(e) {
        var t = gt(18, null, null, 0);
        return t.stateNode = e,
        t
    }
    function br(e, t, n) {
        return t = gt(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var Zc = new WeakMap;
    function Ct(e, t) {
        if (typeof e == "object" && e !== null) {
            var n = Zc.get(e);
            return n !== void 0 ? n : (t = {
                value: e,
                source: t,
                stack: Xo(t)
            },
            Zc.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: Xo(t)
        }
    }
    var pl = []
      , yl = 0
      , Ei = null
      , ua = 0
      , wt = []
      , At = 0
      , mn = null
      , Ut = 1
      , Bt = "";
    function kt(e, t) {
        pl[yl++] = ua,
        pl[yl++] = Ei,
        Ei = e,
        ua = t
    }
    function Kc(e, t, n) {
        wt[At++] = Ut,
        wt[At++] = Bt,
        wt[At++] = mn,
        mn = e;
        var l = Ut;
        e = Bt;
        var i = 32 - ht(l) - 1;
        l &= ~(1 << i),
        n += 1;
        var s = 32 - ht(t) + i;
        if (30 < s) {
            var h = i - i % 5;
            s = (l & (1 << h) - 1).toString(32),
            l >>= h,
            i -= h,
            Ut = 1 << 32 - ht(t) + i | n << i | l,
            Bt = s + e
        } else
            Ut = 1 << s | n << i | l,
            Bt = e
    }
    function Sr(e) {
        e.return !== null && (kt(e, 1),
        Kc(e, 1, 0))
    }
    function Er(e) {
        for (; e === Ei; )
            Ei = pl[--yl],
            pl[yl] = null,
            ua = pl[--yl],
            pl[yl] = null;
        for (; e === mn; )
            mn = wt[--At],
            wt[At] = null,
            Bt = wt[--At],
            wt[At] = null,
            Ut = wt[--At],
            wt[At] = null
    }
    function kc(e, t) {
        wt[At++] = Ut,
        wt[At++] = Bt,
        wt[At++] = mn,
        Ut = t.id,
        Bt = t.overflow,
        mn = e
    }
    var Fe = null
      , De = null
      , ye = !1
      , gn = null
      , Tt = !1
      , _r = Error(o(519));
    function pn(e) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw ra(Ct(t, e)),
        _r
    }
    function Jc(e) {
        var t = e.stateNode
          , n = e.type
          , l = e.memoizedProps;
        switch (t[$e] = e,
        t[at] = l,
        n) {
        case "dialog":
            he("cancel", t),
            he("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            he("load", t);
            break;
        case "video":
        case "audio":
            for (n = 0; n < Ra.length; n++)
                he(Ra[n], t);
            break;
        case "source":
            he("error", t);
            break;
        case "img":
        case "image":
        case "link":
            he("error", t),
            he("load", t);
            break;
        case "details":
            he("toggle", t);
            break;
        case "input":
            he("invalid", t),
            rc(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
            break;
        case "select":
            he("invalid", t);
            break;
        case "textarea":
            he("invalid", t),
            oc(t, l.value, l.defaultValue, l.children)
        }
        n = l.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || dh(t.textContent, n) ? (l.popover != null && (he("beforetoggle", t),
        he("toggle", t)),
        l.onScroll != null && he("scroll", t),
        l.onScrollEnd != null && he("scrollend", t),
        l.onClick != null && (t.onclick = Xt),
        t = !0) : t = !1,
        t || pn(e, !0)
    }
    function $c(e) {
        for (Fe = e.return; Fe; )
            switch (Fe.tag) {
            case 5:
            case 31:
            case 13:
                Tt = !1;
                return;
            case 27:
            case 3:
                Tt = !0;
                return;
            default:
                Fe = Fe.return
            }
    }
    function vl(e) {
        if (e !== Fe)
            return !1;
        if (!ye)
            return $c(e),
            ye = !0,
            !1;
        var t = e.tag, n;
        if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type,
        n = !(n !== "form" && n !== "button") || Ys(e.type, e.memoizedProps)),
        n = !n),
        n && De && pn(e),
        $c(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            De = Sh(e)
        } else if (t === 31) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            De = Sh(e)
        } else
            t === 27 ? (t = De,
            Nn(e.type) ? (e = Ks,
            Ks = null,
            De = e) : De = t) : De = Fe ? Rt(e.stateNode.nextSibling) : null;
        return !0
    }
    function Zn() {
        De = Fe = null,
        ye = !1
    }
    function Cr() {
        var e = gn;
        return e !== null && (ot === null ? ot = e : ot.push.apply(ot, e),
        gn = null),
        e
    }
    function ra(e) {
        gn === null ? gn = [e] : gn.push(e)
    }
    var wr = A(null)
      , Kn = null
      , Jt = null;
    function yn(e, t, n) {
        K(wr, t._currentValue),
        t._currentValue = n
    }
    function $t(e) {
        e._currentValue = wr.current,
        q(wr)
    }
    function Ar(e, t, n) {
        for (; e !== null; ) {
            var l = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
            e === n)
                break;
            e = e.return
        }
    }
    function Tr(e, t, n, l) {
        var i = e.child;
        for (i !== null && (i.return = e); i !== null; ) {
            var s = i.dependencies;
            if (s !== null) {
                var h = i.child;
                s = s.firstContext;
                e: for (; s !== null; ) {
                    var y = s;
                    s = i;
                    for (var _ = 0; _ < t.length; _++)
                        if (y.context === t[_]) {
                            s.lanes |= n,
                            y = s.alternate,
                            y !== null && (y.lanes |= n),
                            Ar(s.return, n, e),
                            l || (h = null);
                            break e
                        }
                    s = y.next
                }
            } else if (i.tag === 18) {
                if (h = i.return,
                h === null)
                    throw Error(o(341));
                h.lanes |= n,
                s = h.alternate,
                s !== null && (s.lanes |= n),
                Ar(h, n, e),
                h = null
            } else
                h = i.child;
            if (h !== null)
                h.return = i;
            else
                for (h = i; h !== null; ) {
                    if (h === e) {
                        h = null;
                        break
                    }
                    if (i = h.sibling,
                    i !== null) {
                        i.return = h.return,
                        h = i;
                        break
                    }
                    h = h.return
                }
            i = h
        }
    }
    function xl(e, t, n, l) {
        e = null;
        for (var i = t, s = !1; i !== null; ) {
            if (!s) {
                if ((i.flags & 524288) !== 0)
                    s = !0;
                else if ((i.flags & 262144) !== 0)
                    break
            }
            if (i.tag === 10) {
                var h = i.alternate;
                if (h === null)
                    throw Error(o(387));
                if (h = h.memoizedProps,
                h !== null) {
                    var y = i.type;
                    mt(i.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y])
                }
            } else if (i === Ce.current) {
                if (h = i.alternate,
                h === null)
                    throw Error(o(387));
                h.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(za) : e = [za])
            }
            i = i.return
        }
        e !== null && Tr(t, e, n, l),
        t.flags |= 262144
    }
    function _i(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!mt(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function kn(e) {
        Kn = e,
        Jt = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function We(e) {
        return Fc(Kn, e)
    }
    function Ci(e, t) {
        return Kn === null && kn(e),
        Fc(e, t)
    }
    function Fc(e, t) {
        var n = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: n,
            next: null
        },
        Jt === null) {
            if (e === null)
                throw Error(o(308));
            Jt = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            Jt = Jt.next = t;
        return n
    }
    var Pp = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
                e.push(l)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(n) {
                return n()
            })
        }
    }
      , e0 = u.unstable_scheduleCallback
      , t0 = u.unstable_NormalPriority
      , Ge = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Or() {
        return {
            controller: new Pp,
            data: new Map,
            refCount: 0
        }
    }
    function sa(e) {
        e.refCount--,
        e.refCount === 0 && e0(t0, function() {
            e.controller.abort()
        })
    }
    var oa = null
      , Rr = 0
      , bl = 0
      , Sl = null;
    function n0(e, t) {
        if (oa === null) {
            var n = oa = [];
            Rr = 0,
            bl = Ds(),
            Sl = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return Rr++,
        t.then(Wc, Wc),
        t
    }
    function Wc() {
        if (--Rr === 0 && oa !== null) {
            Sl !== null && (Sl.status = "fulfilled");
            var e = oa;
            oa = null,
            bl = 0,
            Sl = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function l0(e, t) {
        var n = []
          , l = {
            status: "pending",
            value: null,
            reason: null,
            then: function(i) {
                n.push(i)
            }
        };
        return e.then(function() {
            l.status = "fulfilled",
            l.value = t;
            for (var i = 0; i < n.length; i++)
                (0,
                n[i])(t)
        }, function(i) {
            for (l.status = "rejected",
            l.reason = i,
            i = 0; i < n.length; i++)
                (0,
                n[i])(void 0)
        }),
        l
    }
    var Ic = L.S;
    L.S = function(e, t) {
        Ud = ft(),
        typeof t == "object" && t !== null && typeof t.then == "function" && n0(e, t),
        Ic !== null && Ic(e, t)
    }
    ;
    var Jn = A(null);
    function Nr() {
        var e = Jn.current;
        return e !== null ? e : Me.pooledCache
    }
    function wi(e, t) {
        t === null ? K(Jn, Jn.current) : K(Jn, t.pool)
    }
    function Pc() {
        var e = Nr();
        return e === null ? null : {
            parent: Ge._currentValue,
            pool: e
        }
    }
    var El = Error(o(460))
      , Mr = Error(o(474))
      , Ai = Error(o(542))
      , Ti = {
        then: function() {}
    };
    function ef(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function tf(e, t, n) {
        switch (n = e[n],
        n === void 0 ? e.push(t) : n !== t && (t.then(Xt, Xt),
        t = n),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            lf(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(Xt, Xt);
            else {
                if (e = Me,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(o(482));
                e = t,
                e.status = "pending",
                e.then(function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "fulfilled",
                        i.value = l
                    }
                }, function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "rejected",
                        i.reason = l
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                lf(e),
                e
            }
            throw Fn = t,
            El
        }
    }
    function $n(e) {
        try {
            var t = e._init;
            return t(e._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Fn = n,
            El) : n
        }
    }
    var Fn = null;
    function nf() {
        if (Fn === null)
            throw Error(o(459));
        var e = Fn;
        return Fn = null,
        e
    }
    function lf(e) {
        if (e === El || e === Ai)
            throw Error(o(483))
    }
    var _l = null
      , ca = 0;
    function Oi(e) {
        var t = ca;
        return ca += 1,
        _l === null && (_l = []),
        tf(_l, e, t)
    }
    function fa(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function Ri(e, t) {
        throw t.$$typeof === S ? Error(o(525)) : (e = Object.prototype.toString.call(t),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function af(e) {
        function t(R, T) {
            if (e) {
                var N = R.deletions;
                N === null ? (R.deletions = [T],
                R.flags |= 16) : N.push(T)
            }
        }
        function n(R, T) {
            if (!e)
                return null;
            for (; T !== null; )
                t(R, T),
                T = T.sibling;
            return null
        }
        function l(R) {
            for (var T = new Map; R !== null; )
                R.key !== null ? T.set(R.key, R) : T.set(R.index, R),
                R = R.sibling;
            return T
        }
        function i(R, T) {
            return R = Kt(R, T),
            R.index = 0,
            R.sibling = null,
            R
        }
        function s(R, T, N) {
            return R.index = N,
            e ? (N = R.alternate,
            N !== null ? (N = N.index,
            N < T ? (R.flags |= 67108866,
            T) : N) : (R.flags |= 67108866,
            T)) : (R.flags |= 1048576,
            T)
        }
        function h(R) {
            return e && R.alternate === null && (R.flags |= 67108866),
            R
        }
        function y(R, T, N, G) {
            return T === null || T.tag !== 6 ? (T = xr(N, R.mode, G),
            T.return = R,
            T) : (T = i(T, N),
            T.return = R,
            T)
        }
        function _(R, T, N, G) {
            var ee = N.type;
            return ee === O ? B(R, T, N.props.children, G, N.key) : T !== null && (T.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === T.type) ? (T = i(T, N.props),
            fa(T, N),
            T.return = R,
            T) : (T = Si(N.type, N.key, N.props, null, R.mode, G),
            fa(T, N),
            T.return = R,
            T)
        }
        function M(R, T, N, G) {
            return T === null || T.tag !== 4 || T.stateNode.containerInfo !== N.containerInfo || T.stateNode.implementation !== N.implementation ? (T = br(N, R.mode, G),
            T.return = R,
            T) : (T = i(T, N.children || []),
            T.return = R,
            T)
        }
        function B(R, T, N, G, ee) {
            return T === null || T.tag !== 7 ? (T = Xn(N, R.mode, G, ee),
            T.return = R,
            T) : (T = i(T, N),
            T.return = R,
            T)
        }
        function Y(R, T, N) {
            if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
                return T = xr("" + T, R.mode, N),
                T.return = R,
                T;
            if (typeof T == "object" && T !== null) {
                switch (T.$$typeof) {
                case b:
                    return N = Si(T.type, T.key, T.props, null, R.mode, N),
                    fa(N, T),
                    N.return = R,
                    N;
                case E:
                    return T = br(T, R.mode, N),
                    T.return = R,
                    T;
                case pe:
                    return T = $n(T),
                    Y(R, T, N)
                }
                if (we(T) || k(T))
                    return T = Xn(T, R.mode, N, null),
                    T.return = R,
                    T;
                if (typeof T.then == "function")
                    return Y(R, Oi(T), N);
                if (T.$$typeof === V)
                    return Y(R, Ci(R, T), N);
                Ri(R, T)
            }
            return null
        }
        function D(R, T, N, G) {
            var ee = T !== null ? T.key : null;
            if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
                return ee !== null ? null : y(R, T, "" + N, G);
            if (typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case b:
                    return N.key === ee ? _(R, T, N, G) : null;
                case E:
                    return N.key === ee ? M(R, T, N, G) : null;
                case pe:
                    return N = $n(N),
                    D(R, T, N, G)
                }
                if (we(N) || k(N))
                    return ee !== null ? null : B(R, T, N, G, null);
                if (typeof N.then == "function")
                    return D(R, T, Oi(N), G);
                if (N.$$typeof === V)
                    return D(R, T, Ci(R, N), G);
                Ri(R, N)
            }
            return null
        }
        function z(R, T, N, G, ee) {
            if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
                return R = R.get(N) || null,
                y(T, R, "" + G, ee);
            if (typeof G == "object" && G !== null) {
                switch (G.$$typeof) {
                case b:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    _(T, R, G, ee);
                case E:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    M(T, R, G, ee);
                case pe:
                    return G = $n(G),
                    z(R, T, N, G, ee)
                }
                if (we(G) || k(G))
                    return R = R.get(N) || null,
                    B(T, R, G, ee, null);
                if (typeof G.then == "function")
                    return z(R, T, N, Oi(G), ee);
                if (G.$$typeof === V)
                    return z(R, T, N, Ci(T, G), ee);
                Ri(T, G)
            }
            return null
        }
        function F(R, T, N, G) {
            for (var ee = null, xe = null, P = T, se = T = 0, ge = null; P !== null && se < N.length; se++) {
                P.index > se ? (ge = P,
                P = null) : ge = P.sibling;
                var be = D(R, P, N[se], G);
                if (be === null) {
                    P === null && (P = ge);
                    break
                }
                e && P && be.alternate === null && t(R, P),
                T = s(be, T, se),
                xe === null ? ee = be : xe.sibling = be,
                xe = be,
                P = ge
            }
            if (se === N.length)
                return n(R, P),
                ye && kt(R, se),
                ee;
            if (P === null) {
                for (; se < N.length; se++)
                    P = Y(R, N[se], G),
                    P !== null && (T = s(P, T, se),
                    xe === null ? ee = P : xe.sibling = P,
                    xe = P);
                return ye && kt(R, se),
                ee
            }
            for (P = l(P); se < N.length; se++)
                ge = z(P, R, se, N[se], G),
                ge !== null && (e && ge.alternate !== null && P.delete(ge.key === null ? se : ge.key),
                T = s(ge, T, se),
                xe === null ? ee = ge : xe.sibling = ge,
                xe = ge);
            return e && P.forEach(function(Ln) {
                return t(R, Ln)
            }),
            ye && kt(R, se),
            ee
        }
        function ne(R, T, N, G) {
            if (N == null)
                throw Error(o(151));
            for (var ee = null, xe = null, P = T, se = T = 0, ge = null, be = N.next(); P !== null && !be.done; se++,
            be = N.next()) {
                P.index > se ? (ge = P,
                P = null) : ge = P.sibling;
                var Ln = D(R, P, be.value, G);
                if (Ln === null) {
                    P === null && (P = ge);
                    break
                }
                e && P && Ln.alternate === null && t(R, P),
                T = s(Ln, T, se),
                xe === null ? ee = Ln : xe.sibling = Ln,
                xe = Ln,
                P = ge
            }
            if (be.done)
                return n(R, P),
                ye && kt(R, se),
                ee;
            if (P === null) {
                for (; !be.done; se++,
                be = N.next())
                    be = Y(R, be.value, G),
                    be !== null && (T = s(be, T, se),
                    xe === null ? ee = be : xe.sibling = be,
                    xe = be);
                return ye && kt(R, se),
                ee
            }
            for (P = l(P); !be.done; se++,
            be = N.next())
                be = z(P, R, se, be.value, G),
                be !== null && (e && be.alternate !== null && P.delete(be.key === null ? se : be.key),
                T = s(be, T, se),
                xe === null ? ee = be : xe.sibling = be,
                xe = be);
            return e && P.forEach(function(my) {
                return t(R, my)
            }),
            ye && kt(R, se),
            ee
        }
        function Ne(R, T, N, G) {
            if (typeof N == "object" && N !== null && N.type === O && N.key === null && (N = N.props.children),
            typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case b:
                    e: {
                        for (var ee = N.key; T !== null; ) {
                            if (T.key === ee) {
                                if (ee = N.type,
                                ee === O) {
                                    if (T.tag === 7) {
                                        n(R, T.sibling),
                                        G = i(T, N.props.children),
                                        G.return = R,
                                        R = G;
                                        break e
                                    }
                                } else if (T.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === T.type) {
                                    n(R, T.sibling),
                                    G = i(T, N.props),
                                    fa(G, N),
                                    G.return = R,
                                    R = G;
                                    break e
                                }
                                n(R, T);
                                break
                            } else
                                t(R, T);
                            T = T.sibling
                        }
                        N.type === O ? (G = Xn(N.props.children, R.mode, G, N.key),
                        G.return = R,
                        R = G) : (G = Si(N.type, N.key, N.props, null, R.mode, G),
                        fa(G, N),
                        G.return = R,
                        R = G)
                    }
                    return h(R);
                case E:
                    e: {
                        for (ee = N.key; T !== null; ) {
                            if (T.key === ee)
                                if (T.tag === 4 && T.stateNode.containerInfo === N.containerInfo && T.stateNode.implementation === N.implementation) {
                                    n(R, T.sibling),
                                    G = i(T, N.children || []),
                                    G.return = R,
                                    R = G;
                                    break e
                                } else {
                                    n(R, T);
                                    break
                                }
                            else
                                t(R, T);
                            T = T.sibling
                        }
                        G = br(N, R.mode, G),
                        G.return = R,
                        R = G
                    }
                    return h(R);
                case pe:
                    return N = $n(N),
                    Ne(R, T, N, G)
                }
                if (we(N))
                    return F(R, T, N, G);
                if (k(N)) {
                    if (ee = k(N),
                    typeof ee != "function")
                        throw Error(o(150));
                    return N = ee.call(N),
                    ne(R, T, N, G)
                }
                if (typeof N.then == "function")
                    return Ne(R, T, Oi(N), G);
                if (N.$$typeof === V)
                    return Ne(R, T, Ci(R, N), G);
                Ri(R, N)
            }
            return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N,
            T !== null && T.tag === 6 ? (n(R, T.sibling),
            G = i(T, N),
            G.return = R,
            R = G) : (n(R, T),
            G = xr(N, R.mode, G),
            G.return = R,
            R = G),
            h(R)) : n(R, T)
        }
        return function(R, T, N, G) {
            try {
                ca = 0;
                var ee = Ne(R, T, N, G);
                return _l = null,
                ee
            } catch (P) {
                if (P === El || P === Ai)
                    throw P;
                var xe = gt(29, P, null, R.mode);
                return xe.lanes = G,
                xe.return = R,
                xe
            }
        }
    }
    var Wn = af(!0)
      , uf = af(!1)
      , vn = !1;
    function Dr(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function jr(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function xn(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function bn(e, t, n) {
        var l = e.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Se & 2) !== 0) {
            var i = l.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            l.pending = t,
            t = bi(e),
            Vc(e, null, n),
            t
        }
        return xi(e, l, t, n),
        bi(e)
    }
    function da(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (n & 4194048) !== 0)) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    function zr(e, t) {
        var n = e.updateQueue
          , l = e.alternate;
        if (l !== null && (l = l.updateQueue,
        n === l)) {
            var i = null
              , s = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var h = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    s === null ? i = s = h : s = s.next = h,
                    n = n.next
                } while (n !== null);
                s === null ? i = s = t : s = s.next = t
            } else
                i = s = t;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: s,
                shared: l.shared,
                callbacks: l.callbacks
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    var Lr = !1;
    function ha() {
        if (Lr) {
            var e = Sl;
            if (e !== null)
                throw e
        }
    }
    function ma(e, t, n, l) {
        Lr = !1;
        var i = e.updateQueue;
        vn = !1;
        var s = i.firstBaseUpdate
          , h = i.lastBaseUpdate
          , y = i.shared.pending;
        if (y !== null) {
            i.shared.pending = null;
            var _ = y
              , M = _.next;
            _.next = null,
            h === null ? s = M : h.next = M,
            h = _;
            var B = e.alternate;
            B !== null && (B = B.updateQueue,
            y = B.lastBaseUpdate,
            y !== h && (y === null ? B.firstBaseUpdate = M : y.next = M,
            B.lastBaseUpdate = _))
        }
        if (s !== null) {
            var Y = i.baseState;
            h = 0,
            B = M = _ = null,
            y = s;
            do {
                var D = y.lane & -536870913
                  , z = D !== y.lane;
                if (z ? (me & D) === D : (l & D) === D) {
                    D !== 0 && D === bl && (Lr = !0),
                    B !== null && (B = B.next = {
                        lane: 0,
                        tag: y.tag,
                        payload: y.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var F = e
                          , ne = y;
                        D = t;
                        var Ne = n;
                        switch (ne.tag) {
                        case 1:
                            if (F = ne.payload,
                            typeof F == "function") {
                                Y = F.call(Ne, Y, D);
                                break e
                            }
                            Y = F;
                            break e;
                        case 3:
                            F.flags = F.flags & -65537 | 128;
                        case 0:
                            if (F = ne.payload,
                            D = typeof F == "function" ? F.call(Ne, Y, D) : F,
                            D == null)
                                break e;
                            Y = v({}, Y, D);
                            break e;
                        case 2:
                            vn = !0
                        }
                    }
                    D = y.callback,
                    D !== null && (e.flags |= 64,
                    z && (e.flags |= 8192),
                    z = i.callbacks,
                    z === null ? i.callbacks = [D] : z.push(D))
                } else
                    z = {
                        lane: D,
                        tag: y.tag,
                        payload: y.payload,
                        callback: y.callback,
                        next: null
                    },
                    B === null ? (M = B = z,
                    _ = Y) : B = B.next = z,
                    h |= D;
                if (y = y.next,
                y === null) {
                    if (y = i.shared.pending,
                    y === null)
                        break;
                    z = y,
                    y = z.next,
                    z.next = null,
                    i.lastBaseUpdate = z,
                    i.shared.pending = null
                }
            } while (!0);
            B === null && (_ = Y),
            i.baseState = _,
            i.firstBaseUpdate = M,
            i.lastBaseUpdate = B,
            s === null && (i.shared.lanes = 0),
            wn |= h,
            e.lanes = h,
            e.memoizedState = Y
        }
    }
    function rf(e, t) {
        if (typeof e != "function")
            throw Error(o(191, e));
        e.call(t)
    }
    function sf(e, t) {
        var n = e.callbacks;
        if (n !== null)
            for (e.callbacks = null,
            e = 0; e < n.length; e++)
                rf(n[e], t)
    }
    var Cl = A(null)
      , Ni = A(0);
    function of(e, t) {
        e = an,
        K(Ni, e),
        K(Cl, t),
        an = e | t.baseLanes
    }
    function Ur() {
        K(Ni, an),
        K(Cl, Cl.current)
    }
    function Br() {
        an = Ni.current,
        q(Cl),
        q(Ni)
    }
    var pt = A(null)
      , Ot = null;
    function Sn(e) {
        var t = e.alternate;
        K(He, He.current & 1),
        K(pt, e),
        Ot === null && (t === null || Cl.current !== null || t.memoizedState !== null) && (Ot = e)
    }
    function Hr(e) {
        K(He, He.current),
        K(pt, e),
        Ot === null && (Ot = e)
    }
    function cf(e) {
        e.tag === 22 ? (K(He, He.current),
        K(pt, e),
        Ot === null && (Ot = e)) : En()
    }
    function En() {
        K(He, He.current),
        K(pt, pt.current)
    }
    function yt(e) {
        q(pt),
        Ot === e && (Ot = null),
        q(He)
    }
    var He = A(0);
    function Mi(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || Xs(n) || Zs(n)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Ft = 0
      , re = null
      , Oe = null
      , Ye = null
      , Di = !1
      , wl = !1
      , In = !1
      , ji = 0
      , ga = 0
      , Al = null
      , a0 = 0;
    function Le() {
        throw Error(o(321))
    }
    function qr(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!mt(e[n], t[n]))
                return !1;
        return !0
    }
    function Gr(e, t, n, l, i, s) {
        return Ft = s,
        re = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        L.H = e === null || e.memoizedState === null ? kf : ts,
        In = !1,
        s = n(l, i),
        In = !1,
        wl && (s = df(t, n, l, i)),
        ff(e),
        s
    }
    function ff(e) {
        L.H = va;
        var t = Oe !== null && Oe.next !== null;
        if (Ft = 0,
        Ye = Oe = re = null,
        Di = !1,
        ga = 0,
        Al = null,
        t)
            throw Error(o(300));
        e === null || Ve || (e = e.dependencies,
        e !== null && _i(e) && (Ve = !0))
    }
    function df(e, t, n, l) {
        re = e;
        var i = 0;
        do {
            if (wl && (Al = null),
            ga = 0,
            wl = !1,
            25 <= i)
                throw Error(o(301));
            if (i += 1,
            Ye = Oe = null,
            e.updateQueue != null) {
                var s = e.updateQueue;
                s.lastEffect = null,
                s.events = null,
                s.stores = null,
                s.memoCache != null && (s.memoCache.index = 0)
            }
            L.H = Jf,
            s = t(n, l)
        } while (wl);
        return s
    }
    function i0() {
        var e = L.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? pa(t) : t,
        e = e.useState()[0],
        (Oe !== null ? Oe.memoizedState : null) !== e && (re.flags |= 1024),
        t
    }
    function Yr() {
        var e = ji !== 0;
        return ji = 0,
        e
    }
    function Vr(e, t, n) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~n
    }
    function Qr(e) {
        if (Di) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            Di = !1
        }
        Ft = 0,
        Ye = Oe = re = null,
        wl = !1,
        ga = ji = 0,
        Al = null
    }
    function lt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e,
        Ye
    }
    function qe() {
        if (Oe === null) {
            var e = re.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = Oe.next;
        var t = Ye === null ? re.memoizedState : Ye.next;
        if (t !== null)
            Ye = t,
            Oe = e;
        else {
            if (e === null)
                throw re.alternate === null ? Error(o(467)) : Error(o(310));
            Oe = e,
            e = {
                memoizedState: Oe.memoizedState,
                baseState: Oe.baseState,
                baseQueue: Oe.baseQueue,
                queue: Oe.queue,
                next: null
            },
            Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e
        }
        return Ye
    }
    function zi() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function pa(e) {
        var t = ga;
        return ga += 1,
        Al === null && (Al = []),
        e = tf(Al, e, t),
        t = re,
        (Ye === null ? t.memoizedState : Ye.next) === null && (t = t.alternate,
        L.H = t === null || t.memoizedState === null ? kf : ts),
        e
    }
    function Li(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return pa(e);
            if (e.$$typeof === V)
                return We(e)
        }
        throw Error(o(438, String(e)))
    }
    function Xr(e) {
        var t = null
          , n = re.updateQueue;
        if (n !== null && (t = n.memoCache),
        t == null) {
            var l = re.alternate;
            l !== null && (l = l.updateQueue,
            l !== null && (l = l.memoCache,
            l != null && (t = {
                data: l.data.map(function(i) {
                    return i.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        n === null && (n = zi(),
        re.updateQueue = n),
        n.memoCache = t,
        n = t.data[t.index],
        n === void 0)
            for (n = t.data[t.index] = Array(e),
            l = 0; l < e; l++)
                n[l] = Q;
        return t.index++,
        n
    }
    function Wt(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Ui(e) {
        var t = qe();
        return Zr(t, Oe, e)
    }
    function Zr(e, t, n) {
        var l = e.queue;
        if (l === null)
            throw Error(o(311));
        l.lastRenderedReducer = n;
        var i = e.baseQueue
          , s = l.pending;
        if (s !== null) {
            if (i !== null) {
                var h = i.next;
                i.next = s.next,
                s.next = h
            }
            t.baseQueue = i = s,
            l.pending = null
        }
        if (s = e.baseState,
        i === null)
            e.memoizedState = s;
        else {
            t = i.next;
            var y = h = null
              , _ = null
              , M = t
              , B = !1;
            do {
                var Y = M.lane & -536870913;
                if (Y !== M.lane ? (me & Y) === Y : (Ft & Y) === Y) {
                    var D = M.revertLane;
                    if (D === 0)
                        _ !== null && (_ = _.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        }),
                        Y === bl && (B = !0);
                    else if ((Ft & D) === D) {
                        M = M.next,
                        D === bl && (B = !0);
                        continue
                    } else
                        Y = {
                            lane: 0,
                            revertLane: M.revertLane,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        },
                        _ === null ? (y = _ = Y,
                        h = s) : _ = _.next = Y,
                        re.lanes |= D,
                        wn |= D;
                    Y = M.action,
                    In && n(s, Y),
                    s = M.hasEagerState ? M.eagerState : n(s, Y)
                } else
                    D = {
                        lane: Y,
                        revertLane: M.revertLane,
                        gesture: M.gesture,
                        action: M.action,
                        hasEagerState: M.hasEagerState,
                        eagerState: M.eagerState,
                        next: null
                    },
                    _ === null ? (y = _ = D,
                    h = s) : _ = _.next = D,
                    re.lanes |= Y,
                    wn |= Y;
                M = M.next
            } while (M !== null && M !== t);
            if (_ === null ? h = s : _.next = y,
            !mt(s, e.memoizedState) && (Ve = !0,
            B && (n = Sl,
            n !== null)))
                throw n;
            e.memoizedState = s,
            e.baseState = h,
            e.baseQueue = _,
            l.lastRenderedState = s
        }
        return i === null && (l.lanes = 0),
        [e.memoizedState, l.dispatch]
    }
    function Kr(e) {
        var t = qe()
          , n = t.queue;
        if (n === null)
            throw Error(o(311));
        n.lastRenderedReducer = e;
        var l = n.dispatch
          , i = n.pending
          , s = t.memoizedState;
        if (i !== null) {
            n.pending = null;
            var h = i = i.next;
            do
                s = e(s, h.action),
                h = h.next;
            while (h !== i);
            mt(s, t.memoizedState) || (Ve = !0),
            t.memoizedState = s,
            t.baseQueue === null && (t.baseState = s),
            n.lastRenderedState = s
        }
        return [s, l]
    }
    function hf(e, t, n) {
        var l = re
          , i = qe()
          , s = ye;
        if (s) {
            if (n === void 0)
                throw Error(o(407));
            n = n()
        } else
            n = t();
        var h = !mt((Oe || i).memoizedState, n);
        if (h && (i.memoizedState = n,
        Ve = !0),
        i = i.queue,
        $r(pf.bind(null, l, i, e), [e]),
        i.getSnapshot !== t || h || Ye !== null && Ye.memoizedState.tag & 1) {
            if (l.flags |= 2048,
            Tl(9, {
                destroy: void 0
            }, gf.bind(null, l, i, n, t), null),
            Me === null)
                throw Error(o(349));
            s || (Ft & 127) !== 0 || mf(l, t, n)
        }
        return n
    }
    function mf(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = re.updateQueue,
        t === null ? (t = zi(),
        re.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function gf(e, t, n, l) {
        t.value = n,
        t.getSnapshot = l,
        yf(t) && vf(e)
    }
    function pf(e, t, n) {
        return n(function() {
            yf(t) && vf(e)
        })
    }
    function yf(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !mt(e, n)
        } catch {
            return !0
        }
    }
    function vf(e) {
        var t = Qn(e, 2);
        t !== null && ct(t, e, 2)
    }
    function kr(e) {
        var t = lt();
        if (typeof e == "function") {
            var n = e;
            if (e = n(),
            In) {
                fn(!0);
                try {
                    n()
                } finally {
                    fn(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Wt,
            lastRenderedState: e
        },
        t
    }
    function xf(e, t, n, l) {
        return e.baseState = n,
        Zr(e, Oe, typeof l == "function" ? l : Wt)
    }
    function u0(e, t, n, l, i) {
        if (qi(e))
            throw Error(o(485));
        if (e = t.action,
        e !== null) {
            var s = {
                payload: i,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(h) {
                    s.listeners.push(h)
                }
            };
            L.T !== null ? n(!0) : s.isTransition = !1,
            l(s),
            n = t.pending,
            n === null ? (s.next = t.pending = s,
            bf(t, s)) : (s.next = n.next,
            t.pending = n.next = s)
        }
    }
    function bf(e, t) {
        var n = t.action
          , l = t.payload
          , i = e.state;
        if (t.isTransition) {
            var s = L.T
              , h = {};
            L.T = h;
            try {
                var y = n(i, l)
                  , _ = L.S;
                _ !== null && _(h, y),
                Sf(e, t, y)
            } catch (M) {
                Jr(e, t, M)
            } finally {
                s !== null && h.types !== null && (s.types = h.types),
                L.T = s
            }
        } else
            try {
                s = n(i, l),
                Sf(e, t, s)
            } catch (M) {
                Jr(e, t, M)
            }
    }
    function Sf(e, t, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            Ef(e, t, l)
        }, function(l) {
            return Jr(e, t, l)
        }) : Ef(e, t, n)
    }
    function Ef(e, t, n) {
        t.status = "fulfilled",
        t.value = n,
        _f(t),
        e.state = n,
        t = e.pending,
        t !== null && (n = t.next,
        n === t ? e.pending = null : (n = n.next,
        t.next = n,
        bf(e, n)))
    }
    function Jr(e, t, n) {
        var l = e.pending;
        if (e.pending = null,
        l !== null) {
            l = l.next;
            do
                t.status = "rejected",
                t.reason = n,
                _f(t),
                t = t.next;
            while (t !== l)
        }
        e.action = null
    }
    function _f(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function Cf(e, t) {
        return t
    }
    function wf(e, t) {
        if (ye) {
            var n = Me.formState;
            if (n !== null) {
                e: {
                    var l = re;
                    if (ye) {
                        if (De) {
                            t: {
                                for (var i = De, s = Tt; i.nodeType !== 8; ) {
                                    if (!s) {
                                        i = null;
                                        break t
                                    }
                                    if (i = Rt(i.nextSibling),
                                    i === null) {
                                        i = null;
                                        break t
                                    }
                                }
                                s = i.data,
                                i = s === "F!" || s === "F" ? i : null
                            }
                            if (i) {
                                De = Rt(i.nextSibling),
                                l = i.data === "F!";
                                break e
                            }
                        }
                        pn(l)
                    }
                    l = !1
                }
                l && (t = n[0])
            }
        }
        return n = lt(),
        n.memoizedState = n.baseState = t,
        l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Cf,
            lastRenderedState: t
        },
        n.queue = l,
        n = Xf.bind(null, re, l),
        l.dispatch = n,
        l = kr(!1),
        s = es.bind(null, re, !1, l.queue),
        l = lt(),
        i = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        l.queue = i,
        n = u0.bind(null, re, i, s, n),
        i.dispatch = n,
        l.memoizedState = e,
        [t, n, !1]
    }
    function Af(e) {
        var t = qe();
        return Tf(t, Oe, e)
    }
    function Tf(e, t, n) {
        if (t = Zr(e, t, Cf)[0],
        e = Ui(Wt)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var l = pa(t)
            } catch (h) {
                throw h === El ? Ai : h
            }
        else
            l = t;
        t = qe();
        var i = t.queue
          , s = i.dispatch;
        return n !== t.memoizedState && (re.flags |= 2048,
        Tl(9, {
            destroy: void 0
        }, r0.bind(null, i, n), null)),
        [l, s, e]
    }
    function r0(e, t) {
        e.action = t
    }
    function Of(e) {
        var t = qe()
          , n = Oe;
        if (n !== null)
            return Tf(t, n, e);
        qe(),
        t = t.memoizedState,
        n = qe();
        var l = n.queue.dispatch;
        return n.memoizedState = e,
        [t, l, !1]
    }
    function Tl(e, t, n, l) {
        return e = {
            tag: e,
            create: n,
            deps: l,
            inst: t,
            next: null
        },
        t = re.updateQueue,
        t === null && (t = zi(),
        re.updateQueue = t),
        n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (l = n.next,
        n.next = e,
        e.next = l,
        t.lastEffect = e),
        e
    }
    function Rf() {
        return qe().memoizedState
    }
    function Bi(e, t, n, l) {
        var i = lt();
        re.flags |= e,
        i.memoizedState = Tl(1 | t, {
            destroy: void 0
        }, n, l === void 0 ? null : l)
    }
    function Hi(e, t, n, l) {
        var i = qe();
        l = l === void 0 ? null : l;
        var s = i.memoizedState.inst;
        Oe !== null && l !== null && qr(l, Oe.memoizedState.deps) ? i.memoizedState = Tl(t, s, n, l) : (re.flags |= e,
        i.memoizedState = Tl(1 | t, s, n, l))
    }
    function Nf(e, t) {
        Bi(8390656, 8, e, t)
    }
    function $r(e, t) {
        Hi(2048, 8, e, t)
    }
    function s0(e) {
        re.flags |= 4;
        var t = re.updateQueue;
        if (t === null)
            t = zi(),
            re.updateQueue = t,
            t.events = [e];
        else {
            var n = t.events;
            n === null ? t.events = [e] : n.push(e)
        }
    }
    function Mf(e) {
        var t = qe().memoizedState;
        return s0({
            ref: t,
            nextImpl: e
        }),
        function() {
            if ((Se & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function Df(e, t) {
        return Hi(4, 2, e, t)
    }
    function jf(e, t) {
        return Hi(4, 4, e, t)
    }
    function zf(e, t) {
        if (typeof t == "function") {
            e = e();
            var n = t(e);
            return function() {
                typeof n == "function" ? n() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function Lf(e, t, n) {
        n = n != null ? n.concat([e]) : null,
        Hi(4, 4, zf.bind(null, t, e), n)
    }
    function Fr() {}
    function Uf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        return t !== null && qr(t, l[1]) ? l[0] : (n.memoizedState = [e, t],
        e)
    }
    function Bf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        if (t !== null && qr(t, l[1]))
            return l[0];
        if (l = e(),
        In) {
            fn(!0);
            try {
                e()
            } finally {
                fn(!1)
            }
        }
        return n.memoizedState = [l, t],
        l
    }
    function Wr(e, t, n) {
        return n === void 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n,
        e = Hd(),
        re.lanes |= e,
        wn |= e,
        n)
    }
    function Hf(e, t, n, l) {
        return mt(n, t) ? n : Cl.current !== null ? (e = Wr(e, n, l),
        mt(e, t) || (Ve = !0),
        e) : (Ft & 42) === 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? (Ve = !0,
        e.memoizedState = n) : (e = Hd(),
        re.lanes |= e,
        wn |= e,
        t)
    }
    function qf(e, t, n, l, i) {
        var s = X.p;
        X.p = s !== 0 && 8 > s ? s : 8;
        var h = L.T
          , y = {};
        L.T = y,
        es(e, !1, t, n);
        try {
            var _ = i()
              , M = L.S;
            if (M !== null && M(y, _),
            _ !== null && typeof _ == "object" && typeof _.then == "function") {
                var B = l0(_, l);
                ya(e, t, B, bt(e))
            } else
                ya(e, t, l, bt(e))
        } catch (Y) {
            ya(e, t, {
                then: function() {},
                status: "rejected",
                reason: Y
            }, bt())
        } finally {
            X.p = s,
            h !== null && y.types !== null && (h.types = y.types),
            L.T = h
        }
    }
    function o0() {}
    function Ir(e, t, n, l) {
        if (e.tag !== 5)
            throw Error(o(476));
        var i = Gf(e).queue;
        qf(e, i, t, te, n === null ? o0 : function() {
            return Yf(e),
            n(l)
        }
        )
    }
    function Gf(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: te,
            baseState: te,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: te
            },
            next: null
        };
        var n = {};
        return t.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: n
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function Yf(e) {
        var t = Gf(e);
        t.next === null && (t = e.alternate.memoizedState),
        ya(e, t.next.queue, {}, bt())
    }
    function Pr() {
        return We(za)
    }
    function Vf() {
        return qe().memoizedState
    }
    function Qf() {
        return qe().memoizedState
    }
    function c0(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var n = bt();
                e = xn(n);
                var l = bn(t, e, n);
                l !== null && (ct(l, t, n),
                da(l, t, n)),
                t = {
                    cache: Or()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function f0(e, t, n) {
        var l = bt();
        n = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e) ? Zf(t, n) : (n = yr(e, t, n, l),
        n !== null && (ct(n, e, l),
        Kf(n, t, l)))
    }
    function Xf(e, t, n) {
        var l = bt();
        ya(e, t, n, l)
    }
    function ya(e, t, n, l) {
        var i = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (qi(e))
            Zf(t, i);
        else {
            var s = e.alternate;
            if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
            s !== null))
                try {
                    var h = t.lastRenderedState
                      , y = s(h, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = y,
                    mt(y, h))
                        return xi(e, t, i, 0),
                        Me === null && vi(),
                        !1
                } catch {}
            if (n = yr(e, t, i, l),
            n !== null)
                return ct(n, e, l),
                Kf(n, t, l),
                !0
        }
        return !1
    }
    function es(e, t, n, l) {
        if (l = {
            lane: 2,
            revertLane: Ds(),
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e)) {
            if (t)
                throw Error(o(479))
        } else
            t = yr(e, n, l, 2),
            t !== null && ct(t, e, 2)
    }
    function qi(e) {
        var t = e.alternate;
        return e === re || t !== null && t === re
    }
    function Zf(e, t) {
        wl = Di = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function Kf(e, t, n) {
        if ((n & 4194048) !== 0) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    var va = {
        readContext: We,
        use: Li,
        useCallback: Le,
        useContext: Le,
        useEffect: Le,
        useImperativeHandle: Le,
        useLayoutEffect: Le,
        useInsertionEffect: Le,
        useMemo: Le,
        useReducer: Le,
        useRef: Le,
        useState: Le,
        useDebugValue: Le,
        useDeferredValue: Le,
        useTransition: Le,
        useSyncExternalStore: Le,
        useId: Le,
        useHostTransitionStatus: Le,
        useFormState: Le,
        useActionState: Le,
        useOptimistic: Le,
        useMemoCache: Le,
        useCacheRefresh: Le
    };
    va.useEffectEvent = Le;
    var kf = {
        readContext: We,
        use: Li,
        useCallback: function(e, t) {
            return lt().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: We,
        useEffect: Nf,
        useImperativeHandle: function(e, t, n) {
            n = n != null ? n.concat([e]) : null,
            Bi(4194308, 4, zf.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Bi(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            Bi(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = lt();
            t = t === void 0 ? null : t;
            var l = e();
            if (In) {
                fn(!0);
                try {
                    e()
                } finally {
                    fn(!1)
                }
            }
            return n.memoizedState = [l, t],
            l
        },
        useReducer: function(e, t, n) {
            var l = lt();
            if (n !== void 0) {
                var i = n(t);
                if (In) {
                    fn(!0);
                    try {
                        n(t)
                    } finally {
                        fn(!1)
                    }
                }
            } else
                i = t;
            return l.memoizedState = l.baseState = i,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: i
            },
            l.queue = e,
            e = e.dispatch = f0.bind(null, re, e),
            [l.memoizedState, e]
        },
        useRef: function(e) {
            var t = lt();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = kr(e);
            var t = e.queue
              , n = Xf.bind(null, re, t);
            return t.dispatch = n,
            [e.memoizedState, n]
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = lt();
            return Wr(n, e, t)
        },
        useTransition: function() {
            var e = kr(!1);
            return e = qf.bind(null, re, e.queue, !0, !1),
            lt().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, n) {
            var l = re
              , i = lt();
            if (ye) {
                if (n === void 0)
                    throw Error(o(407));
                n = n()
            } else {
                if (n = t(),
                Me === null)
                    throw Error(o(349));
                (me & 127) !== 0 || mf(l, t, n)
            }
            i.memoizedState = n;
            var s = {
                value: n,
                getSnapshot: t
            };
            return i.queue = s,
            Nf(pf.bind(null, l, s, e), [e]),
            l.flags |= 2048,
            Tl(9, {
                destroy: void 0
            }, gf.bind(null, l, s, n, t), null),
            n
        },
        useId: function() {
            var e = lt()
              , t = Me.identifierPrefix;
            if (ye) {
                var n = Bt
                  , l = Ut;
                n = (l & ~(1 << 32 - ht(l) - 1)).toString(32) + n,
                t = "_" + t + "R_" + n,
                n = ji++,
                0 < n && (t += "H" + n.toString(32)),
                t += "_"
            } else
                n = a0++,
                t = "_" + t + "r_" + n.toString(32) + "_";
            return e.memoizedState = t
        },
        useHostTransitionStatus: Pr,
        useFormState: wf,
        useActionState: wf,
        useOptimistic: function(e) {
            var t = lt();
            t.memoizedState = t.baseState = e;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = n,
            t = es.bind(null, re, !0, n),
            n.dispatch = t,
            [e, t]
        },
        useMemoCache: Xr,
        useCacheRefresh: function() {
            return lt().memoizedState = c0.bind(null, re)
        },
        useEffectEvent: function(e) {
            var t = lt()
              , n = {
                impl: e
            };
            return t.memoizedState = n,
            function() {
                if ((Se & 2) !== 0)
                    throw Error(o(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , ts = {
        readContext: We,
        use: Li,
        useCallback: Uf,
        useContext: We,
        useEffect: $r,
        useImperativeHandle: Lf,
        useInsertionEffect: Df,
        useLayoutEffect: jf,
        useMemo: Bf,
        useReducer: Ui,
        useRef: Rf,
        useState: function() {
            return Ui(Wt)
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Hf(n, Oe.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Ui(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Pr,
        useFormState: Af,
        useActionState: Af,
        useOptimistic: function(e, t) {
            var n = qe();
            return xf(n, Oe, e, t)
        },
        useMemoCache: Xr,
        useCacheRefresh: Qf
    };
    ts.useEffectEvent = Mf;
    var Jf = {
        readContext: We,
        use: Li,
        useCallback: Uf,
        useContext: We,
        useEffect: $r,
        useImperativeHandle: Lf,
        useInsertionEffect: Df,
        useLayoutEffect: jf,
        useMemo: Bf,
        useReducer: Kr,
        useRef: Rf,
        useState: function() {
            return Kr(Wt)
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Oe === null ? Wr(n, e, t) : Hf(n, Oe.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Kr(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Pr,
        useFormState: Of,
        useActionState: Of,
        useOptimistic: function(e, t) {
            var n = qe();
            return Oe !== null ? xf(n, Oe, e, t) : (n.baseState = e,
            [e, n.queue.dispatch])
        },
        useMemoCache: Xr,
        useCacheRefresh: Qf
    };
    Jf.useEffectEvent = Mf;
    function ns(e, t, n, l) {
        t = e.memoizedState,
        n = n(l, t),
        n = n == null ? t : v({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var ls = {
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var l = bt()
              , i = xn(l);
            i.payload = t,
            n != null && (i.callback = n),
            t = bn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var l = bt()
              , i = xn(l);
            i.tag = 1,
            i.payload = t,
            n != null && (i.callback = n),
            t = bn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = bt()
              , l = xn(n);
            l.tag = 2,
            t != null && (l.callback = t),
            t = bn(e, l, n),
            t !== null && (ct(t, e, n),
            da(t, e, n))
        }
    };
    function $f(e, t, n, l, i, s, h) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, h) : t.prototype && t.prototype.isPureReactComponent ? !aa(n, l) || !aa(i, s) : !0
    }
    function Ff(e, t, n, l) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l),
        t.state !== e && ls.enqueueReplaceState(t, t.state, null)
    }
    function Pn(e, t) {
        var n = t;
        if ("ref"in t) {
            n = {};
            for (var l in t)
                l !== "ref" && (n[l] = t[l])
        }
        if (e = e.defaultProps) {
            n === t && (n = v({}, n));
            for (var i in e)
                n[i] === void 0 && (n[i] = e[i])
        }
        return n
    }
    function Wf(e) {
        yi(e)
    }
    function If(e) {
        console.error(e)
    }
    function Pf(e) {
        yi(e)
    }
    function Gi(e, t) {
        try {
            var n = e.onUncaughtError;
            n(t.value, {
                componentStack: t.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }
    function ed(e, t, n) {
        try {
            var l = e.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (i) {
            setTimeout(function() {
                throw i
            })
        }
    }
    function as(e, t, n) {
        return n = xn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            Gi(e, t)
        }
        ,
        n
    }
    function td(e) {
        return e = xn(e),
        e.tag = 3,
        e
    }
    function nd(e, t, n, l) {
        var i = n.type.getDerivedStateFromError;
        if (typeof i == "function") {
            var s = l.value;
            e.payload = function() {
                return i(s)
            }
            ,
            e.callback = function() {
                ed(t, n, l)
            }
        }
        var h = n.stateNode;
        h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
            ed(t, n, l),
            typeof i != "function" && (An === null ? An = new Set([this]) : An.add(this));
            var y = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: y !== null ? y : ""
            })
        }
        )
    }
    function d0(e, t, n, l, i) {
        if (n.flags |= 32768,
        l !== null && typeof l == "object" && typeof l.then == "function") {
            if (t = n.alternate,
            t !== null && xl(t, n, i, !0),
            n = pt.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return Ot === null ? Ii() : n.alternate === null && Ue === 0 && (Ue = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = i,
                    l === Ti ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? n.updateQueue = new Set([l]) : t.add(l),
                    Rs(e, l, i)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    l === Ti ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l])
                    },
                    n.updateQueue = t) : (n = t.retryQueue,
                    n === null ? t.retryQueue = new Set([l]) : n.add(l)),
                    Rs(e, l, i)),
                    !1
                }
                throw Error(o(435, n.tag))
            }
            return Rs(e, l, i),
            Ii(),
            !1
        }
        if (ye)
            return t = pt.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = i,
            l !== _r && (e = Error(o(422), {
                cause: l
            }),
            ra(Ct(e, n)))) : (l !== _r && (t = Error(o(423), {
                cause: l
            }),
            ra(Ct(t, n))),
            e = e.current.alternate,
            e.flags |= 65536,
            i &= -i,
            e.lanes |= i,
            l = Ct(l, n),
            i = as(e.stateNode, l, i),
            zr(e, i),
            Ue !== 4 && (Ue = 2)),
            !1;
        var s = Error(o(520), {
            cause: l
        });
        if (s = Ct(s, n),
        Aa === null ? Aa = [s] : Aa.push(s),
        Ue !== 4 && (Ue = 2),
        t === null)
            return !0;
        l = Ct(l, n),
        n = t;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                e = i & -i,
                n.lanes |= e,
                e = as(n.stateNode, l, e),
                zr(n, e),
                !1;
            case 1:
                if (t = n.type,
                s = n.stateNode,
                (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (An === null || !An.has(s))))
                    return n.flags |= 65536,
                    i &= -i,
                    n.lanes |= i,
                    i = td(i),
                    nd(i, e, n, l),
                    zr(n, i),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var is = Error(o(461))
      , Ve = !1;
    function Ie(e, t, n, l) {
        t.child = e === null ? uf(t, null, n, l) : Wn(t, e.child, n, l)
    }
    function ld(e, t, n, l, i) {
        n = n.render;
        var s = t.ref;
        if ("ref"in l) {
            var h = {};
            for (var y in l)
                y !== "ref" && (h[y] = l[y])
        } else
            h = l;
        return kn(t),
        l = Gr(e, t, n, h, s, i),
        y = Yr(),
        e !== null && !Ve ? (Vr(e, t, i),
        It(e, t, i)) : (ye && y && Sr(t),
        t.flags |= 1,
        Ie(e, t, l, i),
        t.child)
    }
    function ad(e, t, n, l, i) {
        if (e === null) {
            var s = n.type;
            return typeof s == "function" && !vr(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15,
            t.type = s,
            id(e, t, s, l, i)) : (e = Si(n.type, null, l, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (s = e.child,
        !hs(e, i)) {
            var h = s.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : aa,
            n(h, l) && e.ref === t.ref)
                return It(e, t, i)
        }
        return t.flags |= 1,
        e = Kt(s, l),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function id(e, t, n, l, i) {
        if (e !== null) {
            var s = e.memoizedProps;
            if (aa(s, l) && e.ref === t.ref)
                if (Ve = !1,
                t.pendingProps = l = s,
                hs(e, i))
                    (e.flags & 131072) !== 0 && (Ve = !0);
                else
                    return t.lanes = e.lanes,
                    It(e, t, i)
        }
        return us(e, t, n, l, i)
    }
    function ud(e, t, n, l) {
        var i = l.children
          , s = e !== null ? e.memoizedState : null;
        if (e === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (s = s !== null ? s.baseLanes | n : n,
                e !== null) {
                    for (l = t.child = e.child,
                    i = 0; l !== null; )
                        i = i | l.lanes | l.childLanes,
                        l = l.sibling;
                    l = i & ~s
                } else
                    l = 0,
                    t.child = null;
                return rd(e, t, s, n, l)
            }
            if ((n & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && wi(t, s !== null ? s.cachePool : null),
                s !== null ? of(t, s) : Ur(),
                cf(t);
            else
                return l = t.lanes = 536870912,
                rd(e, t, s !== null ? s.baseLanes | n : n, n, l)
        } else
            s !== null ? (wi(t, s.cachePool),
            of(t, s),
            En(),
            t.memoizedState = null) : (e !== null && wi(t, null),
            Ur(),
            En());
        return Ie(e, t, i, n),
        t.child
    }
    function xa(e, t) {
        return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function rd(e, t, n, l, i) {
        var s = Nr();
        return s = s === null ? null : {
            parent: Ge._currentValue,
            pool: s
        },
        t.memoizedState = {
            baseLanes: n,
            cachePool: s
        },
        e !== null && wi(t, null),
        Ur(),
        cf(t),
        e !== null && xl(e, t, l, !0),
        t.childLanes = i,
        null
    }
    function Yi(e, t) {
        return t = Qi({
            mode: t.mode,
            children: t.children
        }, e.mode),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function sd(e, t, n) {
        return Wn(t, e.child, null, n),
        e = Yi(t, t.pendingProps),
        e.flags |= 2,
        yt(t),
        t.memoizedState = null,
        e
    }
    function h0(e, t, n) {
        var l = t.pendingProps
          , i = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        e === null) {
            if (ye) {
                if (l.mode === "hidden")
                    return e = Yi(t, l),
                    t.lanes = 536870912,
                    xa(null, e);
                if (Hr(t),
                (e = De) ? (e = bh(e, Tt),
                e = e !== null && e.data === "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                De = null)) : e = null,
                e === null)
                    throw pn(t);
                return t.lanes = 536870912,
                null
            }
            return Yi(t, l)
        }
        var s = e.memoizedState;
        if (s !== null) {
            var h = s.dehydrated;
            if (Hr(t),
            i)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = sd(e, t, n);
                else if (t.memoizedState !== null)
                    t.child = e.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (Ve || xl(e, t, n, !1),
            i = (n & e.childLanes) !== 0,
            Ve || i) {
                if (l = Me,
                l !== null && (h = Wo(l, n),
                h !== 0 && h !== s.retryLane))
                    throw s.retryLane = h,
                    Qn(e, h),
                    ct(l, e, h),
                    is;
                Ii(),
                t = sd(e, t, n)
            } else
                e = s.treeContext,
                De = Rt(h.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                Tt = !1,
                e !== null && kc(t, e),
                t = Yi(t, l),
                t.flags |= 4096;
            return t
        }
        return e = Kt(e.child, {
            mode: l.mode,
            children: l.children
        }),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Vi(e, t) {
        var n = t.ref;
        if (n === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(o(284));
            (e === null || e.ref !== n) && (t.flags |= 4194816)
        }
    }
    function us(e, t, n, l, i) {
        return kn(t),
        n = Gr(e, t, n, l, void 0, i),
        l = Yr(),
        e !== null && !Ve ? (Vr(e, t, i),
        It(e, t, i)) : (ye && l && Sr(t),
        t.flags |= 1,
        Ie(e, t, n, i),
        t.child)
    }
    function od(e, t, n, l, i, s) {
        return kn(t),
        t.updateQueue = null,
        n = df(t, l, n, i),
        ff(e),
        l = Yr(),
        e !== null && !Ve ? (Vr(e, t, s),
        It(e, t, s)) : (ye && l && Sr(t),
        t.flags |= 1,
        Ie(e, t, n, s),
        t.child)
    }
    function cd(e, t, n, l, i) {
        if (kn(t),
        t.stateNode === null) {
            var s = gl
              , h = n.contextType;
            typeof h == "object" && h !== null && (s = We(h)),
            s = new n(l,s),
            t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
            s.updater = ls,
            t.stateNode = s,
            s._reactInternals = t,
            s = t.stateNode,
            s.props = l,
            s.state = t.memoizedState,
            s.refs = {},
            Dr(t),
            h = n.contextType,
            s.context = typeof h == "object" && h !== null ? We(h) : gl,
            s.state = t.memoizedState,
            h = n.getDerivedStateFromProps,
            typeof h == "function" && (ns(t, n, h, l),
            s.state = t.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (h = s.state,
            typeof s.componentWillMount == "function" && s.componentWillMount(),
            typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
            h !== s.state && ls.enqueueReplaceState(s, s.state, null),
            ma(t, l, s, i),
            ha(),
            s.state = t.memoizedState),
            typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            l = !0
        } else if (e === null) {
            s = t.stateNode;
            var y = t.memoizedProps
              , _ = Pn(n, y);
            s.props = _;
            var M = s.context
              , B = n.contextType;
            h = gl,
            typeof B == "object" && B !== null && (h = We(B));
            var Y = n.getDerivedStateFromProps;
            B = typeof Y == "function" || typeof s.getSnapshotBeforeUpdate == "function",
            y = t.pendingProps !== y,
            B || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (y || M !== h) && Ff(t, s, l, h),
            vn = !1;
            var D = t.memoizedState;
            s.state = D,
            ma(t, l, s, i),
            ha(),
            M = t.memoizedState,
            y || D !== M || vn ? (typeof Y == "function" && (ns(t, n, Y, l),
            M = t.memoizedState),
            (_ = vn || $f(t, n, _, l, D, M, h)) ? (B || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
            typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
            typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = l,
            t.memoizedState = M),
            s.props = l,
            s.state = M,
            s.context = h,
            l = _) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            l = !1)
        } else {
            s = t.stateNode,
            jr(e, t),
            h = t.memoizedProps,
            B = Pn(n, h),
            s.props = B,
            Y = t.pendingProps,
            D = s.context,
            M = n.contextType,
            _ = gl,
            typeof M == "object" && M !== null && (_ = We(M)),
            y = n.getDerivedStateFromProps,
            (M = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (h !== Y || D !== _) && Ff(t, s, l, _),
            vn = !1,
            D = t.memoizedState,
            s.state = D,
            ma(t, l, s, i),
            ha();
            var z = t.memoizedState;
            h !== Y || D !== z || vn || e !== null && e.dependencies !== null && _i(e.dependencies) ? (typeof y == "function" && (ns(t, n, y, l),
            z = t.memoizedState),
            (B = vn || $f(t, n, B, l, D, z, _) || e !== null && e.dependencies !== null && _i(e.dependencies)) ? (M || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, z, _),
            typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(l, z, _)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = l,
            t.memoizedState = z),
            s.props = l,
            s.state = z,
            s.context = _,
            l = B) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024),
            l = !1)
        }
        return s = l,
        Vi(e, t),
        l = (t.flags & 128) !== 0,
        s || l ? (s = t.stateNode,
        n = l && typeof n.getDerivedStateFromError != "function" ? null : s.render(),
        t.flags |= 1,
        e !== null && l ? (t.child = Wn(t, e.child, null, i),
        t.child = Wn(t, null, n, i)) : Ie(e, t, n, i),
        t.memoizedState = s.state,
        e = t.child) : e = It(e, t, i),
        e
    }
    function fd(e, t, n, l) {
        return Zn(),
        t.flags |= 256,
        Ie(e, t, n, l),
        t.child
    }
    var rs = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function ss(e) {
        return {
            baseLanes: e,
            cachePool: Pc()
        }
    }
    function os(e, t, n) {
        return e = e !== null ? e.childLanes & ~n : 0,
        t && (e |= xt),
        e
    }
    function dd(e, t, n) {
        var l = t.pendingProps, i = !1, s = (t.flags & 128) !== 0, h;
        if ((h = s) || (h = e !== null && e.memoizedState === null ? !1 : (He.current & 2) !== 0),
        h && (i = !0,
        t.flags &= -129),
        h = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (ye) {
                if (i ? Sn(t) : En(),
                (e = De) ? (e = bh(e, Tt),
                e = e !== null && e.data !== "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                De = null)) : e = null,
                e === null)
                    throw pn(t);
                return Zs(e) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var y = l.children;
            return l = l.fallback,
            i ? (En(),
            i = t.mode,
            y = Qi({
                mode: "hidden",
                children: y
            }, i),
            l = Xn(l, i, n, null),
            y.return = t,
            l.return = t,
            y.sibling = l,
            t.child = y,
            l = t.child,
            l.memoizedState = ss(n),
            l.childLanes = os(e, h, n),
            t.memoizedState = rs,
            xa(null, l)) : (Sn(t),
            cs(t, y))
        }
        var _ = e.memoizedState;
        if (_ !== null && (y = _.dehydrated,
        y !== null)) {
            if (s)
                t.flags & 256 ? (Sn(t),
                t.flags &= -257,
                t = fs(e, t, n)) : t.memoizedState !== null ? (En(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (En(),
                y = l.fallback,
                i = t.mode,
                l = Qi({
                    mode: "visible",
                    children: l.children
                }, i),
                y = Xn(y, i, n, null),
                y.flags |= 2,
                l.return = t,
                y.return = t,
                l.sibling = y,
                t.child = l,
                Wn(t, e.child, null, n),
                l = t.child,
                l.memoizedState = ss(n),
                l.childLanes = os(e, h, n),
                t.memoizedState = rs,
                t = xa(null, l));
            else if (Sn(t),
            Zs(y)) {
                if (h = y.nextSibling && y.nextSibling.dataset,
                h)
                    var M = h.dgst;
                h = M,
                l = Error(o(419)),
                l.stack = "",
                l.digest = h,
                ra({
                    value: l,
                    source: null,
                    stack: null
                }),
                t = fs(e, t, n)
            } else if (Ve || xl(e, t, n, !1),
            h = (n & e.childLanes) !== 0,
            Ve || h) {
                if (h = Me,
                h !== null && (l = Wo(h, n),
                l !== 0 && l !== _.retryLane))
                    throw _.retryLane = l,
                    Qn(e, l),
                    ct(h, e, l),
                    is;
                Xs(y) || Ii(),
                t = fs(e, t, n)
            } else
                Xs(y) ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = _.treeContext,
                De = Rt(y.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                Tt = !1,
                e !== null && kc(t, e),
                t = cs(t, l.children),
                t.flags |= 4096);
            return t
        }
        return i ? (En(),
        y = l.fallback,
        i = t.mode,
        _ = e.child,
        M = _.sibling,
        l = Kt(_, {
            mode: "hidden",
            children: l.children
        }),
        l.subtreeFlags = _.subtreeFlags & 65011712,
        M !== null ? y = Kt(M, y) : (y = Xn(y, i, n, null),
        y.flags |= 2),
        y.return = t,
        l.return = t,
        l.sibling = y,
        t.child = l,
        xa(null, l),
        l = t.child,
        y = e.child.memoizedState,
        y === null ? y = ss(n) : (i = y.cachePool,
        i !== null ? (_ = Ge._currentValue,
        i = i.parent !== _ ? {
            parent: _,
            pool: _
        } : i) : i = Pc(),
        y = {
            baseLanes: y.baseLanes | n,
            cachePool: i
        }),
        l.memoizedState = y,
        l.childLanes = os(e, h, n),
        t.memoizedState = rs,
        xa(e.child, l)) : (Sn(t),
        n = e.child,
        e = n.sibling,
        n = Kt(n, {
            mode: "visible",
            children: l.children
        }),
        n.return = t,
        n.sibling = null,
        e !== null && (h = t.deletions,
        h === null ? (t.deletions = [e],
        t.flags |= 16) : h.push(e)),
        t.child = n,
        t.memoizedState = null,
        n)
    }
    function cs(e, t) {
        return t = Qi({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Qi(e, t) {
        return e = gt(22, e, null, t),
        e.lanes = 0,
        e
    }
    function fs(e, t, n) {
        return Wn(t, e.child, null, n),
        e = cs(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function hd(e, t, n) {
        e.lanes |= t;
        var l = e.alternate;
        l !== null && (l.lanes |= t),
        Ar(e.return, t, n)
    }
    function ds(e, t, n, l, i, s) {
        var h = e.memoizedState;
        h === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: i,
            treeForkCount: s
        } : (h.isBackwards = t,
        h.rendering = null,
        h.renderingStartTime = 0,
        h.last = l,
        h.tail = n,
        h.tailMode = i,
        h.treeForkCount = s)
    }
    function md(e, t, n) {
        var l = t.pendingProps
          , i = l.revealOrder
          , s = l.tail;
        l = l.children;
        var h = He.current
          , y = (h & 2) !== 0;
        if (y ? (h = h & 1 | 2,
        t.flags |= 128) : h &= 1,
        K(He, h),
        Ie(e, t, l, n),
        l = ye ? ua : 0,
        !y && e !== null && (e.flags & 128) !== 0)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && hd(e, n, t);
                else if (e.tag === 19)
                    hd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && Mi(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            ds(t, !1, i, n, s, l);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && Mi(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            ds(t, !0, n, null, s, l);
            break;
        case "together":
            ds(t, !1, null, null, void 0, l);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function It(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        wn |= t.lanes,
        (n & t.childLanes) === 0)
            if (e !== null) {
                if (xl(e, t, n, !1),
                (n & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (e = t.child,
            n = Kt(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = Kt(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function hs(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && _i(e)))
    }
    function m0(e, t, n) {
        switch (t.tag) {
        case 3:
            nt(t, t.stateNode.containerInfo),
            yn(t, Ge, e.memoizedState.cache),
            Zn();
            break;
        case 27:
        case 5:
            Zl(t);
            break;
        case 4:
            nt(t, t.stateNode.containerInfo);
            break;
        case 10:
            yn(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                Hr(t),
                null;
            break;
        case 13:
            var l = t.memoizedState;
            if (l !== null)
                return l.dehydrated !== null ? (Sn(t),
                t.flags |= 128,
                null) : (n & t.child.childLanes) !== 0 ? dd(e, t, n) : (Sn(t),
                e = It(e, t, n),
                e !== null ? e.sibling : null);
            Sn(t);
            break;
        case 19:
            var i = (e.flags & 128) !== 0;
            if (l = (n & t.childLanes) !== 0,
            l || (xl(e, t, n, !1),
            l = (n & t.childLanes) !== 0),
            i) {
                if (l)
                    return md(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            K(He, He.current),
            l)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            ud(e, t, n, t.pendingProps);
        case 24:
            yn(t, Ge, e.memoizedState.cache)
        }
        return It(e, t, n)
    }
    function gd(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                Ve = !0;
            else {
                if (!hs(e, n) && (t.flags & 128) === 0)
                    return Ve = !1,
                    m0(e, t, n);
                Ve = (e.flags & 131072) !== 0
            }
        else
            Ve = !1,
            ye && (t.flags & 1048576) !== 0 && Kc(t, ua, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                var l = t.pendingProps;
                if (e = $n(t.elementType),
                t.type = e,
                typeof e == "function")
                    vr(e) ? (l = Pn(e, l),
                    t.tag = 1,
                    t = cd(null, t, e, l, n)) : (t.tag = 0,
                    t = us(null, t, e, l, n));
                else {
                    if (e != null) {
                        var i = e.$$typeof;
                        if (i === J) {
                            t.tag = 11,
                            t = ld(null, t, e, l, n);
                            break e
                        } else if (i === I) {
                            t.tag = 14,
                            t = ad(null, t, e, l, n);
                            break e
                        }
                    }
                    throw t = ce(e) || e,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return us(e, t, t.type, t.pendingProps, n);
        case 1:
            return l = t.type,
            i = Pn(l, t.pendingProps),
            cd(e, t, l, i, n);
        case 3:
            e: {
                if (nt(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(o(387));
                l = t.pendingProps;
                var s = t.memoizedState;
                i = s.element,
                jr(e, t),
                ma(t, l, null, n);
                var h = t.memoizedState;
                if (l = h.cache,
                yn(t, Ge, l),
                l !== s.cache && Tr(t, [Ge], n, !0),
                ha(),
                l = h.element,
                s.isDehydrated)
                    if (s = {
                        element: l,
                        isDehydrated: !1,
                        cache: h.cache
                    },
                    t.updateQueue.baseState = s,
                    t.memoizedState = s,
                    t.flags & 256) {
                        t = fd(e, t, l, n);
                        break e
                    } else if (l !== i) {
                        i = Ct(Error(o(424)), t),
                        ra(i),
                        t = fd(e, t, l, n);
                        break e
                    } else
                        for (e = t.stateNode.containerInfo,
                        e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e,
                        De = Rt(e.firstChild),
                        Fe = t,
                        ye = !0,
                        gn = null,
                        Tt = !0,
                        n = uf(t, null, l, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (Zn(),
                    l === i) {
                        t = It(e, t, n);
                        break e
                    }
                    Ie(e, t, l, n)
                }
                t = t.child
            }
            return t;
        case 26:
            return Vi(e, t),
            e === null ? (n = Ah(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ye || (n = t.type,
            e = t.pendingProps,
            l = iu(fe.current).createElement(n),
            l[$e] = t,
            l[at] = e,
            Pe(l, n, e),
            Ke(l),
            t.stateNode = l) : t.memoizedState = Ah(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return Zl(t),
            e === null && ye && (l = t.stateNode = _h(t.type, t.pendingProps, fe.current),
            Fe = t,
            Tt = !0,
            i = De,
            Nn(t.type) ? (Ks = i,
            De = Rt(l.firstChild)) : De = i),
            Ie(e, t, t.pendingProps.children, n),
            Vi(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && ye && ((i = l = De) && (l = X0(l, t.type, t.pendingProps, Tt),
            l !== null ? (t.stateNode = l,
            Fe = t,
            De = Rt(l.firstChild),
            Tt = !1,
            i = !0) : i = !1),
            i || pn(t)),
            Zl(t),
            i = t.type,
            s = t.pendingProps,
            h = e !== null ? e.memoizedProps : null,
            l = s.children,
            Ys(i, s) ? l = null : h !== null && Ys(i, h) && (t.flags |= 32),
            t.memoizedState !== null && (i = Gr(e, t, i0, null, null, n),
            za._currentValue = i),
            Vi(e, t),
            Ie(e, t, l, n),
            t.child;
        case 6:
            return e === null && ye && ((e = n = De) && (n = Z0(n, t.pendingProps, Tt),
            n !== null ? (t.stateNode = n,
            Fe = t,
            De = null,
            e = !0) : e = !1),
            e || pn(t)),
            null;
        case 13:
            return dd(e, t, n);
        case 4:
            return nt(t, t.stateNode.containerInfo),
            l = t.pendingProps,
            e === null ? t.child = Wn(t, null, l, n) : Ie(e, t, l, n),
            t.child;
        case 11:
            return ld(e, t, t.type, t.pendingProps, n);
        case 7:
            return Ie(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            return l = t.pendingProps,
            yn(t, t.type, l.value),
            Ie(e, t, l.children, n),
            t.child;
        case 9:
            return i = t.type._context,
            l = t.pendingProps.children,
            kn(t),
            i = We(i),
            l = l(i),
            t.flags |= 1,
            Ie(e, t, l, n),
            t.child;
        case 14:
            return ad(e, t, t.type, t.pendingProps, n);
        case 15:
            return id(e, t, t.type, t.pendingProps, n);
        case 19:
            return md(e, t, n);
        case 31:
            return h0(e, t, n);
        case 22:
            return ud(e, t, n, t.pendingProps);
        case 24:
            return kn(t),
            l = We(Ge),
            e === null ? (i = Nr(),
            i === null && (i = Me,
            s = Or(),
            i.pooledCache = s,
            s.refCount++,
            s !== null && (i.pooledCacheLanes |= n),
            i = s),
            t.memoizedState = {
                parent: l,
                cache: i
            },
            Dr(t),
            yn(t, Ge, i)) : ((e.lanes & n) !== 0 && (jr(e, t),
            ma(t, null, null, n),
            ha()),
            i = e.memoizedState,
            s = t.memoizedState,
            i.parent !== l ? (i = {
                parent: l,
                cache: l
            },
            t.memoizedState = i,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i),
            yn(t, Ge, l)) : (l = s.cache,
            yn(t, Ge, l),
            l !== i.cache && Tr(t, [Ge], n, !0))),
            Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function Pt(e) {
        e.flags |= 4
    }
    function ms(e, t, n, l, i) {
        if ((t = (e.mode & 32) !== 0) && (t = !1),
        t) {
            if (e.flags |= 16777216,
            (i & 335544128) === i)
                if (e.stateNode.complete)
                    e.flags |= 8192;
                else if (Vd())
                    e.flags |= 8192;
                else
                    throw Fn = Ti,
                    Mr
        } else
            e.flags &= -16777217
    }
    function pd(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !Mh(t))
            if (Vd())
                e.flags |= 8192;
            else
                throw Fn = Ti,
                Mr
    }
    function Xi(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? Jo() : 536870912,
        e.lanes |= t,
        Ml |= t)
    }
    function ba(e, t) {
        if (!ye)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var l = null; n !== null; )
                    n.alternate !== null && (l = n),
                    n = n.sibling;
                l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
            }
    }
    function je(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , l = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags & 65011712,
                l |= i.flags & 65011712,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags,
                l |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= l,
        e.childLanes = n,
        t
    }
    function g0(e, t, n) {
        var l = t.pendingProps;
        switch (Er(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return je(t),
            null;
        case 1:
            return je(t),
            null;
        case 3:
            return n = t.stateNode,
            l = null,
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            $t(Ge),
            Be(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (e === null || e.child === null) && (vl(t) ? Pt(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            Cr())),
            je(t),
            null;
        case 26:
            var i = t.type
              , s = t.memoizedState;
            return e === null ? (Pt(t),
            s !== null ? (je(t),
            pd(t, s)) : (je(t),
            ms(t, i, null, l, n))) : s ? s !== e.memoizedState ? (Pt(t),
            je(t),
            pd(t, s)) : (je(t),
            t.flags &= -16777217) : (e = e.memoizedProps,
            e !== l && Pt(t),
            je(t),
            ms(t, i, e, l, n)),
            null;
        case 27:
            if (ti(t),
            n = fe.current,
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && Pt(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return je(t),
                    null
                }
                e = $.current,
                vl(t) ? Jc(t) : (e = _h(i, l, n),
                t.stateNode = e,
                Pt(t))
            }
            return je(t),
            null;
        case 5:
            if (ti(t),
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && Pt(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return je(t),
                    null
                }
                if (s = $.current,
                vl(t))
                    Jc(t);
                else {
                    var h = iu(fe.current);
                    switch (s) {
                    case 1:
                        s = h.createElementNS("http://www.w3.org/2000/svg", i);
                        break;
                    case 2:
                        s = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                        break;
                    default:
                        switch (i) {
                        case "svg":
                            s = h.createElementNS("http://www.w3.org/2000/svg", i);
                            break;
                        case "math":
                            s = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                            break;
                        case "script":
                            s = h.createElement("div"),
                            s.innerHTML = "<script><\/script>",
                            s = s.removeChild(s.firstChild);
                            break;
                        case "select":
                            s = typeof l.is == "string" ? h.createElement("select", {
                                is: l.is
                            }) : h.createElement("select"),
                            l.multiple ? s.multiple = !0 : l.size && (s.size = l.size);
                            break;
                        default:
                            s = typeof l.is == "string" ? h.createElement(i, {
                                is: l.is
                            }) : h.createElement(i)
                        }
                    }
                    s[$e] = t,
                    s[at] = l;
                    e: for (h = t.child; h !== null; ) {
                        if (h.tag === 5 || h.tag === 6)
                            s.appendChild(h.stateNode);
                        else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                            h.child.return = h,
                            h = h.child;
                            continue
                        }
                        if (h === t)
                            break e;
                        for (; h.sibling === null; ) {
                            if (h.return === null || h.return === t)
                                break e;
                            h = h.return
                        }
                        h.sibling.return = h.return,
                        h = h.sibling
                    }
                    t.stateNode = s;
                    e: switch (Pe(s, i, l),
                    i) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        l = !!l.autoFocus;
                        break e;
                    case "img":
                        l = !0;
                        break e;
                    default:
                        l = !1
                    }
                    l && Pt(t)
                }
            }
            return je(t),
            ms(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== l && Pt(t);
            else {
                if (typeof l != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (e = fe.current,
                vl(t)) {
                    if (e = t.stateNode,
                    n = t.memoizedProps,
                    l = null,
                    i = Fe,
                    i !== null)
                        switch (i.tag) {
                        case 27:
                        case 5:
                            l = i.memoizedProps
                        }
                    e[$e] = t,
                    e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || dh(e.nodeValue, n)),
                    e || pn(t, !0)
                } else
                    e = iu(e).createTextNode(l),
                    e[$e] = t,
                    t.stateNode = e
            }
            return je(t),
            null;
        case 31:
            if (n = t.memoizedState,
            e === null || e.memoizedState !== null) {
                if (l = vl(t),
                n !== null) {
                    if (e === null) {
                        if (!l)
                            throw Error(o(318));
                        if (e = t.memoizedState,
                        e = e !== null ? e.dehydrated : null,
                        !e)
                            throw Error(o(557));
                        e[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    je(t),
                    e = !1
                } else
                    n = Cr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                    e = !0;
                if (!e)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return je(t),
            null;
        case 13:
            if (l = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (i = vl(t),
                l !== null && l.dehydrated !== null) {
                    if (e === null) {
                        if (!i)
                            throw Error(o(318));
                        if (i = t.memoizedState,
                        i = i !== null ? i.dehydrated : null,
                        !i)
                            throw Error(o(317));
                        i[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    je(t),
                    i = !1
                } else
                    i = Cr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i),
                    i = !0;
                if (!i)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null)
            }
            return yt(t),
            (t.flags & 128) !== 0 ? (t.lanes = n,
            t) : (n = l !== null,
            e = e !== null && e.memoizedState !== null,
            n && (l = t.child,
            i = null,
            l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool),
            s = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool),
            s !== i && (l.flags |= 2048)),
            n !== e && n && (t.child.flags |= 8192),
            Xi(t, t.updateQueue),
            je(t),
            null);
        case 4:
            return Be(),
            e === null && Us(t.stateNode.containerInfo),
            je(t),
            null;
        case 10:
            return $t(t.type),
            je(t),
            null;
        case 19:
            if (q(He),
            l = t.memoizedState,
            l === null)
                return je(t),
                null;
            if (i = (t.flags & 128) !== 0,
            s = l.rendering,
            s === null)
                if (i)
                    ba(l, !1);
                else {
                    if (Ue !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (s = Mi(e),
                            s !== null) {
                                for (t.flags |= 128,
                                ba(l, !1),
                                e = s.updateQueue,
                                t.updateQueue = e,
                                Xi(t, e),
                                t.subtreeFlags = 0,
                                e = n,
                                n = t.child; n !== null; )
                                    Qc(n, e),
                                    n = n.sibling;
                                return K(He, He.current & 1 | 2),
                                ye && kt(t, l.treeForkCount),
                                t.child
                            }
                            e = e.sibling
                        }
                    l.tail !== null && ft() > $i && (t.flags |= 128,
                    i = !0,
                    ba(l, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = Mi(s),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        Xi(t, e),
                        ba(l, !0),
                        l.tail === null && l.tailMode === "hidden" && !s.alternate && !ye)
                            return je(t),
                            null
                    } else
                        2 * ft() - l.renderingStartTime > $i && n !== 536870912 && (t.flags |= 128,
                        i = !0,
                        ba(l, !1),
                        t.lanes = 4194304);
                l.isBackwards ? (s.sibling = t.child,
                t.child = s) : (e = l.last,
                e !== null ? e.sibling = s : t.child = s,
                l.last = s)
            }
            return l.tail !== null ? (e = l.tail,
            l.rendering = e,
            l.tail = e.sibling,
            l.renderingStartTime = ft(),
            e.sibling = null,
            n = He.current,
            K(He, i ? n & 1 | 2 : n & 1),
            ye && kt(t, l.treeForkCount),
            e) : (je(t),
            null);
        case 22:
        case 23:
            return yt(t),
            Br(),
            l = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192),
            l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (je(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : je(t),
            n = t.updateQueue,
            n !== null && Xi(t, n.retryQueue),
            n = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
            l = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            l !== n && (t.flags |= 2048),
            e !== null && q(Jn),
            null;
        case 24:
            return n = null,
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            $t(Ge),
            je(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function p0(e, t) {
        switch (Er(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return $t(Ge),
            Be(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return ti(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (yt(t),
                t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 13:
            if (yt(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return q(He),
            null;
        case 4:
            return Be(),
            null;
        case 10:
            return $t(t.type),
            null;
        case 22:
        case 23:
            return yt(t),
            Br(),
            e !== null && q(Jn),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return $t(Ge),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function yd(e, t) {
        switch (Er(t),
        t.tag) {
        case 3:
            $t(Ge),
            Be();
            break;
        case 26:
        case 27:
        case 5:
            ti(t);
            break;
        case 4:
            Be();
            break;
        case 31:
            t.memoizedState !== null && yt(t);
            break;
        case 13:
            yt(t);
            break;
        case 19:
            q(He);
            break;
        case 10:
            $t(t.type);
            break;
        case 22:
        case 23:
            yt(t),
            Br(),
            e !== null && q(Jn);
            break;
        case 24:
            $t(Ge)
        }
    }
    function Sa(e, t) {
        try {
            var n = t.updateQueue
              , l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var i = l.next;
                n = i;
                do {
                    if ((n.tag & e) === e) {
                        l = void 0;
                        var s = n.create
                          , h = n.inst;
                        l = s(),
                        h.destroy = l
                    }
                    n = n.next
                } while (n !== i)
            }
        } catch (y) {
            Te(t, t.return, y)
        }
    }
    function _n(e, t, n) {
        try {
            var l = t.updateQueue
              , i = l !== null ? l.lastEffect : null;
            if (i !== null) {
                var s = i.next;
                l = s;
                do {
                    if ((l.tag & e) === e) {
                        var h = l.inst
                          , y = h.destroy;
                        if (y !== void 0) {
                            h.destroy = void 0,
                            i = t;
                            var _ = n
                              , M = y;
                            try {
                                M()
                            } catch (B) {
                                Te(i, _, B)
                            }
                        }
                    }
                    l = l.next
                } while (l !== s)
            }
        } catch (B) {
            Te(t, t.return, B)
        }
    }
    function vd(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var n = e.stateNode;
            try {
                sf(t, n)
            } catch (l) {
                Te(e, e.return, l)
            }
        }
    }
    function xd(e, t, n) {
        n.props = Pn(e.type, e.memoizedProps),
        n.state = e.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            Te(e, t, l)
        }
    }
    function Ea(e, t) {
        try {
            var n = e.ref;
            if (n !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var l = e.stateNode;
                    break;
                case 30:
                    l = e.stateNode;
                    break;
                default:
                    l = e.stateNode
                }
                typeof n == "function" ? e.refCleanup = n(l) : n.current = l
            }
        } catch (i) {
            Te(e, t, i)
        }
    }
    function Ht(e, t) {
        var n = e.ref
          , l = e.refCleanup;
        if (n !== null)
            if (typeof l == "function")
                try {
                    l()
                } catch (i) {
                    Te(e, t, i)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (i) {
                    Te(e, t, i)
                }
            else
                n.current = null
    }
    function bd(e) {
        var t = e.type
          , n = e.memoizedProps
          , l = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && l.focus();
                break e;
            case "img":
                n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        } catch (i) {
            Te(e, e.return, i)
        }
    }
    function gs(e, t, n) {
        try {
            var l = e.stateNode;
            H0(l, e.type, n, t),
            l[at] = t
        } catch (i) {
            Te(e, e.return, i)
        }
    }
    function Sd(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Nn(e.type) || e.tag === 4
    }
    function ps(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || Sd(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && Nn(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function ys(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            t.appendChild(e),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = Xt));
        else if (l !== 4 && (l === 27 && Nn(e.type) && (n = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (ys(e, t, n),
            e = e.sibling; e !== null; )
                ys(e, t, n),
                e = e.sibling
    }
    function Zi(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (l !== 4 && (l === 27 && Nn(e.type) && (n = e.stateNode),
        e = e.child,
        e !== null))
            for (Zi(e, t, n),
            e = e.sibling; e !== null; )
                Zi(e, t, n),
                e = e.sibling
    }
    function Ed(e) {
        var t = e.stateNode
          , n = e.memoizedProps;
        try {
            for (var l = e.type, i = t.attributes; i.length; )
                t.removeAttributeNode(i[0]);
            Pe(t, l, n),
            t[$e] = e,
            t[at] = n
        } catch (s) {
            Te(e, e.return, s)
        }
    }
    var en = !1
      , Qe = !1
      , vs = !1
      , _d = typeof WeakSet == "function" ? WeakSet : Set
      , ke = null;
    function y0(e, t) {
        if (e = e.containerInfo,
        qs = du,
        e = zc(e),
        fr(e)) {
            if ("selectionStart"in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var l = n.getSelection && n.getSelection();
                    if (l && l.rangeCount !== 0) {
                        n = l.anchorNode;
                        var i = l.anchorOffset
                          , s = l.focusNode;
                        l = l.focusOffset;
                        try {
                            n.nodeType,
                            s.nodeType
                        } catch {
                            n = null;
                            break e
                        }
                        var h = 0
                          , y = -1
                          , _ = -1
                          , M = 0
                          , B = 0
                          , Y = e
                          , D = null;
                        t: for (; ; ) {
                            for (var z; Y !== n || i !== 0 && Y.nodeType !== 3 || (y = h + i),
                            Y !== s || l !== 0 && Y.nodeType !== 3 || (_ = h + l),
                            Y.nodeType === 3 && (h += Y.nodeValue.length),
                            (z = Y.firstChild) !== null; )
                                D = Y,
                                Y = z;
                            for (; ; ) {
                                if (Y === e)
                                    break t;
                                if (D === n && ++M === i && (y = h),
                                D === s && ++B === l && (_ = h),
                                (z = Y.nextSibling) !== null)
                                    break;
                                Y = D,
                                D = Y.parentNode
                            }
                            Y = z
                        }
                        n = y === -1 || _ === -1 ? null : {
                            start: y,
                            end: _
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (Gs = {
            focusedElem: e,
            selectionRange: n
        },
        du = !1,
        ke = t; ke !== null; )
            if (t = ke,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                ke = e;
            else
                for (; ke !== null; ) {
                    switch (t = ke,
                    s = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        if ((e & 4) !== 0 && (e = t.updateQueue,
                        e = e !== null ? e.events : null,
                        e !== null))
                            for (n = 0; n < e.length; n++)
                                i = e[n],
                                i.ref.impl = i.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && s !== null) {
                            e = void 0,
                            n = t,
                            i = s.memoizedProps,
                            s = s.memoizedState,
                            l = n.stateNode;
                            try {
                                var F = Pn(n.type, i);
                                e = l.getSnapshotBeforeUpdate(F, s),
                                l.__reactInternalSnapshotBeforeUpdate = e
                            } catch (ne) {
                                Te(n, n.return, ne)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            n = e.nodeType,
                            n === 9)
                                Qs(e);
                            else if (n === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Qs(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        ke = e;
                        break
                    }
                    ke = t.return
                }
    }
    function Cd(e, t, n) {
        var l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            nn(e, n),
            l & 4 && Sa(5, n);
            break;
        case 1:
            if (nn(e, n),
            l & 4)
                if (e = n.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (h) {
                        Te(n, n.return, h)
                    }
                else {
                    var i = Pn(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (h) {
                        Te(n, n.return, h)
                    }
                }
            l & 64 && vd(n),
            l & 512 && Ea(n, n.return);
            break;
        case 3:
            if (nn(e, n),
            l & 64 && (e = n.updateQueue,
            e !== null)) {
                if (t = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        t = n.child.stateNode;
                        break;
                    case 1:
                        t = n.child.stateNode
                    }
                try {
                    sf(e, t)
                } catch (h) {
                    Te(n, n.return, h)
                }
            }
            break;
        case 27:
            t === null && l & 4 && Ed(n);
        case 26:
        case 5:
            nn(e, n),
            t === null && l & 4 && bd(n),
            l & 512 && Ea(n, n.return);
            break;
        case 12:
            nn(e, n);
            break;
        case 31:
            nn(e, n),
            l & 4 && Td(e, n);
            break;
        case 13:
            nn(e, n),
            l & 4 && Od(e, n),
            l & 64 && (e = n.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (n = A0.bind(null, n),
            K0(e, n))));
            break;
        case 22:
            if (l = n.memoizedState !== null || en,
            !l) {
                t = t !== null && t.memoizedState !== null || Qe,
                i = en;
                var s = Qe;
                en = l,
                (Qe = t) && !s ? ln(e, n, (n.subtreeFlags & 8772) !== 0) : nn(e, n),
                en = i,
                Qe = s
            }
            break;
        case 30:
            break;
        default:
            nn(e, n)
        }
    }
    function wd(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        wd(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && Ju(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var ze = null
      , ut = !1;
    function tn(e, t, n) {
        for (n = n.child; n !== null; )
            Ad(e, t, n),
            n = n.sibling
    }
    function Ad(e, t, n) {
        if (dt && typeof dt.onCommitFiberUnmount == "function")
            try {
                dt.onCommitFiberUnmount(Kl, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Qe || Ht(n, t),
            tn(e, t, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Qe || Ht(n, t);
            var l = ze
              , i = ut;
            Nn(n.type) && (ze = n.stateNode,
            ut = !1),
            tn(e, t, n),
            Ma(n.stateNode),
            ze = l,
            ut = i;
            break;
        case 5:
            Qe || Ht(n, t);
        case 6:
            if (l = ze,
            i = ut,
            ze = null,
            tn(e, t, n),
            ze = l,
            ut = i,
            ze !== null)
                if (ut)
                    try {
                        (ze.nodeType === 9 ? ze.body : ze.nodeName === "HTML" ? ze.ownerDocument.body : ze).removeChild(n.stateNode)
                    } catch (s) {
                        Te(n, t, s)
                    }
                else
                    try {
                        ze.removeChild(n.stateNode)
                    } catch (s) {
                        Te(n, t, s)
                    }
            break;
        case 18:
            ze !== null && (ut ? (e = ze,
            vh(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode),
            ql(e)) : vh(ze, n.stateNode));
            break;
        case 4:
            l = ze,
            i = ut,
            ze = n.stateNode.containerInfo,
            ut = !0,
            tn(e, t, n),
            ze = l,
            ut = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            _n(2, n, t),
            Qe || _n(4, n, t),
            tn(e, t, n);
            break;
        case 1:
            Qe || (Ht(n, t),
            l = n.stateNode,
            typeof l.componentWillUnmount == "function" && xd(n, t, l)),
            tn(e, t, n);
            break;
        case 21:
            tn(e, t, n);
            break;
        case 22:
            Qe = (l = Qe) || n.memoizedState !== null,
            tn(e, t, n),
            Qe = l;
            break;
        default:
            tn(e, t, n)
        }
    }
    function Td(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null))) {
            e = e.dehydrated;
            try {
                ql(e)
            } catch (n) {
                Te(t, t.return, n)
            }
        }
    }
    function Od(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                ql(e)
            } catch (n) {
                Te(t, t.return, n)
            }
    }
    function v0(e) {
        switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new _d),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new _d),
            t;
        default:
            throw Error(o(435, e.tag))
        }
    }
    function Ki(e, t) {
        var n = v0(e);
        t.forEach(function(l) {
            if (!n.has(l)) {
                n.add(l);
                var i = T0.bind(null, e, l);
                l.then(i, i)
            }
        })
    }
    function rt(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var i = n[l]
                  , s = e
                  , h = t
                  , y = h;
                e: for (; y !== null; ) {
                    switch (y.tag) {
                    case 27:
                        if (Nn(y.type)) {
                            ze = y.stateNode,
                            ut = !1;
                            break e
                        }
                        break;
                    case 5:
                        ze = y.stateNode,
                        ut = !1;
                        break e;
                    case 3:
                    case 4:
                        ze = y.stateNode.containerInfo,
                        ut = !0;
                        break e
                    }
                    y = y.return
                }
                if (ze === null)
                    throw Error(o(160));
                Ad(s, h, i),
                ze = null,
                ut = !1,
                s = i.alternate,
                s !== null && (s.return = null),
                i.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                Rd(t, e),
                t = t.sibling
    }
    var jt = null;
    function Rd(e, t) {
        var n = e.alternate
          , l = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            rt(t, e),
            st(e),
            l & 4 && (_n(3, e, e.return),
            Sa(3, e),
            _n(5, e, e.return));
            break;
        case 1:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 64 && en && (e = e.updateQueue,
            e !== null && (l = e.callbacks,
            l !== null && (n = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
            break;
        case 26:
            var i = jt;
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 4) {
                var s = n !== null ? n.memoizedState : null;
                if (l = e.memoizedState,
                n === null)
                    if (l === null)
                        if (e.stateNode === null) {
                            e: {
                                l = e.type,
                                n = e.memoizedProps,
                                i = i.ownerDocument || i;
                                t: switch (l) {
                                case "title":
                                    s = i.getElementsByTagName("title")[0],
                                    (!s || s[$l] || s[$e] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = i.createElement(l),
                                    i.head.insertBefore(s, i.querySelector("head > title"))),
                                    Pe(s, l, n),
                                    s[$e] = e,
                                    Ke(s),
                                    l = s;
                                    break e;
                                case "link":
                                    var h = Rh("link", "href", i).get(l + (n.href || ""));
                                    if (h) {
                                        for (var y = 0; y < h.length; y++)
                                            if (s = h[y],
                                            s.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    s = i.createElement(l),
                                    Pe(s, l, n),
                                    i.head.appendChild(s);
                                    break;
                                case "meta":
                                    if (h = Rh("meta", "content", i).get(l + (n.content || ""))) {
                                        for (y = 0; y < h.length; y++)
                                            if (s = h[y],
                                            s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    s = i.createElement(l),
                                    Pe(s, l, n),
                                    i.head.appendChild(s);
                                    break;
                                default:
                                    throw Error(o(468, l))
                                }
                                s[$e] = e,
                                Ke(s),
                                l = s
                            }
                            e.stateNode = l
                        } else
                            Nh(i, e.type, e.stateNode);
                    else
                        e.stateNode = Oh(i, l, e.memoizedProps);
                else
                    s !== l ? (s === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : s.count--,
                    l === null ? Nh(i, e.type, e.stateNode) : Oh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && gs(e, e.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            n !== null && l & 4 && gs(e, e.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            e.flags & 32) {
                i = e.stateNode;
                try {
                    sl(i, "")
                } catch (F) {
                    Te(e, e.return, F)
                }
            }
            l & 4 && e.stateNode != null && (i = e.memoizedProps,
            gs(e, i, n !== null ? n.memoizedProps : i)),
            l & 1024 && (vs = !0);
            break;
        case 6:
            if (rt(t, e),
            st(e),
            l & 4) {
                if (e.stateNode === null)
                    throw Error(o(162));
                l = e.memoizedProps,
                n = e.stateNode;
                try {
                    n.nodeValue = l
                } catch (F) {
                    Te(e, e.return, F)
                }
            }
            break;
        case 3:
            if (su = null,
            i = jt,
            jt = uu(t.containerInfo),
            rt(t, e),
            jt = i,
            st(e),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    ql(t.containerInfo)
                } catch (F) {
                    Te(e, e.return, F)
                }
            vs && (vs = !1,
            Nd(e));
            break;
        case 4:
            l = jt,
            jt = uu(e.stateNode.containerInfo),
            rt(t, e),
            st(e),
            jt = l;
            break;
        case 12:
            rt(t, e),
            st(e);
            break;
        case 31:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 13:
            rt(t, e),
            st(e),
            e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Ji = ft()),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 22:
            i = e.memoizedState !== null;
            var _ = n !== null && n.memoizedState !== null
              , M = en
              , B = Qe;
            if (en = M || i,
            Qe = B || _,
            rt(t, e),
            Qe = B,
            en = M,
            st(e),
            l & 8192)
                e: for (t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || _ || en || Qe || el(e)),
                n = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (n === null) {
                            _ = n = t;
                            try {
                                if (s = _.stateNode,
                                i)
                                    h = s.style,
                                    typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                                else {
                                    y = _.stateNode;
                                    var Y = _.memoizedProps.style
                                      , D = Y != null && Y.hasOwnProperty("display") ? Y.display : null;
                                    y.style.display = D == null || typeof D == "boolean" ? "" : ("" + D).trim()
                                }
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (n === null) {
                            _ = t;
                            try {
                                _.stateNode.nodeValue = i ? "" : _.memoizedProps
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (n === null) {
                            _ = t;
                            try {
                                var z = _.stateNode;
                                i ? xh(z, !0) : xh(_.stateNode, !1)
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        n === t && (n = null),
                        t = t.return
                    }
                    n === t && (n = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            l & 4 && (l = e.updateQueue,
            l !== null && (n = l.retryQueue,
            n !== null && (l.retryQueue = null,
            Ki(e, n))));
            break;
        case 19:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            rt(t, e),
            st(e)
        }
    }
    function st(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var n, l = e.return; l !== null; ) {
                    if (Sd(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null)
                    throw Error(o(160));
                switch (n.tag) {
                case 27:
                    var i = n.stateNode
                      , s = ps(e);
                    Zi(e, s, i);
                    break;
                case 5:
                    var h = n.stateNode;
                    n.flags & 32 && (sl(h, ""),
                    n.flags &= -33);
                    var y = ps(e);
                    Zi(e, y, h);
                    break;
                case 3:
                case 4:
                    var _ = n.stateNode.containerInfo
                      , M = ps(e);
                    ys(e, M, _);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (B) {
                Te(e, e.return, B)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Nd(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                Nd(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function nn(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                Cd(e, t.alternate, t),
                t = t.sibling
    }
    function el(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                _n(4, t, t.return),
                el(t);
                break;
            case 1:
                Ht(t, t.return);
                var n = t.stateNode;
                typeof n.componentWillUnmount == "function" && xd(t, t.return, n),
                el(t);
                break;
            case 27:
                Ma(t.stateNode);
            case 26:
            case 5:
                Ht(t, t.return),
                el(t);
                break;
            case 22:
                t.memoizedState === null && el(t);
                break;
            case 30:
                el(t);
                break;
            default:
                el(t)
            }
            e = e.sibling
        }
    }
    function ln(e, t, n) {
        for (n = n && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var l = t.alternate
              , i = e
              , s = t
              , h = s.flags;
            switch (s.tag) {
            case 0:
            case 11:
            case 15:
                ln(i, s, n),
                Sa(4, s);
                break;
            case 1:
                if (ln(i, s, n),
                l = s,
                i = l.stateNode,
                typeof i.componentDidMount == "function")
                    try {
                        i.componentDidMount()
                    } catch (M) {
                        Te(l, l.return, M)
                    }
                if (l = s,
                i = l.updateQueue,
                i !== null) {
                    var y = l.stateNode;
                    try {
                        var _ = i.shared.hiddenCallbacks;
                        if (_ !== null)
                            for (i.shared.hiddenCallbacks = null,
                            i = 0; i < _.length; i++)
                                rf(_[i], y)
                    } catch (M) {
                        Te(l, l.return, M)
                    }
                }
                n && h & 64 && vd(s),
                Ea(s, s.return);
                break;
            case 27:
                Ed(s);
            case 26:
            case 5:
                ln(i, s, n),
                n && l === null && h & 4 && bd(s),
                Ea(s, s.return);
                break;
            case 12:
                ln(i, s, n);
                break;
            case 31:
                ln(i, s, n),
                n && h & 4 && Td(i, s);
                break;
            case 13:
                ln(i, s, n),
                n && h & 4 && Od(i, s);
                break;
            case 22:
                s.memoizedState === null && ln(i, s, n),
                Ea(s, s.return);
                break;
            case 30:
                break;
            default:
                ln(i, s, n)
            }
            t = t.sibling
        }
    }
    function xs(e, t) {
        var n = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++,
        n != null && sa(n))
    }
    function bs(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && sa(e))
    }
    function zt(e, t, n, l) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                Md(e, t, n, l),
                t = t.sibling
    }
    function Md(e, t, n, l) {
        var i = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            zt(e, t, n, l),
            i & 2048 && Sa(9, t);
            break;
        case 1:
            zt(e, t, n, l);
            break;
        case 3:
            zt(e, t, n, l),
            i & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && sa(e)));
            break;
        case 12:
            if (i & 2048) {
                zt(e, t, n, l),
                e = t.stateNode;
                try {
                    var s = t.memoizedProps
                      , h = s.id
                      , y = s.onPostCommit;
                    typeof y == "function" && y(h, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (_) {
                    Te(t, t.return, _)
                }
            } else
                zt(e, t, n, l);
            break;
        case 31:
            zt(e, t, n, l);
            break;
        case 13:
            zt(e, t, n, l);
            break;
        case 23:
            break;
        case 22:
            s = t.stateNode,
            h = t.alternate,
            t.memoizedState !== null ? s._visibility & 2 ? zt(e, t, n, l) : _a(e, t) : s._visibility & 2 ? zt(e, t, n, l) : (s._visibility |= 2,
            Ol(e, t, n, l, (t.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && xs(h, t);
            break;
        case 24:
            zt(e, t, n, l),
            i & 2048 && bs(t.alternate, t);
            break;
        default:
            zt(e, t, n, l)
        }
    }
    function Ol(e, t, n, l, i) {
        for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var s = e
              , h = t
              , y = n
              , _ = l
              , M = h.flags;
            switch (h.tag) {
            case 0:
            case 11:
            case 15:
                Ol(s, h, y, _, i),
                Sa(8, h);
                break;
            case 23:
                break;
            case 22:
                var B = h.stateNode;
                h.memoizedState !== null ? B._visibility & 2 ? Ol(s, h, y, _, i) : _a(s, h) : (B._visibility |= 2,
                Ol(s, h, y, _, i)),
                i && M & 2048 && xs(h.alternate, h);
                break;
            case 24:
                Ol(s, h, y, _, i),
                i && M & 2048 && bs(h.alternate, h);
                break;
            default:
                Ol(s, h, y, _, i)
            }
            t = t.sibling
        }
    }
    function _a(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var n = e
                  , l = t
                  , i = l.flags;
                switch (l.tag) {
                case 22:
                    _a(n, l),
                    i & 2048 && xs(l.alternate, l);
                    break;
                case 24:
                    _a(n, l),
                    i & 2048 && bs(l.alternate, l);
                    break;
                default:
                    _a(n, l)
                }
                t = t.sibling
            }
    }
    var Ca = 8192;
    function Rl(e, t, n) {
        if (e.subtreeFlags & Ca)
            for (e = e.child; e !== null; )
                Dd(e, t, n),
                e = e.sibling
    }
    function Dd(e, t, n) {
        switch (e.tag) {
        case 26:
            Rl(e, t, n),
            e.flags & Ca && e.memoizedState !== null && ay(n, jt, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            Rl(e, t, n);
            break;
        case 3:
        case 4:
            var l = jt;
            jt = uu(e.stateNode.containerInfo),
            Rl(e, t, n),
            jt = l;
            break;
        case 22:
            e.memoizedState === null && (l = e.alternate,
            l !== null && l.memoizedState !== null ? (l = Ca,
            Ca = 16777216,
            Rl(e, t, n),
            Ca = l) : Rl(e, t, n));
            break;
        default:
            Rl(e, t, n)
        }
    }
    function jd(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function wa(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    ke = l,
                    Ld(l, e)
                }
            jd(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                zd(e),
                e = e.sibling
    }
    function zd(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            wa(e),
            e.flags & 2048 && _n(9, e, e.return);
            break;
        case 3:
            wa(e);
            break;
        case 12:
            wa(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            ki(e)) : wa(e);
            break;
        default:
            wa(e)
        }
    }
    function ki(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    ke = l,
                    Ld(l, e)
                }
            jd(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                _n(8, t, t.return),
                ki(t);
                break;
            case 22:
                n = t.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                ki(t));
                break;
            default:
                ki(t)
            }
            e = e.sibling
        }
    }
    function Ld(e, t) {
        for (; ke !== null; ) {
            var n = ke;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                _n(8, n, t);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var l = n.memoizedState.cachePool.pool;
                    l != null && l.refCount++
                }
                break;
            case 24:
                sa(n.memoizedState.cache)
            }
            if (l = n.child,
            l !== null)
                l.return = n,
                ke = l;
            else
                e: for (n = e; ke !== null; ) {
                    l = ke;
                    var i = l.sibling
                      , s = l.return;
                    if (wd(l),
                    l === n) {
                        ke = null;
                        break e
                    }
                    if (i !== null) {
                        i.return = s,
                        ke = i;
                        break e
                    }
                    ke = s
                }
        }
    }
    var x0 = {
        getCacheForType: function(e) {
            var t = We(Ge)
              , n = t.data.get(e);
            return n === void 0 && (n = e(),
            t.data.set(e, n)),
            n
        },
        cacheSignal: function() {
            return We(Ge).controller.signal
        }
    }
      , b0 = typeof WeakMap == "function" ? WeakMap : Map
      , Se = 0
      , Me = null
      , de = null
      , me = 0
      , Ae = 0
      , vt = null
      , Cn = !1
      , Nl = !1
      , Ss = !1
      , an = 0
      , Ue = 0
      , wn = 0
      , tl = 0
      , Es = 0
      , xt = 0
      , Ml = 0
      , Aa = null
      , ot = null
      , _s = !1
      , Ji = 0
      , Ud = 0
      , $i = 1 / 0
      , Fi = null
      , An = null
      , Xe = 0
      , Tn = null
      , Dl = null
      , un = 0
      , Cs = 0
      , ws = null
      , Bd = null
      , Ta = 0
      , As = null;
    function bt() {
        return (Se & 2) !== 0 && me !== 0 ? me & -me : L.T !== null ? Ds() : Io()
    }
    function Hd() {
        if (xt === 0)
            if ((me & 536870912) === 0 || ye) {
                var e = ai;
                ai <<= 1,
                (ai & 3932160) === 0 && (ai = 262144),
                xt = e
            } else
                xt = 536870912;
        return e = pt.current,
        e !== null && (e.flags |= 32),
        xt
    }
    function ct(e, t, n) {
        (e === Me && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null) && (jl(e, 0),
        On(e, me, xt, !1)),
        Jl(e, n),
        ((Se & 2) === 0 || e !== Me) && (e === Me && ((Se & 2) === 0 && (tl |= n),
        Ue === 4 && On(e, me, xt, !1)),
        qt(e))
    }
    function qd(e, t, n) {
        if ((Se & 6) !== 0)
            throw Error(o(327));
        var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || kl(e, t)
          , i = l ? _0(e, t) : Os(e, t, !0)
          , s = l;
        do {
            if (i === 0) {
                Nl && !l && On(e, t, 0, !1);
                break
            } else {
                if (n = e.current.alternate,
                s && !S0(n)) {
                    i = Os(e, t, !1),
                    s = !1;
                    continue
                }
                if (i === 2) {
                    if (s = t,
                    e.errorRecoveryDisabledLanes & s)
                        var h = 0;
                    else
                        h = e.pendingLanes & -536870913,
                        h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
                    if (h !== 0) {
                        t = h;
                        e: {
                            var y = e;
                            i = Aa;
                            var _ = y.current.memoizedState.isDehydrated;
                            if (_ && (jl(y, h).flags |= 256),
                            h = Os(y, h, !1),
                            h !== 2) {
                                if (Ss && !_) {
                                    y.errorRecoveryDisabledLanes |= s,
                                    tl |= s,
                                    i = 4;
                                    break e
                                }
                                s = ot,
                                ot = i,
                                s !== null && (ot === null ? ot = s : ot.push.apply(ot, s))
                            }
                            i = h
                        }
                        if (s = !1,
                        i !== 2)
                            continue
                    }
                }
                if (i === 1) {
                    jl(e, 0),
                    On(e, t, 0, !0);
                    break
                }
                e: {
                    switch (l = e,
                    s = i,
                    s) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        On(l, t, xt, !Cn);
                        break e;
                    case 2:
                        ot = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (i = Ji + 300 - ft(),
                    10 < i)) {
                        if (On(l, t, xt, !Cn),
                        ui(l, 0, !0) !== 0)
                            break e;
                        un = t,
                        l.timeoutHandle = ph(Gd.bind(null, l, n, ot, Fi, _s, t, xt, tl, Ml, Cn, s, "Throttled", -0, 0), i);
                        break e
                    }
                    Gd(l, n, ot, Fi, _s, t, xt, tl, Ml, Cn, s, null, -0, 0)
                }
            }
            break
        } while (!0);
        qt(e)
    }
    function Gd(e, t, n, l, i, s, h, y, _, M, B, Y, D, z) {
        if (e.timeoutHandle = -1,
        Y = t.subtreeFlags,
        Y & 8192 || (Y & 16785408) === 16785408) {
            Y = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Xt
            },
            Dd(t, s, Y);
            var F = (s & 62914560) === s ? Ji - ft() : (s & 4194048) === s ? Ud - ft() : 0;
            if (F = iy(Y, F),
            F !== null) {
                un = s,
                e.cancelPendingCommit = F(Jd.bind(null, e, t, s, n, l, i, h, y, _, B, Y, null, D, z)),
                On(e, s, h, !M);
                return
            }
        }
        Jd(e, t, s, n, l, i, h, y, _)
    }
    function S0(e) {
        for (var t = e; ; ) {
            var n = t.tag;
            if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var i = n[l]
                      , s = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!mt(s(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function On(e, t, n, l) {
        t &= ~Es,
        t &= ~tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        l && (e.warmLanes |= t),
        l = e.expirationTimes;
        for (var i = t; 0 < i; ) {
            var s = 31 - ht(i)
              , h = 1 << s;
            l[s] = -1,
            i &= ~h
        }
        n !== 0 && $o(e, n, t)
    }
    function Wi() {
        return (Se & 6) === 0 ? (Oa(0),
        !1) : !0
    }
    function Ts() {
        if (de !== null) {
            if (Ae === 0)
                var e = de.return;
            else
                e = de,
                Jt = Kn = null,
                Qr(e),
                _l = null,
                ca = 0,
                e = de;
            for (; e !== null; )
                yd(e.alternate, e),
                e = e.return;
            de = null
        }
    }
    function jl(e, t) {
        var n = e.timeoutHandle;
        n !== -1 && (e.timeoutHandle = -1,
        Y0(n)),
        n = e.cancelPendingCommit,
        n !== null && (e.cancelPendingCommit = null,
        n()),
        un = 0,
        Ts(),
        Me = e,
        de = n = Kt(e.current, null),
        me = t,
        Ae = 0,
        vt = null,
        Cn = !1,
        Nl = kl(e, t),
        Ss = !1,
        Ml = xt = Es = tl = wn = Ue = 0,
        ot = Aa = null,
        _s = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var l = e.entangledLanes;
        if (l !== 0)
            for (e = e.entanglements,
            l &= t; 0 < l; ) {
                var i = 31 - ht(l)
                  , s = 1 << i;
                t |= e[i],
                l &= ~s
            }
        return an = t,
        vi(),
        n
    }
    function Yd(e, t) {
        re = null,
        L.H = va,
        t === El || t === Ai ? (t = nf(),
        Ae = 3) : t === Mr ? (t = nf(),
        Ae = 4) : Ae = t === is ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        vt = t,
        de === null && (Ue = 1,
        Gi(e, Ct(t, e.current)))
    }
    function Vd() {
        var e = pt.current;
        return e === null ? !0 : (me & 4194048) === me ? Ot === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === Ot : !1
    }
    function Qd() {
        var e = L.H;
        return L.H = va,
        e === null ? va : e
    }
    function Xd() {
        var e = L.A;
        return L.A = x0,
        e
    }
    function Ii() {
        Ue = 4,
        Cn || (me & 4194048) !== me && pt.current !== null || (Nl = !0),
        (wn & 134217727) === 0 && (tl & 134217727) === 0 || Me === null || On(Me, me, xt, !1)
    }
    function Os(e, t, n) {
        var l = Se;
        Se |= 2;
        var i = Qd()
          , s = Xd();
        (Me !== e || me !== t) && (Fi = null,
        jl(e, t)),
        t = !1;
        var h = Ue;
        e: do
            try {
                if (Ae !== 0 && de !== null) {
                    var y = de
                      , _ = vt;
                    switch (Ae) {
                    case 8:
                        Ts(),
                        h = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        pt.current === null && (t = !0);
                        var M = Ae;
                        if (Ae = 0,
                        vt = null,
                        zl(e, y, _, M),
                        n && Nl) {
                            h = 0;
                            break e
                        }
                        break;
                    default:
                        M = Ae,
                        Ae = 0,
                        vt = null,
                        zl(e, y, _, M)
                    }
                }
                E0(),
                h = Ue;
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        Jt = Kn = null,
        Se = l,
        L.H = i,
        L.A = s,
        de === null && (Me = null,
        me = 0,
        vi()),
        h
    }
    function E0() {
        for (; de !== null; )
            Zd(de)
    }
    function _0(e, t) {
        var n = Se;
        Se |= 2;
        var l = Qd()
          , i = Xd();
        Me !== e || me !== t ? (Fi = null,
        $i = ft() + 500,
        jl(e, t)) : Nl = kl(e, t);
        e: do
            try {
                if (Ae !== 0 && de !== null) {
                    t = de;
                    var s = vt;
                    t: switch (Ae) {
                    case 1:
                        Ae = 0,
                        vt = null,
                        zl(e, t, s, 1);
                        break;
                    case 2:
                    case 9:
                        if (ef(s)) {
                            Ae = 0,
                            vt = null,
                            Kd(t);
                            break
                        }
                        t = function() {
                            Ae !== 2 && Ae !== 9 || Me !== e || (Ae = 7),
                            qt(e)
                        }
                        ,
                        s.then(t, t);
                        break e;
                    case 3:
                        Ae = 7;
                        break e;
                    case 4:
                        Ae = 5;
                        break e;
                    case 7:
                        ef(s) ? (Ae = 0,
                        vt = null,
                        Kd(t)) : (Ae = 0,
                        vt = null,
                        zl(e, t, s, 7));
                        break;
                    case 5:
                        var h = null;
                        switch (de.tag) {
                        case 26:
                            h = de.memoizedState;
                        case 5:
                        case 27:
                            var y = de;
                            if (h ? Mh(h) : y.stateNode.complete) {
                                Ae = 0,
                                vt = null;
                                var _ = y.sibling;
                                if (_ !== null)
                                    de = _;
                                else {
                                    var M = y.return;
                                    M !== null ? (de = M,
                                    Pi(M)) : de = null
                                }
                                break t
                            }
                        }
                        Ae = 0,
                        vt = null,
                        zl(e, t, s, 5);
                        break;
                    case 6:
                        Ae = 0,
                        vt = null,
                        zl(e, t, s, 6);
                        break;
                    case 8:
                        Ts(),
                        Ue = 6;
                        break e;
                    default:
                        throw Error(o(462))
                    }
                }
                C0();
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return Jt = Kn = null,
        L.H = l,
        L.A = i,
        Se = n,
        de !== null ? 0 : (Me = null,
        me = 0,
        vi(),
        Ue)
    }
    function C0() {
        for (; de !== null && !kg(); )
            Zd(de)
    }
    function Zd(e) {
        var t = gd(e.alternate, e, an);
        e.memoizedProps = e.pendingProps,
        t === null ? Pi(e) : de = t
    }
    function Kd(e) {
        var t = e
          , n = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = od(n, t, t.pendingProps, t.type, void 0, me);
            break;
        case 11:
            t = od(n, t, t.pendingProps, t.type.render, t.ref, me);
            break;
        case 5:
            Qr(t);
        default:
            yd(n, t),
            t = de = Qc(t, an),
            t = gd(n, t, an)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? Pi(e) : de = t
    }
    function zl(e, t, n, l) {
        Jt = Kn = null,
        Qr(t),
        _l = null,
        ca = 0;
        var i = t.return;
        try {
            if (d0(e, i, t, n, me)) {
                Ue = 1,
                Gi(e, Ct(n, e.current)),
                de = null;
                return
            }
        } catch (s) {
            if (i !== null)
                throw de = i,
                s;
            Ue = 1,
            Gi(e, Ct(n, e.current)),
            de = null;
            return
        }
        t.flags & 32768 ? (ye || l === 1 ? e = !0 : Nl || (me & 536870912) !== 0 ? e = !1 : (Cn = e = !0,
        (l === 2 || l === 9 || l === 3 || l === 6) && (l = pt.current,
        l !== null && l.tag === 13 && (l.flags |= 16384))),
        kd(t, e)) : Pi(t)
    }
    function Pi(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                kd(t, Cn);
                return
            }
            e = t.return;
            var n = g0(t.alternate, t, an);
            if (n !== null) {
                de = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                de = t;
                return
            }
            de = t = e
        } while (t !== null);
        Ue === 0 && (Ue = 5)
    }
    function kd(e, t) {
        do {
            var n = p0(e.alternate, e);
            if (n !== null) {
                n.flags &= 32767,
                de = n;
                return
            }
            if (n = e.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                de = e;
                return
            }
            de = e = n
        } while (e !== null);
        Ue = 6,
        de = null
    }
    function Jd(e, t, n, l, i, s, h, y, _) {
        e.cancelPendingCommit = null;
        do
            eu();
        while (Xe !== 0);
        if ((Se & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(o(177));
            if (s = t.lanes | t.childLanes,
            s |= pr,
            lp(e, n, s, h, y, _),
            e === Me && (de = Me = null,
            me = 0),
            Dl = t,
            Tn = e,
            un = n,
            Cs = s,
            ws = i,
            Bd = l,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            O0(ni, function() {
                return Pd(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            l = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || l) {
                l = L.T,
                L.T = null,
                i = X.p,
                X.p = 2,
                h = Se,
                Se |= 4;
                try {
                    y0(e, t, n)
                } finally {
                    Se = h,
                    X.p = i,
                    L.T = l
                }
            }
            Xe = 1,
            $d(),
            Fd(),
            Wd()
        }
    }
    function $d() {
        if (Xe === 1) {
            Xe = 0;
            var e = Tn
              , t = Dl
              , n = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || n) {
                n = L.T,
                L.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    Rd(t, e);
                    var s = Gs
                      , h = zc(e.containerInfo)
                      , y = s.focusedElem
                      , _ = s.selectionRange;
                    if (h !== y && y && y.ownerDocument && jc(y.ownerDocument.documentElement, y)) {
                        if (_ !== null && fr(y)) {
                            var M = _.start
                              , B = _.end;
                            if (B === void 0 && (B = M),
                            "selectionStart"in y)
                                y.selectionStart = M,
                                y.selectionEnd = Math.min(B, y.value.length);
                            else {
                                var Y = y.ownerDocument || document
                                  , D = Y && Y.defaultView || window;
                                if (D.getSelection) {
                                    var z = D.getSelection()
                                      , F = y.textContent.length
                                      , ne = Math.min(_.start, F)
                                      , Ne = _.end === void 0 ? ne : Math.min(_.end, F);
                                    !z.extend && ne > Ne && (h = Ne,
                                    Ne = ne,
                                    ne = h);
                                    var R = Dc(y, ne)
                                      , T = Dc(y, Ne);
                                    if (R && T && (z.rangeCount !== 1 || z.anchorNode !== R.node || z.anchorOffset !== R.offset || z.focusNode !== T.node || z.focusOffset !== T.offset)) {
                                        var N = Y.createRange();
                                        N.setStart(R.node, R.offset),
                                        z.removeAllRanges(),
                                        ne > Ne ? (z.addRange(N),
                                        z.extend(T.node, T.offset)) : (N.setEnd(T.node, T.offset),
                                        z.addRange(N))
                                    }
                                }
                            }
                        }
                        for (Y = [],
                        z = y; z = z.parentNode; )
                            z.nodeType === 1 && Y.push({
                                element: z,
                                left: z.scrollLeft,
                                top: z.scrollTop
                            });
                        for (typeof y.focus == "function" && y.focus(),
                        y = 0; y < Y.length; y++) {
                            var G = Y[y];
                            G.element.scrollLeft = G.left,
                            G.element.scrollTop = G.top
                        }
                    }
                    du = !!qs,
                    Gs = qs = null
                } finally {
                    Se = i,
                    X.p = l,
                    L.T = n
                }
            }
            e.current = t,
            Xe = 2
        }
    }
    function Fd() {
        if (Xe === 2) {
            Xe = 0;
            var e = Tn
              , t = Dl
              , n = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || n) {
                n = L.T,
                L.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    Cd(e, t.alternate, t)
                } finally {
                    Se = i,
                    X.p = l,
                    L.T = n
                }
            }
            Xe = 3
        }
    }
    function Wd() {
        if (Xe === 4 || Xe === 3) {
            Xe = 0,
            Jg();
            var e = Tn
              , t = Dl
              , n = un
              , l = Bd;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0,
            Dl = Tn = null,
            Id(e, e.pendingLanes));
            var i = e.pendingLanes;
            if (i === 0 && (An = null),
            Ku(n),
            t = t.stateNode,
            dt && typeof dt.onCommitFiberRoot == "function")
                try {
                    dt.onCommitFiberRoot(Kl, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (l !== null) {
                t = L.T,
                i = X.p,
                X.p = 2,
                L.T = null;
                try {
                    for (var s = e.onRecoverableError, h = 0; h < l.length; h++) {
                        var y = l[h];
                        s(y.value, {
                            componentStack: y.stack
                        })
                    }
                } finally {
                    L.T = t,
                    X.p = i
                }
            }
            (un & 3) !== 0 && eu(),
            qt(e),
            i = e.pendingLanes,
            (n & 261930) !== 0 && (i & 42) !== 0 ? e === As ? Ta++ : (Ta = 0,
            As = e) : Ta = 0,
            Oa(0)
        }
    }
    function Id(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        sa(t)))
    }
    function eu() {
        return $d(),
        Fd(),
        Wd(),
        Pd()
    }
    function Pd() {
        if (Xe !== 5)
            return !1;
        var e = Tn
          , t = Cs;
        Cs = 0;
        var n = Ku(un)
          , l = L.T
          , i = X.p;
        try {
            X.p = 32 > n ? 32 : n,
            L.T = null,
            n = ws,
            ws = null;
            var s = Tn
              , h = un;
            if (Xe = 0,
            Dl = Tn = null,
            un = 0,
            (Se & 6) !== 0)
                throw Error(o(331));
            var y = Se;
            if (Se |= 4,
            zd(s.current),
            Md(s, s.current, h, n),
            Se = y,
            Oa(0, !1),
            dt && typeof dt.onPostCommitFiberRoot == "function")
                try {
                    dt.onPostCommitFiberRoot(Kl, s)
                } catch {}
            return !0
        } finally {
            X.p = i,
            L.T = l,
            Id(e, t)
        }
    }
    function eh(e, t, n) {
        t = Ct(n, t),
        t = as(e.stateNode, t, 2),
        e = bn(e, t, 2),
        e !== null && (Jl(e, 2),
        qt(e))
    }
    function Te(e, t, n) {
        if (e.tag === 3)
            eh(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    eh(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var l = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (An === null || !An.has(l))) {
                        e = Ct(n, e),
                        n = td(2),
                        l = bn(t, n, 2),
                        l !== null && (nd(n, l, t, e),
                        Jl(l, 2),
                        qt(l));
                        break
                    }
                }
                t = t.return
            }
    }
    function Rs(e, t, n) {
        var l = e.pingCache;
        if (l === null) {
            l = e.pingCache = new b0;
            var i = new Set;
            l.set(t, i)
        } else
            i = l.get(t),
            i === void 0 && (i = new Set,
            l.set(t, i));
        i.has(n) || (Ss = !0,
        i.add(n),
        e = w0.bind(null, e, t, n),
        t.then(e, e))
    }
    function w0(e, t, n) {
        var l = e.pingCache;
        l !== null && l.delete(t),
        e.pingedLanes |= e.suspendedLanes & n,
        e.warmLanes &= ~n,
        Me === e && (me & n) === n && (Ue === 4 || Ue === 3 && (me & 62914560) === me && 300 > ft() - Ji ? (Se & 2) === 0 && jl(e, 0) : Es |= n,
        Ml === me && (Ml = 0)),
        qt(e)
    }
    function th(e, t) {
        t === 0 && (t = Jo()),
        e = Qn(e, t),
        e !== null && (Jl(e, t),
        qt(e))
    }
    function A0(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        th(e, n)
    }
    function T0(e, t) {
        var n = 0;
        switch (e.tag) {
        case 31:
        case 13:
            var l = e.stateNode
              , i = e.memoizedState;
            i !== null && (n = i.retryLane);
            break;
        case 19:
            l = e.stateNode;
            break;
        case 22:
            l = e.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        l !== null && l.delete(t),
        th(e, n)
    }
    function O0(e, t) {
        return Vu(e, t)
    }
    var tu = null
      , Ll = null
      , Ns = !1
      , nu = !1
      , Ms = !1
      , Rn = 0;
    function qt(e) {
        e !== Ll && e.next === null && (Ll === null ? tu = Ll = e : Ll = Ll.next = e),
        nu = !0,
        Ns || (Ns = !0,
        N0())
    }
    function Oa(e, t) {
        if (!Ms && nu) {
            Ms = !0;
            do
                for (var n = !1, l = tu; l !== null; ) {
                    if (e !== 0) {
                        var i = l.pendingLanes;
                        if (i === 0)
                            var s = 0;
                        else {
                            var h = l.suspendedLanes
                              , y = l.pingedLanes;
                            s = (1 << 31 - ht(42 | e) + 1) - 1,
                            s &= i & ~(h & ~y),
                            s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0
                        }
                        s !== 0 && (n = !0,
                        ih(l, s))
                    } else
                        s = me,
                        s = ui(l, l === Me ? s : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
                        (s & 3) === 0 || kl(l, s) || (n = !0,
                        ih(l, s));
                    l = l.next
                }
            while (n);
            Ms = !1
        }
    }
    function R0() {
        nh()
    }
    function nh() {
        nu = Ns = !1;
        var e = 0;
        Rn !== 0 && G0() && (e = Rn);
        for (var t = ft(), n = null, l = tu; l !== null; ) {
            var i = l.next
              , s = lh(l, t);
            s === 0 ? (l.next = null,
            n === null ? tu = i : n.next = i,
            i === null && (Ll = n)) : (n = l,
            (e !== 0 || (s & 3) !== 0) && (nu = !0)),
            l = i
        }
        Xe !== 0 && Xe !== 5 || Oa(e),
        Rn !== 0 && (Rn = 0)
    }
    function lh(e, t) {
        for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
            var h = 31 - ht(s)
              , y = 1 << h
              , _ = i[h];
            _ === -1 ? ((y & n) === 0 || (y & l) !== 0) && (i[h] = np(y, t)) : _ <= t && (e.expiredLanes |= y),
            s &= ~y
        }
        if (t = Me,
        n = me,
        n = ui(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l = e.callbackNode,
        n === 0 || e === t && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null)
            return l !== null && l !== null && Qu(l),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((n & 3) === 0 || kl(e, n)) {
            if (t = n & -n,
            t === e.callbackPriority)
                return t;
            switch (l !== null && Qu(l),
            Ku(n)) {
            case 2:
            case 8:
                n = Ko;
                break;
            case 32:
                n = ni;
                break;
            case 268435456:
                n = ko;
                break;
            default:
                n = ni
            }
            return l = ah.bind(null, e),
            n = Vu(n, l),
            e.callbackPriority = t,
            e.callbackNode = n,
            t
        }
        return l !== null && l !== null && Qu(l),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function ah(e, t) {
        if (Xe !== 0 && Xe !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var n = e.callbackNode;
        if (eu() && e.callbackNode !== n)
            return null;
        var l = me;
        return l = ui(e, e === Me ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l === 0 ? null : (qd(e, l, t),
        lh(e, ft()),
        e.callbackNode != null && e.callbackNode === n ? ah.bind(null, e) : null)
    }
    function ih(e, t) {
        if (eu())
            return null;
        qd(e, t, !0)
    }
    function N0() {
        V0(function() {
            (Se & 6) !== 0 ? Vu(Zo, R0) : nh()
        })
    }
    function Ds() {
        if (Rn === 0) {
            var e = bl;
            e === 0 && (e = li,
            li <<= 1,
            (li & 261888) === 0 && (li = 256)),
            Rn = e
        }
        return Rn
    }
    function uh(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ci("" + e)
    }
    function rh(e, t) {
        var n = t.ownerDocument.createElement("input");
        return n.name = t.name,
        n.value = t.value,
        e.id && n.setAttribute("form", e.id),
        t.parentNode.insertBefore(n, t),
        e = new FormData(e),
        n.parentNode.removeChild(n),
        e
    }
    function M0(e, t, n, l, i) {
        if (t === "submit" && n && n.stateNode === i) {
            var s = uh((i[at] || null).action)
              , h = l.submitter;
            h && (t = (t = h[at] || null) ? uh(t.formAction) : h.getAttribute("formAction"),
            t !== null && (s = t,
            h = null));
            var y = new mi("action","action",null,l,i);
            e.push({
                event: y,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (Rn !== 0) {
                                var _ = h ? rh(i, h) : new FormData(i);
                                Ir(n, {
                                    pending: !0,
                                    data: _,
                                    method: i.method,
                                    action: s
                                }, null, _)
                            }
                        } else
                            typeof s == "function" && (y.preventDefault(),
                            _ = h ? rh(i, h) : new FormData(i),
                            Ir(n, {
                                pending: !0,
                                data: _,
                                method: i.method,
                                action: s
                            }, s, _))
                    },
                    currentTarget: i
                }]
            })
        }
    }
    for (var js = 0; js < gr.length; js++) {
        var zs = gr[js]
          , D0 = zs.toLowerCase()
          , j0 = zs[0].toUpperCase() + zs.slice(1);
        Dt(D0, "on" + j0)
    }
    Dt(Bc, "onAnimationEnd"),
    Dt(Hc, "onAnimationIteration"),
    Dt(qc, "onAnimationStart"),
    Dt("dblclick", "onDoubleClick"),
    Dt("focusin", "onFocus"),
    Dt("focusout", "onBlur"),
    Dt($p, "onTransitionRun"),
    Dt(Fp, "onTransitionStart"),
    Dt(Wp, "onTransitionCancel"),
    Dt(Gc, "onTransitionEnd"),
    ul("onMouseEnter", ["mouseout", "mouseover"]),
    ul("onMouseLeave", ["mouseout", "mouseover"]),
    ul("onPointerEnter", ["pointerout", "pointerover"]),
    ul("onPointerLeave", ["pointerout", "pointerover"]),
    qn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    qn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    qn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    qn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Ra = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , z0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ra));
    function sh(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var l = e[n]
              , i = l.event;
            l = l.listeners;
            e: {
                var s = void 0;
                if (t)
                    for (var h = l.length - 1; 0 <= h; h--) {
                        var y = l[h]
                          , _ = y.instance
                          , M = y.currentTarget;
                        if (y = y.listener,
                        _ !== s && i.isPropagationStopped())
                            break e;
                        s = y,
                        i.currentTarget = M;
                        try {
                            s(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        s = _
                    }
                else
                    for (h = 0; h < l.length; h++) {
                        if (y = l[h],
                        _ = y.instance,
                        M = y.currentTarget,
                        y = y.listener,
                        _ !== s && i.isPropagationStopped())
                            break e;
                        s = y,
                        i.currentTarget = M;
                        try {
                            s(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        s = _
                    }
            }
        }
    }
    function he(e, t) {
        var n = t[ku];
        n === void 0 && (n = t[ku] = new Set);
        var l = e + "__bubble";
        n.has(l) || (oh(t, e, 2, !1),
        n.add(l))
    }
    function Ls(e, t, n) {
        var l = 0;
        t && (l |= 4),
        oh(n, e, l, t)
    }
    var lu = "_reactListening" + Math.random().toString(36).slice(2);
    function Us(e) {
        if (!e[lu]) {
            e[lu] = !0,
            tc.forEach(function(n) {
                n !== "selectionchange" && (z0.has(n) || Ls(n, !1, e),
                Ls(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[lu] || (t[lu] = !0,
            Ls("selectionchange", !1, t))
        }
    }
    function oh(e, t, n, l) {
        switch (Hh(t)) {
        case 2:
            var i = sy;
            break;
        case 8:
            i = oy;
            break;
        default:
            i = Ws
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !nr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
        l ? i !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
            passive: i
        }) : e.addEventListener(t, n, !1)
    }
    function Bs(e, t, n, l, i) {
        var s = l;
        if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var h = l.tag;
                if (h === 3 || h === 4) {
                    var y = l.stateNode.containerInfo;
                    if (y === i)
                        break;
                    if (h === 4)
                        for (h = l.return; h !== null; ) {
                            var _ = h.tag;
                            if ((_ === 3 || _ === 4) && h.stateNode.containerInfo === i)
                                return;
                            h = h.return
                        }
                    for (; y !== null; ) {
                        if (h = ll(y),
                        h === null)
                            return;
                        if (_ = h.tag,
                        _ === 5 || _ === 6 || _ === 26 || _ === 27) {
                            l = s = h;
                            continue e
                        }
                        y = y.parentNode
                    }
                }
                l = l.return
            }
        hc(function() {
            var M = s
              , B = er(n)
              , Y = [];
            e: {
                var D = Yc.get(e);
                if (D !== void 0) {
                    var z = mi
                      , F = e;
                    switch (e) {
                    case "keypress":
                        if (di(n) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        z = Tp;
                        break;
                    case "focusin":
                        F = "focus",
                        z = ur;
                        break;
                    case "focusout":
                        F = "blur",
                        z = ur;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        z = ur;
                        break;
                    case "click":
                        if (n.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        z = pc;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        z = gp;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        z = Np;
                        break;
                    case Bc:
                    case Hc:
                    case qc:
                        z = vp;
                        break;
                    case Gc:
                        z = Dp;
                        break;
                    case "scroll":
                    case "scrollend":
                        z = hp;
                        break;
                    case "wheel":
                        z = zp;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        z = bp;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        z = vc;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        z = Up
                    }
                    var ne = (t & 4) !== 0
                      , Ne = !ne && (e === "scroll" || e === "scrollend")
                      , R = ne ? D !== null ? D + "Capture" : null : D;
                    ne = [];
                    for (var T = M, N; T !== null; ) {
                        var G = T;
                        if (N = G.stateNode,
                        G = G.tag,
                        G !== 5 && G !== 26 && G !== 27 || N === null || R === null || (G = Wl(T, R),
                        G != null && ne.push(Na(T, G, N))),
                        Ne)
                            break;
                        T = T.return
                    }
                    0 < ne.length && (D = new z(D,F,null,n,B),
                    Y.push({
                        event: D,
                        listeners: ne
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (D = e === "mouseover" || e === "pointerover",
                    z = e === "mouseout" || e === "pointerout",
                    D && n !== Pu && (F = n.relatedTarget || n.fromElement) && (ll(F) || F[nl]))
                        break e;
                    if ((z || D) && (D = B.window === B ? B : (D = B.ownerDocument) ? D.defaultView || D.parentWindow : window,
                    z ? (F = n.relatedTarget || n.toElement,
                    z = M,
                    F = F ? ll(F) : null,
                    F !== null && (Ne = f(F),
                    ne = F.tag,
                    F !== Ne || ne !== 5 && ne !== 27 && ne !== 6) && (F = null)) : (z = null,
                    F = M),
                    z !== F)) {
                        if (ne = pc,
                        G = "onMouseLeave",
                        R = "onMouseEnter",
                        T = "mouse",
                        (e === "pointerout" || e === "pointerover") && (ne = vc,
                        G = "onPointerLeave",
                        R = "onPointerEnter",
                        T = "pointer"),
                        Ne = z == null ? D : Fl(z),
                        N = F == null ? D : Fl(F),
                        D = new ne(G,T + "leave",z,n,B),
                        D.target = Ne,
                        D.relatedTarget = N,
                        G = null,
                        ll(B) === M && (ne = new ne(R,T + "enter",F,n,B),
                        ne.target = N,
                        ne.relatedTarget = Ne,
                        G = ne),
                        Ne = G,
                        z && F)
                            t: {
                                for (ne = L0,
                                R = z,
                                T = F,
                                N = 0,
                                G = R; G; G = ne(G))
                                    N++;
                                G = 0;
                                for (var ee = T; ee; ee = ne(ee))
                                    G++;
                                for (; 0 < N - G; )
                                    R = ne(R),
                                    N--;
                                for (; 0 < G - N; )
                                    T = ne(T),
                                    G--;
                                for (; N--; ) {
                                    if (R === T || T !== null && R === T.alternate) {
                                        ne = R;
                                        break t
                                    }
                                    R = ne(R),
                                    T = ne(T)
                                }
                                ne = null
                            }
                        else
                            ne = null;
                        z !== null && ch(Y, D, z, ne, !1),
                        F !== null && Ne !== null && ch(Y, Ne, F, ne, !0)
                    }
                }
                e: {
                    if (D = M ? Fl(M) : window,
                    z = D.nodeName && D.nodeName.toLowerCase(),
                    z === "select" || z === "input" && D.type === "file")
                        var xe = Ac;
                    else if (Cc(D))
                        if (Tc)
                            xe = Kp;
                        else {
                            xe = Xp;
                            var P = Qp
                        }
                    else
                        z = D.nodeName,
                        !z || z.toLowerCase() !== "input" || D.type !== "checkbox" && D.type !== "radio" ? M && Iu(M.elementType) && (xe = Ac) : xe = Zp;
                    if (xe && (xe = xe(e, M))) {
                        wc(Y, xe, n, B);
                        break e
                    }
                    P && P(e, D, M),
                    e === "focusout" && M && D.type === "number" && M.memoizedProps.value != null && Wu(D, "number", D.value)
                }
                switch (P = M ? Fl(M) : window,
                e) {
                case "focusin":
                    (Cc(P) || P.contentEditable === "true") && (dl = P,
                    dr = M,
                    ia = null);
                    break;
                case "focusout":
                    ia = dr = dl = null;
                    break;
                case "mousedown":
                    hr = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    hr = !1,
                    Lc(Y, n, B);
                    break;
                case "selectionchange":
                    if (Jp)
                        break;
                case "keydown":
                case "keyup":
                    Lc(Y, n, B)
                }
                var se;
                if (sr)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var ge = "onCompositionStart";
                            break e;
                        case "compositionend":
                            ge = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            ge = "onCompositionUpdate";
                            break e
                        }
                        ge = void 0
                    }
                else
                    fl ? Ec(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
                ge && (xc && n.locale !== "ko" && (fl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && fl && (se = mc()) : (hn = B,
                lr = "value"in hn ? hn.value : hn.textContent,
                fl = !0)),
                P = au(M, ge),
                0 < P.length && (ge = new yc(ge,e,null,n,B),
                Y.push({
                    event: ge,
                    listeners: P
                }),
                se ? ge.data = se : (se = _c(n),
                se !== null && (ge.data = se)))),
                (se = Hp ? qp(e, n) : Gp(e, n)) && (ge = au(M, "onBeforeInput"),
                0 < ge.length && (P = new yc("onBeforeInput","beforeinput",null,n,B),
                Y.push({
                    event: P,
                    listeners: ge
                }),
                P.data = se)),
                M0(Y, e, M, n, B)
            }
            sh(Y, t)
        })
    }
    function Na(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function au(e, t) {
        for (var n = t + "Capture", l = []; e !== null; ) {
            var i = e
              , s = i.stateNode;
            if (i = i.tag,
            i !== 5 && i !== 26 && i !== 27 || s === null || (i = Wl(e, n),
            i != null && l.unshift(Na(e, i, s)),
            i = Wl(e, t),
            i != null && l.push(Na(e, i, s))),
            e.tag === 3)
                return l;
            e = e.return
        }
        return []
    }
    function L0(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function ch(e, t, n, l, i) {
        for (var s = t._reactName, h = []; n !== null && n !== l; ) {
            var y = n
              , _ = y.alternate
              , M = y.stateNode;
            if (y = y.tag,
            _ !== null && _ === l)
                break;
            y !== 5 && y !== 26 && y !== 27 || M === null || (_ = M,
            i ? (M = Wl(n, s),
            M != null && h.unshift(Na(n, M, _))) : i || (M = Wl(n, s),
            M != null && h.push(Na(n, M, _)))),
            n = n.return
        }
        h.length !== 0 && e.push({
            event: t,
            listeners: h
        })
    }
    var U0 = /\r\n?/g
      , B0 = /\u0000|\uFFFD/g;
    function fh(e) {
        return (typeof e == "string" ? e : "" + e).replace(U0, `
`).replace(B0, "")
    }
    function dh(e, t) {
        return t = fh(t),
        fh(e) === t
    }
    function Re(e, t, n, l, i, s) {
        switch (n) {
        case "children":
            typeof l == "string" ? t === "body" || t === "textarea" && l === "" || sl(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && sl(e, "" + l);
            break;
        case "className":
            si(e, "class", l);
            break;
        case "tabIndex":
            si(e, "tabindex", l);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            si(e, n, l);
            break;
        case "style":
            fc(e, l, s);
            break;
        case "data":
            if (t !== "object") {
                si(e, "data", l);
                break
            }
        case "src":
        case "href":
            if (l === "" && (t !== "a" || n !== "href")) {
                e.removeAttribute(n);
                break
            }
            if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "action":
        case "formAction":
            if (typeof l == "function") {
                e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof s == "function" && (n === "formAction" ? (t !== "input" && Re(e, t, "name", i.name, i, null),
                Re(e, t, "formEncType", i.formEncType, i, null),
                Re(e, t, "formMethod", i.formMethod, i, null),
                Re(e, t, "formTarget", i.formTarget, i, null)) : (Re(e, t, "encType", i.encType, i, null),
                Re(e, t, "method", i.method, i, null),
                Re(e, t, "target", i.target, i, null)));
            if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "multiple":
            e.multiple = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "muted":
            e.muted = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            n = ci("" + l),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
            break;
        case "capture":
        case "download":
            l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
            break;
        case "popover":
            he("beforetoggle", e),
            he("toggle", e),
            ri(e, "popover", l);
            break;
        case "xlinkActuate":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
            break;
        case "xlinkArcrole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
            break;
        case "xlinkRole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
            break;
        case "xlinkShow":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
            break;
        case "xlinkTitle":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
            break;
        case "xlinkType":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
            break;
        case "xmlBase":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
            break;
        case "xmlLang":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
            break;
        case "xmlSpace":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
            break;
        case "is":
            ri(e, "is", l);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = fp.get(n) || n,
            ri(e, n, l))
        }
    }
    function Hs(e, t, n, l, i, s) {
        switch (n) {
        case "style":
            fc(e, l, s);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "children":
            typeof l == "string" ? sl(e, l) : (typeof l == "number" || typeof l == "bigint") && sl(e, "" + l);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!nc.hasOwnProperty(n))
                e: {
                    if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"),
                    t = n.slice(2, i ? n.length - 7 : void 0),
                    s = e[at] || null,
                    s = s != null ? s[n] : null,
                    typeof s == "function" && e.removeEventListener(t, s, i),
                    typeof l == "function")) {
                        typeof s != "function" && s !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                        e.addEventListener(t, l, i);
                        break e
                    }
                    n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : ri(e, n, l)
                }
        }
    }
    function Pe(e, t, n) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            he("error", e),
            he("load", e);
            var l = !1, i = !1, s;
            for (s in n)
                if (n.hasOwnProperty(s)) {
                    var h = n[s];
                    if (h != null)
                        switch (s) {
                        case "src":
                            l = !0;
                            break;
                        case "srcSet":
                            i = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            Re(e, t, s, h, n, null)
                        }
                }
            i && Re(e, t, "srcSet", n.srcSet, n, null),
            l && Re(e, t, "src", n.src, n, null);
            return;
        case "input":
            he("invalid", e);
            var y = s = h = i = null
              , _ = null
              , M = null;
            for (l in n)
                if (n.hasOwnProperty(l)) {
                    var B = n[l];
                    if (B != null)
                        switch (l) {
                        case "name":
                            i = B;
                            break;
                        case "type":
                            h = B;
                            break;
                        case "checked":
                            _ = B;
                            break;
                        case "defaultChecked":
                            M = B;
                            break;
                        case "value":
                            s = B;
                            break;
                        case "defaultValue":
                            y = B;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (B != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            Re(e, t, l, B, n, null)
                        }
                }
            rc(e, s, y, _, M, h, i, !1);
            return;
        case "select":
            he("invalid", e),
            l = h = s = null;
            for (i in n)
                if (n.hasOwnProperty(i) && (y = n[i],
                y != null))
                    switch (i) {
                    case "value":
                        s = y;
                        break;
                    case "defaultValue":
                        h = y;
                        break;
                    case "multiple":
                        l = y;
                    default:
                        Re(e, t, i, y, n, null)
                    }
            t = s,
            n = h,
            e.multiple = !!l,
            t != null ? rl(e, !!l, t, !1) : n != null && rl(e, !!l, n, !0);
            return;
        case "textarea":
            he("invalid", e),
            s = i = l = null;
            for (h in n)
                if (n.hasOwnProperty(h) && (y = n[h],
                y != null))
                    switch (h) {
                    case "value":
                        l = y;
                        break;
                    case "defaultValue":
                        i = y;
                        break;
                    case "children":
                        s = y;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (y != null)
                            throw Error(o(91));
                        break;
                    default:
                        Re(e, t, h, y, n, null)
                    }
            oc(e, l, i, s);
            return;
        case "option":
            for (_ in n)
                n.hasOwnProperty(_) && (l = n[_],
                l != null) && (_ === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Re(e, t, _, l, n, null));
            return;
        case "dialog":
            he("beforetoggle", e),
            he("toggle", e),
            he("cancel", e),
            he("close", e);
            break;
        case "iframe":
        case "object":
            he("load", e);
            break;
        case "video":
        case "audio":
            for (l = 0; l < Ra.length; l++)
                he(Ra[l], e);
            break;
        case "image":
            he("error", e),
            he("load", e);
            break;
        case "details":
            he("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            he("error", e),
            he("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (M in n)
                if (n.hasOwnProperty(M) && (l = n[M],
                l != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        Re(e, t, M, l, n, null)
                    }
            return;
        default:
            if (Iu(t)) {
                for (B in n)
                    n.hasOwnProperty(B) && (l = n[B],
                    l !== void 0 && Hs(e, t, B, l, n, void 0));
                return
            }
        }
        for (y in n)
            n.hasOwnProperty(y) && (l = n[y],
            l != null && Re(e, t, y, l, n, null))
    }
    function H0(e, t, n, l) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var i = null
              , s = null
              , h = null
              , y = null
              , _ = null
              , M = null
              , B = null;
            for (z in n) {
                var Y = n[z];
                if (n.hasOwnProperty(z) && Y != null)
                    switch (z) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        _ = Y;
                    default:
                        l.hasOwnProperty(z) || Re(e, t, z, null, l, Y)
                    }
            }
            for (var D in l) {
                var z = l[D];
                if (Y = n[D],
                l.hasOwnProperty(D) && (z != null || Y != null))
                    switch (D) {
                    case "type":
                        s = z;
                        break;
                    case "name":
                        i = z;
                        break;
                    case "checked":
                        M = z;
                        break;
                    case "defaultChecked":
                        B = z;
                        break;
                    case "value":
                        h = z;
                        break;
                    case "defaultValue":
                        y = z;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (z != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        z !== Y && Re(e, t, D, z, l, Y)
                    }
            }
            Fu(e, h, y, _, M, B, s, i);
            return;
        case "select":
            z = h = y = D = null;
            for (s in n)
                if (_ = n[s],
                n.hasOwnProperty(s) && _ != null)
                    switch (s) {
                    case "value":
                        break;
                    case "multiple":
                        z = _;
                    default:
                        l.hasOwnProperty(s) || Re(e, t, s, null, l, _)
                    }
            for (i in l)
                if (s = l[i],
                _ = n[i],
                l.hasOwnProperty(i) && (s != null || _ != null))
                    switch (i) {
                    case "value":
                        D = s;
                        break;
                    case "defaultValue":
                        y = s;
                        break;
                    case "multiple":
                        h = s;
                    default:
                        s !== _ && Re(e, t, i, s, l, _)
                    }
            t = y,
            n = h,
            l = z,
            D != null ? rl(e, !!n, D, !1) : !!l != !!n && (t != null ? rl(e, !!n, t, !0) : rl(e, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            z = D = null;
            for (y in n)
                if (i = n[y],
                n.hasOwnProperty(y) && i != null && !l.hasOwnProperty(y))
                    switch (y) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Re(e, t, y, null, l, i)
                    }
            for (h in l)
                if (i = l[h],
                s = n[h],
                l.hasOwnProperty(h) && (i != null || s != null))
                    switch (h) {
                    case "value":
                        D = i;
                        break;
                    case "defaultValue":
                        z = i;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (i != null)
                            throw Error(o(91));
                        break;
                    default:
                        i !== s && Re(e, t, h, i, l, s)
                    }
            sc(e, D, z);
            return;
        case "option":
            for (var F in n)
                D = n[F],
                n.hasOwnProperty(F) && D != null && !l.hasOwnProperty(F) && (F === "selected" ? e.selected = !1 : Re(e, t, F, null, l, D));
            for (_ in l)
                D = l[_],
                z = n[_],
                l.hasOwnProperty(_) && D !== z && (D != null || z != null) && (_ === "selected" ? e.selected = D && typeof D != "function" && typeof D != "symbol" : Re(e, t, _, D, l, z));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var ne in n)
                D = n[ne],
                n.hasOwnProperty(ne) && D != null && !l.hasOwnProperty(ne) && Re(e, t, ne, null, l, D);
            for (M in l)
                if (D = l[M],
                z = n[M],
                l.hasOwnProperty(M) && D !== z && (D != null || z != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (D != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        Re(e, t, M, D, l, z)
                    }
            return;
        default:
            if (Iu(t)) {
                for (var Ne in n)
                    D = n[Ne],
                    n.hasOwnProperty(Ne) && D !== void 0 && !l.hasOwnProperty(Ne) && Hs(e, t, Ne, void 0, l, D);
                for (B in l)
                    D = l[B],
                    z = n[B],
                    !l.hasOwnProperty(B) || D === z || D === void 0 && z === void 0 || Hs(e, t, B, D, l, z);
                return
            }
        }
        for (var R in n)
            D = n[R],
            n.hasOwnProperty(R) && D != null && !l.hasOwnProperty(R) && Re(e, t, R, null, l, D);
        for (Y in l)
            D = l[Y],
            z = n[Y],
            !l.hasOwnProperty(Y) || D === z || D == null && z == null || Re(e, t, Y, D, l, z)
    }
    function hh(e) {
        switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function q0() {
        if (typeof performance.getEntriesByType == "function") {
            for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
                var i = n[l]
                  , s = i.transferSize
                  , h = i.initiatorType
                  , y = i.duration;
                if (s && y && hh(h)) {
                    for (h = 0,
                    y = i.responseEnd,
                    l += 1; l < n.length; l++) {
                        var _ = n[l]
                          , M = _.startTime;
                        if (M > y)
                            break;
                        var B = _.transferSize
                          , Y = _.initiatorType;
                        B && hh(Y) && (_ = _.responseEnd,
                        h += B * (_ < y ? 1 : (y - M) / (_ - M)))
                    }
                    if (--l,
                    t += 8 * (s + h) / (i.duration / 1e3),
                    e++,
                    10 < e)
                        break
                }
            }
            if (0 < e)
                return t / e / 1e6
        }
        return navigator.connection && (e = navigator.connection.downlink,
        typeof e == "number") ? e : 5
    }
    var qs = null
      , Gs = null;
    function iu(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function mh(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function gh(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function Ys(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Vs = null;
    function G0() {
        var e = window.event;
        return e && e.type === "popstate" ? e === Vs ? !1 : (Vs = e,
        !0) : (Vs = null,
        !1)
    }
    var ph = typeof setTimeout == "function" ? setTimeout : void 0
      , Y0 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , yh = typeof Promise == "function" ? Promise : void 0
      , V0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof yh < "u" ? function(e) {
        return yh.resolve(null).then(e).catch(Q0)
    }
    : ph;
    function Q0(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Nn(e) {
        return e === "head"
    }
    function vh(e, t) {
        var n = t
          , l = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === "/$" || n === "/&") {
                    if (l === 0) {
                        e.removeChild(i),
                        ql(t);
                        return
                    }
                    l--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    l++;
                else if (n === "html")
                    Ma(e.ownerDocument.documentElement);
                else if (n === "head") {
                    n = e.ownerDocument.head,
                    Ma(n);
                    for (var s = n.firstChild; s; ) {
                        var h = s.nextSibling
                          , y = s.nodeName;
                        s[$l] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s),
                        s = h
                    }
                } else
                    n === "body" && Ma(e.ownerDocument.body);
            n = i
        } while (n);
        ql(t)
    }
    function xh(e, t) {
        var n = e;
        e = 0;
        do {
            var l = n.nextSibling;
            if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            l && l.nodeType === 8)
                if (n = l.data,
                n === "/$") {
                    if (e === 0)
                        break;
                    e--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
            n = l
        } while (n)
    }
    function Qs(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var n = t;
            switch (t = t.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Qs(n),
                Ju(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(n)
        }
    }
    function X0(e, t, n, l) {
        for (; e.nodeType === 1; ) {
            var i = n;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (l) {
                if (!e[$l])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (s = e.getAttribute("rel"),
                        s === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (s !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (s = e.getAttribute("src"),
                        (s !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var s = i.name == null ? null : "" + i.name;
                if (i.type === "hidden" && e.getAttribute("name") === s)
                    return e
            } else
                return e;
            if (e = Rt(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function Z0(e, t, n) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function bh(e, t) {
        for (; e.nodeType !== 8; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Xs(e) {
        return e.data === "$?" || e.data === "$~"
    }
    function Zs(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }
    function K0(e, t) {
        var n = e.ownerDocument;
        if (e.data === "$~")
            e._reactRetry = t;
        else if (e.data !== "$?" || n.readyState !== "loading")
            t();
        else {
            var l = function() {
                t(),
                n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l),
            e._reactRetry = l
        }
    }
    function Rt(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return e
    }
    var Ks = null;
    function Sh(e) {
        e = e.nextSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "/$" || n === "/&") {
                    if (t === 0)
                        return Rt(e.nextSibling);
                    t--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++
            }
            e = e.nextSibling
        }
        return null
    }
    function Eh(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n !== "/$" && n !== "/&" || t++
            }
            e = e.previousSibling
        }
        return null
    }
    function _h(e, t, n) {
        switch (t = iu(n),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(o(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(o(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(o(454));
            return e;
        default:
            throw Error(o(451))
        }
    }
    function Ma(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        Ju(e)
    }
    var Nt = new Map
      , Ch = new Set;
    function uu(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var rn = X.d;
    X.d = {
        f: k0,
        r: J0,
        D: $0,
        C: F0,
        L: W0,
        m: I0,
        X: ey,
        S: P0,
        M: ty
    };
    function k0() {
        var e = rn.f()
          , t = Wi();
        return e || t
    }
    function J0(e) {
        var t = al(e);
        t !== null && t.tag === 5 && t.type === "form" ? Yf(t) : rn.r(e)
    }
    var Ul = typeof document > "u" ? null : document;
    function wh(e, t, n) {
        var l = Ul;
        if (l && typeof t == "string" && t) {
            var i = Et(t);
            i = 'link[rel="' + e + '"][href="' + i + '"]',
            typeof n == "string" && (i += '[crossorigin="' + n + '"]'),
            Ch.has(i) || (Ch.add(i),
            e = {
                rel: e,
                crossOrigin: n,
                href: t
            },
            l.querySelector(i) === null && (t = l.createElement("link"),
            Pe(t, "link", e),
            Ke(t),
            l.head.appendChild(t)))
        }
    }
    function $0(e) {
        rn.D(e),
        wh("dns-prefetch", e, null)
    }
    function F0(e, t) {
        rn.C(e, t),
        wh("preconnect", e, t)
    }
    function W0(e, t, n) {
        rn.L(e, t, n);
        var l = Ul;
        if (l && e && t) {
            var i = 'link[rel="preload"][as="' + Et(t) + '"]';
            t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Et(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (i += '[imagesizes="' + Et(n.imageSizes) + '"]')) : i += '[href="' + Et(e) + '"]';
            var s = i;
            switch (t) {
            case "style":
                s = Bl(e);
                break;
            case "script":
                s = Hl(e)
            }
            Nt.has(s) || (e = v({
                rel: "preload",
                href: t === "image" && n && n.imageSrcSet ? void 0 : e,
                as: t
            }, n),
            Nt.set(s, e),
            l.querySelector(i) !== null || t === "style" && l.querySelector(Da(s)) || t === "script" && l.querySelector(ja(s)) || (t = l.createElement("link"),
            Pe(t, "link", e),
            Ke(t),
            l.head.appendChild(t)))
        }
    }
    function I0(e, t) {
        rn.m(e, t);
        var n = Ul;
        if (n && e) {
            var l = t && typeof t.as == "string" ? t.as : "script"
              , i = 'link[rel="modulepreload"][as="' + Et(l) + '"][href="' + Et(e) + '"]'
              , s = i;
            switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                s = Hl(e)
            }
            if (!Nt.has(s) && (e = v({
                rel: "modulepreload",
                href: e
            }, t),
            Nt.set(s, e),
            n.querySelector(i) === null)) {
                switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(ja(s)))
                        return
                }
                l = n.createElement("link"),
                Pe(l, "link", e),
                Ke(l),
                n.head.appendChild(l)
            }
        }
    }
    function P0(e, t, n) {
        rn.S(e, t, n);
        var l = Ul;
        if (l && e) {
            var i = il(l).hoistableStyles
              , s = Bl(e);
            t = t || "default";
            var h = i.get(s);
            if (!h) {
                var y = {
                    loading: 0,
                    preload: null
                };
                if (h = l.querySelector(Da(s)))
                    y.loading = 5;
                else {
                    e = v({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, n),
                    (n = Nt.get(s)) && ks(e, n);
                    var _ = h = l.createElement("link");
                    Ke(_),
                    Pe(_, "link", e),
                    _._p = new Promise(function(M, B) {
                        _.onload = M,
                        _.onerror = B
                    }
                    ),
                    _.addEventListener("load", function() {
                        y.loading |= 1
                    }),
                    _.addEventListener("error", function() {
                        y.loading |= 2
                    }),
                    y.loading |= 4,
                    ru(h, t, l)
                }
                h = {
                    type: "stylesheet",
                    instance: h,
                    count: 1,
                    state: y
                },
                i.set(s, h)
            }
        }
    }
    function ey(e, t) {
        rn.X(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , s = l.get(i);
            s || (s = n.querySelector(ja(i)),
            s || (e = v({
                src: e,
                async: !0
            }, t),
            (t = Nt.get(i)) && Js(e, t),
            s = n.createElement("script"),
            Ke(s),
            Pe(s, "link", e),
            n.head.appendChild(s)),
            s = {
                type: "script",
                instance: s,
                count: 1,
                state: null
            },
            l.set(i, s))
        }
    }
    function ty(e, t) {
        rn.M(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , s = l.get(i);
            s || (s = n.querySelector(ja(i)),
            s || (e = v({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = Nt.get(i)) && Js(e, t),
            s = n.createElement("script"),
            Ke(s),
            Pe(s, "link", e),
            n.head.appendChild(s)),
            s = {
                type: "script",
                instance: s,
                count: 1,
                state: null
            },
            l.set(i, s))
        }
    }
    function Ah(e, t, n, l) {
        var i = (i = fe.current) ? uu(i) : null;
        if (!i)
            throw Error(o(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Bl(n.href),
            n = il(i).hoistableStyles,
            l = n.get(t),
            l || (l = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                e = Bl(n.href);
                var s = il(i).hoistableStyles
                  , h = s.get(e);
                if (h || (i = i.ownerDocument || i,
                h = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                s.set(e, h),
                (s = i.querySelector(Da(e))) && !s._p && (h.instance = s,
                h.state.loading = 5),
                Nt.has(e) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                Nt.set(e, n),
                s || ny(i, e, n, h.state))),
                t && l === null)
                    throw Error(o(528, ""));
                return h
            }
            if (t && l !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = n.async,
            n = n.src,
            typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Hl(n),
            n = il(i).hoistableScripts,
            l = n.get(t),
            l || (l = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, e))
        }
    }
    function Bl(e) {
        return 'href="' + Et(e) + '"'
    }
    function Da(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function Th(e) {
        return v({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function ny(e, t, n, l) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"),
        l.preload = t,
        t.addEventListener("load", function() {
            return l.loading |= 1
        }),
        t.addEventListener("error", function() {
            return l.loading |= 2
        }),
        Pe(t, "link", n),
        Ke(t),
        e.head.appendChild(t))
    }
    function Hl(e) {
        return '[src="' + Et(e) + '"]'
    }
    function ja(e) {
        return "script[async]" + e
    }
    function Oh(e, t, n) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var l = e.querySelector('style[data-href~="' + Et(n.href) + '"]');
                if (l)
                    return t.instance = l,
                    Ke(l),
                    l;
                var i = v({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (e.ownerDocument || e).createElement("style"),
                Ke(l),
                Pe(l, "style", i),
                ru(l, n.precedence, e),
                t.instance = l;
            case "stylesheet":
                i = Bl(n.href);
                var s = e.querySelector(Da(i));
                if (s)
                    return t.state.loading |= 4,
                    t.instance = s,
                    Ke(s),
                    s;
                l = Th(n),
                (i = Nt.get(i)) && ks(l, i),
                s = (e.ownerDocument || e).createElement("link"),
                Ke(s);
                var h = s;
                return h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Pe(s, "link", l),
                t.state.loading |= 4,
                ru(s, n.precedence, e),
                t.instance = s;
            case "script":
                return s = Hl(n.src),
                (i = e.querySelector(ja(s))) ? (t.instance = i,
                Ke(i),
                i) : (l = n,
                (i = Nt.get(s)) && (l = v({}, n),
                Js(l, i)),
                e = e.ownerDocument || e,
                i = e.createElement("script"),
                Ke(i),
                Pe(i, "link", l),
                e.head.appendChild(i),
                t.instance = i);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance,
            t.state.loading |= 4,
            ru(l, n.precedence, e));
        return t.instance
    }
    function ru(e, t, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, s = i, h = 0; h < l.length; h++) {
            var y = l[h];
            if (y.dataset.precedence === t)
                s = y;
            else if (s !== i)
                break
        }
        s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n,
        t.insertBefore(e, t.firstChild))
    }
    function ks(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function Js(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var su = null;
    function Rh(e, t, n) {
        if (su === null) {
            var l = new Map
              , i = su = new Map;
            i.set(n, l)
        } else
            i = su,
            l = i.get(n),
            l || (l = new Map,
            i.set(n, l));
        if (l.has(e))
            return l;
        for (l.set(e, null),
        n = n.getElementsByTagName(e),
        i = 0; i < n.length; i++) {
            var s = n[i];
            if (!(s[$l] || s[$e] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
                var h = s.getAttribute(t) || "";
                h = e + h;
                var y = l.get(h);
                y ? y.push(s) : l.set(h, [s])
            }
        }
        return l
    }
    function Nh(e, t, n) {
        e = e.ownerDocument || e,
        e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
    }
    function ly(e, t, n) {
        if (n === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            return t.rel === "stylesheet" ? (e = t.disabled,
            typeof t.precedence == "string" && e == null) : !0;
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function Mh(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    function ay(e, t, n, l) {
        if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var i = Bl(l.href)
                  , s = t.querySelector(Da(i));
                if (s) {
                    t = s._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++,
                    e = ou.bind(e),
                    t.then(e, e)),
                    n.state.loading |= 4,
                    n.instance = s,
                    Ke(s);
                    return
                }
                s = t.ownerDocument || t,
                l = Th(l),
                (i = Nt.get(i)) && ks(l, i),
                s = s.createElement("link"),
                Ke(s);
                var h = s;
                h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Pe(s, "link", l),
                n.instance = s
            }
            e.stylesheets === null && (e.stylesheets = new Map),
            e.stylesheets.set(n, t),
            (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++,
            n = ou.bind(e),
            t.addEventListener("load", n),
            t.addEventListener("error", n))
        }
    }
    var $s = 0;
    function iy(e, t) {
        return e.stylesheets && e.count === 0 && fu(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount ? function(n) {
            var l = setTimeout(function() {
                if (e.stylesheets && fu(e, e.stylesheets),
                e.unsuspend) {
                    var s = e.unsuspend;
                    e.unsuspend = null,
                    s()
                }
            }, 6e4 + t);
            0 < e.imgBytes && $s === 0 && ($s = 62500 * q0());
            var i = setTimeout(function() {
                if (e.waitingForImages = !1,
                e.count === 0 && (e.stylesheets && fu(e, e.stylesheets),
                e.unsuspend)) {
                    var s = e.unsuspend;
                    e.unsuspend = null,
                    s()
                }
            }, (e.imgBytes > $s ? 50 : 800) + t);
            return e.unsuspend = n,
            function() {
                e.unsuspend = null,
                clearTimeout(l),
                clearTimeout(i)
            }
        }
        : null
    }
    function ou() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                fu(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var cu = null;
    function fu(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        cu = new Map,
        t.forEach(uy, e),
        cu = null,
        ou.call(e))
    }
    function uy(e, t) {
        if (!(t.state.loading & 4)) {
            var n = cu.get(e);
            if (n)
                var l = n.get(null);
            else {
                n = new Map,
                cu.set(e, n);
                for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), s = 0; s < i.length; s++) {
                    var h = i[s];
                    (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h),
                    l = h)
                }
                l && n.set(null, l)
            }
            i = t.instance,
            h = i.getAttribute("data-precedence"),
            s = n.get(h) || l,
            s === l && n.set(null, i),
            n.set(h, i),
            this.count++,
            l = ou.bind(this),
            i.addEventListener("load", l),
            i.addEventListener("error", l),
            s ? s.parentNode.insertBefore(i, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(i, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var za = {
        $$typeof: V,
        Provider: null,
        Consumer: null,
        _currentValue: te,
        _currentValue2: te,
        _threadCount: 0
    };
    function ry(e, t, n, l, i, s, h, y, _) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = Xu(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Xu(0),
        this.hiddenUpdates = Xu(null),
        this.identifierPrefix = l,
        this.onUncaughtError = i,
        this.onCaughtError = s,
        this.onRecoverableError = h,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = _,
        this.incompleteTransitions = new Map
    }
    function Dh(e, t, n, l, i, s, h, y, _, M, B, Y) {
        return e = new ry(e,t,n,h,_,M,B,Y,y),
        t = 1,
        s === !0 && (t |= 24),
        s = gt(3, null, null, t),
        e.current = s,
        s.stateNode = e,
        t = Or(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        s.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: t
        },
        Dr(s),
        e
    }
    function jh(e) {
        return e ? (e = gl,
        e) : gl
    }
    function zh(e, t, n, l, i, s) {
        i = jh(i),
        l.context === null ? l.context = i : l.pendingContext = i,
        l = xn(t),
        l.payload = {
            element: n
        },
        s = s === void 0 ? null : s,
        s !== null && (l.callback = s),
        n = bn(e, l, t),
        n !== null && (ct(n, e, t),
        da(n, e, t))
    }
    function Lh(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function Fs(e, t) {
        Lh(e, t),
        (e = e.alternate) && Lh(e, t)
    }
    function Uh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = Qn(e, 67108864);
            t !== null && ct(t, e, 67108864),
            Fs(e, 67108864)
        }
    }
    function Bh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = bt();
            t = Zu(t);
            var n = Qn(e, t);
            n !== null && ct(n, e, t),
            Fs(e, t)
        }
    }
    var du = !0;
    function sy(e, t, n, l) {
        var i = L.T;
        L.T = null;
        var s = X.p;
        try {
            X.p = 2,
            Ws(e, t, n, l)
        } finally {
            X.p = s,
            L.T = i
        }
    }
    function oy(e, t, n, l) {
        var i = L.T;
        L.T = null;
        var s = X.p;
        try {
            X.p = 8,
            Ws(e, t, n, l)
        } finally {
            X.p = s,
            L.T = i
        }
    }
    function Ws(e, t, n, l) {
        if (du) {
            var i = Is(l);
            if (i === null)
                Bs(e, t, l, hu, n),
                qh(e, l);
            else if (fy(i, e, t, n, l))
                l.stopPropagation();
            else if (qh(e, l),
            t & 4 && -1 < cy.indexOf(e)) {
                for (; i !== null; ) {
                    var s = al(i);
                    if (s !== null)
                        switch (s.tag) {
                        case 3:
                            if (s = s.stateNode,
                            s.current.memoizedState.isDehydrated) {
                                var h = Hn(s.pendingLanes);
                                if (h !== 0) {
                                    var y = s;
                                    for (y.pendingLanes |= 2,
                                    y.entangledLanes |= 2; h; ) {
                                        var _ = 1 << 31 - ht(h);
                                        y.entanglements[1] |= _,
                                        h &= ~_
                                    }
                                    qt(s),
                                    (Se & 6) === 0 && ($i = ft() + 500,
                                    Oa(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            y = Qn(s, 2),
                            y !== null && ct(y, s, 2),
                            Wi(),
                            Fs(s, 2)
                        }
                    if (s = Is(l),
                    s === null && Bs(e, t, l, hu, n),
                    s === i)
                        break;
                    i = s
                }
                i !== null && l.stopPropagation()
            } else
                Bs(e, t, l, null, n)
        }
    }
    function Is(e) {
        return e = er(e),
        Ps(e)
    }
    var hu = null;
    function Ps(e) {
        if (hu = null,
        e = ll(e),
        e !== null) {
            var t = f(e);
            if (t === null)
                e = null;
            else {
                var n = t.tag;
                if (n === 13) {
                    if (e = d(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 31) {
                    if (e = m(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return hu = e,
        null
    }
    function Hh(e) {
        switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch ($g()) {
            case Zo:
                return 2;
            case Ko:
                return 8;
            case ni:
            case Fg:
                return 32;
            case ko:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var eo = !1
      , Mn = null
      , Dn = null
      , jn = null
      , La = new Map
      , Ua = new Map
      , zn = []
      , cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function qh(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Mn = null;
            break;
        case "dragenter":
        case "dragleave":
            Dn = null;
            break;
        case "mouseover":
        case "mouseout":
            jn = null;
            break;
        case "pointerover":
        case "pointerout":
            La.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ua.delete(t.pointerId)
        }
    }
    function Ba(e, t, n, l, i, s) {
        return e === null || e.nativeEvent !== s ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: s,
            targetContainers: [i]
        },
        t !== null && (t = al(t),
        t !== null && Uh(t)),
        e) : (e.eventSystemFlags |= l,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function fy(e, t, n, l, i) {
        switch (t) {
        case "focusin":
            return Mn = Ba(Mn, e, t, n, l, i),
            !0;
        case "dragenter":
            return Dn = Ba(Dn, e, t, n, l, i),
            !0;
        case "mouseover":
            return jn = Ba(jn, e, t, n, l, i),
            !0;
        case "pointerover":
            var s = i.pointerId;
            return La.set(s, Ba(La.get(s) || null, e, t, n, l, i)),
            !0;
        case "gotpointercapture":
            return s = i.pointerId,
            Ua.set(s, Ba(Ua.get(s) || null, e, t, n, l, i)),
            !0
        }
        return !1
    }
    function Gh(e) {
        var t = ll(e.target);
        if (t !== null) {
            var n = f(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = d(n),
                    t !== null) {
                        e.blockedOn = t,
                        Po(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = m(n),
                    t !== null) {
                        e.blockedOn = t,
                        Po(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function mu(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Is(e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var l = new n.constructor(n.type,n);
                Pu = l,
                n.target.dispatchEvent(l),
                Pu = null
            } else
                return t = al(n),
                t !== null && Uh(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function Yh(e, t, n) {
        mu(e) && n.delete(t)
    }
    function dy() {
        eo = !1,
        Mn !== null && mu(Mn) && (Mn = null),
        Dn !== null && mu(Dn) && (Dn = null),
        jn !== null && mu(jn) && (jn = null),
        La.forEach(Yh),
        Ua.forEach(Yh)
    }
    function gu(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        eo || (eo = !0,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, dy)))
    }
    var pu = null;
    function Vh(e) {
        pu !== e && (pu = e,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, function() {
            pu === e && (pu = null);
            for (var t = 0; t < e.length; t += 3) {
                var n = e[t]
                  , l = e[t + 1]
                  , i = e[t + 2];
                if (typeof l != "function") {
                    if (Ps(l || n) === null)
                        continue;
                    break
                }
                var s = al(n);
                s !== null && (e.splice(t, 3),
                t -= 3,
                Ir(s, {
                    pending: !0,
                    data: i,
                    method: n.method,
                    action: l
                }, l, i))
            }
        }))
    }
    function ql(e) {
        function t(_) {
            return gu(_, e)
        }
        Mn !== null && gu(Mn, e),
        Dn !== null && gu(Dn, e),
        jn !== null && gu(jn, e),
        La.forEach(t),
        Ua.forEach(t);
        for (var n = 0; n < zn.length; n++) {
            var l = zn[n];
            l.blockedOn === e && (l.blockedOn = null)
        }
        for (; 0 < zn.length && (n = zn[0],
        n.blockedOn === null); )
            Gh(n),
            n.blockedOn === null && zn.shift();
        if (n = (e.ownerDocument || e).$$reactFormReplay,
        n != null)
            for (l = 0; l < n.length; l += 3) {
                var i = n[l]
                  , s = n[l + 1]
                  , h = i[at] || null;
                if (typeof s == "function")
                    h || Vh(n);
                else if (h) {
                    var y = null;
                    if (s && s.hasAttribute("formAction")) {
                        if (i = s,
                        h = s[at] || null)
                            y = h.formAction;
                        else if (Ps(i) !== null)
                            continue
                    } else
                        y = h.action;
                    typeof y == "function" ? n[l + 1] = y : (n.splice(l, 3),
                    l -= 3),
                    Vh(n)
                }
            }
    }
    function Qh() {
        function e(s) {
            s.canIntercept && s.info === "react-transition" && s.intercept({
                handler: function() {
                    return new Promise(function(h) {
                        return i = h
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            i !== null && (i(),
            i = null),
            l || setTimeout(n, 20)
        }
        function n() {
            if (!l && !navigation.transition) {
                var s = navigation.currentEntry;
                s && s.url != null && navigation.navigate(s.url, {
                    state: s.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1
              , i = null;
            return navigation.addEventListener("navigate", e),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(n, 100),
            function() {
                l = !0,
                navigation.removeEventListener("navigate", e),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                i !== null && (i(),
                i = null)
            }
        }
    }
    function to(e) {
        this._internalRoot = e
    }
    yu.prototype.render = to.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var n = t.current
          , l = bt();
        zh(n, l, e, t, null, null)
    }
    ,
    yu.prototype.unmount = to.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            zh(e.current, 2, null, e, null, null),
            Wi(),
            t[nl] = null
        }
    }
    ;
    function yu(e) {
        this._internalRoot = e
    }
    yu.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Io();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < zn.length && t !== 0 && t < zn[n].priority; n++)
                ;
            zn.splice(n, 0, e),
            n === 0 && Gh(e)
        }
    }
    ;
    var Xh = a.version;
    if (Xh !== "19.2.4")
        throw Error(o(527, Xh, "19.2.4"));
    X.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","),
            Error(o(268, e)));
        return e = p(t),
        e = e !== null ? x(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var hy = {
        bundleType: 0,
        version: "19.2.4",
        rendererPackageName: "react-dom",
        currentDispatcherRef: L,
        reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var vu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vu.isDisabled && vu.supportsFiber)
            try {
                Kl = vu.inject(hy),
                dt = vu
            } catch {}
    }
    return Va.createRoot = function(e, t) {
        if (!c(e))
            throw Error(o(299));
        var n = !1
          , l = ""
          , i = Wf
          , s = If
          , h = Pf;
        return t != null && (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
        t.onCaughtError !== void 0 && (s = t.onCaughtError),
        t.onRecoverableError !== void 0 && (h = t.onRecoverableError)),
        t = Dh(e, 1, !1, null, null, n, l, null, i, s, h, Qh),
        e[nl] = t.current,
        Us(e),
        new to(t)
    }
    ,
    Va.hydrateRoot = function(e, t, n) {
        if (!c(e))
            throw Error(o(299));
        var l = !1
          , i = ""
          , s = Wf
          , h = If
          , y = Pf
          , _ = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0),
        n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
        n.onCaughtError !== void 0 && (h = n.onCaughtError),
        n.onRecoverableError !== void 0 && (y = n.onRecoverableError),
        n.formState !== void 0 && (_ = n.formState)),
        t = Dh(e, 1, !0, t, n ?? null, l, i, _, s, h, y, Qh),
        t.context = jh(null),
        n = t.current,
        l = bt(),
        l = Zu(l),
        i = xn(l),
        i.callback = null,
        bn(n, i, l),
        n = l,
        t.current.lanes = n,
        Jl(t, n),
        qt(t),
        e[nl] = t.current,
        Us(e),
        new yu(t)
    }
    ,
    Va.version = "19.2.4",
    Va
}
var Jm;
function h1() {
    if (Jm)
        return Eo.exports;
    Jm = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    Eo.exports = d1(),
    Eo.exports
}
var m1 = h1();
var $m = "popstate";
function g1(u={}) {
    function a(o, c) {
        let {pathname: f, search: d, hash: m} = o.location;
        return jo("", {
            pathname: f,
            search: d,
            hash: m
        }, c.state && c.state.usr || null, c.state && c.state.key || "default")
    }
    function r(o, c) {
        return typeof c == "string" ? c : Fa(c)
    }
    return y1(a, r, null, u)
}
function Ze(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function Vt(u, a) {
    if (!u) {
        typeof console < "u" && console.warn(a);
        try {
            throw new Error(a)
        } catch {}
    }
}
function p1() {
    return Math.random().toString(36).substring(2, 10)
}
function Fm(u, a) {
    return {
        usr: u.state,
        key: u.key,
        idx: a
    }
}
function jo(u, a, r=null, o) {
    return {
        pathname: typeof u == "string" ? u : u.pathname,
        search: "",
        hash: "",
        ...typeof a == "string" ? Ia(a) : a,
        state: r,
        key: a && a.key || o || p1()
    }
}
function Fa({pathname: u="/", search: a="", hash: r=""}) {
    return a && a !== "?" && (u += a.charAt(0) === "?" ? a : "?" + a),
    r && r !== "#" && (u += r.charAt(0) === "#" ? r : "#" + r),
    u
}
function Ia(u) {
    let a = {};
    if (u) {
        let r = u.indexOf("#");
        r >= 0 && (a.hash = u.substring(r),
        u = u.substring(0, r));
        let o = u.indexOf("?");
        o >= 0 && (a.search = u.substring(o),
        u = u.substring(0, o)),
        u && (a.pathname = u)
    }
    return a
}
function y1(u, a, r, o={}) {
    let {window: c=document.defaultView, v5Compat: f=!1} = o
      , d = c.history
      , m = "POP"
      , g = null
      , p = x();
    p == null && (p = 0,
    d.replaceState({
        ...d.state,
        idx: p
    }, ""));
    function x() {
        return (d.state || {
            idx: null
        }).idx
    }
    function v() {
        m = "POP";
        let w = x()
          , j = w == null ? null : w - p;
        p = w,
        g && g({
            action: m,
            location: O.location,
            delta: j
        })
    }
    function S(w, j) {
        m = "PUSH";
        let U = jo(O.location, w, j);
        p = x() + 1;
        let V = Fm(U, p)
          , J = O.createHref(U);
        try {
            d.pushState(V, "", J)
        } catch (W) {
            if (W instanceof DOMException && W.name === "DataCloneError")
                throw W;
            c.location.assign(J)
        }
        f && g && g({
            action: m,
            location: O.location,
            delta: 1
        })
    }
    function b(w, j) {
        m = "REPLACE";
        let U = jo(O.location, w, j);
        p = x();
        let V = Fm(U, p)
          , J = O.createHref(U);
        d.replaceState(V, "", J),
        f && g && g({
            action: m,
            location: O.location,
            delta: 0
        })
    }
    function E(w) {
        return v1(w)
    }
    let O = {
        get action() {
            return m
        },
        get location() {
            return u(c, d)
        },
        listen(w) {
            if (g)
                throw new Error("A history only accepts one active listener");
            return c.addEventListener($m, v),
            g = w,
            () => {
                c.removeEventListener($m, v),
                g = null
            }
        },
        createHref(w) {
            return a(c, w)
        },
        createURL: E,
        encodeLocation(w) {
            let j = E(w);
            return {
                pathname: j.pathname,
                search: j.search,
                hash: j.hash
            }
        },
        push: S,
        replace: b,
        go(w) {
            return d.go(w)
        }
    };
    return O
}
function v1(u, a=!1) {
    let r = "http://localhost";
    typeof window < "u" && (r = window.location.origin !== "null" ? window.location.origin : window.location.href),
    Ze(r, "No window.location.(origin|href) available to create URL");
    let o = typeof u == "string" ? u : Fa(u);
    return o = o.replace(/ $/, "%20"),
    !a && o.startsWith("//") && (o = r + o),
    new URL(o,r)
}
function Eg(u, a, r="/") {
    return x1(u, a, r, !1)
}
function x1(u, a, r, o) {
    let c = typeof a == "string" ? Ia(a) : a
      , f = on(c.pathname || "/", r);
    if (f == null)
        return null;
    let d = _g(u);
    b1(d);
    let m = null;
    for (let g = 0; m == null && g < d.length; ++g) {
        let p = M1(f);
        m = R1(d[g], p, o)
    }
    return m
}
function _g(u, a=[], r=[], o="", c=!1) {
    let f = (d, m, g=c, p) => {
        let x = {
            relativePath: p === void 0 ? d.path || "" : p,
            caseSensitive: d.caseSensitive === !0,
            childrenIndex: m,
            route: d
        };
        if (x.relativePath.startsWith("/")) {
            if (!x.relativePath.startsWith(o) && g)
                return;
            Ze(x.relativePath.startsWith(o), `Absolute route path "${x.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            x.relativePath = x.relativePath.slice(o.length)
        }
        let v = sn([o, x.relativePath])
          , S = r.concat(x);
        d.children && d.children.length > 0 && (Ze(d.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${v}".`),
        _g(d.children, a, S, v, g)),
        !(d.path == null && !d.index) && a.push({
            path: v,
            score: T1(v, d.index),
            routesMeta: S
        })
    }
    ;
    return u.forEach( (d, m) => {
        if (d.path === "" || !d.path?.includes("?"))
            f(d, m);
        else
            for (let g of Cg(d.path))
                f(d, m, !0, g)
    }
    ),
    a
}
function Cg(u) {
    let a = u.split("/");
    if (a.length === 0)
        return [];
    let[r,...o] = a
      , c = r.endsWith("?")
      , f = r.replace(/\?$/, "");
    if (o.length === 0)
        return c ? [f, ""] : [f];
    let d = Cg(o.join("/"))
      , m = [];
    return m.push(...d.map(g => g === "" ? f : [f, g].join("/"))),
    c && m.push(...d),
    m.map(g => u.startsWith("/") && g === "" ? "/" : g)
}
function b1(u) {
    u.sort( (a, r) => a.score !== r.score ? r.score - a.score : O1(a.routesMeta.map(o => o.childrenIndex), r.routesMeta.map(o => o.childrenIndex)))
}
var S1 = /^:[\w-]+$/
  , E1 = 3
  , _1 = 2
  , C1 = 1
  , w1 = 10
  , A1 = -2
  , Wm = u => u === "*";
function T1(u, a) {
    let r = u.split("/")
      , o = r.length;
    return r.some(Wm) && (o += A1),
    a && (o += _1),
    r.filter(c => !Wm(c)).reduce( (c, f) => c + (S1.test(f) ? E1 : f === "" ? C1 : w1), o)
}
function O1(u, a) {
    return u.length === a.length && u.slice(0, -1).every( (o, c) => o === a[c]) ? u[u.length - 1] - a[a.length - 1] : 0
}
function R1(u, a, r=!1) {
    let {routesMeta: o} = u
      , c = {}
      , f = "/"
      , d = [];
    for (let m = 0; m < o.length; ++m) {
        let g = o[m]
          , p = m === o.length - 1
          , x = f === "/" ? a : a.slice(f.length) || "/"
          , v = Du({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: p
        }, x)
          , S = g.route;
        if (!v && p && r && !o[o.length - 1].route.index && (v = Du({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: !1
        }, x)),
        !v)
            return null;
        Object.assign(c, v.params),
        d.push({
            params: c,
            pathname: sn([f, v.pathname]),
            pathnameBase: L1(sn([f, v.pathnameBase])),
            route: S
        }),
        v.pathnameBase !== "/" && (f = sn([f, v.pathnameBase]))
    }
    return d
}
function Du(u, a) {
    typeof u == "string" && (u = {
        path: u,
        caseSensitive: !1,
        end: !0
    });
    let[r,o] = N1(u.path, u.caseSensitive, u.end)
      , c = a.match(r);
    if (!c)
        return null;
    let f = c[0]
      , d = f.replace(/(.)\/+$/, "$1")
      , m = c.slice(1);
    return {
        params: o.reduce( (p, {paramName: x, isOptional: v}, S) => {
            if (x === "*") {
                let E = m[S] || "";
                d = f.slice(0, f.length - E.length).replace(/(.)\/+$/, "$1")
            }
            const b = m[S];
            return v && !b ? p[x] = void 0 : p[x] = (b || "").replace(/%2F/g, "/"),
            p
        }
        , {}),
        pathname: f,
        pathnameBase: d,
        pattern: u
    }
}
function N1(u, a=!1, r=!0) {
    Vt(u === "*" || !u.endsWith("*") || u.endsWith("/*"), `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`);
    let o = []
      , c = "^" + u.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (d, m, g) => (o.push({
        paramName: m,
        isOptional: g != null
    }),
    g ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return u.endsWith("*") ? (o.push({
        paramName: "*"
    }),
    c += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? c += "\\/*$" : u !== "" && u !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c,a ? void 0 : "i"), o]
}
function M1(u) {
    try {
        return u.split("/").map(a => decodeURIComponent(a).replace(/\//g, "%2F")).join("/")
    } catch (a) {
        return Vt(!1, `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),
        u
    }
}
function on(u, a) {
    if (a === "/")
        return u;
    if (!u.toLowerCase().startsWith(a.toLowerCase()))
        return null;
    let r = a.endsWith("/") ? a.length - 1 : a.length
      , o = u.charAt(r);
    return o && o !== "/" ? null : u.slice(r) || "/"
}
var D1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function j1(u, a="/") {
    let {pathname: r, search: o="", hash: c=""} = typeof u == "string" ? Ia(u) : u, f;
    return r ? (r = r.replace(/\/\/+/g, "/"),
    r.startsWith("/") ? f = Im(r.substring(1), "/") : f = Im(r, a)) : f = a,
    {
        pathname: f,
        search: U1(o),
        hash: B1(c)
    }
}
function Im(u, a) {
    let r = a.replace(/\/+$/, "").split("/");
    return u.split("/").forEach(c => {
        c === ".." ? r.length > 1 && r.pop() : c !== "." && r.push(c)
    }
    ),
    r.length > 1 ? r.join("/") : "/"
}
function Ao(u, a, r, o) {
    return `Cannot include a '${u}' character in a manually specified \`to.${a}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function z1(u) {
    return u.filter( (a, r) => r === 0 || a.route.path && a.route.path.length > 0)
}
function wg(u) {
    let a = z1(u);
    return a.map( (r, o) => o === a.length - 1 ? r.pathname : r.pathnameBase)
}
function Ag(u, a, r, o=!1) {
    let c;
    typeof u == "string" ? c = Ia(u) : (c = {
        ...u
    },
    Ze(!c.pathname || !c.pathname.includes("?"), Ao("?", "pathname", "search", c)),
    Ze(!c.pathname || !c.pathname.includes("#"), Ao("#", "pathname", "hash", c)),
    Ze(!c.search || !c.search.includes("#"), Ao("#", "search", "hash", c)));
    let f = u === "" || c.pathname === "", d = f ? "/" : c.pathname, m;
    if (d == null)
        m = r;
    else {
        let v = a.length - 1;
        if (!o && d.startsWith("..")) {
            let S = d.split("/");
            for (; S[0] === ".."; )
                S.shift(),
                v -= 1;
            c.pathname = S.join("/")
        }
        m = v >= 0 ? a[v] : "/"
    }
    let g = j1(c, m)
      , p = d && d !== "/" && d.endsWith("/")
      , x = (f || d === ".") && r.endsWith("/");
    return !g.pathname.endsWith("/") && (p || x) && (g.pathname += "/"),
    g
}
var sn = u => u.join("/").replace(/\/\/+/g, "/")
  , L1 = u => u.replace(/\/+$/, "").replace(/^\/*/, "/")
  , U1 = u => !u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u
  , B1 = u => !u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u
  , H1 = class {
    constructor(u, a, r, o=!1) {
        this.status = u,
        this.statusText = a || "",
        this.internal = o,
        r instanceof Error ? (this.data = r.toString(),
        this.error = r) : this.data = r
    }
}
;
function q1(u) {
    return u != null && typeof u.status == "number" && typeof u.statusText == "string" && typeof u.internal == "boolean" && "data"in u
}
function G1(u) {
    return u.map(a => a.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var Tg = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Og(u, a) {
    let r = u;
    if (typeof r != "string" || !D1.test(r))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: r
        };
    let o = r
      , c = !1;
    if (Tg)
        try {
            let f = new URL(window.location.href)
              , d = r.startsWith("//") ? new URL(f.protocol + r) : new URL(r)
              , m = on(d.pathname, a);
            d.origin === f.origin && m != null ? r = m + d.search + d.hash : c = !0
        } catch {
            Vt(!1, `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: o,
        isExternal: c,
        to: r
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Rg = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Rg);
var Y1 = ["GET", ...Rg];
new Set(Y1);
var Xl = H.createContext(null);
Xl.displayName = "DataRouter";
var Lu = H.createContext(null);
Lu.displayName = "DataRouterState";
var V1 = H.createContext(!1)
  , Ng = H.createContext({
    isTransitioning: !1
});
Ng.displayName = "ViewTransition";
var Q1 = H.createContext(new Map);
Q1.displayName = "Fetchers";
var X1 = H.createContext(null);
X1.displayName = "Await";
var Mt = H.createContext(null);
Mt.displayName = "Navigation";
var Uu = H.createContext(null);
Uu.displayName = "Location";
var cn = H.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
cn.displayName = "Route";
var Ho = H.createContext(null);
Ho.displayName = "RouteError";
var Mg = "REACT_ROUTER_ERROR"
  , Z1 = "REDIRECT"
  , K1 = "ROUTE_ERROR_RESPONSE";
function k1(u) {
    if (u.startsWith(`${Mg}:${Z1}:{`))
        try {
            let a = JSON.parse(u.slice(28));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
                return a
        } catch {}
}
function J1(u) {
    if (u.startsWith(`${Mg}:${K1}:{`))
        try {
            let a = JSON.parse(u.slice(40));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
                return new H1(a.status,a.statusText,a.data)
        } catch {}
}
function $1(u, {relative: a}={}) {
    Ze(Pa(), "useHref() may be used only in the context of a <Router> component.");
    let {basename: r, navigator: o} = H.useContext(Mt)
      , {hash: c, pathname: f, search: d} = ei(u, {
        relative: a
    })
      , m = f;
    return r !== "/" && (m = f === "/" ? r : sn([r, f])),
    o.createHref({
        pathname: m,
        search: d,
        hash: c
    })
}
function Pa() {
    return H.useContext(Uu) != null
}
function Un() {
    return Ze(Pa(), "useLocation() may be used only in the context of a <Router> component."),
    H.useContext(Uu).location
}
var Dg = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function jg(u) {
    H.useContext(Mt).static || H.useLayoutEffect(u)
}
function zg() {
    let {isDataRoute: u} = H.useContext(cn);
    return u ? sx() : F1()
}
function F1() {
    Ze(Pa(), "useNavigate() may be used only in the context of a <Router> component.");
    let u = H.useContext(Xl)
      , {basename: a, navigator: r} = H.useContext(Mt)
      , {matches: o} = H.useContext(cn)
      , {pathname: c} = Un()
      , f = JSON.stringify(wg(o))
      , d = H.useRef(!1);
    return jg( () => {
        d.current = !0
    }
    ),
    H.useCallback( (g, p={}) => {
        if (Vt(d.current, Dg),
        !d.current)
            return;
        if (typeof g == "number") {
            r.go(g);
            return
        }
        let x = Ag(g, JSON.parse(f), c, p.relative === "path");
        u == null && a !== "/" && (x.pathname = x.pathname === "/" ? a : sn([a, x.pathname])),
        (p.replace ? r.replace : r.push)(x, p.state, p)
    }
    , [a, r, f, c, u])
}
H.createContext(null);
function ei(u, {relative: a}={}) {
    let {matches: r} = H.useContext(cn)
      , {pathname: o} = Un()
      , c = JSON.stringify(wg(r));
    return H.useMemo( () => Ag(u, JSON.parse(c), o, a === "path"), [u, c, o, a])
}
function W1(u, a) {
    return Lg(u)
}
function Lg(u, a, r, o, c) {
    Ze(Pa(), "useRoutes() may be used only in the context of a <Router> component.");
    let {navigator: f} = H.useContext(Mt)
      , {matches: d} = H.useContext(cn)
      , m = d[d.length - 1]
      , g = m ? m.params : {}
      , p = m ? m.pathname : "/"
      , x = m ? m.pathnameBase : "/"
      , v = m && m.route;
    {
        let U = v && v.path || "";
        Bg(p, !v || U.endsWith("*") || U.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U === "/" ? "*" : `${U}/*`}">.`)
    }
    let S = Un(), b;
    b = S;
    let E = b.pathname || "/"
      , O = E;
    if (x !== "/") {
        let U = x.replace(/^\//, "").split("/");
        O = "/" + E.replace(/^\//, "").split("/").slice(U.length).join("/")
    }
    let w = Eg(u, {
        pathname: O
    });
    return Vt(v || w != null, `No routes matched location "${b.pathname}${b.search}${b.hash}" `),
    Vt(w == null || w[w.length - 1].route.element !== void 0 || w[w.length - 1].route.Component !== void 0 || w[w.length - 1].route.lazy !== void 0, `Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),
    nx(w && w.map(U => Object.assign({}, U, {
        params: Object.assign({}, g, U.params),
        pathname: sn([x, f.encodeLocation ? f.encodeLocation(U.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathname]),
        pathnameBase: U.pathnameBase === "/" ? x : sn([x, f.encodeLocation ? f.encodeLocation(U.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathnameBase])
    })), d, r, o, c)
}
function I1() {
    let u = rx()
      , a = q1(u) ? `${u.status} ${u.statusText}` : u instanceof Error ? u.message : JSON.stringify(u)
      , r = u instanceof Error ? u.stack : null
      , o = "rgba(200,200,200, 0.5)"
      , c = {
        padding: "0.5rem",
        backgroundColor: o
    }
      , f = {
        padding: "2px 4px",
        backgroundColor: o
    }
      , d = null;
    return console.error("Error handled by React Router default ErrorBoundary:", u),
    d = H.createElement(H.Fragment, null, H.createElement("p", null, "💿 Hey developer 👋"), H.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", H.createElement("code", {
        style: f
    }, "ErrorBoundary"), " or", " ", H.createElement("code", {
        style: f
    }, "errorElement"), " prop on your route.")),
    H.createElement(H.Fragment, null, H.createElement("h2", null, "Unexpected Application Error!"), H.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, a), r ? H.createElement("pre", {
        style: c
    }, r) : null, d)
}
var P1 = H.createElement(I1, null)
  , Ug = class extends H.Component {
    constructor(u) {
        super(u),
        this.state = {
            location: u.location,
            revalidation: u.revalidation,
            error: u.error
        }
    }
    static getDerivedStateFromError(u) {
        return {
            error: u
        }
    }
    static getDerivedStateFromProps(u, a) {
        return a.location !== u.location || a.revalidation !== "idle" && u.revalidation === "idle" ? {
            error: u.error,
            location: u.location,
            revalidation: u.revalidation
        } : {
            error: u.error !== void 0 ? u.error : a.error,
            location: a.location,
            revalidation: u.revalidation || a.revalidation
        }
    }
    componentDidCatch(u, a) {
        this.props.onError ? this.props.onError(u, a) : console.error("React Router caught the following error during render", u)
    }
    render() {
        let u = this.state.error;
        if (this.context && typeof u == "object" && u && "digest"in u && typeof u.digest == "string") {
            const r = J1(u.digest);
            r && (u = r)
        }
        let a = u !== void 0 ? H.createElement(cn.Provider, {
            value: this.props.routeContext
        }, H.createElement(Ho.Provider, {
            value: u,
            children: this.props.component
        })) : this.props.children;
        return this.context ? H.createElement(ex, {
            error: u
        }, a) : a
    }
}
;
Ug.contextType = V1;
var To = new WeakMap;
function ex({children: u, error: a}) {
    let {basename: r} = H.useContext(Mt);
    if (typeof a == "object" && a && "digest"in a && typeof a.digest == "string") {
        let o = k1(a.digest);
        if (o) {
            let c = To.get(a);
            if (c)
                throw c;
            let f = Og(o.location, r);
            if (Tg && !To.get(a))
                if (f.isExternal || o.reloadDocument)
                    window.location.href = f.absoluteURL || f.to;
                else {
                    const d = Promise.resolve().then( () => window.__reactRouterDataRouter.navigate(f.to, {
                        replace: o.replace
                    }));
                    throw To.set(a, d),
                    d
                }
            return H.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${f.absoluteURL || f.to}`
            })
        }
    }
    return u
}
function tx({routeContext: u, match: a, children: r}) {
    let o = H.useContext(Xl);
    return o && o.static && o.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = a.route.id),
    H.createElement(cn.Provider, {
        value: u
    }, r)
}
function nx(u, a=[], r=null, o=null, c=null) {
    if (u == null) {
        if (!r)
            return null;
        if (r.errors)
            u = r.matches;
        else if (a.length === 0 && !r.initialized && r.matches.length > 0)
            u = r.matches;
        else
            return null
    }
    let f = u
      , d = r?.errors;
    if (d != null) {
        let x = f.findIndex(v => v.route.id && d?.[v.route.id] !== void 0);
        Ze(x >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),
        f = f.slice(0, Math.min(f.length, x + 1))
    }
    let m = !1
      , g = -1;
    if (r)
        for (let x = 0; x < f.length; x++) {
            let v = f[x];
            if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (g = x),
            v.route.id) {
                let {loaderData: S, errors: b} = r
                  , E = v.route.loader && !S.hasOwnProperty(v.route.id) && (!b || b[v.route.id] === void 0);
                if (v.route.lazy || E) {
                    m = !0,
                    g >= 0 ? f = f.slice(0, g + 1) : f = [f[0]];
                    break
                }
            }
        }
    let p = r && o ? (x, v) => {
        o(x, {
            location: r.location,
            params: r.matches?.[0]?.params ?? {},
            unstable_pattern: G1(r.matches),
            errorInfo: v
        })
    }
    : void 0;
    return f.reduceRight( (x, v, S) => {
        let b, E = !1, O = null, w = null;
        r && (b = d && v.route.id ? d[v.route.id] : void 0,
        O = v.route.errorElement || P1,
        m && (g < 0 && S === 0 ? (Bg("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
        E = !0,
        w = null) : g === S && (E = !0,
        w = v.route.hydrateFallbackElement || null)));
        let j = a.concat(f.slice(0, S + 1))
          , U = () => {
            let V;
            return b ? V = O : E ? V = w : v.route.Component ? V = H.createElement(v.route.Component, null) : v.route.element ? V = v.route.element : V = x,
            H.createElement(tx, {
                match: v,
                routeContext: {
                    outlet: x,
                    matches: j,
                    isDataRoute: r != null
                },
                children: V
            })
        }
        ;
        return r && (v.route.ErrorBoundary || v.route.errorElement || S === 0) ? H.createElement(Ug, {
            location: r.location,
            revalidation: r.revalidation,
            component: O,
            error: b,
            children: U(),
            routeContext: {
                outlet: null,
                matches: j,
                isDataRoute: !0
            },
            onError: p
        }) : U()
    }
    , null)
}
function qo(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function lx(u) {
    let a = H.useContext(Xl);
    return Ze(a, qo(u)),
    a
}
function ax(u) {
    let a = H.useContext(Lu);
    return Ze(a, qo(u)),
    a
}
function ix(u) {
    let a = H.useContext(cn);
    return Ze(a, qo(u)),
    a
}
function Go(u) {
    let a = ix(u)
      , r = a.matches[a.matches.length - 1];
    return Ze(r.route.id, `${u} can only be used on routes that contain a unique "id"`),
    r.route.id
}
function ux() {
    return Go("useRouteId")
}
function rx() {
    let u = H.useContext(Ho)
      , a = ax("useRouteError")
      , r = Go("useRouteError");
    return u !== void 0 ? u : a.errors?.[r]
}
function sx() {
    let {router: u} = lx("useNavigate")
      , a = Go("useNavigate")
      , r = H.useRef(!1);
    return jg( () => {
        r.current = !0
    }
    ),
    H.useCallback(async (c, f={}) => {
        Vt(r.current, Dg),
        r.current && (typeof c == "number" ? await u.navigate(c) : await u.navigate(c, {
            fromRouteId: a,
            ...f
        }))
    }
    , [u, a])
}
var Pm = {};
function Bg(u, a, r) {
    !a && !Pm[u] && (Pm[u] = !0,
    Vt(!1, r))
}
H.memo(ox);
function ox({routes: u, future: a, state: r, onError: o}) {
    return Lg(u, void 0, r, o, a)
}
function cx({basename: u="/", children: a=null, location: r, navigationType: o="POP", navigator: c, static: f=!1, unstable_useTransitions: d}) {
    Ze(!Pa(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let m = u.replace(/^\/*/, "/")
      , g = H.useMemo( () => ({
        basename: m,
        navigator: c,
        static: f,
        unstable_useTransitions: d,
        future: {}
    }), [m, c, f, d]);
    typeof r == "string" && (r = Ia(r));
    let {pathname: p="/", search: x="", hash: v="", state: S=null, key: b="default"} = r
      , E = H.useMemo( () => {
        let O = on(p, m);
        return O == null ? null : {
            location: {
                pathname: O,
                search: x,
                hash: v,
                state: S,
                key: b
            },
            navigationType: o
        }
    }
    , [m, p, x, v, S, b, o]);
    return Vt(E != null, `<Router basename="${m}"> is not able to match the URL "${p}${x}${v}" because it does not start with the basename, so the <Router> won't render anything.`),
    E == null ? null : H.createElement(Mt.Provider, {
        value: g
    }, H.createElement(Uu.Provider, {
        children: a,
        value: E
    }))
}
var Au = "get"
  , Tu = "application/x-www-form-urlencoded";
function Bu(u) {
    return typeof HTMLElement < "u" && u instanceof HTMLElement
}
function fx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "button"
}
function dx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "form"
}
function hx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "input"
}
function mx(u) {
    return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey)
}
function gx(u, a) {
    return u.button === 0 && (!a || a === "_self") && !mx(u)
}
var wu = null;
function px() {
    if (wu === null)
        try {
            new FormData(document.createElement("form"),0),
            wu = !1
        } catch {
            wu = !0
        }
    return wu
}
var yx = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function Oo(u) {
    return u != null && !yx.has(u) ? (Vt(!1, `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Tu}"`),
    null) : u
}
function vx(u, a) {
    let r, o, c, f, d;
    if (dx(u)) {
        let m = u.getAttribute("action");
        o = m ? on(m, a) : null,
        r = u.getAttribute("method") || Au,
        c = Oo(u.getAttribute("enctype")) || Tu,
        f = new FormData(u)
    } else if (fx(u) || hx(u) && (u.type === "submit" || u.type === "image")) {
        let m = u.form;
        if (m == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let g = u.getAttribute("formaction") || m.getAttribute("action");
        if (o = g ? on(g, a) : null,
        r = u.getAttribute("formmethod") || m.getAttribute("method") || Au,
        c = Oo(u.getAttribute("formenctype")) || Oo(m.getAttribute("enctype")) || Tu,
        f = new FormData(m,u),
        !px()) {
            let {name: p, type: x, value: v} = u;
            if (x === "image") {
                let S = p ? `${p}.` : "";
                f.append(`${S}x`, "0"),
                f.append(`${S}y`, "0")
            } else
                p && f.append(p, v)
        }
    } else {
        if (Bu(u))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        r = Au,
        o = null,
        c = Tu,
        d = u
    }
    return f && c === "text/plain" && (d = f,
    f = void 0),
    {
        action: o,
        method: r.toLowerCase(),
        encType: c,
        formData: f,
        body: d
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Yo(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function xx(u, a, r, o) {
    let c = typeof u == "string" ? new URL(u,typeof window > "u" ? "server://singlefetch/" : window.location.origin) : u;
    return r ? c.pathname.endsWith("/") ? c.pathname = `${c.pathname}_.${o}` : c.pathname = `${c.pathname}.${o}` : c.pathname === "/" ? c.pathname = `_root.${o}` : a && on(c.pathname, a) === "/" ? c.pathname = `${a.replace(/\/$/, "")}/_root.${o}` : c.pathname = `${c.pathname.replace(/\/$/, "")}.${o}`,
    c
}
async function bx(u, a) {
    if (u.id in a)
        return a[u.id];
    try {
        let r = await import(u.module);
        return a[u.id] = r,
        r
    } catch (r) {
        return console.error(`Error loading route module \`${u.module}\`, reloading page...`),
        console.error(r),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function Sx(u) {
    return u == null ? !1 : u.href == null ? u.rel === "preload" && typeof u.imageSrcSet == "string" && typeof u.imageSizes == "string" : typeof u.rel == "string" && typeof u.href == "string"
}
async function Ex(u, a, r) {
    let o = await Promise.all(u.map(async c => {
        let f = a.routes[c.route.id];
        if (f) {
            let d = await bx(f, r);
            return d.links ? d.links() : []
        }
        return []
    }
    ));
    return Ax(o.flat(1).filter(Sx).filter(c => c.rel === "stylesheet" || c.rel === "preload").map(c => c.rel === "stylesheet" ? {
        ...c,
        rel: "prefetch",
        as: "style"
    } : {
        ...c,
        rel: "prefetch"
    }))
}
function eg(u, a, r, o, c, f) {
    let d = (g, p) => r[p] ? g.route.id !== r[p].route.id : !0
      , m = (g, p) => r[p].pathname !== g.pathname || r[p].route.path?.endsWith("*") && r[p].params["*"] !== g.params["*"];
    return f === "assets" ? a.filter( (g, p) => d(g, p) || m(g, p)) : f === "data" ? a.filter( (g, p) => {
        let x = o.routes[g.route.id];
        if (!x || !x.hasLoader)
            return !1;
        if (d(g, p) || m(g, p))
            return !0;
        if (g.route.shouldRevalidate) {
            let v = g.route.shouldRevalidate({
                currentUrl: new URL(c.pathname + c.search + c.hash,window.origin),
                currentParams: r[0]?.params || {},
                nextUrl: new URL(u,window.origin),
                nextParams: g.params,
                defaultShouldRevalidate: !0
            });
            if (typeof v == "boolean")
                return v
        }
        return !0
    }
    ) : []
}
function _x(u, a, {includeHydrateFallback: r}={}) {
    return Cx(u.map(o => {
        let c = a.routes[o.route.id];
        if (!c)
            return [];
        let f = [c.module];
        return c.clientActionModule && (f = f.concat(c.clientActionModule)),
        c.clientLoaderModule && (f = f.concat(c.clientLoaderModule)),
        r && c.hydrateFallbackModule && (f = f.concat(c.hydrateFallbackModule)),
        c.imports && (f = f.concat(c.imports)),
        f
    }
    ).flat(1))
}
function Cx(u) {
    return [...new Set(u)]
}
function wx(u) {
    let a = {}
      , r = Object.keys(u).sort();
    for (let o of r)
        a[o] = u[o];
    return a
}
function Ax(u, a) {
    let r = new Set;
    return new Set(a),
    u.reduce( (o, c) => {
        let f = JSON.stringify(wx(c));
        return r.has(f) || (r.add(f),
        o.push({
            key: f,
            link: c
        })),
        o
    }
    , [])
}
function Hg() {
    let u = H.useContext(Xl);
    return Yo(u, "You must render this element inside a <DataRouterContext.Provider> element"),
    u
}
function Tx() {
    let u = H.useContext(Lu);
    return Yo(u, "You must render this element inside a <DataRouterStateContext.Provider> element"),
    u
}
var Vo = H.createContext(void 0);
Vo.displayName = "FrameworkContext";
function qg() {
    let u = H.useContext(Vo);
    return Yo(u, "You must render this element inside a <HydratedRouter> element"),
    u
}
function Ox(u, a) {
    let r = H.useContext(Vo)
      , [o,c] = H.useState(!1)
      , [f,d] = H.useState(!1)
      , {onFocus: m, onBlur: g, onMouseEnter: p, onMouseLeave: x, onTouchStart: v} = a
      , S = H.useRef(null);
    H.useEffect( () => {
        if (u === "render" && d(!0),
        u === "viewport") {
            let O = j => {
                j.forEach(U => {
                    d(U.isIntersecting)
                }
                )
            }
              , w = new IntersectionObserver(O,{
                threshold: .5
            });
            return S.current && w.observe(S.current),
            () => {
                w.disconnect()
            }
        }
    }
    , [u]),
    H.useEffect( () => {
        if (o) {
            let O = setTimeout( () => {
                d(!0)
            }
            , 100);
            return () => {
                clearTimeout(O)
            }
        }
    }
    , [o]);
    let b = () => {
        c(!0)
    }
      , E = () => {
        c(!1),
        d(!1)
    }
    ;
    return r ? u !== "intent" ? [f, S, {}] : [f, S, {
        onFocus: Qa(m, b),
        onBlur: Qa(g, E),
        onMouseEnter: Qa(p, b),
        onMouseLeave: Qa(x, E),
        onTouchStart: Qa(v, b)
    }] : [!1, S, {}]
}
function Qa(u, a) {
    return r => {
        u && u(r),
        r.defaultPrevented || a(r)
    }
}
function Rx({page: u, ...a}) {
    let {router: r} = Hg()
      , o = H.useMemo( () => Eg(r.routes, u, r.basename), [r.routes, u, r.basename]);
    return o ? H.createElement(Mx, {
        page: u,
        matches: o,
        ...a
    }) : null
}
function Nx(u) {
    let {manifest: a, routeModules: r} = qg()
      , [o,c] = H.useState([]);
    return H.useEffect( () => {
        let f = !1;
        return Ex(u, a, r).then(d => {
            f || c(d)
        }
        ),
        () => {
            f = !0
        }
    }
    , [u, a, r]),
    o
}
function Mx({page: u, matches: a, ...r}) {
    let o = Un()
      , {future: c, manifest: f, routeModules: d} = qg()
      , {basename: m} = Hg()
      , {loaderData: g, matches: p} = Tx()
      , x = H.useMemo( () => eg(u, a, p, f, o, "data"), [u, a, p, f, o])
      , v = H.useMemo( () => eg(u, a, p, f, o, "assets"), [u, a, p, f, o])
      , S = H.useMemo( () => {
        if (u === o.pathname + o.search + o.hash)
            return [];
        let O = new Set
          , w = !1;
        if (a.forEach(U => {
            let V = f.routes[U.route.id];
            !V || !V.hasLoader || (!x.some(J => J.route.id === U.route.id) && U.route.id in g && d[U.route.id]?.shouldRevalidate || V.hasClientLoader ? w = !0 : O.add(U.route.id))
        }
        ),
        O.size === 0)
            return [];
        let j = xx(u, m, c.unstable_trailingSlashAwareDataRequests, "data");
        return w && O.size > 0 && j.searchParams.set("_routes", a.filter(U => O.has(U.route.id)).map(U => U.route.id).join(",")),
        [j.pathname + j.search]
    }
    , [m, c.unstable_trailingSlashAwareDataRequests, g, o, f, x, a, u, d])
      , b = H.useMemo( () => _x(v, f), [v, f])
      , E = Nx(v);
    return H.createElement(H.Fragment, null, S.map(O => H.createElement("link", {
        key: O,
        rel: "prefetch",
        as: "fetch",
        href: O,
        ...r
    })), b.map(O => H.createElement("link", {
        key: O,
        rel: "modulepreload",
        href: O,
        ...r
    })), E.map( ({key: O, link: w}) => H.createElement("link", {
        key: O,
        nonce: r.nonce,
        ...w,
        crossOrigin: w.crossOrigin ?? r.crossOrigin
    })))
}
function Dx(...u) {
    return a => {
        u.forEach(r => {
            typeof r == "function" ? r(a) : r != null && (r.current = a)
        }
        )
    }
}
var jx = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    jx && (window.__reactRouterVersion = "7.13.0")
} catch {}
function zx({basename: u, children: a, unstable_useTransitions: r, window: o}) {
    let c = H.useRef();
    c.current == null && (c.current = g1({
        window: o,
        v5Compat: !0
    }));
    let f = c.current
      , [d,m] = H.useState({
        action: f.action,
        location: f.location
    })
      , g = H.useCallback(p => {
        r === !1 ? m(p) : H.startTransition( () => m(p))
    }
    , [r]);
    return H.useLayoutEffect( () => f.listen(g), [f, g]),
    H.createElement(cx, {
        basename: u,
        children: a,
        location: d.location,
        navigationType: d.action,
        navigator: f,
        unstable_useTransitions: r
    })
}
var Gg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Yg = H.forwardRef(function({onClick: a, discover: r="render", prefetch: o="none", relative: c, reloadDocument: f, replace: d, state: m, target: g, to: p, preventScrollReset: x, viewTransition: v, unstable_defaultShouldRevalidate: S, ...b}, E) {
    let {basename: O, unstable_useTransitions: w} = H.useContext(Mt)
      , j = typeof p == "string" && Gg.test(p)
      , U = Og(p, O);
    p = U.to;
    let V = $1(p, {
        relative: c
    })
      , [J,W,oe] = Ox(o, b)
      , I = Hx(p, {
        replace: d,
        state: m,
        target: g,
        preventScrollReset: x,
        relative: c,
        viewTransition: v,
        unstable_defaultShouldRevalidate: S,
        unstable_useTransitions: w
    });
    function pe(Q) {
        a && a(Q),
        Q.defaultPrevented || I(Q)
    }
    let Ee = H.createElement("a", {
        ...b,
        ...oe,
        href: U.absoluteURL || V,
        onClick: U.isExternal || f ? a : pe,
        ref: Dx(E, W),
        target: g,
        "data-discover": !j && r === "render" ? "true" : void 0
    });
    return J && !j ? H.createElement(H.Fragment, null, Ee, H.createElement(Rx, {
        page: V
    })) : Ee
});
Yg.displayName = "Link";
var Lx = H.forwardRef(function({"aria-current": a="page", caseSensitive: r=!1, className: o="", end: c=!1, style: f, to: d, viewTransition: m, children: g, ...p}, x) {
    let v = ei(d, {
        relative: p.relative
    })
      , S = Un()
      , b = H.useContext(Lu)
      , {navigator: E, basename: O} = H.useContext(Mt)
      , w = b != null && Qx(v) && m === !0
      , j = E.encodeLocation ? E.encodeLocation(v).pathname : v.pathname
      , U = S.pathname
      , V = b && b.navigation && b.navigation.location ? b.navigation.location.pathname : null;
    r || (U = U.toLowerCase(),
    V = V ? V.toLowerCase() : null,
    j = j.toLowerCase()),
    V && O && (V = on(V, O) || V);
    const J = j !== "/" && j.endsWith("/") ? j.length - 1 : j.length;
    let W = U === j || !c && U.startsWith(j) && U.charAt(J) === "/", oe = V != null && (V === j || !c && V.startsWith(j) && V.charAt(j.length) === "/"), I = {
        isActive: W,
        isPending: oe,
        isTransitioning: w
    }, pe = W ? a : void 0, Ee;
    typeof o == "function" ? Ee = o(I) : Ee = [o, W ? "active" : null, oe ? "pending" : null, w ? "transitioning" : null].filter(Boolean).join(" ");
    let Q = typeof f == "function" ? f(I) : f;
    return H.createElement(Yg, {
        ...p,
        "aria-current": pe,
        className: Ee,
        ref: x,
        style: Q,
        to: d,
        viewTransition: m
    }, typeof g == "function" ? g(I) : g)
});
Lx.displayName = "NavLink";
var Ux = H.forwardRef( ({discover: u="render", fetcherKey: a, navigate: r, reloadDocument: o, replace: c, state: f, method: d=Au, action: m, onSubmit: g, relative: p, preventScrollReset: x, viewTransition: v, unstable_defaultShouldRevalidate: S, ...b}, E) => {
    let {unstable_useTransitions: O} = H.useContext(Mt)
      , w = Yx()
      , j = Vx(m, {
        relative: p
    })
      , U = d.toLowerCase() === "get" ? "get" : "post"
      , V = typeof m == "string" && Gg.test(m)
      , J = W => {
        if (g && g(W),
        W.defaultPrevented)
            return;
        W.preventDefault();
        let oe = W.nativeEvent.submitter
          , I = oe?.getAttribute("formmethod") || d
          , pe = () => w(oe || W.currentTarget, {
            fetcherKey: a,
            method: I,
            navigate: r,
            replace: c,
            state: f,
            relative: p,
            preventScrollReset: x,
            viewTransition: v,
            unstable_defaultShouldRevalidate: S
        });
        O && r !== !1 ? H.startTransition( () => pe()) : pe()
    }
    ;
    return H.createElement("form", {
        ref: E,
        method: U,
        action: j,
        onSubmit: o ? g : J,
        ...b,
        "data-discover": !V && u === "render" ? "true" : void 0
    })
}
);
Ux.displayName = "Form";
function Bx(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Vg(u) {
    let a = H.useContext(Xl);
    return Ze(a, Bx(u)),
    a
}
function Hx(u, {target: a, replace: r, state: o, preventScrollReset: c, relative: f, viewTransition: d, unstable_defaultShouldRevalidate: m, unstable_useTransitions: g}={}) {
    let p = zg()
      , x = Un()
      , v = ei(u, {
        relative: f
    });
    return H.useCallback(S => {
        if (gx(S, a)) {
            S.preventDefault();
            let b = r !== void 0 ? r : Fa(x) === Fa(v)
              , E = () => p(u, {
                replace: b,
                state: o,
                preventScrollReset: c,
                relative: f,
                viewTransition: d,
                unstable_defaultShouldRevalidate: m
            });
            g ? H.startTransition( () => E()) : E()
        }
    }
    , [x, p, v, r, o, a, u, c, f, d, m, g])
}
var qx = 0
  , Gx = () => `__${String(++qx)}__`;
function Yx() {
    let {router: u} = Vg("useSubmit")
      , {basename: a} = H.useContext(Mt)
      , r = ux()
      , o = u.fetch
      , c = u.navigate;
    return H.useCallback(async (f, d={}) => {
        let {action: m, method: g, encType: p, formData: x, body: v} = vx(f, a);
        if (d.navigate === !1) {
            let S = d.fetcherKey || Gx();
            await o(S, r, d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: x,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                flushSync: d.flushSync
            })
        } else
            await c(d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: x,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                replace: d.replace,
                state: d.state,
                fromRouteId: r,
                flushSync: d.flushSync,
                viewTransition: d.viewTransition
            })
    }
    , [o, c, a, r])
}
function Vx(u, {relative: a}={}) {
    let {basename: r} = H.useContext(Mt)
      , o = H.useContext(cn);
    Ze(o, "useFormAction must be used inside a RouteContext");
    let[c] = o.matches.slice(-1)
      , f = {
        ...ei(u || ".", {
            relative: a
        })
    }
      , d = Un();
    if (u == null) {
        f.search = d.search;
        let m = new URLSearchParams(f.search)
          , g = m.getAll("index");
        if (g.some(x => x === "")) {
            m.delete("index"),
            g.filter(v => v).forEach(v => m.append("index", v));
            let x = m.toString();
            f.search = x ? `?${x}` : ""
        }
    }
    return (!u || u === ".") && c.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    r !== "/" && (f.pathname = f.pathname === "/" ? r : sn([r, f.pathname])),
    Fa(f)
}
function Qx(u, {relative: a}={}) {
    let r = H.useContext(Ng);
    Ze(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: o} = Vg("useViewTransitionState")
      , c = ei(u, {
        relative: a
    });
    if (!r.isTransitioning)
        return !1;
    let f = on(r.currentLocation.pathname, o) || r.currentLocation.pathname
      , d = on(r.nextLocation.pathname, o) || r.nextLocation.pathname;
    return Du(c.pathname, d) != null || Du(c.pathname, f) != null
}
function Xx() {
    const u = Un();
    return C.jsxs("div", {
        className: "relative flex flex-col items-center justify-center h-screen text-center px-4",
        children: [C.jsx("h1", {
            className: "absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0",
            children: "404"
        }), C.jsxs("div", {
            className: "relative z-10",
            children: [C.jsx("h1", {
                className: "text-xl md:text-2xl font-semibold mt-6",
                children: "This page has not been generated"
            }), C.jsx("p", {
                className: "mt-2 text-base text-gray-400 font-mono",
                children: u.pathname
            }), C.jsx("p", {
                className: "mt-4 text-lg md:text-xl text-gray-500",
                children: "Tell me more about this page, so I can generate it"
            })]
        })]
    })
}
function Zx({scrolled: u}) {
    const a = r => {
        const o = document.getElementById(r);
        o && o.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return C.jsx("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${u ? "bg-[#2B2D32]/95 backdrop-blur-sm shadow-lg" : "bg-[#2B2D32]/92"}`,
        children: C.jsx("div", {
            className: "max-w-[1400px] mx-auto px-8 lg:px-16",
            children: C.jsxs("div", {
                className: "flex items-center justify-between h-20",
                children: [C.jsx("div", {
                    className: "flex items-center cursor-pointer",
                    onClick: () => window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    }),
                    children: C.jsx("img", {
                        // src: "https://static.readdy.ai/image/437501a3e827090cec975aefa8ae7fef/83241c788b6a93bf345c45a1ae26bc20.jpeg",
                        alt: "Sustainabylt",
                        className: "h-12"
                    })
                }), C.jsxs("div", {
                    className: "hidden md:flex items-center space-x-10",
                    children: [C.jsx("button", {
                        onClick: () => a("about"),
                        className: "text-white text-sm font-medium hover:text-[#7A9B76] transition-colors duration-200 cursor-pointer whitespace-nowrap",
                        children: "About"
                    }), C.jsx("button", {
                        onClick: () => a("services"),
                        className: "text-white text-sm font-medium hover:text-[#7A9B76] transition-colors duration-200 cursor-pointer whitespace-nowrap",
                        children: "Services"
                    }), C.jsx("button", {
                        onClick: () => a("why-us"),
                        className: "text-white text-sm font-medium hover:text-[#7A9B76] transition-colors duration-200 cursor-pointer whitespace-nowrap",
                        children: "Why Us"
                    }), C.jsx("button", {
                        onClick: () => a("contact"),
                        className: "text-white text-sm font-medium hover:text-[#7A9B76] transition-colors duration-200 cursor-pointer whitespace-nowrap",
                        children: "Contact"
                    }), C.jsx("button", {
                        onClick: () => a("contact"),
                        className: "bg-[#7A9B76] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6A8B66] transition-all duration-200 cursor-pointer whitespace-nowrap",
                        children: "Get Started"
                    })]
                })]
            })
        })
    })
}
function Kx() {
    const u = () => {
        const r = document.getElementById("contact");
        r && r.scrollIntoView({
            behavior: "smooth"
        })
    }
      , a = () => {
        const r = document.getElementById("services");
        r && r.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return C.jsxs("section", {
        className: "relative h-screen min-h-[900px] flex items-center",
        children: [C.jsxs("div", {
            className: "absolute inset-0",
            children: [C.jsx("img", {
                // src: "https://readdy.ai/api/search-image?query=modern%20commercial%20building%20construction%20site%20at%20dusk%20with%20steel%20structure%20and%20concrete%20framework%2C%20professional%20architectural%20photography%20showing%20large%20scale%20corporate%20office%20building%20under%20construction%2C%20dramatic%20lighting%20with%20blue%20hour%20sky%2C%20clean%20minimal%20composition%20emphasizing%20structural%20precision%20and%20industrial%20strength%2C%20high%20quality%20architectural%20detail&width=1920&height=1080&seq=hero-construction-1&orientation=landscape",
                alt: "Commercial Construction",
                className: "w-full h-full object-cover object-center"
            }), C.jsx("div", {
                className: "absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/25"
            })]
        }), C.jsx("div", {
            className: "relative max-w-[1400px] mx-auto px-8 lg:px-16 w-full",
            children: C.jsxs("div", {
                className: "max-w-[620px]",
                children: [C.jsx("p", {
                    className: "text-[#7A9B76] text-[11px] uppercase tracking-[2px] font-medium mb-6",
                    children: "COMMERCIAL BUILDERS SINCE 2010"
                }), C.jsx("h1", {
                    className: "text-white text-5xl lg:text-[68px] font-bold leading-[1.15] mb-6",
                    children: "Building Sustainable Commercial Spaces That Last"
                }), C.jsx("p", {
                    className: "text-[#D1D5DB] text-lg leading-relaxed mb-12 max-w-[560px]",
                    children: "Trusted commercial builders delivering high-quality projects across Australia"
                }), C.jsxs("div", {
                    className: "flex flex-wrap gap-4",
                    children: [C.jsx("button", {
                        onClick: u,
                        className: "bg-[#7A9B76] text-white px-10 py-4 rounded-[28px] text-base font-medium hover:bg-[#6A8B66] transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap",
                        children: "Contact Our Team"
                    }), C.jsx("button", {
                        onClick: a,
                        className: "bg-transparent border-2 border-white text-white px-10 py-4 rounded-[28px] text-base font-medium hover:bg-white/10 transition-all duration-300 cursor-pointer whitespace-nowrap",
                        children: "View Our Services"
                    })]
                })]
            })
        })]
    })
}
function kx() {
    return C.jsx("section", {
        id: "about",
        className: "py-32 lg:py-40 bg-white",
        children: C.jsx("div", {
            className: "max-w-[1200px] mx-auto px-8 lg:px-16",
            children: C.jsxs("div", {
                className: "grid lg:grid-cols-[40%_60%] gap-16 items-center",
                children: [C.jsxs("div", {
                    children: [C.jsx("p", {
                        className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                        children: "ABOUT SUSTAINABYLT"
                    }), C.jsx("h2", {
                        className: "text-[#2B2D32] text-[42px] font-bold leading-tight mb-6",
                        children: "Precision-Built Commercial Projects"
                    }), C.jsx("p", {
                        className: "text-[#4B5563] text-[17px] leading-[1.75] mb-12 max-w-[420px]",
                        children: "We are a commercial building company delivering high-performance projects with a strong focus on sustainability, precision, and long-term value. Our experienced team brings expertise across all phases of commercial construction."
                    }), C.jsxs("div", {
                        className: "flex flex-wrap gap-12",
                        children: [C.jsxs("div", {
                            children: [C.jsx("div", {
                                className: "text-[#2B2D32] text-5xl font-bold mb-2",
                                children: "15+"
                            }), C.jsx("div", {
                                className: "text-[#6B7280] text-[13px] uppercase tracking-wide",
                                children: "Years Experience"
                            })]
                        }), C.jsxs("div", {
                            children: [C.jsx("div", {
                                className: "text-[#2B2D32] text-5xl font-bold mb-2",
                                children: "200+"
                            }), C.jsx("div", {
                                className: "text-[#6B7280] text-[13px] uppercase tracking-wide",
                                children: "Projects Completed"
                            })]
                        }), C.jsxs("div", {
                            children: [C.jsx("div", {
                                className: "text-[#2B2D32] text-5xl font-bold mb-2",
                                children: "98%"
                            }), C.jsx("div", {
                                className: "text-[#6B7280] text-[13px] uppercase tracking-wide",
                                children: "On-Time Delivery"
                            })]
                        })]
                    })]
                }), C.jsx("div", {
                    children: C.jsx("div", {
                        className: "rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)]",
                        children: C.jsx("img", {
                            // src: "https://readdy.ai/api/search-image?query=professional%20construction%20team%20reviewing%20architectural%20blueprints%20on%20commercial%20building%20site%2C%20engineers%20and%20project%20managers%20in%20safety%20gear%20examining%20plans%2C%20natural%20daylight%20photography%2C%20corporate%20professional%20atmosphere%20showing%20teamwork%20and%20precision%20planning%2C%20clean%20modern%20construction%20environment%20with%20visible%20steel%20and%20concrete%20structures&width=800&height=600&seq=team-planning-1&orientation=landscape",
                            alt: "Construction Team Planning",
                            className: "w-full h-full object-cover aspect-[4/3]"
                        })
                    })
                })]
            })
        })
    })
}
function Jx() {
    const u = [{
        icon: "ri-building-line",
        title: "Commercial Construction",
        description: "Full-scale commercial building projects from ground up, delivered with precision and quality."
    }, {
        icon: "ri-file-list-3-line",
        title: "Project Management",
        description: "Comprehensive project oversight ensuring timelines, budgets, and quality standards are met."
    }, {
        icon: "ri-leaf-line",
        title: "Sustainable Building Solutions",
        description: "Green Star certified methodologies integrating sustainable practices into every project phase."
    }, {
        icon: "ri-tools-line",
        title: "Fit-Out & Refurbishment",
        description: "Expert interior fit-outs and building refurbishments tailored to modern commercial needs."
    }];
    return C.jsx("section", {
        id: "services",
        className: "py-28 bg-[#F8F9FA]",
        children: C.jsxs("div", {
            className: "max-w-[1200px] mx-auto px-8 lg:px-16",
            children: [C.jsxs("div", {
                className: "text-center mb-20",
                children: [C.jsx("p", {
                    className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                    children: "OUR SERVICES"
                }), C.jsx("h2", {
                    className: "text-[#2B2D32] text-5xl font-bold",
                    children: "Comprehensive Building Solutions"
                })]
            }), C.jsx("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8",
                children: u.map( (a, r) => C.jsxs("div", {
                    className: "bg-white rounded-3xl p-10 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] shadow-[0_4px_12px_rgba(0,0,0,0.05)] cursor-pointer group",
                    children: [C.jsx("div", {
                        className: "w-12 h-12 flex items-center justify-center mb-6",
                        children: C.jsx("i", {
                            className: `${a.icon} text-[48px] text-[#7A9B76] group-hover:scale-110 transition-transform duration-300`
                        })
                    }), C.jsx("h3", {
                        className: "text-[#2B2D32] text-[22px] font-bold mb-4 leading-tight",
                        children: a.title
                    }), C.jsx("p", {
                        className: "text-[#6B7280] text-[15px] leading-[1.6]",
                        children: a.description
                    })]
                }, r))
            })]
        })
    })
}
function $x() {
    const u = [{
        title: "Experienced Commercial Builders",
        description: "15+ years delivering complex projects"
    }, {
        title: "Sustainable Construction Practices",
        description: "Green Star certified methodologies"
    }, {
        title: "Reliable Project Delivery",
        description: "98% on-time completion rate"
    }, {
        title: "Transparent Communication",
        description: "Real-time project updates"
    }];
    return C.jsx("section", {
        id: "why-us",
        className: "py-24 bg-white",
        children: C.jsxs("div", {
            className: "max-w-[900px] mx-auto px-8 lg:px-16",
            children: [C.jsxs("div", {
                className: "text-center mb-16",
                children: [C.jsx("p", {
                    className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                    children: "WHY SUSTAINABYLT"
                }), C.jsx("h2", {
                    className: "text-[#2B2D32] text-[44px] font-bold",
                    children: "Built on Trust & Expertise"
                })]
            }), C.jsx("div", {
                className: "grid md:grid-cols-2 gap-12",
                children: u.map( (a, r) => C.jsxs("div", {
                    className: "flex items-start gap-4",
                    children: [C.jsx("div", {
                        className: "flex-shrink-0 w-6 h-6 flex items-center justify-center mt-1",
                        children: C.jsx("i", {
                            className: "ri-checkbox-circle-fill text-2xl text-[#7A9B76]"
                        })
                    }), C.jsxs("div", {
                        children: [C.jsx("h3", {
                            className: "text-[#2B2D32] text-[19px] font-semibold mb-2",
                            children: a.title
                        }), C.jsx("p", {
                            className: "text-[#6B7280] text-[15px]",
                            children: a.description
                        })]
                    })]
                }, r))
            })]
        })
    })
}
function Fx() {
    const u = [{
        name: "Michael Thompson",
        role: "CEO, Horizon Property Group",
        image: "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20middle%20aged%20caucasian%20businessman%20in%20navy%20suit%2C%20confident%20smile%2C%20corporate%20portrait%20photography%2C%20neutral%20gray%20background%2C%20high%20quality%20studio%20lighting%2C%20clean%20minimal%20style&width=200&height=200&seq=client-1&orientation=squarish",
        quote: "Sustainabylt delivered our 12-story office complex on time and under budget. Their attention to sustainable practices without compromising quality is remarkable. A truly professional team.",
        project: "Horizon Tower, Sydney"
    }, {
        name: "Sarah Chen",
        role: "Director, Pacific Retail Holdings",
        image: "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20asian%20businesswoman%20in%20her%2040s%20wearing%20elegant%20blazer%2C%20warm%20confident%20expression%2C%20corporate%20portrait%20photography%2C%20soft%20neutral%20background%2C%20professional%20studio%20lighting&width=200&height=200&seq=client-2&orientation=squarish",
        quote: "From planning to handover, the communication was exceptional. They transformed our vision into a stunning retail complex that exceeded all expectations. Highly recommended.",
        project: "Pacific Plaza, Melbourne"
    }, {
        name: "David Morrison",
        role: "Managing Partner, Morrison & Associates",
        image: "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20distinguished%20senior%20businessman%20with%20gray%20hair%20wearing%20charcoal%20suit%2C%20trustworthy%20expression%2C%20corporate%20executive%20portrait%2C%20clean%20studio%20background%2C%20professional%20lighting&width=200&height=200&seq=client-3&orientation=squarish",
        quote: "We have partnered with Sustainabylt on three major projects. Their commitment to quality, safety, and sustainability sets them apart in the industry. Outstanding results every time.",
        project: "Morrison Business Park, Brisbane"
    }];
    return C.jsx("section", {
        className: "py-24 bg-[#F8F9FA]",
        children: C.jsxs("div", {
            className: "max-w-[1200px] mx-auto px-8 lg:px-16",
            children: [C.jsxs("div", {
                className: "text-center mb-16",
                children: [C.jsx("p", {
                    className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                    children: "CLIENT TESTIMONIALS"
                }), C.jsx("h2", {
                    className: "text-[#2B2D32] text-[44px] font-bold mb-4",
                    children: "What Our Clients Say"
                }), C.jsx("p", {
                    className: "text-[#6B7280] text-lg max-w-[600px] mx-auto",
                    children: "Building lasting relationships through exceptional project delivery"
                })]
            }), C.jsx("div", {
                className: "grid md:grid-cols-3 gap-8",
                children: u.map( (a, r) => C.jsxs("div", {
                    className: "bg-white rounded-lg p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow duration-300",
                    children: [C.jsxs("div", {
                        className: "flex items-center gap-4 mb-6",
                        children: [C.jsx("div", {
                            className: "w-16 h-16 rounded-full overflow-hidden flex-shrink-0",
                            children: C.jsx("img", {
                                src: a.image,
                                alt: a.name,
                                className: "w-full h-full object-cover"
                            })
                        }), C.jsxs("div", {
                            children: [C.jsx("h4", {
                                className: "text-[#2B2D32] text-[17px] font-semibold",
                                children: a.name
                            }), C.jsx("p", {
                                className: "text-[#6B7280] text-[13px]",
                                children: a.role
                            })]
                        })]
                    }), C.jsxs("div", {
                        className: "mb-6",
                        children: [C.jsx("div", {
                            className: "flex gap-1 mb-4",
                            children: [...Array(5)].map( (o, c) => C.jsx("div", {
                                className: "w-4 h-4 flex items-center justify-center",
                                children: C.jsx("i", {
                                    className: "ri-star-fill text-[#F59E0B] text-sm"
                                })
                            }, c))
                        }), C.jsxs("p", {
                            className: "text-[#4B5563] text-[15px] leading-relaxed italic",
                            children: ['"', a.quote, '"']
                        })]
                    }), C.jsx("div", {
                        className: "pt-4 border-t border-[#E5E7EB]",
                        children: C.jsxs("p", {
                            className: "text-[#7A9B76] text-[13px] font-medium",
                            children: [C.jsx("span", {
                                className: "text-[#9CA3AF]",
                                children: "Project:"
                            }), " ", a.project]
                        })
                    })]
                }, r))
            })]
        })
    })
}
function Wx() {
    const u = [{
        title: "Horizon Corporate Tower",
        location: "Sydney CBD",
        category: "Commercial Office",
        size: "45,000 sqm",
        image: "https://readdy.ai/api/search-image?query=stunning%20modern%20glass%20and%20steel%20corporate%20office%20tower%20building%20exterior%20at%20golden%20hour%2C%20contemporary%20architectural%20photography%2C%20sleek%20facade%20with%20geometric%20patterns%2C%20professional%20commercial%20real%20estate%20photography%2C%20dramatic%20sky%20reflection%20on%20glass%20panels%2C%20ultra%20high%20quality%20architectural%20detail&width=800&height=600&seq=project-tower-1&orientation=landscape"
    }, {
        title: "Pacific Retail Complex",
        location: "Melbourne",
        category: "Retail & Mixed Use",
        size: "32,000 sqm",
        image: "https://readdy.ai/api/search-image?query=modern%20luxury%20shopping%20mall%20exterior%20architecture%20at%20twilight%2C%20contemporary%20retail%20complex%20with%20elegant%20glass%20facade%20and%20warm%20interior%20lighting%2C%20premium%20commercial%20building%20photography%2C%20clean%20lines%20and%20sophisticated%20design%2C%20high%20end%20architectural%20photography&width=800&height=600&seq=project-retail-2&orientation=landscape"
    }, {
        title: "GreenTech Innovation Hub",
        location: "Brisbane",
        category: "Sustainable Office",
        size: "28,000 sqm",
        image: "https://readdy.ai/api/search-image?query=eco%20friendly%20sustainable%20commercial%20building%20with%20green%20living%20walls%20and%20solar%20panels%2C%20modern%20biophilic%20architecture%20office%20complex%2C%20LEED%20certified%20green%20building%20exterior%2C%20natural%20materials%20and%20vegetation%20integrated%20design%2C%20professional%20architectural%20photography%20with%20blue%20sky&width=800&height=600&seq=project-green-3&orientation=landscape"
    }, {
        title: "Waterfront Business Park",
        location: "Perth",
        category: "Business Campus",
        size: "52,000 sqm",
        image: "https://readdy.ai/api/search-image?query=modern%20waterfront%20commercial%20business%20park%20complex%20at%20sunset%2C%20multiple%20contemporary%20office%20buildings%20with%20reflective%20glass%20facades%20near%20water%2C%20premium%20corporate%20campus%20architecture%2C%20stunning%20evening%20sky%20colors%20reflecting%20on%20building%20surfaces%2C%20professional%20real%20estate%20photography&width=800&height=600&seq=project-waterfront-4&orientation=landscape"
    }];
    return C.jsx("section", {
        className: "py-24 bg-white",
        children: C.jsxs("div", {
            className: "max-w-[1200px] mx-auto px-8 lg:px-16",
            children: [C.jsxs("div", {
                className: "text-center mb-16",
                children: [C.jsx("p", {
                    className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                    children: "OUR PORTFOLIO"
                }), C.jsx("h2", {
                    className: "text-[#2B2D32] text-[44px] font-bold mb-4",
                    children: "Featured Projects"
                }), C.jsx("p", {
                    className: "text-[#6B7280] text-lg max-w-[600px] mx-auto",
                    children: "Showcasing excellence in commercial construction across Australia"
                })]
            }), C.jsx("div", {
                className: "grid md:grid-cols-2 gap-8",
                children: u.map( (a, r) => C.jsxs("div", {
                    className: "group relative rounded-lg overflow-hidden cursor-pointer",
                    children: [C.jsx("div", {
                        className: "w-full h-[320px] overflow-hidden",
                        children: C.jsx("img", {
                            src: a.image,
                            alt: a.title,
                            className: "w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        })
                    }), C.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    }), C.jsxs("div", {
                        className: "absolute bottom-0 left-0 right-0 p-6",
                        children: [C.jsx("div", {
                            className: "flex items-center gap-2 mb-2",
                            children: C.jsx("span", {
                                className: "bg-[#7A9B76] text-white text-[11px] uppercase tracking-wider px-3 py-1 rounded-full font-medium",
                                children: a.category
                            })
                        }), C.jsx("h3", {
                            className: "text-white text-[22px] font-bold mb-2",
                            children: a.title
                        }), C.jsxs("div", {
                            className: "flex items-center gap-4 text-[#D1D5DB] text-[14px]",
                            children: [C.jsxs("span", {
                                className: "flex items-center gap-1",
                                children: [C.jsx("div", {
                                    className: "w-4 h-4 flex items-center justify-center",
                                    children: C.jsx("i", {
                                        className: "ri-map-pin-line text-sm"
                                    })
                                }), a.location]
                            }), C.jsxs("span", {
                                className: "flex items-center gap-1",
                                children: [C.jsx("div", {
                                    className: "w-4 h-4 flex items-center justify-center",
                                    children: C.jsx("i", {
                                        className: "ri-ruler-line text-sm"
                                    })
                                }), a.size]
                            })]
                        })]
                    }), C.jsx("div", {
                        className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                        children: C.jsx("div", {
                            className: "w-10 h-10 bg-white/90 rounded-full flex items-center justify-center",
                            children: C.jsx("i", {
                                className: "ri-arrow-right-up-line text-[#2B2D32] text-lg"
                            })
                        })
                    })]
                }, r))
            }), C.jsx("div", {
                className: "text-center mt-12",
                children: C.jsx("button", {
                    className: "bg-[#2B2D32] text-white px-10 py-4 rounded-[28px] text-base font-medium hover:bg-[#3B3D42] transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap",
                    children: "View All Projects"
                })
            })]
        })
    })
}
function Ix() {
    const [u,a] = H.useState({
        name: "",
        email: "",
        company: "",
        message: ""
    })
      , [r,o] = H.useState(!1)
      , [c,f] = H.useState("idle")
      , d = async m => {
        m.preventDefault(),
        o(!0),
        f("idle");
        try {
            const g = new URLSearchParams;
            g.append("name", u.name),
            g.append("email", u.email),
            g.append("company", u.company),
            g.append("message", u.message),
        //     (await fetch("https://readdy.ai/api/form/d69mchlbd17lru29lcc0", {
        //         method: "POST",
        //         headers: {
        //             "Content-Type": "application/x-www-form-urlencoded"
        //         },
        //         body: g.toString()
        //     })).ok ? (f("success"),
        //     a({
        //         name: "",
        //         email: "",
        //         company: "",
        //         message: ""
        //     })) : f("error")
        // } catch {
        //     f("error")
        // } finally {
        //     o(!1)
        // }
    }
    ;
    return C.jsx("section", {
        id: "contact",
        className: "py-28 bg-[#2B2D32]",
        children: C.jsx("div", {
            className: "max-w-[1200px] mx-auto px-8 lg:px-16",
            children: C.jsxs("div", {
                className: "grid lg:grid-cols-[35%_65%] gap-16",
                children: [C.jsxs("div", {
                    children: [C.jsx("p", {
                        className: "text-[#7A9B76] text-xs uppercase tracking-[1.5px] font-medium mb-4",
                        children: "GET IN TOUCH"
                    }), C.jsx("h2", {
                        className: "text-white text-[38px] font-bold mb-16",
                        children: "Let's Build Together"
                    }), C.jsxs("div", {
                        className: "space-y-12",
                        children: [C.jsxs("div", {
                            className: "flex items-start gap-4",
                            children: [C.jsx("div", {
                                className: "w-5 h-5 flex items-center justify-center mt-1",
                                children: C.jsx("i", {
                                    className: "ri-phone-line text-xl text-[#7A9B76]"
                                })
                            }), C.jsxs("div", {
                                children: [C.jsx("div", {
                                    className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-1",
                                    children: "PHONE"
                                }), C.jsx("div", {
                                    className: "text-white text-[17px]",
                                    children: "+61 2 9876 5432"
                                })]
                            })]
                        }), C.jsxs("div", {
                            className: "flex items-start gap-4",
                            children: [C.jsx("div", {
                                className: "w-5 h-5 flex items-center justify-center mt-1",
                                children: C.jsx("i", {
                                    className: "ri-mail-line text-xl text-[#7A9B76]"
                                })
                            }), C.jsxs("div", {
                                children: [C.jsx("div", {
                                    className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-1",
                                    children: "EMAIL"
                                }), C.jsx("div", {
                                    className: "text-white text-[17px]",
                                    children: "info@sustainabylt.com.au"
                                })]
                            })]
                        }), C.jsxs("div", {
                            className: "flex items-start gap-4",
                            children: [C.jsx("div", {
                                className: "w-5 h-5 flex items-center justify-center mt-1",
                                children: C.jsx("i", {
                                    className: "ri-map-pin-line text-xl text-[#7A9B76]"
                                })
                            }), C.jsxs("div", {
                                children: [C.jsx("div", {
                                    className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-1",
                                    children: "LOCATION"
                                }), C.jsx("div", {
                                    className: "text-white text-[17px]",
                                    children: "Sydney, Melbourne, Brisbane"
                                })]
                            })]
                        })]
                    })]
                // }), C.jsx("div", {
                //     children: C.jsx("form", {
                //         id: "contact-form",
                //         "data-readdy-form": !0,
                //         onSubmit: d,
                //         className: "bg-[#363940] rounded-xl p-12",
                //         children: C.jsxs("div", {
                //             className: "space-y-5",
                //             children: [C.jsx("div", {
                //                 children: C.jsx("input", {
                //                     type: "text",
                //                     name: "name",
                //                     placeholder: "Your Name",
                //                     required: !0,
                //                     value: u.name,
                //                     onChange: m => a({
                //                         ...u,
                //                         name: m.target.value
                //                     }),
                //                     className: "w-full h-[52px] bg-[#2B2D32] border border-[#4B5563] rounded-2xl px-5 text-white text-[15px] placeholder-[#9CA3AF] focus:outline-none focus:border-[#7A9B76] transition-colors"
                //                 })
                            }), C.jsx("div", {
                                children: C.jsx("input", {
                                    type: "email",
                                    name: "email",
                                    placeholder: "Email Address",
                                    required: !0,
                                    value: u.email,
                                    onChange: m => a({
                                        ...u,
                                        email: m.target.value
                                    }),
                                    className: "w-full h-[52px] bg-[#2B2D32] border border-[#4B5563] rounded-2xl px-5 text-white text-[15px] placeholder-[#9CA3AF] focus:outline-none focus:border-[#7A9B76] transition-colors"
                                })
                            }), C.jsx("div", {
                                children: C.jsx("input", {
                                    type: "text",
                                    name: "company",
                                    placeholder: "Company Name",
                                    value: u.company,
                                    onChange: m => a({
                                        ...u,
                                        company: m.target.value
                                    }),
                                    className: "w-full h-[52px] bg-[#2B2D32] border border-[#4B5563] rounded-2xl px-5 text-white text-[15px] placeholder-[#9CA3AF] focus:outline-none focus:border-[#7A9B76] transition-colors"
                                })
                            }), C.jsx("div", {
                                children: C.jsx("textarea", {
                                    name: "message",
                                    placeholder: "Tell us about your project",
                                    required: !0,
                                    maxLength: 500,
                                    value: u.message,
                                    onChange: m => a({
                                        ...u,
                                        message: m.target.value
                                    }),
                                    className: "w-full h-[140px] bg-[#2B2D32] border border-[#4B5563] rounded-2xl px-5 py-4 text-white text-[15px] placeholder-[#9CA3AF] focus:outline-none focus:border-[#7A9B76] transition-colors resize-none"
                                })
                            }), C.jsx("button", {
                                type: "submit",
                                disabled: r,
                                className: "w-full h-14 bg-[#7A9B76] text-white rounded-[28px] text-base font-medium hover:bg-[#6A8B66] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap",
                                children: r ? "Sending..." : "Request a Consultation"
                            }), c === "success" && C.jsx("div", {
                                className: "text-[#7A9B76] text-center text-sm",
                                children: "Thank you! We'll be in touch soon."
                            }), c === "error" && C.jsx("div", {
                                className: "text-red-400 text-center text-sm",
                                children: "Something went wrong. Please try again."
                            })]
                        })
                    })
                })]
            })
        })
    })
}
function Px() {
    const u = a => {
        const r = document.getElementById(a);
        r && r.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return C.jsxs("footer", {
        className: "bg-[#1F2937] relative overflow-hidden m-10 rounded-[32px]",
        children: [C.jsx("div", {
            className: "absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none",
            children: C.jsx("div", {
                className: "text-white text-[180px] font-bold whitespace-nowrap",
                children: "SUSTAINABYLT"
            })
        }), C.jsxs("div", {
            className: "relative max-w-[1200px] mx-auto px-16 py-20",
            children: [C.jsxs("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16",
                children: [C.jsxs("div", {
                    children: [C.jsx("img", {
                        // src: "https://static.readdy.ai/image/437501a3e827090cec975aefa8ae7fef/83241c788b6a93bf345c45a1ae26bc20.jpeg",
                        alt: "Sustainabylt",
                        className: "h-10 mb-6"
                    }), C.jsx("p", {
                        className: "text-[#9CA3AF] text-base leading-relaxed",
                        children: "Building Tomorrow's Infrastructure"
                    })]
                }), C.jsxs("div", {
                    children: [C.jsx("h4", {
                        className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-6",
                        children: "QUICK LINKS"
                    }), C.jsxs("div", {
                        className: "space-y-4",
                        children: [C.jsx("button", {
                            onClick: () => u("about"),
                            className: "block text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: "About"
                        }), C.jsx("button", {
                            onClick: () => u("services"),
                            className: "block text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: "Services"
                        }), C.jsx("button", {
                            onClick: () => u("why-us"),
                            className: "block text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: "Why Us"
                        }), C.jsx("button", {
                            onClick: () => u("contact"),
                            className: "block text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: "Contact"
                        })]
                    })]
                }), C.jsxs("div", {
                    children: [C.jsx("h4", {
                        className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-6",
                        children: "CONNECT"
                    }), C.jsxs("div", {
                        className: "space-y-4",
                        children: [C.jsxs("a", {
                            href: "https://linkedin.com",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "flex items-center gap-3 text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: [C.jsx("i", {
                                className: "ri-linkedin-fill text-xl"
                            }), C.jsx("span", {
                                children: "LinkedIn"
                            })]
                        }), C.jsxs("a", {
                            href: "https://instagram.com",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "flex items-center gap-3 text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: [C.jsx("i", {
                                className: "ri-instagram-line text-xl"
                            }), C.jsx("span", {
                                children: "Instagram"
                            })]
                        }), C.jsxs("a", {
                            href: "https://youtube.com",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "flex items-center gap-3 text-[#D1D5DB] text-[15px] hover:text-[#7A9B76] transition-colors cursor-pointer",
                            children: [C.jsx("i", {
                                className: "ri-youtube-line text-xl"
                            }), C.jsx("span", {
                                children: "YouTube"
                            })]
                        })]
                    })]
                }), C.jsxs("div", {
                    children: [C.jsx("h4", {
                        className: "text-[#9CA3AF] text-[13px] uppercase tracking-wide mb-6",
                        children: "STAY UPDATED"
                    }), C.jsx("p", {
                        className: "text-[#9CA3AF] text-sm mb-4",
                        children: "Get project insights and industry news"
                    }), C.jsxs("div", {
                        className: "flex",
                        children: [C.jsx("input", {
                            type: "email",
                            placeholder: "Your email",
                            className: "flex-1 h-12 bg-[#374151] border-none rounded-l-full px-5 text-white text-sm placeholder-[#9CA3AF] focus:outline-none"
                        }), C.jsx("button", {
                            className: "w-12 h-12 bg-[#7A9B76] rounded-r-full flex items-center justify-center hover:bg-[#6A8B66] transition-colors cursor-pointer",
                            children: C.jsx("i", {
                                className: "ri-arrow-right-line text-white text-xl"
                            })
                        })]
                    })]
                })]
            }), C.jsx("div", {
                className: "border-t border-[#374151] pt-8",
                children: C.jsxs("div", {
                    className: "flex flex-col md:flex-row justify-between items-center gap-4",
                    children: [C.jsx("p", {
                        className: "text-[#9CA3AF] text-sm",
                        children: "© 2024 Sustainabylt. All rights reserved."
                    // }), C.jsx("a", {
                    //     href: "https://readdy.ai/?ref=logo",
                    //     target: "_blank",
                    //     rel: "noopener noreferrer",
                    //     className: "text-[#9CA3AF] text-sm hover:text-[#7A9B76] transition-colors cursor-pointer",
                    //     children: "Powered by Readdy"
                    // })]
                })
            })]
        })]
    })
}
function eb() {
    const [u,a] = H.useState(!1);
    return H.useEffect( () => {
        const r = () => {
            a(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", r),
        () => window.removeEventListener("scroll", r)
    }
    , []),
    C.jsxs("div", {
        className: "min-h-screen bg-white",
        children: [C.jsx(Zx, {
            scrolled: u
        }), C.jsx(Kx, {}), C.jsx(kx, {}), C.jsx(Jx, {}), C.jsx($x, {}), C.jsx(Fx, {}), C.jsx(Wx, {}), C.jsx(Ix, {}), C.jsx(Px, {})]
    })
}
const Qg = [{
    path: "/",
    element: C.jsx(eb, {})
}, {
    path: "*",
    element: C.jsx(Xx, {})
}]
  , tb = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Qg
}, Symbol.toStringTag, {
    value: "Module"
}));
let Xg;
const nb = new Promise(u => {
    Xg = u
}
);
function Zg() {
    const u = W1(Qg)
      , a = zg();
    return H.useEffect( () => {
        window.REACT_APP_NAVIGATE = a,
        Xg(window.REACT_APP_NAVIGATE)
    }
    ),
    u
}
const lb = Object.freeze(Object.defineProperty({
    __proto__: null,
    AppRoutes: Zg,
    navigatePromise: nb
}, Symbol.toStringTag, {
    value: "Module"
}));
function ab() {
    return C.jsx(Kv, {
        i18n: et,
        children: C.jsx(zx, {
            basename: "/preview/a44ad4e6-8eb8-453f-a2a7-a049908d3cfa/6415304",
            children: C.jsx(Zg, {})
        })
    })
}
m1.createRoot(document.getElementById("root")).render(C.jsx(H.StrictMode, {
    children: C.jsx(ab, {})
}));
//# sourceMappingURL=index-_zRpoXcU.js.map
