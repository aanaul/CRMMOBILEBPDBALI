//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function k(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var A = /\/+/g;
	function j(e, t) {
		return typeof e == "object" && e && e.key != null ? k("" + e.key) : t.toString(36);
	}
	function M(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function N(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, N(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + j(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(A, "$&/") + "/"), N(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(A, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + j(a, u), c += N(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + j(a, u++), c += N(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return N(M(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function P(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return N(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var I = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, L = {
		map: P,
		forEach: function(e, t, n) {
			P(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return P(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return P(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = L, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, I);
		} catch (e) {
			I(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.6";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, O());
		else {
			var t = n(l);
			t !== null && j(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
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
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = c(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = c(t.as, t.crossOrigin);
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.6";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), k = Symbol.for("react.activity"), A = Symbol.for("react.memo_cache_sentinel"), j = Symbol.iterator;
	function M(e) {
		return typeof e != "object" || !e ? null : (e = j && e[j] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var N = Symbol.for("react.client.reference");
	function P(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === N ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case T: return "Suspense";
			case E: return "SuspenseList";
			case k: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case D: return t = e.displayName || null, t === null ? P(e.type) || "Memo" : t;
			case O:
				t = e._payload, e = e._init;
				try {
					return P(e(t));
				} catch {}
		}
		return null;
	}
	var F = Array.isArray, I = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, R = [], z = -1;
	function B(e) {
		return { current: e };
	}
	function V(e) {
		0 > z || (e.current = R[z], R[z] = null, z--);
	}
	function H(e, t) {
		z++, R[z] = e.current, e.current = t;
	}
	var U = B(null), te = B(null), ne = B(null), re = B(null);
	function ie(e, t) {
		switch (H(ne, t), H(te, e), H(U, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Wd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Wd(t), e = Gd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		V(U), H(U, e);
	}
	function ae() {
		V(U), V(te), V(ne);
	}
	function W(e) {
		e.memoizedState !== null && H(re, e);
		var t = U.current, n = Gd(t, e.type);
		t !== n && (H(te, e), H(U, n));
	}
	function oe(e) {
		te.current === e && (V(U), V(te)), re.current === e && (V(re), Qf._currentValue = ee);
	}
	var G, se;
	function ce(e) {
		if (G === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			G = t && t[1] || "", se = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + G + e + se;
	}
	var le = !1;
	function ue(e, t) {
		if (!e || le) return "";
		le = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			le = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ce(n) : "";
	}
	function de(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ce(e.type);
			case 16: return ce("Lazy");
			case 13: return e.child !== t && t !== null ? ce("Suspense Fallback") : ce("Suspense");
			case 19: return ce("SuspenseList");
			case 0:
			case 15: return ue(e.type, !1);
			case 11: return ue(e.type.render, !1);
			case 1: return ue(e.type, !0);
			case 31: return ce("Activity");
			default: return "";
		}
	}
	function fe(e) {
		try {
			var t = "", n = null;
			do
				t += de(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var pe = Object.prototype.hasOwnProperty, me = t.unstable_scheduleCallback, he = t.unstable_cancelCallback, ge = t.unstable_shouldYield, _e = t.unstable_requestPaint, K = t.unstable_now, ve = t.unstable_getCurrentPriorityLevel, ye = t.unstable_ImmediatePriority, be = t.unstable_UserBlockingPriority, xe = t.unstable_NormalPriority, Se = t.unstable_LowPriority, Ce = t.unstable_IdlePriority, we = t.log, Te = t.unstable_setDisableYieldValue, Ee = null, De = null;
	function Oe(e) {
		if (typeof we == "function" && Te(e), De && typeof De.setStrictMode == "function") try {
			De.setStrictMode(Ee, e);
		} catch {}
	}
	var ke = Math.clz32 ? Math.clz32 : Me, Ae = Math.log, je = Math.LN2;
	function Me(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ae(e) / je | 0) | 0;
	}
	var Ne = 256, Pe = 262144, Fe = 4194304;
	function Ie(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function Le(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ie(n))) : i = Ie(o) : i = Ie(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ie(n))) : i = Ie(o)) : i = Ie(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Re(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ze(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Be() {
		var e = Fe;
		return Fe <<= 1, !(Fe & 62914560) && (Fe = 4194304), e;
	}
	function Ve(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function He(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ue(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ke(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && We(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function We(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ke(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Ge(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ke(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ke(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : qe(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function qe(e) {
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
			default: e = 0;
		}
		return e;
	}
	function Je(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function q() {
		var e = L.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function Ye(e, t) {
		var n = L.p;
		try {
			return L.p = e, t();
		} finally {
			L.p = n;
		}
	}
	var Xe = Math.random().toString(36).slice(2), Ze = "__reactFiber$" + Xe, Qe = "__reactProps$" + Xe, $e = "__reactContainer$" + Xe, et = "__reactEvents$" + Xe, tt = "__reactListeners$" + Xe, nt = "__reactHandles$" + Xe, rt = "__reactResources$" + Xe, it = "__reactMarker$" + Xe;
	function at(e) {
		delete e[Ze], delete e[Qe], delete e[et], delete e[tt], delete e[nt];
	}
	function ot(e) {
		var t = e[Ze];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[$e] || n[Ze]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pf(e); e !== null;) {
					if (n = e[Ze]) return n;
					e = pf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function st(e) {
		if (e = e[Ze] || e[$e]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ct(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function lt(e) {
		var t = e[rt];
		return t ||= e[rt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function ut(e) {
		e[it] = !0;
	}
	var dt = /* @__PURE__ */ new Set(), ft = {};
	function pt(e, t) {
		mt(e, t), mt(e + "Capture", t);
	}
	function mt(e, t) {
		for (ft[e] = t, e = 0; e < t.length; e++) dt.add(t[e]);
	}
	var ht = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), gt = {}, _t = {};
	function vt(e) {
		return pe.call(_t, e) ? !0 : pe.call(gt, e) ? !1 : ht.test(e) ? _t[e] = !0 : (gt[e] = !0, !1);
	}
	function yt(e, t, n) {
		if (vt(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function bt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function xt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function St(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Ct(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function wt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Tt(e) {
		if (!e._valueTracker) {
			var t = Ct(e) ? "checked" : "value";
			e._valueTracker = wt(e, t, "" + e[t]);
		}
	}
	function Et(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Ct(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Dt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Ot = /[\n"\\]/g;
	function kt(e) {
		return e.replace(Ot, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function At(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + St(t)) : e.value !== "" + St(t) && (e.value = "" + St(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Mt(e, o, St(n)) : Mt(e, o, St(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + St(s) : e.removeAttribute("name");
	}
	function jt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Tt(e);
				return;
			}
			n = n == null ? "" : "" + St(n), t = t == null ? n : "" + St(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Tt(e);
	}
	function Mt(e, t, n) {
		t === "number" && Dt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Nt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + St(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Pt(e, t, n) {
		if (t != null && (t = "" + St(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + St(n);
	}
	function Ft(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (F(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = St(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Tt(e);
	}
	function It(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Lt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Rt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Lt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function zt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Rt(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Rt(e, o, t[o]);
	}
	function Bt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Vt = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Ht = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Ut(e) {
		return Ht.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Wt() {}
	var Gt = null;
	function Kt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var qt = null, Jt = null;
	function Yt(e) {
		var t = st(e);
		if (t && (e = t.stateNode)) {
			var n = e[Qe] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (At(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + kt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Qe] || null;
								if (!a) throw Error(i(90));
								At(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Et(r);
					}
					break a;
				case "textarea":
					Pt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Nt(e, !!n.multiple, t, !1);
			}
		}
	}
	var Xt = !1;
	function Zt(e, t, n) {
		if (Xt) return e(t, n);
		Xt = !0;
		try {
			return e(t);
		} finally {
			if (Xt = !1, (qt !== null || Jt !== null) && (xu(), qt && (t = qt, e = Jt, Jt = qt = null, Yt(t), e))) for (t = 0; t < e.length; t++) Yt(e[t]);
		}
	}
	function Qt(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Qe] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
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
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var J = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), $t = !1;
	if (J) try {
		var en = {};
		Object.defineProperty(en, "passive", { get: function() {
			$t = !0;
		} }), window.addEventListener("test", en, en), window.removeEventListener("test", en, en);
	} catch {
		$t = !1;
	}
	var tn = null, nn = null, rn = null;
	function an() {
		if (rn) return rn;
		var e, t = nn, n = t.length, r, i = "value" in tn ? tn.value : tn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return rn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function on(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function sn() {
		return !0;
	}
	function cn() {
		return !1;
	}
	function ln(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? sn : cn, this.isPropagationStopped = cn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = sn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = sn);
			},
			persist: function() {},
			isPersistent: sn
		}), t;
	}
	var un = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, dn = ln(un), fn = h({}, un, {
		view: 0,
		detail: 0
	}), pn = ln(fn), mn, hn, gn, _n = h({}, fn, {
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
		getModifierState: On,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== gn && (gn && e.type === "mousemove" ? (mn = e.screenX - gn.screenX, hn = e.screenY - gn.screenY) : hn = mn = 0, gn = e), mn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : hn;
		}
	}), vn = ln(_n), yn = ln(h({}, _n, { dataTransfer: 0 })), bn = ln(h({}, fn, { relatedTarget: 0 })), xn = ln(h({}, un, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Sn = ln(h({}, un, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Cn = ln(h({}, un, { data: 0 })), wn = {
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
	}, Tn = {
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
	}, En = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Dn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = En[e]) ? !!t[e] : !1;
	}
	function On() {
		return Dn;
	}
	var kn = ln(h({}, fn, {
		key: function(e) {
			if (e.key) {
				var t = wn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = on(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Tn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: On,
		charCode: function(e) {
			return e.type === "keypress" ? on(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? on(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), An = ln(h({}, _n, {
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
	})), jn = ln(h({}, fn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: On
	})), Mn = ln(h({}, un, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Nn = ln(h({}, _n, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Pn = ln(h({}, un, {
		newState: 0,
		oldState: 0
	})), Fn = [
		9,
		13,
		27,
		32
	], In = J && "CompositionEvent" in window, Ln = null;
	J && "documentMode" in document && (Ln = document.documentMode);
	var Rn = J && "TextEvent" in window && !Ln, zn = J && (!In || Ln && 8 < Ln && 11 >= Ln), Bn = " ", Vn = !1;
	function Hn(e, t) {
		switch (e) {
			case "keyup": return Fn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Un(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Wn = !1;
	function Gn(e, t) {
		switch (e) {
			case "compositionend": return Un(t);
			case "keypress": return t.which === 32 ? (Vn = !0, Bn) : null;
			case "textInput": return e = t.data, e === Bn && Vn ? null : e;
			default: return null;
		}
	}
	function Kn(e, t) {
		if (Wn) return e === "compositionend" || !In && Hn(e, t) ? (e = an(), rn = nn = tn = null, Wn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return zn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var qn = {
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
	function Jn(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!qn[e.type] : t === "textarea";
	}
	function Yn(e, t, n, r) {
		qt ? Jt ? Jt.push(r) : Jt = [r] : qt = r, t = Od(t, "onChange"), 0 < t.length && (n = new dn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Xn = null, Zn = null;
	function Qn(e) {
		xd(e, 0);
	}
	function $n(e) {
		if (Et(ct(e))) return e;
	}
	function er(e, t) {
		if (e === "change") return t;
	}
	var tr = !1;
	if (J) {
		var nr;
		if (J) {
			var rr = "oninput" in document;
			if (!rr) {
				var ir = document.createElement("div");
				ir.setAttribute("oninput", "return;"), rr = typeof ir.oninput == "function";
			}
			nr = rr;
		} else nr = !1;
		tr = nr && (!document.documentMode || 9 < document.documentMode);
	}
	function ar() {
		Xn && (Xn.detachEvent("onpropertychange", or), Zn = Xn = null);
	}
	function or(e) {
		if (e.propertyName === "value" && $n(Zn)) {
			var t = [];
			Yn(t, Zn, e, Kt(e)), Zt(Qn, t);
		}
	}
	function sr(e, t, n) {
		e === "focusin" ? (ar(), Xn = t, Zn = n, Xn.attachEvent("onpropertychange", or)) : e === "focusout" && ar();
	}
	function cr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return $n(Zn);
	}
	function lr(e, t) {
		if (e === "click") return $n(t);
	}
	function ur(e, t) {
		if (e === "input" || e === "change") return $n(t);
	}
	function dr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var fr = typeof Object.is == "function" ? Object.is : dr;
	function pr(e, t) {
		if (fr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!pe.call(t, i) || !fr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function mr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function hr(e, t) {
		var n = mr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = mr(n);
		}
	}
	function gr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? gr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function _r(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Dt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Dt(e.document);
		}
		return t;
	}
	function vr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var yr = J && "documentMode" in document && 11 >= document.documentMode, br = null, xr = null, Sr = null, Cr = !1;
	function wr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Cr || br == null || br !== Dt(r) || (r = br, "selectionStart" in r && vr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Sr && pr(Sr, r) || (Sr = r, r = Od(xr, "onSelect"), 0 < r.length && (t = new dn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = br)));
	}
	function Tr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Er = {
		animationend: Tr("Animation", "AnimationEnd"),
		animationiteration: Tr("Animation", "AnimationIteration"),
		animationstart: Tr("Animation", "AnimationStart"),
		transitionrun: Tr("Transition", "TransitionRun"),
		transitionstart: Tr("Transition", "TransitionStart"),
		transitioncancel: Tr("Transition", "TransitionCancel"),
		transitionend: Tr("Transition", "TransitionEnd")
	}, Dr = {}, Or = {};
	J && (Or = document.createElement("div").style, "AnimationEvent" in window || (delete Er.animationend.animation, delete Er.animationiteration.animation, delete Er.animationstart.animation), "TransitionEvent" in window || delete Er.transitionend.transition);
	function kr(e) {
		if (Dr[e]) return Dr[e];
		if (!Er[e]) return e;
		var t = Er[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Or) return Dr[e] = t[n];
		return e;
	}
	var Ar = kr("animationend"), jr = kr("animationiteration"), Mr = kr("animationstart"), Nr = kr("transitionrun"), Pr = kr("transitionstart"), Fr = kr("transitioncancel"), Ir = kr("transitionend"), Lr = /* @__PURE__ */ new Map(), Rr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Rr.push("scrollEnd");
	function zr(e, t) {
		Lr.set(e, t), pt(t, [e]);
	}
	var Br = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Vr = [], Hr = 0, Ur = 0;
	function Wr() {
		for (var e = Hr, t = Ur = Hr = 0; t < e;) {
			var n = Vr[t];
			Vr[t++] = null;
			var r = Vr[t];
			Vr[t++] = null;
			var i = Vr[t];
			Vr[t++] = null;
			var a = Vr[t];
			if (Vr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Jr(n, i, a);
		}
	}
	function Gr(e, t, n, r) {
		Vr[Hr++] = e, Vr[Hr++] = t, Vr[Hr++] = n, Vr[Hr++] = r, Ur |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Kr(e, t, n, r) {
		return Gr(e, t, n, r), Yr(e);
	}
	function qr(e, t) {
		return Gr(e, null, null, t), Yr(e);
	}
	function Jr(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ke(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Yr(e) {
		if (50 < fu) throw fu = 0, pu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Xr = {};
	function Zr(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Qr(e, t, n, r) {
		return new Zr(e, t, n, r);
	}
	function $r(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ei(e, t) {
		var n = e.alternate;
		return n === null ? (n = Qr(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ti(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ni(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") $r(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, U.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case k: return e = Qr(31, n, t, a), e.elementType = k, e.lanes = o, e;
			case y: return ri(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = Qr(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case T: return e = Qr(13, n, t, a), e.elementType = T, e.lanes = o, e;
			case E: return e = Qr(19, n, t, a), e.elementType = E, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case D:
						s = 14;
						break a;
					case O:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Qr(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ri(e, t, n, r) {
		return e = Qr(7, e, r, t), e.lanes = n, e;
	}
	function ii(e, t, n) {
		return e = Qr(6, e, null, t), e.lanes = n, e;
	}
	function ai(e) {
		var t = Qr(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function oi(e, t, n) {
		return t = Qr(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var si = /* @__PURE__ */ new WeakMap();
	function ci(e, t) {
		if (typeof e == "object" && e) {
			var n = si.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: fe(t)
			}, si.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: fe(t)
		};
	}
	var li = [], ui = 0, di = null, fi = 0, pi = [], mi = 0, hi = null, gi = 1, _i = "";
	function vi(e, t) {
		li[ui++] = fi, li[ui++] = di, di = e, fi = t;
	}
	function yi(e, t, n) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, hi = e;
		var r = gi;
		e = _i;
		var i = 32 - ke(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ke(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, gi = 1 << 32 - ke(t) + i | n << i | r, _i = a + e;
		} else gi = 1 << a | n << i | r, _i = e;
	}
	function bi(e) {
		e.return !== null && (vi(e, 1), yi(e, 1, 0));
	}
	function xi(e) {
		for (; e === di;) di = li[--ui], li[ui] = null, fi = li[--ui], li[ui] = null;
		for (; e === hi;) hi = pi[--mi], pi[mi] = null, _i = pi[--mi], pi[mi] = null, gi = pi[--mi], pi[mi] = null;
	}
	function Si(e, t) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, gi = t.id, _i = t.overflow, hi = e;
	}
	var Ci = null, wi = null, Ti = !1, Ei = null, Di = !1, Oi = Error(i(519));
	function ki(e) {
		throw Fi(ci(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Oi;
	}
	function Ai(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Ze] = e, t[Qe] = r, n) {
			case "dialog":
				X("cancel", t), X("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				X("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < yd.length; n++) X(yd[n], t);
				break;
			case "source":
				X("error", t);
				break;
			case "img":
			case "image":
			case "link":
				X("error", t), X("load", t);
				break;
			case "details":
				X("toggle", t);
				break;
			case "input":
				X("invalid", t), jt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				X("invalid", t);
				break;
			case "textarea": X("invalid", t), Ft(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Pd(t.textContent, n) ? (r.popover != null && (X("beforetoggle", t), X("toggle", t)), r.onScroll != null && X("scroll", t), r.onScrollEnd != null && X("scrollend", t), r.onClick != null && (t.onclick = Wt), t = !0) : t = !1, t || ki(e, !0);
	}
	function ji(e) {
		for (Ci = e.return; Ci;) switch (Ci.tag) {
			case 5:
			case 31:
			case 13:
				Di = !1;
				return;
			case 27:
			case 3:
				Di = !0;
				return;
			default: Ci = Ci.return;
		}
	}
	function Mi(e) {
		if (e !== Ci) return !1;
		if (!Ti) return ji(e), Ti = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Kd(e.type, e.memoizedProps)), n = !n), n && wi && ki(e), ji(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = ff(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = ff(e);
		} else t === 27 ? (t = wi, ef(e.type) ? (e = Z, Z = null, wi = e) : wi = t) : wi = Ci ? df(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Ni() {
		wi = Ci = null, Ti = !1;
	}
	function Pi() {
		var e = Ei;
		return e !== null && (Ql === null ? Ql = e : Ql.push.apply(Ql, e), Ei = null), e;
	}
	function Fi(e) {
		Ei === null ? Ei = [e] : Ei.push(e);
	}
	var Ii = B(null), Li = null, Ri = null;
	function zi(e, t, n) {
		H(Ii, t._currentValue), t._currentValue = n;
	}
	function Bi(e) {
		e._currentValue = Ii.current, V(Ii);
	}
	function Vi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Hi(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Vi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Vi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Ui(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					fr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === re.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Hi(t, e, n, r), t.flags |= 262144;
	}
	function Wi(e) {
		for (e = e.firstContext; e !== null;) {
			if (!fr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Gi(e) {
		Li = e, Ri = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ki(e) {
		return Ji(Li, e);
	}
	function qi(e, t) {
		return Li === null && Gi(e), Ji(e, t);
	}
	function Ji(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ri === null) {
			if (e === null) throw Error(i(308));
			Ri = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ri = Ri.next = t;
		return n;
	}
	var Yi = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Xi = t.unstable_scheduleCallback, Zi = t.unstable_NormalPriority, Qi = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function $i() {
		return {
			controller: new Yi(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ea(e) {
		e.refCount--, e.refCount === 0 && Xi(Zi, function() {
			e.controller.abort();
		});
	}
	var ta = null, na = 0, ra = 0, ia = null;
	function aa(e, t) {
		if (ta === null) {
			var n = ta = [];
			na = 0, ra = pd(), ia = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return na++, t.then(oa, oa), t;
	}
	function oa() {
		if (--na === 0 && ta !== null) {
			ia !== null && (ia.status = "fulfilled");
			var e = ta;
			ta = null, ra = 0, ia = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function sa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ca = I.S;
	I.S = function(e, t) {
		tu = K(), typeof t == "object" && t && typeof t.then == "function" && aa(e, t), ca !== null && ca(e, t);
	};
	var la = B(null);
	function ua() {
		var e = la.current;
		return e === null ? Il.pooledCache : e;
	}
	function da(e, t) {
		t === null ? H(la, la.current) : H(la, t.pool);
	}
	function fa() {
		var e = ua();
		return e === null ? null : {
			parent: Qi._currentValue,
			pool: e
		};
	}
	var pa = Error(i(460)), ma = Error(i(474)), ha = Error(i(542)), ga = { then: function() {} };
	function _a(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function va(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Wt, Wt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Sa(e), e;
			default:
				if (typeof t.status == "string") t.then(Wt, Wt);
				else {
					if (e = Il, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Sa(e), e;
				}
				throw ba = t, pa;
		}
	}
	function ya(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ba = e, pa) : e;
		}
	}
	var ba = null;
	function xa() {
		if (ba === null) throw Error(i(459));
		var e = ba;
		return ba = null, e;
	}
	function Sa(e) {
		if (e === pa || e === ha) throw Error(i(483));
	}
	var Ca = null, wa = 0;
	function Ta(e) {
		var t = wa;
		return wa += 1, Ca === null && (Ca = []), va(Ca, e, t);
	}
	function Ea(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Da(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Oa(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = ei(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ii(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === O && ya(i) === t.type) ? (t = a(t, n.props), Ea(t, n), t.return = e, t) : (t = ni(n.type, n.key, n.props, null, e.mode, r), Ea(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = oi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ri(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ii("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ni(t.type, t.key, t.props, null, e.mode, n), Ea(n, t), n.return = e, n;
					case v: return t = oi(t, e.mode, n), t.return = e, t;
					case O: return t = ya(t), f(e, t, n);
				}
				if (F(t) || M(t)) return t = ri(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Ta(t), n);
				if (t.$$typeof === C) return f(e, qi(e, t), n);
				Da(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case O: return n = ya(n), p(e, t, n, r);
				}
				if (F(n) || M(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Ta(n), r);
				if (n.$$typeof === C) return p(e, t, qi(e, n), r);
				Da(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case O: return r = ya(r), m(e, t, n, r, i);
				}
				if (F(r) || M(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Ta(r), i);
				if (r.$$typeof === C) return m(e, t, n, qi(t, r), i);
				Da(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Ti && vi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Ti && vi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Ti && vi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Ti && vi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Ti && vi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Ti && vi(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === O && ya(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ea(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = ri(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ni(o.type, o.key, o.props, null, e.mode, c), Ea(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = oi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case O: return o = ya(o), b(e, r, o, c);
				}
				if (F(o)) return h(e, r, o, c);
				if (M(o)) {
					if (l = M(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Ta(o), c);
				if (o.$$typeof === C) return b(e, r, qi(e, o), c);
				Da(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ii(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				wa = 0;
				var i = b(e, t, n, r);
				return Ca = null, i;
			} catch (t) {
				if (t === pa || t === ha) throw t;
				var a = Qr(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ka = Oa(!0), Aa = Oa(!1), ja = !1;
	function Ma(e) {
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
		};
	}
	function Na(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Pa(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Fa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Fl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Yr(e), Jr(e, null, n), t;
		}
		return Gr(e, r, t, n), Yr(e);
	}
	function Ia(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ge(e, n);
		}
	}
	function La(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ra = !1;
	function za() {
		if (Ra) {
			var e = ia;
			if (e !== null) throw e;
		}
	}
	function Ba(e, t, n, r) {
		Ra = !1;
		var i = e.updateQueue;
		ja = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Rl & f) === f : (r & f) === f) {
					f !== 0 && f === ra && (Ra = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: ja = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Kl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Va(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Ha(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Va(n[e], t);
	}
	var Ua = B(null), Wa = B(0);
	function Ga(e, t) {
		e = Wl, H(Wa, e), H(Ua, t), Wl = e | t.baseLanes;
	}
	function Ka() {
		H(Wa, Wl), H(Ua, Ua.current);
	}
	function qa() {
		Wl = Wa.current, V(Ua), V(Wa);
	}
	var Ja = B(null), Ya = null;
	function Xa(e) {
		var t = e.alternate;
		H(to, to.current & 1), H(Ja, e), Ya === null && (t === null || Ua.current !== null || t.memoizedState !== null) && (Ya = e);
	}
	function Za(e) {
		H(to, to.current), H(Ja, e), Ya === null && (Ya = e);
	}
	function Qa(e) {
		e.tag === 22 ? (H(to, to.current), H(Ja, e), Ya === null && (Ya = e)) : $a(e);
	}
	function $a() {
		H(to, to.current), H(Ja, Ja.current);
	}
	function eo(e) {
		V(Ja), Ya === e && (Ya = null), V(to);
	}
	var to = B(0);
	function no(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || cf(n) || lf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var ro = 0, Y = null, io = null, ao = null, oo = !1, so = !1, co = !1, lo = 0, uo = 0, fo = null, po = 0;
	function mo() {
		throw Error(i(321));
	}
	function ho(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!fr(e[n], t[n])) return !1;
		return !0;
	}
	function go(e, t, n, r, i, a) {
		return ro = a, Y = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, I.H = e === null || e.memoizedState === null ? Ns : Ps, co = !1, a = n(r, i), co = !1, so && (a = vo(t, n, r, i)), _o(e), a;
	}
	function _o(e) {
		I.H = Ms;
		var t = io !== null && io.next !== null;
		if (ro = 0, ao = io = Y = null, oo = !1, uo = 0, fo = null, t) throw Error(i(300));
		e === null || Zs || (e = e.dependencies, e !== null && Wi(e) && (Zs = !0));
	}
	function vo(e, t, n, r) {
		Y = e;
		var a = 0;
		do {
			if (so && (fo = null), uo = 0, so = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ao = io = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			I.H = Fs, o = t(n, r);
		} while (so);
		return o;
	}
	function yo() {
		var e = I.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Eo(t) : t, e = e.useState()[0], (io === null ? null : io.memoizedState) !== e && (Y.flags |= 1024), t;
	}
	function bo() {
		var e = lo !== 0;
		return lo = 0, e;
	}
	function xo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function So(e) {
		if (oo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			oo = !1;
		}
		ro = 0, ao = io = Y = null, so = !1, uo = lo = 0, fo = null;
	}
	function Co() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ao === null ? Y.memoizedState = ao = e : ao = ao.next = e, ao;
	}
	function wo() {
		if (io === null) {
			var e = Y.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = io.next;
		var t = ao === null ? Y.memoizedState : ao.next;
		if (t !== null) ao = t, io = e;
		else {
			if (e === null) throw Y.alternate === null ? Error(i(467)) : Error(i(310));
			io = e, e = {
				memoizedState: io.memoizedState,
				baseState: io.baseState,
				baseQueue: io.baseQueue,
				queue: io.queue,
				next: null
			}, ao === null ? Y.memoizedState = ao = e : ao = ao.next = e;
		}
		return ao;
	}
	function To() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Eo(e) {
		var t = uo;
		return uo += 1, fo === null && (fo = []), e = va(fo, e, t), t = Y, (ao === null ? t.memoizedState : ao.next) === null && (t = t.alternate, I.H = t === null || t.memoizedState === null ? Ns : Ps), e;
	}
	function Do(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Eo(e);
			if (e.$$typeof === C) return Ki(e);
		}
		throw Error(i(438, String(e)));
	}
	function Oo(e) {
		var t = null, n = Y.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = Y.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = To(), Y.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = A;
		return t.index++, n;
	}
	function ko(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ao(e) {
		return jo(wo(), io, e);
	}
	function jo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (ro & f) === f : (Rl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ra && (d = !0);
					else if ((ro & p) === p) {
						u = u.next, p === ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, Y.lanes |= p, Kl |= p;
					f = u.action, co && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, Y.lanes |= f, Kl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !fr(o, e.memoizedState) && (Zs = !0, d && (n = ia, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Mo(e) {
		var t = wo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			fr(o, t.memoizedState) || (Zs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function No(e, t, n) {
		var r = Y, a = wo(), o = Ti;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !fr((io || a).memoizedState, n);
		if (s && (a.memoizedState = n, Zs = !0), a = a.queue, is(Io.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || ao !== null && ao.memoizedState.tag & 1) {
			if (r.flags |= 2048, $o(9, { destroy: void 0 }, Fo.bind(null, r, a, n, t), null), Il === null) throw Error(i(349));
			o || ro & 127 || Po(r, t, n);
		}
		return n;
	}
	function Po(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = Y.updateQueue, t === null ? (t = To(), Y.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Fo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Lo(t) && Ro(e);
	}
	function Io(e, t, n) {
		return n(function() {
			Lo(t) && Ro(e);
		});
	}
	function Lo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !fr(e, n);
		} catch {
			return !0;
		}
	}
	function Ro(e) {
		var t = qr(e, 2);
		t !== null && gu(t, e, 2);
	}
	function zo(e) {
		var t = Co();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), co) {
				Oe(!0);
				try {
					n();
				} finally {
					Oe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ko,
			lastRenderedState: e
		}, t;
	}
	function Bo(e, t, n, r) {
		return e.baseState = n, jo(e, io, typeof r == "function" ? r : ko);
	}
	function Vo(e, t, n, r, a) {
		if (ks(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			I.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ho(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ho(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = I.T, o = {};
			I.T = o;
			try {
				var s = n(i, r), c = I.S;
				c !== null && c(o, s), Uo(e, t, s);
			} catch (n) {
				Go(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), I.T = a;
			}
		} else try {
			a = n(i, r), Uo(e, t, a);
		} catch (n) {
			Go(e, t, n);
		}
	}
	function Uo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Wo(e, t, n);
		}, function(n) {
			return Go(e, t, n);
		}) : Wo(e, t, n);
	}
	function Wo(e, t, n) {
		t.status = "fulfilled", t.value = n, Ko(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ho(e, n)));
	}
	function Go(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ko(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ko(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function qo(e, t) {
		return t;
	}
	function Jo(e, t) {
		if (Ti) {
			var n = Il.formState;
			if (n !== null) {
				a: {
					var r = Y;
					if (Ti) {
						if (wi) {
							b: {
								for (var i = wi, a = Di; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = df(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								wi = df(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						ki(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Co(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: qo,
			lastRenderedState: t
		}, n.queue = r, n = Es.bind(null, Y, r), r.dispatch = n, r = zo(!1), a = Os.bind(null, Y, !1, r.queue), r = Co(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Vo.bind(null, Y, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Yo(e) {
		return Xo(wo(), io, e);
	}
	function Xo(e, t, n) {
		if (t = jo(e, t, qo)[0], e = Ao(ko)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Eo(t);
		} catch (e) {
			throw e === pa ? ha : e;
		}
		else r = t;
		t = wo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (Y.flags |= 2048, $o(9, { destroy: void 0 }, Zo.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Zo(e, t) {
		e.action = t;
	}
	function Qo(e) {
		var t = wo(), n = io;
		if (n !== null) return Xo(t, n, e);
		wo(), t = t.memoizedState, n = wo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function $o(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = Y.updateQueue, t === null && (t = To(), Y.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function es() {
		return wo().memoizedState;
	}
	function ts(e, t, n, r) {
		var i = Co();
		Y.flags |= e, i.memoizedState = $o(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ns(e, t, n, r) {
		var i = wo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		io !== null && r !== null && ho(r, io.memoizedState.deps) ? i.memoizedState = $o(t, a, n, r) : (Y.flags |= e, i.memoizedState = $o(1 | t, a, n, r));
	}
	function rs(e, t) {
		ts(8390656, 8, e, t);
	}
	function is(e, t) {
		ns(2048, 8, e, t);
	}
	function as(e) {
		Y.flags |= 4;
		var t = Y.updateQueue;
		if (t === null) t = To(), Y.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function os(e) {
		var t = wo().memoizedState;
		return as({
			ref: t,
			nextImpl: e
		}), function() {
			if (Fl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ss(e, t) {
		return ns(4, 2, e, t);
	}
	function cs(e, t) {
		return ns(4, 4, e, t);
	}
	function ls(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function us(e, t, n) {
		n = n == null ? null : n.concat([e]), ns(4, 4, ls.bind(null, t, e), n);
	}
	function ds() {}
	function fs(e, t) {
		var n = wo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ho(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ps(e, t) {
		var n = wo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ho(t, r[1])) return r[0];
		if (r = e(), co) {
			Oe(!0);
			try {
				e();
			} finally {
				Oe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ms(e, t, n) {
		return n === void 0 || ro & 1073741824 && !(Rl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = hu(), Y.lanes |= e, Kl |= e, n);
	}
	function hs(e, t, n, r) {
		return fr(n, t) ? n : Ua.current === null ? !(ro & 42) || ro & 1073741824 && !(Rl & 261930) ? (Zs = !0, e.memoizedState = n) : (e = hu(), Y.lanes |= e, Kl |= e, t) : (e = ms(e, n, r), fr(e, t) || (Zs = !0), e);
	}
	function gs(e, t, n, r, i) {
		var a = L.p;
		L.p = a !== 0 && 8 > a ? a : 8;
		var o = I.T, s = {};
		I.T = s, Os(e, !1, t, n);
		try {
			var c = i(), l = I.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ds(e, t, sa(c, r), mu(e)) : Ds(e, t, r, mu(e));
		} catch (n) {
			Ds(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, mu());
		} finally {
			L.p = a, o !== null && s.types !== null && (o.types = s.types), I.T = o;
		}
	}
	function _s() {}
	function vs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = ys(e).queue;
		gs(e, a, t, ee, n === null ? _s : function() {
			return bs(e), n(r);
		});
	}
	function ys(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ee,
			baseState: ee,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ko,
				lastRenderedState: ee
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
				lastRenderedReducer: ko,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function bs(e) {
		var t = ys(e);
		t.next === null && (t = e.alternate.memoizedState), Ds(e, t.next.queue, {}, mu());
	}
	function xs() {
		return Ki(Qf);
	}
	function Ss() {
		return wo().memoizedState;
	}
	function Cs() {
		return wo().memoizedState;
	}
	function ws(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = mu();
					e = Pa(n);
					var r = Fa(t, e, n);
					r !== null && (gu(r, t, n), Ia(r, t, n)), t = { cache: $i() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ts(e, t, n) {
		var r = mu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ks(e) ? As(t, n) : (n = Kr(e, t, n, r), n !== null && (gu(n, e, r), js(n, t, r)));
	}
	function Es(e, t, n) {
		Ds(e, t, n, mu());
	}
	function Ds(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ks(e)) As(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, fr(s, o)) return Gr(e, t, i, 0), Il === null && Wr(), !1;
			} catch {}
			if (n = Kr(e, t, i, r), n !== null) return gu(n, e, r), js(n, t, r), !0;
		}
		return !1;
	}
	function Os(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: pd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ks(e)) {
			if (t) throw Error(i(479));
		} else t = Kr(e, n, r, 2), t !== null && gu(t, e, 2);
	}
	function ks(e) {
		var t = e.alternate;
		return e === Y || t !== null && t === Y;
	}
	function As(e, t) {
		so = oo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function js(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ge(e, n);
		}
	}
	var Ms = {
		readContext: Ki,
		use: Do,
		useCallback: mo,
		useContext: mo,
		useEffect: mo,
		useImperativeHandle: mo,
		useLayoutEffect: mo,
		useInsertionEffect: mo,
		useMemo: mo,
		useReducer: mo,
		useRef: mo,
		useState: mo,
		useDebugValue: mo,
		useDeferredValue: mo,
		useTransition: mo,
		useSyncExternalStore: mo,
		useId: mo,
		useHostTransitionStatus: mo,
		useFormState: mo,
		useActionState: mo,
		useOptimistic: mo,
		useMemoCache: mo,
		useCacheRefresh: mo
	};
	Ms.useEffectEvent = mo;
	var Ns = {
		readContext: Ki,
		use: Do,
		useCallback: function(e, t) {
			return Co().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ki,
		useEffect: rs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ts(4194308, 4, ls.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ts(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ts(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Co();
			t = t === void 0 ? null : t;
			var r = e();
			if (co) {
				Oe(!0);
				try {
					e();
				} finally {
					Oe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Co();
			if (n !== void 0) {
				var i = n(t);
				if (co) {
					Oe(!0);
					try {
						n(t);
					} finally {
						Oe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ts.bind(null, Y, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Co();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = zo(e);
			var t = e.queue, n = Es.bind(null, Y, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			return ms(Co(), e, t);
		},
		useTransition: function() {
			var e = zo(!1);
			return e = gs.bind(null, Y, e.queue, !0, !1), Co().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = Y, a = Co();
			if (Ti) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Il === null) throw Error(i(349));
				Rl & 127 || Po(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, rs(Io.bind(null, r, o, e), [e]), r.flags |= 2048, $o(9, { destroy: void 0 }, Fo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Co(), t = Il.identifierPrefix;
			if (Ti) {
				var n = _i, r = gi;
				n = (r & ~(1 << 32 - ke(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = lo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = po++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: xs,
		useFormState: Jo,
		useActionState: Jo,
		useOptimistic: function(e) {
			var t = Co();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Os.bind(null, Y, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Oo,
		useCacheRefresh: function() {
			return Co().memoizedState = ws.bind(null, Y);
		},
		useEffectEvent: function(e) {
			var t = Co(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Fl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ps = {
		readContext: Ki,
		use: Do,
		useCallback: fs,
		useContext: Ki,
		useEffect: is,
		useImperativeHandle: us,
		useInsertionEffect: ss,
		useLayoutEffect: cs,
		useMemo: ps,
		useReducer: Ao,
		useRef: es,
		useState: function() {
			return Ao(ko);
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			return hs(wo(), io.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ao(ko)[0], t = wo().memoizedState;
			return [typeof e == "boolean" ? e : Eo(e), t];
		},
		useSyncExternalStore: No,
		useId: Ss,
		useHostTransitionStatus: xs,
		useFormState: Yo,
		useActionState: Yo,
		useOptimistic: function(e, t) {
			return Bo(wo(), io, e, t);
		},
		useMemoCache: Oo,
		useCacheRefresh: Cs
	};
	Ps.useEffectEvent = os;
	var Fs = {
		readContext: Ki,
		use: Do,
		useCallback: fs,
		useContext: Ki,
		useEffect: is,
		useImperativeHandle: us,
		useInsertionEffect: ss,
		useLayoutEffect: cs,
		useMemo: ps,
		useReducer: Mo,
		useRef: es,
		useState: function() {
			return Mo(ko);
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			var n = wo();
			return io === null ? ms(n, e, t) : hs(n, io.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Mo(ko)[0], t = wo().memoizedState;
			return [typeof e == "boolean" ? e : Eo(e), t];
		},
		useSyncExternalStore: No,
		useId: Ss,
		useHostTransitionStatus: xs,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e, t) {
			var n = wo();
			return io === null ? (n.baseState = e, [e, n.queue.dispatch]) : Bo(n, io, e, t);
		},
		useMemoCache: Oo,
		useCacheRefresh: Cs
	};
	Fs.useEffectEvent = os;
	function Is(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ls = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Pa(r);
			i.payload = t, n != null && (i.callback = n), t = Fa(e, i, r), t !== null && (gu(t, e, r), Ia(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Pa(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Fa(e, i, r), t !== null && (gu(t, e, r), Ia(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = mu(), r = Pa(n);
			r.tag = 2, t != null && (r.callback = t), t = Fa(e, r, n), t !== null && (gu(t, e, n), Ia(t, e, n));
		}
	};
	function Rs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !pr(n, r) || !pr(i, a) : !0;
	}
	function zs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ls.enqueueReplaceState(t, t.state, null);
	}
	function Bs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Vs(e) {
		Br(e);
	}
	function Hs(e) {
		console.error(e);
	}
	function Us(e) {
		Br(e);
	}
	function Ws(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Gs(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ks(e, t, n) {
		return n = Pa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ws(e, t);
		}, n;
	}
	function qs(e) {
		return e = Pa(e), e.tag = 3, e;
	}
	function Js(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Gs(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Gs(t, n, r), typeof i != "function" && (iu === null ? iu = new Set([this]) : iu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ys(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Ui(t, n, a, !0), n = Ja.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Ya === null ? Ou() : n.alternate === null && Gl === 0 && (Gl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), qu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), qu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return qu(e, r, a), Ou(), !1;
		}
		if (Ti) return t = Ja.current, t === null ? (r !== Oi && (t = Error(i(423), { cause: r }), Fi(ci(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ci(r, n), a = Ks(e.stateNode, r, a), La(e, a), Gl !== 4 && (Gl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Oi && (e = Error(i(422), { cause: r }), Fi(ci(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ci(o, n), Zl === null ? Zl = [o] : Zl.push(o), Gl !== 4 && (Gl = 2), t === null) return !0;
		r = ci(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Ks(n.stateNode, r, e), La(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (iu === null || !iu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = qs(a), Js(a, e, n, r), La(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Xs = Error(i(461)), Zs = !1;
	function Qs(e, t, n, r) {
		t.child = e === null ? Aa(t, null, n, r) : ka(t, e.child, n, r);
	}
	function $s(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Gi(t), r = go(e, t, n, o, a, i), s = bo(), e !== null && !Zs ? (xo(e, t, i), Cc(e, t, i)) : (Ti && s && bi(t), t.flags |= 1, Qs(e, t, r, i), t.child);
	}
	function ec(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !$r(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, tc(e, t, a, r, i)) : (e = ni(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !wc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? pr : n, n(o, r) && e.ref === t.ref) return Cc(e, t, i);
		}
		return t.flags |= 1, e = ei(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function tc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (pr(a, r) && e.ref === t.ref) if (Zs = !1, t.pendingProps = r = a, wc(e, i)) e.flags & 131072 && (Zs = !0);
			else return t.lanes = e.lanes, Cc(e, t, i);
		}
		return lc(e, t, n, r, i);
	}
	function nc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return ic(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && da(t, a === null ? null : a.cachePool), a === null ? Ka() : Ga(t, a), Qa(t);
			else return r = t.lanes = 536870912, ic(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && da(t, null), Ka(), $a(t)) : (da(t, a.cachePool), Ga(t, a), $a(t), t.memoizedState = null);
		return Qs(e, t, i, n), t.child;
	}
	function rc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function ic(e, t, n, r, i) {
		var a = ua();
		return a = a === null ? null : {
			parent: Qi._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && da(t, null), Ka(), Qa(t), e !== null && Ui(e, t, r, !0), t.childLanes = i, null;
	}
	function ac(e, t) {
		return t = vc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function oc(e, t, n) {
		return ka(t, e.child, null, n), e = ac(t, t.pendingProps), e.flags |= 2, eo(t), t.memoizedState = null, e;
	}
	function sc(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (Ti) {
				if (r.mode === "hidden") return e = ac(t, r), t.lanes = 536870912, rc(null, e);
				if (Za(t), (e = wi) ? (e = sf(e, Di), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw ki(t);
				return t.lanes = 536870912, null;
			}
			return ac(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Za(t), a) if (t.flags & 256) t.flags &= -257, t = oc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (Zs || Ui(e, t, n, !1), a = (n & e.childLanes) !== 0, Zs || a) {
				if (r = Il, r !== null && (s = Ke(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, qr(e, s), gu(r, e, s), Xs;
				Ou(), t = oc(e, t, n);
			} else e = o.treeContext, wi = df(s.nextSibling), Ci = t, Ti = !0, Ei = null, Di = !1, e !== null && Si(t, e), t = ac(t, r), t.flags |= 4096;
			return t;
		}
		return e = ei(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function cc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function lc(e, t, n, r, i) {
		return Gi(t), n = go(e, t, n, r, void 0, i), r = bo(), e !== null && !Zs ? (xo(e, t, i), Cc(e, t, i)) : (Ti && r && bi(t), t.flags |= 1, Qs(e, t, n, i), t.child);
	}
	function uc(e, t, n, r, i, a) {
		return Gi(t), t.updateQueue = null, n = vo(t, r, n, i), _o(e), r = bo(), e !== null && !Zs ? (xo(e, t, a), Cc(e, t, a)) : (Ti && r && bi(t), t.flags |= 1, Qs(e, t, n, a), t.child);
	}
	function dc(e, t, n, r, i) {
		if (Gi(t), t.stateNode === null) {
			var a = Xr, o = n.contextType;
			typeof o == "object" && o && (a = Ki(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ls, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ma(t), o = n.contextType, a.context = typeof o == "object" && o ? Ki(o) : Xr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Is(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ls.enqueueReplaceState(a, a.state, null), Ba(t, r, a, i), za(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Bs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Xr, typeof u == "object" && u && (o = Ki(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && zs(t, a, r, o), ja = !1;
			var f = t.memoizedState;
			a.state = f, Ba(t, r, a, i), za(), l = t.memoizedState, s || f !== l || ja ? (typeof d == "function" && (Is(t, n, d, r), l = t.memoizedState), (c = ja || Rs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Na(e, t), o = t.memoizedProps, u = Bs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Xr, typeof l == "object" && l && (c = Ki(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && zs(t, a, r, c), ja = !1, f = t.memoizedState, a.state = f, Ba(t, r, a, i), za();
			var p = t.memoizedState;
			o !== d || f !== p || ja || e !== null && e.dependencies !== null && Wi(e.dependencies) ? (typeof s == "function" && (Is(t, n, s, r), p = t.memoizedState), (u = ja || Rs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Wi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, cc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ka(t, e.child, null, i), t.child = ka(t, null, n, i)) : Qs(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Cc(e, t, i), e;
	}
	function fc(e, t, n, r) {
		return Ni(), t.flags |= 256, Qs(e, t, n, r), t.child;
	}
	var pc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mc(e) {
		return {
			baseLanes: e,
			cachePool: fa()
		};
	}
	function hc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Yl), e;
	}
	function gc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (to.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (Ti) {
				if (a ? Xa(t) : $a(t), (e = wi) ? (e = sf(e, Di), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw ki(t);
				return lf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? ($a(t), a = t.mode, c = vc({
				mode: "hidden",
				children: c
			}, a), r = ri(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = mc(n), r.childLanes = hc(e, s, n), t.memoizedState = pc, rc(null, r)) : (Xa(t), _c(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (Xa(t), t.flags &= -257, t = yc(e, t, n)) : t.memoizedState === null ? ($a(t), c = r.fallback, a = t.mode, r = vc({
				mode: "visible",
				children: r.children
			}, a), c = ri(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, ka(t, e.child, null, n), r = t.child, r.memoizedState = mc(n), r.childLanes = hc(e, s, n), t.memoizedState = pc, t = rc(null, r)) : ($a(t), t.child = e.child, t.flags |= 128, t = null);
			else if (Xa(t), lf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Fi({
					value: r,
					source: null,
					stack: null
				}), t = yc(e, t, n);
			} else if (Zs || Ui(e, t, n, !1), s = (n & e.childLanes) !== 0, Zs || s) {
				if (s = Il, s !== null && (r = Ke(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, qr(e, r), gu(s, e, r), Xs;
				cf(c) || Ou(), t = yc(e, t, n);
			} else cf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, wi = df(c.nextSibling), Ci = t, Ti = !0, Ei = null, Di = !1, e !== null && Si(t, e), t = _c(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? ($a(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ei(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ri(c, a, n, null), c.flags |= 2) : c = ei(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, rc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = mc(n) : (a = c.cachePool, a === null ? a = fa() : (l = Qi._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = hc(e, s, n), t.memoizedState = pc, rc(e.child, r)) : (Xa(t), n = e.child, e = n.sibling, n = ei(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function _c(e, t) {
		return t = vc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function vc(e, t) {
		return e = Qr(22, e, null, t), e.lanes = 0, e;
	}
	function yc(e, t, n) {
		return ka(t, e.child, null, n), e = _c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function bc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Vi(e.return, t, n);
	}
	function xc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Sc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = to.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, H(to, o), Qs(e, t, r, n), r = Ti ? fi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && bc(e, n, t);
			else if (e.tag === 19) bc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && no(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), xc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && no(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				xc(t, !0, n, null, a, r);
				break;
			case "together":
				xc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Cc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Kl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (Ui(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ei(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ei(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function wc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Wi(e))) : !0;
	}
	function Tc(e, t, n) {
		switch (t.tag) {
			case 3:
				ie(t, t.stateNode.containerInfo), zi(t, Qi, e.memoizedState.cache), Ni();
				break;
			case 27:
			case 5:
				W(t);
				break;
			case 4:
				ie(t, t.stateNode.containerInfo);
				break;
			case 10:
				zi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Za(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Xa(t), e = Cc(e, t, n), e === null ? null : e.sibling) : gc(e, t, n) : (Xa(t), t.flags |= 128, null);
				Xa(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (Ui(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Sc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), H(to, to.current), r) break;
				return null;
			case 22: return t.lanes = 0, nc(e, t, n, t.pendingProps);
			case 24: zi(t, Qi, e.memoizedState.cache);
		}
		return Cc(e, t, n);
	}
	function Ec(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) Zs = !0;
		else {
			if (!wc(e, n) && !(t.flags & 128)) return Zs = !1, Tc(e, t, n);
			Zs = !!(e.flags & 131072);
		}
		else Zs = !1, Ti && t.flags & 1048576 && yi(t, fi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = ya(t.elementType), t.type = e, typeof e == "function") $r(e) ? (r = Bs(e, r), t.tag = 1, t = dc(null, t, e, r, n)) : (t.tag = 0, t = lc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = $s(null, t, e, r, n);
								break a;
							} else if (a === D) {
								t.tag = 14, t = ec(null, t, e, r, n);
								break a;
							}
						}
						throw t = P(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return lc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Bs(r, t.pendingProps), dc(e, t, r, a, n);
			case 3:
				a: {
					if (ie(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Na(e, t), Ba(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, zi(t, Qi, r), r !== o.cache && Hi(t, [Qi], n, !0), za(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = fc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = ci(Error(i(424)), t), Fi(a), t = fc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (wi = df(e.firstChild), Ci = t, Ti = !0, Ei = null, Di = !0, n = Aa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Ni(), r === a) {
							t = Cc(e, t, n);
							break a;
						}
						Qs(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return cc(e, t), e === null ? (n = $(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Ti || (n = t.type, e = t.pendingProps, r = Ud(ne.current).createElement(n), r[Ze] = t, r[Qe] = e, Ld(r, n, e), ut(r), t.stateNode = r) : t.memoizedState = $(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return W(t), e === null && Ti && (r = t.stateNode = mf(t.type, t.pendingProps, ne.current), Ci = t, Di = !0, a = wi, ef(t.type) ? (Z = a, wi = df(r.firstChild)) : wi = a), Qs(e, t, t.pendingProps.children, n), cc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Ti && ((a = r = wi) && (r = af(r, t.type, t.pendingProps, Di), r === null ? a = !1 : (t.stateNode = r, Ci = t, wi = df(r.firstChild), Di = !1, a = !0)), a || ki(t)), W(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Kd(a, o) ? r = null : s !== null && Kd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = go(e, t, yo, null, null, n), Qf._currentValue = a), cc(e, t), Qs(e, t, r, n), t.child;
			case 6: return e === null && Ti && ((e = n = wi) && (n = of(n, t.pendingProps, Di), n === null ? e = !1 : (t.stateNode = n, Ci = t, wi = null, e = !0)), e || ki(t)), null;
			case 13: return gc(e, t, n);
			case 4: return ie(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ka(t, null, r, n) : Qs(e, t, r, n), t.child;
			case 11: return $s(e, t, t.type, t.pendingProps, n);
			case 7: return Qs(e, t, t.pendingProps, n), t.child;
			case 8: return Qs(e, t, t.pendingProps.children, n), t.child;
			case 12: return Qs(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, zi(t, t.type, r.value), Qs(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Gi(t), a = Ki(a), r = r(a), t.flags |= 1, Qs(e, t, r, n), t.child;
			case 14: return ec(e, t, t.type, t.pendingProps, n);
			case 15: return tc(e, t, t.type, t.pendingProps, n);
			case 19: return Sc(e, t, n);
			case 31: return sc(e, t, n);
			case 22: return nc(e, t, n, t.pendingProps);
			case 24: return Gi(t), r = Ki(Qi), e === null ? (a = ua(), a === null && (a = Il, o = $i(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ma(t), zi(t, Qi, a)) : ((e.lanes & n) !== 0 && (Na(e, t), Ba(t, null, null, n), za()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, zi(t, Qi, r), r !== a.cache && Hi(t, [Qi], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), zi(t, Qi, r))), Qs(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Dc(e) {
		e.flags |= 4;
	}
	function Oc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Tu()) e.flags |= 8192;
			else throw ba = ga, ma;
		} else e.flags &= -16777217;
	}
	function kc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (Tu()) e.flags |= 8192;
		else throw ba = ga, ma;
	}
	function Ac(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Be(), e.lanes |= t, Xl |= t);
	}
	function jc(e, t) {
		if (!Ti) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Mc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Nc(e, t, n) {
		var r = t.pendingProps;
		switch (xi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Mc(t), null;
			case 1: return Mc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Bi(Qi), ae(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Mi(t) ? Dc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Pi())), Mc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Dc(t), o === null ? (Mc(t), Oc(t, a, null, r, n)) : (Mc(t), kc(t, o))) : o ? o === e.memoizedState ? (Mc(t), t.flags &= -16777217) : (Dc(t), Mc(t), kc(t, o)) : (e = e.memoizedProps, e !== r && Dc(t), Mc(t), Oc(t, a, e, r, n)), null;
			case 27:
				if (oe(t), n = ne.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Mc(t), null;
					}
					e = U.current, Mi(t) ? Ai(t, e) : (e = mf(a, r, n), t.stateNode = e, Dc(t));
				}
				return Mc(t), null;
			case 5:
				if (oe(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Mc(t), null;
					}
					if (o = U.current, Mi(t)) Ai(t, o);
					else {
						var s = Ud(ne.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Ze] = t, o[Qe] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Ld(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Dc(t);
					}
				}
				return Mc(t), Oc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ne.current, Mi(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ci, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Ze] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Pd(e.nodeValue, n)), e || ki(t, !0);
					} else e = Ud(e).createTextNode(r), e[Ze] = t, t.stateNode = e;
				}
				return Mc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Mi(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Ze] = t;
						} else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Mc(t), e = !1;
					} else n = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (eo(t), t) : (eo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Mc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Mi(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Ze] = t;
						} else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Mc(t), a = !1;
					} else a = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (eo(t), t) : (eo(t), null);
				}
				return eo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ac(t, t.updateQueue), Mc(t), null);
			case 4: return ae(), e === null && wd(t.stateNode.containerInfo), Mc(t), null;
			case 10: return Bi(t.type), Mc(t), null;
			case 19:
				if (V(to), r = t.memoizedState, r === null) return Mc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) jc(r, !1);
				else {
					if (Gl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = no(e), o !== null) {
							for (t.flags |= 128, jc(r, !1), e = o.updateQueue, t.updateQueue = e, Ac(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ti(n, e), n = n.sibling;
							return H(to, to.current & 1 | 2), Ti && vi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && K() > nu && (t.flags |= 128, a = !0, jc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = no(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Ac(t, e), jc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !Ti) return Mc(t), null;
					} else 2 * K() - r.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, a = !0, jc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Mc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = K(), e.sibling = null, n = to.current, H(to, a ? n & 1 | 2 : n & 1), Ti && vi(t, r.treeForkCount), e);
			case 22:
			case 23: return eo(t), qa(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Mc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Mc(t), n = t.updateQueue, n !== null && Ac(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && V(la), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Bi(Qi), Mc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Pc(e, t) {
		switch (xi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Bi(Qi), ae(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return oe(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (eo(t), t.alternate === null) throw Error(i(340));
					Ni();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (eo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Ni();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return V(to), null;
			case 4: return ae(), null;
			case 10: return Bi(t.type), null;
			case 22:
			case 23: return eo(t), qa(), e !== null && V(la), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Bi(Qi), null;
			case 25: return null;
			default: return null;
		}
	}
	function Fc(e, t) {
		switch (xi(t), t.tag) {
			case 3:
				Bi(Qi), ae();
				break;
			case 26:
			case 27:
			case 5:
				oe(t);
				break;
			case 4:
				ae();
				break;
			case 31:
				t.memoizedState !== null && eo(t);
				break;
			case 13:
				eo(t);
				break;
			case 19:
				V(to);
				break;
			case 10:
				Bi(t.type);
				break;
			case 22:
			case 23:
				eo(t), qa(), e !== null && V(la);
				break;
			case 24: Bi(Qi);
		}
	}
	function Ic(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function Lc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Ku(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function Rc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ha(t, n);
			} catch (t) {
				Ku(e, e.return, t);
			}
		}
	}
	function zc(e, t, n) {
		n.props = Bs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Ku(e, t, n);
		}
	}
	function Bc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Ku(e, t, n);
		}
	}
	function Vc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Ku(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Ku(e, t, n);
		}
		else n.current = null;
	}
	function Hc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	function Uc(e, t, n) {
		try {
			var r = e.stateNode;
			Rd(r, e.type, n, t), r[Qe] = t;
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	function Wc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ef(e.type) || e.tag === 4;
	}
	function Gc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Wc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && ef(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Kc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Wt));
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling;
	}
	function qc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (qc(e, t, n), e = e.sibling; e !== null;) qc(e, t, n), e = e.sibling;
	}
	function Jc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Ld(t, r, n), t[Ze] = e, t[Qe] = n;
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	var Yc = !1, Xc = !1, Zc = !1, Qc = typeof WeakSet == "function" ? WeakSet : Set, $c = null;
	function el(e, t) {
		if (e = e.containerInfo, Vd = sp, e = _r(e), vr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Hd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, $c = t; $c !== null;) if (t = $c, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, $c = e;
		else for (; $c !== null;) {
			switch (t = $c, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Bs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Ku(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) rf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								rf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, $c = e;
				break;
			}
			$c = t.return;
		}
	}
	function tl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				gl(e, n), r & 4 && Ic(5, n);
				break;
			case 1:
				if (gl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Ku(n, n.return, e);
				}
				else {
					var i = Bs(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Ku(n, n.return, e);
					}
				}
				r & 64 && Rc(n), r & 512 && Bc(n, n.return);
				break;
			case 3:
				if (gl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ha(e, t);
					} catch (e) {
						Ku(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Jc(n);
			case 26:
			case 5:
				gl(e, n), t === null && r & 4 && Hc(n), r & 512 && Bc(n, n.return);
				break;
			case 12:
				gl(e, n);
				break;
			case 31:
				gl(e, n), r & 4 && sl(e, n);
				break;
			case 13:
				gl(e, n), r & 4 && cl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Xu.bind(null, n), uf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Yc, !r) {
					t = t !== null && t.memoizedState !== null || Xc, i = Yc;
					var a = Xc;
					Yc = r, (Xc = t) && !a ? vl(e, n, (n.subtreeFlags & 8772) != 0) : gl(e, n), Yc = i, Xc = a;
				}
				break;
			case 30: break;
			default: gl(e, n);
		}
	}
	function nl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, nl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && at(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var rl = null, il = !1;
	function al(e, t, n) {
		for (n = n.child; n !== null;) ol(e, t, n), n = n.sibling;
	}
	function ol(e, t, n) {
		if (De && typeof De.onCommitFiberUnmount == "function") try {
			De.onCommitFiberUnmount(Ee, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Xc || Vc(n, t), al(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Xc || Vc(n, t);
				var r = rl, i = il;
				ef(n.type) && (rl = n.stateNode, il = !1), al(e, t, n), hf(n.stateNode), rl = r, il = i;
				break;
			case 5: Xc || Vc(n, t);
			case 6:
				if (r = rl, i = il, rl = null, al(e, t, n), rl = r, il = i, rl !== null) if (il) try {
					(rl.nodeType === 9 ? rl.body : rl.nodeName === "HTML" ? rl.ownerDocument.body : rl).removeChild(n.stateNode);
				} catch (e) {
					Ku(n, t, e);
				}
				else try {
					rl.removeChild(n.stateNode);
				} catch (e) {
					Ku(n, t, e);
				}
				break;
			case 18:
				rl !== null && (il ? (e = rl, tf(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : tf(rl, n.stateNode));
				break;
			case 4:
				r = rl, i = il, rl = n.stateNode.containerInfo, il = !0, al(e, t, n), rl = r, il = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Lc(2, n, t), Xc || Lc(4, n, t), al(e, t, n);
				break;
			case 1:
				Xc || (Vc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && zc(n, t, r)), al(e, t, n);
				break;
			case 21:
				al(e, t, n);
				break;
			case 22:
				Xc = (r = Xc) || n.memoizedState !== null, al(e, t, n), Xc = r;
				break;
			default: al(e, t, n);
		}
	}
	function sl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Ku(t, t.return, e);
			}
		}
	}
	function cl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function ll(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Qc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Qc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ul(e, t) {
		var n = ll(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Zu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function dl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (ef(c.type)) {
							rl = c.stateNode, il = !1;
							break a;
						}
						break;
					case 5:
						rl = c.stateNode, il = !1;
						break a;
					case 3:
					case 4:
						rl = c.stateNode.containerInfo, il = !0;
						break a;
				}
				c = c.return;
			}
			if (rl === null) throw Error(i(160));
			ol(o, s, a), rl = null, il = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) pl(t, e), t = t.sibling;
	}
	var fl = null;
	function pl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				dl(t, e), ml(e), r & 4 && (Lc(3, e, e.return), Ic(3, e), Lc(5, e, e.return));
				break;
			case 1:
				dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 64 && Yc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = fl;
				if (dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[it] || o[Ze] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Ld(o, r, n), o[Ze] = e, ut(o), r = o;
									break a;
								case "link":
									var s = Vf("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[Ze] = e, ut(o), r = o;
						}
						e.stateNode = r;
					} else Hf(a, e.type, e.stateNode);
					else e.stateNode = If(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Uc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), n !== null && r & 4 && Uc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						It(a, "");
					} catch (t) {
						Ku(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Uc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Zc = !0);
				break;
			case 6:
				if (dl(t, e), ml(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Ku(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = fl, fl = vf(t.containerInfo), dl(t, e), fl = a, ml(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Ku(e, e.return, t);
				}
				Zc && (Zc = !1, hl(e));
				break;
			case 4:
				r = fl, fl = vf(e.stateNode.containerInfo), dl(t, e), ml(e), fl = r;
				break;
			case 12:
				dl(t, e), ml(e);
				break;
			case 31:
				dl(t, e), ml(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 13:
				dl(t, e), ml(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (eu = K()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Yc, d = Xc;
				if (Yc = u || a, Xc = d || l, dl(t, e), Xc = d, Yc = u, ml(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Yc || Xc || _l(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? nf(m, !0) : nf(l.stateNode, !1);
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ul(e, n))));
				break;
			case 19:
				dl(t, e), ml(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: dl(t, e), ml(e);
		}
	}
	function ml(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Wc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						qc(e, Gc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (It(o, ""), n.flags &= -33), qc(e, Gc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Kc(e, Gc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Ku(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function hl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			hl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function gl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) tl(e, t.alternate, t), t = t.sibling;
	}
	function _l(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Lc(4, t, t.return), _l(t);
					break;
				case 1:
					Vc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && zc(t, t.return, n), _l(t);
					break;
				case 27: hf(t.stateNode);
				case 26:
				case 5:
					Vc(t, t.return), _l(t);
					break;
				case 22:
					t.memoizedState === null && _l(t);
					break;
				case 30:
					_l(t);
					break;
				default: _l(t);
			}
			e = e.sibling;
		}
	}
	function vl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					vl(i, a, n), Ic(4, a);
					break;
				case 1:
					if (vl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Ku(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Va(c[i], s);
						} catch (e) {
							Ku(r, r.return, e);
						}
					}
					n && o & 64 && Rc(a), Bc(a, a.return);
					break;
				case 27: Jc(a);
				case 26:
				case 5:
					vl(i, a, n), n && r === null && o & 4 && Hc(a), Bc(a, a.return);
					break;
				case 12:
					vl(i, a, n);
					break;
				case 31:
					vl(i, a, n), n && o & 4 && sl(i, a);
					break;
				case 13:
					vl(i, a, n), n && o & 4 && cl(i, a);
					break;
				case 22:
					a.memoizedState === null && vl(i, a, n), Bc(a, a.return);
					break;
				case 30: break;
				default: vl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function yl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ea(n));
	}
	function bl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e));
	}
	function xl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Sl(e, t, n, r), t = t.sibling;
	}
	function Sl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				xl(e, t, n, r), i & 2048 && Ic(9, t);
				break;
			case 1:
				xl(e, t, n, r);
				break;
			case 3:
				xl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e)));
				break;
			case 12:
				if (i & 2048) {
					xl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Ku(t, t.return, e);
					}
				} else xl(e, t, n, r);
				break;
			case 31:
				xl(e, t, n, r);
				break;
			case 13:
				xl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? xl(e, t, n, r) : (a._visibility |= 2, Cl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? xl(e, t, n, r) : wl(e, t), i & 2048 && yl(o, t);
				break;
			case 24:
				xl(e, t, n, r), i & 2048 && bl(t.alternate, t);
				break;
			default: xl(e, t, n, r);
		}
	}
	function Cl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Cl(a, o, s, c, i), Ic(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Cl(a, o, s, c, i)) : u._visibility & 2 ? Cl(a, o, s, c, i) : wl(a, o), i && l & 2048 && yl(o.alternate, o);
					break;
				case 24:
					Cl(a, o, s, c, i), i && l & 2048 && bl(o.alternate, o);
					break;
				default: Cl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function wl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					wl(n, r), i & 2048 && yl(r.alternate, r);
					break;
				case 24:
					wl(n, r), i & 2048 && bl(r.alternate, r);
					break;
				default: wl(n, r);
			}
			t = t.sibling;
		}
	}
	var Tl = 8192;
	function El(e, t, n) {
		if (e.subtreeFlags & Tl) for (e = e.child; e !== null;) Dl(e, t, n), e = e.sibling;
	}
	function Dl(e, t, n) {
		switch (e.tag) {
			case 26:
				El(e, t, n), e.flags & Tl && e.memoizedState !== null && Gf(n, fl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				El(e, t, n);
				break;
			case 3:
			case 4:
				var r = fl;
				fl = vf(e.stateNode.containerInfo), El(e, t, n), fl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Tl, Tl = 16777216, El(e, t, n), Tl = r) : El(e, t, n));
				break;
			default: El(e, t, n);
		}
	}
	function Ol(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function kl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Ml(r, e);
			}
			Ol(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Al(e), e = e.sibling;
	}
	function Al(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				kl(e), e.flags & 2048 && Lc(9, e, e.return);
				break;
			case 3:
				kl(e);
				break;
			case 12:
				kl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, jl(e)) : kl(e);
				break;
			default: kl(e);
		}
	}
	function jl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Ml(r, e);
			}
			Ol(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Lc(8, t, t.return), jl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, jl(t));
					break;
				default: jl(t);
			}
			e = e.sibling;
		}
	}
	function Ml(e, t) {
		for (; $c !== null;) {
			var n = $c;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Lc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ea(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, $c = r;
			else a: for (n = e; $c !== null;) {
				r = $c;
				var i = r.sibling, a = r.return;
				if (nl(r), r === n) {
					$c = null;
					break a;
				}
				if (i !== null) {
					i.return = a, $c = i;
					break a;
				}
				$c = a;
			}
		}
	}
	var Nl = {
		getCacheForType: function(e) {
			var t = Ki(Qi), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ki(Qi).controller.signal;
		}
	}, Pl = typeof WeakMap == "function" ? WeakMap : Map, Fl = 0, Il = null, Ll = null, Rl = 0, zl = 0, Bl = null, Vl = !1, Hl = !1, Ul = !1, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = null, Ql = null, $l = !1, eu = 0, tu = 0, nu = Infinity, ru = null, iu = null, au = 0, ou = null, su = null, cu = 0, lu = 0, uu = null, du = null, fu = 0, pu = null;
	function mu() {
		return Fl & 2 && Rl !== 0 ? Rl & -Rl : I.T === null ? q() : pd();
	}
	function hu() {
		if (Yl === 0) if (!(Rl & 536870912) || Ti) {
			var e = Pe;
			Pe <<= 1, !(Pe & 3932160) && (Pe = 262144), Yl = e;
		} else Yl = 536870912;
		return e = Ja.current, e !== null && (e.flags |= 32), Yl;
	}
	function gu(e, t, n) {
		(e === Il && (zl === 2 || zl === 9) || e.cancelPendingCommit !== null) && (Cu(e, 0), bu(e, Rl, Yl, !1)), He(e, n), (!(Fl & 2) || e !== Il) && (e === Il && (!(Fl & 2) && (ql |= n), Gl === 4 && bu(e, Rl, Yl, !1)), ad(e));
	}
	function _u(e, t, n) {
		if (Fl & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Re(e, t), a = r ? ju(e, t) : ku(e, t, !0), o = r;
		do {
			if (a === 0) {
				Hl && !r && bu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !yu(n)) {
					a = ku(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = Zl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Cu(c, s).flags |= 256), s = ku(c, s, !1), s !== 2) {
								if (Ul && !l) {
									c.errorRecoveryDisabledLanes |= o, ql |= o, a = 4;
									break a;
								}
								o = Ql, Ql = a, o !== null && (Ql === null ? Ql = o : Ql.push.apply(Ql, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Cu(e, 0), bu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							bu(r, t, Yl, !Vl);
							break a;
						case 2:
							Ql = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = eu + 300 - K(), 10 < a)) {
						if (bu(r, t, Yl, !Vl), Le(r, 0, !0) !== 0) break a;
						cu = t, r.timeoutHandle = Yd(vu.bind(null, r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, "Throttled", -0, 0), a);
						break a;
					}
					vu(r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		ad(e);
	}
	function vu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Wt
			}, Dl(t, a, d);
			var m = (a & 62914560) === a ? eu - K() : (a & 4194048) === a ? tu - K() : 0;
			if (m = qf(d, m), m !== null) {
				cu = a, e.cancelPendingCommit = m(Ru.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), bu(e, a, o, !l);
				return;
			}
		}
		Ru(e, t, a, n, r, i, o, s, c);
	}
	function yu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!fr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function bu(e, t, n, r) {
		t &= ~Jl, t &= ~ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ke(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && We(e, n, t);
	}
	function xu() {
		return Fl & 6 ? !0 : (od(0, !1), !1);
	}
	function Su() {
		if (Ll !== null) {
			if (zl === 0) var e = Ll.return;
			else e = Ll, Ri = Li = null, So(e), Ca = null, wa = 0, e = Ll;
			for (; e !== null;) Fc(e.alternate, e), e = e.return;
			Ll = null;
		}
	}
	function Cu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Xd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), cu = 0, Su(), Il = e, Ll = n = ei(e.current, null), Rl = t, zl = 0, Bl = null, Vl = !1, Hl = Re(e, t), Ul = !1, Xl = Yl = Jl = ql = Kl = Gl = 0, Ql = Zl = null, $l = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - ke(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Wl = t, Wr(), n;
	}
	function wu(e, t) {
		Y = null, I.H = Ms, t === pa || t === ha ? (t = xa(), zl = 3) : t === ma ? (t = xa(), zl = 4) : zl = t === Xs ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Bl = t, Ll === null && (Gl = 1, Ws(e, ci(t, e.current)));
	}
	function Tu() {
		var e = Ja.current;
		return e === null ? !0 : (Rl & 4194048) === Rl ? Ya === null : (Rl & 62914560) === Rl || Rl & 536870912 ? e === Ya : !1;
	}
	function Eu() {
		var e = I.H;
		return I.H = Ms, e === null ? Ms : e;
	}
	function Du() {
		var e = I.A;
		return I.A = Nl, e;
	}
	function Ou() {
		Gl = 4, Vl || (Rl & 4194048) !== Rl && Ja.current !== null || (Hl = !0), !(Kl & 134217727) && !(ql & 134217727) || Il === null || bu(Il, Rl, Yl, !1);
	}
	function ku(e, t, n) {
		var r = Fl;
		Fl |= 2;
		var i = Eu(), a = Du();
		(Il !== e || Rl !== t) && (ru = null, Cu(e, t)), t = !1;
		var o = Gl;
		a: do
			try {
				if (zl !== 0 && Ll !== null) {
					var s = Ll, c = Bl;
					switch (zl) {
						case 8:
							Su(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Ja.current === null && (t = !0);
							var l = zl;
							if (zl = 0, Bl = null, Fu(e, s, c, l), n && Hl) {
								o = 0;
								break a;
							}
							break;
						default: l = zl, zl = 0, Bl = null, Fu(e, s, c, l);
					}
				}
				Au(), o = Gl;
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Ri = Li = null, Fl = r, I.H = i, I.A = a, Ll === null && (Il = null, Rl = 0, Wr()), o;
	}
	function Au() {
		for (; Ll !== null;) Nu(Ll);
	}
	function ju(e, t) {
		var n = Fl;
		Fl |= 2;
		var r = Eu(), a = Du();
		Il !== e || Rl !== t ? (ru = null, nu = K() + 500, Cu(e, t)) : Hl = Re(e, t);
		a: do
			try {
				if (zl !== 0 && Ll !== null) {
					t = Ll;
					var o = Bl;
					b: switch (zl) {
						case 1:
							zl = 0, Bl = null, Fu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (_a(o)) {
								zl = 0, Bl = null, Pu(t);
								break;
							}
							t = function() {
								zl !== 2 && zl !== 9 || Il !== e || (zl = 7), ad(e);
							}, o.then(t, t);
							break a;
						case 3:
							zl = 7;
							break a;
						case 4:
							zl = 5;
							break a;
						case 7:
							_a(o) ? (zl = 0, Bl = null, Pu(t)) : (zl = 0, Bl = null, Fu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Ll.tag) {
								case 26: s = Ll.memoizedState;
								case 5:
								case 27:
									var c = Ll;
									if (s ? Wf(s) : c.stateNode.complete) {
										zl = 0, Bl = null;
										var l = c.sibling;
										if (l !== null) Ll = l;
										else {
											var u = c.return;
											u === null ? Ll = null : (Ll = u, Iu(u));
										}
										break b;
									}
							}
							zl = 0, Bl = null, Fu(e, t, o, 5);
							break;
						case 6:
							zl = 0, Bl = null, Fu(e, t, o, 6);
							break;
						case 8:
							Su(), Gl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Mu();
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return Ri = Li = null, I.H = r, I.A = a, Fl = n, Ll === null ? (Il = null, Rl = 0, Wr(), Gl) : 0;
	}
	function Mu() {
		for (; Ll !== null && !ge();) Nu(Ll);
	}
	function Nu(e) {
		var t = Ec(e.alternate, e, Wl);
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : Ll = t;
	}
	function Pu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = uc(n, t, t.pendingProps, t.type, void 0, Rl);
				break;
			case 11:
				t = uc(n, t, t.pendingProps, t.type.render, t.ref, Rl);
				break;
			case 5: So(t);
			default: Fc(n, t), t = Ll = ti(t, Wl), t = Ec(n, t, Wl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : Ll = t;
	}
	function Fu(e, t, n, r) {
		Ri = Li = null, So(t), Ca = null, wa = 0;
		var i = t.return;
		try {
			if (Ys(e, i, t, n, Rl)) {
				Gl = 1, Ws(e, ci(n, e.current)), Ll = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Ll = i, t;
			Gl = 1, Ws(e, ci(n, e.current)), Ll = null;
			return;
		}
		t.flags & 32768 ? (Ti || r === 1 ? e = !0 : Hl || Rl & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ja.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Lu(t, e)) : Iu(t);
	}
	function Iu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Lu(t, Vl);
				return;
			}
			e = t.return;
			var n = Nc(t.alternate, t, Wl);
			if (n !== null) {
				Ll = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Ll = t;
				return;
			}
			Ll = t = e;
		} while (t !== null);
		Gl === 0 && (Gl = 5);
	}
	function Lu(e, t) {
		do {
			var n = Pc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Ll = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Ll = e;
				return;
			}
			Ll = e = n;
		} while (e !== null);
		Gl = 6, Ll = null;
	}
	function Ru(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Uu();
		while (au !== 0);
		if (Fl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Ur, Ue(e, n, o, s, c, l), e === Il && (Ll = Il = null, Rl = 0), su = t, ou = e, cu = n, lu = o, uu = a, du = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Qu(xe, function() {
				return Wu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = I.T, I.T = null, a = L.p, L.p = 2, s = Fl, Fl |= 4;
				try {
					el(e, t, n);
				} finally {
					Fl = s, L.p = a, I.T = r;
				}
			}
			au = 1, zu(), Bu(), Vu();
		}
	}
	function zu() {
		if (au === 1) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = I.T, I.T = null;
				var r = L.p;
				L.p = 2;
				var i = Fl;
				Fl |= 4;
				try {
					pl(t, e);
					var a = Hd, o = _r(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && gr(s.ownerDocument.documentElement, s)) {
						if (c !== null && vr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = hr(s, h), v = hr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Vd, Hd = Vd = null;
				} finally {
					Fl = i, L.p = r, I.T = n;
				}
			}
			e.current = t, au = 2;
		}
	}
	function Bu() {
		if (au === 2) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = I.T, I.T = null;
				var r = L.p;
				L.p = 2;
				var i = Fl;
				Fl |= 4;
				try {
					tl(e, t.alternate, t);
				} finally {
					Fl = i, L.p = r, I.T = n;
				}
			}
			au = 3;
		}
	}
	function Vu() {
		if (au === 4 || au === 3) {
			au = 0, _e();
			var e = ou, t = su, n = cu, r = du;
			t.subtreeFlags & 10256 || t.flags & 10256 ? au = 5 : (au = 0, su = ou = null, Hu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (iu = null), Je(n), t = t.stateNode, De && typeof De.onCommitFiberRoot == "function") try {
				De.onCommitFiberRoot(Ee, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = I.T, i = L.p, L.p = 2, I.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					I.T = t, L.p = i;
				}
			}
			cu & 3 && Uu(), ad(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === pu ? fu++ : (fu = 0, pu = e) : fu = 0, od(0, !1);
		}
	}
	function Hu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ea(t)));
	}
	function Uu() {
		return zu(), Bu(), Vu(), Wu();
	}
	function Wu() {
		if (au !== 5) return !1;
		var e = ou, t = lu;
		lu = 0;
		var n = Je(cu), r = I.T, a = L.p;
		try {
			L.p = 32 > n ? 32 : n, I.T = null, n = uu, uu = null;
			var o = ou, s = cu;
			if (au = 0, su = ou = null, cu = 0, Fl & 6) throw Error(i(331));
			var c = Fl;
			if (Fl |= 4, Al(o.current), Sl(o, o.current, s, n), Fl = c, od(0, !1), De && typeof De.onPostCommitFiberRoot == "function") try {
				De.onPostCommitFiberRoot(Ee, o);
			} catch {}
			return !0;
		} finally {
			L.p = a, I.T = r, Hu(e, t);
		}
	}
	function Gu(e, t, n) {
		t = ci(n, t), t = Ks(e.stateNode, t, 2), e = Fa(e, t, 2), e !== null && (He(e, 2), ad(e));
	}
	function Ku(e, t, n) {
		if (e.tag === 3) Gu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Gu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (iu === null || !iu.has(r))) {
					e = ci(n, e), n = qs(2), r = Fa(t, n, 2), r !== null && (Js(n, r, t, e), He(r, 2), ad(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function qu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Pl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Ul = !0, i.add(n), e = Ju.bind(null, e, t, n), t.then(e, e));
	}
	function Ju(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Il === e && (Rl & n) === n && (Gl === 4 || Gl === 3 && (Rl & 62914560) === Rl && 300 > K() - eu ? !(Fl & 2) && Cu(e, 0) : Jl |= n, Xl === Rl && (Xl = 0)), ad(e);
	}
	function Yu(e, t) {
		t === 0 && (t = Be()), e = qr(e, t), e !== null && (He(e, t), ad(e));
	}
	function Xu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Yu(e, n);
	}
	function Zu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Yu(e, n);
	}
	function Qu(e, t) {
		return me(e, t);
	}
	var $u = null, ed = null, td = !1, nd = !1, rd = !1, id = 0;
	function ad(e) {
		e !== ed && e.next === null && (ed === null ? $u = ed = e : ed = ed.next = e), nd = !0, td || (td = !0, fd());
	}
	function od(e, t) {
		if (!rd && nd) {
			rd = !0;
			do
				for (var n = !1, r = $u; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - ke(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, dd(r, a));
					} else a = Rl, a = Le(r, r === Il ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Re(r, a) || (n = !0, dd(r, a));
					r = r.next;
				}
			while (n);
			rd = !1;
		}
	}
	function sd() {
		cd();
	}
	function cd() {
		nd = td = !1;
		var e = 0;
		id !== 0 && Jd() && (e = id);
		for (var t = K(), n = null, r = $u; r !== null;) {
			var i = r.next, a = ld(r, t);
			a === 0 ? (r.next = null, n === null ? $u = i : n.next = i, i === null && (ed = n)) : (n = r, (e !== 0 || a & 3) && (nd = !0)), r = i;
		}
		au !== 0 && au !== 5 || od(e, !1), id !== 0 && (id = 0);
	}
	function ld(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ke(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ze(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Il, n = Rl, n = Le(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (zl === 2 || zl === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && he(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Re(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && he(r), Je(n)) {
				case 2:
				case 8:
					n = be;
					break;
				case 32:
					n = xe;
					break;
				case 268435456:
					n = Ce;
					break;
				default: n = xe;
			}
			return r = ud.bind(null, e), n = me(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && he(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function ud(e, t) {
		if (au !== 0 && au !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Uu() && e.callbackNode !== n) return null;
		var r = Rl;
		return r = Le(e, e === Il ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (_u(e, r, t), ld(e, K()), e.callbackNode != null && e.callbackNode === n ? ud.bind(null, e) : null);
	}
	function dd(e, t) {
		if (Uu()) return null;
		_u(e, t, !0);
	}
	function fd() {
		Qd(function() {
			Fl & 6 ? me(ye, sd) : cd();
		});
	}
	function pd() {
		if (id === 0) {
			var e = ra;
			e === 0 && (e = Ne, Ne <<= 1, !(Ne & 261888) && (Ne = 256)), id = e;
		}
		return id;
	}
	function md(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ut("" + e);
	}
	function hd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function gd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = md((i[Qe] || null).action), o = r.submitter;
			o && (t = (t = o[Qe] || null) ? md(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new dn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (id !== 0) {
								var e = o ? hd(i, o) : new FormData(i);
								vs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? hd(i, o) : new FormData(i), vs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var _d = 0; _d < Rr.length; _d++) {
		var vd = Rr[_d];
		zr(vd.toLowerCase(), "on" + (vd[0].toUpperCase() + vd.slice(1)));
	}
	zr(Ar, "onAnimationEnd"), zr(jr, "onAnimationIteration"), zr(Mr, "onAnimationStart"), zr("dblclick", "onDoubleClick"), zr("focusin", "onFocus"), zr("focusout", "onBlur"), zr(Nr, "onTransitionRun"), zr(Pr, "onTransitionStart"), zr(Fr, "onTransitionCancel"), zr(Ir, "onTransitionEnd"), mt("onMouseEnter", ["mouseout", "mouseover"]), mt("onMouseLeave", ["mouseout", "mouseover"]), mt("onPointerEnter", ["pointerout", "pointerover"]), mt("onPointerLeave", ["pointerout", "pointerover"]), pt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), pt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), pt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), pt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), pt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), pt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var yd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yd));
	function xd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Br(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Br(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function X(e, t) {
		var n = t[et];
		n === void 0 && (n = t[et] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Td(t, e, 2, !1), n.add(r));
	}
	function Sd(e, t, n) {
		var r = 0;
		t && (r |= 4), Td(n, e, r, t);
	}
	var Cd = "_reactListening" + Math.random().toString(36).slice(2);
	function wd(e) {
		if (!e[Cd]) {
			e[Cd] = !0, dt.forEach(function(t) {
				t !== "selectionchange" && (bd.has(t) || Sd(t, !1, e), Sd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Cd] || (t[Cd] = !0, Sd("selectionchange", !1, t));
		}
	}
	function Td(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !$t || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Ed(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = ot(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Zt(function() {
			var r = a, i = Kt(n), s = [];
			a: {
				var c = Lr.get(e);
				if (c !== void 0) {
					var l = dn, u = e;
					switch (e) {
						case "keypress": if (on(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = kn;
							break;
						case "focusin":
							u = "focus", l = bn;
							break;
						case "focusout":
							u = "blur", l = bn;
							break;
						case "beforeblur":
						case "afterblur":
							l = bn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = vn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = yn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = jn;
							break;
						case Ar:
						case jr:
						case Mr:
							l = xn;
							break;
						case Ir:
							l = Mn;
							break;
						case "scroll":
						case "scrollend":
							l = pn;
							break;
						case "wheel":
							l = Nn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Sn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = An;
							break;
						case "toggle":
						case "beforetoggle": l = Pn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Qt(m, p), g != null && d.push(Dd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Gt && (u = n.relatedTarget || n.fromElement) && (ot(u) || u[$e])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? ot(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = vn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = An, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : ct(l), h = u == null ? c : ct(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, ot(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = kd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Ad(s, c, l, d, !1), u !== null && f !== null && Ad(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? ct(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = er;
					else if (Jn(c)) if (tr) v = ur;
					else {
						v = cr;
						var y = sr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Bt(r.elementType) && (v = er) : v = lr;
					if (v &&= v(e, r)) {
						Yn(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Mt(c, "number", c.value);
				}
				switch (y = r ? ct(r) : window, e) {
					case "focusin":
						(Jn(y) || y.contentEditable === "true") && (br = y, xr = r, Sr = null);
						break;
					case "focusout":
						Sr = xr = br = null;
						break;
					case "mousedown":
						Cr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Cr = !1, wr(s, n, i);
						break;
					case "selectionchange": if (yr) break;
					case "keydown":
					case "keyup": wr(s, n, i);
				}
				var b;
				if (In) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Wn ? Hn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (zn && n.locale !== "ko" && (Wn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Wn && (b = an()) : (tn = i, nn = "value" in tn ? tn.value : tn.textContent, Wn = !0)), y = Od(r, x), 0 < y.length && (x = new Cn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Un(n), b !== null && (x.data = b)))), (b = Rn ? Gn(e, n) : Kn(e, n)) && (x = Od(r, "onBeforeInput"), 0 < x.length && (y = new Cn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), gd(s, e, r, n, i);
			}
			xd(s, t);
		});
	}
	function Dd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Od(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Qt(e, n), i != null && r.unshift(Dd(e, i, a)), i = Qt(e, t), i != null && r.push(Dd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function kd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Ad(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Qt(n, a), l != null && o.unshift(Dd(n, l, c))) : i || (l = Qt(n, a), l != null && o.push(Dd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var jd = /\r\n?/g, Md = /\u0000|\uFFFD/g;
	function Nd(e) {
		return (typeof e == "string" ? e : "" + e).replace(jd, "\n").replace(Md, "");
	}
	function Pd(e, t) {
		return t = Nd(t), Nd(e) === t;
	}
	function Fd(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || It(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && It(e, "" + r);
				break;
			case "className":
				bt(e, "class", r);
				break;
			case "tabIndex":
				bt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				bt(e, n, r);
				break;
			case "style":
				zt(e, r, o);
				break;
			case "data": if (t !== "object") {
				bt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ut("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Fd(e, t, "name", a.name, a, null), Fd(e, t, "formEncType", a.formEncType, a, null), Fd(e, t, "formMethod", a.formMethod, a, null), Fd(e, t, "formTarget", a.formTarget, a, null)) : (Fd(e, t, "encType", a.encType, a, null), Fd(e, t, "method", a.method, a, null), Fd(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ut("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Wt);
				break;
			case "onScroll":
				r != null && X("scroll", e);
				break;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Ut("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				X("beforetoggle", e), X("toggle", e), yt(e, "popover", r);
				break;
			case "xlinkActuate":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				xt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				xt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				xt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				xt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				yt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Vt.get(n) || n, yt(e, n, r));
		}
	}
	function Id(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				zt(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? It(e, r) : (typeof r == "number" || typeof r == "bigint") && It(e, "" + r);
				break;
			case "onScroll":
				r != null && X("scroll", e);
				break;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Wt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!ft.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[Qe] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : yt(e, n, r);
			}
		}
	}
	function Ld(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				X("error", e), X("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Fd(e, t, o, s, n, null);
					}
				}
				a && Fd(e, t, "srcSet", n.srcSet, n, null), r && Fd(e, t, "src", n.src, n, null);
				return;
			case "input":
				X("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Fd(e, t, r, d, n, null);
					}
				}
				jt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in X("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Fd(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Nt(e, !!r, n, !0) : Nt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in X("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Fd(e, t, s, c, n, null);
				}
				Ft(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Fd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				X("beforetoggle", e), X("toggle", e), X("cancel", e), X("close", e);
				break;
			case "iframe":
			case "object":
				X("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < yd.length; r++) X(yd[r], e);
				break;
			case "image":
				X("error", e), X("load", e);
				break;
			case "details":
				X("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": X("error", e), X("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Fd(e, t, u, r, n, null);
				}
				return;
			default: if (Bt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Id(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Fd(e, t, c, r, n, null));
	}
	function Rd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Fd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Fd(e, t, p, m, r, f);
					}
				}
				At(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Fd(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Fd(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Nt(e, !!n, n ? [] : "", !1) : Nt(e, !!n, t, !0)) : Nt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Fd(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Fd(e, t, s, a, r, o);
				}
				Pt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Fd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Fd(e, t, l, p, r, m);
				}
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Fd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Fd(e, t, u, p, r, m);
				}
				return;
			default: if (Bt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Id(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Id(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Fd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Fd(e, t, f, p, r, m);
	}
	function zd(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Bd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && zd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && zd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Vd = null, Hd = null;
	function Ud(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Wd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Gd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Kd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var qd = null;
	function Jd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === qd ? !1 : (qd = e, !0) : (qd = null, !1);
	}
	var Yd = typeof setTimeout == "function" ? setTimeout : void 0, Xd = typeof clearTimeout == "function" ? clearTimeout : void 0, Zd = typeof Promise == "function" ? Promise : void 0, Qd = typeof queueMicrotask == "function" ? queueMicrotask : Zd === void 0 ? Yd : function(e) {
		return Zd.resolve(null).then(e).catch($d);
	};
	function $d(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function ef(e) {
		return e === "head";
	}
	function tf(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") hf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, hf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[it] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && hf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function nf(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function rf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					rf(n), at(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function af(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[it]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = df(e.nextSibling), e === null) break;
		}
		return null;
	}
	function of(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function sf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function cf(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function lf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function uf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function df(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var Z = null;
	function ff(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return df(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function pf(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function mf(e, t, n) {
		switch (t = Ud(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function hf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		at(e);
	}
	var gf = /* @__PURE__ */ new Map(), _f = /* @__PURE__ */ new Set();
	function vf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var yf = L.d;
	L.d = {
		f: bf,
		r: xf,
		D: Cf,
		C: wf,
		L: Tf,
		m: Ef,
		X: Of,
		S: Df,
		M: kf
	};
	function bf() {
		var e = yf.f(), t = xu();
		return e || t;
	}
	function xf(e) {
		var t = st(e);
		t !== null && t.tag === 5 && t.type === "form" ? bs(t) : yf.r(e);
	}
	var Sf = typeof document > "u" ? null : document;
	function Q(e, t, n) {
		var r = Sf;
		if (r && typeof t == "string" && t) {
			var i = kt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), _f.has(i) || (_f.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Ld(t, "link", e), ut(t), r.head.appendChild(t)));
		}
	}
	function Cf(e) {
		yf.D(e), Q("dns-prefetch", e, null);
	}
	function wf(e, t) {
		yf.C(e, t), Q("preconnect", e, t);
	}
	function Tf(e, t, n) {
		yf.L(e, t, n);
		var r = Sf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + kt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + kt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + kt(n.imageSizes) + "\"]")) : i += "[href=\"" + kt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			gf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), gf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Ld(t, "link", e), ut(t), r.head.appendChild(t)));
		}
	}
	function Ef(e, t) {
		yf.m(e, t);
		var n = Sf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + kt(r) + "\"][href=\"" + kt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!gf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), gf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Ld(r, "link", e), ut(r), n.head.appendChild(r);
			}
		}
	}
	function Df(e, t, n) {
		yf.S(e, t, n);
		var r = Sf;
		if (r && e) {
			var i = lt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = gf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					ut(c), Ld(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Of(e, t) {
		yf.X(e, t);
		var n = Sf;
		if (n && e) {
			var r = lt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = gf.get(i)) && zf(e, t), a = n.createElement("script"), ut(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t) {
		yf.M(e, t);
		var n = Sf;
		if (n && e) {
			var r = lt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = gf.get(i)) && zf(e, t), a = n.createElement("script"), ut(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function $(e, t, n, r) {
		var a = (a = ne.current) ? vf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = lt(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = lt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), gf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, gf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = lt(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + kt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Ld(t, "link", n), ut(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + kt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + kt(n.href) + "\"]");
				if (r) return t.instance = r, ut(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), ut(r), Ld(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, ut(o), o;
				r = Mf(n), (a = gf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), ut(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Ld(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, ut(a), a) : (r = n, (a = gf.get(o)) && (r = h({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), ut(a), Ld(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[it] || a[Ze] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, ut(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = gf.get(i)) && Rf(r, i), a = a.createElement("link"), ut(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Ld(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Bd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: ee,
		_currentValue2: ee,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ve(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ve(0), this.hiddenUpdates = Ve(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Qr(3, null, null, t), e.current = a, a.stateNode = e, t = $i(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ma(a), e;
	}
	function tp(e) {
		return e ? (e = Xr, e) : Xr;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Pa(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Fa(e, r, t), n !== null && (gu(n, e, t), Ia(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = qr(e, 67108864);
			t !== null && gu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = mu();
			t = qe(t);
			var n = qr(e, t);
			n !== null && gu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = I.T;
		I.T = null;
		var a = L.p;
		try {
			L.p = 2, up(e, t, n, r);
		} finally {
			L.p = a, I.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = I.T;
		I.T = null;
		var a = L.p;
		try {
			L.p = 8, up(e, t, n, r);
		} finally {
			L.p = a, I.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) Ed(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = st(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ie(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ke(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									ad(a), !(Fl & 6) && (nu = K() + 500, od(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = qr(a, 2), s !== null && gu(s, a, 2), xu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Ed(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Ed(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Kt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = ot(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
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
			case "selectstart": return 2;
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
			case "pointerleave": return 8;
			case "message": switch (ve()) {
				case ye: return 2;
				case be: return 8;
				case xe:
				case Se: return 32;
				case Ce: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = st(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = ot(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, Ye(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, Ye(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Gt = r, n.target.dispatchEvent(r), Gt = null;
			} else return t = st(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = st(n);
				a !== null && (e.splice(t, 3), t -= 3, vs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Qe] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Qe] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, mu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), xu(), t[$e] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = q();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.6") throw Error(i(527, Lp, "19.2.6"));
	L.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: I,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ee = zp.inject(Rp), De = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Vs, s = Hs, c = Us;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[$e] = t.current, wd(e), new Fp(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ o(((e) => {
	var t = u(), n = m();
	function r(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var i = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), l = Symbol.for("react.consumer"), d = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), h = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), v = Symbol.for("react.scope"), y = Symbol.for("react.activity"), b = Symbol.for("react.legacy_hidden"), x = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
	function w(e) {
		return typeof e != "object" || !e ? null : (e = C && e[C] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var T = Array.isArray;
	function E(e, t) {
		var n = e.length & 3, r = e.length - n, i = t;
		for (t = 0; t < r;) {
			var a = e.charCodeAt(t) & 255 | (e.charCodeAt(++t) & 255) << 8 | (e.charCodeAt(++t) & 255) << 16 | (e.charCodeAt(++t) & 255) << 24;
			++t, a = 3432918353 * (a & 65535) + ((3432918353 * (a >>> 16) & 65535) << 16) & 4294967295, a = a << 15 | a >>> 17, a = 461845907 * (a & 65535) + ((461845907 * (a >>> 16) & 65535) << 16) & 4294967295, i ^= a, i = i << 13 | i >>> 19, i = 5 * (i & 65535) + ((5 * (i >>> 16) & 65535) << 16) & 4294967295, i = (i & 65535) + 27492 + (((i >>> 16) + 58964 & 65535) << 16);
		}
		switch (a = 0, n) {
			case 3: a ^= (e.charCodeAt(t + 2) & 255) << 16;
			case 2: a ^= (e.charCodeAt(t + 1) & 255) << 8;
			case 1: a ^= e.charCodeAt(t) & 255, a = 3432918353 * (a & 65535) + ((3432918353 * (a >>> 16) & 65535) << 16) & 4294967295, a = a << 15 | a >>> 17, i ^= 461845907 * (a & 65535) + ((461845907 * (a >>> 16) & 65535) << 16) & 4294967295;
		}
		return i ^= e.length, i ^= i >>> 16, i = 2246822507 * (i & 65535) + ((2246822507 * (i >>> 16) & 65535) << 16) & 4294967295, i ^= i >>> 13, i = 3266489909 * (i & 65535) + ((3266489909 * (i >>> 16) & 65535) << 16) & 4294967295, (i ^ i >>> 16) >>> 0;
	}
	var D = Object.assign, O = Object.prototype.hasOwnProperty, k = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), A = {}, j = {};
	function M(e) {
		return O.call(j, e) ? !0 : O.call(A, e) ? !1 : k.test(e) ? j[e] = !0 : (A[e] = !0, !1);
	}
	var N = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), P = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), F = /["'&<>]/;
	function I(e) {
		if (typeof e == "boolean" || typeof e == "number" || typeof e == "bigint") return "" + e;
		e = "" + e;
		var t = F.exec(e);
		if (t) {
			var n = "", r, i = 0;
			for (r = t.index; r < e.length; r++) {
				switch (e.charCodeAt(r)) {
					case 34:
						t = "&quot;";
						break;
					case 38:
						t = "&amp;";
						break;
					case 39:
						t = "&#x27;";
						break;
					case 60:
						t = "&lt;";
						break;
					case 62:
						t = "&gt;";
						break;
					default: continue;
				}
				i !== r && (n += e.slice(i, r)), i = r + 1, n += t;
			}
			e = i === r ? n : n + e.slice(i, r);
		}
		return e;
	}
	var L = /([A-Z])/g, ee = /^ms-/, R = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function z(e) {
		return R.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	var B = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, U = V.d;
	V.d = {
		f: U.f,
		r: U.r,
		D: it,
		C: at,
		L: ot,
		m: st,
		X: lt,
		S: ct,
		M: ut
	};
	var te = [], ne = null, re = /(<\/|<)(s)(cript)/gi;
	function ie(e, t, n, r) {
		return "" + t + (n === "s" ? "\\u0073" : "\\u0053") + r;
	}
	function ae(e, t, n, r, i) {
		return {
			idPrefix: e === void 0 ? "" : e,
			nextFormID: 0,
			streamingFormat: 0,
			bootstrapScriptContent: n,
			bootstrapScripts: r,
			bootstrapModules: i,
			instructions: 0,
			hasBody: !1,
			hasHtml: !1,
			unknownResources: {},
			dnsResources: {},
			connectResources: {
				default: {},
				anonymous: {},
				credentials: {}
			},
			imageResources: {},
			styleResources: {},
			scriptResources: {},
			moduleUnknownResources: {},
			moduleScriptResources: {}
		};
	}
	function W(e, t, n, r) {
		return {
			insertionMode: e,
			selectedValue: t,
			tagScope: n,
			viewTransition: r
		};
	}
	function oe(e, t, n) {
		var r = e.tagScope & -25;
		switch (t) {
			case "noscript": return W(2, null, r | 1, null);
			case "select": return W(2, n.value == null ? n.defaultValue : n.value, r, null);
			case "svg": return W(4, null, r, null);
			case "picture": return W(2, null, r | 2, null);
			case "math": return W(5, null, r, null);
			case "foreignObject": return W(2, null, r, null);
			case "table": return W(6, null, r, null);
			case "thead":
			case "tbody":
			case "tfoot": return W(7, null, r, null);
			case "colgroup": return W(9, null, r, null);
			case "tr": return W(8, null, r, null);
			case "head":
				if (2 > e.insertionMode) return W(3, null, r, null);
				break;
			case "html": if (e.insertionMode === 0) return W(1, null, r, null);
		}
		return 6 <= e.insertionMode || 2 > e.insertionMode ? W(2, null, r, null) : e.tagScope === r ? e : W(e.insertionMode, e.selectedValue, r, null);
	}
	function G(e) {
		return e === null ? null : {
			update: e.update,
			enter: "none",
			exit: "none",
			share: e.update,
			name: e.autoName,
			autoName: e.autoName,
			nameIdx: 0
		};
	}
	function se(e, t) {
		return t.tagScope & 32 && (e.instructions |= 128), W(t.insertionMode, t.selectedValue, t.tagScope | 12, G(t.viewTransition));
	}
	function ce(e, t) {
		e = G(t.viewTransition);
		var n = t.tagScope | 16;
		return e !== null && e.share !== "none" && (n |= 64), W(t.insertionMode, t.selectedValue, n, e);
	}
	var le = /* @__PURE__ */ new Map();
	function ue(e, t) {
		if (typeof t != "object") throw Error(r(62));
		var n = !0, i;
		for (i in t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null && typeof a != "boolean" && a !== "") {
				if (i.indexOf("--") === 0) {
					var o = I(i);
					a = I(("" + a).trim());
				} else o = le.get(i), o === void 0 && (o = I(i.replace(L, "-$1").toLowerCase().replace(ee, "-ms-")), le.set(i, o)), a = typeof a == "number" ? a === 0 || N.has(i) ? "" + a : a + "px" : I(("" + a).trim());
				n ? (n = !1, e.push(" style=\"", o, ":", a)) : e.push(";", o, ":", a);
			}
		}
		n || e.push("\"");
	}
	function de(e, t, n) {
		n && typeof n != "function" && typeof n != "symbol" && e.push(" ", t, "=\"\"");
	}
	function fe(e, t, n) {
		typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && e.push(" ", t, "=\"", I(n), "\"");
	}
	var pe = I("javascript:throw new Error('React form unexpectedly submitted.')");
	function me(e, t) {
		this.push("<input type=\"hidden\""), he(e), fe(this, "name", t), fe(this, "value", e), this.push("/>");
	}
	function he(e) {
		if (typeof e != "string") throw Error(r(480));
	}
	function ge(e, t) {
		if (typeof t.$$FORM_ACTION == "function") {
			var n = e.nextFormID++;
			e = e.idPrefix + n;
			try {
				var r = t.$$FORM_ACTION(e);
				return r && r.data?.forEach(he), r;
			} catch (e) {
				if (typeof e == "object" && e && typeof e.then == "function") throw e;
			}
		}
		return null;
	}
	function _e(e, t, n, r, i, a, o, s) {
		var c = null;
		if (typeof r == "function") {
			var l = ge(t, r);
			l === null ? (e.push(" ", "formAction", "=\"", pe, "\""), o = a = i = r = s = null, be(t, n)) : (s = l.name, r = l.action || "", i = l.encType, a = l.method, o = l.target, c = l.data);
		}
		return s != null && K(e, "name", s), r != null && K(e, "formAction", r), i != null && K(e, "formEncType", i), a != null && K(e, "formMethod", a), o != null && K(e, "formTarget", o), c;
	}
	function K(e, t, n) {
		switch (t) {
			case "className":
				fe(e, "class", n);
				break;
			case "tabIndex":
				fe(e, "tabindex", n);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				fe(e, t, n);
				break;
			case "style":
				ue(e, n);
				break;
			case "src":
			case "href": if (n === "") break;
			case "action":
			case "formAction":
				if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") break;
				n = z("" + n), e.push(" ", t, "=\"", I(n), "\"");
				break;
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "ref": break;
			case "autoFocus":
			case "multiple":
			case "muted":
				de(e, t.toLowerCase(), n);
				break;
			case "xlinkHref":
				if (typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") break;
				n = z("" + n), e.push(" ", "xlink:href", "=\"", I(n), "\"");
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				typeof n != "function" && typeof n != "symbol" && e.push(" ", t, "=\"", I(n), "\"");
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
				n && typeof n != "function" && typeof n != "symbol" && e.push(" ", t, "=\"\"");
				break;
			case "capture":
			case "download":
				!0 === n ? e.push(" ", t, "=\"\"") : !1 !== n && typeof n != "function" && typeof n != "symbol" && e.push(" ", t, "=\"", I(n), "\"");
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n && e.push(" ", t, "=\"", I(n), "\"");
				break;
			case "rowSpan":
			case "start":
				typeof n == "function" || typeof n == "symbol" || isNaN(n) || e.push(" ", t, "=\"", I(n), "\"");
				break;
			case "xlinkActuate":
				fe(e, "xlink:actuate", n);
				break;
			case "xlinkArcrole":
				fe(e, "xlink:arcrole", n);
				break;
			case "xlinkRole":
				fe(e, "xlink:role", n);
				break;
			case "xlinkShow":
				fe(e, "xlink:show", n);
				break;
			case "xlinkTitle":
				fe(e, "xlink:title", n);
				break;
			case "xlinkType":
				fe(e, "xlink:type", n);
				break;
			case "xmlBase":
				fe(e, "xml:base", n);
				break;
			case "xmlLang":
				fe(e, "xml:lang", n);
				break;
			case "xmlSpace":
				fe(e, "xml:space", n);
				break;
			default: if ((!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = P.get(t) || t, M(t))) {
				switch (typeof n) {
					case "function":
					case "symbol": return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") return;
				}
				e.push(" ", t, "=\"", I(n), "\"");
			}
		}
	}
	function ve(e, t, n) {
		if (t != null) {
			if (n != null) throw Error(r(60));
			if (typeof t != "object" || !("__html" in t)) throw Error(r(61));
			t = t.__html, t != null && e.push("" + t);
		}
	}
	function ye(e) {
		var n = "";
		return t.Children.forEach(e, function(e) {
			e != null && (n += e);
		}), n;
	}
	function be(e, t) {
		if (!(e.instructions & 16)) {
			e.instructions |= 16;
			var n = t.preamble, r = t.bootstrapChunks;
			(n.htmlChunks || n.headChunks) && r.length === 0 ? (r.push(t.startInlineScript), et(r, e), r.push(">", "addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var c=a.target,d=a.submitter,e=c.action,b=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(e=f,b=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===e&&(a.preventDefault(),b?(a=document.createElement(\"input\"),a.name=b.name,a.value=b.value,b.parentNode.insertBefore(a,b),b=new FormData(c),a.parentNode.removeChild(a)):b=new FormData(c),a=c.ownerDocument||c,(a.$$reactFormReplay=a.$$reactFormReplay||[]).push(c,d,b))}});", "<\/script>")) : r.unshift(t.startInlineScript, ">", "addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var c=a.target,d=a.submitter,e=c.action,b=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(e=f,b=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===e&&(a.preventDefault(),b?(a=document.createElement(\"input\"),a.name=b.name,a.value=b.value,b.parentNode.insertBefore(a,b),b=new FormData(c),a.parentNode.removeChild(a)):b=new FormData(c),a=c.ownerDocument||c,(a.$$reactFormReplay=a.$$reactFormReplay||[]).push(c,d,b))}});", "<\/script>");
		}
	}
	function xe(e, t) {
		for (var n in e.push(je("link")), t) if (O.call(t, n)) {
			var i = t[n];
			if (i != null) switch (n) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(r(399, "link"));
				default: K(e, n, i);
			}
		}
		return e.push("/>"), null;
	}
	var Se = /(<\/|<)(s)(tyle)/gi;
	function Ce(e, t, n, r) {
		return "" + t + (n === "s" ? "\\73 " : "\\53 ") + r;
	}
	function we(e, t, n) {
		for (var i in e.push(je(n)), t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(r(399, n));
				default: K(e, i, a);
			}
		}
		return e.push("/>"), null;
	}
	function Te(e, t) {
		e.push(je("title"));
		var n = null, r = null, i;
		for (i in t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: K(e, i, a);
			}
		}
		return e.push(">"), t = Array.isArray(n) ? 2 > n.length ? n[0] : null : n, typeof t != "function" && typeof t != "symbol" && t != null && e.push(I("" + t)), ve(e, r, n), e.push(Pe("title")), null;
	}
	function Ee(e, t) {
		e.push(je("script"));
		var n = null, r = null, i;
		for (i in t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: K(e, i, a);
			}
		}
		return e.push(">"), ve(e, r, n), typeof n == "string" && e.push(("" + n).replace(re, ie)), e.push(Pe("script")), null;
	}
	function De(e, t, n) {
		e.push(je(n));
		var r = n = null, i;
		for (i in t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: K(e, i, a);
			}
		}
		return e.push(">"), ve(e, r, n), n;
	}
	function Oe(e, t, n) {
		e.push(je(n));
		var r = n = null, i;
		for (i in t) if (O.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: K(e, i, a);
			}
		}
		return e.push(">"), ve(e, r, n), typeof n == "string" ? (e.push(I(n)), null) : n;
	}
	var ke = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Ae = /* @__PURE__ */ new Map();
	function je(e) {
		var t = Ae.get(e);
		if (t === void 0) {
			if (!ke.test(e)) throw Error(r(65, e));
			t = "<" + e, Ae.set(e, t);
		}
		return t;
	}
	function Me(e, t, n, i, a, o, s, c, l) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path": break;
			case "a":
				e.push(je("a"));
				var u = null, d = null, f;
				for (f in n) if (O.call(n, f)) {
					var p = n[f];
					if (p != null) switch (f) {
						case "children":
							u = p;
							break;
						case "dangerouslySetInnerHTML":
							d = p;
							break;
						case "href":
							p === "" ? fe(e, "href", "") : K(e, f, p);
							break;
						default: K(e, f, p);
					}
				}
				if (e.push(">"), ve(e, d, u), typeof u == "string") {
					e.push(I(u));
					var m = null;
				} else m = u;
				return m;
			case "g":
			case "p":
			case "li": break;
			case "select":
				e.push(je("select"));
				var h = null, g = null, _;
				for (_ in n) if (O.call(n, _)) {
					var v = n[_];
					if (v != null) switch (_) {
						case "children":
							h = v;
							break;
						case "dangerouslySetInnerHTML":
							g = v;
							break;
						case "defaultValue":
						case "value": break;
						default: K(e, _, v);
					}
				}
				return e.push(">"), ve(e, g, h), h;
			case "option":
				var y = c.selectedValue;
				e.push(je("option"));
				var b = null, x = null, S = null, C = null, w;
				for (w in n) if (O.call(n, w)) {
					var E = n[w];
					if (E != null) switch (w) {
						case "children":
							b = E;
							break;
						case "selected":
							S = E;
							break;
						case "dangerouslySetInnerHTML":
							C = E;
							break;
						case "value": x = E;
						default: K(e, w, E);
					}
				}
				if (y != null) {
					var k = x === null ? ye(b) : "" + x;
					if (T(y)) {
						for (var A = 0; A < y.length; A++) if ("" + y[A] === k) {
							e.push(" selected=\"\"");
							break;
						}
					} else "" + y === k && e.push(" selected=\"\"");
				} else S && e.push(" selected=\"\"");
				return e.push(">"), ve(e, C, b), b;
			case "textarea":
				e.push(je("textarea"));
				var j = null, N = null, P = null, F;
				for (F in n) if (O.call(n, F)) {
					var L = n[F];
					if (L != null) switch (F) {
						case "children":
							P = L;
							break;
						case "value":
							j = L;
							break;
						case "defaultValue":
							N = L;
							break;
						case "dangerouslySetInnerHTML": throw Error(r(91));
						default: K(e, F, L);
					}
				}
				if (j === null && N !== null && (j = N), e.push(">"), P != null) {
					if (j != null) throw Error(r(92));
					if (T(P)) {
						if (1 < P.length) throw Error(r(93));
						j = "" + P[0];
					}
					j = "" + P;
				}
				return typeof j == "string" && j[0] === "\n" && e.push("\n"), j !== null && e.push(I("" + j)), null;
			case "input":
				e.push(je("input"));
				var ee = null, R = null, B = null, V = null, H = null, U = null, ne = null, re = null, ie = null, ae;
				for (ae in n) if (O.call(n, ae)) {
					var W = n[ae];
					if (W != null) switch (ae) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(r(399, "input"));
						case "name":
							ee = W;
							break;
						case "formAction":
							R = W;
							break;
						case "formEncType":
							B = W;
							break;
						case "formMethod":
							V = W;
							break;
						case "formTarget":
							H = W;
							break;
						case "defaultChecked":
							ie = W;
							break;
						case "defaultValue":
							ne = W;
							break;
						case "checked":
							re = W;
							break;
						case "value":
							U = W;
							break;
						default: K(e, ae, W);
					}
				}
				var oe = _e(e, i, a, R, B, V, H, ee);
				return re === null ? ie !== null && de(e, "checked", ie) : de(e, "checked", re), U === null ? ne !== null && K(e, "value", ne) : K(e, "value", U), e.push("/>"), oe?.forEach(me, e), null;
			case "button":
				e.push(je("button"));
				var G = null, se = null, ce = null, le = null, he = null, ke = null, Ae = null, Me;
				for (Me in n) if (O.call(n, Me)) {
					var Ne = n[Me];
					if (Ne != null) switch (Me) {
						case "children":
							G = Ne;
							break;
						case "dangerouslySetInnerHTML":
							se = Ne;
							break;
						case "name":
							ce = Ne;
							break;
						case "formAction":
							le = Ne;
							break;
						case "formEncType":
							he = Ne;
							break;
						case "formMethod":
							ke = Ne;
							break;
						case "formTarget":
							Ae = Ne;
							break;
						default: K(e, Me, Ne);
					}
				}
				var Fe = _e(e, i, a, le, he, ke, Ae, ce);
				if (e.push(">"), Fe?.forEach(me, e), ve(e, se, G), typeof G == "string") {
					e.push(I(G));
					var Ie = null;
				} else Ie = G;
				return Ie;
			case "form":
				e.push(je("form"));
				var Le = null, Re = null, ze = null, Be = null, Ve = null, He = null, Ue;
				for (Ue in n) if (O.call(n, Ue)) {
					var We = n[Ue];
					if (We != null) switch (Ue) {
						case "children":
							Le = We;
							break;
						case "dangerouslySetInnerHTML":
							Re = We;
							break;
						case "action":
							ze = We;
							break;
						case "encType":
							Be = We;
							break;
						case "method":
							Ve = We;
							break;
						case "target":
							He = We;
							break;
						default: K(e, Ue, We);
					}
				}
				var Ge = null, Ke = null;
				if (typeof ze == "function") {
					var qe = ge(i, ze);
					qe === null ? (e.push(" ", "action", "=\"", pe, "\""), He = Ve = Be = ze = null, be(i, a)) : (ze = qe.action || "", Be = qe.encType, Ve = qe.method, He = qe.target, Ge = qe.data, Ke = qe.name);
				}
				if (ze != null && K(e, "action", ze), Be != null && K(e, "encType", Be), Ve != null && K(e, "method", Ve), He != null && K(e, "target", He), e.push(">"), Ke !== null && (e.push("<input type=\"hidden\""), fe(e, "name", Ke), e.push("/>"), Ge?.forEach(me, e)), ve(e, Re, Le), typeof Le == "string") {
					e.push(I(Le));
					var Je = null;
				} else Je = Le;
				return Je;
			case "menuitem":
				for (var q in e.push(je("menuitem")), n) if (O.call(n, q)) {
					var Ye = n[q];
					if (Ye != null) switch (q) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(r(400));
						default: K(e, q, Ye);
					}
				}
				return e.push(">"), null;
			case "object":
				e.push(je("object"));
				var Xe = null, Ze = null, Qe;
				for (Qe in n) if (O.call(n, Qe)) {
					var $e = n[Qe];
					if ($e != null) switch (Qe) {
						case "children":
							Xe = $e;
							break;
						case "dangerouslySetInnerHTML":
							Ze = $e;
							break;
						case "data":
							var et = z("" + $e);
							if (et === "") break;
							e.push(" ", "data", "=\"", I(et), "\"");
							break;
						default: K(e, Qe, $e);
					}
				}
				if (e.push(">"), ve(e, Ze, Xe), typeof Xe == "string") {
					e.push(I(Xe));
					var tt = null;
				} else tt = Xe;
				return tt;
			case "title":
				var nt = c.tagScope & 1, rt = c.tagScope & 4;
				if (c.insertionMode === 4 || nt || n.itemProp != null) var it = Te(e, n);
				else rt ? it = null : (Te(a.hoistableChunks, n), it = void 0);
				return it;
			case "link":
				var at = c.tagScope & 1, ot = c.tagScope & 4, st = n.rel, ct = n.href, lt = n.precedence;
				if (c.insertionMode === 4 || at || n.itemProp != null || typeof st != "string" || typeof ct != "string" || ct === "") {
					xe(e, n);
					var ut = null;
				} else if (n.rel === "stylesheet") if (typeof lt != "string" || n.disabled != null || n.onLoad || n.onError) ut = xe(e, n);
				else {
					var pt = a.styles.get(lt), mt = i.styleResources.hasOwnProperty(ct) ? i.styleResources[ct] : void 0;
					if (mt !== null) {
						i.styleResources[ct] = null, pt || (pt = {
							precedence: I(lt),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, a.styles.set(lt, pt));
						var ht = {
							state: 0,
							props: D({}, n, {
								"data-precedence": n.precedence,
								precedence: null
							})
						};
						if (mt) {
							mt.length === 2 && dt(ht.props, mt);
							var gt = a.preloads.stylesheets.get(ct);
							gt && 0 < gt.length ? gt.length = 0 : ht.state = 1;
						}
						pt.sheets.set(ct, ht), s && s.stylesheets.add(ht);
					} else if (pt) {
						var _t = pt.sheets.get(ct);
						_t && s && s.stylesheets.add(_t);
					}
					l && e.push("<!-- -->"), ut = null;
				}
				else n.onLoad || n.onError ? ut = xe(e, n) : (l && e.push("<!-- -->"), ut = ot ? null : xe(a.hoistableChunks, n));
				return ut;
			case "script":
				var vt = c.tagScope & 1, yt = n.async;
				if (typeof n.src != "string" || !n.src || !yt || typeof yt == "function" || typeof yt == "symbol" || n.onLoad || n.onError || c.insertionMode === 4 || vt || n.itemProp != null) var bt = Ee(e, n);
				else {
					var xt = n.src;
					if (n.type === "module") var St = i.moduleScriptResources, Ct = a.preloads.moduleScripts;
					else St = i.scriptResources, Ct = a.preloads.scripts;
					var wt = St.hasOwnProperty(xt) ? St[xt] : void 0;
					if (wt !== null) {
						St[xt] = null;
						var Tt = n;
						if (wt) {
							wt.length === 2 && (Tt = D({}, n), dt(Tt, wt));
							var Et = Ct.get(xt);
							Et && (Et.length = 0);
						}
						var Dt = [];
						a.scripts.add(Dt), Ee(Dt, Tt);
					}
					l && e.push("<!-- -->"), bt = null;
				}
				return bt;
			case "style":
				var Ot = c.tagScope & 1, kt = n.precedence, At = n.href, jt = n.nonce;
				if (c.insertionMode === 4 || Ot || n.itemProp != null || typeof kt != "string" || typeof At != "string" || At === "") {
					e.push(je("style"));
					var Mt = null, Nt = null, Pt;
					for (Pt in n) if (O.call(n, Pt)) {
						var Ft = n[Pt];
						if (Ft != null) switch (Pt) {
							case "children":
								Mt = Ft;
								break;
							case "dangerouslySetInnerHTML":
								Nt = Ft;
								break;
							default: K(e, Pt, Ft);
						}
					}
					e.push(">");
					var It = Array.isArray(Mt) ? 2 > Mt.length ? Mt[0] : null : Mt;
					typeof It != "function" && typeof It != "symbol" && It != null && e.push(("" + It).replace(Se, Ce)), ve(e, Nt, Mt), e.push(Pe("style"));
					var Lt = null;
				} else {
					var Rt = a.styles.get(kt);
					if ((i.styleResources.hasOwnProperty(At) ? i.styleResources[At] : void 0) !== null) {
						i.styleResources[At] = null, Rt || (Rt = {
							precedence: I(kt),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, a.styles.set(kt, Rt));
						var zt = a.nonce.style;
						if (!zt || zt === jt) {
							Rt.hrefs.push(I(At));
							var Bt = Rt.rules, Vt = null, Ht = null, Ut;
							for (Ut in n) if (O.call(n, Ut)) {
								var Wt = n[Ut];
								if (Wt != null) switch (Ut) {
									case "children":
										Vt = Wt;
										break;
									case "dangerouslySetInnerHTML": Ht = Wt;
								}
							}
							var Gt = Array.isArray(Vt) ? 2 > Vt.length ? Vt[0] : null : Vt;
							typeof Gt != "function" && typeof Gt != "symbol" && Gt != null && Bt.push(("" + Gt).replace(Se, Ce)), ve(Bt, Ht, Vt);
						}
					}
					Rt && s && s.styles.add(Rt), l && e.push("<!-- -->"), Lt = void 0;
				}
				return Lt;
			case "meta":
				var Kt = c.tagScope & 1, qt = c.tagScope & 4;
				if (c.insertionMode === 4 || Kt || n.itemProp != null) var Jt = we(e, n, "meta");
				else l && e.push("<!-- -->"), Jt = qt ? null : typeof n.charSet == "string" ? we(a.charsetChunks, n, "meta") : n.name === "viewport" ? we(a.viewportChunks, n, "meta") : we(a.hoistableChunks, n, "meta");
				return Jt;
			case "listing":
			case "pre":
				e.push(je(t));
				var Yt = null, Xt = null, Zt;
				for (Zt in n) if (O.call(n, Zt)) {
					var Qt = n[Zt];
					if (Qt != null) switch (Zt) {
						case "children":
							Yt = Qt;
							break;
						case "dangerouslySetInnerHTML":
							Xt = Qt;
							break;
						default: K(e, Zt, Qt);
					}
				}
				if (e.push(">"), Xt != null) {
					if (Yt != null) throw Error(r(60));
					if (typeof Xt != "object" || !("__html" in Xt)) throw Error(r(61));
					var J = Xt.__html;
					J != null && (typeof J == "string" && 0 < J.length && J[0] === "\n" ? e.push("\n", J) : e.push("" + J));
				}
				return typeof Yt == "string" && Yt[0] === "\n" && e.push("\n"), Yt;
			case "img":
				var $t = c.tagScope & 3, en = n.src, tn = n.srcSet;
				if (!(n.loading === "lazy" || !en && !tn || typeof en != "string" && en != null || typeof tn != "string" && tn != null || n.fetchPriority === "low" || $t) && (typeof en != "string" || en[4] !== ":" || en[0] !== "d" && en[0] !== "D" || en[1] !== "a" && en[1] !== "A" || en[2] !== "t" && en[2] !== "T" || en[3] !== "a" && en[3] !== "A") && (typeof tn != "string" || tn[4] !== ":" || tn[0] !== "d" && tn[0] !== "D" || tn[1] !== "a" && tn[1] !== "A" || tn[2] !== "t" && tn[2] !== "T" || tn[3] !== "a" && tn[3] !== "A")) {
					s !== null && c.tagScope & 64 && (s.suspenseyImages = !0);
					var nn = typeof n.sizes == "string" ? n.sizes : void 0, rn = tn ? tn + "\n" + (nn || "") : en, an = a.preloads.images, on = an.get(rn);
					if (on) (n.fetchPriority === "high" || 10 > a.highImagePreloads.size) && (an.delete(rn), a.highImagePreloads.add(on));
					else if (!i.imageResources.hasOwnProperty(rn)) {
						i.imageResources[rn] = te;
						var sn = n.crossOrigin, cn = typeof sn == "string" ? sn === "use-credentials" ? sn : "" : void 0, ln = a.headers, un;
						ln && 0 < ln.remainingCapacity && typeof n.srcSet != "string" && (n.fetchPriority === "high" || 500 > ln.highImagePreloads.length) && (un = ft(en, "image", {
							imageSrcSet: n.srcSet,
							imageSizes: n.sizes,
							crossOrigin: cn,
							integrity: n.integrity,
							nonce: n.nonce,
							type: n.type,
							fetchPriority: n.fetchPriority,
							referrerPolicy: n.refererPolicy
						}), 0 <= (ln.remainingCapacity -= un.length + 2)) ? (a.resets.image[rn] = te, ln.highImagePreloads && (ln.highImagePreloads += ", "), ln.highImagePreloads += un) : (on = [], xe(on, {
							rel: "preload",
							as: "image",
							href: tn ? void 0 : en,
							imageSrcSet: tn,
							imageSizes: nn,
							crossOrigin: cn,
							integrity: n.integrity,
							type: n.type,
							fetchPriority: n.fetchPriority,
							referrerPolicy: n.referrerPolicy
						}), n.fetchPriority === "high" || 10 > a.highImagePreloads.size ? a.highImagePreloads.add(on) : (a.bulkPreloads.add(on), an.set(rn, on)));
					}
				}
				return we(e, n, "img");
			case "base":
			case "area":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "param":
			case "source":
			case "track":
			case "wbr": return we(e, n, t);
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": break;
			case "head":
				if (2 > c.insertionMode) {
					var dn = o || a.preamble;
					if (dn.headChunks) throw Error(r(545, "`<head>`"));
					o !== null && e.push("<!--head-->"), dn.headChunks = [];
					var fn = De(dn.headChunks, n, "head");
				} else fn = Oe(e, n, "head");
				return fn;
			case "body":
				if (2 > c.insertionMode) {
					var pn = o || a.preamble;
					if (pn.bodyChunks) throw Error(r(545, "`<body>`"));
					o !== null && e.push("<!--body-->"), pn.bodyChunks = [];
					var mn = De(pn.bodyChunks, n, "body");
				} else mn = Oe(e, n, "body");
				return mn;
			case "html":
				if (c.insertionMode === 0) {
					var hn = o || a.preamble;
					if (hn.htmlChunks) throw Error(r(545, "`<html>`"));
					o !== null && e.push("<!--html-->"), hn.htmlChunks = [""];
					var gn = De(hn.htmlChunks, n, "html");
				} else gn = Oe(e, n, "html");
				return gn;
			default: if (t.indexOf("-") !== -1) {
				e.push(je(t));
				var _n = null, vn = null, yn;
				for (yn in n) if (O.call(n, yn)) {
					var bn = n[yn];
					if (bn != null) {
						var xn = yn;
						switch (yn) {
							case "children":
								_n = bn;
								break;
							case "dangerouslySetInnerHTML":
								vn = bn;
								break;
							case "style":
								ue(e, bn);
								break;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "ref": break;
							case "className": xn = "class";
							default: if (M(yn) && typeof bn != "function" && typeof bn != "symbol" && !1 !== bn) {
								if (!0 === bn) bn = "";
								else if (typeof bn == "object") continue;
								e.push(" ", xn, "=\"", I(bn), "\"");
							}
						}
					}
				}
				return e.push(">"), ve(e, vn, _n), _n;
			}
		}
		return Oe(e, n, t);
	}
	var Ne = /* @__PURE__ */ new Map();
	function Pe(e) {
		var t = Ne.get(e);
		return t === void 0 && (t = "</" + e + ">", Ne.set(e, t)), t;
	}
	function Fe(e, t) {
		e = e.preamble, e.htmlChunks === null && t.htmlChunks && (e.htmlChunks = t.htmlChunks), e.headChunks === null && t.headChunks && (e.headChunks = t.headChunks), e.bodyChunks === null && t.bodyChunks && (e.bodyChunks = t.bodyChunks);
	}
	function Ie(e, t) {
		t = t.bootstrapChunks;
		for (var n = 0; n < t.length - 1; n++) e.push(t[n]);
		return n < t.length ? (n = t[n], t.length = 0, e.push(n)) : !0;
	}
	function Le(e, t, n) {
		if (e.push("<!--$?--><template id=\""), n === null) throw Error(r(395));
		return e.push(t.boundaryPrefix), t = n.toString(16), e.push(t), e.push("\"></template>");
	}
	function Re(e, t, n, i) {
		switch (n.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return e.push("<div hidden id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 4: return e.push("<svg aria-hidden=\"true\" style=\"display:none\" id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 5: return e.push("<math aria-hidden=\"true\" style=\"display:none\" id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 6: return e.push("<table hidden id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 7: return e.push("<table hidden><tbody id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 8: return e.push("<table hidden><tr id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			case 9: return e.push("<table hidden><colgroup id=\""), e.push(t.segmentPrefix), t = i.toString(16), e.push(t), e.push("\">");
			default: throw Error(r(397));
		}
	}
	function ze(e, t) {
		switch (t.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return e.push("</div>");
			case 4: return e.push("</svg>");
			case 5: return e.push("</math>");
			case 6: return e.push("</table>");
			case 7: return e.push("</tbody></table>");
			case 8: return e.push("</tr></table>");
			case 9: return e.push("</colgroup></table>");
			default: throw Error(r(397));
		}
	}
	var Be = /[<\u2028\u2029]/g;
	function Ve(e) {
		return JSON.stringify(e).replace(Be, function(e) {
			switch (e) {
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var He = /[&><\u2028\u2029]/g;
	function Ue(e) {
		return JSON.stringify(e).replace(He, function(e) {
			switch (e) {
				case "&": return "\\u0026";
				case ">": return "\\u003e";
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSObjectForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var We = !1, Ge = !0;
	function Ke(e) {
		var t = e.rules, n = e.hrefs, r = 0;
		if (n.length) {
			for (this.push(ne.startInlineStyle), this.push(" media=\"not all\" data-precedence=\""), this.push(e.precedence), this.push("\" data-href=\""); r < n.length - 1; r++) this.push(n[r]), this.push(" ");
			for (this.push(n[r]), this.push("\">"), r = 0; r < t.length; r++) this.push(t[r]);
			Ge = this.push("</style>"), We = !0, t.length = 0, n.length = 0;
		}
	}
	function qe(e) {
		return e.state === 2 ? !1 : We = !0;
	}
	function Je(e, t, n) {
		return We = !1, Ge = !0, ne = n, t.styles.forEach(Ke, e), ne = null, t.stylesheets.forEach(qe), We && (n.stylesToHoist = !0), Ge;
	}
	function q(e) {
		for (var t = 0; t < e.length; t++) this.push(e[t]);
		e.length = 0;
	}
	var Ye = [];
	function Xe(e) {
		xe(Ye, e.props);
		for (var t = 0; t < Ye.length; t++) this.push(Ye[t]);
		Ye.length = 0, e.state = 2;
	}
	function Ze(e) {
		var t = 0 < e.sheets.size;
		e.sheets.forEach(Xe, this), e.sheets.clear();
		var n = e.rules, r = e.hrefs;
		if (!t || r.length) {
			if (this.push(ne.startInlineStyle), this.push(" data-precedence=\""), this.push(e.precedence), e = 0, r.length) {
				for (this.push("\" data-href=\""); e < r.length - 1; e++) this.push(r[e]), this.push(" ");
				this.push(r[e]);
			}
			for (this.push("\">"), e = 0; e < n.length; e++) this.push(n[e]);
			this.push("</style>"), n.length = 0, r.length = 0;
		}
	}
	function Qe(e) {
		if (e.state === 0) {
			e.state = 1;
			var t = e.props;
			for (xe(Ye, {
				rel: "preload",
				as: "style",
				href: e.props.href,
				crossOrigin: t.crossOrigin,
				fetchPriority: t.fetchPriority,
				integrity: t.integrity,
				media: t.media,
				hrefLang: t.hrefLang,
				referrerPolicy: t.referrerPolicy
			}), e = 0; e < Ye.length; e++) this.push(Ye[e]);
			Ye.length = 0;
		}
	}
	function $e(e) {
		e.sheets.forEach(Qe, this), e.sheets.clear();
	}
	function et(e, t) {
		!(t.instructions & 32) && (t.instructions |= 32, e.push(" id=\"", I("_" + t.idPrefix + "R_"), "\""));
	}
	function tt(e, t) {
		e.push("[");
		var n = "[";
		t.stylesheets.forEach(function(t) {
			if (t.state !== 2) if (t.state === 3) e.push(n), t = Ue("" + t.props.href), e.push(t), e.push("]"), n = ",[";
			else {
				e.push(n);
				var i = t.props["data-precedence"], a = t.props, o = z("" + t.props.href);
				for (var s in o = Ue(o), e.push(o), i = "" + i, e.push(","), i = Ue(i), e.push(i), a) if (O.call(a, s) && (i = a[s], i != null)) switch (s) {
					case "href":
					case "rel":
					case "precedence":
					case "data-precedence": break;
					case "children":
					case "dangerouslySetInnerHTML": throw Error(r(399, "link"));
					default: nt(e, s, i);
				}
				e.push("]"), n = ",[", t.state = 3;
			}
		}), e.push("]");
	}
	function nt(e, t, n) {
		var r = t.toLowerCase();
		switch (typeof n) {
			case "function":
			case "symbol": return;
		}
		switch (t) {
			case "innerHTML":
			case "dangerouslySetInnerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "style":
			case "ref": return;
			case "className":
				r = "class", t = "" + n;
				break;
			case "hidden":
				if (!1 === n) return;
				t = "";
				break;
			case "src":
			case "href":
				n = z(n), t = "" + n;
				break;
			default:
				if (2 < t.length && (t[0] === "o" || t[0] === "O") && (t[1] === "n" || t[1] === "N") || !M(t)) return;
				t = "" + n;
		}
		e.push(","), r = Ue(r), e.push(r), e.push(","), r = Ue(t), e.push(r);
	}
	function rt() {
		return {
			styles: /* @__PURE__ */ new Set(),
			stylesheets: /* @__PURE__ */ new Set(),
			suspenseyImages: !1
		};
	}
	function it(e) {
		var t = Ln || null;
		if (t) {
			var n = t.resumableState, r = t.renderState;
			if (typeof e == "string" && e) {
				if (!n.dnsResources.hasOwnProperty(e)) {
					n.dnsResources[e] = null, n = r.headers;
					var i, a;
					(a = n && 0 < n.remainingCapacity) && (a = (i = "<" + ("" + e).replace(pt, mt) + ">; rel=dns-prefetch", 0 <= (n.remainingCapacity -= i.length + 2))), a ? (r.resets.dns[e] = null, n.preconnects && (n.preconnects += ", "), n.preconnects += i) : (i = [], xe(i, {
						href: e,
						rel: "dns-prefetch"
					}), r.preconnects.add(i));
				}
				Mr(t);
			}
		} else U.D(e);
	}
	function at(e, t) {
		var n = Ln || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (typeof e == "string" && e) {
				var a = t === "use-credentials" ? "credentials" : typeof t == "string" ? "anonymous" : "default";
				if (!r.connectResources[a].hasOwnProperty(e)) {
					r.connectResources[a][e] = null, r = i.headers;
					var o, s;
					if (s = r && 0 < r.remainingCapacity) {
						if (s = "<" + ("" + e).replace(pt, mt) + ">; rel=preconnect", typeof t == "string") {
							var c = ("" + t).replace(ht, gt);
							s += "; crossorigin=\"" + c + "\"";
						}
						s = (o = s, 0 <= (r.remainingCapacity -= o.length + 2));
					}
					s ? (i.resets.connect[a][e] = null, r.preconnects && (r.preconnects += ", "), r.preconnects += o) : (a = [], xe(a, {
						rel: "preconnect",
						href: e,
						crossOrigin: t
					}), i.preconnects.add(a));
				}
				Mr(n);
			}
		} else U.C(e, t);
	}
	function ot(e, t, n) {
		var r = Ln || null;
		if (r) {
			var i = r.resumableState, a = r.renderState;
			if (t && e) {
				switch (t) {
					case "image":
						if (n) var o = n.imageSrcSet, s = n.imageSizes, c = n.fetchPriority;
						var l = o ? o + "\n" + (s || "") : e;
						if (i.imageResources.hasOwnProperty(l)) return;
						i.imageResources[l] = te, i = a.headers;
						var u;
						i && 0 < i.remainingCapacity && typeof o != "string" && c === "high" && (u = ft(e, t, n), 0 <= (i.remainingCapacity -= u.length + 2)) ? (a.resets.image[l] = te, i.highImagePreloads && (i.highImagePreloads += ", "), i.highImagePreloads += u) : (i = [], xe(i, D({
							rel: "preload",
							href: o ? void 0 : e,
							as: t
						}, n)), c === "high" ? a.highImagePreloads.add(i) : (a.bulkPreloads.add(i), a.preloads.images.set(l, i)));
						break;
					case "style":
						if (i.styleResources.hasOwnProperty(e)) return;
						o = [], xe(o, D({
							rel: "preload",
							href: e,
							as: t
						}, n)), i.styleResources[e] = !n || typeof n.crossOrigin != "string" && typeof n.integrity != "string" ? te : [n.crossOrigin, n.integrity], a.preloads.stylesheets.set(e, o), a.bulkPreloads.add(o);
						break;
					case "script":
						if (i.scriptResources.hasOwnProperty(e)) return;
						o = [], a.preloads.scripts.set(e, o), a.bulkPreloads.add(o), xe(o, D({
							rel: "preload",
							href: e,
							as: t
						}, n)), i.scriptResources[e] = !n || typeof n.crossOrigin != "string" && typeof n.integrity != "string" ? te : [n.crossOrigin, n.integrity];
						break;
					default:
						if (i.unknownResources.hasOwnProperty(t)) {
							if (o = i.unknownResources[t], o.hasOwnProperty(e)) return;
						} else o = {}, i.unknownResources[t] = o;
						if (o[e] = te, (i = a.headers) && 0 < i.remainingCapacity && t === "font" && (l = ft(e, t, n), 0 <= (i.remainingCapacity -= l.length + 2))) a.resets.font[e] = te, i.fontPreloads && (i.fontPreloads += ", "), i.fontPreloads += l;
						else switch (i = [], e = D({
							rel: "preload",
							href: e,
							as: t
						}, n), xe(i, e), t) {
							case "font":
								a.fontPreloads.add(i);
								break;
							default: a.bulkPreloads.add(i);
						}
				}
				Mr(r);
			}
		} else U.L(e, t, n);
	}
	function st(e, t) {
		var n = Ln || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = t && typeof t.as == "string" ? t.as : "script";
				switch (a) {
					case "script":
						if (r.moduleScriptResources.hasOwnProperty(e)) return;
						a = [], r.moduleScriptResources[e] = !t || typeof t.crossOrigin != "string" && typeof t.integrity != "string" ? te : [t.crossOrigin, t.integrity], i.preloads.moduleScripts.set(e, a);
						break;
					default:
						if (r.moduleUnknownResources.hasOwnProperty(a)) {
							var o = r.unknownResources[a];
							if (o.hasOwnProperty(e)) return;
						} else o = {}, r.moduleUnknownResources[a] = o;
						a = [], o[e] = te;
				}
				xe(a, D({
					rel: "modulepreload",
					href: e
				}, t)), i.bulkPreloads.add(a), Mr(n);
			}
		} else U.m(e, t);
	}
	function ct(e, t, n) {
		var r = Ln || null;
		if (r) {
			var i = r.resumableState, a = r.renderState;
			if (e) {
				t ||= "default";
				var o = a.styles.get(t), s = i.styleResources.hasOwnProperty(e) ? i.styleResources[e] : void 0;
				s !== null && (i.styleResources[e] = null, o || (o = {
					precedence: I(t),
					rules: [],
					hrefs: [],
					sheets: /* @__PURE__ */ new Map()
				}, a.styles.set(t, o)), t = {
					state: 0,
					props: D({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n)
				}, s && (s.length === 2 && dt(t.props, s), (a = a.preloads.stylesheets.get(e)) && 0 < a.length ? a.length = 0 : t.state = 1), o.sheets.set(e, t), Mr(r));
			}
		} else U.S(e, t, n);
	}
	function lt(e, t) {
		var n = Ln || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = r.scriptResources.hasOwnProperty(e) ? r.scriptResources[e] : void 0;
				a !== null && (r.scriptResources[e] = null, t = D({
					src: e,
					async: !0
				}, t), a && (a.length === 2 && dt(t, a), e = i.preloads.scripts.get(e)) && (e.length = 0), e = [], i.scripts.add(e), Ee(e, t), Mr(n));
			}
		} else U.X(e, t);
	}
	function ut(e, t) {
		var n = Ln || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = r.moduleScriptResources.hasOwnProperty(e) ? r.moduleScriptResources[e] : void 0;
				a !== null && (r.moduleScriptResources[e] = null, t = D({
					src: e,
					type: "module",
					async: !0
				}, t), a && (a.length === 2 && dt(t, a), e = i.preloads.moduleScripts.get(e)) && (e.length = 0), e = [], i.scripts.add(e), Ee(e, t), Mr(n));
			}
		} else U.M(e, t);
	}
	function dt(e, t) {
		e.crossOrigin ??= t[0], e.integrity ??= t[1];
	}
	function ft(e, t, n) {
		for (var r in e = ("" + e).replace(pt, mt), t = ("" + t).replace(ht, gt), t = "<" + e + ">; rel=preload; as=\"" + t + "\"", n) O.call(n, r) && (e = n[r], typeof e == "string" && (t += "; " + r.toLowerCase() + "=\"" + ("" + e).replace(ht, gt) + "\""));
		return t;
	}
	var pt = /[<>\r\n]/g;
	function mt(e) {
		switch (e) {
			case "<": return "%3C";
			case ">": return "%3E";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeLinkHrefForHeaderContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	var ht = /["';,\r\n]/g;
	function gt(e) {
		switch (e) {
			case "\"": return "%22";
			case "'": return "%27";
			case ";": return "%3B";
			case ",": return "%2C";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeStringForLinkHeaderQuotedParamValueContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	function _t(e) {
		this.styles.add(e);
	}
	function vt(e) {
		this.stylesheets.add(e);
	}
	function yt(e, t) {
		t.styles.forEach(_t, e), t.stylesheets.forEach(vt, e), t.suspenseyImages && (e.suspenseyImages = !0);
	}
	function bt(e, t) {
		var n = e.idPrefix, r = [], i = e.bootstrapScriptContent, a = e.bootstrapScripts, o = e.bootstrapModules;
		i !== void 0 && (r.push("<script"), et(r, e), r.push(">", ("" + i).replace(re, ie), "<\/script>")), i = n + "P:";
		var s = n + "S:";
		n += "B:";
		var c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = {
			images: /* @__PURE__ */ new Map(),
			stylesheets: /* @__PURE__ */ new Map(),
			scripts: /* @__PURE__ */ new Map(),
			moduleScripts: /* @__PURE__ */ new Map()
		};
		if (a !== void 0) for (var g = 0; g < a.length; g++) {
			var _ = a[g], v, y = void 0, b = void 0, x = {
				rel: "preload",
				as: "script",
				fetchPriority: "low",
				nonce: void 0
			};
			typeof _ == "string" ? x.href = v = _ : (x.href = v = _.src, x.integrity = b = typeof _.integrity == "string" ? _.integrity : void 0, x.crossOrigin = y = typeof _ == "string" || _.crossOrigin == null ? void 0 : _.crossOrigin === "use-credentials" ? "use-credentials" : ""), _ = e;
			var S = v;
			_.scriptResources[S] = null, _.moduleScriptResources[S] = null, _ = [], xe(_, x), f.add(_), r.push("<script src=\"", I(v), "\""), typeof b == "string" && r.push(" integrity=\"", I(b), "\""), typeof y == "string" && r.push(" crossorigin=\"", I(y), "\""), et(r, e), r.push(" async=\"\"><\/script>");
		}
		if (o !== void 0) for (a = 0; a < o.length; a++) x = o[a], y = v = void 0, b = {
			rel: "modulepreload",
			fetchPriority: "low",
			nonce: void 0
		}, typeof x == "string" ? b.href = g = x : (b.href = g = x.src, b.integrity = y = typeof x.integrity == "string" ? x.integrity : void 0, b.crossOrigin = v = typeof x == "string" || x.crossOrigin == null ? void 0 : x.crossOrigin === "use-credentials" ? "use-credentials" : ""), x = e, _ = g, x.scriptResources[_] = null, x.moduleScriptResources[_] = null, x = [], xe(x, b), f.add(x), r.push("<script type=\"module\" src=\"", I(g), "\""), typeof y == "string" && r.push(" integrity=\"", I(y), "\""), typeof v == "string" && r.push(" crossorigin=\"", I(v), "\""), et(r, e), r.push(" async=\"\"><\/script>");
		return {
			placeholderPrefix: i,
			segmentPrefix: s,
			boundaryPrefix: n,
			startInlineScript: "<script",
			startInlineStyle: "<style",
			preamble: {
				htmlChunks: null,
				headChunks: null,
				bodyChunks: null
			},
			externalRuntimeScript: null,
			bootstrapChunks: r,
			importMapChunks: [],
			onHeaders: void 0,
			headers: null,
			resets: {
				font: {},
				dns: {},
				connect: {
					default: {},
					anonymous: {},
					credentials: {}
				},
				image: {},
				style: {}
			},
			charsetChunks: [],
			viewportChunks: [],
			hoistableChunks: [],
			preconnects: c,
			fontPreloads: l,
			highImagePreloads: u,
			styles: d,
			bootstrapScripts: f,
			scripts: p,
			bulkPreloads: m,
			preloads: h,
			nonce: {
				script: void 0,
				style: void 0
			},
			stylesToHoist: !1,
			generateStaticMarkup: t
		};
	}
	function xt(e, t, n, r) {
		return n.generateStaticMarkup ? (e.push(I(t)), !1) : (t === "" ? e = r : (r && e.push("<!-- -->"), e.push(I(t)), e = !0), e);
	}
	function St(e, t, n, r) {
		t.generateStaticMarkup || n && r && e.push("<!-- -->");
	}
	var Ct = Function.prototype.bind, wt = Symbol.for("react.client.reference");
	function Tt(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === wt ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case o: return "Fragment";
			case c: return "Profiler";
			case s: return "StrictMode";
			case p: return "Suspense";
			case h: return "SuspenseList";
			case y: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case a: return "Portal";
			case d: return e.displayName || "Context";
			case l: return (e._context.displayName || "Context") + ".Consumer";
			case f:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case g: return t = e.displayName || null, t === null ? Tt(e.type) || "Memo" : t;
			case _:
				t = e._payload, e = e._init;
				try {
					return Tt(e(t));
				} catch {}
		}
		return null;
	}
	var Et = {}, Dt = null;
	function Ot(e, t) {
		if (e !== t) {
			e.context._currentValue2 = e.parentValue, e = e.parent;
			var n = t.parent;
			if (e === null) {
				if (n !== null) throw Error(r(401));
			} else {
				if (n === null) throw Error(r(401));
				Ot(e, n);
			}
			t.context._currentValue2 = t.value;
		}
	}
	function kt(e) {
		e.context._currentValue2 = e.parentValue, e = e.parent, e !== null && kt(e);
	}
	function At(e) {
		var t = e.parent;
		t !== null && At(t), e.context._currentValue2 = e.value;
	}
	function jt(e, t) {
		if (e.context._currentValue2 = e.parentValue, e = e.parent, e === null) throw Error(r(402));
		e.depth === t.depth ? Ot(e, t) : jt(e, t);
	}
	function Mt(e, t) {
		var n = t.parent;
		if (n === null) throw Error(r(402));
		e.depth === n.depth ? Ot(e, n) : Mt(e, n), t.context._currentValue2 = t.value;
	}
	function Nt(e) {
		var t = Dt;
		t !== e && (t === null ? At(e) : e === null ? kt(t) : t.depth === e.depth ? Ot(t, e) : t.depth > e.depth ? jt(t, e) : Mt(t, e), Dt = e);
	}
	var Pt = {
		enqueueSetState: function(e, t) {
			e = e._reactInternals, e.queue !== null && e.queue.push(t);
		},
		enqueueReplaceState: function(e, t) {
			e = e._reactInternals, e.replace = !0, e.queue = [t];
		},
		enqueueForceUpdate: function() {}
	}, Ft = {
		id: 1,
		overflow: ""
	};
	function It(e, t, n) {
		var r = e.id;
		e = e.overflow;
		var i = 32 - Lt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Lt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			return a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, {
				id: 1 << 32 - Lt(t) + i | n << i | r,
				overflow: a + e
			};
		}
		return {
			id: 1 << a | n << i | r,
			overflow: e
		};
	}
	var Lt = Math.clz32 ? Math.clz32 : Bt, Rt = Math.log, zt = Math.LN2;
	function Bt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Rt(e) / zt | 0) | 0;
	}
	function Vt() {}
	var Ht = Error(r(460));
	function Ut(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Vt, Vt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw t.reason;
			default:
				switch (typeof t.status == "string" ? t.then(Vt, Vt) : (e = t, e.status = "pending", e.then(function(e) {
					if (t.status === "pending") {
						var n = t;
						n.status = "fulfilled", n.value = e;
					}
				}, function(e) {
					if (t.status === "pending") {
						var n = t;
						n.status = "rejected", n.reason = e;
					}
				})), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw t.reason;
				}
				throw Wt = t, Ht;
		}
	}
	var Wt = null;
	function Gt() {
		if (Wt === null) throw Error(r(459));
		var e = Wt;
		return Wt = null, e;
	}
	function Kt(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var qt = typeof Object.is == "function" ? Object.is : Kt, Jt = null, Yt = null, Xt = null, Zt = null, Qt = null, J = null, $t = !1, en = !1, tn = 0, nn = 0, rn = -1, an = 0, on = null, sn = null, cn = 0;
	function ln() {
		if (Jt === null) throw Error(r(321));
		return Jt;
	}
	function un() {
		if (0 < cn) throw Error(r(312));
		return {
			memoizedState: null,
			queue: null,
			next: null
		};
	}
	function dn() {
		return J === null ? Qt === null ? ($t = !1, Qt = J = un()) : ($t = !0, J = Qt) : J.next === null ? ($t = !1, J = J.next = un()) : ($t = !0, J = J.next), J;
	}
	function fn() {
		var e = on;
		return on = null, e;
	}
	function pn() {
		Zt = Xt = Yt = Jt = null, en = !1, Qt = null, cn = 0, J = sn = null;
	}
	function mn(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function hn(e, t, n) {
		if (Jt = ln(), J = dn(), $t) {
			var r = J.queue;
			if (t = r.dispatch, sn !== null && (n = sn.get(r), n !== void 0)) {
				sn.delete(r), r = J.memoizedState;
				do
					r = e(r, n.action), n = n.next;
				while (n !== null);
				return J.memoizedState = r, [r, t];
			}
			return [J.memoizedState, t];
		}
		return e = e === mn ? typeof t == "function" ? t() : t : n === void 0 ? t : n(t), J.memoizedState = e, e = J.queue = {
			last: null,
			dispatch: null
		}, e = e.dispatch = _n.bind(null, Jt, e), [J.memoizedState, e];
	}
	function gn(e, t) {
		if (Jt = ln(), J = dn(), t = t === void 0 ? null : t, J !== null) {
			var n = J.memoizedState;
			if (n !== null && t !== null) {
				var r = n[1];
				a: if (r === null) r = !1;
				else {
					for (var i = 0; i < r.length && i < t.length; i++) if (!qt(t[i], r[i])) {
						r = !1;
						break a;
					}
					r = !0;
				}
				if (r) return n[0];
			}
		}
		return e = e(), J.memoizedState = [e, t], e;
	}
	function _n(e, t, n) {
		if (25 <= cn) throw Error(r(301));
		if (e === Jt) if (en = !0, e = {
			action: n,
			next: null
		}, sn === null && (sn = /* @__PURE__ */ new Map()), n = sn.get(t), n === void 0) sn.set(t, e);
		else {
			for (t = n; t.next !== null;) t = t.next;
			t.next = e;
		}
	}
	function vn() {
		throw Error(r(440));
	}
	function yn() {
		throw Error(r(394));
	}
	function bn() {
		throw Error(r(479));
	}
	function xn(e, t, n) {
		ln();
		var r = nn++, i = Xt;
		if (typeof e.$$FORM_ACTION == "function") {
			var a = null, o = Zt;
			i = i.formState;
			var s = e.$$IS_SIGNATURE_EQUAL;
			if (i !== null && typeof s == "function") {
				var c = i[1];
				s.call(e, i[2], i[3]) && (a = n === void 0 ? "k" + E(JSON.stringify([
					o,
					null,
					r
				]), 0) : "p" + n, c === a && (rn = r, t = i[0]));
			}
			var l = e.bind(null, t);
			return e = function(e) {
				l(e);
			}, typeof l.$$FORM_ACTION == "function" && (e.$$FORM_ACTION = function(e) {
				e = l.$$FORM_ACTION(e), n !== void 0 && (n += "", e.action = n);
				var t = e.data;
				return t && (a === null && (a = n === void 0 ? "k" + E(JSON.stringify([
					o,
					null,
					r
				]), 0) : "p" + n), t.append("$ACTION_KEY", a)), e;
			}), [
				t,
				e,
				!1
			];
		}
		var u = e.bind(null, t);
		return [
			t,
			function(e) {
				u(e);
			},
			!1
		];
	}
	function Sn(e) {
		var t = an;
		return an += 1, on === null && (on = []), Ut(on, e, t);
	}
	function Cn() {
		throw Error(r(393));
	}
	var wn = {
		readContext: function(e) {
			return e._currentValue2;
		},
		use: function(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Sn(e);
				if (e.$$typeof === d) return e._currentValue2;
			}
			throw Error(r(438, String(e)));
		},
		useContext: function(e) {
			return ln(), e._currentValue2;
		},
		useMemo: gn,
		useReducer: hn,
		useRef: function(e) {
			Jt = ln(), J = dn();
			var t = J.memoizedState;
			return t === null ? (e = { current: e }, J.memoizedState = e) : t;
		},
		useState: function(e) {
			return hn(mn, e);
		},
		useInsertionEffect: Vt,
		useLayoutEffect: Vt,
		useCallback: function(e, t) {
			return gn(function() {
				return e;
			}, t);
		},
		useImperativeHandle: Vt,
		useEffect: Vt,
		useDebugValue: Vt,
		useDeferredValue: function(e, t) {
			return ln(), t === void 0 ? e : t;
		},
		useTransition: function() {
			return ln(), [!1, yn];
		},
		useId: function() {
			var e = Yt.treeContext, t = e.overflow;
			e = e.id, e = (e & ~(1 << 32 - Lt(e) - 1)).toString(32) + t;
			var n = Tn;
			if (n === null) throw Error(r(404));
			return t = tn++, e = "_" + n.idPrefix + "R_" + e, 0 < t && (e += "H" + t.toString(32)), e + "_";
		},
		useSyncExternalStore: function(e, t, n) {
			if (n === void 0) throw Error(r(407));
			return n();
		},
		useOptimistic: function(e) {
			return ln(), [e, bn];
		},
		useActionState: xn,
		useFormState: xn,
		useHostTransitionStatus: function() {
			return ln(), H;
		},
		useMemoCache: function(e) {
			for (var t = Array(e), n = 0; n < e; n++) t[n] = x;
			return t;
		},
		useCacheRefresh: function() {
			return Cn;
		},
		useEffectEvent: function() {
			return vn;
		}
	}, Tn = null, En = {
		getCacheForType: function() {
			throw Error(r(248));
		},
		cacheSignal: function() {
			throw Error(r(248));
		}
	}, Dn, On;
	function kn(e) {
		if (Dn === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Dn = t && t[1] || "", On = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Dn + e + On;
	}
	var An = !1;
	function jn(e, t) {
		if (!e || An) return "";
		An = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			An = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? kn(n) : "";
	}
	function Mn(e) {
		if (typeof e == "string") return kn(e);
		if (typeof e == "function") return e.prototype && e.prototype.isReactComponent ? jn(e, !0) : jn(e, !1);
		if (typeof e == "object" && e) {
			switch (e.$$typeof) {
				case f: return jn(e.render, !1);
				case g: return jn(e.type, !1);
				case _:
					var t = e, n = t._payload;
					t = t._init;
					try {
						e = t(n);
					} catch {
						return kn("Lazy");
					}
					return Mn(e);
			}
			if (typeof e.name == "string") {
				a: {
					n = e.name, t = e.env;
					var r = e.debugLocation;
					if (r != null && (e = Error.prepareStackTrace, Error.prepareStackTrace = void 0, r = r.stack, Error.prepareStackTrace = e, r.startsWith("Error: react-stack-top-frame\n") && (r = r.slice(29)), e = r.indexOf("\n"), e !== -1 && (r = r.slice(e + 1)), e = r.indexOf("react_stack_bottom_frame"), e !== -1 && (e = r.lastIndexOf("\n", e)), e = e === -1 ? "" : r = r.slice(0, e), r = e.lastIndexOf("\n"), e = r === -1 ? e : e.slice(r + 1), e.indexOf(n) !== -1)) {
						n = "\n" + e;
						break a;
					}
					n = kn(n + (t ? " [" + t + "]" : ""));
				}
				return n;
			}
		}
		switch (e) {
			case h: return kn("SuspenseList");
			case p: return kn("Suspense");
		}
		return "";
	}
	function Nn(e, t) {
		return (500 < t.byteSize || !1) && t.contentPreamble === null;
	}
	function Pn(e) {
		if (typeof e == "object" && e && typeof e.environmentName == "string") {
			var t = e.environmentName;
			e = [e].slice(0), typeof e[0] == "string" ? e.splice(0, 1, "[%s] " + e[0], " " + t + " ") : e.splice(0, 0, "[%s]", " " + t + " "), e.unshift(console), t = Ct.apply(console.error, e), t();
		} else console.error(e);
		return null;
	}
	function Fn(e, t, n, r, i, a, o, s, c, l, u) {
		var d = /* @__PURE__ */ new Set();
		this.destination = null, this.flushScheduled = !1, this.resumableState = e, this.renderState = t, this.rootFormatContext = n, this.progressiveChunkSize = r === void 0 ? 12800 : r, this.status = 10, this.fatalError = null, this.pendingRootTasks = this.allPendingTasks = this.nextSegmentId = 0, this.completedPreambleSegments = this.completedRootSegment = null, this.byteSize = 0, this.abortableTasks = d, this.pingedTasks = [], this.clientRenderedBoundaries = [], this.completedBoundaries = [], this.partialBoundaries = [], this.trackedPostpones = null, this.onError = i === void 0 ? Pn : i, this.onPostpone = l === void 0 ? Vt : l, this.onAllReady = a === void 0 ? Vt : a, this.onShellReady = o === void 0 ? Vt : o, this.onShellError = s === void 0 ? Vt : s, this.onFatalError = c === void 0 ? Vt : c, this.formState = u === void 0 ? null : u;
	}
	function In(e, t, n, r, i, a, o, s, c, l, u, d) {
		return t = new Fn(t, n, r, i, a, o, s, c, l, u, d), n = Hn(t, 0, null, r, !1, !1), n.parentFlushed = !0, e = Bn(t, null, e, -1, null, n, null, null, t.abortableTasks, null, r, null, Ft, null, null), Un(e), t.pingedTasks.push(e), t;
	}
	var Ln = null;
	function Rn(e, t) {
		e.pingedTasks.push(t), e.pingedTasks.length === 1 && (e.flushScheduled = e.destination !== null, br(e));
	}
	function zn(e, t, n, r, i) {
		return n = {
			status: 0,
			rootSegmentID: -1,
			parentFlushed: !1,
			pendingTasks: 0,
			row: t,
			completedSegments: [],
			byteSize: 0,
			fallbackAbortableTasks: n,
			errorDigest: null,
			contentState: rt(),
			fallbackState: rt(),
			contentPreamble: r,
			fallbackPreamble: i,
			trackedContentKeyPath: null,
			trackedFallbackNode: null
		}, t !== null && (t.pendingTasks++, r = t.boundaries, r !== null && (e.allPendingTasks++, n.pendingTasks++, r.push(n)), e = t.inheritedHoistables, e !== null && yt(n.contentState, e)), n;
	}
	function Bn(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
		e.allPendingTasks++, i === null ? e.pendingRootTasks++ : i.pendingTasks++, p !== null && p.pendingTasks++;
		var h = {
			replay: null,
			node: n,
			childIndex: r,
			ping: function() {
				return Rn(e, h);
			},
			blockedBoundary: i,
			blockedSegment: a,
			blockedPreamble: o,
			hoistableState: s,
			abortSet: c,
			keyPath: l,
			formatContext: u,
			context: d,
			treeContext: f,
			row: p,
			componentStack: m,
			thenableState: t
		};
		return c.add(h), h;
	}
	function Vn(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.allPendingTasks++, a === null ? e.pendingRootTasks++ : a.pendingTasks++, f !== null && f.pendingTasks++, n.pendingTasks++;
		var m = {
			replay: n,
			node: r,
			childIndex: i,
			ping: function() {
				return Rn(e, m);
			},
			blockedBoundary: a,
			blockedSegment: null,
			blockedPreamble: null,
			hoistableState: o,
			abortSet: s,
			keyPath: c,
			formatContext: l,
			context: u,
			treeContext: d,
			row: f,
			componentStack: p,
			thenableState: t
		};
		return s.add(m), m;
	}
	function Hn(e, t, n, r, i, a) {
		return {
			status: 0,
			parentFlushed: !1,
			id: -1,
			index: t,
			chunks: [],
			children: [],
			preambleChildren: [],
			parentFormatContext: r,
			boundary: n,
			lastPushedText: i,
			textEmbedded: a
		};
	}
	function Un(e) {
		var t = e.node;
		if (typeof t == "object" && t) switch (t.$$typeof) {
			case i: e.componentStack = {
				parent: e.componentStack,
				type: t.type
			};
		}
	}
	function Wn(e) {
		return e === null ? null : {
			parent: e.parent,
			type: "Suspense Fallback"
		};
	}
	function Gn(e) {
		var t = {};
		return e && Object.defineProperty(t, "componentStack", {
			configurable: !0,
			enumerable: !0,
			get: function() {
				try {
					var n = "", r = e;
					do
						n += Mn(r.type), r = r.parent;
					while (r);
					var i = n;
				} catch (e) {
					i = "\nError generating stack: " + e.message + "\n" + e.stack;
				}
				return Object.defineProperty(t, "componentStack", { value: i }), i;
			}
		}), t;
	}
	function Kn(e, t, n) {
		if (e = e.onError, t = e(t, n), t == null || typeof t == "string") return t;
	}
	function qn(e, t) {
		var n = e.onShellError, r = e.onFatalError;
		n(t), r(t), e.destination === null ? (e.status = 13, e.fatalError = t) : (e.status = 14, e.destination.destroy(t));
	}
	function Jn(e, t) {
		Yn(e, t.next, t.hoistables);
	}
	function Yn(e, t, n) {
		for (; t !== null;) {
			n !== null && (yt(t.hoistables, n), t.inheritedHoistables = n);
			var r = t.boundaries;
			if (r !== null) {
				t.boundaries = null;
				for (var i = 0; i < r.length; i++) {
					var a = r[i];
					n !== null && yt(a.contentState, n), yr(e, a, null, null);
				}
			}
			if (t.pendingTasks--, 0 < t.pendingTasks) break;
			n = t.hoistables, t = t.next;
		}
	}
	function Xn(e, t) {
		var n = t.boundaries;
		if (n !== null && t.pendingTasks === n.length) {
			for (var r = !0, i = 0; i < n.length; i++) {
				var a = n[i];
				if (a.pendingTasks !== 1 || a.parentFlushed || Nn(e, a)) {
					r = !1;
					break;
				}
			}
			r && Yn(e, t, t.hoistables);
		}
	}
	function Zn(e) {
		var t = {
			pendingTasks: 1,
			boundaries: null,
			hoistables: rt(),
			inheritedHoistables: null,
			together: !1,
			next: null
		};
		return e !== null && 0 < e.pendingTasks && (t.pendingTasks++, t.boundaries = [], e.next = t), t;
	}
	function Qn(e, t, n, r, i) {
		var a = t.keyPath, o = t.treeContext, s = t.row;
		t.keyPath = n, n = r.length;
		var c = null;
		if (t.replay !== null) {
			var l = t.replay.slots;
			if (typeof l == "object" && l) for (var u = 0; u < n; u++) {
				var d = i !== "backwards" && i !== "unstable_legacy-backwards" ? u : n - 1 - u, f = r[d];
				t.row = c = Zn(c), t.treeContext = It(o, n, d);
				var p = l[d];
				typeof p == "number" ? (nr(e, t, p, f, d), delete l[d]) : dr(e, t, f, d), --c.pendingTasks === 0 && Jn(e, c);
			}
			else for (l = 0; l < n; l++) u = i !== "backwards" && i !== "unstable_legacy-backwards" ? l : n - 1 - l, d = r[u], t.row = c = Zn(c), t.treeContext = It(o, n, u), dr(e, t, d, u), --c.pendingTasks === 0 && Jn(e, c);
		} else if (i !== "backwards" && i !== "unstable_legacy-backwards") for (i = 0; i < n; i++) l = r[i], t.row = c = Zn(c), t.treeContext = It(o, n, i), dr(e, t, l, i), --c.pendingTasks === 0 && Jn(e, c);
		else {
			for (i = t.blockedSegment, l = i.children.length, u = i.chunks.length, d = n - 1; 0 <= d; d--) {
				f = r[d], t.row = c = Zn(c), t.treeContext = It(o, n, d), p = Hn(e, u, null, t.formatContext, d === 0 ? i.lastPushedText : !0, !0), i.children.splice(l, 0, p), t.blockedSegment = p;
				try {
					dr(e, t, f, d), St(p.chunks, e.renderState, p.lastPushedText, p.textEmbedded), p.status = 1, --c.pendingTasks === 0 && Jn(e, c);
				} catch (t) {
					throw p.status = e.status === 12 ? 3 : 4, t;
				}
			}
			t.blockedSegment = i, i.lastPushedText = !1;
		}
		s !== null && c !== null && 0 < c.pendingTasks && (s.pendingTasks++, c.next = s), t.treeContext = o, t.row = s, t.keyPath = a;
	}
	function $n(e, t, n, r, i, a) {
		var o = t.thenableState;
		for (t.thenableState = null, Jt = {}, Yt = t, Xt = e, Zt = n, nn = tn = 0, rn = -1, an = 0, on = o, e = r(i, a); en;) en = !1, nn = tn = 0, rn = -1, an = 0, cn += 1, J = null, e = r(i, a);
		return pn(), e;
	}
	function er(e, t, n, r, i, a, o) {
		var s = !1;
		if (a !== 0 && e.formState !== null) {
			var c = t.blockedSegment;
			if (c !== null) {
				s = !0, c = c.chunks;
				for (var l = 0; l < a; l++) l === o ? c.push("<!--F!-->") : c.push("<!--F-->");
			}
		}
		a = t.keyPath, t.keyPath = n, i ? (n = t.treeContext, t.treeContext = It(n, 1, 0), dr(e, t, r, -1), t.treeContext = n) : s ? dr(e, t, r, -1) : rr(e, t, r, -1), t.keyPath = a;
	}
	function tr(e, t, n, i, a, u) {
		if (typeof i == "function") if (i.prototype && i.prototype.isReactComponent) {
			var m = a;
			if ("ref" in a) for (var x in m = {}, a) x !== "ref" && (m[x] = a[x]);
			var C = i.defaultProps;
			if (C) for (var E in m === a && (m = D({}, m, a)), C) m[E] === void 0 && (m[E] = C[E]);
			a = m, m = Et, C = i.contextType, typeof C == "object" && C && (m = C._currentValue2), m = new i(a, m);
			var O = m.state === void 0 ? null : m.state;
			if (m.updater = Pt, m.props = a, m.state = O, C = {
				queue: [],
				replace: !1
			}, m._reactInternals = C, u = i.contextType, m.context = typeof u == "object" && u ? u._currentValue2 : Et, u = i.getDerivedStateFromProps, typeof u == "function" && (u = u(a, O), O = u == null ? O : D({}, O, u), m.state = O), typeof i.getDerivedStateFromProps != "function" && typeof m.getSnapshotBeforeUpdate != "function" && (typeof m.UNSAFE_componentWillMount == "function" || typeof m.componentWillMount == "function")) if (i = m.state, typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount(), i !== m.state && Pt.enqueueReplaceState(m, m.state, null), C.queue !== null && 0 < C.queue.length) if (i = C.queue, u = C.replace, C.queue = null, C.replace = !1, u && i.length === 1) m.state = i[0];
			else {
				for (C = u ? i[0] : m.state, O = !0, u = +!!u; u < i.length; u++) E = i[u], E = typeof E == "function" ? E.call(m, C, a, void 0) : E, E != null && (O ? (O = !1, C = D({}, C, E)) : D(C, E));
				m.state = C;
			}
			else C.queue = null;
			if (i = m.render(), e.status === 12) throw null;
			a = t.keyPath, t.keyPath = n, rr(e, t, i, -1), t.keyPath = a;
		} else {
			if (i = $n(e, t, n, i, a, void 0), e.status === 12) throw null;
			er(e, t, n, i, tn !== 0, nn, rn);
		}
		else if (typeof i == "string") if (m = t.blockedSegment, m === null) m = a.children, C = t.formatContext, O = t.keyPath, t.formatContext = oe(C, i, a), t.keyPath = n, dr(e, t, m, -1), t.formatContext = C, t.keyPath = O;
		else {
			if (O = Me(m.chunks, i, a, e.resumableState, e.renderState, t.blockedPreamble, t.hoistableState, t.formatContext, m.lastPushedText), m.lastPushedText = !1, C = t.formatContext, u = t.keyPath, t.keyPath = n, (t.formatContext = oe(C, i, a)).insertionMode === 3) {
				n = Hn(e, 0, null, t.formatContext, !1, !1), m.preambleChildren.push(n), t.blockedSegment = n;
				try {
					n.status = 6, dr(e, t, O, -1), St(n.chunks, e.renderState, n.lastPushedText, n.textEmbedded), n.status = 1;
				} finally {
					t.blockedSegment = m;
				}
			} else dr(e, t, O, -1);
			t.formatContext = C, t.keyPath = u;
			a: {
				switch (t = m.chunks, e = e.resumableState, i) {
					case "title":
					case "style":
					case "script":
					case "area":
					case "base":
					case "br":
					case "col":
					case "embed":
					case "hr":
					case "img":
					case "input":
					case "keygen":
					case "link":
					case "meta":
					case "param":
					case "source":
					case "track":
					case "wbr": break a;
					case "body":
						if (1 >= C.insertionMode) {
							e.hasBody = !0;
							break a;
						}
						break;
					case "html":
						if (C.insertionMode === 0) {
							e.hasHtml = !0;
							break a;
						}
						break;
					case "head": if (1 >= C.insertionMode) break a;
				}
				t.push(Pe(i));
			}
			m.lastPushedText = !1;
		}
		else {
			switch (i) {
				case b:
				case s:
				case c:
				case o:
					i = t.keyPath, t.keyPath = n, rr(e, t, a.children, -1), t.keyPath = i;
					return;
				case y:
					i = t.blockedSegment, i === null ? a.mode !== "hidden" && (i = t.keyPath, t.keyPath = n, dr(e, t, a.children, -1), t.keyPath = i) : a.mode !== "hidden" && (e.renderState.generateStaticMarkup || i.chunks.push("<!--&-->"), i.lastPushedText = !1, m = t.keyPath, t.keyPath = n, dr(e, t, a.children, -1), t.keyPath = m, e.renderState.generateStaticMarkup || i.chunks.push("<!--/&-->"), i.lastPushedText = !1);
					return;
				case h:
					a: {
						if (i = a.children, a = a.revealOrder, a === "forwards" || a === "backwards" || a === "unstable_legacy-backwards") {
							if (T(i)) {
								Qn(e, t, n, i, a);
								break a;
							}
							if ((m = w(i)) && (m = m.call(i))) {
								if (C = m.next(), !C.done) {
									do
										C = m.next();
									while (!C.done);
									Qn(e, t, n, i, a);
								}
								break a;
							}
						}
						a === "together" ? (a = t.keyPath, m = t.row, C = t.row = Zn(null), C.boundaries = [], C.together = !0, t.keyPath = n, rr(e, t, i, -1), --C.pendingTasks === 0 && Jn(e, C), t.keyPath = a, t.row = m, m !== null && 0 < C.pendingTasks && (m.pendingTasks++, C.next = m)) : (a = t.keyPath, t.keyPath = n, rr(e, t, i, -1), t.keyPath = a);
					}
					return;
				case S:
				case v: throw Error(r(343));
				case p:
					a: if (t.replay !== null) {
						i = t.keyPath, m = t.formatContext, C = t.row, t.keyPath = n, t.formatContext = ce(e.resumableState, m), t.row = null, n = a.children;
						try {
							dr(e, t, n, -1);
						} finally {
							t.keyPath = i, t.formatContext = m, t.row = C;
						}
					} else {
						i = t.keyPath, u = t.formatContext;
						var k = t.row, A = t.blockedBoundary;
						E = t.blockedPreamble;
						var j = t.hoistableState;
						x = t.blockedSegment;
						var M = a.fallback;
						a = a.children;
						var N = /* @__PURE__ */ new Set(), P = zn(e, t.row, N, null, null);
						e.trackedPostpones !== null && (P.trackedContentKeyPath = n);
						var F = Hn(e, x.chunks.length, P, t.formatContext, !1, !1);
						x.children.push(F), x.lastPushedText = !1;
						var I = Hn(e, 0, null, t.formatContext, !1, !1);
						if (I.parentFlushed = !0, e.trackedPostpones !== null) {
							m = t.componentStack, C = [
								n[0],
								"Suspense Fallback",
								n[2]
							], O = [
								C[1],
								C[2],
								[],
								null
							], e.trackedPostpones.workingMap.set(C, O), P.trackedFallbackNode = O, t.blockedSegment = F, t.blockedPreamble = P.fallbackPreamble, t.keyPath = C, t.formatContext = se(e.resumableState, u), t.componentStack = Wn(m), F.status = 6;
							try {
								dr(e, t, M, -1), St(F.chunks, e.renderState, F.lastPushedText, F.textEmbedded), F.status = 1;
							} catch (t) {
								throw F.status = e.status === 12 ? 3 : 4, t;
							} finally {
								t.blockedSegment = x, t.blockedPreamble = E, t.keyPath = i, t.formatContext = u;
							}
							t = Bn(e, null, a, -1, P, I, P.contentPreamble, P.contentState, t.abortSet, n, ce(e.resumableState, t.formatContext), t.context, t.treeContext, null, m), Un(t), e.pingedTasks.push(t);
						} else {
							t.blockedBoundary = P, t.blockedPreamble = P.contentPreamble, t.hoistableState = P.contentState, t.blockedSegment = I, t.keyPath = n, t.formatContext = ce(e.resumableState, u), t.row = null, I.status = 6;
							try {
								if (dr(e, t, a, -1), St(I.chunks, e.renderState, I.lastPushedText, I.textEmbedded), I.status = 1, vr(P, I), P.pendingTasks === 0 && P.status === 0) {
									if (P.status = 1, !Nn(e, P)) {
										k !== null && --k.pendingTasks === 0 && Jn(e, k), e.pendingRootTasks === 0 && t.blockedPreamble && Cr(e);
										break a;
									}
								} else k !== null && k.together && Xn(e, k);
							} catch (n) {
								P.status = 4, e.status === 12 ? (I.status = 3, m = e.fatalError) : (I.status = 4, m = n), C = Gn(t.componentStack), O = Kn(e, m, C), P.errorDigest = O, cr(e, P);
							} finally {
								t.blockedBoundary = A, t.blockedPreamble = E, t.hoistableState = j, t.blockedSegment = x, t.keyPath = i, t.formatContext = u, t.row = k;
							}
							t = Bn(e, null, M, -1, A, F, P.fallbackPreamble, P.fallbackState, N, [
								n[0],
								"Suspense Fallback",
								n[2]
							], se(e.resumableState, t.formatContext), t.context, t.treeContext, t.row, Wn(t.componentStack)), Un(t), e.pingedTasks.push(t);
						}
					}
					return;
			}
			if (typeof i == "object" && i) switch (i.$$typeof) {
				case f:
					if ("ref" in a) for (M in m = {}, a) M !== "ref" && (m[M] = a[M]);
					else m = a;
					i = $n(e, t, n, i.render, m, u), er(e, t, n, i, tn !== 0, nn, rn);
					return;
				case g:
					tr(e, t, n, i.type, a, u);
					return;
				case d:
					if (C = a.children, m = t.keyPath, a = a.value, O = i._currentValue2, i._currentValue2 = a, u = Dt, Dt = i = {
						parent: u,
						depth: u === null ? 0 : u.depth + 1,
						context: i,
						parentValue: O,
						value: a
					}, t.context = i, t.keyPath = n, rr(e, t, C, -1), e = Dt, e === null) throw Error(r(403));
					e.context._currentValue2 = e.parentValue, e = Dt = e.parent, t.context = e, t.keyPath = m;
					return;
				case l:
					a = a.children, i = a(i._context._currentValue2), a = t.keyPath, t.keyPath = n, rr(e, t, i, -1), t.keyPath = a;
					return;
				case _:
					if (m = i._init, i = m(i._payload), e.status === 12) throw null;
					tr(e, t, n, i, a, u);
					return;
			}
			throw Error(r(130, i == null ? i : typeof i, ""));
		}
	}
	function nr(e, t, n, r, i) {
		var a = t.replay, o = t.blockedBoundary, s = Hn(e, 0, null, t.formatContext, !1, !1);
		s.id = n, s.parentFlushed = !0;
		try {
			t.replay = null, t.blockedSegment = s, dr(e, t, r, i), s.status = 1, o === null ? e.completedRootSegment = s : (vr(o, s), o.parentFlushed && e.partialBoundaries.push(o));
		} finally {
			t.replay = a, t.blockedSegment = null;
		}
	}
	function rr(e, t, n, r) {
		t.replay !== null && typeof t.replay.slots == "number" ? nr(e, t, t.replay.slots, n, r) : (t.node = n, t.childIndex = r, n = t.componentStack, Un(t), ir(e, t), t.componentStack = n);
	}
	function ir(e, t) {
		var n = t.node, o = t.childIndex;
		if (n !== null) {
			if (typeof n == "object") {
				switch (n.$$typeof) {
					case i:
						var s = n.type, c = n.key, l = n.props;
						n = l.ref;
						var u = n === void 0 ? null : n, f = Tt(s), m = c ?? (o === -1 ? 0 : o);
						if (c = [
							t.keyPath,
							f,
							m
						], t.replay !== null) a: {
							var h = t.replay;
							for (o = h.nodes, n = 0; n < o.length; n++) {
								var g = o[n];
								if (m === g[1]) {
									if (g.length === 4) {
										if (f !== null && f !== g[0]) throw Error(r(490, g[0], f));
										var v = g[2];
										f = g[3], m = t.node, t.replay = {
											nodes: v,
											slots: f,
											pendingTasks: 1
										};
										try {
											if (tr(e, t, c, s, l, u), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
											t.replay.pendingTasks--;
										} catch (r) {
											if (typeof r == "object" && r && (r === Ht || typeof r.then == "function")) throw t.node === m ? t.replay = h : o.splice(n, 1), r;
											t.replay.pendingTasks--, l = Gn(t.componentStack), c = e, e = t.blockedBoundary, s = r, l = Kn(c, s, l), pr(c, e, v, f, s, l);
										}
										t.replay = h;
									} else {
										if (s !== p) throw Error(r(490, "Suspense", Tt(s) || "Unknown"));
										b: {
											h = void 0, s = g[5], u = g[2], f = g[3], m = g[4] === null ? [] : g[4][2], g = g[4] === null ? null : g[4][3];
											var y = t.keyPath, b = t.formatContext, x = t.row, S = t.replay, C = t.blockedBoundary, E = t.hoistableState, D = l.children, O = l.fallback, k = /* @__PURE__ */ new Set();
											l = zn(e, t.row, k, null, null), l.parentFlushed = !0, l.rootSegmentID = s, t.blockedBoundary = l, t.hoistableState = l.contentState, t.keyPath = c, t.formatContext = ce(e.resumableState, b), t.row = null, t.replay = {
												nodes: u,
												slots: f,
												pendingTasks: 1
											};
											try {
												if (dr(e, t, D, -1), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
												if (t.replay.pendingTasks--, l.pendingTasks === 0 && l.status === 0) {
													l.status = 1, e.completedBoundaries.push(l);
													break b;
												}
											} catch (n) {
												l.status = 4, v = Gn(t.componentStack), h = Kn(e, n, v), l.errorDigest = h, t.replay.pendingTasks--, e.clientRenderedBoundaries.push(l);
											} finally {
												t.blockedBoundary = C, t.hoistableState = E, t.replay = S, t.keyPath = y, t.formatContext = b, t.row = x;
											}
											v = Vn(e, null, {
												nodes: m,
												slots: g,
												pendingTasks: 0
											}, O, -1, C, l.fallbackState, k, [
												c[0],
												"Suspense Fallback",
												c[2]
											], se(e.resumableState, t.formatContext), t.context, t.treeContext, t.row, Wn(t.componentStack)), Un(v), e.pingedTasks.push(v);
										}
									}
									o.splice(n, 1);
									break a;
								}
							}
						}
						else tr(e, t, c, s, l, u);
						return;
					case a: throw Error(r(257));
					case _:
						if (v = n._init, n = v(n._payload), e.status === 12) throw null;
						rr(e, t, n, o);
						return;
				}
				if (T(n)) {
					ar(e, t, n, o);
					return;
				}
				if ((v = w(n)) && (v = v.call(n))) {
					if (n = v.next(), !n.done) {
						l = [];
						do
							l.push(n.value), n = v.next();
						while (!n.done);
						ar(e, t, l, o);
					}
					return;
				}
				if (typeof n.then == "function") return t.thenableState = null, rr(e, t, Sn(n), o);
				if (n.$$typeof === d) return rr(e, t, n._currentValue2, o);
				throw o = Object.prototype.toString.call(n), Error(r(31, o === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : o));
			}
			typeof n == "string" ? (o = t.blockedSegment, o !== null && (o.lastPushedText = xt(o.chunks, n, e.renderState, o.lastPushedText))) : (typeof n == "number" || typeof n == "bigint") && (o = t.blockedSegment, o !== null && (o.lastPushedText = xt(o.chunks, "" + n, e.renderState, o.lastPushedText)));
		}
	}
	function ar(e, t, n, i) {
		var a = t.keyPath;
		if (i !== -1 && (t.keyPath = [
			t.keyPath,
			"Fragment",
			i
		], t.replay !== null)) {
			for (var o = t.replay, s = o.nodes, c = 0; c < s.length; c++) {
				var l = s[c];
				if (l[1] === i) {
					i = l[2], l = l[3], t.replay = {
						nodes: i,
						slots: l,
						pendingTasks: 1
					};
					try {
						if (ar(e, t, n, -1), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
						t.replay.pendingTasks--;
					} catch (r) {
						if (typeof r == "object" && r && (r === Ht || typeof r.then == "function")) throw r;
						t.replay.pendingTasks--, n = Gn(t.componentStack);
						var u = t.blockedBoundary, d = r;
						n = Kn(e, d, n), pr(e, u, i, l, d, n);
					}
					t.replay = o, s.splice(c, 1);
					break;
				}
			}
			t.keyPath = a;
			return;
		}
		if (o = t.treeContext, s = n.length, t.replay !== null && (c = t.replay.slots, typeof c == "object" && c)) {
			for (i = 0; i < s; i++) l = n[i], t.treeContext = It(o, s, i), u = c[i], typeof u == "number" ? (nr(e, t, u, l, i), delete c[i]) : dr(e, t, l, i);
			t.treeContext = o, t.keyPath = a;
			return;
		}
		for (c = 0; c < s; c++) i = n[c], t.treeContext = It(o, s, c), dr(e, t, i, c);
		t.treeContext = o, t.keyPath = a;
	}
	function or(e, t, n) {
		if (n.status = 5, n.rootSegmentID = e.nextSegmentId++, e = n.trackedContentKeyPath, e === null) throw Error(r(486));
		var i = n.trackedFallbackNode, a = [], o = t.workingMap.get(e);
		return o === void 0 ? (n = [
			e[1],
			e[2],
			a,
			null,
			i,
			n.rootSegmentID
		], t.workingMap.set(e, n), Fr(n, e[0], t), n) : (o[4] = i, o[5] = n.rootSegmentID, o);
	}
	function sr(e, t, n, i) {
		i.status = 5;
		var a = n.keyPath, o = n.blockedBoundary;
		if (o === null) i.id = e.nextSegmentId++, t.rootSlots = i.id, e.completedRootSegment !== null && (e.completedRootSegment.status = 5);
		else {
			if (o !== null && o.status === 0) {
				var s = or(e, t, o);
				if (o.trackedContentKeyPath === a && n.childIndex === -1) {
					i.id === -1 && (i.id = i.parentFlushed ? o.rootSegmentID : e.nextSegmentId++), s[3] = i.id;
					return;
				}
			}
			if (i.id === -1 && (i.id = i.parentFlushed && o !== null ? o.rootSegmentID : e.nextSegmentId++), n.childIndex === -1) a === null ? t.rootSlots = i.id : (n = t.workingMap.get(a), n === void 0 ? (n = [
				a[1],
				a[2],
				[],
				i.id
			], Fr(n, a[0], t)) : n[3] = i.id);
			else {
				if (a === null) {
					if (e = t.rootSlots, e === null) e = t.rootSlots = {};
					else if (typeof e == "number") throw Error(r(491));
				} else if (o = t.workingMap, s = o.get(a), s === void 0) e = {}, s = [
					a[1],
					a[2],
					[],
					e
				], o.set(a, s), Fr(s, a[0], t);
				else if (e = s[3], e === null) e = s[3] = {};
				else if (typeof e == "number") throw Error(r(491));
				e[n.childIndex] = i.id;
			}
		}
	}
	function cr(e, t) {
		e = e.trackedPostpones, e !== null && (t = t.trackedContentKeyPath, t !== null && (t = e.workingMap.get(t), t !== void 0 && (t.length = 4, t[2] = [], t[3] = null)));
	}
	function lr(e, t, n) {
		return Vn(e, n, t.replay, t.node, t.childIndex, t.blockedBoundary, t.hoistableState, t.abortSet, t.keyPath, t.formatContext, t.context, t.treeContext, t.row, t.componentStack);
	}
	function ur(e, t, n) {
		var r = t.blockedSegment, i = Hn(e, r.chunks.length, null, t.formatContext, r.lastPushedText, !0);
		return r.children.push(i), r.lastPushedText = !1, Bn(e, n, t.node, t.childIndex, t.blockedBoundary, i, t.blockedPreamble, t.hoistableState, t.abortSet, t.keyPath, t.formatContext, t.context, t.treeContext, t.row, t.componentStack);
	}
	function dr(e, t, n, r) {
		var i = t.formatContext, a = t.context, o = t.keyPath, s = t.treeContext, c = t.componentStack, l = t.blockedSegment;
		if (l === null) {
			l = t.replay;
			try {
				return rr(e, t, n, r);
			} catch (u) {
				if (pn(), n = u === Ht ? Gt() : u, e.status !== 12 && typeof n == "object" && n) {
					if (typeof n.then == "function") {
						r = u === Ht ? fn() : null, e = lr(e, t, r).ping, n.then(e, e), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, t.replay = l, Nt(a);
						return;
					}
					if (n.message === "Maximum call stack size exceeded") {
						n = u === Ht ? fn() : null, n = lr(e, t, n), e.pingedTasks.push(n), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, t.replay = l, Nt(a);
						return;
					}
				}
			}
		} else {
			var u = l.children.length, d = l.chunks.length;
			try {
				return rr(e, t, n, r);
			} catch (r) {
				if (pn(), l.children.length = u, l.chunks.length = d, n = r === Ht ? Gt() : r, e.status !== 12 && typeof n == "object" && n) {
					if (typeof n.then == "function") {
						l = n, n = r === Ht ? fn() : null, e = ur(e, t, n).ping, l.then(e, e), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, Nt(a);
						return;
					}
					if (n.message === "Maximum call stack size exceeded") {
						l = r === Ht ? fn() : null, l = ur(e, t, l), e.pingedTasks.push(l), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, Nt(a);
						return;
					}
				}
			}
		}
		throw t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, Nt(a), n;
	}
	function fr(e) {
		var t = e.blockedBoundary, n = e.blockedSegment;
		n !== null && (n.status = 3, yr(this, t, e.row, n));
	}
	function pr(e, t, n, i, a, o) {
		for (var s = 0; s < n.length; s++) {
			var c = n[s];
			if (c.length === 4) pr(e, t, c[2], c[3], a, o);
			else {
				c = c[5];
				var l = e, u = o, d = zn(l, null, /* @__PURE__ */ new Set(), null, null);
				d.parentFlushed = !0, d.rootSegmentID = c, d.status = 4, d.errorDigest = u, d.parentFlushed && l.clientRenderedBoundaries.push(d);
			}
		}
		if (n.length = 0, i !== null) {
			if (t === null) throw Error(r(487));
			if (t.status !== 4 && (t.status = 4, t.errorDigest = o, t.parentFlushed && e.clientRenderedBoundaries.push(t)), typeof i == "object") for (var f in i) delete i[f];
		}
	}
	function mr(e, t, n) {
		var r = e.blockedBoundary, i = e.blockedSegment;
		if (i !== null) {
			if (i.status === 6) return;
			i.status = 3;
		}
		var a = Gn(e.componentStack);
		if (r === null) {
			if (t.status !== 13 && t.status !== 14) {
				if (r = e.replay, r === null) {
					t.trackedPostpones !== null && i !== null ? (r = t.trackedPostpones, Kn(t, n, a), sr(t, r, e, i), yr(t, null, e.row, i)) : (Kn(t, n, a), qn(t, n));
					return;
				}
				r.pendingTasks--, r.pendingTasks === 0 && 0 < r.nodes.length && (i = Kn(t, n, a), pr(t, null, r.nodes, r.slots, n, i)), t.pendingRootTasks--, t.pendingRootTasks === 0 && gr(t);
			}
		} else {
			var o = t.trackedPostpones;
			if (r.status !== 4) {
				if (o !== null && i !== null) return Kn(t, n, a), sr(t, o, e, i), r.fallbackAbortableTasks.forEach(function(e) {
					return mr(e, t, n);
				}), r.fallbackAbortableTasks.clear(), yr(t, r, e.row, i);
				r.status = 4, i = Kn(t, n, a), r.status = 4, r.errorDigest = i, cr(t, r), r.parentFlushed && t.clientRenderedBoundaries.push(r);
			}
			r.pendingTasks--, i = r.row, i !== null && --i.pendingTasks === 0 && Jn(t, i), r.fallbackAbortableTasks.forEach(function(e) {
				return mr(e, t, n);
			}), r.fallbackAbortableTasks.clear();
		}
		e = e.row, e !== null && --e.pendingTasks === 0 && Jn(t, e), t.allPendingTasks--, t.allPendingTasks === 0 && _r(t);
	}
	function hr(e, t) {
		try {
			var n = e.renderState, r = n.onHeaders;
			if (r) {
				var i = n.headers;
				if (i) {
					n.headers = null;
					var a = i.preconnects;
					if (i.fontPreloads && (a && (a += ", "), a += i.fontPreloads), i.highImagePreloads && (a && (a += ", "), a += i.highImagePreloads), !t) {
						var o = n.styles.values(), s = o.next();
						b: for (; 0 < i.remainingCapacity && !s.done; s = o.next()) for (var c = s.value.sheets.values(), l = c.next(); 0 < i.remainingCapacity && !l.done; l = c.next()) {
							var u = l.value, d = u.props, f = d.href, p = u.props, m = ft(p.href, "style", {
								crossOrigin: p.crossOrigin,
								integrity: p.integrity,
								nonce: p.nonce,
								type: p.type,
								fetchPriority: p.fetchPriority,
								referrerPolicy: p.referrerPolicy,
								media: p.media
							});
							if (0 <= (i.remainingCapacity -= m.length + 2)) n.resets.style[f] = te, a && (a += ", "), a += m, n.resets.style[f] = typeof d.crossOrigin == "string" || typeof d.integrity == "string" ? [d.crossOrigin, d.integrity] : te;
							else break b;
						}
					}
					r(a ? { Link: a } : {});
				}
			}
		} catch (t) {
			Kn(e, t, {});
		}
	}
	function gr(e) {
		e.trackedPostpones === null && hr(e, !0), e.trackedPostpones === null && Cr(e), e.onShellError = Vt, e = e.onShellReady, e();
	}
	function _r(e) {
		hr(e, e.trackedPostpones === null ? !0 : e.completedRootSegment === null || e.completedRootSegment.status !== 5), Cr(e), e = e.onAllReady, e();
	}
	function vr(e, t) {
		if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null && t.children[0].id === -1) {
			var n = t.children[0];
			n.id = t.id, n.parentFlushed = !0, n.status !== 1 && n.status !== 3 && n.status !== 4 || vr(e, n);
		} else e.completedSegments.push(t);
	}
	function yr(e, t, n, i) {
		if (n !== null && (--n.pendingTasks === 0 ? Jn(e, n) : n.together && Xn(e, n)), e.allPendingTasks--, t === null) {
			if (i !== null && i.parentFlushed) {
				if (e.completedRootSegment !== null) throw Error(r(389));
				e.completedRootSegment = i;
			}
			e.pendingRootTasks--, e.pendingRootTasks === 0 && gr(e);
		} else if (t.pendingTasks--, t.status !== 4) if (t.pendingTasks === 0) {
			if (t.status === 0 && (t.status = 1), i !== null && i.parentFlushed && (i.status === 1 || i.status === 3) && vr(t, i), t.parentFlushed && e.completedBoundaries.push(t), t.status === 1) n = t.row, n !== null && yt(n.hoistables, t.contentState), Nn(e, t) || (t.fallbackAbortableTasks.forEach(fr, e), t.fallbackAbortableTasks.clear(), n !== null && --n.pendingTasks === 0 && Jn(e, n)), e.pendingRootTasks === 0 && e.trackedPostpones === null && t.contentPreamble !== null && Cr(e);
			else if (t.status === 5 && (t = t.row, t !== null)) {
				if (e.trackedPostpones !== null) {
					n = e.trackedPostpones;
					var a = t.next;
					if (a !== null && (i = a.boundaries, i !== null)) for (a.boundaries = null, a = 0; a < i.length; a++) {
						var o = i[a];
						or(e, n, o), yr(e, o, null, null);
					}
				}
				--t.pendingTasks === 0 && Jn(e, t);
			}
		} else i === null || !i.parentFlushed || i.status !== 1 && i.status !== 3 || (vr(t, i), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)), t = t.row, t !== null && t.together && Xn(e, t);
		e.allPendingTasks === 0 && _r(e);
	}
	function br(e) {
		if (e.status !== 14 && e.status !== 13) {
			var t = Dt, n = B.H;
			B.H = wn;
			var i = B.A;
			B.A = En;
			var a = Ln;
			Ln = e;
			var o = Tn;
			Tn = e.resumableState;
			try {
				var s = e.pingedTasks, c;
				for (c = 0; c < s.length; c++) {
					var l = s[c], u = e, d = l.blockedSegment;
					if (d === null) {
						var f = u;
						if (l.replay.pendingTasks !== 0) {
							Nt(l.context);
							try {
								if (typeof l.replay.slots == "number" ? nr(f, l, l.replay.slots, l.node, l.childIndex) : ir(f, l), l.replay.pendingTasks === 1 && 0 < l.replay.nodes.length) throw Error(r(488));
								l.replay.pendingTasks--, l.abortSet.delete(l), yr(f, l.blockedBoundary, l.row, null);
							} catch (e) {
								pn();
								var p = e === Ht ? Gt() : e;
								if (typeof p == "object" && p && typeof p.then == "function") {
									var m = l.ping;
									p.then(m, m), l.thenableState = e === Ht ? fn() : null;
								} else {
									l.replay.pendingTasks--, l.abortSet.delete(l);
									var h = Gn(l.componentStack);
									u = void 0;
									var g = f, _ = l.blockedBoundary, v = f.status === 12 ? f.fatalError : p, y = l.replay.nodes, b = l.replay.slots;
									u = Kn(g, v, h), pr(g, _, y, b, v, u), f.pendingRootTasks--, f.pendingRootTasks === 0 && gr(f), f.allPendingTasks--, f.allPendingTasks === 0 && _r(f);
								}
							}
						}
					} else if (f = void 0, g = d, g.status === 0) {
						g.status = 6, Nt(l.context);
						var x = g.children.length, S = g.chunks.length;
						try {
							ir(u, l), St(g.chunks, u.renderState, g.lastPushedText, g.textEmbedded), l.abortSet.delete(l), g.status = 1, yr(u, l.blockedBoundary, l.row, g);
						} catch (e) {
							pn(), g.children.length = x, g.chunks.length = S;
							var C = e === Ht ? Gt() : u.status === 12 ? u.fatalError : e;
							if (u.status === 12 && u.trackedPostpones !== null) {
								var w = u.trackedPostpones, T = Gn(l.componentStack);
								l.abortSet.delete(l), Kn(u, C, T), sr(u, w, l, g), yr(u, l.blockedBoundary, l.row, g);
							} else if (typeof C == "object" && C && typeof C.then == "function") {
								g.status = 0, l.thenableState = e === Ht ? fn() : null;
								var E = l.ping;
								C.then(E, E);
							} else {
								var D = Gn(l.componentStack);
								l.abortSet.delete(l), g.status = 4;
								var O = l.blockedBoundary, k = l.row;
								if (k !== null && --k.pendingTasks === 0 && Jn(u, k), u.allPendingTasks--, f = Kn(u, C, D), O === null) qn(u, C);
								else if (O.pendingTasks--, O.status !== 4) {
									O.status = 4, O.errorDigest = f, cr(u, O);
									var A = O.row;
									A !== null && --A.pendingTasks === 0 && Jn(u, A), O.parentFlushed && u.clientRenderedBoundaries.push(O), u.pendingRootTasks === 0 && u.trackedPostpones === null && O.contentPreamble !== null && Cr(u);
								}
								u.allPendingTasks === 0 && _r(u);
							}
						}
					}
				}
				s.splice(0, c), e.destination !== null && jr(e, e.destination);
			} catch (t) {
				Kn(e, t, {}), qn(e, t);
			} finally {
				Tn = o, B.H = n, B.A = i, n === wn && Nt(t), Ln = a;
			}
		}
	}
	function xr(e, t, n) {
		t.preambleChildren.length && n.push(t.preambleChildren);
		for (var r = !1, i = 0; i < t.children.length; i++) r = Sr(e, t.children[i], n) || r;
		return r;
	}
	function Sr(e, t, n) {
		var i = t.boundary;
		if (i === null) return xr(e, t, n);
		var a = i.contentPreamble, o = i.fallbackPreamble;
		if (a === null || o === null) return !1;
		switch (i.status) {
			case 1:
				if (Fe(e.renderState, a), e.byteSize += i.byteSize, t = i.completedSegments[0], !t) throw Error(r(391));
				return xr(e, t, n);
			case 5: if (e.trackedPostpones !== null) return !0;
			case 4: if (t.status === 1) return Fe(e.renderState, o), xr(e, t, n);
			default: return !0;
		}
	}
	function Cr(e) {
		if (e.completedRootSegment && e.completedPreambleSegments === null) {
			var t = [], n = e.byteSize, r = Sr(e, e.completedRootSegment, t), i = e.renderState.preamble;
			!1 === r || i.headChunks && i.bodyChunks ? e.completedPreambleSegments = t : e.byteSize = n;
		}
	}
	function wr(e, t, n, i) {
		switch (n.parentFlushed = !0, n.status) {
			case 0: n.id = e.nextSegmentId++;
			case 5: return i = n.id, n.lastPushedText = !1, n.textEmbedded = !1, e = e.renderState, t.push("<template id=\""), t.push(e.placeholderPrefix), e = i.toString(16), t.push(e), t.push("\"></template>");
			case 1:
				n.status = 2;
				var a = !0, o = n.chunks, s = 0;
				n = n.children;
				for (var c = 0; c < n.length; c++) {
					for (a = n[c]; s < a.index; s++) t.push(o[s]);
					a = Er(e, t, a, i);
				}
				for (; s < o.length - 1; s++) t.push(o[s]);
				return s < o.length && (a = t.push(o[s])), a;
			case 3: return !0;
			default: throw Error(r(390));
		}
	}
	var Tr = 0;
	function Er(e, t, n, i) {
		var a = n.boundary;
		if (a === null) return wr(e, t, n, i);
		if (a.parentFlushed = !0, a.status === 4) {
			var o = a.row;
			return o !== null && --o.pendingTasks === 0 && Jn(e, o), e.renderState.generateStaticMarkup || (a = a.errorDigest, t.push("<!--$!-->"), t.push("<template"), a && (t.push(" data-dgst=\""), a = I(a), t.push(a), t.push("\"")), t.push("></template>")), wr(e, t, n, i), e = e.renderState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
		}
		if (a.status !== 1) return a.status === 0 && (a.rootSegmentID = e.nextSegmentId++), 0 < a.completedSegments.length && e.partialBoundaries.push(a), Le(t, e.renderState, a.rootSegmentID), i && yt(i, a.fallbackState), wr(e, t, n, i), t.push("<!--/$-->");
		if (!Ar && Nn(e, a) && Tr + a.byteSize > e.progressiveChunkSize) return a.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(a), Le(t, e.renderState, a.rootSegmentID), wr(e, t, n, i), t.push("<!--/$-->");
		if (Tr += a.byteSize, i && yt(i, a.contentState), n = a.row, n !== null && Nn(e, a) && --n.pendingTasks === 0 && Jn(e, n), e.renderState.generateStaticMarkup || t.push("<!--$-->"), n = a.completedSegments, n.length !== 1) throw Error(r(391));
		return Er(e, t, n[0], i), e = e.renderState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
	}
	function Dr(e, t, n, r) {
		return Re(t, e.renderState, n.parentFormatContext, n.id), Er(e, t, n, r), ze(t, n.parentFormatContext);
	}
	function Or(e, t, n) {
		Tr = n.byteSize;
		for (var r = n.completedSegments, i = 0; i < r.length; i++) kr(e, t, n, r[i]);
		r.length = 0, r = n.row, r !== null && Nn(e, n) && --r.pendingTasks === 0 && Jn(e, r), Je(t, n.contentState, e.renderState), r = e.resumableState, e = e.renderState, i = n.rootSegmentID, n = n.contentState;
		var a = e.stylesToHoist;
		return e.stylesToHoist = !1, t.push(e.startInlineScript), t.push(">"), a ? (!(r.instructions & 4) && (r.instructions |= 4, t.push("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};")), !(r.instructions & 2) && (r.instructions |= 2, t.push("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};")), r.instructions & 8 ? t.push("$RR(\"") : (r.instructions |= 8, t.push("$RM=new Map;$RR=function(n,w,p){function u(q){this._p=null;q()}for(var r=new Map,t=document,h,b,e=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),v=[],k=0;b=e[k++];)\"not all\"===b.getAttribute(\"media\")?v.push(b):(\"LINK\"===b.tagName&&$RM.set(b.getAttribute(\"href\"),b),r.set(b.dataset.precedence,h=b));e=0;b=[];var l,a;for(k=!0;;){if(k){var f=p[e++];if(!f){k=!1;e=0;continue}var c=!1,m=0;var d=f[m++];if(a=$RM.get(d)){var g=a._p;c=!0}else{a=t.createElement(\"link\");a.href=d;a.rel=\n\"stylesheet\";for(a.dataset.precedence=l=f[m++];g=f[m++];)a.setAttribute(g,f[m++]);g=a._p=new Promise(function(q,x){a.onload=u.bind(a,q);a.onerror=u.bind(a,x)});$RM.set(d,a)}d=a.getAttribute(\"media\");!g||d&&!matchMedia(d).matches||b.push(g);if(c)continue}else{a=v[e++];if(!a)break;l=a.getAttribute(\"data-precedence\");a.removeAttribute(\"media\")}c=r.get(l)||h;c===h&&(h=a);r.set(l,a);c?c.parentNode.insertBefore(a,c.nextSibling):(c=t.head,c.insertBefore(a,c.firstChild))}if(p=document.getElementById(n))p.previousSibling.data=\n\"$~\";Promise.all(b).then($RC.bind(null,n,w),$RX.bind(null,n,\"CSS failed to load\"))};$RR(\""))) : (!(r.instructions & 2) && (r.instructions |= 2, t.push("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};")), t.push("$RC(\"")), r = i.toString(16), t.push(e.boundaryPrefix), t.push(r), t.push("\",\""), t.push(e.segmentPrefix), t.push(r), a ? (t.push("\","), tt(t, n)) : t.push("\""), n = t.push(")<\/script>"), Ie(t, e) && n;
	}
	function kr(e, t, n, i) {
		if (i.status === 2) return !0;
		var a = n.contentState, o = i.id;
		if (o === -1) {
			if ((i.id = n.rootSegmentID) === -1) throw Error(r(392));
			return Dr(e, t, i, a);
		}
		return o === n.rootSegmentID ? Dr(e, t, i, a) : (Dr(e, t, i, a), n = e.resumableState, e = e.renderState, t.push(e.startInlineScript), t.push(">"), n.instructions & 1 ? t.push("$RS(\"") : (n.instructions |= 1, t.push("$RS=function(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS(\"")), t.push(e.segmentPrefix), o = o.toString(16), t.push(o), t.push("\",\""), t.push(e.placeholderPrefix), t.push(o), t = t.push("\")<\/script>"), t);
	}
	var Ar = !1;
	function jr(e, t) {
		try {
			if (!(0 < e.pendingRootTasks)) {
				var n, r = e.completedRootSegment;
				if (r !== null) {
					if (r.status === 5) return;
					var i = e.completedPreambleSegments;
					if (i === null) return;
					Tr = e.byteSize;
					var a = e.resumableState, o = e.renderState, s = o.preamble, c = s.htmlChunks, l = s.headChunks, u;
					if (c) {
						for (u = 0; u < c.length; u++) t.push(c[u]);
						if (l) for (u = 0; u < l.length; u++) t.push(l[u]);
						else {
							var d = je("head");
							t.push(d), t.push(">");
						}
					} else if (l) for (u = 0; u < l.length; u++) t.push(l[u]);
					var f = o.charsetChunks;
					for (u = 0; u < f.length; u++) t.push(f[u]);
					f.length = 0, o.preconnects.forEach(q, t), o.preconnects.clear();
					var p = o.viewportChunks;
					for (u = 0; u < p.length; u++) t.push(p[u]);
					p.length = 0, o.fontPreloads.forEach(q, t), o.fontPreloads.clear(), o.highImagePreloads.forEach(q, t), o.highImagePreloads.clear(), ne = o, o.styles.forEach(Ze, t), ne = null;
					var m = o.importMapChunks;
					for (u = 0; u < m.length; u++) t.push(m[u]);
					m.length = 0, o.bootstrapScripts.forEach(q, t), o.scripts.forEach(q, t), o.scripts.clear(), o.bulkPreloads.forEach(q, t), o.bulkPreloads.clear(), a.instructions |= 32;
					var h = o.hoistableChunks;
					for (u = 0; u < h.length; u++) t.push(h[u]);
					for (a = h.length = 0; a < i.length; a++) {
						var g = i[a];
						for (o = 0; o < g.length; o++) Er(e, t, g[o], null);
					}
					var _ = e.renderState.preamble, v = _.headChunks;
					if (_.htmlChunks || v) {
						var y = Pe("head");
						t.push(y);
					}
					var b = _.bodyChunks;
					if (b) for (i = 0; i < b.length; i++) t.push(b[i]);
					Er(e, t, r, null), e.completedRootSegment = null;
					var x = e.renderState;
					if (e.allPendingTasks !== 0 || e.clientRenderedBoundaries.length !== 0 || e.completedBoundaries.length !== 0 || e.trackedPostpones !== null && (e.trackedPostpones.rootNodes.length !== 0 || e.trackedPostpones.rootSlots !== null)) {
						var S = e.resumableState;
						if (!(S.instructions & 64)) {
							if (S.instructions |= 64, t.push(x.startInlineScript), !(S.instructions & 32)) {
								S.instructions |= 32;
								var C = "_" + S.idPrefix + "R_";
								t.push(" id=\"");
								var w = I(C);
								t.push(w), t.push("\"");
							}
							t.push(">"), t.push("requestAnimationFrame(function(){$RT=performance.now()});"), t.push("<\/script>");
						}
					}
					Ie(t, x);
				}
				var T = e.renderState;
				r = 0;
				var E = T.viewportChunks;
				for (r = 0; r < E.length; r++) t.push(E[r]);
				E.length = 0, T.preconnects.forEach(q, t), T.preconnects.clear(), T.fontPreloads.forEach(q, t), T.fontPreloads.clear(), T.highImagePreloads.forEach(q, t), T.highImagePreloads.clear(), T.styles.forEach($e, t), T.scripts.forEach(q, t), T.scripts.clear(), T.bulkPreloads.forEach(q, t), T.bulkPreloads.clear();
				var D = T.hoistableChunks;
				for (r = 0; r < D.length; r++) t.push(D[r]);
				D.length = 0;
				var O = e.clientRenderedBoundaries;
				for (n = 0; n < O.length; n++) {
					var k = O[n];
					T = t;
					var A = e.resumableState, j = e.renderState, M = k.rootSegmentID, N = k.errorDigest;
					T.push(j.startInlineScript), T.push(">"), A.instructions & 4 ? T.push("$RX(\"") : (A.instructions |= 4, T.push("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};;$RX(\"")), T.push(j.boundaryPrefix);
					var P = M.toString(16);
					if (T.push(P), T.push("\""), N) {
						T.push(",");
						var F = Ve(N || "");
						T.push(F);
					}
					var L = T.push(")<\/script>");
					if (!L) {
						e.destination = null, n++, O.splice(0, n);
						return;
					}
				}
				O.splice(0, n);
				var ee = e.completedBoundaries;
				for (n = 0; n < ee.length; n++) if (!Or(e, t, ee[n])) {
					e.destination = null, n++, ee.splice(0, n);
					return;
				}
				ee.splice(0, n), Ar = !0;
				var R = e.partialBoundaries;
				for (n = 0; n < R.length; n++) {
					var z = R[n];
					a: {
						O = e, k = t, Tr = z.byteSize;
						var B = z.completedSegments;
						for (L = 0; L < B.length; L++) if (!kr(O, k, z, B[L])) {
							L++, B.splice(0, L);
							var V = !1;
							break a;
						}
						B.splice(0, L);
						var H = z.row;
						H !== null && H.together && z.pendingTasks === 1 && (H.pendingTasks === 1 ? Yn(O, H, H.hoistables) : H.pendingTasks--), V = Je(k, z.contentState, O.renderState);
					}
					if (!V) {
						e.destination = null, n++, R.splice(0, n);
						return;
					}
				}
				R.splice(0, n), Ar = !1;
				var U = e.completedBoundaries;
				for (n = 0; n < U.length; n++) if (!Or(e, t, U[n])) {
					e.destination = null, n++, U.splice(0, n);
					return;
				}
				U.splice(0, n);
			}
		} finally {
			Ar = !1, e.allPendingTasks === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && (e.flushScheduled = !1, n = e.resumableState, n.hasBody && (R = Pe("body"), t.push(R)), n.hasHtml && (n = Pe("html"), t.push(n)), e.status = 14, t.push(null), e.destination = null);
		}
	}
	function Mr(e) {
		if (!1 === e.flushScheduled && e.pingedTasks.length === 0 && e.destination !== null) {
			e.flushScheduled = !0;
			var t = e.destination;
			t ? jr(e, t) : e.flushScheduled = !1;
		}
	}
	function Nr(e, t) {
		if (e.status === 13) e.status = 14, t.destroy(e.fatalError);
		else if (e.status !== 14 && e.destination === null) {
			e.destination = t;
			try {
				jr(e, t);
			} catch (t) {
				Kn(e, t, {}), qn(e, t);
			}
		}
	}
	function Pr(e, t) {
		(e.status === 11 || e.status === 10) && (e.status = 12);
		try {
			var n = e.abortableTasks;
			if (0 < n.size) {
				var i = t === void 0 ? Error(r(432)) : typeof t == "object" && t && typeof t.then == "function" ? Error(r(530)) : t;
				e.fatalError = i, n.forEach(function(t) {
					return mr(t, e, i);
				}), n.clear();
			}
			e.destination !== null && jr(e, e.destination);
		} catch (t) {
			Kn(e, t, {}), qn(e, t);
		}
	}
	function Fr(e, t, n) {
		if (t === null) n.rootNodes.push(e);
		else {
			var r = n.workingMap, i = r.get(t);
			i === void 0 && (i = [
				t[1],
				t[2],
				[],
				null
			], r.set(t, i), Fr(i, t[0], n)), i[2].push(e);
		}
	}
	function Ir() {}
	function Lr(e, t, n, i) {
		var a = !1, o = null, s = "", c = !1;
		if (t = ae(t ? t.identifierPrefix : void 0), e = In(e, t, bt(t, n), W(0, null, 0, null), Infinity, Ir, void 0, function() {
			c = !0;
		}, void 0, void 0, void 0), e.flushScheduled = e.destination !== null, br(e), e.status === 10 && (e.status = 11), e.trackedPostpones === null && hr(e, e.pendingRootTasks === 0), Pr(e, i), Nr(e, {
			push: function(e) {
				return e !== null && (s += e), !0;
			},
			destroy: function(e) {
				a = !0, o = e;
			}
		}), a && o !== i) throw o;
		if (!c) throw Error(r(426));
		return s;
	}
	e.renderToStaticMarkup = function(e, t) {
		return Lr(e, t, !0, "The server used \"renderToStaticMarkup\" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to \"renderToReadableStream\" which supports Suspense on the server");
	}, e.renderToString = function(e, t) {
		return Lr(e, t, !1, "The server used \"renderToString\" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to \"renderToReadableStream\" which supports Suspense on the server");
	}, e.version = "19.2.6";
})), v = /* @__PURE__ */ o(((e) => {
	var t = u(), n = m();
	function r(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var i = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), l = Symbol.for("react.consumer"), d = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), h = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), v = Symbol.for("react.scope"), y = Symbol.for("react.activity"), b = Symbol.for("react.legacy_hidden"), x = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
	function w(e) {
		return typeof e != "object" || !e ? null : (e = C && e[C] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var T = Array.isArray;
	function E(e, t) {
		var n = e.length & 3, r = e.length - n, i = t;
		for (t = 0; t < r;) {
			var a = e.charCodeAt(t) & 255 | (e.charCodeAt(++t) & 255) << 8 | (e.charCodeAt(++t) & 255) << 16 | (e.charCodeAt(++t) & 255) << 24;
			++t, a = 3432918353 * (a & 65535) + ((3432918353 * (a >>> 16) & 65535) << 16) & 4294967295, a = a << 15 | a >>> 17, a = 461845907 * (a & 65535) + ((461845907 * (a >>> 16) & 65535) << 16) & 4294967295, i ^= a, i = i << 13 | i >>> 19, i = 5 * (i & 65535) + ((5 * (i >>> 16) & 65535) << 16) & 4294967295, i = (i & 65535) + 27492 + (((i >>> 16) + 58964 & 65535) << 16);
		}
		switch (a = 0, n) {
			case 3: a ^= (e.charCodeAt(t + 2) & 255) << 16;
			case 2: a ^= (e.charCodeAt(t + 1) & 255) << 8;
			case 1: a ^= e.charCodeAt(t) & 255, a = 3432918353 * (a & 65535) + ((3432918353 * (a >>> 16) & 65535) << 16) & 4294967295, a = a << 15 | a >>> 17, i ^= 461845907 * (a & 65535) + ((461845907 * (a >>> 16) & 65535) << 16) & 4294967295;
		}
		return i ^= e.length, i ^= i >>> 16, i = 2246822507 * (i & 65535) + ((2246822507 * (i >>> 16) & 65535) << 16) & 4294967295, i ^= i >>> 13, i = 3266489909 * (i & 65535) + ((3266489909 * (i >>> 16) & 65535) << 16) & 4294967295, (i ^ i >>> 16) >>> 0;
	}
	var D = new MessageChannel(), O = [];
	D.port1.onmessage = function() {
		var e = O.shift();
		e && e();
	};
	function k(e) {
		O.push(e), D.port2.postMessage(null);
	}
	function A(e) {
		setTimeout(function() {
			throw e;
		});
	}
	var j = Promise, M = typeof queueMicrotask == "function" ? queueMicrotask : function(e) {
		j.resolve(null).then(e).catch(A);
	}, N = null, P = 0;
	function F(e, t) {
		if (t.byteLength !== 0) if (2048 < t.byteLength) 0 < P && (e.enqueue(new Uint8Array(N.buffer, 0, P)), N = new Uint8Array(2048), P = 0), e.enqueue(t);
		else {
			var n = N.length - P;
			n < t.byteLength && (n === 0 ? e.enqueue(N) : (N.set(t.subarray(0, n), P), e.enqueue(N), t = t.subarray(n)), N = new Uint8Array(2048), P = 0), N.set(t, P), P += t.byteLength;
		}
	}
	function I(e, t) {
		return F(e, t), !0;
	}
	function L(e) {
		N && 0 < P && (e.enqueue(new Uint8Array(N.buffer, 0, P)), N = null, P = 0);
	}
	var ee = new TextEncoder();
	function R(e) {
		return ee.encode(e);
	}
	function z(e) {
		return ee.encode(e);
	}
	function B(e) {
		return e.byteLength;
	}
	function V(e, t) {
		typeof e.error == "function" ? e.error(t) : e.close();
	}
	var H = Object.assign, U = Object.prototype.hasOwnProperty, te = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ne = {}, re = {};
	function ie(e) {
		return U.call(re, e) ? !0 : U.call(ne, e) ? !1 : te.test(e) ? re[e] = !0 : (ne[e] = !0, !1);
	}
	var ae = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), W = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), oe = /["'&<>]/;
	function G(e) {
		if (typeof e == "boolean" || typeof e == "number" || typeof e == "bigint") return "" + e;
		e = "" + e;
		var t = oe.exec(e);
		if (t) {
			var n = "", r, i = 0;
			for (r = t.index; r < e.length; r++) {
				switch (e.charCodeAt(r)) {
					case 34:
						t = "&quot;";
						break;
					case 38:
						t = "&amp;";
						break;
					case 39:
						t = "&#x27;";
						break;
					case 60:
						t = "&lt;";
						break;
					case 62:
						t = "&gt;";
						break;
					default: continue;
				}
				i !== r && (n += e.slice(i, r)), i = r + 1, n += t;
			}
			e = i === r ? n : n + e.slice(i, r);
		}
		return e;
	}
	var se = /([A-Z])/g, ce = /^ms-/, le = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ue(e) {
		return le.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	var de = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, fe = n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, me = fe.d;
	fe.d = {
		f: me.f,
		r: me.r,
		D: mr,
		C: hr,
		L: gr,
		m: _r,
		X: yr,
		S: vr,
		M: br
	};
	var he = [], ge = null;
	z("\"></template>");
	var _e = z("<script"), K = z("<\/script>"), ve = z("<script src=\""), ye = z("<script type=\"module\" src=\""), be = z(" nonce=\""), xe = z(" integrity=\""), Se = z(" crossorigin=\""), Ce = z(" async=\"\"><\/script>"), we = z("<style"), Te = /(<\/|<)(s)(cript)/gi;
	function Ee(e, t, n, r) {
		return "" + t + (n === "s" ? "\\u0073" : "\\u0053") + r;
	}
	var De = z("<script type=\"importmap\">"), Oe = z("<\/script>");
	function ke(e, t, n, r, i, a) {
		n = typeof t == "string" ? t : t && t.script;
		var o = n === void 0 ? _e : z("<script nonce=\"" + G(n) + "\""), s = typeof t == "string" ? void 0 : t && t.style, c = s === void 0 ? we : z("<style nonce=\"" + G(s) + "\""), l = e.idPrefix, u = [], d = e.bootstrapScriptContent, f = e.bootstrapScripts, p = e.bootstrapModules;
		if (d !== void 0 && (u.push(o), or(u, e), u.push(rt, R(("" + d).replace(Te, Ee)), K)), d = [], r !== void 0 && (d.push(De), d.push(R(("" + JSON.stringify(r)).replace(Te, Ee))), d.push(Oe)), r = i ? {
			preconnects: "",
			fontPreloads: "",
			highImagePreloads: "",
			remainingCapacity: 2 + (typeof a == "number" ? a : 2e3)
		} : null, i = {
			placeholderPrefix: z(l + "P:"),
			segmentPrefix: z(l + "S:"),
			boundaryPrefix: z(l + "B:"),
			startInlineScript: o,
			startInlineStyle: c,
			preamble: je(),
			externalRuntimeScript: null,
			bootstrapChunks: u,
			importMapChunks: d,
			onHeaders: i,
			headers: r,
			resets: {
				font: {},
				dns: {},
				connect: {
					default: {},
					anonymous: {},
					credentials: {}
				},
				image: {},
				style: {}
			},
			charsetChunks: [],
			viewportChunks: [],
			hoistableChunks: [],
			preconnects: /* @__PURE__ */ new Set(),
			fontPreloads: /* @__PURE__ */ new Set(),
			highImagePreloads: /* @__PURE__ */ new Set(),
			styles: /* @__PURE__ */ new Map(),
			bootstrapScripts: /* @__PURE__ */ new Set(),
			scripts: /* @__PURE__ */ new Set(),
			bulkPreloads: /* @__PURE__ */ new Set(),
			preloads: {
				images: /* @__PURE__ */ new Map(),
				stylesheets: /* @__PURE__ */ new Map(),
				scripts: /* @__PURE__ */ new Map(),
				moduleScripts: /* @__PURE__ */ new Map()
			},
			nonce: {
				script: n,
				style: s
			},
			hoistableState: null,
			stylesToHoist: !1
		}, f !== void 0) for (r = 0; r < f.length; r++) l = f[r], s = o = void 0, c = {
			rel: "preload",
			as: "script",
			fetchPriority: "low",
			nonce: t
		}, typeof l == "string" ? c.href = a = l : (c.href = a = l.src, c.integrity = s = typeof l.integrity == "string" ? l.integrity : void 0, c.crossOrigin = o = typeof l == "string" || l.crossOrigin == null ? void 0 : l.crossOrigin === "use-credentials" ? "use-credentials" : ""), l = e, d = a, l.scriptResources[d] = null, l.moduleScriptResources[d] = null, l = [], ft(l, c), i.bootstrapScripts.add(l), u.push(ve, R(G(a)), qe), n && u.push(be, R(G(n)), qe), typeof s == "string" && u.push(xe, R(G(s)), qe), typeof o == "string" && u.push(Se, R(G(o)), qe), or(u, e), u.push(Ce);
		if (p !== void 0) for (t = 0; t < p.length; t++) s = p[t], a = r = void 0, o = {
			rel: "modulepreload",
			fetchPriority: "low",
			nonce: n
		}, typeof s == "string" ? o.href = f = s : (o.href = f = s.src, o.integrity = a = typeof s.integrity == "string" ? s.integrity : void 0, o.crossOrigin = r = typeof s == "string" || s.crossOrigin == null ? void 0 : s.crossOrigin === "use-credentials" ? "use-credentials" : ""), s = e, c = f, s.scriptResources[c] = null, s.moduleScriptResources[c] = null, s = [], ft(s, o), i.bootstrapScripts.add(s), u.push(ye, R(G(f)), qe), n && u.push(be, R(G(n)), qe), typeof a == "string" && u.push(xe, R(G(a)), qe), typeof r == "string" && u.push(Se, R(G(r)), qe), or(u, e), u.push(Ce);
		return i;
	}
	function Ae(e, t, n, r, i) {
		return {
			idPrefix: e === void 0 ? "" : e,
			nextFormID: 0,
			streamingFormat: 0,
			bootstrapScriptContent: n,
			bootstrapScripts: r,
			bootstrapModules: i,
			instructions: 0,
			hasBody: !1,
			hasHtml: !1,
			unknownResources: {},
			dnsResources: {},
			connectResources: {
				default: {},
				anonymous: {},
				credentials: {}
			},
			imageResources: {},
			styleResources: {},
			scriptResources: {},
			moduleUnknownResources: {},
			moduleScriptResources: {}
		};
	}
	function je() {
		return {
			htmlChunks: null,
			headChunks: null,
			bodyChunks: null
		};
	}
	function Me(e, t, n, r) {
		return {
			insertionMode: e,
			selectedValue: t,
			tagScope: n,
			viewTransition: r
		};
	}
	function Ne(e) {
		return Me(e === "http://www.w3.org/2000/svg" ? 4 : e === "http://www.w3.org/1998/Math/MathML" ? 5 : 0, null, 0, null);
	}
	function Pe(e, t, n) {
		var r = e.tagScope & -25;
		switch (t) {
			case "noscript": return Me(2, null, r | 1, null);
			case "select": return Me(2, n.value == null ? n.defaultValue : n.value, r, null);
			case "svg": return Me(4, null, r, null);
			case "picture": return Me(2, null, r | 2, null);
			case "math": return Me(5, null, r, null);
			case "foreignObject": return Me(2, null, r, null);
			case "table": return Me(6, null, r, null);
			case "thead":
			case "tbody":
			case "tfoot": return Me(7, null, r, null);
			case "colgroup": return Me(9, null, r, null);
			case "tr": return Me(8, null, r, null);
			case "head":
				if (2 > e.insertionMode) return Me(3, null, r, null);
				break;
			case "html": if (e.insertionMode === 0) return Me(1, null, r, null);
		}
		return 6 <= e.insertionMode || 2 > e.insertionMode ? Me(2, null, r, null) : e.tagScope === r ? e : Me(e.insertionMode, e.selectedValue, r, null);
	}
	function Fe(e) {
		return e === null ? null : {
			update: e.update,
			enter: "none",
			exit: "none",
			share: e.update,
			name: e.autoName,
			autoName: e.autoName,
			nameIdx: 0
		};
	}
	function Ie(e, t) {
		return t.tagScope & 32 && (e.instructions |= 128), Me(t.insertionMode, t.selectedValue, t.tagScope | 12, Fe(t.viewTransition));
	}
	function Le(e, t) {
		e = Fe(t.viewTransition);
		var n = t.tagScope | 16;
		return e !== null && e.share !== "none" && (n |= 64), Me(t.insertionMode, t.selectedValue, n, e);
	}
	var Re = z("<!-- -->");
	function ze(e, t, n, r) {
		return t === "" ? r : (r && e.push(Re), e.push(R(G(t))), !0);
	}
	var Be = /* @__PURE__ */ new Map(), Ve = z(" style=\""), He = z(":"), Ue = z(";");
	function We(e, t) {
		if (typeof t != "object") throw Error(r(62));
		var n = !0, i;
		for (i in t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null && typeof a != "boolean" && a !== "") {
				if (i.indexOf("--") === 0) {
					var o = R(G(i));
					a = R(G(("" + a).trim()));
				} else o = Be.get(i), o === void 0 && (o = z(G(i.replace(se, "-$1").toLowerCase().replace(ce, "-ms-"))), Be.set(i, o)), a = typeof a == "number" ? a === 0 || ae.has(i) ? R("" + a) : R(a + "px") : R(G(("" + a).trim()));
				n ? (n = !1, e.push(Ve, o, He, a)) : e.push(Ue, o, He, a);
			}
		}
		n || e.push(qe);
	}
	var Ge = z(" "), Ke = z("=\""), qe = z("\""), Je = z("=\"\"");
	function q(e, t, n) {
		n && typeof n != "function" && typeof n != "symbol" && e.push(Ge, R(t), Je);
	}
	function Ye(e, t, n) {
		typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && e.push(Ge, R(t), Ke, R(G(n)), qe);
	}
	var Xe = z(G("javascript:throw new Error('React form unexpectedly submitted.')")), Ze = z("<input type=\"hidden\"");
	function Qe(e, t) {
		this.push(Ze), $e(e), Ye(this, "name", t), Ye(this, "value", e), this.push(it);
	}
	function $e(e) {
		if (typeof e != "string") throw Error(r(480));
	}
	function et(e, t) {
		if (typeof t.$$FORM_ACTION == "function") {
			var n = e.nextFormID++;
			e = e.idPrefix + n;
			try {
				var r = t.$$FORM_ACTION(e);
				return r && r.data?.forEach($e), r;
			} catch (e) {
				if (typeof e == "object" && e && typeof e.then == "function") throw e;
			}
		}
		return null;
	}
	function tt(e, t, n, r, i, a, o, s) {
		var c = null;
		if (typeof r == "function") {
			var l = et(t, r);
			l === null ? (e.push(Ge, R("formAction"), Ke, Xe, qe), o = a = i = r = s = null, lt(t, n)) : (s = l.name, r = l.action || "", i = l.encType, a = l.method, o = l.target, c = l.data);
		}
		return s != null && nt(e, "name", s), r != null && nt(e, "formAction", r), i != null && nt(e, "formEncType", i), a != null && nt(e, "formMethod", a), o != null && nt(e, "formTarget", o), c;
	}
	function nt(e, t, n) {
		switch (t) {
			case "className":
				Ye(e, "class", n);
				break;
			case "tabIndex":
				Ye(e, "tabindex", n);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ye(e, t, n);
				break;
			case "style":
				We(e, n);
				break;
			case "src":
			case "href": if (n === "") break;
			case "action":
			case "formAction":
				if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") break;
				n = ue("" + n), e.push(Ge, R(t), Ke, R(G(n)), qe);
				break;
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "ref": break;
			case "autoFocus":
			case "multiple":
			case "muted":
				q(e, t.toLowerCase(), n);
				break;
			case "xlinkHref":
				if (typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") break;
				n = ue("" + n), e.push(Ge, R("xlink:href"), Ke, R(G(n)), qe);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				typeof n != "function" && typeof n != "symbol" && e.push(Ge, R(t), Ke, R(G(n)), qe);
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
				n && typeof n != "function" && typeof n != "symbol" && e.push(Ge, R(t), Je);
				break;
			case "capture":
			case "download":
				!0 === n ? e.push(Ge, R(t), Je) : !1 !== n && typeof n != "function" && typeof n != "symbol" && e.push(Ge, R(t), Ke, R(G(n)), qe);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n && e.push(Ge, R(t), Ke, R(G(n)), qe);
				break;
			case "rowSpan":
			case "start":
				typeof n == "function" || typeof n == "symbol" || isNaN(n) || e.push(Ge, R(t), Ke, R(G(n)), qe);
				break;
			case "xlinkActuate":
				Ye(e, "xlink:actuate", n);
				break;
			case "xlinkArcrole":
				Ye(e, "xlink:arcrole", n);
				break;
			case "xlinkRole":
				Ye(e, "xlink:role", n);
				break;
			case "xlinkShow":
				Ye(e, "xlink:show", n);
				break;
			case "xlinkTitle":
				Ye(e, "xlink:title", n);
				break;
			case "xlinkType":
				Ye(e, "xlink:type", n);
				break;
			case "xmlBase":
				Ye(e, "xml:base", n);
				break;
			case "xmlLang":
				Ye(e, "xml:lang", n);
				break;
			case "xmlSpace":
				Ye(e, "xml:space", n);
				break;
			default: if ((!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = W.get(t) || t, ie(t))) {
				switch (typeof n) {
					case "function":
					case "symbol": return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") return;
				}
				e.push(Ge, R(t), Ke, R(G(n)), qe);
			}
		}
	}
	var rt = z(">"), it = z("/>");
	function at(e, t, n) {
		if (t != null) {
			if (n != null) throw Error(r(60));
			if (typeof t != "object" || !("__html" in t)) throw Error(r(61));
			t = t.__html, t != null && e.push(R("" + t));
		}
	}
	function ot(e) {
		var n = "";
		return t.Children.forEach(e, function(e) {
			e != null && (n += e);
		}), n;
	}
	var st = z(" selected=\"\""), ct = z("addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var c=a.target,d=a.submitter,e=c.action,b=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(e=f,b=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===e&&(a.preventDefault(),b?(a=document.createElement(\"input\"),a.name=b.name,a.value=b.value,b.parentNode.insertBefore(a,b),b=new FormData(c),a.parentNode.removeChild(a)):b=new FormData(c),a=c.ownerDocument||c,(a.$$reactFormReplay=a.$$reactFormReplay||[]).push(c,d,b))}});");
	function lt(e, t) {
		if (!(e.instructions & 16)) {
			e.instructions |= 16;
			var n = t.preamble, r = t.bootstrapChunks;
			(n.htmlChunks || n.headChunks) && r.length === 0 ? (r.push(t.startInlineScript), or(r, e), r.push(rt, ct, K)) : r.unshift(t.startInlineScript, rt, ct, K);
		}
	}
	var ut = z("<!--F!-->"), dt = z("<!--F-->");
	function ft(e, t) {
		for (var n in e.push(Et("link")), t) if (U.call(t, n)) {
			var i = t[n];
			if (i != null) switch (n) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(r(399, "link"));
				default: nt(e, n, i);
			}
		}
		return e.push(it), null;
	}
	var pt = /(<\/|<)(s)(tyle)/gi;
	function mt(e, t, n, r) {
		return "" + t + (n === "s" ? "\\73 " : "\\53 ") + r;
	}
	function ht(e, t, n) {
		for (var i in e.push(Et(n)), t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(r(399, n));
				default: nt(e, i, a);
			}
		}
		return e.push(it), null;
	}
	function gt(e, t) {
		e.push(Et("title"));
		var n = null, r = null, i;
		for (i in t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: nt(e, i, a);
			}
		}
		return e.push(rt), t = Array.isArray(n) ? 2 > n.length ? n[0] : null : n, typeof t != "function" && typeof t != "symbol" && t != null && e.push(R(G("" + t))), at(e, r, n), e.push(At("title")), null;
	}
	var _t = z("<!--head-->"), vt = z("<!--body-->"), yt = z("<!--html-->");
	function bt(e, t) {
		e.push(Et("script"));
		var n = null, r = null, i;
		for (i in t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: nt(e, i, a);
			}
		}
		return e.push(rt), at(e, r, n), typeof n == "string" && e.push(R(("" + n).replace(Te, Ee))), e.push(At("script")), null;
	}
	function xt(e, t, n) {
		e.push(Et(n));
		var r = n = null, i;
		for (i in t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: nt(e, i, a);
			}
		}
		return e.push(rt), at(e, r, n), n;
	}
	function St(e, t, n) {
		e.push(Et(n));
		var r = n = null, i;
		for (i in t) if (U.call(t, i)) {
			var a = t[i];
			if (a != null) switch (i) {
				case "children":
					n = a;
					break;
				case "dangerouslySetInnerHTML":
					r = a;
					break;
				default: nt(e, i, a);
			}
		}
		return e.push(rt), at(e, r, n), typeof n == "string" ? (e.push(R(G(n))), null) : n;
	}
	var Ct = z("\n"), wt = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Tt = /* @__PURE__ */ new Map();
	function Et(e) {
		var t = Tt.get(e);
		if (t === void 0) {
			if (!wt.test(e)) throw Error(r(65, e));
			t = z("<" + e), Tt.set(e, t);
		}
		return t;
	}
	var Dt = z("<!DOCTYPE html>");
	function Ot(e, t, n, i, a, o, s, c, l) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path": break;
			case "a":
				e.push(Et("a"));
				var u = null, d = null, f;
				for (f in n) if (U.call(n, f)) {
					var p = n[f];
					if (p != null) switch (f) {
						case "children":
							u = p;
							break;
						case "dangerouslySetInnerHTML":
							d = p;
							break;
						case "href":
							p === "" ? Ye(e, "href", "") : nt(e, f, p);
							break;
						default: nt(e, f, p);
					}
				}
				if (e.push(rt), at(e, d, u), typeof u == "string") {
					e.push(R(G(u)));
					var m = null;
				} else m = u;
				return m;
			case "g":
			case "p":
			case "li": break;
			case "select":
				e.push(Et("select"));
				var h = null, g = null, _;
				for (_ in n) if (U.call(n, _)) {
					var v = n[_];
					if (v != null) switch (_) {
						case "children":
							h = v;
							break;
						case "dangerouslySetInnerHTML":
							g = v;
							break;
						case "defaultValue":
						case "value": break;
						default: nt(e, _, v);
					}
				}
				return e.push(rt), at(e, g, h), h;
			case "option":
				var y = c.selectedValue;
				e.push(Et("option"));
				var b = null, x = null, S = null, C = null, w;
				for (w in n) if (U.call(n, w)) {
					var E = n[w];
					if (E != null) switch (w) {
						case "children":
							b = E;
							break;
						case "selected":
							S = E;
							break;
						case "dangerouslySetInnerHTML":
							C = E;
							break;
						case "value": x = E;
						default: nt(e, w, E);
					}
				}
				if (y != null) {
					var D = x === null ? ot(b) : "" + x;
					if (T(y)) {
						for (var O = 0; O < y.length; O++) if ("" + y[O] === D) {
							e.push(st);
							break;
						}
					} else "" + y === D && e.push(st);
				} else S && e.push(st);
				return e.push(rt), at(e, C, b), b;
			case "textarea":
				e.push(Et("textarea"));
				var k = null, A = null, j = null, M;
				for (M in n) if (U.call(n, M)) {
					var N = n[M];
					if (N != null) switch (M) {
						case "children":
							j = N;
							break;
						case "value":
							k = N;
							break;
						case "defaultValue":
							A = N;
							break;
						case "dangerouslySetInnerHTML": throw Error(r(91));
						default: nt(e, M, N);
					}
				}
				if (k === null && A !== null && (k = A), e.push(rt), j != null) {
					if (k != null) throw Error(r(92));
					if (T(j)) {
						if (1 < j.length) throw Error(r(93));
						k = "" + j[0];
					}
					k = "" + j;
				}
				return typeof k == "string" && k[0] === "\n" && e.push(Ct), k !== null && e.push(R(G("" + k))), null;
			case "input":
				e.push(Et("input"));
				var P = null, F = null, I = null, L = null, ee = null, z = null, B = null, V = null, te = null, ne;
				for (ne in n) if (U.call(n, ne)) {
					var re = n[ne];
					if (re != null) switch (ne) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(r(399, "input"));
						case "name":
							P = re;
							break;
						case "formAction":
							F = re;
							break;
						case "formEncType":
							I = re;
							break;
						case "formMethod":
							L = re;
							break;
						case "formTarget":
							ee = re;
							break;
						case "defaultChecked":
							te = re;
							break;
						case "defaultValue":
							B = re;
							break;
						case "checked":
							V = re;
							break;
						case "value":
							z = re;
							break;
						default: nt(e, ne, re);
					}
				}
				var ae = tt(e, i, a, F, I, L, ee, P);
				return V === null ? te !== null && q(e, "checked", te) : q(e, "checked", V), z === null ? B !== null && nt(e, "value", B) : nt(e, "value", z), e.push(it), ae?.forEach(Qe, e), null;
			case "button":
				e.push(Et("button"));
				var W = null, oe = null, se = null, ce = null, le = null, de = null, fe = null, pe;
				for (pe in n) if (U.call(n, pe)) {
					var me = n[pe];
					if (me != null) switch (pe) {
						case "children":
							W = me;
							break;
						case "dangerouslySetInnerHTML":
							oe = me;
							break;
						case "name":
							se = me;
							break;
						case "formAction":
							ce = me;
							break;
						case "formEncType":
							le = me;
							break;
						case "formMethod":
							de = me;
							break;
						case "formTarget":
							fe = me;
							break;
						default: nt(e, pe, me);
					}
				}
				var ge = tt(e, i, a, ce, le, de, fe, se);
				if (e.push(rt), ge?.forEach(Qe, e), at(e, oe, W), typeof W == "string") {
					e.push(R(G(W)));
					var _e = null;
				} else _e = W;
				return _e;
			case "form":
				e.push(Et("form"));
				var K = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce;
				for (Ce in n) if (U.call(n, Ce)) {
					var we = n[Ce];
					if (we != null) switch (Ce) {
						case "children":
							K = we;
							break;
						case "dangerouslySetInnerHTML":
							ve = we;
							break;
						case "action":
							ye = we;
							break;
						case "encType":
							be = we;
							break;
						case "method":
							xe = we;
							break;
						case "target":
							Se = we;
							break;
						default: nt(e, Ce, we);
					}
				}
				var Te = null, Ee = null;
				if (typeof ye == "function") {
					var De = et(i, ye);
					De === null ? (e.push(Ge, R("action"), Ke, Xe, qe), Se = xe = be = ye = null, lt(i, a)) : (ye = De.action || "", be = De.encType, xe = De.method, Se = De.target, Te = De.data, Ee = De.name);
				}
				if (ye != null && nt(e, "action", ye), be != null && nt(e, "encType", be), xe != null && nt(e, "method", xe), Se != null && nt(e, "target", Se), e.push(rt), Ee !== null && (e.push(Ze), Ye(e, "name", Ee), e.push(it), Te?.forEach(Qe, e)), at(e, ve, K), typeof K == "string") {
					e.push(R(G(K)));
					var Oe = null;
				} else Oe = K;
				return Oe;
			case "menuitem":
				for (var ke in e.push(Et("menuitem")), n) if (U.call(n, ke)) {
					var Ae = n[ke];
					if (Ae != null) switch (ke) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(r(400));
						default: nt(e, ke, Ae);
					}
				}
				return e.push(rt), null;
			case "object":
				e.push(Et("object"));
				var je = null, Me = null, Ne;
				for (Ne in n) if (U.call(n, Ne)) {
					var Pe = n[Ne];
					if (Pe != null) switch (Ne) {
						case "children":
							je = Pe;
							break;
						case "dangerouslySetInnerHTML":
							Me = Pe;
							break;
						case "data":
							var Fe = ue("" + Pe);
							if (Fe === "") break;
							e.push(Ge, R("data"), Ke, R(G(Fe)), qe);
							break;
						default: nt(e, Ne, Pe);
					}
				}
				if (e.push(rt), at(e, Me, je), typeof je == "string") {
					e.push(R(G(je)));
					var Ie = null;
				} else Ie = je;
				return Ie;
			case "title":
				var Le = c.tagScope & 1, ze = c.tagScope & 4;
				if (c.insertionMode === 4 || Le || n.itemProp != null) var Be = gt(e, n);
				else ze ? Be = null : (gt(a.hoistableChunks, n), Be = void 0);
				return Be;
			case "link":
				var Ve = c.tagScope & 1, He = c.tagScope & 4, Ue = n.rel, Je = n.href, $e = n.precedence;
				if (c.insertionMode === 4 || Ve || n.itemProp != null || typeof Ue != "string" || typeof Je != "string" || Je === "") {
					ft(e, n);
					var ct = null;
				} else if (n.rel === "stylesheet") if (typeof $e != "string" || n.disabled != null || n.onLoad || n.onError) ct = ft(e, n);
				else {
					var ut = a.styles.get($e), dt = i.styleResources.hasOwnProperty(Je) ? i.styleResources[Je] : void 0;
					if (dt !== null) {
						i.styleResources[Je] = null, ut || (ut = {
							precedence: R(G($e)),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, a.styles.set($e, ut));
						var wt = {
							state: 0,
							props: H({}, n, {
								"data-precedence": n.precedence,
								precedence: null
							})
						};
						if (dt) {
							dt.length === 2 && xr(wt.props, dt);
							var Tt = a.preloads.stylesheets.get(Je);
							Tt && 0 < Tt.length ? Tt.length = 0 : wt.state = 1;
						}
						ut.sheets.set(Je, wt), s && s.stylesheets.add(wt);
					} else if (ut) {
						var Ot = ut.sheets.get(Je);
						Ot && s && s.stylesheets.add(Ot);
					}
					l && e.push(Re), ct = null;
				}
				else n.onLoad || n.onError ? ct = ft(e, n) : (l && e.push(Re), ct = He ? null : ft(a.hoistableChunks, n));
				return ct;
			case "script":
				var kt = c.tagScope & 1, jt = n.async;
				if (typeof n.src != "string" || !n.src || !jt || typeof jt == "function" || typeof jt == "symbol" || n.onLoad || n.onError || c.insertionMode === 4 || kt || n.itemProp != null) var Mt = bt(e, n);
				else {
					var Nt = n.src;
					if (n.type === "module") var Pt = i.moduleScriptResources, Ft = a.preloads.moduleScripts;
					else Pt = i.scriptResources, Ft = a.preloads.scripts;
					var It = Pt.hasOwnProperty(Nt) ? Pt[Nt] : void 0;
					if (It !== null) {
						Pt[Nt] = null;
						var Lt = n;
						if (It) {
							It.length === 2 && (Lt = H({}, n), xr(Lt, It));
							var Rt = Ft.get(Nt);
							Rt && (Rt.length = 0);
						}
						var zt = [];
						a.scripts.add(zt), bt(zt, Lt);
					}
					l && e.push(Re), Mt = null;
				}
				return Mt;
			case "style":
				var Bt = c.tagScope & 1, Vt = n.precedence, Ht = n.href, Ut = n.nonce;
				if (c.insertionMode === 4 || Bt || n.itemProp != null || typeof Vt != "string" || typeof Ht != "string" || Ht === "") {
					e.push(Et("style"));
					var Wt = null, Gt = null, Kt;
					for (Kt in n) if (U.call(n, Kt)) {
						var qt = n[Kt];
						if (qt != null) switch (Kt) {
							case "children":
								Wt = qt;
								break;
							case "dangerouslySetInnerHTML":
								Gt = qt;
								break;
							default: nt(e, Kt, qt);
						}
					}
					e.push(rt);
					var Jt = Array.isArray(Wt) ? 2 > Wt.length ? Wt[0] : null : Wt;
					typeof Jt != "function" && typeof Jt != "symbol" && Jt != null && e.push(R(("" + Jt).replace(pt, mt))), at(e, Gt, Wt), e.push(At("style"));
					var Yt = null;
				} else {
					var Xt = a.styles.get(Vt);
					if ((i.styleResources.hasOwnProperty(Ht) ? i.styleResources[Ht] : void 0) !== null) {
						i.styleResources[Ht] = null, Xt || (Xt = {
							precedence: R(G(Vt)),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, a.styles.set(Vt, Xt));
						var Zt = a.nonce.style;
						if (!Zt || Zt === Ut) {
							Xt.hrefs.push(R(G(Ht)));
							var Qt = Xt.rules, J = null, $t = null, en;
							for (en in n) if (U.call(n, en)) {
								var tn = n[en];
								if (tn != null) switch (en) {
									case "children":
										J = tn;
										break;
									case "dangerouslySetInnerHTML": $t = tn;
								}
							}
							var nn = Array.isArray(J) ? 2 > J.length ? J[0] : null : J;
							typeof nn != "function" && typeof nn != "symbol" && nn != null && Qt.push(R(("" + nn).replace(pt, mt))), at(Qt, $t, J);
						}
					}
					Xt && s && s.styles.add(Xt), l && e.push(Re), Yt = void 0;
				}
				return Yt;
			case "meta":
				var rn = c.tagScope & 1, an = c.tagScope & 4;
				if (c.insertionMode === 4 || rn || n.itemProp != null) var on = ht(e, n, "meta");
				else l && e.push(Re), on = an ? null : typeof n.charSet == "string" ? ht(a.charsetChunks, n, "meta") : n.name === "viewport" ? ht(a.viewportChunks, n, "meta") : ht(a.hoistableChunks, n, "meta");
				return on;
			case "listing":
			case "pre":
				e.push(Et(t));
				var sn = null, cn = null, ln;
				for (ln in n) if (U.call(n, ln)) {
					var un = n[ln];
					if (un != null) switch (ln) {
						case "children":
							sn = un;
							break;
						case "dangerouslySetInnerHTML":
							cn = un;
							break;
						default: nt(e, ln, un);
					}
				}
				if (e.push(rt), cn != null) {
					if (sn != null) throw Error(r(60));
					if (typeof cn != "object" || !("__html" in cn)) throw Error(r(61));
					var dn = cn.__html;
					dn != null && (typeof dn == "string" && 0 < dn.length && dn[0] === "\n" ? e.push(Ct, R(dn)) : e.push(R("" + dn)));
				}
				return typeof sn == "string" && sn[0] === "\n" && e.push(Ct), sn;
			case "img":
				var fn = c.tagScope & 3, pn = n.src, mn = n.srcSet;
				if (!(n.loading === "lazy" || !pn && !mn || typeof pn != "string" && pn != null || typeof mn != "string" && mn != null || n.fetchPriority === "low" || fn) && (typeof pn != "string" || pn[4] !== ":" || pn[0] !== "d" && pn[0] !== "D" || pn[1] !== "a" && pn[1] !== "A" || pn[2] !== "t" && pn[2] !== "T" || pn[3] !== "a" && pn[3] !== "A") && (typeof mn != "string" || mn[4] !== ":" || mn[0] !== "d" && mn[0] !== "D" || mn[1] !== "a" && mn[1] !== "A" || mn[2] !== "t" && mn[2] !== "T" || mn[3] !== "a" && mn[3] !== "A")) {
					s !== null && c.tagScope & 64 && (s.suspenseyImages = !0);
					var hn = typeof n.sizes == "string" ? n.sizes : void 0, gn = mn ? mn + "\n" + (hn || "") : pn, _n = a.preloads.images, vn = _n.get(gn);
					if (vn) (n.fetchPriority === "high" || 10 > a.highImagePreloads.size) && (_n.delete(gn), a.highImagePreloads.add(vn));
					else if (!i.imageResources.hasOwnProperty(gn)) {
						i.imageResources[gn] = he;
						var yn = n.crossOrigin, bn = typeof yn == "string" ? yn === "use-credentials" ? yn : "" : void 0, xn = a.headers, Sn;
						xn && 0 < xn.remainingCapacity && typeof n.srcSet != "string" && (n.fetchPriority === "high" || 500 > xn.highImagePreloads.length) && (Sn = Sr(pn, "image", {
							imageSrcSet: n.srcSet,
							imageSizes: n.sizes,
							crossOrigin: bn,
							integrity: n.integrity,
							nonce: n.nonce,
							type: n.type,
							fetchPriority: n.fetchPriority,
							referrerPolicy: n.refererPolicy
						}), 0 <= (xn.remainingCapacity -= Sn.length + 2)) ? (a.resets.image[gn] = he, xn.highImagePreloads && (xn.highImagePreloads += ", "), xn.highImagePreloads += Sn) : (vn = [], ft(vn, {
							rel: "preload",
							as: "image",
							href: mn ? void 0 : pn,
							imageSrcSet: mn,
							imageSizes: hn,
							crossOrigin: bn,
							integrity: n.integrity,
							type: n.type,
							fetchPriority: n.fetchPriority,
							referrerPolicy: n.referrerPolicy
						}), n.fetchPriority === "high" || 10 > a.highImagePreloads.size ? a.highImagePreloads.add(vn) : (a.bulkPreloads.add(vn), _n.set(gn, vn)));
					}
				}
				return ht(e, n, "img");
			case "base":
			case "area":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "param":
			case "source":
			case "track":
			case "wbr": return ht(e, n, t);
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": break;
			case "head":
				if (2 > c.insertionMode) {
					var Cn = o || a.preamble;
					if (Cn.headChunks) throw Error(r(545, "`<head>`"));
					o !== null && e.push(_t), Cn.headChunks = [];
					var wn = xt(Cn.headChunks, n, "head");
				} else wn = St(e, n, "head");
				return wn;
			case "body":
				if (2 > c.insertionMode) {
					var Tn = o || a.preamble;
					if (Tn.bodyChunks) throw Error(r(545, "`<body>`"));
					o !== null && e.push(vt), Tn.bodyChunks = [];
					var En = xt(Tn.bodyChunks, n, "body");
				} else En = St(e, n, "body");
				return En;
			case "html":
				if (c.insertionMode === 0) {
					var Dn = o || a.preamble;
					if (Dn.htmlChunks) throw Error(r(545, "`<html>`"));
					o !== null && e.push(yt), Dn.htmlChunks = [Dt];
					var On = xt(Dn.htmlChunks, n, "html");
				} else On = St(e, n, "html");
				return On;
			default: if (t.indexOf("-") !== -1) {
				e.push(Et(t));
				var kn = null, An = null, jn;
				for (jn in n) if (U.call(n, jn)) {
					var Mn = n[jn];
					if (Mn != null) {
						var Nn = jn;
						switch (jn) {
							case "children":
								kn = Mn;
								break;
							case "dangerouslySetInnerHTML":
								An = Mn;
								break;
							case "style":
								We(e, Mn);
								break;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "ref": break;
							case "className": Nn = "class";
							default: if (ie(jn) && typeof Mn != "function" && typeof Mn != "symbol" && !1 !== Mn) {
								if (!0 === Mn) Mn = "";
								else if (typeof Mn == "object") continue;
								e.push(Ge, R(Nn), Ke, R(G(Mn)), qe);
							}
						}
					}
				}
				return e.push(rt), at(e, An, kn), kn;
			}
		}
		return St(e, n, t);
	}
	var kt = /* @__PURE__ */ new Map();
	function At(e) {
		var t = kt.get(e);
		return t === void 0 && (t = z("</" + e + ">"), kt.set(e, t)), t;
	}
	function jt(e, t) {
		e = e.preamble, e.htmlChunks === null && t.htmlChunks && (e.htmlChunks = t.htmlChunks), e.headChunks === null && t.headChunks && (e.headChunks = t.headChunks), e.bodyChunks === null && t.bodyChunks && (e.bodyChunks = t.bodyChunks);
	}
	function Mt(e, t) {
		t = t.bootstrapChunks;
		for (var n = 0; n < t.length - 1; n++) F(e, t[n]);
		return n < t.length ? (n = t[n], t.length = 0, I(e, n)) : !0;
	}
	var Nt = z("requestAnimationFrame(function(){$RT=performance.now()});"), Pt = z("<template id=\""), Ft = z("\"></template>"), It = z("<!--&-->"), Lt = z("<!--/&-->"), Rt = z("<!--$-->"), zt = z("<!--$?--><template id=\""), Bt = z("\"></template>"), Vt = z("<!--$!-->"), Ht = z("<!--/$-->"), Ut = z("<template"), Wt = z("\""), Gt = z(" data-dgst=\"");
	z(" data-msg=\""), z(" data-stck=\""), z(" data-cstck=\"");
	var Kt = z("></template>");
	function qt(e, t, n) {
		if (F(e, zt), n === null) throw Error(r(395));
		return F(e, t.boundaryPrefix), F(e, R(n.toString(16))), I(e, Bt);
	}
	var Jt = z("<div hidden id=\""), Yt = z("\">"), Xt = z("</div>"), Zt = z("<svg aria-hidden=\"true\" style=\"display:none\" id=\""), Qt = z("\">"), J = z("</svg>"), $t = z("<math aria-hidden=\"true\" style=\"display:none\" id=\""), en = z("\">"), tn = z("</math>"), nn = z("<table hidden id=\""), rn = z("\">"), an = z("</table>"), on = z("<table hidden><tbody id=\""), sn = z("\">"), cn = z("</tbody></table>"), ln = z("<table hidden><tr id=\""), un = z("\">"), dn = z("</tr></table>"), fn = z("<table hidden><colgroup id=\""), pn = z("\">"), mn = z("</colgroup></table>");
	function hn(e, t, n, i) {
		switch (n.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return F(e, Jt), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, Yt);
			case 4: return F(e, Zt), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, Qt);
			case 5: return F(e, $t), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, en);
			case 6: return F(e, nn), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, rn);
			case 7: return F(e, on), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, sn);
			case 8: return F(e, ln), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, un);
			case 9: return F(e, fn), F(e, t.segmentPrefix), F(e, R(i.toString(16))), I(e, pn);
			default: throw Error(r(397));
		}
	}
	function gn(e, t) {
		switch (t.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return I(e, Xt);
			case 4: return I(e, J);
			case 5: return I(e, tn);
			case 6: return I(e, an);
			case 7: return I(e, cn);
			case 8: return I(e, dn);
			case 9: return I(e, mn);
			default: throw Error(r(397));
		}
	}
	var _n = z("$RS=function(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS(\""), vn = z("$RS(\""), yn = z("\",\""), bn = z("\")<\/script>");
	z("<template data-rsi=\"\" data-sid=\""), z("\" data-pid=\"");
	var xn = z("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};");
	R("$RV=function(A,g){function k(a,b){var e=a.getAttribute(b);e&&(b=a.style,l.push(a,b.viewTransitionName,b.viewTransitionClass),\"auto\"!==e&&(b.viewTransitionClass=e),(a=a.getAttribute(\"vt-name\"))||(a=\"_T_\"+K++ +\"_\"),b.viewTransitionName=a,B=!0)}var B=!1,K=0,l=[];try{var f=document.__reactViewTransition;if(f){f.finished.finally($RV.bind(null,g));return}var m=new Map;for(f=1;f<g.length;f+=2)for(var h=g[f].querySelectorAll(\"[vt-share]\"),d=0;d<h.length;d++){var c=h[d];m.set(c.getAttribute(\"vt-name\"),c)}var u=[];for(h=0;h<g.length;h+=2){var C=g[h],x=C.parentNode;if(x){var v=x.getBoundingClientRect();if(v.left||v.top||v.width||v.height){c=C;for(f=0;c;){if(8===c.nodeType){var r=c.data;if(\"/$\"===r)if(0===f)break;else f--;else\"$\"!==r&&\"$?\"!==r&&\"$~\"!==r&&\"$!\"!==r||f++}else if(1===c.nodeType){d=c;var D=d.getAttribute(\"vt-name\"),y=m.get(D);k(d,y?\"vt-share\":\"vt-exit\");y&&(k(y,\"vt-share\"),m.set(D,null));var E=d.querySelectorAll(\"[vt-share]\");for(d=0;d<E.length;d++){var F=E[d],G=F.getAttribute(\"vt-name\"),\nH=m.get(G);H&&(k(F,\"vt-share\"),k(H,\"vt-share\"),m.set(G,null))}}c=c.nextSibling}for(var I=g[h+1],t=I.firstElementChild;t;)null!==m.get(t.getAttribute(\"vt-name\"))&&k(t,\"vt-enter\"),t=t.nextElementSibling;c=x;do for(var n=c.firstElementChild;n;){var J=n.getAttribute(\"vt-update\");J&&\"none\"!==J&&!l.includes(n)&&k(n,\"vt-update\");n=n.nextElementSibling}while((c=c.parentNode)&&1===c.nodeType&&\"none\"!==c.getAttribute(\"vt-update\"));u.push.apply(u,I.querySelectorAll('img[src]:not([loading=\"lazy\"])'))}}}if(B){var z=\ndocument.__reactViewTransition=document.startViewTransition({update:function(){A(g);for(var a=[document.documentElement.clientHeight,document.fonts.ready],b={},e=0;e<u.length;b={g:b.g},e++)if(b.g=u[e],!b.g.complete){var p=b.g.getBoundingClientRect();0<p.bottom&&0<p.right&&p.top<window.innerHeight&&p.left<window.innerWidth&&(p=new Promise(function(w){return function(q){w.g.addEventListener(\"load\",q);w.g.addEventListener(\"error\",q)}}(b)),a.push(p))}return Promise.race([Promise.all(a),new Promise(function(w){var q=\nperformance.now();setTimeout(w,2300>q&&2E3<q?2300-q:500)})])},types:[]});z.ready.finally(function(){for(var a=l.length-3;0<=a;a-=3){var b=l[a],e=b.style;e.viewTransitionName=l[a+1];e.viewTransitionClass=l[a+1];\"\"===b.getAttribute(\"style\")&&b.removeAttribute(\"style\")}});z.finished.finally(function(){document.__reactViewTransition===z&&(document.__reactViewTransition=null)});$RB=[];return}}catch(a){}A(g)}.bind(null,$RV);");
	var Sn = z("$RC(\""), Cn = z("$RM=new Map;$RR=function(n,w,p){function u(q){this._p=null;q()}for(var r=new Map,t=document,h,b,e=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),v=[],k=0;b=e[k++];)\"not all\"===b.getAttribute(\"media\")?v.push(b):(\"LINK\"===b.tagName&&$RM.set(b.getAttribute(\"href\"),b),r.set(b.dataset.precedence,h=b));e=0;b=[];var l,a;for(k=!0;;){if(k){var f=p[e++];if(!f){k=!1;e=0;continue}var c=!1,m=0;var d=f[m++];if(a=$RM.get(d)){var g=a._p;c=!0}else{a=t.createElement(\"link\");a.href=d;a.rel=\n\"stylesheet\";for(a.dataset.precedence=l=f[m++];g=f[m++];)a.setAttribute(g,f[m++]);g=a._p=new Promise(function(q,x){a.onload=u.bind(a,q);a.onerror=u.bind(a,x)});$RM.set(d,a)}d=a.getAttribute(\"media\");!g||d&&!matchMedia(d).matches||b.push(g);if(c)continue}else{a=v[e++];if(!a)break;l=a.getAttribute(\"data-precedence\");a.removeAttribute(\"media\")}c=r.get(l)||h;c===h&&(h=a);r.set(l,a);c?c.parentNode.insertBefore(a,c.nextSibling):(c=t.head,c.insertBefore(a,c.firstChild))}if(p=document.getElementById(n))p.previousSibling.data=\n\"$~\";Promise.all(b).then($RC.bind(null,n,w),$RX.bind(null,n,\"CSS failed to load\"))};$RR(\""), wn = z("$RR(\""), Tn = z("\",\""), En = z("\","), Dn = z("\""), On = z(")<\/script>");
	z("<template data-rci=\"\" data-bid=\""), z("<template data-rri=\"\" data-bid=\""), z("\" data-sid=\""), z("\" data-sty=\"");
	var kn = z("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};"), An = z("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};;$RX(\""), jn = z("$RX(\""), Mn = z("\""), Nn = z(","), Pn = z(")<\/script>");
	z("<template data-rxi=\"\" data-bid=\""), z("\" data-dgst=\""), z("\" data-msg=\""), z("\" data-stck=\""), z("\" data-cstck=\"");
	var Fn = /[<\u2028\u2029]/g;
	function In(e) {
		return JSON.stringify(e).replace(Fn, function(e) {
			switch (e) {
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var Ln = /[&><\u2028\u2029]/g;
	function Rn(e) {
		return JSON.stringify(e).replace(Ln, function(e) {
			switch (e) {
				case "&": return "\\u0026";
				case ">": return "\\u003e";
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSObjectForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var zn = z(" media=\"not all\" data-precedence=\""), Bn = z("\" data-href=\""), Vn = z("\">"), Hn = z("</style>"), Un = !1, Wn = !0;
	function Gn(e) {
		var t = e.rules, n = e.hrefs, r = 0;
		if (n.length) {
			for (F(this, ge.startInlineStyle), F(this, zn), F(this, e.precedence), F(this, Bn); r < n.length - 1; r++) F(this, n[r]), F(this, $n);
			for (F(this, n[r]), F(this, Vn), r = 0; r < t.length; r++) F(this, t[r]);
			Wn = I(this, Hn), Un = !0, t.length = 0, n.length = 0;
		}
	}
	function Kn(e) {
		return e.state === 2 ? !1 : Un = !0;
	}
	function qn(e, t, n) {
		return Un = !1, Wn = !0, ge = n, t.styles.forEach(Gn, e), ge = null, t.stylesheets.forEach(Kn), Un && (n.stylesToHoist = !0), Wn;
	}
	function Jn(e) {
		for (var t = 0; t < e.length; t++) F(this, e[t]);
		e.length = 0;
	}
	var Yn = [];
	function Xn(e) {
		ft(Yn, e.props);
		for (var t = 0; t < Yn.length; t++) F(this, Yn[t]);
		Yn.length = 0, e.state = 2;
	}
	var Zn = z(" data-precedence=\""), Qn = z("\" data-href=\""), $n = z(" "), er = z("\">"), tr = z("</style>");
	function nr(e) {
		var t = 0 < e.sheets.size;
		e.sheets.forEach(Xn, this), e.sheets.clear();
		var n = e.rules, r = e.hrefs;
		if (!t || r.length) {
			if (F(this, ge.startInlineStyle), F(this, Zn), F(this, e.precedence), e = 0, r.length) {
				for (F(this, Qn); e < r.length - 1; e++) F(this, r[e]), F(this, $n);
				F(this, r[e]);
			}
			for (F(this, er), e = 0; e < n.length; e++) F(this, n[e]);
			F(this, tr), n.length = 0, r.length = 0;
		}
	}
	function rr(e) {
		if (e.state === 0) {
			e.state = 1;
			var t = e.props;
			for (ft(Yn, {
				rel: "preload",
				as: "style",
				href: e.props.href,
				crossOrigin: t.crossOrigin,
				fetchPriority: t.fetchPriority,
				integrity: t.integrity,
				media: t.media,
				hrefLang: t.hrefLang,
				referrerPolicy: t.referrerPolicy
			}), e = 0; e < Yn.length; e++) F(this, Yn[e]);
			Yn.length = 0;
		}
	}
	function ir(e) {
		e.sheets.forEach(rr, this), e.sheets.clear();
	}
	z("<link rel=\"expect\" href=\"#"), z("\" blocking=\"render\"/>");
	var ar = z(" id=\"");
	function or(e, t) {
		!(t.instructions & 32) && (t.instructions |= 32, e.push(ar, R(G("_" + t.idPrefix + "R_")), qe));
	}
	var sr = z("["), cr = z(",["), lr = z(","), ur = z("]");
	function dr(e, t) {
		F(e, sr);
		var n = sr;
		t.stylesheets.forEach(function(t) {
			if (t.state !== 2) if (t.state === 3) F(e, n), F(e, R(Rn("" + t.props.href))), F(e, ur), n = cr;
			else {
				F(e, n);
				var i = t.props["data-precedence"], a = t.props;
				for (var o in F(e, R(Rn(ue("" + t.props.href)))), i = "" + i, F(e, lr), F(e, R(Rn(i))), a) if (U.call(a, o) && (i = a[o], i != null)) switch (o) {
					case "href":
					case "rel":
					case "precedence":
					case "data-precedence": break;
					case "children":
					case "dangerouslySetInnerHTML": throw Error(r(399, "link"));
					default: fr(e, o, i);
				}
				F(e, ur), n = cr, t.state = 3;
			}
		}), F(e, ur);
	}
	function fr(e, t, n) {
		var r = t.toLowerCase();
		switch (typeof n) {
			case "function":
			case "symbol": return;
		}
		switch (t) {
			case "innerHTML":
			case "dangerouslySetInnerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "style":
			case "ref": return;
			case "className":
				r = "class", t = "" + n;
				break;
			case "hidden":
				if (!1 === n) return;
				t = "";
				break;
			case "src":
			case "href":
				n = ue(n), t = "" + n;
				break;
			default:
				if (2 < t.length && (t[0] === "o" || t[0] === "O") && (t[1] === "n" || t[1] === "N") || !ie(t)) return;
				t = "" + n;
		}
		F(e, lr), F(e, R(Rn(r))), F(e, lr), F(e, R(Rn(t)));
	}
	function pr() {
		return {
			styles: /* @__PURE__ */ new Set(),
			stylesheets: /* @__PURE__ */ new Set(),
			suspenseyImages: !1
		};
	}
	function mr(e) {
		var t = Ji || null;
		if (t) {
			var n = t.resumableState, r = t.renderState;
			if (typeof e == "string" && e) {
				if (!n.dnsResources.hasOwnProperty(e)) {
					n.dnsResources[e] = null, n = r.headers;
					var i, a;
					(a = n && 0 < n.remainingCapacity) && (a = (i = "<" + ("" + e).replace(Cr, wr) + ">; rel=dns-prefetch", 0 <= (n.remainingCapacity -= i.length + 2))), a ? (r.resets.dns[e] = null, n.preconnects && (n.preconnects += ", "), n.preconnects += i) : (i = [], ft(i, {
						href: e,
						rel: "dns-prefetch"
					}), r.preconnects.add(i));
				}
				Ga(t);
			}
		} else me.D(e);
	}
	function hr(e, t) {
		var n = Ji || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (typeof e == "string" && e) {
				var a = t === "use-credentials" ? "credentials" : typeof t == "string" ? "anonymous" : "default";
				if (!r.connectResources[a].hasOwnProperty(e)) {
					r.connectResources[a][e] = null, r = i.headers;
					var o, s;
					if (s = r && 0 < r.remainingCapacity) {
						if (s = "<" + ("" + e).replace(Cr, wr) + ">; rel=preconnect", typeof t == "string") {
							var c = ("" + t).replace(Tr, Er);
							s += "; crossorigin=\"" + c + "\"";
						}
						s = (o = s, 0 <= (r.remainingCapacity -= o.length + 2));
					}
					s ? (i.resets.connect[a][e] = null, r.preconnects && (r.preconnects += ", "), r.preconnects += o) : (a = [], ft(a, {
						rel: "preconnect",
						href: e,
						crossOrigin: t
					}), i.preconnects.add(a));
				}
				Ga(n);
			}
		} else me.C(e, t);
	}
	function gr(e, t, n) {
		var r = Ji || null;
		if (r) {
			var i = r.resumableState, a = r.renderState;
			if (t && e) {
				switch (t) {
					case "image":
						if (n) var o = n.imageSrcSet, s = n.imageSizes, c = n.fetchPriority;
						var l = o ? o + "\n" + (s || "") : e;
						if (i.imageResources.hasOwnProperty(l)) return;
						i.imageResources[l] = he, i = a.headers;
						var u;
						i && 0 < i.remainingCapacity && typeof o != "string" && c === "high" && (u = Sr(e, t, n), 0 <= (i.remainingCapacity -= u.length + 2)) ? (a.resets.image[l] = he, i.highImagePreloads && (i.highImagePreloads += ", "), i.highImagePreloads += u) : (i = [], ft(i, H({
							rel: "preload",
							href: o ? void 0 : e,
							as: t
						}, n)), c === "high" ? a.highImagePreloads.add(i) : (a.bulkPreloads.add(i), a.preloads.images.set(l, i)));
						break;
					case "style":
						if (i.styleResources.hasOwnProperty(e)) return;
						o = [], ft(o, H({
							rel: "preload",
							href: e,
							as: t
						}, n)), i.styleResources[e] = !n || typeof n.crossOrigin != "string" && typeof n.integrity != "string" ? he : [n.crossOrigin, n.integrity], a.preloads.stylesheets.set(e, o), a.bulkPreloads.add(o);
						break;
					case "script":
						if (i.scriptResources.hasOwnProperty(e)) return;
						o = [], a.preloads.scripts.set(e, o), a.bulkPreloads.add(o), ft(o, H({
							rel: "preload",
							href: e,
							as: t
						}, n)), i.scriptResources[e] = !n || typeof n.crossOrigin != "string" && typeof n.integrity != "string" ? he : [n.crossOrigin, n.integrity];
						break;
					default:
						if (i.unknownResources.hasOwnProperty(t)) {
							if (o = i.unknownResources[t], o.hasOwnProperty(e)) return;
						} else o = {}, i.unknownResources[t] = o;
						if (o[e] = he, (i = a.headers) && 0 < i.remainingCapacity && t === "font" && (l = Sr(e, t, n), 0 <= (i.remainingCapacity -= l.length + 2))) a.resets.font[e] = he, i.fontPreloads && (i.fontPreloads += ", "), i.fontPreloads += l;
						else switch (i = [], e = H({
							rel: "preload",
							href: e,
							as: t
						}, n), ft(i, e), t) {
							case "font":
								a.fontPreloads.add(i);
								break;
							default: a.bulkPreloads.add(i);
						}
				}
				Ga(r);
			}
		} else me.L(e, t, n);
	}
	function _r(e, t) {
		var n = Ji || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = t && typeof t.as == "string" ? t.as : "script";
				switch (a) {
					case "script":
						if (r.moduleScriptResources.hasOwnProperty(e)) return;
						a = [], r.moduleScriptResources[e] = !t || typeof t.crossOrigin != "string" && typeof t.integrity != "string" ? he : [t.crossOrigin, t.integrity], i.preloads.moduleScripts.set(e, a);
						break;
					default:
						if (r.moduleUnknownResources.hasOwnProperty(a)) {
							var o = r.unknownResources[a];
							if (o.hasOwnProperty(e)) return;
						} else o = {}, r.moduleUnknownResources[a] = o;
						a = [], o[e] = he;
				}
				ft(a, H({
					rel: "modulepreload",
					href: e
				}, t)), i.bulkPreloads.add(a), Ga(n);
			}
		} else me.m(e, t);
	}
	function vr(e, t, n) {
		var r = Ji || null;
		if (r) {
			var i = r.resumableState, a = r.renderState;
			if (e) {
				t ||= "default";
				var o = a.styles.get(t), s = i.styleResources.hasOwnProperty(e) ? i.styleResources[e] : void 0;
				s !== null && (i.styleResources[e] = null, o || (o = {
					precedence: R(G(t)),
					rules: [],
					hrefs: [],
					sheets: /* @__PURE__ */ new Map()
				}, a.styles.set(t, o)), t = {
					state: 0,
					props: H({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n)
				}, s && (s.length === 2 && xr(t.props, s), (a = a.preloads.stylesheets.get(e)) && 0 < a.length ? a.length = 0 : t.state = 1), o.sheets.set(e, t), Ga(r));
			}
		} else me.S(e, t, n);
	}
	function yr(e, t) {
		var n = Ji || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = r.scriptResources.hasOwnProperty(e) ? r.scriptResources[e] : void 0;
				a !== null && (r.scriptResources[e] = null, t = H({
					src: e,
					async: !0
				}, t), a && (a.length === 2 && xr(t, a), e = i.preloads.scripts.get(e)) && (e.length = 0), e = [], i.scripts.add(e), bt(e, t), Ga(n));
			}
		} else me.X(e, t);
	}
	function br(e, t) {
		var n = Ji || null;
		if (n) {
			var r = n.resumableState, i = n.renderState;
			if (e) {
				var a = r.moduleScriptResources.hasOwnProperty(e) ? r.moduleScriptResources[e] : void 0;
				a !== null && (r.moduleScriptResources[e] = null, t = H({
					src: e,
					type: "module",
					async: !0
				}, t), a && (a.length === 2 && xr(t, a), e = i.preloads.moduleScripts.get(e)) && (e.length = 0), e = [], i.scripts.add(e), bt(e, t), Ga(n));
			}
		} else me.M(e, t);
	}
	function xr(e, t) {
		e.crossOrigin ??= t[0], e.integrity ??= t[1];
	}
	function Sr(e, t, n) {
		for (var r in e = ("" + e).replace(Cr, wr), t = ("" + t).replace(Tr, Er), t = "<" + e + ">; rel=preload; as=\"" + t + "\"", n) U.call(n, r) && (e = n[r], typeof e == "string" && (t += "; " + r.toLowerCase() + "=\"" + ("" + e).replace(Tr, Er) + "\""));
		return t;
	}
	var Cr = /[<>\r\n]/g;
	function wr(e) {
		switch (e) {
			case "<": return "%3C";
			case ">": return "%3E";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeLinkHrefForHeaderContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	var Tr = /["';,\r\n]/g;
	function Er(e) {
		switch (e) {
			case "\"": return "%22";
			case "'": return "%27";
			case ";": return "%3B";
			case ",": return "%2C";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeStringForLinkHeaderQuotedParamValueContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	function Dr(e) {
		this.styles.add(e);
	}
	function Or(e) {
		this.stylesheets.add(e);
	}
	function kr(e, t) {
		t.styles.forEach(Dr, e), t.stylesheets.forEach(Or, e), t.suspenseyImages && (e.suspenseyImages = !0);
	}
	function Ar(e) {
		return 0 < e.stylesheets.size || e.suspenseyImages;
	}
	var jr = Function.prototype.bind, Mr = Symbol.for("react.client.reference");
	function Nr(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Mr ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case o: return "Fragment";
			case c: return "Profiler";
			case s: return "StrictMode";
			case p: return "Suspense";
			case h: return "SuspenseList";
			case y: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case a: return "Portal";
			case d: return e.displayName || "Context";
			case l: return (e._context.displayName || "Context") + ".Consumer";
			case f:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case g: return t = e.displayName || null, t === null ? Nr(e.type) || "Memo" : t;
			case _:
				t = e._payload, e = e._init;
				try {
					return Nr(e(t));
				} catch {}
		}
		return null;
	}
	var Pr = {}, Fr = null;
	function Ir(e, t) {
		if (e !== t) {
			e.context._currentValue = e.parentValue, e = e.parent;
			var n = t.parent;
			if (e === null) {
				if (n !== null) throw Error(r(401));
			} else {
				if (n === null) throw Error(r(401));
				Ir(e, n);
			}
			t.context._currentValue = t.value;
		}
	}
	function Lr(e) {
		e.context._currentValue = e.parentValue, e = e.parent, e !== null && Lr(e);
	}
	function Rr(e) {
		var t = e.parent;
		t !== null && Rr(t), e.context._currentValue = e.value;
	}
	function zr(e, t) {
		if (e.context._currentValue = e.parentValue, e = e.parent, e === null) throw Error(r(402));
		e.depth === t.depth ? Ir(e, t) : zr(e, t);
	}
	function Br(e, t) {
		var n = t.parent;
		if (n === null) throw Error(r(402));
		e.depth === n.depth ? Ir(e, n) : Br(e, n), t.context._currentValue = t.value;
	}
	function Vr(e) {
		var t = Fr;
		t !== e && (t === null ? Rr(e) : e === null ? Lr(t) : t.depth === e.depth ? Ir(t, e) : t.depth > e.depth ? zr(t, e) : Br(t, e), Fr = e);
	}
	var Hr = {
		enqueueSetState: function(e, t) {
			e = e._reactInternals, e.queue !== null && e.queue.push(t);
		},
		enqueueReplaceState: function(e, t) {
			e = e._reactInternals, e.replace = !0, e.queue = [t];
		},
		enqueueForceUpdate: function() {}
	}, Ur = {
		id: 1,
		overflow: ""
	};
	function Wr(e, t, n) {
		var r = e.id;
		e = e.overflow;
		var i = 32 - Gr(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Gr(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			return a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, {
				id: 1 << 32 - Gr(t) + i | n << i | r,
				overflow: a + e
			};
		}
		return {
			id: 1 << a | n << i | r,
			overflow: e
		};
	}
	var Gr = Math.clz32 ? Math.clz32 : Jr, Kr = Math.log, qr = Math.LN2;
	function Jr(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Kr(e) / qr | 0) | 0;
	}
	function Yr() {}
	var Xr = Error(r(460));
	function Zr(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Yr, Yr), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw t.reason;
			default:
				switch (typeof t.status == "string" ? t.then(Yr, Yr) : (e = t, e.status = "pending", e.then(function(e) {
					if (t.status === "pending") {
						var n = t;
						n.status = "fulfilled", n.value = e;
					}
				}, function(e) {
					if (t.status === "pending") {
						var n = t;
						n.status = "rejected", n.reason = e;
					}
				})), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw t.reason;
				}
				throw Qr = t, Xr;
		}
	}
	var Qr = null;
	function $r() {
		if (Qr === null) throw Error(r(459));
		var e = Qr;
		return Qr = null, e;
	}
	function ei(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var ti = typeof Object.is == "function" ? Object.is : ei, ni = null, ri = null, ii = null, ai = null, oi = null, si = null, ci = !1, li = !1, ui = 0, di = 0, fi = -1, pi = 0, mi = null, hi = null, gi = 0;
	function _i() {
		if (ni === null) throw Error(r(321));
		return ni;
	}
	function vi() {
		if (0 < gi) throw Error(r(312));
		return {
			memoizedState: null,
			queue: null,
			next: null
		};
	}
	function yi() {
		return si === null ? oi === null ? (ci = !1, oi = si = vi()) : (ci = !0, si = oi) : si.next === null ? (ci = !1, si = si.next = vi()) : (ci = !0, si = si.next), si;
	}
	function bi() {
		var e = mi;
		return mi = null, e;
	}
	function xi() {
		ai = ii = ri = ni = null, li = !1, oi = null, gi = 0, si = hi = null;
	}
	function Si(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ci(e, t, n) {
		if (ni = _i(), si = yi(), ci) {
			var r = si.queue;
			if (t = r.dispatch, hi !== null && (n = hi.get(r), n !== void 0)) {
				hi.delete(r), r = si.memoizedState;
				do
					r = e(r, n.action), n = n.next;
				while (n !== null);
				return si.memoizedState = r, [r, t];
			}
			return [si.memoizedState, t];
		}
		return e = e === Si ? typeof t == "function" ? t() : t : n === void 0 ? t : n(t), si.memoizedState = e, e = si.queue = {
			last: null,
			dispatch: null
		}, e = e.dispatch = Ti.bind(null, ni, e), [si.memoizedState, e];
	}
	function wi(e, t) {
		if (ni = _i(), si = yi(), t = t === void 0 ? null : t, si !== null) {
			var n = si.memoizedState;
			if (n !== null && t !== null) {
				var r = n[1];
				a: if (r === null) r = !1;
				else {
					for (var i = 0; i < r.length && i < t.length; i++) if (!ti(t[i], r[i])) {
						r = !1;
						break a;
					}
					r = !0;
				}
				if (r) return n[0];
			}
		}
		return e = e(), si.memoizedState = [e, t], e;
	}
	function Ti(e, t, n) {
		if (25 <= gi) throw Error(r(301));
		if (e === ni) if (li = !0, e = {
			action: n,
			next: null
		}, hi === null && (hi = /* @__PURE__ */ new Map()), n = hi.get(t), n === void 0) hi.set(t, e);
		else {
			for (t = n; t.next !== null;) t = t.next;
			t.next = e;
		}
	}
	function Ei() {
		throw Error(r(440));
	}
	function Di() {
		throw Error(r(394));
	}
	function Oi() {
		throw Error(r(479));
	}
	function ki(e, t, n) {
		_i();
		var r = di++, i = ii;
		if (typeof e.$$FORM_ACTION == "function") {
			var a = null, o = ai;
			i = i.formState;
			var s = e.$$IS_SIGNATURE_EQUAL;
			if (i !== null && typeof s == "function") {
				var c = i[1];
				s.call(e, i[2], i[3]) && (a = n === void 0 ? "k" + E(JSON.stringify([
					o,
					null,
					r
				]), 0) : "p" + n, c === a && (fi = r, t = i[0]));
			}
			var l = e.bind(null, t);
			return e = function(e) {
				l(e);
			}, typeof l.$$FORM_ACTION == "function" && (e.$$FORM_ACTION = function(e) {
				e = l.$$FORM_ACTION(e), n !== void 0 && (n += "", e.action = n);
				var t = e.data;
				return t && (a === null && (a = n === void 0 ? "k" + E(JSON.stringify([
					o,
					null,
					r
				]), 0) : "p" + n), t.append("$ACTION_KEY", a)), e;
			}), [
				t,
				e,
				!1
			];
		}
		var u = e.bind(null, t);
		return [
			t,
			function(e) {
				u(e);
			},
			!1
		];
	}
	function Ai(e) {
		var t = pi;
		return pi += 1, mi === null && (mi = []), Zr(mi, e, t);
	}
	function ji() {
		throw Error(r(393));
	}
	var Mi = {
		readContext: function(e) {
			return e._currentValue;
		},
		use: function(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Ai(e);
				if (e.$$typeof === d) return e._currentValue;
			}
			throw Error(r(438, String(e)));
		},
		useContext: function(e) {
			return _i(), e._currentValue;
		},
		useMemo: wi,
		useReducer: Ci,
		useRef: function(e) {
			ni = _i(), si = yi();
			var t = si.memoizedState;
			return t === null ? (e = { current: e }, si.memoizedState = e) : t;
		},
		useState: function(e) {
			return Ci(Si, e);
		},
		useInsertionEffect: Yr,
		useLayoutEffect: Yr,
		useCallback: function(e, t) {
			return wi(function() {
				return e;
			}, t);
		},
		useImperativeHandle: Yr,
		useEffect: Yr,
		useDebugValue: Yr,
		useDeferredValue: function(e, t) {
			return _i(), t === void 0 ? e : t;
		},
		useTransition: function() {
			return _i(), [!1, Di];
		},
		useId: function() {
			var e = ri.treeContext, t = e.overflow;
			e = e.id, e = (e & ~(1 << 32 - Gr(e) - 1)).toString(32) + t;
			var n = Ni;
			if (n === null) throw Error(r(404));
			return t = ui++, e = "_" + n.idPrefix + "R_" + e, 0 < t && (e += "H" + t.toString(32)), e + "_";
		},
		useSyncExternalStore: function(e, t, n) {
			if (n === void 0) throw Error(r(407));
			return n();
		},
		useOptimistic: function(e) {
			return _i(), [e, Oi];
		},
		useActionState: ki,
		useFormState: ki,
		useHostTransitionStatus: function() {
			return _i(), pe;
		},
		useMemoCache: function(e) {
			for (var t = Array(e), n = 0; n < e; n++) t[n] = x;
			return t;
		},
		useCacheRefresh: function() {
			return ji;
		},
		useEffectEvent: function() {
			return Ei;
		}
	}, Ni = null, Pi = {
		getCacheForType: function() {
			throw Error(r(248));
		},
		cacheSignal: function() {
			throw Error(r(248));
		}
	}, Fi, Ii;
	function Li(e) {
		if (Fi === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Fi = t && t[1] || "", Ii = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Fi + e + Ii;
	}
	var Ri = !1;
	function zi(e, t) {
		if (!e || Ri) return "";
		Ri = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ri = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Li(n) : "";
	}
	function Bi(e) {
		if (typeof e == "string") return Li(e);
		if (typeof e == "function") return e.prototype && e.prototype.isReactComponent ? zi(e, !0) : zi(e, !1);
		if (typeof e == "object" && e) {
			switch (e.$$typeof) {
				case f: return zi(e.render, !1);
				case g: return zi(e.type, !1);
				case _:
					var t = e, n = t._payload;
					t = t._init;
					try {
						e = t(n);
					} catch {
						return Li("Lazy");
					}
					return Bi(e);
			}
			if (typeof e.name == "string") {
				a: {
					n = e.name, t = e.env;
					var r = e.debugLocation;
					if (r != null && (e = Error.prepareStackTrace, Error.prepareStackTrace = void 0, r = r.stack, Error.prepareStackTrace = e, r.startsWith("Error: react-stack-top-frame\n") && (r = r.slice(29)), e = r.indexOf("\n"), e !== -1 && (r = r.slice(e + 1)), e = r.indexOf("react_stack_bottom_frame"), e !== -1 && (e = r.lastIndexOf("\n", e)), e = e === -1 ? "" : r = r.slice(0, e), r = e.lastIndexOf("\n"), e = r === -1 ? e : e.slice(r + 1), e.indexOf(n) !== -1)) {
						n = "\n" + e;
						break a;
					}
					n = Li(n + (t ? " [" + t + "]" : ""));
				}
				return n;
			}
		}
		switch (e) {
			case h: return Li("SuspenseList");
			case p: return Li("Suspense");
		}
		return "";
	}
	function Vi(e, t) {
		return (500 < t.byteSize || Ar(t.contentState)) && t.contentPreamble === null;
	}
	function Hi(e) {
		if (typeof e == "object" && e && typeof e.environmentName == "string") {
			var t = e.environmentName;
			e = [e].slice(0), typeof e[0] == "string" ? e.splice(0, 1, "%c%s%c " + e[0], "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", " " + t + " ", "") : e.splice(0, 0, "%c%s%c", "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", " " + t + " ", ""), e.unshift(console), t = jr.apply(console.error, e), t();
		} else console.error(e);
		return null;
	}
	function Ui(e, t, n, r, i, a, o, s, c, l, u) {
		var d = /* @__PURE__ */ new Set();
		this.destination = null, this.flushScheduled = !1, this.resumableState = e, this.renderState = t, this.rootFormatContext = n, this.progressiveChunkSize = r === void 0 ? 12800 : r, this.status = 10, this.fatalError = null, this.pendingRootTasks = this.allPendingTasks = this.nextSegmentId = 0, this.completedPreambleSegments = this.completedRootSegment = null, this.byteSize = 0, this.abortableTasks = d, this.pingedTasks = [], this.clientRenderedBoundaries = [], this.completedBoundaries = [], this.partialBoundaries = [], this.trackedPostpones = null, this.onError = i === void 0 ? Hi : i, this.onPostpone = l === void 0 ? Yr : l, this.onAllReady = a === void 0 ? Yr : a, this.onShellReady = o === void 0 ? Yr : o, this.onShellError = s === void 0 ? Yr : s, this.onFatalError = c === void 0 ? Yr : c, this.formState = u === void 0 ? null : u;
	}
	function Wi(e, t, n, r, i, a, o, s, c, l, u, d) {
		return t = new Ui(t, n, r, i, a, o, s, c, l, u, d), n = $i(t, 0, null, r, !1, !1), n.parentFlushed = !0, e = Zi(t, null, e, -1, null, n, null, null, t.abortableTasks, null, r, null, Ur, null, null), ea(e), t.pingedTasks.push(e), t;
	}
	function Gi(e, t, n, r, i, a, o, s, c, l, u) {
		return e = Wi(e, t, n, r, i, a, o, s, c, l, u, void 0), e.trackedPostpones = {
			workingMap: /* @__PURE__ */ new Map(),
			rootNodes: [],
			rootSlots: null
		}, e;
	}
	function Ki(e, t, n, r, i, a, o, s, c) {
		return n = new Ui(t.resumableState, n, t.rootFormatContext, t.progressiveChunkSize, r, i, a, o, s, c, null), n.nextSegmentId = t.nextSegmentId, typeof t.replaySlots == "number" ? (r = $i(n, 0, null, t.rootFormatContext, !1, !1), r.parentFlushed = !0, e = Zi(n, null, e, -1, null, r, null, null, n.abortableTasks, null, t.rootFormatContext, null, Ur, null, null), ea(e), n.pingedTasks.push(e), n) : (e = Qi(n, null, {
			nodes: t.replayNodes,
			slots: t.replaySlots,
			pendingTasks: 0
		}, e, -1, null, null, n.abortableTasks, null, t.rootFormatContext, null, Ur, null, null), ea(e), n.pingedTasks.push(e), n);
	}
	function qi(e, t, n, r, i, a, o, s, c) {
		return e = Ki(e, t, n, r, i, a, o, s, c), e.trackedPostpones = {
			workingMap: /* @__PURE__ */ new Map(),
			rootNodes: [],
			rootSlots: null
		}, e;
	}
	var Ji = null;
	function Yi(e, t) {
		e.pingedTasks.push(t), e.pingedTasks.length === 1 && (e.flushScheduled = e.destination !== null, e.trackedPostpones !== null || e.status === 10 ? M(function() {
			return Ma(e);
		}) : k(function() {
			return Ma(e);
		}));
	}
	function Xi(e, t, n, r, i) {
		return n = {
			status: 0,
			rootSegmentID: -1,
			parentFlushed: !1,
			pendingTasks: 0,
			row: t,
			completedSegments: [],
			byteSize: 0,
			fallbackAbortableTasks: n,
			errorDigest: null,
			contentState: pr(),
			fallbackState: pr(),
			contentPreamble: r,
			fallbackPreamble: i,
			trackedContentKeyPath: null,
			trackedFallbackNode: null
		}, t !== null && (t.pendingTasks++, r = t.boundaries, r !== null && (e.allPendingTasks++, n.pendingTasks++, r.push(n)), e = t.inheritedHoistables, e !== null && kr(n.contentState, e)), n;
	}
	function Zi(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
		e.allPendingTasks++, i === null ? e.pendingRootTasks++ : i.pendingTasks++, p !== null && p.pendingTasks++;
		var h = {
			replay: null,
			node: n,
			childIndex: r,
			ping: function() {
				return Yi(e, h);
			},
			blockedBoundary: i,
			blockedSegment: a,
			blockedPreamble: o,
			hoistableState: s,
			abortSet: c,
			keyPath: l,
			formatContext: u,
			context: d,
			treeContext: f,
			row: p,
			componentStack: m,
			thenableState: t
		};
		return c.add(h), h;
	}
	function Qi(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.allPendingTasks++, a === null ? e.pendingRootTasks++ : a.pendingTasks++, f !== null && f.pendingTasks++, n.pendingTasks++;
		var m = {
			replay: n,
			node: r,
			childIndex: i,
			ping: function() {
				return Yi(e, m);
			},
			blockedBoundary: a,
			blockedSegment: null,
			blockedPreamble: null,
			hoistableState: o,
			abortSet: s,
			keyPath: c,
			formatContext: l,
			context: u,
			treeContext: d,
			row: f,
			componentStack: p,
			thenableState: t
		};
		return s.add(m), m;
	}
	function $i(e, t, n, r, i, a) {
		return {
			status: 0,
			parentFlushed: !1,
			id: -1,
			index: t,
			chunks: [],
			children: [],
			preambleChildren: [],
			parentFormatContext: r,
			boundary: n,
			lastPushedText: i,
			textEmbedded: a
		};
	}
	function ea(e) {
		var t = e.node;
		if (typeof t == "object" && t) switch (t.$$typeof) {
			case i: e.componentStack = {
				parent: e.componentStack,
				type: t.type
			};
		}
	}
	function ta(e) {
		return e === null ? null : {
			parent: e.parent,
			type: "Suspense Fallback"
		};
	}
	function na(e) {
		var t = {};
		return e && Object.defineProperty(t, "componentStack", {
			configurable: !0,
			enumerable: !0,
			get: function() {
				try {
					var n = "", r = e;
					do
						n += Bi(r.type), r = r.parent;
					while (r);
					var i = n;
				} catch (e) {
					i = "\nError generating stack: " + e.message + "\n" + e.stack;
				}
				return Object.defineProperty(t, "componentStack", { value: i }), i;
			}
		}), t;
	}
	function ra(e, t, n) {
		if (e = e.onError, t = e(t, n), t == null || typeof t == "string") return t;
	}
	function ia(e, t) {
		var n = e.onShellError, r = e.onFatalError;
		n(t), r(t), e.destination === null ? (e.status = 13, e.fatalError = t) : (e.status = 14, V(e.destination, t));
	}
	function aa(e, t) {
		oa(e, t.next, t.hoistables);
	}
	function oa(e, t, n) {
		for (; t !== null;) {
			n !== null && (kr(t.hoistables, n), t.inheritedHoistables = n);
			var r = t.boundaries;
			if (r !== null) {
				t.boundaries = null;
				for (var i = 0; i < r.length; i++) {
					var a = r[i];
					n !== null && kr(a.contentState, n), ja(e, a, null, null);
				}
			}
			if (t.pendingTasks--, 0 < t.pendingTasks) break;
			n = t.hoistables, t = t.next;
		}
	}
	function sa(e, t) {
		var n = t.boundaries;
		if (n !== null && t.pendingTasks === n.length) {
			for (var r = !0, i = 0; i < n.length; i++) {
				var a = n[i];
				if (a.pendingTasks !== 1 || a.parentFlushed || Vi(e, a)) {
					r = !1;
					break;
				}
			}
			r && oa(e, t, t.hoistables);
		}
	}
	function ca(e) {
		var t = {
			pendingTasks: 1,
			boundaries: null,
			hoistables: pr(),
			inheritedHoistables: null,
			together: !1,
			next: null
		};
		return e !== null && 0 < e.pendingTasks && (t.pendingTasks++, t.boundaries = [], e.next = t), t;
	}
	function la(e, t, n, r, i) {
		var a = t.keyPath, o = t.treeContext, s = t.row;
		t.keyPath = n, n = r.length;
		var c = null;
		if (t.replay !== null) {
			var l = t.replay.slots;
			if (typeof l == "object" && l) for (var u = 0; u < n; u++) {
				var d = i !== "backwards" && i !== "unstable_legacy-backwards" ? u : n - 1 - u, f = r[d];
				t.row = c = ca(c), t.treeContext = Wr(o, n, d);
				var p = l[d];
				typeof p == "number" ? (pa(e, t, p, f, d), delete l[d]) : Sa(e, t, f, d), --c.pendingTasks === 0 && aa(e, c);
			}
			else for (l = 0; l < n; l++) u = i !== "backwards" && i !== "unstable_legacy-backwards" ? l : n - 1 - l, d = r[u], t.row = c = ca(c), t.treeContext = Wr(o, n, u), Sa(e, t, d, u), --c.pendingTasks === 0 && aa(e, c);
		} else if (i !== "backwards" && i !== "unstable_legacy-backwards") for (i = 0; i < n; i++) l = r[i], t.row = c = ca(c), t.treeContext = Wr(o, n, i), Sa(e, t, l, i), --c.pendingTasks === 0 && aa(e, c);
		else {
			for (i = t.blockedSegment, l = i.children.length, u = i.chunks.length, d = n - 1; 0 <= d; d--) {
				f = r[d], t.row = c = ca(c), t.treeContext = Wr(o, n, d), p = $i(e, u, null, t.formatContext, d === 0 ? i.lastPushedText : !0, !0), i.children.splice(l, 0, p), t.blockedSegment = p;
				try {
					Sa(e, t, f, d), p.lastPushedText && p.textEmbedded && p.chunks.push(Re), p.status = 1, Aa(e, t.blockedBoundary, p), --c.pendingTasks === 0 && aa(e, c);
				} catch (t) {
					throw p.status = e.status === 12 ? 3 : 4, t;
				}
			}
			t.blockedSegment = i, i.lastPushedText = !1;
		}
		s !== null && c !== null && 0 < c.pendingTasks && (s.pendingTasks++, c.next = s), t.treeContext = o, t.row = s, t.keyPath = a;
	}
	function ua(e, t, n, r, i, a) {
		var o = t.thenableState;
		for (t.thenableState = null, ni = {}, ri = t, ii = e, ai = n, di = ui = 0, fi = -1, pi = 0, mi = o, e = r(i, a); li;) li = !1, di = ui = 0, fi = -1, pi = 0, gi += 1, si = null, e = r(i, a);
		return xi(), e;
	}
	function da(e, t, n, r, i, a, o) {
		var s = !1;
		if (a !== 0 && e.formState !== null) {
			var c = t.blockedSegment;
			if (c !== null) {
				s = !0, c = c.chunks;
				for (var l = 0; l < a; l++) l === o ? c.push(ut) : c.push(dt);
			}
		}
		a = t.keyPath, t.keyPath = n, i ? (n = t.treeContext, t.treeContext = Wr(n, 1, 0), Sa(e, t, r, -1), t.treeContext = n) : s ? Sa(e, t, r, -1) : ma(e, t, r, -1), t.keyPath = a;
	}
	function fa(e, t, n, i, a, u) {
		if (typeof i == "function") if (i.prototype && i.prototype.isReactComponent) {
			var m = a;
			if ("ref" in a) for (var x in m = {}, a) x !== "ref" && (m[x] = a[x]);
			var C = i.defaultProps;
			if (C) for (var E in m === a && (m = H({}, m, a)), C) m[E] === void 0 && (m[E] = C[E]);
			a = m, m = Pr, C = i.contextType, typeof C == "object" && C && (m = C._currentValue), m = new i(a, m);
			var D = m.state === void 0 ? null : m.state;
			if (m.updater = Hr, m.props = a, m.state = D, C = {
				queue: [],
				replace: !1
			}, m._reactInternals = C, u = i.contextType, m.context = typeof u == "object" && u ? u._currentValue : Pr, u = i.getDerivedStateFromProps, typeof u == "function" && (u = u(a, D), D = u == null ? D : H({}, D, u), m.state = D), typeof i.getDerivedStateFromProps != "function" && typeof m.getSnapshotBeforeUpdate != "function" && (typeof m.UNSAFE_componentWillMount == "function" || typeof m.componentWillMount == "function")) if (i = m.state, typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount(), i !== m.state && Hr.enqueueReplaceState(m, m.state, null), C.queue !== null && 0 < C.queue.length) if (i = C.queue, u = C.replace, C.queue = null, C.replace = !1, u && i.length === 1) m.state = i[0];
			else {
				for (C = u ? i[0] : m.state, D = !0, u = +!!u; u < i.length; u++) E = i[u], E = typeof E == "function" ? E.call(m, C, a, void 0) : E, E != null && (D ? (D = !1, C = H({}, C, E)) : H(C, E));
				m.state = C;
			}
			else C.queue = null;
			if (i = m.render(), e.status === 12) throw null;
			a = t.keyPath, t.keyPath = n, ma(e, t, i, -1), t.keyPath = a;
		} else {
			if (i = ua(e, t, n, i, a, void 0), e.status === 12) throw null;
			da(e, t, n, i, ui !== 0, di, fi);
		}
		else if (typeof i == "string") if (m = t.blockedSegment, m === null) m = a.children, C = t.formatContext, D = t.keyPath, t.formatContext = Pe(C, i, a), t.keyPath = n, Sa(e, t, m, -1), t.formatContext = C, t.keyPath = D;
		else {
			if (D = Ot(m.chunks, i, a, e.resumableState, e.renderState, t.blockedPreamble, t.hoistableState, t.formatContext, m.lastPushedText), m.lastPushedText = !1, C = t.formatContext, u = t.keyPath, t.keyPath = n, (t.formatContext = Pe(C, i, a)).insertionMode === 3) {
				n = $i(e, 0, null, t.formatContext, !1, !1), m.preambleChildren.push(n), t.blockedSegment = n;
				try {
					n.status = 6, Sa(e, t, D, -1), n.lastPushedText && n.textEmbedded && n.chunks.push(Re), n.status = 1, Aa(e, t.blockedBoundary, n);
				} finally {
					t.blockedSegment = m;
				}
			} else Sa(e, t, D, -1);
			t.formatContext = C, t.keyPath = u;
			a: {
				switch (t = m.chunks, e = e.resumableState, i) {
					case "title":
					case "style":
					case "script":
					case "area":
					case "base":
					case "br":
					case "col":
					case "embed":
					case "hr":
					case "img":
					case "input":
					case "keygen":
					case "link":
					case "meta":
					case "param":
					case "source":
					case "track":
					case "wbr": break a;
					case "body":
						if (1 >= C.insertionMode) {
							e.hasBody = !0;
							break a;
						}
						break;
					case "html":
						if (C.insertionMode === 0) {
							e.hasHtml = !0;
							break a;
						}
						break;
					case "head": if (1 >= C.insertionMode) break a;
				}
				t.push(At(i));
			}
			m.lastPushedText = !1;
		}
		else {
			switch (i) {
				case b:
				case s:
				case c:
				case o:
					i = t.keyPath, t.keyPath = n, ma(e, t, a.children, -1), t.keyPath = i;
					return;
				case y:
					i = t.blockedSegment, i === null ? a.mode !== "hidden" && (i = t.keyPath, t.keyPath = n, Sa(e, t, a.children, -1), t.keyPath = i) : a.mode !== "hidden" && (i.chunks.push(It), i.lastPushedText = !1, m = t.keyPath, t.keyPath = n, Sa(e, t, a.children, -1), t.keyPath = m, i.chunks.push(Lt), i.lastPushedText = !1);
					return;
				case h:
					a: {
						if (i = a.children, a = a.revealOrder, a === "forwards" || a === "backwards" || a === "unstable_legacy-backwards") {
							if (T(i)) {
								la(e, t, n, i, a);
								break a;
							}
							if ((m = w(i)) && (m = m.call(i))) {
								if (C = m.next(), !C.done) {
									do
										C = m.next();
									while (!C.done);
									la(e, t, n, i, a);
								}
								break a;
							}
						}
						a === "together" ? (a = t.keyPath, m = t.row, C = t.row = ca(null), C.boundaries = [], C.together = !0, t.keyPath = n, ma(e, t, i, -1), --C.pendingTasks === 0 && aa(e, C), t.keyPath = a, t.row = m, m !== null && 0 < C.pendingTasks && (m.pendingTasks++, C.next = m)) : (a = t.keyPath, t.keyPath = n, ma(e, t, i, -1), t.keyPath = a);
					}
					return;
				case S:
				case v: throw Error(r(343));
				case p:
					a: if (t.replay !== null) {
						i = t.keyPath, m = t.formatContext, C = t.row, t.keyPath = n, t.formatContext = Le(e.resumableState, m), t.row = null, n = a.children;
						try {
							Sa(e, t, n, -1);
						} finally {
							t.keyPath = i, t.formatContext = m, t.row = C;
						}
					} else {
						i = t.keyPath, u = t.formatContext;
						var O = t.row;
						E = t.blockedBoundary, x = t.blockedPreamble;
						var k = t.hoistableState, A = t.blockedSegment, j = a.fallback;
						a = a.children;
						var M = /* @__PURE__ */ new Set(), N = 2 > t.formatContext.insertionMode ? Xi(e, t.row, M, je(), je()) : Xi(e, t.row, M, null, null);
						e.trackedPostpones !== null && (N.trackedContentKeyPath = n);
						var P = $i(e, A.chunks.length, N, t.formatContext, !1, !1);
						A.children.push(P), A.lastPushedText = !1;
						var F = $i(e, 0, null, t.formatContext, !1, !1);
						if (F.parentFlushed = !0, e.trackedPostpones !== null) {
							m = t.componentStack, C = [
								n[0],
								"Suspense Fallback",
								n[2]
							], D = [
								C[1],
								C[2],
								[],
								null
							], e.trackedPostpones.workingMap.set(C, D), N.trackedFallbackNode = D, t.blockedSegment = P, t.blockedPreamble = N.fallbackPreamble, t.keyPath = C, t.formatContext = Ie(e.resumableState, u), t.componentStack = ta(m), P.status = 6;
							try {
								Sa(e, t, j, -1), P.lastPushedText && P.textEmbedded && P.chunks.push(Re), P.status = 1, Aa(e, E, P);
							} catch (t) {
								throw P.status = e.status === 12 ? 3 : 4, t;
							} finally {
								t.blockedSegment = A, t.blockedPreamble = x, t.keyPath = i, t.formatContext = u;
							}
							t = Zi(e, null, a, -1, N, F, N.contentPreamble, N.contentState, t.abortSet, n, Le(e.resumableState, t.formatContext), t.context, t.treeContext, null, m), ea(t), e.pingedTasks.push(t);
						} else {
							t.blockedBoundary = N, t.blockedPreamble = N.contentPreamble, t.hoistableState = N.contentState, t.blockedSegment = F, t.keyPath = n, t.formatContext = Le(e.resumableState, u), t.row = null, F.status = 6;
							try {
								if (Sa(e, t, a, -1), F.lastPushedText && F.textEmbedded && F.chunks.push(Re), F.status = 1, Aa(e, N, F), ka(N, F), N.pendingTasks === 0 && N.status === 0) {
									if (N.status = 1, !Vi(e, N)) {
										O !== null && --O.pendingTasks === 0 && aa(e, O), e.pendingRootTasks === 0 && t.blockedPreamble && Fa(e);
										break a;
									}
								} else O !== null && O.together && sa(e, O);
							} catch (n) {
								N.status = 4, e.status === 12 ? (F.status = 3, m = e.fatalError) : (F.status = 4, m = n), C = na(t.componentStack), D = ra(e, m, C), N.errorDigest = D, ya(e, N);
							} finally {
								t.blockedBoundary = E, t.blockedPreamble = x, t.hoistableState = k, t.blockedSegment = A, t.keyPath = i, t.formatContext = u, t.row = O;
							}
							t = Zi(e, null, j, -1, E, P, N.fallbackPreamble, N.fallbackState, M, [
								n[0],
								"Suspense Fallback",
								n[2]
							], Ie(e.resumableState, t.formatContext), t.context, t.treeContext, t.row, ta(t.componentStack)), ea(t), e.pingedTasks.push(t);
						}
					}
					return;
			}
			if (typeof i == "object" && i) switch (i.$$typeof) {
				case f:
					if ("ref" in a) for (A in m = {}, a) A !== "ref" && (m[A] = a[A]);
					else m = a;
					i = ua(e, t, n, i.render, m, u), da(e, t, n, i, ui !== 0, di, fi);
					return;
				case g:
					fa(e, t, n, i.type, a, u);
					return;
				case d:
					if (C = a.children, m = t.keyPath, a = a.value, D = i._currentValue, i._currentValue = a, u = Fr, Fr = i = {
						parent: u,
						depth: u === null ? 0 : u.depth + 1,
						context: i,
						parentValue: D,
						value: a
					}, t.context = i, t.keyPath = n, ma(e, t, C, -1), e = Fr, e === null) throw Error(r(403));
					e.context._currentValue = e.parentValue, e = Fr = e.parent, t.context = e, t.keyPath = m;
					return;
				case l:
					a = a.children, i = a(i._context._currentValue), a = t.keyPath, t.keyPath = n, ma(e, t, i, -1), t.keyPath = a;
					return;
				case _:
					if (m = i._init, i = m(i._payload), e.status === 12) throw null;
					fa(e, t, n, i, a, u);
					return;
			}
			throw Error(r(130, i == null ? i : typeof i, ""));
		}
	}
	function pa(e, t, n, r, i) {
		var a = t.replay, o = t.blockedBoundary, s = $i(e, 0, null, t.formatContext, !1, !1);
		s.id = n, s.parentFlushed = !0;
		try {
			t.replay = null, t.blockedSegment = s, Sa(e, t, r, i), s.status = 1, Aa(e, o, s), o === null ? e.completedRootSegment = s : (ka(o, s), o.parentFlushed && e.partialBoundaries.push(o));
		} finally {
			t.replay = a, t.blockedSegment = null;
		}
	}
	function ma(e, t, n, r) {
		t.replay !== null && typeof t.replay.slots == "number" ? pa(e, t, t.replay.slots, n, r) : (t.node = n, t.childIndex = r, n = t.componentStack, ea(t), ha(e, t), t.componentStack = n);
	}
	function ha(e, t) {
		var n = t.node, o = t.childIndex;
		if (n !== null) {
			if (typeof n == "object") {
				switch (n.$$typeof) {
					case i:
						var s = n.type, c = n.key, l = n.props;
						n = l.ref;
						var u = n === void 0 ? null : n, f = Nr(s), m = c ?? (o === -1 ? 0 : o);
						if (c = [
							t.keyPath,
							f,
							m
						], t.replay !== null) a: {
							var h = t.replay;
							for (o = h.nodes, n = 0; n < o.length; n++) {
								var g = o[n];
								if (m === g[1]) {
									if (g.length === 4) {
										if (f !== null && f !== g[0]) throw Error(r(490, g[0], f));
										var v = g[2];
										f = g[3], m = t.node, t.replay = {
											nodes: v,
											slots: f,
											pendingTasks: 1
										};
										try {
											if (fa(e, t, c, s, l, u), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
											t.replay.pendingTasks--;
										} catch (r) {
											if (typeof r == "object" && r && (r === Xr || typeof r.then == "function")) throw t.node === m ? t.replay = h : o.splice(n, 1), r;
											t.replay.pendingTasks--, l = na(t.componentStack), c = e, e = t.blockedBoundary, s = r, l = ra(c, s, l), wa(c, e, v, f, s, l);
										}
										t.replay = h;
									} else {
										if (s !== p) throw Error(r(490, "Suspense", Nr(s) || "Unknown"));
										b: {
											h = void 0, s = g[5], u = g[2], f = g[3], m = g[4] === null ? [] : g[4][2], g = g[4] === null ? null : g[4][3];
											var y = t.keyPath, b = t.formatContext, x = t.row, S = t.replay, C = t.blockedBoundary, E = t.hoistableState, D = l.children, O = l.fallback, k = /* @__PURE__ */ new Set();
											l = 2 > t.formatContext.insertionMode ? Xi(e, t.row, k, je(), je()) : Xi(e, t.row, k, null, null), l.parentFlushed = !0, l.rootSegmentID = s, t.blockedBoundary = l, t.hoistableState = l.contentState, t.keyPath = c, t.formatContext = Le(e.resumableState, b), t.row = null, t.replay = {
												nodes: u,
												slots: f,
												pendingTasks: 1
											};
											try {
												if (Sa(e, t, D, -1), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
												if (t.replay.pendingTasks--, l.pendingTasks === 0 && l.status === 0) {
													l.status = 1, e.completedBoundaries.push(l);
													break b;
												}
											} catch (n) {
												l.status = 4, v = na(t.componentStack), h = ra(e, n, v), l.errorDigest = h, t.replay.pendingTasks--, e.clientRenderedBoundaries.push(l);
											} finally {
												t.blockedBoundary = C, t.hoistableState = E, t.replay = S, t.keyPath = y, t.formatContext = b, t.row = x;
											}
											v = Qi(e, null, {
												nodes: m,
												slots: g,
												pendingTasks: 0
											}, O, -1, C, l.fallbackState, k, [
												c[0],
												"Suspense Fallback",
												c[2]
											], Ie(e.resumableState, t.formatContext), t.context, t.treeContext, t.row, ta(t.componentStack)), ea(v), e.pingedTasks.push(v);
										}
									}
									o.splice(n, 1);
									break a;
								}
							}
						}
						else fa(e, t, c, s, l, u);
						return;
					case a: throw Error(r(257));
					case _:
						if (v = n._init, n = v(n._payload), e.status === 12) throw null;
						ma(e, t, n, o);
						return;
				}
				if (T(n)) {
					ga(e, t, n, o);
					return;
				}
				if ((v = w(n)) && (v = v.call(n))) {
					if (n = v.next(), !n.done) {
						l = [];
						do
							l.push(n.value), n = v.next();
						while (!n.done);
						ga(e, t, l, o);
					}
					return;
				}
				if (typeof n.then == "function") return t.thenableState = null, ma(e, t, Ai(n), o);
				if (n.$$typeof === d) return ma(e, t, n._currentValue, o);
				throw o = Object.prototype.toString.call(n), Error(r(31, o === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : o));
			}
			typeof n == "string" ? (o = t.blockedSegment, o !== null && (o.lastPushedText = ze(o.chunks, n, e.renderState, o.lastPushedText))) : (typeof n == "number" || typeof n == "bigint") && (o = t.blockedSegment, o !== null && (o.lastPushedText = ze(o.chunks, "" + n, e.renderState, o.lastPushedText)));
		}
	}
	function ga(e, t, n, i) {
		var a = t.keyPath;
		if (i !== -1 && (t.keyPath = [
			t.keyPath,
			"Fragment",
			i
		], t.replay !== null)) {
			for (var o = t.replay, s = o.nodes, c = 0; c < s.length; c++) {
				var l = s[c];
				if (l[1] === i) {
					i = l[2], l = l[3], t.replay = {
						nodes: i,
						slots: l,
						pendingTasks: 1
					};
					try {
						if (ga(e, t, n, -1), t.replay.pendingTasks === 1 && 0 < t.replay.nodes.length) throw Error(r(488));
						t.replay.pendingTasks--;
					} catch (r) {
						if (typeof r == "object" && r && (r === Xr || typeof r.then == "function")) throw r;
						t.replay.pendingTasks--, n = na(t.componentStack);
						var u = t.blockedBoundary, d = r;
						n = ra(e, d, n), wa(e, u, i, l, d, n);
					}
					t.replay = o, s.splice(c, 1);
					break;
				}
			}
			t.keyPath = a;
			return;
		}
		if (o = t.treeContext, s = n.length, t.replay !== null && (c = t.replay.slots, typeof c == "object" && c)) {
			for (i = 0; i < s; i++) l = n[i], t.treeContext = Wr(o, s, i), u = c[i], typeof u == "number" ? (pa(e, t, u, l, i), delete c[i]) : Sa(e, t, l, i);
			t.treeContext = o, t.keyPath = a;
			return;
		}
		for (c = 0; c < s; c++) i = n[c], t.treeContext = Wr(o, s, c), Sa(e, t, i, c);
		t.treeContext = o, t.keyPath = a;
	}
	function _a(e, t, n) {
		if (n.status = 5, n.rootSegmentID = e.nextSegmentId++, e = n.trackedContentKeyPath, e === null) throw Error(r(486));
		var i = n.trackedFallbackNode, a = [], o = t.workingMap.get(e);
		return o === void 0 ? (n = [
			e[1],
			e[2],
			a,
			null,
			i,
			n.rootSegmentID
		], t.workingMap.set(e, n), Ja(n, e[0], t), n) : (o[4] = i, o[5] = n.rootSegmentID, o);
	}
	function va(e, t, n, i) {
		i.status = 5;
		var a = n.keyPath, o = n.blockedBoundary;
		if (o === null) i.id = e.nextSegmentId++, t.rootSlots = i.id, e.completedRootSegment !== null && (e.completedRootSegment.status = 5);
		else {
			if (o !== null && o.status === 0) {
				var s = _a(e, t, o);
				if (o.trackedContentKeyPath === a && n.childIndex === -1) {
					i.id === -1 && (i.id = i.parentFlushed ? o.rootSegmentID : e.nextSegmentId++), s[3] = i.id;
					return;
				}
			}
			if (i.id === -1 && (i.id = i.parentFlushed && o !== null ? o.rootSegmentID : e.nextSegmentId++), n.childIndex === -1) a === null ? t.rootSlots = i.id : (n = t.workingMap.get(a), n === void 0 ? (n = [
				a[1],
				a[2],
				[],
				i.id
			], Ja(n, a[0], t)) : n[3] = i.id);
			else {
				if (a === null) {
					if (e = t.rootSlots, e === null) e = t.rootSlots = {};
					else if (typeof e == "number") throw Error(r(491));
				} else if (o = t.workingMap, s = o.get(a), s === void 0) e = {}, s = [
					a[1],
					a[2],
					[],
					e
				], o.set(a, s), Ja(s, a[0], t);
				else if (e = s[3], e === null) e = s[3] = {};
				else if (typeof e == "number") throw Error(r(491));
				e[n.childIndex] = i.id;
			}
		}
	}
	function ya(e, t) {
		e = e.trackedPostpones, e !== null && (t = t.trackedContentKeyPath, t !== null && (t = e.workingMap.get(t), t !== void 0 && (t.length = 4, t[2] = [], t[3] = null)));
	}
	function ba(e, t, n) {
		return Qi(e, n, t.replay, t.node, t.childIndex, t.blockedBoundary, t.hoistableState, t.abortSet, t.keyPath, t.formatContext, t.context, t.treeContext, t.row, t.componentStack);
	}
	function xa(e, t, n) {
		var r = t.blockedSegment, i = $i(e, r.chunks.length, null, t.formatContext, r.lastPushedText, !0);
		return r.children.push(i), r.lastPushedText = !1, Zi(e, n, t.node, t.childIndex, t.blockedBoundary, i, t.blockedPreamble, t.hoistableState, t.abortSet, t.keyPath, t.formatContext, t.context, t.treeContext, t.row, t.componentStack);
	}
	function Sa(e, t, n, r) {
		var i = t.formatContext, a = t.context, o = t.keyPath, s = t.treeContext, c = t.componentStack, l = t.blockedSegment;
		if (l === null) {
			l = t.replay;
			try {
				return ma(e, t, n, r);
			} catch (u) {
				if (xi(), n = u === Xr ? $r() : u, e.status !== 12 && typeof n == "object" && n) {
					if (typeof n.then == "function") {
						r = u === Xr ? bi() : null, e = ba(e, t, r).ping, n.then(e, e), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, t.replay = l, Vr(a);
						return;
					}
					if (n.message === "Maximum call stack size exceeded") {
						n = u === Xr ? bi() : null, n = ba(e, t, n), e.pingedTasks.push(n), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, t.replay = l, Vr(a);
						return;
					}
				}
			}
		} else {
			var u = l.children.length, d = l.chunks.length;
			try {
				return ma(e, t, n, r);
			} catch (r) {
				if (xi(), l.children.length = u, l.chunks.length = d, n = r === Xr ? $r() : r, e.status !== 12 && typeof n == "object" && n) {
					if (typeof n.then == "function") {
						l = n, n = r === Xr ? bi() : null, e = xa(e, t, n).ping, l.then(e, e), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, Vr(a);
						return;
					}
					if (n.message === "Maximum call stack size exceeded") {
						l = r === Xr ? bi() : null, l = xa(e, t, l), e.pingedTasks.push(l), t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, t.componentStack = c, Vr(a);
						return;
					}
				}
			}
		}
		throw t.formatContext = i, t.context = a, t.keyPath = o, t.treeContext = s, Vr(a), n;
	}
	function Ca(e) {
		var t = e.blockedBoundary, n = e.blockedSegment;
		n !== null && (n.status = 3, ja(this, t, e.row, n));
	}
	function wa(e, t, n, i, a, o) {
		for (var s = 0; s < n.length; s++) {
			var c = n[s];
			if (c.length === 4) wa(e, t, c[2], c[3], a, o);
			else {
				c = c[5];
				var l = e, u = o, d = Xi(l, null, /* @__PURE__ */ new Set(), null, null);
				d.parentFlushed = !0, d.rootSegmentID = c, d.status = 4, d.errorDigest = u, d.parentFlushed && l.clientRenderedBoundaries.push(d);
			}
		}
		if (n.length = 0, i !== null) {
			if (t === null) throw Error(r(487));
			if (t.status !== 4 && (t.status = 4, t.errorDigest = o, t.parentFlushed && e.clientRenderedBoundaries.push(t)), typeof i == "object") for (var f in i) delete i[f];
		}
	}
	function Ta(e, t, n) {
		var r = e.blockedBoundary, i = e.blockedSegment;
		if (i !== null) {
			if (i.status === 6) return;
			i.status = 3;
		}
		var a = na(e.componentStack);
		if (r === null) {
			if (t.status !== 13 && t.status !== 14) {
				if (r = e.replay, r === null) {
					t.trackedPostpones !== null && i !== null ? (r = t.trackedPostpones, ra(t, n, a), va(t, r, e, i), ja(t, null, e.row, i)) : (ra(t, n, a), ia(t, n));
					return;
				}
				r.pendingTasks--, r.pendingTasks === 0 && 0 < r.nodes.length && (i = ra(t, n, a), wa(t, null, r.nodes, r.slots, n, i)), t.pendingRootTasks--, t.pendingRootTasks === 0 && Da(t);
			}
		} else {
			var o = t.trackedPostpones;
			if (r.status !== 4) {
				if (o !== null && i !== null) return ra(t, n, a), va(t, o, e, i), r.fallbackAbortableTasks.forEach(function(e) {
					return Ta(e, t, n);
				}), r.fallbackAbortableTasks.clear(), ja(t, r, e.row, i);
				r.status = 4, i = ra(t, n, a), r.status = 4, r.errorDigest = i, ya(t, r), r.parentFlushed && t.clientRenderedBoundaries.push(r);
			}
			r.pendingTasks--, i = r.row, i !== null && --i.pendingTasks === 0 && aa(t, i), r.fallbackAbortableTasks.forEach(function(e) {
				return Ta(e, t, n);
			}), r.fallbackAbortableTasks.clear();
		}
		e = e.row, e !== null && --e.pendingTasks === 0 && aa(t, e), t.allPendingTasks--, t.allPendingTasks === 0 && Oa(t);
	}
	function Ea(e, t) {
		try {
			var n = e.renderState, r = n.onHeaders;
			if (r) {
				var i = n.headers;
				if (i) {
					n.headers = null;
					var a = i.preconnects;
					if (i.fontPreloads && (a && (a += ", "), a += i.fontPreloads), i.highImagePreloads && (a && (a += ", "), a += i.highImagePreloads), !t) {
						var o = n.styles.values(), s = o.next();
						b: for (; 0 < i.remainingCapacity && !s.done; s = o.next()) for (var c = s.value.sheets.values(), l = c.next(); 0 < i.remainingCapacity && !l.done; l = c.next()) {
							var u = l.value, d = u.props, f = d.href, p = u.props, m = Sr(p.href, "style", {
								crossOrigin: p.crossOrigin,
								integrity: p.integrity,
								nonce: p.nonce,
								type: p.type,
								fetchPriority: p.fetchPriority,
								referrerPolicy: p.referrerPolicy,
								media: p.media
							});
							if (0 <= (i.remainingCapacity -= m.length + 2)) n.resets.style[f] = he, a && (a += ", "), a += m, n.resets.style[f] = typeof d.crossOrigin == "string" || typeof d.integrity == "string" ? [d.crossOrigin, d.integrity] : he;
							else break b;
						}
					}
					r(a ? { Link: a } : {});
				}
			}
		} catch (t) {
			ra(e, t, {});
		}
	}
	function Da(e) {
		e.trackedPostpones === null && Ea(e, !0), e.trackedPostpones === null && Fa(e), e.onShellError = Yr, e = e.onShellReady, e();
	}
	function Oa(e) {
		Ea(e, e.trackedPostpones === null ? !0 : e.completedRootSegment === null || e.completedRootSegment.status !== 5), Fa(e), e = e.onAllReady, e();
	}
	function ka(e, t) {
		if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null && t.children[0].id === -1) {
			var n = t.children[0];
			n.id = t.id, n.parentFlushed = !0, n.status !== 1 && n.status !== 3 && n.status !== 4 || ka(e, n);
		} else e.completedSegments.push(t);
	}
	function Aa(e, t, n) {
		if (B !== null) {
			n = n.chunks;
			for (var r = 0, i = 0; i < n.length; i++) r += n[i].byteLength;
			t === null ? e.byteSize += r : t.byteSize += r;
		}
	}
	function ja(e, t, n, i) {
		if (n !== null && (--n.pendingTasks === 0 ? aa(e, n) : n.together && sa(e, n)), e.allPendingTasks--, t === null) {
			if (i !== null && i.parentFlushed) {
				if (e.completedRootSegment !== null) throw Error(r(389));
				e.completedRootSegment = i;
			}
			e.pendingRootTasks--, e.pendingRootTasks === 0 && Da(e);
		} else if (t.pendingTasks--, t.status !== 4) if (t.pendingTasks === 0) {
			if (t.status === 0 && (t.status = 1), i !== null && i.parentFlushed && (i.status === 1 || i.status === 3) && ka(t, i), t.parentFlushed && e.completedBoundaries.push(t), t.status === 1) n = t.row, n !== null && kr(n.hoistables, t.contentState), Vi(e, t) || (t.fallbackAbortableTasks.forEach(Ca, e), t.fallbackAbortableTasks.clear(), n !== null && --n.pendingTasks === 0 && aa(e, n)), e.pendingRootTasks === 0 && e.trackedPostpones === null && t.contentPreamble !== null && Fa(e);
			else if (t.status === 5 && (t = t.row, t !== null)) {
				if (e.trackedPostpones !== null) {
					n = e.trackedPostpones;
					var a = t.next;
					if (a !== null && (i = a.boundaries, i !== null)) for (a.boundaries = null, a = 0; a < i.length; a++) {
						var o = i[a];
						_a(e, n, o), ja(e, o, null, null);
					}
				}
				--t.pendingTasks === 0 && aa(e, t);
			}
		} else i === null || !i.parentFlushed || i.status !== 1 && i.status !== 3 || (ka(t, i), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)), t = t.row, t !== null && t.together && sa(e, t);
		e.allPendingTasks === 0 && Oa(e);
	}
	function Ma(e) {
		if (e.status !== 14 && e.status !== 13) {
			var t = Fr, n = de.H;
			de.H = Mi;
			var i = de.A;
			de.A = Pi;
			var a = Ji;
			Ji = e;
			var o = Ni;
			Ni = e.resumableState;
			try {
				var s = e.pingedTasks, c;
				for (c = 0; c < s.length; c++) {
					var l = s[c], u = e, d = l.blockedSegment;
					if (d === null) {
						var f = u;
						if (l.replay.pendingTasks !== 0) {
							Vr(l.context);
							try {
								if (typeof l.replay.slots == "number" ? pa(f, l, l.replay.slots, l.node, l.childIndex) : ha(f, l), l.replay.pendingTasks === 1 && 0 < l.replay.nodes.length) throw Error(r(488));
								l.replay.pendingTasks--, l.abortSet.delete(l), ja(f, l.blockedBoundary, l.row, null);
							} catch (e) {
								xi();
								var p = e === Xr ? $r() : e;
								if (typeof p == "object" && p && typeof p.then == "function") {
									var m = l.ping;
									p.then(m, m), l.thenableState = e === Xr ? bi() : null;
								} else {
									l.replay.pendingTasks--, l.abortSet.delete(l);
									var h = na(l.componentStack);
									u = void 0;
									var g = f, _ = l.blockedBoundary, v = f.status === 12 ? f.fatalError : p, y = l.replay.nodes, b = l.replay.slots;
									u = ra(g, v, h), wa(g, _, y, b, v, u), f.pendingRootTasks--, f.pendingRootTasks === 0 && Da(f), f.allPendingTasks--, f.allPendingTasks === 0 && Oa(f);
								}
							}
						}
					} else if (f = void 0, g = d, g.status === 0) {
						g.status = 6, Vr(l.context);
						var x = g.children.length, S = g.chunks.length;
						try {
							ha(u, l), g.lastPushedText && g.textEmbedded && g.chunks.push(Re), l.abortSet.delete(l), g.status = 1, Aa(u, l.blockedBoundary, g), ja(u, l.blockedBoundary, l.row, g);
						} catch (e) {
							xi(), g.children.length = x, g.chunks.length = S;
							var C = e === Xr ? $r() : u.status === 12 ? u.fatalError : e;
							if (u.status === 12 && u.trackedPostpones !== null) {
								var w = u.trackedPostpones, T = na(l.componentStack);
								l.abortSet.delete(l), ra(u, C, T), va(u, w, l, g), ja(u, l.blockedBoundary, l.row, g);
							} else if (typeof C == "object" && C && typeof C.then == "function") {
								g.status = 0, l.thenableState = e === Xr ? bi() : null;
								var E = l.ping;
								C.then(E, E);
							} else {
								var D = na(l.componentStack);
								l.abortSet.delete(l), g.status = 4;
								var O = l.blockedBoundary, k = l.row;
								if (k !== null && --k.pendingTasks === 0 && aa(u, k), u.allPendingTasks--, f = ra(u, C, D), O === null) ia(u, C);
								else if (O.pendingTasks--, O.status !== 4) {
									O.status = 4, O.errorDigest = f, ya(u, O);
									var A = O.row;
									A !== null && --A.pendingTasks === 0 && aa(u, A), O.parentFlushed && u.clientRenderedBoundaries.push(O), u.pendingRootTasks === 0 && u.trackedPostpones === null && O.contentPreamble !== null && Fa(u);
								}
								u.allPendingTasks === 0 && Oa(u);
							}
						}
					}
				}
				s.splice(0, c), e.destination !== null && Ua(e, e.destination);
			} catch (t) {
				ra(e, t, {}), ia(e, t);
			} finally {
				Ni = o, de.H = n, de.A = i, n === Mi && Vr(t), Ji = a;
			}
		}
	}
	function Na(e, t, n) {
		t.preambleChildren.length && n.push(t.preambleChildren);
		for (var r = !1, i = 0; i < t.children.length; i++) r = Pa(e, t.children[i], n) || r;
		return r;
	}
	function Pa(e, t, n) {
		var i = t.boundary;
		if (i === null) return Na(e, t, n);
		var a = i.contentPreamble, o = i.fallbackPreamble;
		if (a === null || o === null) return !1;
		switch (i.status) {
			case 1:
				if (jt(e.renderState, a), e.byteSize += i.byteSize, t = i.completedSegments[0], !t) throw Error(r(391));
				return Na(e, t, n);
			case 5: if (e.trackedPostpones !== null) return !0;
			case 4: if (t.status === 1) return jt(e.renderState, o), Na(e, t, n);
			default: return !0;
		}
	}
	function Fa(e) {
		if (e.completedRootSegment && e.completedPreambleSegments === null) {
			var t = [], n = e.byteSize, r = Pa(e, e.completedRootSegment, t), i = e.renderState.preamble;
			!1 === r || i.headChunks && i.bodyChunks ? e.completedPreambleSegments = t : e.byteSize = n;
		}
	}
	function Ia(e, t, n, i) {
		switch (n.parentFlushed = !0, n.status) {
			case 0: n.id = e.nextSegmentId++;
			case 5: return i = n.id, n.lastPushedText = !1, n.textEmbedded = !1, e = e.renderState, F(t, Pt), F(t, e.placeholderPrefix), e = R(i.toString(16)), F(t, e), I(t, Ft);
			case 1:
				n.status = 2;
				var a = !0, o = n.chunks, s = 0;
				n = n.children;
				for (var c = 0; c < n.length; c++) {
					for (a = n[c]; s < a.index; s++) F(t, o[s]);
					a = Ra(e, t, a, i);
				}
				for (; s < o.length - 1; s++) F(t, o[s]);
				return s < o.length && (a = I(t, o[s])), a;
			case 3: return !0;
			default: throw Error(r(390));
		}
	}
	var La = 0;
	function Ra(e, t, n, i) {
		var a = n.boundary;
		if (a === null) return Ia(e, t, n, i);
		if (a.parentFlushed = !0, a.status === 4) {
			var o = a.row;
			o !== null && --o.pendingTasks === 0 && aa(e, o), a = a.errorDigest, I(t, Vt), F(t, Ut), a && (F(t, Gt), F(t, R(G(a))), F(t, Wt)), I(t, Kt), Ia(e, t, n, i);
		} else if (a.status !== 1) a.status === 0 && (a.rootSegmentID = e.nextSegmentId++), 0 < a.completedSegments.length && e.partialBoundaries.push(a), qt(t, e.renderState, a.rootSegmentID), i && kr(i, a.fallbackState), Ia(e, t, n, i);
		else if (!Ha && Vi(e, a) && (La + a.byteSize > e.progressiveChunkSize || Ar(a.contentState))) a.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(a), qt(t, e.renderState, a.rootSegmentID), Ia(e, t, n, i);
		else {
			if (La += a.byteSize, i && kr(i, a.contentState), n = a.row, n !== null && Vi(e, a) && --n.pendingTasks === 0 && aa(e, n), I(t, Rt), n = a.completedSegments, n.length !== 1) throw Error(r(391));
			Ra(e, t, n[0], i);
		}
		return I(t, Ht);
	}
	function za(e, t, n, r) {
		return hn(t, e.renderState, n.parentFormatContext, n.id), Ra(e, t, n, r), gn(t, n.parentFormatContext);
	}
	function Ba(e, t, n) {
		La = n.byteSize;
		for (var r = n.completedSegments, i = 0; i < r.length; i++) Va(e, t, n, r[i]);
		r.length = 0, r = n.row, r !== null && Vi(e, n) && --r.pendingTasks === 0 && aa(e, r), qn(t, n.contentState, e.renderState), r = e.resumableState, e = e.renderState, i = n.rootSegmentID, n = n.contentState;
		var a = e.stylesToHoist;
		return e.stylesToHoist = !1, F(t, e.startInlineScript), F(t, rt), a ? (!(r.instructions & 4) && (r.instructions |= 4, F(t, kn)), !(r.instructions & 2) && (r.instructions |= 2, F(t, xn)), r.instructions & 8 ? F(t, wn) : (r.instructions |= 8, F(t, Cn))) : (!(r.instructions & 2) && (r.instructions |= 2, F(t, xn)), F(t, Sn)), r = R(i.toString(16)), F(t, e.boundaryPrefix), F(t, r), F(t, Tn), F(t, e.segmentPrefix), F(t, r), a ? (F(t, En), dr(t, n)) : F(t, Dn), n = I(t, On), Mt(t, e) && n;
	}
	function Va(e, t, n, i) {
		if (i.status === 2) return !0;
		var a = n.contentState, o = i.id;
		if (o === -1) {
			if ((i.id = n.rootSegmentID) === -1) throw Error(r(392));
			return za(e, t, i, a);
		}
		return o === n.rootSegmentID ? za(e, t, i, a) : (za(e, t, i, a), n = e.resumableState, e = e.renderState, F(t, e.startInlineScript), F(t, rt), n.instructions & 1 ? F(t, vn) : (n.instructions |= 1, F(t, _n)), F(t, e.segmentPrefix), o = R(o.toString(16)), F(t, o), F(t, yn), F(t, e.placeholderPrefix), F(t, o), t = I(t, bn), t);
	}
	var Ha = !1;
	function Ua(e, t) {
		N = new Uint8Array(2048), P = 0;
		try {
			if (!(0 < e.pendingRootTasks)) {
				var n, r = e.completedRootSegment;
				if (r !== null) {
					if (r.status === 5) return;
					var i = e.completedPreambleSegments;
					if (i === null) return;
					La = e.byteSize;
					var a = e.resumableState, o = e.renderState, s = o.preamble, c = s.htmlChunks, l = s.headChunks, u;
					if (c) {
						for (u = 0; u < c.length; u++) F(t, c[u]);
						if (l) for (u = 0; u < l.length; u++) F(t, l[u]);
						else F(t, Et("head")), F(t, rt);
					} else if (l) for (u = 0; u < l.length; u++) F(t, l[u]);
					var d = o.charsetChunks;
					for (u = 0; u < d.length; u++) F(t, d[u]);
					d.length = 0, o.preconnects.forEach(Jn, t), o.preconnects.clear();
					var f = o.viewportChunks;
					for (u = 0; u < f.length; u++) F(t, f[u]);
					f.length = 0, o.fontPreloads.forEach(Jn, t), o.fontPreloads.clear(), o.highImagePreloads.forEach(Jn, t), o.highImagePreloads.clear(), ge = o, o.styles.forEach(nr, t), ge = null;
					var p = o.importMapChunks;
					for (u = 0; u < p.length; u++) F(t, p[u]);
					p.length = 0, o.bootstrapScripts.forEach(Jn, t), o.scripts.forEach(Jn, t), o.scripts.clear(), o.bulkPreloads.forEach(Jn, t), o.bulkPreloads.clear(), c || l || (a.instructions |= 32);
					var m = o.hoistableChunks;
					for (u = 0; u < m.length; u++) F(t, m[u]);
					for (a = m.length = 0; a < i.length; a++) {
						var h = i[a];
						for (o = 0; o < h.length; o++) Ra(e, t, h[o], null);
					}
					var g = e.renderState.preamble, _ = g.headChunks;
					(g.htmlChunks || _) && F(t, At("head"));
					var v = g.bodyChunks;
					if (v) for (i = 0; i < v.length; i++) F(t, v[i]);
					Ra(e, t, r, null), e.completedRootSegment = null;
					var y = e.renderState;
					if (e.allPendingTasks !== 0 || e.clientRenderedBoundaries.length !== 0 || e.completedBoundaries.length !== 0 || e.trackedPostpones !== null && (e.trackedPostpones.rootNodes.length !== 0 || e.trackedPostpones.rootSlots !== null)) {
						var b = e.resumableState;
						if (!(b.instructions & 64)) {
							if (b.instructions |= 64, F(t, y.startInlineScript), !(b.instructions & 32)) {
								b.instructions |= 32;
								var x = "_" + b.idPrefix + "R_";
								F(t, ar), F(t, R(G(x))), F(t, qe);
							}
							F(t, rt), F(t, Nt), I(t, K);
						}
					}
					Mt(t, y);
				}
				var S = e.renderState;
				r = 0;
				var C = S.viewportChunks;
				for (r = 0; r < C.length; r++) F(t, C[r]);
				C.length = 0, S.preconnects.forEach(Jn, t), S.preconnects.clear(), S.fontPreloads.forEach(Jn, t), S.fontPreloads.clear(), S.highImagePreloads.forEach(Jn, t), S.highImagePreloads.clear(), S.styles.forEach(ir, t), S.scripts.forEach(Jn, t), S.scripts.clear(), S.bulkPreloads.forEach(Jn, t), S.bulkPreloads.clear();
				var w = S.hoistableChunks;
				for (r = 0; r < w.length; r++) F(t, w[r]);
				w.length = 0;
				var T = e.clientRenderedBoundaries;
				for (n = 0; n < T.length; n++) {
					var E = T[n];
					S = t;
					var D = e.resumableState, O = e.renderState, k = E.rootSegmentID, A = E.errorDigest;
					F(S, O.startInlineScript), F(S, rt), D.instructions & 4 ? F(S, jn) : (D.instructions |= 4, F(S, An)), F(S, O.boundaryPrefix), F(S, R(k.toString(16))), F(S, Mn), A && (F(S, Nn), F(S, R(In(A || ""))));
					var j = I(S, Pn);
					if (!j) {
						e.destination = null, n++, T.splice(0, n);
						return;
					}
				}
				T.splice(0, n);
				var M = e.completedBoundaries;
				for (n = 0; n < M.length; n++) if (!Ba(e, t, M[n])) {
					e.destination = null, n++, M.splice(0, n);
					return;
				}
				M.splice(0, n), L(t), N = new Uint8Array(2048), P = 0, Ha = !0;
				var ee = e.partialBoundaries;
				for (n = 0; n < ee.length; n++) {
					var z = ee[n];
					a: {
						T = e, E = t, La = z.byteSize;
						var B = z.completedSegments;
						for (j = 0; j < B.length; j++) if (!Va(T, E, z, B[j])) {
							j++, B.splice(0, j);
							var V = !1;
							break a;
						}
						B.splice(0, j);
						var H = z.row;
						H !== null && H.together && z.pendingTasks === 1 && (H.pendingTasks === 1 ? oa(T, H, H.hoistables) : H.pendingTasks--), V = qn(E, z.contentState, T.renderState);
					}
					if (!V) {
						e.destination = null, n++, ee.splice(0, n);
						return;
					}
				}
				ee.splice(0, n), Ha = !1;
				var U = e.completedBoundaries;
				for (n = 0; n < U.length; n++) if (!Ba(e, t, U[n])) {
					e.destination = null, n++, U.splice(0, n);
					return;
				}
				U.splice(0, n);
			}
		} finally {
			Ha = !1, e.allPendingTasks === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 ? (e.flushScheduled = !1, n = e.resumableState, n.hasBody && F(t, At("body")), n.hasHtml && F(t, At("html")), L(t), e.status = 14, t.close(), e.destination = null) : L(t);
		}
	}
	function Wa(e) {
		e.flushScheduled = e.destination !== null, M(function() {
			return Ma(e);
		}), k(function() {
			e.status === 10 && (e.status = 11), e.trackedPostpones === null && Ea(e, e.pendingRootTasks === 0);
		});
	}
	function Ga(e) {
		!1 === e.flushScheduled && e.pingedTasks.length === 0 && e.destination !== null && (e.flushScheduled = !0, k(function() {
			var t = e.destination;
			t ? Ua(e, t) : e.flushScheduled = !1;
		}));
	}
	function Ka(e, t) {
		if (e.status === 13) e.status = 14, V(t, e.fatalError);
		else if (e.status !== 14 && e.destination === null) {
			e.destination = t;
			try {
				Ua(e, t);
			} catch (t) {
				ra(e, t, {}), ia(e, t);
			}
		}
	}
	function qa(e, t) {
		(e.status === 11 || e.status === 10) && (e.status = 12);
		try {
			var n = e.abortableTasks;
			if (0 < n.size) {
				var i = t === void 0 ? Error(r(432)) : typeof t == "object" && t && typeof t.then == "function" ? Error(r(530)) : t;
				e.fatalError = i, n.forEach(function(t) {
					return Ta(t, e, i);
				}), n.clear();
			}
			e.destination !== null && Ua(e, e.destination);
		} catch (t) {
			ra(e, t, {}), ia(e, t);
		}
	}
	function Ja(e, t, n) {
		if (t === null) n.rootNodes.push(e);
		else {
			var r = n.workingMap, i = r.get(t);
			i === void 0 && (i = [
				t[1],
				t[2],
				[],
				null
			], r.set(t, i), Ja(i, t[0], n)), i[2].push(e);
		}
	}
	function Ya(e) {
		var t = e.trackedPostpones;
		if (t === null || t.rootNodes.length === 0 && t.rootSlots === null) return e.trackedPostpones = null;
		if (e.completedRootSegment === null || e.completedRootSegment.status !== 5 && e.completedPreambleSegments !== null) {
			var n = e.nextSegmentId, r = t.rootSlots, i = e.resumableState;
			i.bootstrapScriptContent = void 0, i.bootstrapScripts = void 0, i.bootstrapModules = void 0;
		} else {
			n = 0, r = -1, i = e.resumableState;
			var a = e.renderState;
			i.nextFormID = 0, i.hasBody = !1, i.hasHtml = !1, i.unknownResources = { font: a.resets.font }, i.dnsResources = a.resets.dns, i.connectResources = a.resets.connect, i.imageResources = a.resets.image, i.styleResources = a.resets.style, i.scriptResources = {}, i.moduleUnknownResources = {}, i.moduleScriptResources = {}, i.instructions = 0;
		}
		return {
			nextSegmentId: n,
			rootFormatContext: e.rootFormatContext,
			progressiveChunkSize: e.progressiveChunkSize,
			resumableState: e.resumableState,
			replayNodes: t.rootNodes,
			replaySlots: r
		};
	}
	function Xa() {
		var e = t.version;
		if (e !== "19.2.6") throw Error(r(527, e, "19.2.6"));
	}
	Xa(), Xa(), e.prerender = function(e, t) {
		return new Promise(function(n, r) {
			var i = t ? t.onHeaders : void 0, a;
			i && (a = function(e) {
				i(new Headers(e));
			});
			var o = Ae(t ? t.identifierPrefix : void 0, t ? t.unstable_externalRuntimeSrc : void 0, t ? t.bootstrapScriptContent : void 0, t ? t.bootstrapScripts : void 0, t ? t.bootstrapModules : void 0), s = Gi(e, o, ke(o, void 0, t ? t.unstable_externalRuntimeSrc : void 0, t ? t.importMap : void 0, a, t ? t.maxHeadersLength : void 0), Ne(t ? t.namespaceURI : void 0), t ? t.progressiveChunkSize : void 0, t ? t.onError : void 0, function() {
				var e = new ReadableStream({
					type: "bytes",
					pull: function(e) {
						Ka(s, e);
					},
					cancel: function(e) {
						s.destination = null, qa(s, e);
					}
				}, { highWaterMark: 0 });
				e = {
					postponed: Ya(s),
					prelude: e
				}, n(e);
			}, void 0, void 0, r, t ? t.onPostpone : void 0);
			if (t && t.signal) {
				var c = t.signal;
				if (c.aborted) qa(s, c.reason);
				else {
					var l = function() {
						qa(s, c.reason), c.removeEventListener("abort", l);
					};
					c.addEventListener("abort", l);
				}
			}
			Wa(s);
		});
	}, e.renderToReadableStream = function(e, t) {
		return new Promise(function(n, r) {
			var i, a, o = new Promise(function(e, t) {
				a = e, i = t;
			}), s = t ? t.onHeaders : void 0, c;
			s && (c = function(e) {
				s(new Headers(e));
			});
			var l = Ae(t ? t.identifierPrefix : void 0, t ? t.unstable_externalRuntimeSrc : void 0, t ? t.bootstrapScriptContent : void 0, t ? t.bootstrapScripts : void 0, t ? t.bootstrapModules : void 0), u = Wi(e, l, ke(l, t ? t.nonce : void 0, t ? t.unstable_externalRuntimeSrc : void 0, t ? t.importMap : void 0, c, t ? t.maxHeadersLength : void 0), Ne(t ? t.namespaceURI : void 0), t ? t.progressiveChunkSize : void 0, t ? t.onError : void 0, a, function() {
				var e = new ReadableStream({
					type: "bytes",
					pull: function(e) {
						Ka(u, e);
					},
					cancel: function(e) {
						u.destination = null, qa(u, e);
					}
				}, { highWaterMark: 0 });
				e.allReady = o, n(e);
			}, function(e) {
				o.catch(function() {}), r(e);
			}, i, t ? t.onPostpone : void 0, t ? t.formState : void 0);
			if (t && t.signal) {
				var d = t.signal;
				if (d.aborted) qa(u, d.reason);
				else {
					var f = function() {
						qa(u, d.reason), d.removeEventListener("abort", f);
					};
					d.addEventListener("abort", f);
				}
			}
			Wa(u);
		});
	}, e.resume = function(e, t, n) {
		return new Promise(function(r, i) {
			var a, o, s = new Promise(function(e, t) {
				o = e, a = t;
			}), c = Ki(e, t, ke(t.resumableState, n ? n.nonce : void 0, void 0, void 0, void 0, void 0), n ? n.onError : void 0, o, function() {
				var e = new ReadableStream({
					type: "bytes",
					pull: function(e) {
						Ka(c, e);
					},
					cancel: function(e) {
						c.destination = null, qa(c, e);
					}
				}, { highWaterMark: 0 });
				e.allReady = s, r(e);
			}, function(e) {
				s.catch(function() {}), i(e);
			}, a, n ? n.onPostpone : void 0);
			if (n && n.signal) {
				var l = n.signal;
				if (l.aborted) qa(c, l.reason);
				else {
					var u = function() {
						qa(c, l.reason), l.removeEventListener("abort", u);
					};
					l.addEventListener("abort", u);
				}
			}
			Wa(c);
		});
	}, e.resumeAndPrerender = function(e, t, n) {
		return new Promise(function(r, i) {
			var a = qi(e, t, ke(t.resumableState, void 0, void 0, void 0, void 0, void 0), n ? n.onError : void 0, function() {
				var e = new ReadableStream({
					type: "bytes",
					pull: function(e) {
						Ka(a, e);
					},
					cancel: function(e) {
						a.destination = null, qa(a, e);
					}
				}, { highWaterMark: 0 });
				e = {
					postponed: Ya(a),
					prelude: e
				}, r(e);
			}, void 0, void 0, i, n ? n.onPostpone : void 0);
			if (n && n.signal) {
				var o = n.signal;
				if (o.aborted) qa(a, o.reason);
				else {
					var s = function() {
						qa(a, o.reason), o.removeEventListener("abort", s);
					};
					o.addEventListener("abort", s);
				}
			}
			Wa(a);
		});
	}, e.version = "19.2.6";
})), y = /* @__PURE__ */ o(((e) => {
	var t = _(), n = v();
	e.version = t.version, e.renderToString = t.renderToString, e.renderToStaticMarkup = t.renderToStaticMarkup, e.renderToReadableStream = n.renderToReadableStream, e.resume = n.resume;
})), b = /* @__PURE__ */ c(u(), 1), x = /* @__PURE__ */ c(m(), 1), S = g(), C = y();
function w(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = w(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function T() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = w(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/class-variance-authority/dist/index.mjs
var E = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, D = T, O = (e, t) => (n) => {
	if (t?.variants == null) return D(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = E(t) || E(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return D(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, k = Object.defineProperty, A = (e, t) => k(e, "name", {
	value: t,
	configurable: !0
});
function j(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
A(j, "setRef");
function M(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = j(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : j(e[t], null);
			}
		};
	};
}
A(M, "composeRefs");
function N(...e) {
	return b.useCallback(M(...e), e);
}
A(N, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-primitive/node_modules/@radix-ui/react-slot/dist/index.mjs
var P = Object.defineProperty, F = (e, t) => P(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function I(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		U(r) && typeof ie == "function" && (r = ie(r._payload)), b.Children.forEach(r, (e) => {
			if (V(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				U(n) && typeof ie == "function" && (n = ie(n._payload)), a = R(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? B(a) : void 0, l = N(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? re(e) : ne(e));
			return r;
		}
		let u = z(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
F(I, "createSlot");
var L = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function ee(e) {
	let t = /* @__PURE__ */ F((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = L, t;
}
F(ee, "createSlottable");
var R = /* @__PURE__ */ F((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function z(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
F(z, "mergeProps");
function B(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
F(B, "getElementRef");
function V(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === L;
}
F(V, "isSlottable");
var H = Symbol.for("react.lazy");
function U(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === H && "_payload" in e && te(e._payload);
}
F(U, "isLazyComponent");
function te(e) {
	return typeof e == "object" && !!e && "then" in e;
}
F(te, "isPromiseLike");
var ne = /* @__PURE__ */ F((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), re = /* @__PURE__ */ F((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), ie = b.use, ae = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), W = (/* @__PURE__ */ o(((e, t) => {
	t.exports = ae();
})))(), oe = Object.defineProperty, G = (e, t) => oe(e, "name", {
	value: t,
	configurable: !0
}), se = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ I(`Primitive.${t}`), r = b.forwardRef((e, r) => {
		let { asChild: i, ...a } = e, o = i ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ (0, W.jsx)(o, {
			...a,
			ref: r
		});
	});
	return r.displayName = `Primitive.${t}`, {
		...e,
		[t]: r
	};
}, {});
function ce(e, t) {
	e && x.flushSync(() => e.dispatchEvent(t));
}
G(ce, "dispatchDiscreteCustomEvent");
//#endregion
//#region node_modules/@radix-ui/react-context/dist/index.mjs
var le = Object.defineProperty, ue = (e, t) => le(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function de(e, t) {
	let n = b.createContext(t);
	n.displayName = e + "Context";
	let r = /* @__PURE__ */ ue((e) => {
		let { children: t, ...r } = e, i = b.useMemo(() => r, Object.values(r));
		return /* @__PURE__ */ (0, W.jsx)(n.Provider, {
			value: i,
			children: t
		});
	}, "Provider");
	r.displayName = e + "Provider";
	function i(r, i = {}) {
		let { optional: a = !1 } = i, o = b.useContext(n);
		if (o) return o;
		if (t !== void 0) return t;
		if (!a) throw Error(`\`${r}\` must be used within \`${e}\``);
	}
	return ue(i, "useContext"), [r, i];
}
ue(de, "createContext");
/* @__NO_SIDE_EFFECTS__ */
function fe(e, t = []) {
	let n = [];
	function r(t, r) {
		let i = b.createContext(r);
		i.displayName = t + "Context";
		let a = n.length;
		n = [...n, r];
		let o = /* @__PURE__ */ ue((t) => {
			let { scope: n, children: r, ...o } = t, s = n?.[e]?.[a] || i, c = b.useMemo(() => o, Object.values(o));
			return /* @__PURE__ */ (0, W.jsx)(s.Provider, {
				value: c,
				children: r
			});
		}, "Provider");
		o.displayName = t + "Provider";
		function s(n, o, s = {}) {
			let { optional: c = !1 } = s, l = o?.[e]?.[a] || i, u = b.useContext(l);
			if (u) return u;
			if (r !== void 0) return r;
			if (!c) throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return ue(s, "useContext"), [o, s];
	}
	ue(r, "createContext");
	let i = /* @__PURE__ */ ue(() => {
		let t = n.map((e) => b.createContext(e));
		return /* @__PURE__ */ ue(function(n) {
			let r = n?.[e] || t;
			return b.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		}, "useScope");
	}, "createScope");
	return i.scopeName = e, [r, pe(i, ...t)];
}
ue(fe, "createContextScope");
function pe(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = /* @__PURE__ */ ue(() => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return /* @__PURE__ */ ue(function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return b.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		}, "useComposedScopes");
	}, "createScope");
	return n.scopeName = t.scopeName, n;
}
ue(pe, "composeContextScopes");
//#endregion
//#region node_modules/@radix-ui/react-collection/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var me = Object.defineProperty, he = (e, t) => me(e, "name", {
	value: t,
	configurable: !0
});
function ge(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
he(ge, "setRef");
function _e(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = ge(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : ge(e[t], null);
			}
		};
	};
}
he(_e, "composeRefs");
function K(...e) {
	return b.useCallback(_e(...e), e);
}
he(K, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-collection/node_modules/@radix-ui/react-slot/dist/index.mjs
var ve = Object.defineProperty, ye = (e, t) => ve(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function be(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		Oe(r) && typeof Me == "function" && (r = Me(r._payload)), b.Children.forEach(r, (e) => {
			if (Ee(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				Oe(n) && typeof Me == "function" && (n = Me(n._payload)), a = Ce(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? Te(a) : void 0, l = K(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? je(e) : Ae(e));
			return r;
		}
		let u = we(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
ye(be, "createSlot");
var xe = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function Se(e) {
	let t = /* @__PURE__ */ ye((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = xe, t;
}
ye(Se, "createSlottable");
var Ce = /* @__PURE__ */ ye((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function we(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
ye(we, "mergeProps");
function Te(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
ye(Te, "getElementRef");
function Ee(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === xe;
}
ye(Ee, "isSlottable");
var De = Symbol.for("react.lazy");
function Oe(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === De && "_payload" in e && ke(e._payload);
}
ye(Oe, "isLazyComponent");
function ke(e) {
	return typeof e == "object" && !!e && "then" in e;
}
ye(ke, "isPromiseLike");
var Ae = /* @__PURE__ */ ye((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), je = /* @__PURE__ */ ye((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Me = b.use, Ne = Object.defineProperty, Pe = (e, t) => Ne(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function Fe(e) {
	let t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ fe(t), [i, a] = n(t, {
		collectionRef: { current: null },
		itemMap: /* @__PURE__ */ new Map()
	}), o = /* @__PURE__ */ Pe((e) => {
		let { scope: t, children: n } = e, r = b.useRef(null), a = b.useRef(/* @__PURE__ */ new Map()).current;
		return /* @__PURE__ */ (0, W.jsx)(i, {
			scope: t,
			itemMap: a,
			collectionRef: r,
			children: n
		});
	}, "CollectionProvider");
	o.displayName = t;
	let s = e + "CollectionSlot", c = /* @__PURE__ */ be(s), l = b.forwardRef((e, t) => {
		let { scope: n, children: r } = e;
		return /* @__PURE__ */ (0, W.jsx)(c, {
			ref: K(t, a(s, n).collectionRef),
			children: r
		});
	});
	l.displayName = s;
	let u = e + "CollectionItemSlot", d = "data-radix-collection-item", f = /* @__PURE__ */ be(u), p = b.forwardRef((e, t) => {
		let { scope: n, children: r, ...i } = e, o = b.useRef(null), s = K(t, o), c = a(u, n);
		return b.useEffect(() => (c.itemMap.set(o, {
			ref: o,
			...i
		}), () => void c.itemMap.delete(o))), /* @__PURE__ */ (0, W.jsx)(f, {
			[d]: "",
			ref: s,
			children: r
		});
	});
	p.displayName = u;
	function m(t) {
		let n = a(e + "CollectionConsumer", t);
		return b.useCallback(() => {
			let e = n.collectionRef.current;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(`[${d}]`));
			return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current));
		}, [n.collectionRef, n.itemMap]);
	}
	return Pe(m, "useCollection"), [
		{
			Provider: o,
			Slot: l,
			ItemSlot: p
		},
		m,
		r
	];
}
Pe(Fe, "createCollection");
var Ie = /* @__PURE__ */ new WeakMap(), Le = class e extends Map {
	static {
		Pe(this, "OrderedDict");
	}
	#e;
	constructor(e) {
		super(e), this.#e = [...super.keys()], Ie.set(this, !0);
	}
	set(e, t) {
		return Ie.get(this) && (this.has(e) ? this.#e[this.#e.indexOf(e)] = e : this.#e.push(e)), super.set(e, t), this;
	}
	insert(e, t, n) {
		let r = this.has(t), i = this.#e.length, a = Be(e), o = a >= 0 ? a : i + a, s = o < 0 || o >= i ? -1 : o;
		if (s === this.size || r && s === this.size - 1 || s === -1) return this.set(t, n), this;
		let c = this.size + +!r;
		a < 0 && o++;
		let l = [...this.#e], u, d = !1;
		for (let e = o; e < c; e++) if (o === e) {
			let i = l[e];
			l[e] === t && (i = l[e + 1]), r && this.delete(t), u = this.get(i), this.set(t, n);
		} else {
			!d && l[e - 1] === t && (d = !0);
			let n = l[d ? e : e - 1], r = u;
			u = this.get(n), this.delete(n), this.set(n, r);
		}
		return this;
	}
	with(t, n, r) {
		let i = new e(this);
		return i.insert(t, n, r), i;
	}
	before(e) {
		let t = this.#e.indexOf(e) - 1;
		if (!(t < 0)) return this.entryAt(t);
	}
	setBefore(e, t, n) {
		let r = this.#e.indexOf(e);
		return r === -1 ? this : this.insert(r, t, n);
	}
	after(e) {
		let t = this.#e.indexOf(e);
		if (t = t === -1 || t === this.size - 1 ? -1 : t + 1, t !== -1) return this.entryAt(t);
	}
	setAfter(e, t, n) {
		let r = this.#e.indexOf(e);
		return r === -1 ? this : this.insert(r + 1, t, n);
	}
	first() {
		return this.entryAt(0);
	}
	last() {
		return this.entryAt(-1);
	}
	clear() {
		return this.#e = [], super.clear();
	}
	delete(e) {
		let t = super.delete(e);
		return t && this.#e.splice(this.#e.indexOf(e), 1), t;
	}
	deleteAt(e) {
		let t = this.keyAt(e);
		return t === void 0 ? !1 : this.delete(t);
	}
	at(e) {
		let t = Re(this.#e, e);
		if (t !== void 0) return this.get(t);
	}
	entryAt(e) {
		let t = Re(this.#e, e);
		if (t !== void 0) return [t, this.get(t)];
	}
	indexOf(e) {
		return this.#e.indexOf(e);
	}
	keyAt(e) {
		return Re(this.#e, e);
	}
	from(e, t) {
		let n = this.indexOf(e);
		if (n === -1) return;
		let r = n + t;
		return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.at(r);
	}
	keyFrom(e, t) {
		let n = this.indexOf(e);
		if (n === -1) return;
		let r = n + t;
		return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.keyAt(r);
	}
	find(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return r;
			n++;
		}
	}
	findIndex(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return n;
			n++;
		}
		return -1;
	}
	filter(t, n) {
		let r = [], i = 0;
		for (let e of this) Reflect.apply(t, n, [
			e,
			i,
			this
		]) && r.push(e), i++;
		return new e(r);
	}
	map(t, n) {
		let r = [], i = 0;
		for (let e of this) r.push([e[0], Reflect.apply(t, n, [
			e,
			i,
			this
		])]), i++;
		return new e(r);
	}
	reduce(...e) {
		let [t, n] = e, r = 0, i = n ?? this.at(0);
		for (let n of this) i = r === 0 && e.length === 1 ? n : Reflect.apply(t, this, [
			i,
			n,
			r,
			this
		]), r++;
		return i;
	}
	reduceRight(...e) {
		let [t, n] = e, r = n ?? this.at(-1);
		for (let n = this.size - 1; n >= 0; n--) {
			let i = this.at(n);
			r = n === this.size - 1 && e.length === 1 ? i : Reflect.apply(t, this, [
				r,
				i,
				n,
				this
			]);
		}
		return r;
	}
	toSorted(t) {
		return new e([...this.entries()].sort(t));
	}
	toReversed() {
		let t = new e();
		for (let e = this.size - 1; e >= 0; e--) {
			let n = this.keyAt(e), r = this.get(n);
			t.set(n, r);
		}
		return t;
	}
	toSpliced(...t) {
		let n = [...this.entries()];
		return n.splice(...t), new e(n);
	}
	slice(t, n) {
		let r = new e(), i = this.size - 1;
		if (t === void 0) return r;
		t < 0 && (t += this.size), n !== void 0 && n > 0 && (i = n - 1);
		for (let e = t; e <= i; e++) {
			let t = this.keyAt(e), n = this.get(t);
			r.set(t, n);
		}
		return r;
	}
	every(e, t) {
		let n = 0;
		for (let r of this) {
			if (!Reflect.apply(e, t, [
				r,
				n,
				this
			])) return !1;
			n++;
		}
		return !0;
	}
	some(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return !0;
			n++;
		}
		return !1;
	}
};
function Re(e, t) {
	if ("at" in Array.prototype) return Array.prototype.at.call(e, t);
	let n = ze(e, t);
	return n === -1 ? void 0 : e[n];
}
Pe(Re, "at");
function ze(e, t) {
	let n = e.length, r = Be(t), i = r >= 0 ? r : n + r;
	return i < 0 || i >= n ? -1 : i;
}
Pe(ze, "toSafeIndex");
function Be(e) {
	return e !== e || e === 0 ? 0 : Math.trunc(e);
}
Pe(Be, "toSafeInteger");
/* @__NO_SIDE_EFFECTS__ */
function Ve(e) {
	let t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ fe(t), [i, a] = n(t, {
		collectionElement: null,
		collectionRef: { current: null },
		collectionRefObject: { current: null },
		itemMap: new Le(),
		setItemMap: /* @__PURE__ */ Pe(() => void 0, "setItemMap")
	}), o = /* @__PURE__ */ Pe(({ state: e, ...t }) => e ? /* @__PURE__ */ (0, W.jsx)(c, {
		...t,
		state: e
	}) : /* @__PURE__ */ (0, W.jsx)(s, { ...t }), "CollectionProvider");
	o.displayName = t;
	let s = /* @__PURE__ */ Pe((e) => {
		let t = h();
		return /* @__PURE__ */ (0, W.jsx)(c, {
			...e,
			state: t
		});
	}, "CollectionInit");
	s.displayName = t + "Init";
	let c = /* @__PURE__ */ Pe((e) => {
		let { scope: t, children: n, state: r } = e, a = b.useRef(null), [o, s] = b.useState(null), c = K(a, s), [l, u] = r;
		return b.useEffect(() => {
			if (!o) return;
			let e = Ge(() => {});
			return e.observe(o, {
				childList: !0,
				subtree: !0
			}), () => {
				e.disconnect();
			};
		}, [o]), /* @__PURE__ */ (0, W.jsx)(i, {
			scope: t,
			itemMap: l,
			setItemMap: u,
			collectionRef: c,
			collectionRefObject: a,
			collectionElement: o,
			children: n
		});
	}, "CollectionProviderImpl");
	c.displayName = t + "Impl";
	let l = e + "CollectionSlot", u = /* @__PURE__ */ be(l), d = b.forwardRef((e, t) => {
		let { scope: n, children: r } = e;
		return /* @__PURE__ */ (0, W.jsx)(u, {
			ref: K(t, a(l, n).collectionRef),
			children: r
		});
	});
	d.displayName = l;
	let f = e + "CollectionItemSlot", p = /* @__PURE__ */ be(f), m = b.forwardRef((e, t) => {
		let { scope: n, children: r, ...i } = e, o = b.useRef(null), [s, c] = b.useState(null), l = K(t, o, c), { setItemMap: u } = a(f, n), d = b.useRef(i);
		He(d.current, i) || (d.current = i);
		let m = d.current;
		return b.useEffect(() => {
			let e = m;
			return u((t) => s ? t.has(s) ? t.set(s, {
				...e,
				element: s
			}).toSorted(We) : (t.set(s, {
				...e,
				element: s
			}), t.toSorted(We)) : t), () => {
				u((e) => !s || !e.has(s) ? e : (e.delete(s), new Le(e)));
			};
		}, [
			s,
			m,
			u
		]), /* @__PURE__ */ (0, W.jsx)(p, {
			"data-radix-collection-item": "",
			ref: l,
			children: r
		});
	});
	m.displayName = f;
	function h() {
		return b.useState(new Le());
	}
	Pe(h, "useInitCollection");
	function g(t) {
		let { itemMap: n } = a(e + "CollectionConsumer", t);
		return n;
	}
	return Pe(g, "useCollection"), [{
		Provider: o,
		Slot: d,
		ItemSlot: m
	}, {
		createCollectionScope: r,
		useCollection: g,
		useInitCollection: h
	}];
}
Pe(Ve, "createCollection");
function He(e, t) {
	if (e === t) return !0;
	if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (!Object.prototype.hasOwnProperty.call(t, r) || e[r] !== t[r]) return !1;
	return !0;
}
Pe(He, "shallowEqual");
function Ue(e, t) {
	return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
Pe(Ue, "isElementPreceding");
function We(e, t) {
	return !e[1].element || !t[1].element ? 0 : Ue(e[1].element, t[1].element) ? -1 : 1;
}
Pe(We, "sortByDocumentPosition");
function Ge(e) {
	return new MutationObserver((t) => {
		for (let n of t) if (n.type === "childList") {
			e();
			return;
		}
	});
}
Pe(Ge, "getChildListObserver");
//#endregion
//#region node_modules/@radix-ui/primitive/dist/index.mjs
var Ke = Object.defineProperty, qe = (e, t) => Ke(e, "name", {
	value: t,
	configurable: !0
}), Je = !!(typeof window < "u" && window.document && window.document.createElement);
function q(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return /* @__PURE__ */ qe(function(r) {
		if (e?.(r), n === !1 || !r || !r.defaultPrevented) return t?.(r);
	}, "handleEvent");
}
qe(q, "composeEventHandlers");
function Ye(e) {
	if (!Je) throw Error("Cannot access window outside of the DOM");
	return e?.ownerDocument?.defaultView ?? window;
}
qe(Ye, "getOwnerWindow");
function Xe(e) {
	if (!Je) throw Error("Cannot access document outside of the DOM");
	return e?.ownerDocument ?? document;
}
qe(Xe, "getOwnerDocument");
function Ze(e, t = !1) {
	let { activeElement: n } = Xe(e);
	if (!n?.nodeName) return null;
	if (Qe(n) && n.contentDocument) return Ze(n.contentDocument.body, t);
	if (t) {
		let e = n.getAttribute("aria-activedescendant");
		if (e) {
			let t = Xe(n).getElementById(e);
			if (t) return t;
		}
	}
	return n;
}
qe(Ze, "getActiveElement");
function Qe(e) {
	return e.tagName === "IFRAME";
}
qe(Qe, "isFrame");
//#endregion
//#region node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var $e = globalThis?.document ? b.useLayoutEffect : () => {}, et = Object.defineProperty, tt = (e, t) => et(e, "name", {
	value: t,
	configurable: !0
}), nt = b.useEffectEvent, rt = b.useInsertionEffect;
function it(e) {
	if (typeof nt == "function") return nt(e);
	let t = b.useRef(() => {
		throw Error("Cannot call an event handler while rendering.");
	});
	return typeof rt == "function" ? rt(() => {
		t.current = e;
	}) : $e(() => {
		t.current = e;
	}), b.useMemo(() => ((...e) => t.current?.(...e)), []);
}
tt(it, "useEffectEvent");
//#endregion
//#region node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var at = Object.defineProperty, ot = (e, t) => at(e, "name", {
	value: t,
	configurable: !0
}), st = b.useInsertionEffect || $e;
function ct({ prop: e, defaultProp: t, onChange: n = /* @__PURE__ */ ot(() => {}, "onChange"), caller: r }) {
	let [i, a, o] = lt({
		defaultProp: t,
		onChange: n
	}), s = e !== void 0;
	return [s ? e : i, b.useCallback((t) => {
		if (s) {
			let n = ut(t) ? t(e) : t;
			n !== e && o.current?.(n);
		} else a(t);
	}, [
		s,
		e,
		a,
		o
	])];
}
ot(ct, "useControllableState");
function lt({ defaultProp: e, onChange: t }) {
	let [n, r] = b.useState(e), i = b.useRef(n), a = b.useRef(t);
	return st(() => {
		a.current = t;
	}, [t]), b.useEffect(() => {
		i.current !== n && (a.current?.(n), i.current = n);
	}, [n, i]), [
		n,
		r,
		a
	];
}
ot(lt, "useUncontrolledState");
function ut(e) {
	return typeof e == "function";
}
ot(ut, "isFunction");
var dt = Symbol("RADIX:SYNC_STATE");
function ft(e, t, n, r) {
	let { prop: i, defaultProp: a, onChange: o, caller: s } = t, c = i !== void 0, l = it(o), u = [{
		...n,
		state: a
	}];
	r && u.push(r);
	let [d, f] = b.useReducer((t, n) => {
		if (n.type === dt) return {
			...t,
			state: n.state
		};
		let r = e(t, n);
		return c && !Object.is(r.state, t.state) && l(r.state), r;
	}, ...u), p = d.state, m = b.useRef(p);
	b.useEffect(() => {
		m.current !== p && (m.current = p, c || l(p));
	}, [
		p,
		m,
		c
	]);
	let h = b.useMemo(() => i === void 0 ? d : {
		...d,
		state: i
	}, [d, i]);
	return b.useEffect(() => {
		c && !Object.is(i, d.state) && f({
			type: dt,
			state: i
		});
	}, [
		i,
		d.state,
		c
	]), [h, f];
}
ot(ft, "useControllableStateReducer");
//#endregion
//#region node_modules/@radix-ui/react-presence/dist/index.mjs
var pt = Object.defineProperty, mt = (e, t) => pt(e, "name", {
	value: t,
	configurable: !0
});
function ht(e, t) {
	return b.useReducer((e, n) => t[e][n] ?? e, e);
}
mt(ht, "useStateMachine");
var gt = /* @__PURE__ */ mt((e) => {
	let { present: t, children: n } = e, r = _t(t), i = typeof n == "function" ? n({ present: r.isPresent }) : b.Children.only(n), a = yt(r.ref, xt(i));
	return typeof n == "function" || r.isPresent ? b.cloneElement(i, { ref: a }) : null;
}, "Presence");
function _t(e) {
	let [t, n] = b.useState(), r = b.useRef(null), i = b.useRef(e), a = b.useRef("none"), o = b.useRef(void 0), [s, c] = ht(e ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	return b.useEffect(() => {
		s === "mounted" ? (a.current = o.current ?? bt(r.current), o.current = void 0) : a.current = "none";
	}, [s]), $e(() => {
		let t = r.current, n = i.current;
		if (n !== e) {
			let r = a.current, s = bt(t);
			e ? (o.current = s, c("MOUNT")) : s === "none" || t?.display === "none" ? c("UNMOUNT") : c(n && r !== s ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e;
		}
	}, [e, c]), $e(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, o = /* @__PURE__ */ mt((a) => {
				let o = bt(r.current).includes(CSS.escape(a.animationName));
				if (a.target === t && o && (c("ANIMATION_END"), !i.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, "handleAnimationEnd"), s = /* @__PURE__ */ mt((e) => {
				e.target === t && (a.current = bt(r.current));
			}, "handleAnimationStart");
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", o), t.addEventListener("animationend", o), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", o), t.removeEventListener("animationend", o);
			};
		} else c("ANIMATION_END");
	}, [t, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: b.useCallback((e) => {
			if (e) {
				let t = getComputedStyle(e);
				r.current = t, o.current = bt(t);
			} else r.current = null;
			n(e);
		}, [])
	};
}
mt(_t, "usePresence");
function vt(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
mt(vt, "setRef");
function yt(...e) {
	let t = b.useRef(e);
	return t.current = e, b.useCallback((e) => {
		let n = t.current, r = !1, i = n.map((t) => {
			let n = vt(t, e);
			return !r && typeof n == "function" && (r = !0), n;
		});
		if (r) return () => {
			for (let e = 0; e < i.length; e++) {
				let t = i[e];
				typeof t == "function" ? t() : vt(n[e], null);
			}
		};
	}, []);
}
mt(yt, "useStableComposedRefs");
function bt(e) {
	return e?.animationName || "none";
}
mt(bt, "getAnimationName");
function xt(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
mt(xt, "getElementRef");
//#endregion
//#region node_modules/@radix-ui/react-id/dist/index.mjs
var St = Object.defineProperty, Ct = (e, t) => St(e, "name", {
	value: t,
	configurable: !0
}), wt = b.useId || (() => void 0), Tt = 0;
function Et(e) {
	let [t, n] = b.useState(wt());
	return $e(() => {
		e || n((e) => e ?? String(Tt++));
	}, [e]), e || (t ? `radix-${t}` : "");
}
Ct(Et, "useId");
//#endregion
//#region node_modules/@radix-ui/react-direction/dist/index.mjs
var Dt = Object.defineProperty, Ot = (e, t) => Dt(e, "name", {
	value: t,
	configurable: !0
}), kt = b.createContext(void 0);
function At(e) {
	let t = b.useContext(kt);
	return e || t || "ltr";
}
Ot(At, "useDirection");
//#endregion
//#region node_modules/@radix-ui/react-dialog/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var jt = Object.defineProperty, Mt = (e, t) => jt(e, "name", {
	value: t,
	configurable: !0
});
function Nt(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Mt(Nt, "setRef");
function Pt(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Nt(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Nt(e[t], null);
			}
		};
	};
}
Mt(Pt, "composeRefs");
function Ft(...e) {
	return b.useCallback(Pt(...e), e);
}
Mt(Ft, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-dismissable-layer/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var It = Object.defineProperty, Lt = (e, t) => It(e, "name", {
	value: t,
	configurable: !0
});
function Rt(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Lt(Rt, "setRef");
function zt(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Rt(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Rt(e[t], null);
			}
		};
	};
}
Lt(zt, "composeRefs");
function Bt(...e) {
	return b.useCallback(zt(...e), e);
}
Lt(Bt, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var Vt = Object.defineProperty, Ht = (e, t) => Vt(e, "name", {
	value: t,
	configurable: !0
});
function Ut(e) {
	let t = b.useRef(e);
	return b.useEffect(() => {
		t.current = e;
	}), b.useMemo(() => ((...e) => t.current?.(...e)), []);
}
Ht(Ut, "useCallbackRef");
//#endregion
//#region node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var Wt = Object.defineProperty, Gt = (e, t) => Wt(e, "name", {
	value: t,
	configurable: !0
}), Kt = "dismissableLayer.update", qt = "dismissableLayer.pointerDownOutside", Jt = "dismissableLayer.focusOutside", Yt, Xt = b.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set(),
	dismissableSurfaces: /* @__PURE__ */ new Set()
}), Zt = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Gt(function(e, t) {
	let { disableOutsidePointerEvents: n = !1, deferPointerDownOutside: r = !1, onEscapeKeyDown: i, onPointerDownOutside: a, onFocusOutside: o, onInteractOutside: s, onDismiss: c, ...l } = e, u = b.useContext(Xt), [d, f] = b.useState(null), p = d?.ownerDocument ?? globalThis?.document, [, m] = b.useState({}), h = Bt(t, f), g = Array.from(u.layers), [_] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), v = _ ? g.indexOf(_) : -1, y = d ? g.indexOf(d) : -1, x = u.layersWithOutsidePointerEventsDisabled.size > 0, S = y >= v, C = b.useRef(!1), w = $t((e) => {
		a?.(e), s?.(e), e.defaultPrevented || c?.();
	}, {
		ownerDocument: p,
		deferPointerDownOutside: r,
		isDeferredPointerDownOutsideRef: C,
		dismissableSurfaces: u.dismissableSurfaces,
		shouldHandlePointerDownOutside: b.useCallback((e) => {
			if (!(e instanceof Node)) return !1;
			let t = [...u.branches].some((t) => t.contains(e));
			return S && !t;
		}, [u.branches, S])
	}), T = en((e) => {
		if (r && C.current) return;
		let t = e.target;
		[...u.branches].some((e) => e.contains(t)) || (o?.(e), s?.(e), e.defaultPrevented || c?.());
	}, p), E = d ? y === g.length - 1 : !1, D = Ut((e) => {
		e.key === "Escape" && (i?.(e), !e.defaultPrevented && c && (e.preventDefault(), c()));
	});
	return b.useEffect(() => {
		if (E) return p.addEventListener("keydown", D, { capture: !0 }), () => p.removeEventListener("keydown", D, { capture: !0 });
	}, [
		p,
		E,
		D
	]), b.useEffect(() => {
		if (d) return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Yt = p.body.style.pointerEvents, p.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(d)), u.layers.add(d), tn(), () => {
			n && (u.layersWithOutsidePointerEventsDisabled.delete(d), u.layersWithOutsidePointerEventsDisabled.size === 0 && (p.body.style.pointerEvents = Yt));
		};
	}, [
		d,
		p,
		n,
		u
	]), b.useEffect(() => () => {
		d && (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), tn());
	}, [d, u]), b.useEffect(() => {
		let e = /* @__PURE__ */ Gt(() => m({}), "handleUpdate");
		return document.addEventListener(Kt, e), () => document.removeEventListener(Kt, e);
	}, []), /* @__PURE__ */ (0, W.jsx)(se.div, {
		...l,
		ref: h,
		style: {
			pointerEvents: x ? S ? "auto" : "none" : void 0,
			...e.style
		},
		onFocusCapture: q(e.onFocusCapture, T.onFocusCapture),
		onBlurCapture: q(e.onBlurCapture, T.onBlurCapture),
		onPointerDownCapture: q(e.onPointerDownCapture, w.onPointerDownCapture)
	});
}, "DismissableLayer"));
function Qt() {
	let e = b.useContext(Xt), [t, n] = b.useState(null);
	return b.useEffect(() => {
		if (t) return e.dismissableSurfaces.add(t), () => {
			e.dismissableSurfaces.delete(t);
		};
	}, [t, e.dismissableSurfaces]), n;
}
Gt(Qt, "useDismissableLayerSurface");
var J = /* @__PURE__ */ Gt(() => !0, "IS_TRUE");
function $t(e, t) {
	let { ownerDocument: n = globalThis?.document, deferPointerDownOutside: r = !1, isDeferredPointerDownOutsideRef: i, dismissableSurfaces: a, shouldHandlePointerDownOutside: o = J } = t, s = Ut(e), c = b.useRef(!1), l = b.useRef(!1), u = b.useRef(/* @__PURE__ */ new Map()), d = b.useRef(() => {});
	return b.useEffect(() => {
		function e() {
			l.current = !1, i.current = !1, u.current.clear();
		}
		Gt(e, "resetOutsideInteraction");
		function t() {
			return Array.from(u.current.values()).some(Boolean);
		}
		Gt(t, "isOutsideInteractionIntercepted");
		function f(e) {
			if (!l.current) return;
			let t = e.target;
			t instanceof Node && [...a].some((e) => e.contains(t)) || u.current.set(e.type, !0), e.type === "click" && window.setTimeout(() => {
				l.current && d.current();
			}, 0);
		}
		Gt(f, "handleInteractionCapture");
		function p(e) {
			l.current && u.current.set(e.type, !1);
		}
		Gt(p, "handleInteractionBubble");
		let m = /* @__PURE__ */ Gt((a) => {
			if (a.target && !c.current) {
				let f = function() {
					n.removeEventListener("click", d.current);
					let r = t();
					e(), r || nn(qt, s, p, { discrete: !0 });
				};
				if (Gt(f, "handleAndDispatchPointerDownOutsideEvent"), !o(a.target)) {
					n.removeEventListener("click", d.current), e(), c.current = !1;
					return;
				}
				let p = { originalEvent: a };
				l.current = !0, i.current = r && a.button === 0, u.current.clear(), !r || a.button !== 0 ? f() : (n.removeEventListener("click", d.current), d.current = f, n.addEventListener("click", d.current, { once: !0 }));
			} else n.removeEventListener("click", d.current), e();
			c.current = !1;
		}, "handlePointerDown"), h = [
			"pointerup",
			"mousedown",
			"mouseup",
			"touchstart",
			"touchend",
			"click"
		];
		for (let e of h) n.addEventListener(e, f, !0), n.addEventListener(e, p);
		let g = window.setTimeout(() => {
			n.addEventListener("pointerdown", m);
		}, 0);
		return () => {
			window.clearTimeout(g), n.removeEventListener("pointerdown", m), n.removeEventListener("click", d.current);
			for (let e of h) n.removeEventListener(e, f, !0), n.removeEventListener(e, p);
		};
	}, [
		n,
		s,
		r,
		i,
		a,
		o
	]), { onPointerDownCapture: /* @__PURE__ */ Gt(() => c.current = !0, "onPointerDownCapture") };
}
Gt($t, "usePointerDownOutside");
function en(e, t = globalThis?.document) {
	let n = Ut(e), r = b.useRef(!1);
	return b.useEffect(() => {
		let e = /* @__PURE__ */ Gt((e) => {
			e.target && !r.current && nn(Jt, n, { originalEvent: e }, { discrete: !1 });
		}, "handleFocus");
		return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e);
	}, [t, n]), {
		onFocusCapture: /* @__PURE__ */ Gt(() => r.current = !0, "onFocusCapture"),
		onBlurCapture: /* @__PURE__ */ Gt(() => r.current = !1, "onBlurCapture")
	};
}
Gt(en, "useFocusOutside");
function tn() {
	let e = new CustomEvent(Kt);
	document.dispatchEvent(e);
}
Gt(tn, "dispatchUpdate");
function nn(e, t, n, { discrete: r }) {
	let i = n.originalEvent.target, a = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && i.addEventListener(e, t, { once: !0 }), r ? ce(i, a) : i.dispatchEvent(a);
}
Gt(nn, "handleAndDispatchCustomEvent");
//#endregion
//#region node_modules/@radix-ui/react-focus-scope/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var rn = Object.defineProperty, an = (e, t) => rn(e, "name", {
	value: t,
	configurable: !0
});
function on(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
an(on, "setRef");
function sn(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = on(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : on(e[t], null);
			}
		};
	};
}
an(sn, "composeRefs");
function cn(...e) {
	return b.useCallback(sn(...e), e);
}
an(cn, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-focus-scope/dist/index.mjs
var ln = Object.defineProperty, un = (e, t) => ln(e, "name", {
	value: t,
	configurable: !0
}), dn = "focusScope.autoFocusOnMount", fn = "focusScope.autoFocusOnUnmount", pn = {
	bubbles: !1,
	cancelable: !0
}, mn = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ un(function(e, t) {
	let { loop: n = !1, trapped: r = !1, onMountAutoFocus: i, onUnmountAutoFocus: a, ...o } = e, [s, c] = b.useState(null), l = Ut(i), u = Ut(a), d = b.useRef(null), f = cn(t, c), p = b.useRef({
		paused: !1,
		pause() {
			this.paused = !0;
		},
		resume() {
			this.paused = !1;
		}
	}).current;
	b.useEffect(() => {
		if (r) {
			let e = function(e) {
				if (p.paused || !s) return;
				let t = e.target;
				s.contains(t) ? d.current = t : xn(d.current, { select: !0 });
			}, t = function(e) {
				if (p.paused || !s) return;
				let t = e.relatedTarget;
				t !== null && (s.contains(t) || xn(d.current, { select: !0 }));
			}, n = function(e) {
				if (document.activeElement === document.body) for (let t of e) t.removedNodes.length > 0 && xn(s);
			};
			un(e, "handleFocusIn"), un(t, "handleFocusOut"), un(n, "handleMutations"), document.addEventListener("focusin", e), document.addEventListener("focusout", t);
			let r = new MutationObserver(n);
			return s && r.observe(s, {
				childList: !0,
				subtree: !0
			}), () => {
				document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), r.disconnect();
			};
		}
	}, [
		r,
		s,
		p.paused
	]), b.useEffect(() => {
		if (s) {
			Sn.add(p);
			let e = document.activeElement;
			if (!s.contains(e)) {
				let t = new CustomEvent(dn, pn);
				s.addEventListener(dn, l), s.dispatchEvent(t), t.defaultPrevented || (hn(Tn(_n(s)), { select: !0 }), document.activeElement === e && xn(s));
			}
			return () => {
				s.removeEventListener(dn, l), setTimeout(() => {
					let t = new CustomEvent(fn, pn);
					s.addEventListener(fn, u), s.dispatchEvent(t), t.defaultPrevented || xn(e ?? document.body, { select: !0 }), s.removeEventListener(fn, u), Sn.remove(p);
				}, 0);
			};
		}
	}, [
		s,
		l,
		u,
		p
	]);
	let m = b.useCallback((e) => {
		if (!n && !r || p.paused) return;
		let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, i = document.activeElement;
		if (t && i) {
			let t = e.currentTarget, [r, a] = gn(t);
			r && a ? !e.shiftKey && i === a ? (e.preventDefault(), n && xn(r, { select: !0 })) : e.shiftKey && i === r && (e.preventDefault(), n && xn(a, { select: !0 })) : i === t && e.preventDefault();
		}
	}, [
		n,
		r,
		p.paused
	]);
	return /* @__PURE__ */ (0, W.jsx)(se.div, {
		tabIndex: -1,
		...o,
		ref: f,
		onKeyDown: m
	});
}, "FocusScope"));
function hn(e, { select: t = !1 } = {}) {
	let n = document.activeElement;
	for (let r of e) if (xn(r, { select: t }), document.activeElement !== n) return;
}
un(hn, "focusFirst");
function gn(e) {
	let t = _n(e);
	return [vn(t, e), vn(t.reverse(), e)];
}
un(gn, "getTabbableEdges");
function _n(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: /* @__PURE__ */ un((e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	}, "acceptNode") });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
un(_n, "getTabbableCandidates");
function vn(e, t) {
	let n = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
	for (let r of e) if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : yn(r, { upTo: t }))) return r;
}
un(vn, "findVisible");
function yn(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
un(yn, "isHidden");
function bn(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
un(bn, "isSelectableInput");
function xn(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = document.activeElement;
		e.focus({ preventScroll: !0 }), e !== n && bn(e) && t && e.select();
	}
}
un(xn, "focus");
var Sn = Cn();
function Cn() {
	let e = [];
	return {
		add(t) {
			let n = e[0];
			t !== n && n?.pause(), e = wn(e, t), e.unshift(t);
		},
		remove(t) {
			e = wn(e, t), e[0]?.resume();
		}
	};
}
un(Cn, "createFocusScopesStack");
function wn(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
un(wn, "arrayRemove");
function Tn(e) {
	return e.filter((e) => e.tagName !== "A");
}
un(Tn, "removeLinks");
//#endregion
//#region node_modules/@radix-ui/react-portal/dist/index.mjs
var En = Object.defineProperty, Dn = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ((e, t) => En(e, "name", {
	value: t,
	configurable: !0
}))(function(e, t) {
	let { container: n, ...r } = e, [i, a] = b.useState(!1);
	$e(() => a(!0), []);
	let o = n || i && globalThis?.document?.body;
	return o ? x.createPortal(/* @__PURE__ */ (0, W.jsx)(se.div, {
		...r,
		ref: t
	}), o) : null;
}, "Portal")), On = Object.defineProperty, kn = (e, t) => On(e, "name", {
	value: t,
	configurable: !0
}), An = 0, jn = null;
function Mn(e) {
	return Nn(), e.children;
}
kn(Mn, "FocusGuards");
function Nn() {
	b.useEffect(() => {
		jn ||= {
			start: Pn(),
			end: Pn()
		};
		let { start: e, end: t } = jn;
		return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), An++, () => {
			An === 1 && (jn?.start.remove(), jn?.end.remove(), jn = null), An = Math.max(0, An - 1);
		};
	}, []);
}
kn(Nn, "useFocusGuards");
function Pn() {
	let e = document.createElement("span");
	return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
kn(Pn, "createFocusGuard");
//#endregion
//#region node_modules/tslib/tslib.es6.mjs
var Fn = function() {
	return Fn = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Fn.apply(this, arguments);
};
function In(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function Ln(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
//#endregion
//#region node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var Rn = "right-scroll-bar-position", zn = "width-before-scroll-bar", Bn = "with-scroll-bars-hidden", Vn = "--removed-body-scroll-bar-size";
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/assignRef.js
function Hn(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useRef.js
function Un(e, t) {
	var n = (0, b.useState)(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var Wn = typeof window < "u" ? b.useLayoutEffect : b.useEffect, Gn = /* @__PURE__ */ new WeakMap();
function Kn(e, t) {
	var n = Un(t || null, function(t) {
		return e.forEach(function(e) {
			return Hn(e, t);
		});
	});
	return Wn(function() {
		var t = Gn.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || Hn(e, null);
			}), i.forEach(function(e) {
				r.has(e) || Hn(e, a);
			});
		}
		Gn.set(n, e);
	}, [e]), n;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/medium.js
function qn(e) {
	return e;
}
function Jn(e, t) {
	t === void 0 && (t = qn);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function Yn(e) {
	e === void 0 && (e = {});
	var t = Jn(null);
	return t.options = Fn({
		async: !0,
		ssr: !1
	}, e), t;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/exports.js
var Xn = function(e) {
	var t = e.sideCar, n = In(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return b.createElement(r, Fn({}, n));
};
Xn.isSideCarExport = !0;
function Zn(e, t) {
	return e.useMedium(t), Xn;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/medium.js
var Qn = Yn(), $n = function() {}, er = b.forwardRef(function(e, t) {
	var n = b.useRef(null), r = b.useState({
		onScrollCapture: $n,
		onWheelCapture: $n,
		onTouchMoveCapture: $n
	}), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, f = e.sideCar, p = e.noRelative, m = e.noIsolation, h = e.inert, g = e.allowPinchZoom, _ = e.as, v = _ === void 0 ? "div" : _, y = e.gapMode, x = In(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), S = f, C = Kn([n, t]), w = Fn(Fn({}, x), i);
	return b.createElement(b.Fragment, null, u && b.createElement(S, {
		sideCar: Qn,
		removeScrollBar: l,
		shards: d,
		noRelative: p,
		noIsolation: m,
		inert: h,
		setCallbacks: a,
		allowPinchZoom: !!g,
		lockRef: n,
		gapMode: y
	}), o ? b.cloneElement(b.Children.only(s), Fn(Fn({}, w), { ref: C })) : b.createElement(v, Fn({}, w, {
		className: c,
		ref: C
	}), s));
});
er.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, er.classNames = {
	fullWidth: zn,
	zeroRight: Rn
};
//#endregion
//#region node_modules/get-nonce/dist/es2015/index.js
var tr, nr = function() {
	if (tr) return tr;
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
//#endregion
//#region node_modules/react-style-singleton/dist/es2015/singleton.js
function rr() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = nr();
	return t && e.setAttribute("nonce", t), e;
}
function ir(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function ar(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var or = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = rr()) && (ir(t, n), ar(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, sr = function() {
	var e = or();
	return function(t, n) {
		b.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, cr = function() {
	var e = sr();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, lr = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, ur = function(e) {
	return parseInt(e || "", 10) || 0;
}, dr = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		ur(n),
		ur(r),
		ur(i)
	];
}, fr = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return lr;
	var t = dr(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, pr = cr(), mr = "data-scroll-locked", hr = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${Bn} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${mr}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${Rn} {
    right: ${s}px ${r};
  }
  
  .${zn} {
    margin-right: ${s}px ${r};
  }
  
  .${Rn} .${Rn} {
    right: 0 ${r};
  }
  
  .${zn} .${zn} {
    margin-right: 0 ${r};
  }
  
  body[${mr}] {
    ${Vn}: ${s}px;
  }
`;
}, gr = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, _r = function() {
	b.useEffect(function() {
		return document.body.setAttribute(mr, (gr() + 1).toString()), function() {
			var e = gr() - 1;
			e <= 0 ? document.body.removeAttribute(mr) : document.body.setAttribute(mr, e.toString());
		};
	}, []);
}, vr = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	_r();
	var a = b.useMemo(function() {
		return fr(i);
	}, [i]);
	return b.createElement(pr, { styles: hr(a, !t, i, n ? "" : "!important") });
}, yr = !1;
if (typeof window < "u") try {
	var br = Object.defineProperty({}, "passive", { get: function() {
		return yr = !0, !0;
	} });
	window.addEventListener("test", br, br), window.removeEventListener("test", br, br);
} catch {
	yr = !1;
}
var xr = yr ? { passive: !1 } : !1, Sr = function(e) {
	return e.tagName === "TEXTAREA";
}, Cr = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Sr(e) && n[t] === "visible");
}, wr = function(e) {
	return Cr(e, "overflowY");
}, Tr = function(e) {
	return Cr(e, "overflowX");
}, Er = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), kr(e, r)) {
			var i = Ar(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, Dr = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, Or = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, kr = function(e, t) {
	return e === "v" ? wr(t) : Tr(t);
}, Ar = function(e, t) {
	return e === "v" ? Dr(t) : Or(t);
}, jr = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, Mr = function(e, t, n, r, i) {
	var a = jr(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = Ar(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && kr(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, Nr = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Pr = function(e) {
	return [e.deltaX, e.deltaY];
}, Fr = function(e) {
	return e && "current" in e ? e.current : e;
}, Ir = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, Lr = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, Rr = 0, zr = [];
function Br(e) {
	var t = b.useRef([]), n = b.useRef([0, 0]), r = b.useRef(), i = b.useState(Rr++)[0], a = b.useState(cr)[0], o = b.useRef(e);
	b.useEffect(function() {
		o.current = e;
	}, [e]), b.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = Ln([e.lockRef.current], (e.shards || []).map(Fr), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${i}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${i}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var s = b.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !o.current.allowPinchZoom;
		var i = Nr(e), a = n.current, s = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = Er(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = Er(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (s || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return Mr(h, t, e, h === "h" ? s : c, !0);
	}, []), c = b.useCallback(function(e) {
		var n = e;
		if (!(!zr.length || zr[zr.length - 1] !== a)) {
			var r = "deltaY" in n ? Pr(n) : Nr(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && Ir(e.delta, r);
			})[0];
			if (i && i.should) {
				n.cancelable && n.preventDefault();
				return;
			}
			if (!i) {
				var c = (o.current.shards || []).map(Fr).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), l = b.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: Vr(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), u = b.useCallback(function(e) {
		n.current = Nr(e), r.current = void 0;
	}, []), d = b.useCallback(function(t) {
		l(t.type, Pr(t), t.target, s(t, e.lockRef.current));
	}, []), f = b.useCallback(function(t) {
		l(t.type, Nr(t), t.target, s(t, e.lockRef.current));
	}, []);
	b.useEffect(function() {
		return zr.push(a), e.setCallbacks({
			onScrollCapture: d,
			onWheelCapture: d,
			onTouchMoveCapture: f
		}), document.addEventListener("wheel", c, xr), document.addEventListener("touchmove", c, xr), document.addEventListener("touchstart", u, xr), function() {
			zr = zr.filter(function(e) {
				return e !== a;
			}), document.removeEventListener("wheel", c, xr), document.removeEventListener("touchmove", c, xr), document.removeEventListener("touchstart", u, xr);
		};
	}, []);
	var p = e.removeScrollBar, m = e.inert;
	return b.createElement(b.Fragment, null, m ? b.createElement(a, { styles: Lr(i) }) : null, p ? b.createElement(vr, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function Vr(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/sidecar.js
var Hr = Zn(Qn, Br), Ur = b.forwardRef(function(e, t) {
	return b.createElement(er, Fn({}, e, {
		ref: t,
		sideCar: Hr
	}));
});
Ur.classNames = er.classNames;
//#endregion
//#region node_modules/aria-hidden/dist/es2015/index.js
var Wr = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, Gr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), qr = {}, Jr = 0, Yr = function(e) {
	return e && (e.host || Yr(e.parentNode));
}, Xr = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Yr(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Zr = function(e, t, n, r) {
	var i = Xr(t, Array.isArray(e) ? e : [e]);
	qr[n] || (qr[n] = /* @__PURE__ */ new WeakMap());
	var a = qr[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (Gr.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				Gr.set(e, c), a.set(e, l), o.push(e), c === 1 && i && Kr.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Jr++, function() {
		o.forEach(function(e) {
			var t = Gr.get(e) - 1, i = a.get(e) - 1;
			Gr.set(e, t), a.set(e, i), t || (Kr.has(e) || e.removeAttribute(r), Kr.delete(e)), i || e.removeAttribute(n);
		}), Jr--, Jr || (Gr = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), qr = {});
	};
}, Qr = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Wr(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Zr(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, $r = Object.defineProperty, ei = (e, t) => $r(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function ti(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		li(r) && typeof pi == "function" && (r = pi(r._payload)), b.Children.forEach(r, (e) => {
			if (si(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				li(n) && typeof pi == "function" && (n = pi(n._payload)), a = ii(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? oi(a) : void 0, l = Ft(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? fi(e) : di(e));
			return r;
		}
		let u = ai(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
ei(ti, "createSlot");
var ni = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function ri(e) {
	let t = /* @__PURE__ */ ei((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = ni, t;
}
ei(ri, "createSlottable");
var ii = /* @__PURE__ */ ei((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function ai(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
ei(ai, "mergeProps");
function oi(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
ei(oi, "getElementRef");
function si(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ni;
}
ei(si, "isSlottable");
var ci = Symbol.for("react.lazy");
function li(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === ci && "_payload" in e && ui(e._payload);
}
ei(li, "isLazyComponent");
function ui(e) {
	return typeof e == "object" && !!e && "then" in e;
}
ei(ui, "isPromiseLike");
var di = /* @__PURE__ */ ei((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), fi = /* @__PURE__ */ ei((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), pi = b.use, mi = Object.defineProperty, hi = (e, t) => mi(e, "name", {
	value: t,
	configurable: !0
}), gi = "Dialog", [_i, vi] = /* @__PURE__ */ fe(gi), [yi, bi] = _i(gi), xi = /* @__PURE__ */ hi((e) => {
	let { __scopeDialog: t, children: n, open: r, defaultOpen: i, onOpenChange: a, modal: o = !0 } = e, s = b.useRef(null), c = b.useRef(null), [l, u] = ct({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: gi
	}), [d, f] = b.useState(0), [p, m] = b.useState(0);
	return /* @__PURE__ */ (0, W.jsx)(yi, {
		scope: t,
		triggerRef: s,
		contentRef: c,
		contentId: Et(),
		titleId: Et(),
		descriptionId: Et(),
		titlePresent: d > 0,
		descriptionPresent: p > 0,
		setTitleCount: f,
		setDescriptionCount: m,
		open: l,
		onOpenChange: u,
		onOpenToggle: b.useCallback(() => u((e) => !e), [u]),
		modal: o,
		children: n
	});
}, "Dialog"), Si = "DialogPortal", [Ci, wi] = _i(Si, { forceMount: void 0 }), Ti = /* @__PURE__ */ hi((e) => {
	let { __scopeDialog: t, forceMount: n, children: r, container: i } = e, a = bi(Si, t);
	return /* @__PURE__ */ (0, W.jsx)(Ci, {
		scope: t,
		forceMount: n,
		children: b.Children.map(r, (e) => /* @__PURE__ */ (0, W.jsx)(gt, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, W.jsx)(Dn, {
				asChild: !0,
				container: i,
				children: e
			})
		}))
	});
}, "DialogPortal"), Ei = "DialogOverlay", Di = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let n = wi(Ei, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = bi(Ei, e.__scopeDialog);
	return a.modal ? /* @__PURE__ */ (0, W.jsx)(gt, {
		present: r || a.open,
		children: /* @__PURE__ */ (0, W.jsx)(ki, {
			...i,
			ref: t
		})
	}) : null;
}, "DialogOverlay")), Oi = /* @__PURE__ */ ti("DialogOverlay.RemoveScroll"), ki = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = bi(Ei, n), a = Ft(t, Qt());
	return /* @__PURE__ */ (0, W.jsx)(Ur, {
		as: Oi,
		allowPinchZoom: !0,
		shards: [i.contentRef],
		children: /* @__PURE__ */ (0, W.jsx)(se.div, {
			"data-state": Vi(i.open),
			...r,
			ref: a,
			style: {
				pointerEvents: "auto",
				...r.style
			}
		})
	});
}, "DialogOverlayImpl")), Ai = "DialogContent", ji = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let n = wi(Ai, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = bi(Ai, e.__scopeDialog);
	return /* @__PURE__ */ (0, W.jsx)(gt, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, W.jsx)(Mi, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, W.jsx)(Ni, {
			...i,
			ref: t
		})
	});
}, "DialogContent")), Mi = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let n = bi(Ai, e.__scopeDialog), r = b.useRef(null), i = Ft(t, n.contentRef, r);
	return b.useEffect(() => {
		let e = r.current;
		if (e) return Qr(e);
	}, []), /* @__PURE__ */ (0, W.jsx)(Pi, {
		...e,
		ref: i,
		trapFocus: n.open,
		disableOutsidePointerEvents: n.open,
		onCloseAutoFocus: q(e.onCloseAutoFocus, (e) => {
			e.preventDefault(), n.triggerRef.current?.focus();
		}),
		onPointerDownOutside: q(e.onPointerDownOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
			(t.button === 2 || n) && e.preventDefault();
		}),
		onFocusOutside: q(e.onFocusOutside, (e) => e.preventDefault())
	});
}, "DialogContentModal")), Ni = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let n = bi(Ai, e.__scopeDialog), r = b.useRef(!1), i = b.useRef(!1);
	return /* @__PURE__ */ (0, W.jsx)(Pi, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, i.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === "pointerdown" && (i.current = !0));
			let a = t.target;
			n.triggerRef.current?.contains(a) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && i.current && t.preventDefault();
		}
	});
}, "DialogContentNonModal")), Pi = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let { __scopeDialog: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, ...o } = e, s = bi(Ai, n);
	return Nn(), /* @__PURE__ */ (0, W.jsx)(W.Fragment, { children: /* @__PURE__ */ (0, W.jsx)(mn, {
		asChild: !0,
		loop: !0,
		trapped: r,
		onMountAutoFocus: i,
		onUnmountAutoFocus: a,
		children: /* @__PURE__ */ (0, W.jsx)(Zt, {
			role: "dialog",
			id: s.contentId,
			"aria-describedby": s.descriptionPresent ? s.descriptionId : void 0,
			"aria-labelledby": s.titlePresent ? s.titleId : void 0,
			"data-state": Vi(s.open),
			...o,
			ref: t,
			deferPointerDownOutside: !0,
			onDismiss: () => s.onOpenChange(!1)
		})
	}) });
}, "DialogContentImpl")), Fi = "DialogTitle", Ii = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = bi(Fi, n), { setTitleCount: a } = i;
	return $e(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]), /* @__PURE__ */ (0, W.jsx)(se.h2, {
		id: i.titleId,
		...r,
		ref: t
	});
}, "DialogTitle")), Li = "DialogDescription", Ri = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = bi(Li, n), { setDescriptionCount: a } = i;
	return $e(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]), /* @__PURE__ */ (0, W.jsx)(se.p, {
		id: i.descriptionId,
		...r,
		ref: t
	});
}, "DialogDescription")), zi = "DialogClose", Bi = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ hi(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = bi(zi, n);
	return /* @__PURE__ */ (0, W.jsx)(se.button, {
		type: "button",
		...r,
		ref: t,
		onClick: q(e.onClick, () => i.onOpenChange(!1))
	});
}, "DialogClose"));
function Vi(e) {
	return e ? "open" : "closed";
}
hi(Vi, "getState");
//#endregion
//#region node_modules/@radix-ui/react-use-size/dist/index.mjs
var Hi = Object.defineProperty, Ui = (e, t) => Hi(e, "name", {
	value: t,
	configurable: !0
});
function Wi(e) {
	let [t, n] = b.useState(void 0);
	return $e(() => {
		if (e) {
			n({
				width: e.offsetWidth,
				height: e.offsetHeight
			});
			let t = new ResizeObserver((t) => {
				if (!Array.isArray(t) || !t.length) return;
				let r = t[0], i, a;
				if ("borderBoxSize" in r) {
					let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = e.offsetWidth, a = e.offsetHeight;
				n({
					width: i,
					height: a
				});
			});
			return t.observe(e, { box: "border-box" }), () => t.unobserve(e);
		} else n(void 0);
	}, [e]), t;
}
Ui(Wi, "useSize");
//#endregion
//#region node_modules/@radix-ui/react-menu/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var Gi = Object.defineProperty, Ki = (e, t) => Gi(e, "name", {
	value: t,
	configurable: !0
});
function qi(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Ki(qi, "setRef");
function Ji(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = qi(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : qi(e[t], null);
			}
		};
	};
}
Ki(Ji, "composeRefs");
function Yi(...e) {
	return b.useCallback(Ji(...e), e);
}
Ki(Yi, "useComposedRefs");
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var Xi = [
	"top",
	"right",
	"bottom",
	"left"
], Zi = Math.min, Qi = Math.max, $i = Math.round, ea = Math.floor, ta = (e) => ({
	x: e,
	y: e
}), na = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function ra(e, t, n) {
	return Qi(e, Zi(t, n));
}
function ia(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function aa(e) {
	return e.split("-")[0];
}
function oa(e) {
	return e.split("-")[1];
}
function sa(e) {
	return e === "x" ? "y" : "x";
}
function ca(e) {
	return e === "y" ? "height" : "width";
}
function la(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function ua(e) {
	return sa(la(e));
}
function da(e, t, n) {
	n === void 0 && (n = !1);
	let r = oa(e), i = ua(e), a = ca(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = ba(o)), [o, ba(o)];
}
function fa(e) {
	let t = ba(e);
	return [
		pa(e),
		t,
		pa(t)
	];
}
function pa(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var ma = ["left", "right"], ha = ["right", "left"], ga = ["top", "bottom"], _a = ["bottom", "top"];
function va(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? ha : ma : t ? ma : ha;
		case "left":
		case "right": return t ? ga : _a;
		default: return [];
	}
}
function ya(e, t, n, r) {
	let i = oa(e), a = va(aa(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(pa)))), a;
}
function ba(e) {
	let t = aa(e);
	return na[t] + e.slice(t.length);
}
function xa(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Sa(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : xa(e);
}
function Ca(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function wa(e, t, n) {
	let { reference: r, floating: i } = e, a = la(t), o = ua(t), s = ca(o), c = aa(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = oa(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Ta(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = ia(t, e), p = Sa(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Ca(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Ca(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Ea = 50, Da = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Ta
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = wa(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Ea && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = wa(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Oa = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = ia(e, t) || {};
		if (l == null) return {};
		let d = Sa(u), f = {
			x: n,
			y: r
		}, p = ua(i), m = ca(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = Zi(d[_], T), D = Zi(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = ra(E, k, O), j = !c.arrow && oa(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), ka = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = ia(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = aa(r), _ = la(o), v = aa(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [ba(o)] : fa(o)), x = p !== "none";
			!d && x && b.push(...ya(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = da(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== la(t)) || T.every((e) => la(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = la(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function Aa(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function ja(e) {
	return Xi.some((t) => e[t] >= 0);
}
var Ma = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = ia(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = Aa(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: ja(e)
					} };
				}
				case "escaped": {
					let e = Aa(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: ja(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Na = /* @__PURE__ */ new Set(["left", "top"]);
async function Pa(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = aa(n), s = oa(n), c = la(n) === "y", l = Na.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = ia(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Fa = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Pa(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Ia = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = ia(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = la(i), p = sa(f), m = u[p], h = u[f], g = (e, t) => ra(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, La = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = ia(e, t), u = {
				x: n,
				y: r
			}, d = la(i), f = sa(d), p = u[f], m = u[d], h = ia(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Na.has(aa(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, Ra = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = ia(e, t), c = await i.detectOverflow(t, s), l = aa(n), u = oa(n), d = la(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Zi(p - c[m], g), y = Zi(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * Qi(c.left, c.right) : S = p - 2 * Qi(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function za() {
	return typeof window < "u";
}
function Ba(e) {
	return Ua(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Va(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ha(e) {
	return ((Ua(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function Ua(e) {
	return za() ? e instanceof Node || e instanceof Va(e).Node : !1;
}
function Wa(e) {
	return za() ? e instanceof Element || e instanceof Va(e).Element : !1;
}
function Ga(e) {
	return za() ? e instanceof HTMLElement || e instanceof Va(e).HTMLElement : !1;
}
function Ka(e) {
	return !za() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Va(e).ShadowRoot;
}
function qa(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Y(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Ja(e) {
	return /^(table|td|th)$/.test(Ba(e));
}
function Ya(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Xa = /transform|translate|scale|rotate|perspective|filter/, Za = /paint|layout|strict|content/, Qa = (e) => !!e && e !== "none", $a;
function eo(e) {
	let t = Wa(e) ? Y(e) : e;
	return Qa(t.transform) || Qa(t.translate) || Qa(t.scale) || Qa(t.rotate) || Qa(t.perspective) || !no() && (Qa(t.backdropFilter) || Qa(t.filter)) || Xa.test(t.willChange || "") || Za.test(t.contain || "");
}
function to(e) {
	let t = ao(e);
	for (; Ga(t) && !ro(t);) {
		if (eo(t)) return t;
		if (Ya(t)) return null;
		t = ao(t);
	}
	return null;
}
function no() {
	return $a ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), $a;
}
function ro(e) {
	return /^(html|body|#document)$/.test(Ba(e));
}
function Y(e) {
	return Va(e).getComputedStyle(e);
}
function io(e) {
	return Wa(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function ao(e) {
	if (Ba(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Ka(e) && e.host || Ha(e);
	return Ka(t) ? t.host : t;
}
function oo(e) {
	let t = ao(e);
	return ro(t) ? (e.ownerDocument || e).body : Ga(t) && qa(t) ? t : oo(t);
}
function so(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = oo(e), i = r === e.ownerDocument?.body, a = Va(r);
	if (i) {
		let e = co(a);
		return t.concat(a, a.visualViewport || [], qa(r) ? r : [], e && n ? so(e) : []);
	} else return t.concat(r, so(r, [], n));
}
function co(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function lo(e) {
	let t = Y(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = Ga(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = $i(n) !== a || $i(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function uo(e) {
	return Wa(e) ? e : e.contextElement;
}
function fo(e) {
	let t = uo(e);
	if (!Ga(t)) return ta(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = lo(t), o = (a ? $i(n.width) : n.width) / r, s = (a ? $i(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var po = /* @__PURE__ */ ta(0);
function mo(e) {
	let t = Va(e);
	return !no() || !t.visualViewport ? po : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function ho(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === Va(e);
}
function go(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = uo(e), o = ta(1);
	t && (r ? Wa(r) && (o = fo(r)) : o = fo(e));
	let s = ho(a, n, r) ? mo(a) : ta(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = Va(a), t = Wa(r) ? Va(r) : r, n = e, i = co(n);
		for (; i && t !== n;) {
			let e = fo(i), t = i.getBoundingClientRect(), r = Y(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = Va(i), i = co(n);
		}
	}
	return Ca({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function _o(e, t) {
	let n = io(e).scrollLeft;
	return t ? t.left + n : go(Ha(e)).left + n;
}
function vo(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - _o(e, n),
		y: n.top + t.scrollTop
	};
}
function yo(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = Ha(r), s = t ? Ya(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = ta(1), u = ta(0), d = Ga(r);
	if ((d || !a) && ((Ba(r) !== "body" || qa(o)) && (c = io(r)), d)) {
		let e = go(r);
		l = fo(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? vo(o, c) : ta(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function bo(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function xo(e) {
	let t = io(e), n = e.ownerDocument.body, r = Qi(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Qi(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + _o(e), o = -t.scrollTop;
	return Y(n).direction === "rtl" && (a += Qi(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var So = 25;
function Co(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = Va(e), a = Ha(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !no() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (_o(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= So && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function wo(e, t) {
	let n = go(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = fo(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function To(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Co(e, n, t);
	else if (t === "document") r = xo(Ha(e));
	else if (Wa(t)) r = wo(t, n);
	else {
		let n = mo(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Ca(r);
}
function Eo(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = so(e, [], !1).filter((e) => Wa(e) && Ba(e) !== "body"), i = null, a = Y(e).position === "fixed", o = a ? ao(e) : e;
	for (; Wa(o) && !ro(o);) {
		let e = Y(o), t = eo(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = ao(o);
	}
	return t.set(e, r), r;
}
function Do(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Ya(t) ? [] : Eo(t, this._c) : [].concat(n), r], o = To(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = To(t, a[e], i);
		s = Qi(n.top, s), c = Zi(n.right, c), l = Zi(n.bottom, l), u = Qi(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Oo(e) {
	let { width: t, height: n } = lo(e);
	return {
		width: t,
		height: n
	};
}
function ko(e, t, n) {
	let r = Ga(t), i = Ha(t), a = n === "fixed", o = go(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = ta(0);
	if ((r || !a) && ((Ba(t) !== "body" || qa(i)) && (s = io(t)), r)) {
		let e = go(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = _o(i));
	let l = i && !r && !a ? vo(i, s) : ta(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Ao(e) {
	return Y(e).position === "static";
}
function jo(e, t) {
	if (!Ga(e) || Y(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return Ha(e) === n && (n = n.ownerDocument.body), n;
}
function Mo(e, t) {
	let n = Va(e);
	if (Ya(e)) return n;
	if (!Ga(e)) {
		let t = ao(e);
		for (; t && !ro(t);) {
			if (Wa(t) && !Ao(t)) return t;
			t = ao(t);
		}
		return n;
	}
	let r = jo(e, t);
	for (; r && Ja(r) && Ao(r);) r = jo(r, t);
	return r && ro(r) && Ao(r) && !eo(r) ? n : r || to(e) || n;
}
var No = async function(e) {
	let t = this.getOffsetParent || Mo, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: ko(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Po(e) {
	return Y(e).direction === "rtl";
}
var Fo = {
	convertOffsetParentRelativeRectToViewportRelativeRect: yo,
	getDocumentElement: Ha,
	getClippingRect: Do,
	getOffsetParent: Mo,
	getElementRects: No,
	getClientRects: bo,
	getDimensions: Oo,
	getScale: fo,
	isElement: Wa,
	isRTL: Po
};
function Io(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Lo(e, t, n) {
	let r = null, i, a = Ha(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = ea(d), h = ea(a.clientWidth - (u + f)), g = ea(a.clientHeight - (d + p)), _ = ea(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Qi(0, Zi(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Io(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = Va(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Ro(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = uo(e), u = i || a ? [...l ? so(l) : [], ...t ? so(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Lo(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? go(e) : null;
	c && g();
	function g() {
		let t = go(e);
		h && !Io(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var zo = Fa, Bo = Ia, Vo = ka, Ho = Ra, Uo = Ma, Wo = Oa, Go = La, Ko = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Fo,
		...i.platform,
		_c: r
	};
	return Da(e, t, {
		...i,
		platform: a
	});
}, qo = typeof document < "u" ? b.useLayoutEffect : function() {};
function Jo(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Jo(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Jo(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Yo(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Xo(e, t) {
	let n = Yo(e);
	return Math.round(t * n) / n;
}
function Zo(e) {
	let t = b.useRef(e);
	return qo(() => {
		t.current = e;
	}), t;
}
function Qo(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = b.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = b.useState(r);
	Jo(f, r) || p(r);
	let [m, h] = b.useState(null), [g, _] = b.useState(null), v = b.useCallback((e) => {
		e !== w.current && (w.current = e, h(e));
	}, []), y = b.useCallback((e) => {
		e !== T.current && (T.current = e, _(e));
	}, []), S = a || m, C = o || g, w = b.useRef(null), T = b.useRef(null), E = b.useRef(u), D = c != null, O = Zo(c), k = Zo(i), A = Zo(l), j = b.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		k.current && (e.platform = k.current), Ko(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Jo(E.current, t) && (E.current = t, x.flushSync(() => {
				d(t);
			}));
		});
	}, [
		f,
		t,
		n,
		k,
		A
	]);
	qo(() => {
		l === !1 && E.current.isPositioned && (E.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let M = b.useRef(!1);
	qo(() => (M.current = !0, () => {
		M.current = !1;
	}), []), qo(() => {
		if (S && (w.current = S), C && (T.current = C), S && C) {
			if (O.current) return O.current(S, C, j);
			j();
		}
	}, [
		S,
		C,
		j,
		O,
		D
	]);
	let N = b.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: v,
		setFloating: y
	}), [v, y]), P = b.useMemo(() => ({
		reference: S,
		floating: C
	}), [S, C]), F = b.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = Xo(P.floating, u.x), r = Xo(P.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Yo(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		P.floating,
		u.x,
		u.y
	]);
	return b.useMemo(() => ({
		...u,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		u,
		j,
		N,
		P,
		F
	]);
}
var $o = (e) => {
	function t(e) {
		return {}.hasOwnProperty.call(e, "current");
	}
	return {
		name: "arrow",
		options: e,
		fn(n) {
			let { element: r, padding: i } = typeof e == "function" ? e(n) : e;
			return r && t(r) ? r.current == null ? {} : Wo({
				element: r.current,
				padding: i
			}).fn(n) : r ? Wo({
				element: r,
				padding: i
			}).fn(n) : {};
		}
	};
}, es = (e, t) => {
	let n = zo(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ts = (e, t) => {
	let n = Bo(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ns = (e, t) => ({
	fn: Go(e).fn,
	options: [e, t]
}), rs = (e, t) => {
	let n = Vo(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, is = (e, t) => {
	let n = Ho(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, as = (e, t) => {
	let n = Uo(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, os = (e, t) => {
	let n = $o(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ss = Object.defineProperty, cs = (e, t) => ss(e, "name", {
	value: t,
	configurable: !0
});
function ls(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
cs(ls, "setRef");
function us(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = ls(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : ls(e[t], null);
			}
		};
	};
}
cs(us, "composeRefs");
function ds(...e) {
	return b.useCallback(us(...e), e);
}
cs(ds, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-popper/dist/index.mjs
var fs = Object.defineProperty, ps = (e, t) => fs(e, "name", {
	value: t,
	configurable: !0
}), ms = "Popper", [hs, gs] = /* @__PURE__ */ fe(ms), [_s, vs] = hs(ms), ys = /* @__PURE__ */ ps((e) => {
	let { __scopePopper: t, children: n } = e, [r, i] = b.useState(null), [a, o] = b.useState(void 0);
	return /* @__PURE__ */ (0, W.jsx)(_s, {
		scope: t,
		anchor: r,
		onAnchorChange: i,
		placementState: a,
		setPlacementState: o,
		children: n
	});
}, "Popper"), bs = "PopperAnchor", xs = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ps(function(e, t) {
	let { __scopePopper: n, virtualRef: r, ...i } = e, a = vs(bs, n), o = b.useRef(null), s = a.onAnchorChange, c = ds(t, b.useCallback((e) => {
		o.current = e, e && s(e);
	}, [s])), l = b.useRef(null);
	b.useEffect(() => {
		if (!r) return;
		let e = l.current;
		l.current = r.current, e !== l.current && s(l.current);
	});
	let u = a.placementState && Os(a.placementState), d = u?.[0], f = u?.[1];
	return r ? null : /* @__PURE__ */ (0, W.jsx)(se.div, {
		"data-radix-popper-side": d,
		"data-radix-popper-align": f,
		...i,
		ref: c
	});
}, "PopperAnchor")), Ss = "PopperContent", [Cs, ws] = hs(Ss), Ts = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ps(function(e, t) {
	let { __scopePopper: n, side: r = "bottom", sideOffset: i = 0, align: a = "center", alignOffset: o = 0, arrowPadding: s = 0, avoidCollisions: c = !0, collisionBoundary: l = [], collisionPadding: u = 0, sticky: d = "partial", hideWhenDetached: f = !1, updatePositionStrategy: p = "optimized", onPlaced: m, ...h } = e, g = vs(Ss, n), [_, v] = b.useState(null), y = ds(t, v), [x, S] = b.useState(null), C = Wi(x), w = C?.width ?? 0, T = C?.height ?? 0, E = r + (a === "center" ? "" : "-" + a), D = typeof u == "number" ? u : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...u
	}, O = Array.isArray(l) ? l : [l], k = O.length > 0, A = {
		padding: D,
		boundary: O.filter(Es),
		altBoundary: k
	}, { refs: j, floatingStyles: M, placement: N, isPositioned: P, middlewareData: F } = Qo({
		strategy: "fixed",
		placement: E,
		whileElementsMounted: /* @__PURE__ */ ps((...e) => Ro(...e, { animationFrame: p === "always" }), "whileElementsMounted"),
		elements: { reference: g.anchor },
		middleware: [
			es({
				mainAxis: i + T,
				alignmentAxis: o
			}),
			c && ts({
				mainAxis: !0,
				crossAxis: !1,
				limiter: d === "partial" ? ns() : void 0,
				...A
			}),
			c && rs({ ...A }),
			is({
				...A,
				apply: /* @__PURE__ */ ps(({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--radix-popper-available-width", `${n}px`), o.setProperty("--radix-popper-available-height", `${r}px`), o.setProperty("--radix-popper-anchor-width", `${i}px`), o.setProperty("--radix-popper-anchor-height", `${a}px`);
				}, "apply")
			}),
			x && os({
				element: x,
				padding: s
			}),
			Ds({
				arrowWidth: w,
				arrowHeight: T
			}),
			f && as({
				strategy: "referenceHidden",
				...A,
				boundary: k ? A.boundary : void 0
			})
		]
	}), I = g.setPlacementState;
	$e(() => (I(N), () => {
		I(void 0);
	}), [N, I]);
	let [L, ee] = Os(N), R = Ut(m);
	$e(() => {
		P && R?.();
	}, [P, R]);
	let z = F.arrow?.x, B = F.arrow?.y, V = F.arrow?.centerOffset !== 0, [H, U] = b.useState();
	return $e(() => {
		_ && U(window.getComputedStyle(_).zIndex);
	}, [_]), /* @__PURE__ */ (0, W.jsx)("div", {
		ref: j.setFloating,
		"data-radix-popper-content-wrapper": "",
		style: {
			...M,
			transform: P ? M.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: H,
			"--radix-popper-transform-origin": [F.transformOrigin?.x, F.transformOrigin?.y].join(" "),
			...F.hide?.referenceHidden && {
				visibility: "hidden",
				pointerEvents: "none"
			}
		},
		dir: e.dir,
		children: /* @__PURE__ */ (0, W.jsx)(Cs, {
			scope: n,
			placedSide: L,
			placedAlign: ee,
			onArrowChange: S,
			arrowX: z,
			arrowY: B,
			shouldHideArrow: V,
			children: /* @__PURE__ */ (0, W.jsx)(se.div, {
				"data-side": L,
				"data-align": ee,
				...h,
				ref: y,
				style: {
					...h.style,
					animation: P ? h.style?.animation : "none"
				}
			})
		})
	});
}, "PopperContent"));
function Es(e) {
	return e !== null;
}
ps(Es, "isNotNull");
var Ds = /* @__PURE__ */ ps((e) => ({
	name: "transformOrigin",
	options: e,
	fn(t) {
		let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Os(n), u = {
			start: "0%",
			center: "50%",
			end: "100%"
		}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
		return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
			x: p,
			y: m
		} };
	}
}), "transformOrigin");
function Os(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
ps(Os, "getSideAndAlignFromPlacement");
var ks = ys, As = xs, js = Ts, Ms = Object.defineProperty, Ns = (e, t) => Ms(e, "name", {
	value: t,
	configurable: !0
});
function Ps(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Ns(Ps, "setRef");
function Fs(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ps(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Ps(e[t], null);
			}
		};
	};
}
Ns(Fs, "composeRefs");
function Is(...e) {
	return b.useCallback(Fs(...e), e);
}
Ns(Is, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var Ls = Object.defineProperty, Rs = (e, t) => Ls(e, "name", {
	value: t,
	configurable: !0
}), zs = !1;
function Bs() {
	let [e, t] = b.useState(zs);
	return b.useEffect(() => {
		zs || (zs = !0, t(!0));
	}, []), e;
}
Rs(Bs, "useIsHydrated");
var Vs = b.useSyncExternalStore;
function Hs() {
	return () => {};
}
Rs(Hs, "subscribe");
function Us() {
	return Vs(Hs, () => !0, () => !1);
}
Rs(Us, "useIsHydratedModern");
var Ws = typeof Vs == "function" ? Us : Bs, Gs = Object.defineProperty, Ks = (e, t) => Gs(e, "name", {
	value: t,
	configurable: !0
}), qs = "rovingFocusGroup.onEntryFocus", Js = {
	bubbles: !1,
	cancelable: !0
}, Ys = "RovingFocusGroup", [Xs, Zs, Qs] = /* @__PURE__ */ Fe(Ys), [$s, ec] = /* @__PURE__ */ fe(Ys, [Qs]), [tc, nc] = $s(Ys), rc = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ks(function(e, t) {
	return /* @__PURE__ */ (0, W.jsx)(Xs.Provider, {
		scope: e.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ (0, W.jsx)(Xs.Slot, {
			scope: e.__scopeRovingFocusGroup,
			children: /* @__PURE__ */ (0, W.jsx)(ic, {
				...e,
				ref: t
			})
		})
	});
}, "RovingFocusGroup")), ic = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ks(function(e, t) {
	let { __scopeRovingFocusGroup: n, orientation: r, loop: i = !1, dir: a, currentTabStopId: o, defaultCurrentTabStopId: s, onCurrentTabStopIdChange: c, onEntryFocus: l, preventScrollOnEntryFocus: u = !1, ...d } = e, f = b.useRef(null), p = Is(t, f), m = At(a), [h, g] = ct({
		prop: o,
		defaultProp: s ?? null,
		onChange: c,
		caller: Ys
	}), [_, v] = b.useState(!1), y = Ut(l), x = Zs(n), S = b.useRef(!1), [C, w] = b.useState(0);
	return b.useEffect(() => {
		let e = f.current;
		if (e) return e.addEventListener(qs, y), () => e.removeEventListener(qs, y);
	}, [y]), /* @__PURE__ */ (0, W.jsx)(tc, {
		scope: n,
		orientation: r,
		dir: m,
		loop: i,
		currentTabStopId: h,
		onItemFocus: b.useCallback((e) => g(e), [g]),
		onItemShiftTab: b.useCallback(() => v(!0), []),
		onFocusableItemAdd: b.useCallback(() => w((e) => e + 1), []),
		onFocusableItemRemove: b.useCallback(() => w((e) => e - 1), []),
		children: /* @__PURE__ */ (0, W.jsx)(se.div, {
			tabIndex: _ || C === 0 ? -1 : 0,
			"data-orientation": r,
			...d,
			ref: p,
			style: {
				outline: "none",
				...e.style
			},
			onMouseDown: q(e.onMouseDown, () => {
				S.current = !0;
			}),
			onFocus: q(e.onFocus, (e) => {
				let t = !S.current;
				if (e.target === e.currentTarget && t && !_) {
					let t = new CustomEvent(qs, Js);
					if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
						let e = x().filter((e) => e.focusable);
						uc([
							e.find((e) => e.active),
							e.find((e) => e.id === h),
							...e
						].filter(Boolean).map((e) => e.ref.current), u);
					}
				}
				S.current = !1;
			}),
			onBlur: q(e.onBlur, () => v(!1))
		})
	});
}, "RovingFocusGroupImpl")), ac = "RovingFocusGroupItem", oc = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ks(function(e, t) {
	let { __scopeRovingFocusGroup: n, focusable: r = !0, active: i = !1, tabStopId: a, children: o, ...s } = e, c = Et(), l = a || c, u = nc(ac, n), d = u.currentTabStopId === l, f = Zs(n), { onFocusableItemAdd: p, onFocusableItemRemove: m, currentTabStopId: h } = u, g = Ws();
	return $e(() => {
		if (!(!g || !r)) return p(), () => m();
	}, [
		g,
		r,
		p,
		m
	]), b.useEffect(() => {
		if (!(g || !r)) return p(), () => m();
	}, [
		g,
		r,
		p,
		m
	]), /* @__PURE__ */ (0, W.jsx)(Xs.ItemSlot, {
		scope: n,
		id: l,
		focusable: r,
		active: i,
		children: /* @__PURE__ */ (0, W.jsx)(se.span, {
			tabIndex: d ? 0 : -1,
			"data-orientation": u.orientation,
			...s,
			ref: t,
			onMouseDown: q(e.onMouseDown, (e) => {
				r ? u.onItemFocus(l) : e.preventDefault();
			}),
			onFocus: q(e.onFocus, () => u.onItemFocus(l)),
			onKeyDown: q(e.onKeyDown, (e) => {
				if (e.key === "Tab" && e.shiftKey) {
					u.onItemShiftTab();
					return;
				}
				if (e.target !== e.currentTarget) return;
				let t = lc(e, u.orientation, u.dir);
				if (t !== void 0) {
					if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
					e.preventDefault();
					let n = f().filter((e) => e.focusable).map((e) => e.ref.current);
					if (t === "last") n.reverse();
					else if (t === "prev" || t === "next") {
						t === "prev" && n.reverse();
						let r = n.indexOf(e.currentTarget);
						n = u.loop ? dc(n, r + 1) : n.slice(r + 1);
					}
					setTimeout(() => uc(n));
				}
			}),
			children: typeof o == "function" ? o({
				isCurrentTabStop: d,
				hasTabStop: h != null
			}) : o
		})
	});
}, "RovingFocusGroupItem")), sc = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function cc(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
Ks(cc, "getDirectionAwareKey");
function lc(e, t, n) {
	let r = cc(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return sc[r];
}
Ks(lc, "getFocusIntent");
function uc(e, t = !1) {
	let n = document.activeElement;
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
Ks(uc, "focusFirst");
function dc(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
Ks(dc, "wrapArray");
var fc = rc, pc = oc, mc = Object.defineProperty, hc = (e, t) => mc(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function gc(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		wc(r) && typeof Oc == "function" && (r = Oc(r._payload)), b.Children.forEach(r, (e) => {
			if (Sc(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				wc(n) && typeof Oc == "function" && (n = Oc(n._payload)), a = yc(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? xc(a) : void 0, l = Yi(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? Dc(e) : Ec(e));
			return r;
		}
		let u = bc(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
hc(gc, "createSlot");
var _c = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function vc(e) {
	let t = /* @__PURE__ */ hc((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = _c, t;
}
hc(vc, "createSlottable");
var yc = /* @__PURE__ */ hc((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function bc(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
hc(bc, "mergeProps");
function xc(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
hc(xc, "getElementRef");
function Sc(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === _c;
}
hc(Sc, "isSlottable");
var Cc = Symbol.for("react.lazy");
function wc(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === Cc && "_payload" in e && Tc(e._payload);
}
hc(wc, "isLazyComponent");
function Tc(e) {
	return typeof e == "object" && !!e && "then" in e;
}
hc(Tc, "isPromiseLike");
var Ec = /* @__PURE__ */ hc((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Dc = /* @__PURE__ */ hc((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Oc = b.use, kc = Object.defineProperty, Ac = (e, t) => kc(e, "name", {
	value: t,
	configurable: !0
}), jc = ["Enter", " "], Mc = [
	"ArrowDown",
	"PageUp",
	"Home"
], Nc = [
	"ArrowUp",
	"PageDown",
	"End"
], Pc = [...Mc, ...Nc];
[...jc], [...jc];
var Fc = "Menu", [Ic, Lc, Rc] = /* @__PURE__ */ Fe(Fc), [zc, Bc] = /* @__PURE__ */ fe(Fc, [
	Rc,
	gs,
	ec
]), Vc = gs(), Hc = ec(), [Uc, Wc] = zc(Fc), [Gc, Kc] = zc(Fc), qc = /* @__PURE__ */ Ac((e) => {
	let { __scopeMenu: t, open: n = !1, children: r, dir: i, onOpenChange: a, modal: o = !0 } = e, s = Vc(t), [c, l] = b.useState(null), u = b.useRef(!1), d = Ut(a), f = At(i);
	return b.useEffect(() => {
		let e = /* @__PURE__ */ Ac(() => {
			u.current = !0, document.addEventListener("pointerdown", t, {
				capture: !0,
				once: !0
			}), document.addEventListener("pointermove", t, {
				capture: !0,
				once: !0
			});
		}, "handleKeyDown"), t = /* @__PURE__ */ Ac(() => u.current = !1, "handlePointer");
		return document.addEventListener("keydown", e, { capture: !0 }), () => {
			document.removeEventListener("keydown", e, { capture: !0 }), document.removeEventListener("pointerdown", t, { capture: !0 }), document.removeEventListener("pointermove", t, { capture: !0 });
		};
	}, []), b.useEffect(() => {
		if (!n) return;
		let e = /* @__PURE__ */ Ac(() => d(!1), "handleBlur");
		return window.addEventListener("blur", e), () => window.removeEventListener("blur", e);
	}, [n, d]), /* @__PURE__ */ (0, W.jsx)(ks, {
		...s,
		children: /* @__PURE__ */ (0, W.jsx)(Uc, {
			scope: t,
			open: n,
			onOpenChange: d,
			content: c,
			onContentChange: l,
			children: /* @__PURE__ */ (0, W.jsx)(Gc, {
				scope: t,
				onClose: b.useCallback(() => d(!1), [d]),
				isUsingKeyboardRef: u,
				dir: f,
				modal: o,
				children: r
			})
		})
	});
}, "Menu"), Jc = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { __scopeMenu: n, ...r } = e, i = Vc(n);
	return /* @__PURE__ */ (0, W.jsx)(As, {
		...i,
		...r,
		ref: t
	});
}, "MenuAnchor")), Yc = "MenuPortal", [Xc, Zc] = zc(Yc, { forceMount: void 0 }), Qc = /* @__PURE__ */ Ac((e) => {
	let { __scopeMenu: t, forceMount: n, children: r, container: i } = e, a = Wc(Yc, t);
	return /* @__PURE__ */ (0, W.jsx)(Xc, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, W.jsx)(gt, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, W.jsx)(Dn, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "MenuPortal"), $c = "MenuContent", [el, tl] = zc($c), nl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let n = Zc($c, e.__scopeMenu), { forceMount: r = n.forceMount, ...i } = e, a = Wc($c, e.__scopeMenu), o = Kc($c, e.__scopeMenu);
	return /* @__PURE__ */ (0, W.jsx)(Ic.Provider, {
		scope: e.__scopeMenu,
		children: /* @__PURE__ */ (0, W.jsx)(gt, {
			present: r || a.open,
			children: /* @__PURE__ */ (0, W.jsx)(Ic.Slot, {
				scope: e.__scopeMenu,
				children: o.modal ? /* @__PURE__ */ (0, W.jsx)(rl, {
					...i,
					ref: t
				}) : /* @__PURE__ */ (0, W.jsx)(il, {
					...i,
					ref: t
				})
			})
		})
	});
}, "MenuContent")), rl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let n = Wc($c, e.__scopeMenu), r = b.useRef(null), i = Yi(t, r);
	return b.useEffect(() => {
		let e = r.current;
		if (e) return Qr(e);
	}, []), /* @__PURE__ */ (0, W.jsx)(ol, {
		...e,
		ref: i,
		trapFocus: n.open,
		disableOutsidePointerEvents: n.open,
		disableOutsideScroll: !0,
		onFocusOutside: q(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 }),
		onDismiss: () => n.onOpenChange(!1)
	});
}, "MenuRootContentModal")), il = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let n = Wc($c, e.__scopeMenu);
	return /* @__PURE__ */ (0, W.jsx)(ol, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		disableOutsideScroll: !1,
		onDismiss: () => n.onOpenChange(!1)
	});
}, "MenuRootContentNonModal")), al = /* @__PURE__ */ gc("MenuContent.ScrollLock"), ol = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { __scopeMenu: n, loop: r = !1, trapFocus: i, onOpenAutoFocus: a, onCloseAutoFocus: o, disableOutsidePointerEvents: s, onEntryFocus: c, onEscapeKeyDown: l, onPointerDownOutside: u, onFocusOutside: d, onInteractOutside: f, onDismiss: p, disableOutsideScroll: m, ...h } = e, g = Wc($c, n), _ = Kc($c, n), v = Vc(n), y = Hc(n), x = Lc(n), [S, C] = b.useState(null), w = b.useRef(null), T = Yi(t, w, g.onContentChange), E = b.useRef(0), D = b.useRef(""), O = b.useRef(0), k = b.useRef(null), A = b.useRef("right"), j = b.useRef(0), M = m ? Ur : b.Fragment, N = m ? {
		as: al,
		allowPinchZoom: !0
	} : void 0, P = /* @__PURE__ */ Ac((e) => {
		let t = D.current + e, n = x().filter((e) => !e.disabled), r = document.activeElement, i = n.find((e) => e.ref.current === r)?.textValue, a = wl(n.map((e) => e.textValue), t, i), o = n.find((e) => e.textValue === a)?.ref.current;
		(/* @__PURE__ */ Ac((function e(t) {
			D.current = t, window.clearTimeout(E.current), t !== "" && (E.current = window.setTimeout(() => e(""), 1e3));
		}), "updateSearch"))(t), o && setTimeout(() => o.focus());
	}, "handleTypeaheadSearch");
	b.useEffect(() => () => window.clearTimeout(E.current), []), Nn();
	let F = b.useCallback((e) => A.current === k.current?.side && El(e, k.current?.area), []);
	return /* @__PURE__ */ (0, W.jsx)(el, {
		scope: n,
		searchRef: D,
		onItemEnter: b.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		onItemLeave: b.useCallback((e) => {
			F(e) || (w.current?.focus(), C(null));
		}, [F]),
		onTriggerLeave: b.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		pointerGraceTimerRef: O,
		onPointerGraceIntentChange: b.useCallback((e) => {
			k.current = e;
		}, []),
		children: /* @__PURE__ */ (0, W.jsx)(M, {
			...N,
			children: /* @__PURE__ */ (0, W.jsx)(mn, {
				asChild: !0,
				trapped: i,
				onMountAutoFocus: q(a, (e) => {
					e.preventDefault(), w.current?.focus({ preventScroll: !0 });
				}),
				onUnmountAutoFocus: o,
				children: /* @__PURE__ */ (0, W.jsx)(Zt, {
					asChild: !0,
					disableOutsidePointerEvents: s,
					onEscapeKeyDown: l,
					onPointerDownOutside: u,
					onFocusOutside: d,
					onInteractOutside: f,
					onDismiss: p,
					children: /* @__PURE__ */ (0, W.jsx)(fc, {
						asChild: !0,
						...y,
						dir: _.dir,
						orientation: "vertical",
						loop: r,
						currentTabStopId: S,
						onCurrentTabStopIdChange: C,
						onEntryFocus: q(c, (e) => {
							_.isUsingKeyboardRef.current || e.preventDefault();
						}),
						preventScrollOnEntryFocus: !0,
						children: /* @__PURE__ */ (0, W.jsx)(js, {
							role: "menu",
							"aria-orientation": "vertical",
							"data-state": yl(g.open),
							"data-radix-menu-content": "",
							dir: _.dir,
							...v,
							...h,
							ref: T,
							style: {
								outline: "none",
								...h.style
							},
							onKeyDown: q(h.onKeyDown, (e) => {
								let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget, n = e.ctrlKey || e.altKey || e.metaKey, r = e.key.length === 1;
								t && (e.key === "Tab" && e.preventDefault(), !n && r && P(e.key));
								let i = w.current;
								if (e.target !== i || !Pc.includes(e.key)) return;
								e.preventDefault();
								let a = x().filter((e) => !e.disabled).map((e) => e.ref.current);
								Nc.includes(e.key) && a.reverse(), Sl(a);
							}),
							onBlur: q(e.onBlur, (e) => {
								e.currentTarget.contains(e.target) || (window.clearTimeout(E.current), D.current = "");
							}),
							onPointerMove: q(e.onPointerMove, Dl((e) => {
								let t = e.target, n = j.current !== e.clientX;
								e.currentTarget.contains(t) && n && (A.current = e.clientX > j.current ? "right" : "left", j.current = e.clientX);
							}))
						})
					})
				})
			})
		})
	});
}, "MenuContentImpl")), sl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, W.jsx)(se.div, {
		...r,
		ref: t
	});
}, "MenuLabel")), cl = "MenuItem", ll = "menu.itemSelect", ul = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { disabled: n = !1, onSelect: r, ...i } = e, a = b.useRef(null), o = Kc(cl, e.__scopeMenu), s = tl(cl, e.__scopeMenu), c = Yi(t, a), l = b.useRef(!1), u = /* @__PURE__ */ Ac(() => {
		let e = a.current;
		if (!n && e) {
			let t = new CustomEvent(ll, {
				bubbles: !0,
				cancelable: !0
			});
			e.addEventListener(ll, (e) => r?.(e), { once: !0 }), ce(e, t), t.defaultPrevented ? l.current = !1 : o.onClose();
		}
	}, "handleSelect");
	return /* @__PURE__ */ (0, W.jsx)(dl, {
		...i,
		ref: c,
		disabled: n,
		onClick: q(e.onClick, u),
		onPointerDown: (t) => {
			e.onPointerDown?.(t), l.current = !0;
		},
		onPointerUp: q(e.onPointerUp, (e) => {
			l.current || e.currentTarget?.click();
		}),
		onKeyDown: q(e.onKeyDown, (e) => {
			n || e.target !== e.currentTarget || s.searchRef.current !== "" && e.key === " " || jc.includes(e.key) && (e.currentTarget.click(), e.preventDefault());
		})
	});
}, "MenuItem")), dl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { __scopeMenu: n, disabled: r = !1, textValue: i, ...a } = e, o = tl(cl, n), s = Hc(n), c = b.useRef(null), l = Yi(t, c), [u, d] = b.useState(!1), [f, p] = b.useState("");
	return b.useEffect(() => {
		let e = c.current;
		e && p((e.textContent ?? "").trim());
	}, [a.children]), /* @__PURE__ */ (0, W.jsx)(Ic.ItemSlot, {
		scope: n,
		disabled: r,
		textValue: i ?? f,
		children: /* @__PURE__ */ (0, W.jsx)(pc, {
			asChild: !0,
			...s,
			focusable: !r,
			children: /* @__PURE__ */ (0, W.jsx)(se.div, {
				role: "menuitem",
				"data-highlighted": u ? "" : void 0,
				"aria-disabled": r || void 0,
				"data-disabled": r ? "" : void 0,
				...a,
				ref: l,
				onPointerMove: q(e.onPointerMove, Dl((e) => {
					r ? o.onItemLeave(e) : (o.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
				})),
				onPointerLeave: q(e.onPointerLeave, Dl((e) => o.onItemLeave(e))),
				onFocus: q(e.onFocus, () => d(!0)),
				onBlur: q(e.onBlur, () => d(!1))
			})
		})
	});
}, "MenuItemImpl")), [fl, pl] = zc("MenuRadioGroup", {
	value: void 0,
	onValueChange: /* @__PURE__ */ Ac(() => {}, "onValueChange")
}), [ml, hl] = zc("MenuItemIndicator", { checked: !1 }), gl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Ac(function(e, t) {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, W.jsx)(se.div, {
		role: "separator",
		"aria-orientation": "horizontal",
		...r,
		ref: t
	});
}, "MenuSeparator")), [_l, vl] = zc("MenuSub");
function yl(e) {
	return e ? "open" : "closed";
}
Ac(yl, "getOpenState");
function bl(e) {
	return e === "indeterminate";
}
Ac(bl, "isIndeterminate");
function xl(e) {
	return bl(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
Ac(xl, "getCheckedState");
function Sl(e) {
	let t = document.activeElement;
	for (let n of e) if (n === t || (n.focus(), document.activeElement !== t)) return;
}
Ac(Sl, "focusFirst");
function Cl(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
Ac(Cl, "wrapArray");
function wl(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Cl(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
Ac(wl, "getNextMatch");
function Tl(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
		l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
	}
	return i;
}
Ac(Tl, "isPointInPolygon");
function El(e, t) {
	return t ? Tl({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
Ac(El, "isPointerInGraceArea");
function Dl(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
Ac(Dl, "whenMouse");
var Ol = qc, kl = Jc, Al = Qc, jl = nl, Ml = sl, Nl = ul, Pl = gl, Fl = Object.defineProperty, Il = (e, t) => Fl(e, "name", {
	value: t,
	configurable: !0
});
function Ll(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Il(Ll, "setRef");
function Rl(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ll(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Ll(e[t], null);
			}
		};
	};
}
Il(Rl, "composeRefs");
function zl(...e) {
	return b.useCallback(Rl(...e), e);
}
Il(zl, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs
var Bl = Object.defineProperty, Vl = (e, t) => Bl(e, "name", {
	value: t,
	configurable: !0
}), Hl = "DropdownMenu", [Ul, Wl] = /* @__PURE__ */ fe(Hl, [Bc]), Gl = Bc(), [Kl, ql] = Ul(Hl), Jl = /* @__PURE__ */ Vl((e) => {
	let { __scopeDropdownMenu: t, children: n, dir: r, open: i, defaultOpen: a, onOpenChange: o, modal: s = !0 } = e, c = Gl(t), l = b.useRef(null), [u, d] = ct({
		prop: i,
		defaultProp: a ?? !1,
		onChange: o,
		caller: Hl
	});
	return /* @__PURE__ */ (0, W.jsx)(Kl, {
		scope: t,
		triggerId: Et(),
		triggerRef: l,
		contentId: Et(),
		open: u,
		onOpenChange: d,
		onOpenToggle: b.useCallback(() => d((e) => !e), [d]),
		modal: s,
		children: /* @__PURE__ */ (0, W.jsx)(Ol, {
			...c,
			open: u,
			onOpenChange: d,
			dir: r,
			modal: s,
			children: n
		})
	});
}, "DropdownMenu"), Yl = "DropdownMenuTrigger", Xl = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Vl(function(e, t) {
	let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e, a = ql(Yl, n), o = Gl(n), s = zl(t, a.triggerRef);
	return /* @__PURE__ */ (0, W.jsx)(kl, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, W.jsx)(se.button, {
			type: "button",
			id: a.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": a.open,
			"aria-controls": a.open ? a.contentId : void 0,
			"data-state": a.open ? "open" : "closed",
			"data-disabled": r ? "" : void 0,
			disabled: r,
			...i,
			ref: s,
			onPointerDown: q(e.onPointerDown, (e) => {
				!r && e.button === 0 && e.ctrlKey === !1 && (a.onOpenToggle(), a.open || e.preventDefault());
			}),
			onKeyDown: q(e.onKeyDown, (e) => {
				r || (["Enter", " "].includes(e.key) && a.onOpenToggle(), e.key === "ArrowDown" && a.onOpenChange(!0), [
					"Enter",
					" ",
					"ArrowDown"
				].includes(e.key) && e.preventDefault());
			})
		})
	});
}, "DropdownMenuTrigger")), Zl = /* @__PURE__ */ Vl((e) => {
	let { __scopeDropdownMenu: t, ...n } = e, r = Gl(t);
	return /* @__PURE__ */ (0, W.jsx)(Al, {
		...r,
		...n
	});
}, "DropdownMenuPortal"), Ql = "DropdownMenuContent", $l = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Vl(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = ql(Ql, n), a = Gl(n), o = b.useRef(!1);
	return /* @__PURE__ */ (0, W.jsx)(jl, {
		id: i.contentId,
		"aria-labelledby": i.triggerId,
		...a,
		...r,
		ref: t,
		onCloseAutoFocus: q(e.onCloseAutoFocus, (e) => {
			o.current || i.triggerRef.current?.focus(), o.current = !1, e.preventDefault();
		}),
		onInteractOutside: q(e.onInteractOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
			(!i.modal || r) && (o.current = !0);
		}),
		style: {
			...e.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "DropdownMenuContent")), eu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Vl(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = Gl(n);
	return /* @__PURE__ */ (0, W.jsx)(Ml, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuLabel")), tu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Vl(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = Gl(n);
	return /* @__PURE__ */ (0, W.jsx)(Nl, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuItem")), nu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ Vl(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = Gl(n);
	return /* @__PURE__ */ (0, W.jsx)(Pl, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuSeparator")), ru = Jl, iu = Xl, au = Zl, ou = $l, su = eu, cu = tu, lu = nu, uu = Object.defineProperty, du = (e, t) => uu(e, "name", {
	value: t,
	configurable: !0
});
function fu(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
du(fu, "setRef");
function pu(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = fu(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : fu(e[t], null);
			}
		};
	};
}
du(pu, "composeRefs");
function mu(...e) {
	return b.useCallback(pu(...e), e);
}
du(mu, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/react-popover/node_modules/@radix-ui/react-slot/dist/index.mjs
var hu = Object.defineProperty, gu = (e, t) => hu(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function _u(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		Tu(r) && typeof ku == "function" && (r = ku(r._payload)), b.Children.forEach(r, (e) => {
			if (Cu(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				Tu(n) && typeof ku == "function" && (n = ku(n._payload)), a = bu(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? Su(a) : void 0, l = mu(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? Ou(e) : Du(e));
			return r;
		}
		let u = xu(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
gu(_u, "createSlot");
var vu = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function yu(e) {
	let t = /* @__PURE__ */ gu((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = vu, t;
}
gu(yu, "createSlottable");
var bu = /* @__PURE__ */ gu((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function xu(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
gu(xu, "mergeProps");
function Su(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
gu(Su, "getElementRef");
function Cu(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === vu;
}
gu(Cu, "isSlottable");
var wu = Symbol.for("react.lazy");
function Tu(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === wu && "_payload" in e && Eu(e._payload);
}
gu(Tu, "isLazyComponent");
function Eu(e) {
	return typeof e == "object" && !!e && "then" in e;
}
gu(Eu, "isPromiseLike");
var Du = /* @__PURE__ */ gu((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Ou = /* @__PURE__ */ gu((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), ku = b.use, Au = Object.defineProperty, ju = (e, t) => Au(e, "name", {
	value: t,
	configurable: !0
}), Mu = "Popover", [Nu, Pu] = /* @__PURE__ */ fe(Mu, [gs]), Fu = gs(), [Iu, Lu] = Nu(Mu), Ru = /* @__PURE__ */ ju((e) => {
	let { __scopePopover: t, children: n, open: r, defaultOpen: i, onOpenChange: a, modal: o = !1 } = e, s = Fu(t), c = b.useRef(null), [l, u] = b.useState(!1), [d, f] = ct({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: Mu
	});
	return /* @__PURE__ */ (0, W.jsx)(ks, {
		...s,
		children: /* @__PURE__ */ (0, W.jsx)(Iu, {
			scope: t,
			contentId: Et(),
			triggerRef: c,
			open: d,
			onOpenChange: f,
			onOpenToggle: b.useCallback(() => f((e) => !e), [f]),
			hasCustomAnchor: l,
			onCustomAnchorAdd: b.useCallback(() => u(!0), []),
			onCustomAnchorRemove: b.useCallback(() => u(!1), []),
			modal: o,
			children: n
		})
	});
}, "Popover"), zu = "PopoverTrigger", Bu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ju(function(e, t) {
	let { __scopePopover: n, ...r } = e, i = Lu(zu, n), a = Fu(n), o = mu(t, i.triggerRef), s = /* @__PURE__ */ (0, W.jsx)(se.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.contentId : void 0,
		"data-state": Zu(i.open),
		...r,
		ref: o,
		onClick: q(e.onClick, i.onOpenToggle)
	});
	return i.hasCustomAnchor ? s : /* @__PURE__ */ (0, W.jsx)(As, {
		asChild: !0,
		...a,
		children: s
	});
}, "PopoverTrigger")), Vu = "PopoverPortal", [Hu, Uu] = Nu(Vu, { forceMount: void 0 }), Wu = /* @__PURE__ */ ju((e) => {
	let { __scopePopover: t, forceMount: n, children: r, container: i } = e, a = Lu(Vu, t);
	return /* @__PURE__ */ (0, W.jsx)(Hu, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, W.jsx)(gt, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, W.jsx)(Dn, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "PopoverPortal"), Gu = "PopoverContent", Ku = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ju(function(e, t) {
	let n = Uu(Gu, e.__scopePopover), { forceMount: r = n.forceMount, ...i } = e, a = Lu(Gu, e.__scopePopover);
	return /* @__PURE__ */ (0, W.jsx)(gt, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, W.jsx)(Ju, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, W.jsx)(Yu, {
			...i,
			ref: t
		})
	});
}, "PopoverContent")), qu = /* @__PURE__ */ _u("PopoverContent.RemoveScroll"), Ju = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ju(function(e, t) {
	let n = Lu(Gu, e.__scopePopover), r = b.useRef(null), i = mu(t, r), a = b.useRef(!1);
	return b.useEffect(() => {
		let e = r.current;
		if (e) return Qr(e);
	}, []), /* @__PURE__ */ (0, W.jsx)(Ur, {
		as: qu,
		allowPinchZoom: !0,
		children: /* @__PURE__ */ (0, W.jsx)(Xu, {
			...e,
			ref: i,
			trapFocus: n.open,
			disableOutsidePointerEvents: !0,
			onCloseAutoFocus: q(e.onCloseAutoFocus, (e) => {
				e.preventDefault(), a.current || n.triggerRef.current?.focus();
			}),
			onPointerDownOutside: q(e.onPointerDownOutside, (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				a.current = t.button === 2 || n;
			}, { checkForDefaultPrevented: !1 }),
			onFocusOutside: q(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 })
		})
	});
}, "PopoverContentModal")), Yu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ju(function(e, t) {
	let n = Lu(Gu, e.__scopePopover), r = b.useRef(!1), i = b.useRef(!1);
	return /* @__PURE__ */ (0, W.jsx)(Xu, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, i.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === "pointerdown" && (i.current = !0));
			let a = t.target;
			n.triggerRef.current?.contains(a) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && i.current && t.preventDefault();
		}
	});
}, "PopoverContentNonModal")), Xu = /* @__PURE__ */ b.forwardRef(/* @__PURE__ */ ju(function(e, t) {
	let { __scopePopover: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, disableOutsidePointerEvents: o, onEscapeKeyDown: s, onPointerDownOutside: c, onFocusOutside: l, onInteractOutside: u, ...d } = e, f = Lu(Gu, n), p = Fu(n);
	return Nn(), /* @__PURE__ */ (0, W.jsx)(mn, {
		asChild: !0,
		loop: !0,
		trapped: r,
		onMountAutoFocus: i,
		onUnmountAutoFocus: a,
		children: /* @__PURE__ */ (0, W.jsx)(Zt, {
			asChild: !0,
			disableOutsidePointerEvents: o,
			onInteractOutside: u,
			onEscapeKeyDown: s,
			onPointerDownOutside: c,
			onFocusOutside: l,
			onDismiss: () => f.onOpenChange(!1),
			deferPointerDownOutside: !0,
			children: /* @__PURE__ */ (0, W.jsx)(js, {
				"data-state": Zu(f.open),
				role: "dialog",
				id: f.contentId,
				...p,
				...d,
				ref: t,
				style: {
					...d.style,
					"--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
					"--radix-popover-content-available-width": "var(--radix-popper-available-width)",
					"--radix-popover-content-available-height": "var(--radix-popper-available-height)",
					"--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
					"--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
				}
			})
		})
	});
}, "PopoverContentImpl"));
function Zu(e) {
	return e ? "open" : "closed";
}
ju(Zu, "getState");
var Qu = Ru, $u = Bu, ed = Wu, td = Ku, nd = Object.defineProperty, rd = (e, t) => nd(e, "name", {
	value: t,
	configurable: !0
});
function id(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
rd(id, "setRef");
function ad(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = id(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : id(e[t], null);
			}
		};
	};
}
rd(ad, "composeRefs");
function od(...e) {
	return b.useCallback(ad(...e), e);
}
rd(od, "useComposedRefs");
//#endregion
//#region node_modules/radix-ui/node_modules/@radix-ui/react-slot/dist/index.mjs
var sd = Object.defineProperty, cd = (e, t) => sd(e, "name", {
	value: t,
	configurable: !0
});
/* @__NO_SIDE_EFFECTS__ */
function ld(e) {
	let t = b.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		vd(r) && typeof X == "function" && (r = X(r._payload)), b.Children.forEach(r, (e) => {
			if (gd(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				vd(n) && typeof X == "function" && (n = X(n._payload)), a = pd(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = b.cloneElement(a, void 0, s) : !o && b.Children.count(r) === 1 && b.isValidElement(r) && (a = r);
		let c = a ? hd(a) : void 0, l = od(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? xd(e) : bd(e));
			return r;
		}
		let u = md(i, a.props ?? {});
		return a.type !== b.Fragment && (u.ref = n ? l : c), b.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
cd(ld, "createSlot");
var ud = /* @__PURE__ */ ld("Slot"), dd = Symbol.for("radix.slottable");
/* @__NO_SIDE_EFFECTS__ */
function fd(e) {
	let t = /* @__PURE__ */ cd((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = dd, t;
}
cd(fd, "createSlottable");
var pd = /* @__PURE__ */ cd((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return b.isValidElement(t) ? b.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return b.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function md(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
cd(md, "mergeProps");
function hd(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
cd(hd, "getElementRef");
function gd(e) {
	return b.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === dd;
}
cd(gd, "isSlottable");
var _d = Symbol.for("react.lazy");
function vd(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === _d && "_payload" in e && yd(e._payload);
}
cd(vd, "isLazyComponent");
function yd(e) {
	return typeof e == "object" && !!e && "then" in e;
}
cd(yd, "isPromiseLike");
var bd = /* @__PURE__ */ cd((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), xd = /* @__PURE__ */ cd((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), X = b.use, Sd = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Cd = (e, t) => ({
	classGroupId: e,
	validator: t
}), wd = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Td = "-", Ed = [], Dd = "arbitrary..", Od = (e) => {
	let t = jd(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Ad(e);
			let n = e.split(Td);
			return kd(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Sd(i, t) : t : i || Ed;
			}
			return n[e] || Ed;
		}
	};
}, kd = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = kd(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Td) : e.slice(t).join(Td), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Ad = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Dd + r : void 0;
})(), jd = (e) => {
	let { theme: t, classGroups: n } = e;
	return Md(n, t);
}, Md = (e, t) => {
	let n = wd();
	for (let r in e) {
		let i = e[r];
		Nd(i, n, r, t);
	}
	return n;
}, Nd = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Pd(i, t, n, r);
	}
}, Pd = (e, t, n, r) => {
	if (typeof e == "string") {
		Fd(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Id(e, t, n, r);
		return;
	}
	Ld(e, t, n, r);
}, Fd = (e, t, n) => {
	let r = e === "" ? t : Rd(t, e);
	r.classGroupId = n;
}, Id = (e, t, n, r) => {
	if (zd(e)) {
		Nd(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(Cd(n, e));
}, Ld = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Nd(o, Rd(t, a), n, r);
	}
}, Rd = (e, t) => {
	let n = e, r = t.split(Td), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = wd(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, zd = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Bd = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, Vd = "!", Hd = ":", Ud = [], Wd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Gd = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Hd) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(Vd) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Vd) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Wd(t, l, c, u);
	};
	if (t) {
		let e = t + Hd, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Wd(Ud, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Kd = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, qd = (e) => ({
	cache: Bd(e.cacheSize),
	parseClassName: Gd(e),
	sortModifiers: Kd(e),
	postfixLookupClassGroupIds: Jd(e),
	...Od(e)
}), Jd = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Yd = /\s+/, Xd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Yd), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			if (g = r(p), !g) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Vd : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, Zd = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Qd(n)) && (i && (i += " "), i += r);
	return i;
}, Qd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Qd(e[r])) && (n && (n += " "), n += t);
	return n;
}, $d = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = qd(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Xd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Zd(...e));
}, ef = [], tf = (e) => {
	let t = (t) => t[e] || ef;
	return t.isThemeGetter = !0, t;
}, nf = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, rf = /^\((?:(\w[\w-]*):)?(.+)\)$/i, af = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, of = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, sf = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, cf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, lf = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, uf = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, df = (e) => af.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), ff = (e) => !!e && Number.isInteger(Number(e)), pf = (e) => e.endsWith("%") && Z(e.slice(0, -1)), mf = (e) => of.test(e), hf = () => !0, gf = (e) => sf.test(e) && !cf.test(e), _f = () => !1, vf = (e) => lf.test(e), yf = (e) => uf.test(e), bf = (e) => !Q(e) && !$(e), xf = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Sf = (e) => Lf(e, Vf, _f), Q = (e) => nf.test(e), Cf = (e) => Lf(e, Hf, gf), wf = (e) => Lf(e, Uf, Z), Tf = (e) => Lf(e, Gf, hf), Ef = (e) => Lf(e, Wf, _f), Df = (e) => Lf(e, zf, _f), Of = (e) => Lf(e, Bf, yf), kf = (e) => Lf(e, Kf, vf), $ = (e) => rf.test(e), Af = (e) => Rf(e, Hf), jf = (e) => Rf(e, Wf), Mf = (e) => Rf(e, zf), Nf = (e) => Rf(e, Vf), Pf = (e) => Rf(e, Bf), Ff = (e) => Rf(e, Kf, !0), If = (e) => Rf(e, Gf, !0), Lf = (e, t, n) => {
	let r = nf.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Rf = (e, t, n = !1) => {
	let r = rf.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, zf = (e) => e === "position" || e === "percentage", Bf = (e) => e === "image" || e === "url", Vf = (e) => e === "length" || e === "size" || e === "bg-size", Hf = (e) => e === "length", Uf = (e) => e === "number", Wf = (e) => e === "family-name", Gf = (e) => e === "number" || e === "weight", Kf = (e) => e === "shadow", qf = /* @__PURE__ */ $d(() => {
	let e = tf("color"), t = tf("font"), n = tf("text"), r = tf("font-weight"), i = tf("tracking"), a = tf("leading"), o = tf("breakpoint"), s = tf("container"), c = tf("spacing"), l = tf("radius"), u = tf("shadow"), d = tf("inset-shadow"), f = tf("text-shadow"), p = tf("drop-shadow"), m = tf("blur"), h = tf("perspective"), g = tf("aspect"), _ = tf("ease"), v = tf("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		df,
		"full",
		"auto",
		...w()
	], E = () => [
		ff,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			ff,
			$,
			Q
		] },
		ff,
		$,
		Q
	], O = () => [
		ff,
		"auto",
		$,
		Q
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		df,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		df,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		df,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		$,
		Q
	], L = () => [
		...b(),
		Mf,
		Df,
		{ position: [$, Q] }
	], ee = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], R = () => [
		"auto",
		"cover",
		"contain",
		Nf,
		Sf,
		{ size: [$, Q] }
	], z = () => [
		pf,
		Af,
		Cf
	], B = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], V = () => [
		"",
		Z,
		Af,
		Cf
	], H = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], U = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], te = () => [
		Z,
		pf,
		Mf,
		Df
	], ne = () => [
		"",
		"none",
		m,
		$,
		Q
	], re = () => [
		"none",
		Z,
		$,
		Q
	], ie = () => [
		"none",
		Z,
		$,
		Q
	], ae = () => [
		Z,
		$,
		Q
	], W = () => [
		df,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [mf],
			breakpoint: [mf],
			color: [hf],
			container: [mf],
			"drop-shadow": [mf],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [bf],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [mf],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [mf],
			shadow: [mf],
			spacing: ["px", Z],
			text: [mf],
			"text-shadow": [mf],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				df,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [xf],
			columns: [{ columns: [
				Z,
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				ff,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				df,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Z,
				df,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				ff,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Af,
				Cf
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				If,
				Tf
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				pf,
				Q
			] }],
			"font-family": [{ font: [
				jf,
				Ef,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Z,
				"none",
				$,
				wf
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...H(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				Cf
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				Z,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				ff,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: ee() }],
			"bg-size": [{ bg: R() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						ff,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						ff,
						$,
						Q
					]
				},
				Pf,
				Of
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: z() }],
			"gradient-via-pos": [{ via: z() }],
			"gradient-to-pos": [{ to: z() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: B() }],
			"rounded-s": [{ "rounded-s": B() }],
			"rounded-e": [{ "rounded-e": B() }],
			"rounded-t": [{ "rounded-t": B() }],
			"rounded-r": [{ "rounded-r": B() }],
			"rounded-b": [{ "rounded-b": B() }],
			"rounded-l": [{ "rounded-l": B() }],
			"rounded-ss": [{ "rounded-ss": B() }],
			"rounded-se": [{ "rounded-se": B() }],
			"rounded-ee": [{ "rounded-ee": B() }],
			"rounded-es": [{ "rounded-es": B() }],
			"rounded-tl": [{ "rounded-tl": B() }],
			"rounded-tr": [{ "rounded-tr": B() }],
			"rounded-br": [{ "rounded-br": B() }],
			"rounded-bl": [{ "rounded-bl": B() }],
			"border-w": [{ border: V() }],
			"border-w-x": [{ "border-x": V() }],
			"border-w-y": [{ "border-y": V() }],
			"border-w-s": [{ "border-s": V() }],
			"border-w-e": [{ "border-e": V() }],
			"border-w-bs": [{ "border-bs": V() }],
			"border-w-be": [{ "border-be": V() }],
			"border-w-t": [{ "border-t": V() }],
			"border-w-r": [{ "border-r": V() }],
			"border-w-b": [{ "border-b": V() }],
			"border-w-l": [{ "border-l": V() }],
			"divide-x": [{ "divide-x": V() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": V() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...H(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...H(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...H(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				Af,
				Cf
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Ff,
				kf
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Ff,
				kf
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: V() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [Z, Cf] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": V() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Ff,
				kf
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...U(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": U() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Z] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": te() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": te() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": te() }],
			"mask-image-t-to-pos": [{ "mask-t-to": te() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": te() }],
			"mask-image-r-to-pos": [{ "mask-r-to": te() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": te() }],
			"mask-image-b-to-pos": [{ "mask-b-to": te() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": te() }],
			"mask-image-l-to-pos": [{ "mask-l-to": te() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": te() }],
			"mask-image-x-to-pos": [{ "mask-x-to": te() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": te() }],
			"mask-image-y-to-pos": [{ "mask-y-to": te() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": te() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": te() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": te() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": te() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: ee() }],
			"mask-size": [{ mask: R() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: ne() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Ff,
				kf
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": ne() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Z,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Z,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: re() }],
			"rotate-x": [{ "rotate-x": re() }],
			"rotate-y": [{ "rotate-y": re() }],
			"rotate-z": [{ "rotate-z": re() }],
			scale: [{ scale: ie() }],
			"scale-x": [{ "scale-x": ie() }],
			"scale-y": [{ "scale-y": ie() }],
			"scale-z": [{ "scale-z": ie() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ae() }],
			"skew-x": [{ "skew-x": ae() }],
			"skew-y": [{ "skew-y": ae() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: W() }],
			"translate-x": [{ "translate-x": W() }],
			"translate-y": [{ "translate-y": W() }],
			"translate-z": [{ "translate-z": W() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				ff,
				$,
				Q
			] }],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": I() }],
			"scrollbar-track-color": [{ "scrollbar-track": I() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				Z,
				Af,
				Cf,
				wf
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region lib/utils.ts
function Jf(...e) {
	return qf(T(e));
}
//#endregion
//#region components/ui/button.tsx
var Yf = O("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
			outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2 has-[>svg]:px-3",
			xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
			lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
			icon: "size-9",
			"icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Xf({ className: e, variant: t = "default", size: n = "default", asChild: r = !1, ...i }) {
	return /* @__PURE__ */ (0, W.jsx)(r ? ud : "button", {
		"data-slot": "button",
		"data-variant": t,
		"data-size": n,
		className: Jf(Yf({
			variant: t,
			size: n,
			className: e
		})),
		...i
	});
}
//#endregion
//#region components/ui/badge.tsx
var Zf = O("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
		secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
		destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
		outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
		ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
		link: "text-primary underline-offset-4 [a&]:hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function Qf({ className: e, variant: t = "default", asChild: n = !1, ...r }) {
	return /* @__PURE__ */ (0, W.jsx)(n ? ud : "span", {
		"data-slot": "badge",
		"data-variant": t,
		className: Jf(Zf({ variant: t }), e),
		...r
	});
}
//#endregion
//#region components/ui/input.tsx
function $f({ className: e, type: t, ...n }) {
	return /* @__PURE__ */ (0, W.jsx)("input", {
		type: t,
		"data-slot": "input",
		className: Jf("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40", e),
		...n
	});
}
//#endregion
//#region components/ui/textarea.tsx
function ep({ className: e, ...t }) {
	return /* @__PURE__ */ (0, W.jsx)("textarea", {
		"data-slot": "textarea",
		className: Jf("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40", e),
		...t
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var tp = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), np = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), rp = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), ip = (e) => {
	let t = rp(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, ap = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, op = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, sp = (0, b.createContext)({}), cp = () => (0, b.useContext)(sp), lp = (0, b.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => {
	let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: f = "currentColor", className: p = "" } = cp() ?? {}, m = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u;
	return (0, b.createElement)("svg", {
		ref: c,
		...ap,
		width: t ?? l ?? ap.width,
		height: t ?? l ?? ap.height,
		stroke: e ?? f,
		strokeWidth: m,
		className: tp("lucide", p, i),
		...!a && !op(s) && { "aria-hidden": "true" },
		...s
	}, [...o.map(([e, t]) => (0, b.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]);
}), up = (e, t) => {
	let n = (0, b.forwardRef)(({ className: n, ...r }, i) => (0, b.createElement)(lp, {
		ref: i,
		iconNode: t,
		className: tp(`lucide-${np(ip(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = ip(e), n;
}, dp = up("chart-no-axes-combined", [
	["path", {
		d: "M12 16v5",
		key: "zza2cw"
	}],
	["path", {
		d: "M16 14.639V21",
		key: "1s85h0"
	}],
	["path", {
		d: "M20 10.656V21",
		key: "q45596"
	}],
	["path", {
		d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",
		key: "1fw8x9"
	}],
	["path", {
		d: "M4 18.463V21",
		key: "1otddq"
	}],
	["path", {
		d: "M8 14.656V21",
		key: "1t2idw"
	}]
]), fp = up("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), pp = up("clipboard-check", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "m9 14 2 2 4-4",
		key: "df797q"
	}]
]), mp = up("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
//#endregion
//#region components/ui/dialog.tsx
function hp({ ...e }) {
	return /* @__PURE__ */ (0, W.jsx)(xi, {
		"data-slot": "dialog",
		...e
	});
}
function gp({ ...e }) {
	return /* @__PURE__ */ (0, W.jsx)(Ti, {
		"data-slot": "dialog-portal",
		...e
	});
}
function _p({ className: e, ...t }) {
	return /* @__PURE__ */ (0, W.jsx)(Di, {
		"data-slot": "dialog-overlay",
		className: Jf("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", e),
		...t
	});
}
function vp({ className: e, children: t, showCloseButton: n = !0, ...r }) {
	return /* @__PURE__ */ (0, W.jsxs)(gp, {
		"data-slot": "dialog-portal",
		children: [/* @__PURE__ */ (0, W.jsx)(_p, {}), /* @__PURE__ */ (0, W.jsxs)(ji, {
			"data-slot": "dialog-content",
			className: Jf("fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg", e),
			...r,
			children: [t, n && /* @__PURE__ */ (0, W.jsxs)(Bi, {
				"data-slot": "dialog-close",
				className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				children: [/* @__PURE__ */ (0, W.jsx)(mp, {}), /* @__PURE__ */ (0, W.jsx)("span", {
					className: "sr-only",
					children: "Close"
				})]
			})]
		})]
	});
}
function yp({ className: e, ...t }) {
	return /* @__PURE__ */ (0, W.jsx)(Ii, {
		"data-slot": "dialog-title",
		className: Jf("text-lg leading-none font-semibold", e),
		...t
	});
}
function bp({ className: e, ...t }) {
	return /* @__PURE__ */ (0, W.jsx)(Ri, {
		"data-slot": "dialog-description",
		className: Jf("text-sm text-muted-foreground", e),
		...t
	});
}
//#endregion
//#region components/ui/dropdown-menu.tsx
function xp({ ...e }) {
	return /* @__PURE__ */ (0, W.jsx)(ru, {
		"data-slot": "dropdown-menu",
		...e
	});
}
function Sp({ ...e }) {
	return /* @__PURE__ */ (0, W.jsx)(iu, {
		"data-slot": "dropdown-menu-trigger",
		...e
	});
}
function Cp({ className: e, sideOffset: t = 4, ...n }) {
	return /* @__PURE__ */ (0, W.jsx)(au, { children: /* @__PURE__ */ (0, W.jsx)(ou, {
		"data-slot": "dropdown-menu-content",
		sideOffset: t,
		className: Jf("z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", e),
		...n
	}) });
}
function wp({ className: e, inset: t, variant: n = "default", ...r }) {
	return /* @__PURE__ */ (0, W.jsx)(cu, {
		"data-slot": "dropdown-menu-item",
		"data-inset": t,
		"data-variant": n,
		className: Jf("relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!", e),
		...r
	});
}
function Tp({ className: e, inset: t, ...n }) {
	return /* @__PURE__ */ (0, W.jsx)(su, {
		"data-slot": "dropdown-menu-label",
		"data-inset": t,
		className: Jf("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", e),
		...n
	});
}
function Ep({ className: e, ...t }) {
	return /* @__PURE__ */ (0, W.jsx)(lu, {
		"data-slot": "dropdown-menu-separator",
		className: Jf("-mx-1 my-1 h-px bg-border", e),
		...t
	});
}
//#endregion
//#region ui-system/runtime.tsx
var Dp = (e) => e.replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), Op = (e) => {
	let t = document.createElement("template");
	return t.innerHTML = e, t;
}, kp = Op((0, C.renderToStaticMarkup)(/* @__PURE__ */ (0, W.jsx)($f, {}))).content.querySelector("input").className, Ap = Op((0, C.renderToStaticMarkup)(/* @__PURE__ */ (0, W.jsx)(ep, {}))).content.querySelector("textarea").className;
function jp(e, t) {
	let n = Op(e).content.querySelector("button");
	return n ? (0, C.renderToStaticMarkup)(/* @__PURE__ */ (0, W.jsx)(Xf, {
		variant: t ? "default" : "outline",
		className: "crm-button " + (n.className || ""),
		dangerouslySetInnerHTML: { __html: n.innerHTML }
	})).replace("<button ", "<button onclick=\"" + Dp(n.getAttribute("onclick") || "") + "\" ") : e;
}
function Mp(e) {
	let t = Op(e).content.querySelector("span");
	return t ? (0, C.renderToStaticMarkup)(/* @__PURE__ */ (0, W.jsx)(Qf, {
		variant: "outline",
		className: t.className,
		dangerouslySetInnerHTML: { __html: t.innerHTML }
	})) : e;
}
function Np(e) {
	let t = Op(e);
	for (let e of t.content.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]),textarea")) e.classList.add(...(e.tagName === "TEXTAREA" ? Ap : kp).split(" ")), e.setAttribute("data-slot", e.tagName === "TEXTAREA" ? "textarea" : "input");
	return t.innerHTML;
}
var Pp = /* @__PURE__ */ new Map(), Fp = /* @__PURE__ */ new Map(), Ip = /* @__PURE__ */ new WeakMap(), Lp = 0, Rp = !1;
function zp(e) {
	return Ip.has(e) || Ip.set(e, ++Lp), Ip.get(e);
}
function Bp(e) {
	return e.getAttribute("aria-label") || (e.labels?.[0])?.childNodes[0]?.textContent?.trim() || e.name || "Pilih opsi";
}
var Vp = (e) => e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("id").trim();
function Hp({ native: e }) {
	let [t, n] = (0, b.useState)(!1), [r, i] = (0, b.useState)(""), [a, o] = (0, b.useState)(-1), [s, c] = (0, b.useState)(""), l = (0, b.useRef)(null), u = (0, b.useRef)(null), d = (0, b.useRef)(null), f = (0, b.useId)(), p = Bp(e), m = e.closest(".crm-dialog-content"), h = Pp.get(e)?.focus, g = Array.from(e.options).map((e, t) => ({
		option: e,
		index: t,
		group: e.parentElement?.tagName === "OPTGROUP" ? e.parentElement : null
	})).filter(({ option: e, group: t }) => !e.hidden && !t?.hidden), _ = g.filter(({ option: e, group: t }) => Vp((e.textContent || "") + " " + (t?.label || "")).includes(Vp(r))), v = (e) => e.option.disabled || !!e.group?.disabled, y = (e) => {
		n(e), i(""), o(-1);
	}, x = (t) => {
		let n = g.find((e) => e.index === t);
		if (!n || v(n) || e.disabled) return;
		let r = e.selectedIndex !== t;
		e.selectedIndex = t, e.validity.valid && c(""), y(!1), r && (e.dispatchEvent(new Event("input", { bubbles: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0 }))), tm();
	};
	return (0, b.useLayoutEffect)(() => {
		e.focus = (e) => l.current?.focus(e);
		let t = (t) => {
			t.preventDefault(), c(e.validationMessage || "Pilih salah satu opsi."), l.current?.focus();
		};
		return e.addEventListener("invalid", t), () => {
			h && (e.focus = h), e.removeEventListener("invalid", t);
		};
	}, [e]), (0, b.useLayoutEffect)(() => {
		a >= 0 && d.current?.querySelector("[data-index=\"" + a + "\"]")?.scrollIntoView({ block: "nearest" });
	}, [a]), /* @__PURE__ */ (0, W.jsxs)(W.Fragment, { children: [/* @__PURE__ */ (0, W.jsxs)(Qu, {
		open: t,
		onOpenChange: y,
		modal: !1,
		children: [/* @__PURE__ */ (0, W.jsx)($u, {
			asChild: !0,
			children: /* @__PURE__ */ (0, W.jsxs)("button", {
				type: "button",
				ref: l,
				disabled: e.disabled,
				className: "crm-select-trigger crm-search-trigger",
				role: "combobox",
				"aria-expanded": t,
				"aria-haspopup": "listbox",
				"aria-controls": f + "-list",
				"aria-label": p,
				"aria-required": e.required || void 0,
				"aria-invalid": !!s || e.getAttribute("aria-invalid") === "true" || void 0,
				"aria-describedby": s ? f + "-error" : e.getAttribute("aria-describedby") || void 0,
				children: [/* @__PURE__ */ (0, W.jsx)("span", { children: e.selectedOptions[0]?.textContent || "Pilih…" }), /* @__PURE__ */ (0, W.jsx)(fp, {
					size: 16,
					"aria-hidden": "true"
				})]
			})
		}), /* @__PURE__ */ (0, W.jsx)(ed, {
			container: m || void 0,
			children: /* @__PURE__ */ (0, W.jsxs)(td, {
				align: "start",
				sideOffset: 5,
				collisionPadding: 10,
				collisionBoundary: m || void 0,
				className: "crm-search-content",
				"data-ui-portal": "true",
				onOpenAutoFocus: (e) => {
					e.preventDefault(), u.current?.focus();
				},
				onCloseAutoFocus: (e) => {
					e.preventDefault(), l.current?.focus({ preventScroll: !0 });
				},
				onEscapeKeyDown: (e) => {
					e.preventDefault(), e.stopPropagation(), y(!1);
				},
				children: [
					/* @__PURE__ */ (0, W.jsx)("div", {
						className: "crm-select-search",
						children: /* @__PURE__ */ (0, W.jsx)("input", {
							ref: u,
							type: "search",
							autoComplete: "off",
							"aria-label": "Cari " + p,
							placeholder: "Cari " + p.toLocaleLowerCase("id") + "…",
							value: r,
							onChange: (e) => {
								i(e.target.value), o(-1);
							},
							onKeyDown: (e) => {
								if (e.key === "ArrowDown" || e.key === "ArrowUp") {
									e.preventDefault();
									let t = _.filter((e) => !v(e));
									if (!t.length) return;
									let n = t.findIndex((e) => e.index === a);
									o(t[e.key === "ArrowDown" ? (n + 1) % t.length : n <= 0 ? t.length - 1 : n - 1].index);
								} else if (e.key === "Enter") {
									e.preventDefault();
									let t = _.find((e) => e.index === a) || _.find((e) => !v(e));
									t && x(t.index);
								} else e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), y(!1)) : e.key === "Tab" && y(!1);
							},
							role: "combobox",
							"aria-expanded": !0,
							"aria-controls": f + "-list",
							"aria-activedescendant": a >= 0 ? f + "-option-" + a : void 0
						})
					}),
					/* @__PURE__ */ (0, W.jsx)("div", {
						ref: d,
						id: f + "-list",
						role: "listbox",
						"aria-label": p,
						className: "crm-search-options",
						children: _.length ? _.map((t) => /* @__PURE__ */ (0, W.jsxs)("div", {
							id: f + "-option-" + t.index,
							role: "option",
							"aria-selected": e.selectedIndex === t.index,
							"aria-disabled": v(t) || void 0,
							"data-index": t.index,
							className: "crm-search-option" + (a === t.index ? " highlighted" : ""),
							onPointerMove: () => {
								v(t) || o(t.index);
							},
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => x(t.index),
							children: [/* @__PURE__ */ (0, W.jsxs)("span", { children: [t.option.textContent || "Pilih…", t.group && /* @__PURE__ */ (0, W.jsx)("small", { children: t.group.label })] }), e.selectedIndex === t.index && /* @__PURE__ */ (0, W.jsx)("span", {
								"aria-hidden": "true",
								className: "crm-search-check",
								children: "✓"
							})]
						}, t.index)) : /* @__PURE__ */ (0, W.jsx)("div", {
							className: "crm-search-empty",
							role: "status",
							children: "Tidak ada pilihan yang sesuai. Coba kata lain."
						})
					}),
					/* @__PURE__ */ (0, W.jsxs)("div", {
						className: "crm-search-count",
						role: "status",
						"aria-live": "polite",
						children: [
							_.length,
							" dari ",
							g.length,
							" pilihan"
						]
					})
				]
			})
		})]
	}), s && /* @__PURE__ */ (0, W.jsx)("small", {
		id: f + "-error",
		className: "crm-search-error",
		role: "alert",
		children: s
	})] });
}
function Up(e) {
	return Array.from(e.querySelectorAll("button")).filter((e) => !e.closest("[data-ui-island]") && !e.hidden && e.style.display !== "none");
}
function Wp({ native: e }) {
	let t = e.querySelector("summary")?.textContent?.trim() || "Tindakan lainnya";
	return /* @__PURE__ */ (0, W.jsxs)(xp, {
		modal: !1,
		children: [/* @__PURE__ */ (0, W.jsx)(Sp, {
			asChild: !0,
			children: /* @__PURE__ */ (0, W.jsxs)(Xf, {
				variant: "outline",
				className: "crm-menu-trigger",
				children: [t, /* @__PURE__ */ (0, W.jsx)(fp, { size: 16 })]
			})
		}), /* @__PURE__ */ (0, W.jsxs)(Cp, {
			align: "end",
			sideOffset: 6,
			className: "crm-menu-content",
			"data-ui-portal": "true",
			children: [
				/* @__PURE__ */ (0, W.jsx)(Tp, { children: t }),
				/* @__PURE__ */ (0, W.jsx)(Ep, {}),
				Up(e).map((e) => /* @__PURE__ */ (0, W.jsx)(wp, {
					disabled: e.disabled,
					className: e.classList.contains("ao-danger-action") ? "crm-menu-danger" : "",
					onSelect: () => e.click(),
					children: e.textContent
				}, zp(e)))
			]
		})]
	});
}
var Gp = document.querySelector("#modal"), Kp = null, qp = null, Jp = "Detail", Yp = null, Xp = null;
function Zp() {
	if (!Gp) return;
	let e = new Event("cancel", { cancelable: !0 });
	Gp.dispatchEvent(e) && Gp.close();
}
function Qp() {
	let [e, t] = (0, b.useState)(!1), [n, r] = (0, b.useState)("Detail");
	Kp = t, Yp = r;
	let i = (0, b.useRef)(null), a = (0, b.useCallback)((e) => {
		i.current = e, e && Gp && (e.append(Gp), Gp.setAttribute("open", ""), Gp.setAttribute("role", "presentation"), queueMicrotask(() => Gp.querySelector("input:not([type=hidden]):not([disabled]),select:not([disabled]),textarea:not([disabled]),.modalhead button")?.focus()));
	}, []);
	return (0, b.useLayoutEffect)(() => {
		if (e && i.current && Gp) {
			i.current.append(Gp), Gp.setAttribute("open", ""), Gp.setAttribute("role", "presentation");
			let e = Gp.querySelector("input:not([type=hidden]):not([disabled]),select:not([disabled]),textarea:not([disabled]),.modalhead button");
			queueMicrotask(() => e?.focus());
		}
		return () => {
			Gp && qp && (qp.append(Gp), Gp.removeAttribute("open"));
		};
	}, [e]), /* @__PURE__ */ (0, W.jsx)(hp, {
		open: e,
		onOpenChange: (e) => {
			e || Zp();
		},
		children: /* @__PURE__ */ (0, W.jsxs)(vp, {
			className: "crm-dialog-content",
			showCloseButton: !1,
			onEscapeKeyDown: (e) => {
				e.preventDefault(), Zp();
			},
			onInteractOutside: (e) => e.preventDefault(),
			onCloseAutoFocus: (e) => {
				e.preventDefault(), Xp?.isConnected && Xp.focus({ preventScroll: !0 });
			},
			children: [
				/* @__PURE__ */ (0, W.jsx)(yp, {
					className: "sr-only",
					children: n
				}),
				/* @__PURE__ */ (0, W.jsx)(bp, {
					className: "sr-only",
					children: "Formulir CRM BPD Bali. Field wajib dan pesan kesalahan ditampilkan pada formulir."
				}),
				/* @__PURE__ */ (0, W.jsx)("div", {
					ref: a,
					className: "crm-dialog-holder"
				})
			]
		})
	});
}
function $p() {
	if (!Gp) return;
	qp = document.createElement("div"), qp.dataset.uiDialogParking = "true", document.body.append(qp), qp.append(Gp);
	let e = document.createElement("div");
	e.dataset.uiIsland = "dialog", document.body.append(e);
	let t = (0, S.createRoot)(e);
	(0, x.flushSync)(() => t.render(/* @__PURE__ */ (0, W.jsx)(Qp, {}))), Gp.showModal = () => {
		Xp = document.activeElement instanceof HTMLElement ? document.activeElement : null, Jp = Gp.querySelector("h2")?.textContent || "Detail", Yp?.(Jp), Gp.setAttribute("open", ""), (0, x.flushSync)(() => Kp?.(!0)), tm();
	}, Gp.close = (e) => {
		Gp.returnValue = e || "", Gp.removeAttribute("open"), (0, x.flushSync)(() => Kp?.(!1)), Gp.dispatchEvent(new Event("close"));
	}, new MutationObserver(() => {
		let e = Gp.querySelector("h2")?.textContent || "Detail";
		e !== Jp && (Jp = e, Yp?.(e));
	}).observe(Gp, {
		childList: !0,
		subtree: !0
	});
}
function em() {
	Rp = !1;
	for (let [e, t] of Pp) (!e.isConnected || !t.host.isConnected) && (t.root.unmount(), t.host.remove(), e.focus = t.focus, e.classList.remove("crm-native-select"), e.removeAttribute("aria-hidden"), e.removeAttribute("tabindex"), Pp.delete(e));
	for (let [e, t] of Fp) (!e.isConnected || !t.host.isConnected) && (t.root.unmount(), Fp.delete(e));
	for (let e of document.querySelectorAll("#app select,#form select")) {
		if (e.multiple || e.size > 1 || e.closest("[data-ui-island]")) continue;
		let t = Pp.get(e);
		if (!t) {
			let n = document.createElement("span");
			n.dataset.uiIsland = "select", n.className = "crm-select-host", e.after(n), t = {
				host: n,
				root: (0, S.createRoot)(n),
				key: "",
				focus: e.focus
			}, Pp.set(e, t), e.classList.add("crm-native-select"), e.setAttribute("aria-hidden", "true"), e.tabIndex = -1;
		}
		let n = JSON.stringify([
			e.selectedIndex,
			e.disabled,
			e.required,
			e.getAttribute("aria-invalid"),
			e.getAttribute("aria-describedby"),
			Bp(e),
			Array.from(e.options).map((e) => [
				e.textContent,
				e.value,
				e.disabled
			])
		]);
		n !== t.key && (t.key = n, t.root.render(/* @__PURE__ */ (0, W.jsx)(Hp, { native: e })));
	}
	for (let e of document.querySelectorAll(".ao-more-actions,.mobile-header-options")) {
		let t = Fp.get(e);
		if (!t) {
			let n = document.createElement("span");
			n.dataset.uiIsland = "menu", n.className = "crm-menu-host", e.before(n), t = {
				host: n,
				root: (0, S.createRoot)(n),
				key: ""
			}, Fp.set(e, t), e.classList.add("crm-legacy-menu");
		}
		let n = JSON.stringify([e.querySelector("summary")?.textContent, Up(e).map((e) => [
			zp(e),
			e.textContent,
			e.disabled
		])]);
		n !== t.key && (t.key = n, t.root.render(/* @__PURE__ */ (0, W.jsx)(Wp, { native: e })));
	}
	for (let e of document.querySelectorAll("#app button,#form button,main>header button")) e.closest("[data-ui-island],[data-ui-portal]") || e.hasAttribute("data-slot") || e.classList.add("crm-control");
	for (let e of document.querySelectorAll("#app input:not([type=hidden]):not([type=checkbox]):not([type=radio]),#form input:not([type=hidden]):not([type=checkbox]):not([type=radio]),#form textarea")) e.classList.add("crm-field");
	for (let [e, t] of [["Target & Kinerja", dp], ["Kesiapan POC", pp]]) {
		let n = Array.from(document.querySelectorAll("body[data-mode=cms] #nav button")).find((t) => t.textContent?.trim() === e);
		n && !n.querySelector("svg") && (n.insertAdjacentHTML("afterbegin", (0, C.renderToStaticMarkup)(/* @__PURE__ */ (0, W.jsx)(t, {
			width: 18,
			height: 18,
			"aria-hidden": "true"
		}))), n.classList.add("crm-nav-with-icon"));
	}
}
function tm() {
	Rp || (Rp = !0, queueMicrotask(em));
}
window.BPDDesignRuntime = {
	buttonMarkup: jp,
	badgeMarkup: Mp,
	fieldMarkup: Np,
	refresh: tm,
	version: "20261130-searchable-selects"
}, $p(), new MutationObserver((e) => {
	e.some((e) => !(e.target instanceof Element) || !e.target.closest("[data-ui-island],[data-ui-portal]")) && tm();
}).observe(document.body, {
	childList: !0,
	subtree: !0,
	attributes: !0,
	attributeFilter: [
		"disabled",
		"required",
		"selected",
		"aria-invalid",
		"aria-describedby",
		"aria-label"
	]
}), document.addEventListener("change", tm, !0), document.addEventListener("input", tm, !0), window.dispatchEvent(new CustomEvent("bpd-design-ready")), tm();
//#endregion
