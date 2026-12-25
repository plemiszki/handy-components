import D from "styled-jsx/style.js";
import k, { Component as ie, useEffect as ae, useState as i } from "react";
import a from "react-modal";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { camelCase as l, noCase as u, snakeCase as d } from "change-case";
import { titleCase as f } from "title-case";
import p from "lodash/get.js";
import m from "lodash/set.js";
import { Tooltip as h } from "react-tooltip";
import g from "lodash/orderBy.js";
// src/containers/modules/common.jsx
var _ = {
	changeState(e, t) {
		this.setState({ [e]: t });
	},
	changeStateToTarget(e, t) {
		this.setState({ [e]: t.target.value });
	},
	checkForMessage() {
		let e = localStorage.getItem("message");
		e && this.setState({
			message: e,
			messageColor: localStorage.getItem("message-color")
		}, () => {
			localStorage.removeItem("message"), localStorage.removeItem("message-color");
		});
	},
	closeModals() {
		let e = Object.keys(this.state).filter((e) => e.slice(-9) === "ModalOpen"), t = {};
		e.forEach((e) => {
			t[e] = !1;
		}), this.setState(t);
	},
	deleteModalStyles() {
		return {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#FFFFFF",
				margin: "auto",
				maxWidth: 540,
				height: 207,
				border: "solid 1px red",
				borderRadius: "6px",
				textAlign: "center",
				color: "#5F5F5F",
				paddingTop: "36px"
			}
		};
	},
	firstElementPropertyOrBlank(e, t) {
		return e && e.length > 0 ? e[0][t] : "";
	},
	jobModalStyles() {
		return {
			overlay: {
				background: "rgba(0, 0, 0, 0.50)",
				zIndex: 5
			},
			content: {
				background: "white",
				margin: "auto",
				maxWidth: 540,
				height: 217,
				border: "solid 1px black",
				borderRadius: "6px",
				textAlign: "center",
				color: "black",
				fontSize: 18,
				fontWeight: "bold",
				paddingTop: 130,
				lineHeight: "30px"
			}
		};
	},
	jobErrorsModalStyles() {
		return {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#FFFFFF",
				margin: "auto",
				maxWidth: 800,
				height: 550,
				border: "solid 1px #5F5F5F",
				borderRadius: "6px",
				textAlign: "center",
				color: "#5F5F5F",
				padding: 20
			}
		};
	},
	jobSuccessModalStyles() {
		return {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#FFFFFF",
				margin: "auto",
				maxWidth: 540,
				height: 140,
				border: "solid 1px #5F5F5F",
				borderRadius: "6px",
				textAlign: "center",
				color: "#5F5F5F",
				padding: 20
			}
		};
	},
	messageModalStyles() {
		return {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#FFFFFF",
				margin: "auto",
				maxWidth: 540,
				height: 207,
				border: "solid 1px black",
				borderRadius: "6px",
				textAlign: "center",
				color: "#5F5F5F",
				paddingTop: "36px"
			}
		};
	},
	newEntityModalStyles(e, t) {
		let n;
		return n = t ? 121 + t * 119.33 : e.height || 240, {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "white",
				padding: 0,
				margin: "auto",
				maxWidth: e.width || 1e3,
				height: n
			}
		};
	},
	renderDisabledButtonClass: function(e) {
		return e ? " disabled" : "";
	},
	renderInactiveButtonClass: function(e) {
		return e ? " inactive" : "";
	},
	renderGrayedOut: function(e, t, n, r) {
		var i = {
			position: "absolute",
			backgroundColor: "gray",
			opacity: .1,
			width: "100%",
			height: "100%",
			borderRadius: r || 0,
			top: 0,
			left: 0
		};
		if (e) return k.createElement("div", {
			className: "grayed-out",
			style: i
		});
	},
	renderJobModal: function(e, t = {}) {
		if (e) {
			let t = e.status === "failed" || e.status === "success" && e.metadata.useErrorsModalOnSuccess, n = e.status === "success" && e.metadata.showSuccessMessageModal;
			return t ? /* @__PURE__ */ c(a, {
				isOpen: this.state.jobModalOpen,
				onRequestClose: _.closeModals.bind(this),
				contentLabel: "Modal",
				style: _.jobErrorsModalStyles(),
				children: [/* @__PURE__ */ c("div", {
					className: "jsx-208735771 errors-modal",
					children: [/* @__PURE__ */ s("h1", {
						className: "jsx-208735771",
						children: this.state.job.firstLine
					}), this.state.job.errorsText.split("\n").map((e, t) => {
						var n = "";
						return e.substr(e.length - 3) === " :)" && (n = " green", e = e.substr(0, e.length - 3)), /* @__PURE__ */ s("div", {
							className: `jsx-208735771 error${n}`,
							children: e
						}, t);
					})]
				}), /* @__PURE__ */ s(D, {
					id: "208735771",
					children: [
						"h1.jsx-208735771{color:#2c2f33;font-family:\"TeachableSans-SemiBold\";font-size:20px;line-height:27px;max-width:350px;margin:auto;margin-bottom:10px;}",
						".error.jsx-208735771{font-size:14px;line-height:22px;background:pink;border:solid 1px red;border-radius:5px;padding:3px;margin-bottom:5px;color:black;}",
						".error.green.jsx-208735771{background:lightgreen;border:solid 1px green;}"
					]
				})]
			}) : n ? /* @__PURE__ */ c(a, {
				isOpen: this.state.jobModalOpen,
				contentLabel: "Modal",
				style: _.jobSuccessModalStyles(),
				children: [/* @__PURE__ */ c("div", {
					className: "jsx-2014585927",
					children: [/* @__PURE__ */ s("h1", {
						className: "jsx-2014585927",
						children: this.state.job.firstLine
					}), /* @__PURE__ */ s("a", {
						onClick: _.closeModals.bind(this),
						className: "jsx-2014585927",
						children: "OK"
					})]
				}), /* @__PURE__ */ s(D, {
					id: "2014585927",
					children: [
						"h1.jsx-2014585927{color:#2c2f33;font-family:\"TeachableSans-SemiBold\";font-size:20px;line-height:27px;max-width:none;margin:auto;margin-bottom:20px;}",
						"a.jsx-2014585927{display:inline-block;text-align:center;font-size:12px;border-radius:100px;font-family:\"TeachableSans-Bold\";padding:15px 40px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;color:white;background-color:var(--button-color);cursor:pointer;}",
						"a.jsx-2014585927:hover{background-color:var(--highlight-color);}"
					]
				})]
			}) : /* @__PURE__ */ s(a, {
				isOpen: this.state.jobModalOpen,
				contentLabel: "Modal",
				style: _.jobModalStyles(),
				children: /* @__PURE__ */ c("div", {
					className: "jobs-modal",
					children: [
						_.renderSpinner(!0, { styles: { top: "calc(35% - 45px)" } }),
						/* @__PURE__ */ s("div", {
							className: "first-line",
							children: e.firstLine
						}),
						/* @__PURE__ */ c("div", {
							className: "second-line" + (e.secondLine ? "" : " hidden"),
							children: [
								"(",
								e.currentValue || 0,
								" of ",
								e.totalValue || 0,
								")"
							]
						})
					]
				})
			});
		}
	},
	renderSpinner: (e, t = {}) => {
		let { spinnerSize: n = 90, styles: r = {} } = t, i = Object.assign({
			width: n,
			height: n,
			left: "calc(50% - " + n / 2 + "px)",
			top: "calc(50% - " + n / 2 + "px)"
		}, r);
		if (e) return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
			style: i,
			className: "jsx-2531000965 spinner"
		}), /* @__PURE__ */ s(D, {
			id: "2531000965",
			children: [".jsx-2531000965{position:absolute;background-position:center;opacity:0.75;}"]
		})] });
	},
	renderSwitchComponent(e = {}) {
		let { height: t = 34, width: n = 60, circleSize: r = 26, color: i, inputClassName: a = null } = e, l = n - r - 8;
		return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("label", {
			className: D.dynamic([["1660798313", [
				n,
				t,
				i ? `#${i}` : "var(--button-color)",
				l,
				l,
				l,
				r,
				r
			]]]),
			children: [/* @__PURE__ */ s("input", {
				type: "checkbox",
				onChange: e.onChange,
				checked: e.checked,
				"data-entity": e.entity,
				"data-field": e.property,
				disabled: e.readOnly,
				className: D.dynamic([["1660798313", [
					n,
					t,
					i ? `#${i}` : "var(--button-color)",
					l,
					l,
					l,
					r,
					r
				]]]) + " " + (a || "")
			}), /* @__PURE__ */ s("div", {
				"data-test": e.testLabel,
				className: D.dynamic([["1660798313", [
					n,
					t,
					i ? `#${i}` : "var(--button-color)",
					l,
					l,
					l,
					r,
					r
				]]]) + " oval"
			})]
		}), /* @__PURE__ */ s(D, {
			id: "1660798313",
			dynamic: [
				n,
				t,
				i ? `#${i}` : "var(--button-color)",
				l,
				l,
				l,
				r,
				r
			],
			children: [
				`label.__jsx-style-dynamic-selector{position:relative;display:inline-block;vertical-align:middle;width:${n}px;height:${t}px;}`,
				"input.__jsx-style-dynamic-selector{display:none !important;}",
				`input.__jsx-style-dynamic-selector:checked+div.oval.__jsx-style-dynamic-selector{background-color:${i ? `#${i}` : "var(--button-color)"};}`,
				`input.__jsx-style-dynamic-selector:checked+div.oval.__jsx-style-dynamic-selector:before{-webkit-transform:translateX(${l}px);-ms-transform:translateX(${l}px);-webkit-transform:translateX(${l}px);-ms-transform:translateX(${l}px);transform:translateX(${l}px);}`,
				"div.oval.__jsx-style-dynamic-selector{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:gray;-webkit-transition:0.4s;-webkit-transition:0.4s;transition:0.4s;border-radius:34px;}",
				`div.oval.__jsx-style-dynamic-selector:before{position:absolute;content:"";height:${r}px;width:${r}px;left:4px;bottom:4px;background-color:white;-webkit-transition:0.4s;-webkit-transition:0.4s;transition:0.4s;border-radius:50%;}`
			]
		})] });
	},
	searchModalStyles(e, t) {
		let n;
		return n = t ? 152 + t * 119 : e.height || 240, {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "white",
				padding: 0,
				margin: "auto",
				maxWidth: e.width || 1e3,
				height: n
			}
		};
	},
	selectModalStyles: function() {
		return {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#FFFFFF",
				margin: "auto",
				maxWidth: 540,
				height: "90%",
				border: "solid 1px #5F5F5F",
				borderRadius: "6px",
				textAlign: "center",
				color: "#5F5F5F"
			}
		};
	},
	updateJobModal: function(e) {
		e ||= {};
		let { job: t, processedFinishedJob: n } = this.state;
		if (t) {
			if (t.status === "running" && !this.state.updateJobInterval) {
				let n = window.setInterval(() => {
					fetch(`/api/jobs/${t.id}`).then((e) => e.ok ? e.json() : null).catch(() => null).then((t) => {
						if (!t) return;
						let { job: n } = t;
						n.status == "running" ? this.setState({
							processedFinishedJob: !1,
							job: n
						}) : (clearInterval(this.state.updateJobInterval), _.finishJob.call(this, Object.assign(e, { job: n })));
					});
				}, 1500);
				this.setState({ updateJobInterval: n });
			} else t.status !== "success" && t.status !== "failed" || n || _.finishJob.call(this, Object.assign(e, { job: t }));
		}
	},
	finishJob: function(e) {
		let { job: t, successCallback: n, failureCallback: r, ensureCallback: i } = e, a = {
			processedFinishedJob: !0,
			updateJobInterval: null,
			job: t
		};
		if (t.status === "success" && (t.metadata ? !t.metadata.useErrorsModalOnSuccess && !t.metadata.showSuccessMessageModal && (a.jobModalOpen = !1) : a.jobModalOpen = !1), t.metadata && t.metadata.updateEntity) {
			if (t.metadata.entityName) {
				let e = Object.assign(this.state[t.metadata.entityName], t.metadata.updateEntity), n = Object.assign(this.state[`${t.metadata.entityName}Saved`], t.metadata.updateEntity);
				a[t.metadata.entityName] = e, a[`${t.metadata.entityName}Saved`] = n;
			} else throw "entityName key missing in job metadata";
		}
		this.setState(a), t.status === "success" && (t.metadata.url ? window.location.href = t.metadata.url : n && n.call(this, t)), t.status === "failed" && r && r.call(this, t), i && i.call(this, t);
	}
}, 
// src/containers/modules/index.js
v = {
	clickNew() {
		this.setState({ newEntityModalOpen: !0 });
	},
	filterSearchText(e) {
		let { entities: t, property: n, text: r } = e;
		if (r !== "") {
			let e = new RegExp(r, "i");
			return t.filter((t) => e.test(t[n]));
		}
		return t;
	},
	sortClass(e, t) {
		return t.name === e ? "sort-header-active" : "sort-header-inactive";
	},
	sortDirection(e) {
		return e && this.props.sortDesc && this.props.sortDesc[this.state.tab] && this.props.sortDesc[this.state.tab].indexOf(this.state.searchProperty) > -1 ? "desc" : "asc";
	},
	sortIndex(e) {
		let t = e[this.state.searchProperty];
		return e[`${this.state.searchProperty}Unix`] ? e[`${this.state.searchProperty}Unix`] : typeof t == "string" || t instanceof String ? t.toLowerCase() : typeof t == "boolean" ? t.toString().toLowerCase() : t;
	}
}, 
// src/containers/utils/sort.js
y = (e, t) => {
	if (e === void 0) throw `alphabetize array of objects - array is missing (alphabetizing by ${t})`;
	if (t === void 0) throw "alphabetize array of objects - property is missing";
	return e.sort(function(e, n) {
		if (e[t] === void 0 || n[t] === void 0) throw `alphabetize array of objects - ${t} property does not exist in array element`;
		return e[t].toString().toUpperCase() < n[t].toString().toUpperCase() ? -1 : +(e[t].toString().toUpperCase() > n[t].toString().toUpperCase());
	});
}, b = (e, t, n) => {
	if (!e || !t) throw "commonSort is missing proper arguments";
	var r = t[e];
	if (n && n.date) {
		let e = n.dateSortFirst || [], t = n.dateSortLast || [];
		return e.includes(r) ? /* @__PURE__ */ new Date("Jan 01 1900") : t.includes(r) ? /* @__PURE__ */ new Date("Jan 01 3000") : new Date(r);
	}
	return typeof r == "string" || r instanceof String ? r.toLowerCase() : typeof r == "boolean" ? r.toString().toLowerCase() : r;
}, x = (e, t) => {
	let n = Array.isArray(t) ? t[0] : t;
	return e.sort(function(e, r) {
		return parseInt(e[n]) < parseInt(r[n]) ? -1 : parseInt(e[n]) > parseInt(r[n]) ? 1 : Array.isArray(t) ? (n = t[1], parseInt(e[n]) < parseInt(r[n]) ? -1 : +(parseInt(e[n]) > parseInt(r[n]))) : 0;
	});
};
// src/containers/search-bar.jsx
function S(e) {
	let { margin: t = !1, onChange: n, value: r, style: i } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("input", {
		onChange: n,
		value: r,
		style: i,
		className: D.dynamic([["3419933195", [t ? "30px" : "0"]]]) + " search-box"
	}), /* @__PURE__ */ s(D, {
		id: "3419933195",
		dynamic: [t ? "30px" : "0"],
		children: [`input.search-box.__jsx-style-dynamic-selector{float:right;width:250px;font-size:12px;line-height:17px;color:#5F5F5F;padding:15px 15px 15px 50px;background-position:15px 15px;border:solid 1px #E4E9ED;border-radius:100px;margin-right:${t ? "30px" : "0"};}`]
	})] });
}
// src/containers/modal-select.jsx
var C = {
	overlay: { background: "rgba(0, 0, 0, 0.50)" },
	content: {
		background: "#FFFFFF",
		margin: "auto",
		maxWidth: 540,
		height: "90%",
		border: "solid 1px #5F5F5F",
		borderRadius: "6px",
		textAlign: "center",
		color: "#5F5F5F"
	}
};
function w(e) {
	let { func: t, noneOption: n, options: r, property: l, isOpen: u, onClose: d, zIndex: f } = e;
	if (f) {
		let { overlay: e, ...t } = C;
		e = Object.assign(e, { zIndex: f }), C = {
			overlay: e,
			...t
		};
	}
	let [p, m] = i(""), h = v.filterSearchText({
		entities: r,
		text: p,
		property: l
	});
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		isOpen: u,
		onRequestClose: d.bind(this),
		style: C,
		children: /* @__PURE__ */ c("div", {
			className: "jsx-490815006 modal-select handy-component",
			children: [/* @__PURE__ */ s(S, {
				onChange: (e) => {
					m(e.target.value);
				},
				value: p,
				style: {
					float: "none",
					width: "100%",
					marginBottom: 10
				}
			}), /* @__PURE__ */ c("ul", {
				className: "jsx-490815006",
				children: [n && /* @__PURE__ */ s("li", {
					onClick: () => {
						m(""), t(option);
					},
					"data-id": null,
					"data-type": null,
					className: "jsx-490815006",
					children: "(None)"
				}), y(h, l).map((e, n) => /* @__PURE__ */ s("li", {
					onClick: () => {
						m(""), t(e);
					},
					"data-id": e.id,
					"data-type": e.itemType,
					className: "jsx-490815006",
					children: e[l]
				}, n))]
			})]
		})
	}), /* @__PURE__ */ s(D, {
		id: "490815006",
		children: [
			"li.jsx-490815006{line-height:17px;cursor:pointer;padding:10px;border:solid 1px #5F5F5F;border-radius:6px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;margin-bottom:10px;}",
			"li.jsx-490815006:last-of-type{margin-bottom:0;}",
			"li.jsx-490815006:hover{background-color:#F5F6F7;}"
		]
	})] });
}
// src/containers/utils/convert.js
var T = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
], E = (e) => {
	if (Array.isArray(e) || [
		"string",
		"number",
		"boolean"
	].indexOf(typeof e) > -1) return e;
	let t = {};
	return Object.keys(e).forEach((n) => {
		let r = e[n];
		r && typeof r == "object" && Array.isArray(r) === !1 && (r = E(r)), t[d(n)] = r;
	}), t;
}, e = (e, t) => e.length > t ? e.slice(0, t) + "..." : e, O = (e) => {
	var t = e % 10, n = e % 100;
	return t == 1 && n != 11 ? e + "st" : t == 2 && n != 12 ? e + "nd" : t == 3 && n != 13 ? e + "rd" : e + "th";
}, t = (e, t) => t === 1 ? e : e + "s", A = (e) => e.replace("$", "").replace(",", ""), ee = (e) => e.getMonth() + 1 + "/" + e.getDate() + "/" + e.getFullYear().toString().slice(-2), j = (e) => `${T[e.getMonth()]} ${O(e.getDate())}, ${e.getFullYear()}`, te = (e) => {
	let { entity: t, jsonFields: n } = e;
	return n.forEach((e) => {
		t[e] = JSON.stringify(t[e], null, 2);
	}), t;
}, M = (e) => f(u(e)), ne = (e) => u(e).replaceAll(" ", "-"), 
// src/containers/utils/copy.js
N = (e) => {
	if (typeof e == "object") {
		if (Array.isArray(e)) {
			for (var t = e.length, n = Array(t), r = 0; r < t; r++) n[r] = N(e[r]);
			return n;
		}
		var n = {};
		for (var i in n.prototype = e.prototype, e) n[i] = N(e[i]);
		return n;
	}
	return e;
}, 
// src/containers/utils/extract.js
P = () => {
	let e = window.location.pathname.split("/");
	return [e[e.length - 1], e[e.length - 2]];
}, re = (e) => {
	for (let t = 0; t < e.array.length; t++) if (e.array[t][e.property] === e.value) return e.array[t];
}, 
// src/containers/utils/requests.js
F = ({ args: e, requiredArgs: t, prefix: n }) => {
	t.forEach((t) => {
		if (!Object.keys(e).includes(t)) throw n ? `${n} - ${t} missing` : `${t} missing`;
	});
}, n = (e, t = {}) => {
	let { method: n = "GET", data: r } = t, i = { method: n };
	if (n === "GET" && r && (e = `${e}?${new URLSearchParams(E(r))}`), n !== "GET") {
		let e = {
			"x-csrf-token": ue(),
			"Content-Type": "application/json"
		};
		i = {
			...i,
			headers: e
		}, r && (i = {
			...i,
			body: JSON.stringify(E(r))
		});
	}
	return fetch(e, i).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, r = (e = {}) => {
	let { directory: t = P()[1], id: n = P()[0] } = e;
	return fetch(`/api/${t}/${n}`).then((e) => e.json());
}, oe = (e = {}) => {
	let { directory: t = P()[0], data: n } = e, r = `/api/${t}`;
	return n && (r = `${r}?${new URLSearchParams(E(n))}`), fetch(r).then((e) => e.json());
}, se = (e = {}) => {
	let { directory: t = P()[0], entityName: n, entity: r, additionalData: i } = e;
	F({
		args: e,
		requiredArgs: [
			"entityName",
			"entity",
			"directory"
		],
		prefix: "create entity"
	});
	let a = ue(), o = { [d(n)]: E(r) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(o, { [d(e)]: E(i[e]) });
	}), fetch(`/api/${t}`, {
		method: "POST",
		headers: {
			"x-csrf-token": a,
			"Content-Type": "application/json"
		},
		body: JSON.stringify(o)
	}).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, ce = (e = {}) => {
	let { id: t = P()[0], directory: n = P()[1], entityName: r, additionalData: i, jsonFieldsToConvert: a = [] } = e, { entity: o } = e;
	if (!n) throw "update entity - missing directory";
	a && (a.forEach((e) => {
		let t = o[e];
		t = E(t), o[e] = t;
	}), o = te({
		entity: o,
		jsonFields: a
	}));
	let s = ue(), c = { [d(r)]: E(o) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(c, { [d(e)]: E(i[e]) });
	}), fetch(`/api/${n}/${t}`, {
		method: "PUT",
		headers: {
			"x-csrf-token": s,
			"Content-Type": "application/json"
		},
		body: JSON.stringify(c)
	}).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, le = (e = {}) => {
	let { id: t = P()[0], directory: n = P()[1] } = e, r = ue();
	return fetch(`/api/${n}/${t}`, {
		method: "DELETE",
		headers: {
			"x-csrf-token": r,
			"Content-Type": "application/json"
		}
	}).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, ue = () => {
	let e = document.querySelector("meta[name=\"csrf-token\"]");
	return e ? e.getAttribute("content") : null;
}, 
// src/containers/modules/details.jsx
I = {
	getErrors(e) {
		let { errorsKey: t } = e, { errors: n } = this.state, { defaultErrorsKey: r } = this.changeFieldArgs();
		if (t && Array.isArray(t)) {
			let e = n;
			return t.forEach((t) => {
				e = e[t] || {};
			}), e;
		}
		return t ? n[t] || {} : r ? n[r] || {} : n;
	},
	changeDropdownField(e) {
		let { entity: t, field: n } = e.target.dataset;
		I.changeField.call(this, {
			entity: t,
			property: n
		}, e);
	},
	changeField(e, t) {
		let { entities: n, entitiesIndex: r, entity: i, errorsProperty: a, property: o, nestedKeys: s = [] } = e, c = this.changeFieldArgs(), l = I.getErrors.call(this, e), u = t.target, d, f;
		I.removeFieldError(l, a || o), d = u.tagName === "SELECT" ? ((e) => e === "t" || e !== "f" && e)(u.value) : u.type === "checkbox" ? u.checked : u.value, i ? f = this.state[i] : n && (f = this.state[n][r]), m(f, [o].concat(s), d), c.beforeSave && c.beforeSave.call(this, f, o, d);
		let p = { justSaved: !1 };
		if (i) p[i] = f;
		else if (n) {
			let e = this.state[n];
			e[r] = f, p[n] = e;
		}
		this.setState(p, () => {
			if (c.changesFunction) {
				let e = c.changesFunction.call();
				this.setState({ changesToSave: e }), c.callback && c.callback.call(this, p);
			} else c.callback && c.callback.call(this, p);
		});
	},
	confirmDelete(e = {}) {
		let { callback: t } = e;
		this.setState({
			deleteModalOpen: !1,
			spinner: !0,
			spinner: !0
		}), le().then((e) => {
			if (t) t.call({}, e);
			else {
				let e = P()[1];
				window.location.pathname = e;
			}
		});
	},
	errorClass(e, t) {
		for (var n = 0; n < t.length; n++) if (e.indexOf(t[n]) > -1) return "error";
		return "";
	},
	hasError(e, t) {
		for (let n = 0; n < t.length; n++) if (e.indexOf(t[n]) > -1) return !0;
		return !1;
	},
	getColumnHeader(e) {
		return e.columnHeader || M(e.property);
	},
	getValue(e) {
		let { value: t, entity: n, entities: r, entitiesIndex: i, property: a, nestedKeys: o = [] } = e;
		if (t) return t || "";
		if (n) {
			let e = [n, a].concat(o);
			return p(this.state, e, "");
		}
		if (r) return this.state[r][i][a] || "";
	},
	removeFieldError(e, t) {
		delete e[t];
	},
	removeFieldErrors(e, t) {
		t.forEach((t) => {
			this.removeFieldError(e, t);
		});
	},
	renderDropDown(e) {
		let t = I.getColumnHeader(e), { errors: n } = this.state, { entity: r, property: i, errorsProperty: a, hideFieldError: l } = e, u = I.fieldHasError(n, a || i), d = I.errorText(n, a || i), f;
		if (f = e.boolean && e.readOnly ? this.state[r][i] ? "Yes" : "No" : e.boolean ? (this.state[r][i] ? "t" : "f") || "" : this.state[r][i] || "", !e.boolean) {
			if (!e.options && !e.optionsArrayName) throw `render dropdown - missing 'options' or 'optionsArrayName' argument (rendering ${e.property} field)`;
			if (!e.options && this.state[e.optionsArrayName] === void 0) throw `render dropdown - this.state.${optionsArrayName} does not exist (rendering ${e.property} field)`;
		}
		let p = e.options || this.state[e.optionsArrayName];
		return e.readOnly ? (!e.boolean && f !== "" && (f = e.optional && e.noneValue === f ? "(None)" : p.find((t) => (e.optionValueProperty ? t[e.optionValueProperty] : t.value || t.id) == f)[e.optionDisplayProperty]), I.renderField.call(this, Object.assign(e, { value: f }))) : /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
			className: `jsx-675601289 col-xs-${e.columnWidth} ${u ? "has-error" : ""} ${e.maxOptions ? `select-scroll-${e.maxOptions}` : "select-scroll-6"}`,
			children: [
				/* @__PURE__ */ s("h2", {
					className: "jsx-675601289",
					children: t
				}),
				I.renderSubheader(e),
				/* @__PURE__ */ c("select", {
					onChange: I.changeDropdownField.bind(this, e),
					value: f,
					"data-entity": e.entity,
					"data-field": e.property,
					className: "jsx-675601289",
					children: [function(e) {
						if (e.optional) return /* @__PURE__ */ s("option", {
							value: e.noneValue || "",
							children: "(None)"
						}, -1);
					}(e), function(e, t) {
						return e.boolean ? [/* @__PURE__ */ s("option", {
							value: "t",
							children: "Yes"
						}, 0), /* @__PURE__ */ s("option", {
							value: "f",
							children: "No"
						}, 1)] : y(t, e.optionSortProperty || e.optionDisplayProperty || "text").map((t, n) => /* @__PURE__ */ s("option", {
							value: t[e.optionValueProperty] || t.value || t.id,
							children: t[e.optionDisplayProperty || "text"]
						}, n));
					}(e, p)]
				}),
				l ? null : I.renderDropdownFieldError(d)
			]
		}), /* @__PURE__ */ s(D, {
			id: "675601289",
			children: [".has-error.jsx-675601289 .nice-select.jsx-675601289{border-color:red;-webkit-transition:none;transition:none;}"]
		})] });
	},
	renderDropdownFieldError(e) {
		return e ? k.createElement("div", { className: "yes-dropdown-field-error" }, e) : k.createElement("div", { className: "no-dropdown-field-error" });
	},
	renderCheckbox(e) {
		let t = I.getColumnHeader(e), { errors: n } = this.state, { property: r, errorsProperty: i } = e, a = I.errorText(n, i || r);
		return e.hidden ? /* @__PURE__ */ s("div", { className: `col-xs-${e.columnWidth}` }) : /* @__PURE__ */ c("div", {
			className: `col-xs-${e.columnWidth}`,
			children: [
				/* @__PURE__ */ s("input", {
					id: `${e.entity}-${e.property}`,
					className: "checkbox",
					type: "checkbox",
					onChange: I.changeField.bind(this, e),
					checked: this.state[e.entity][e.property] || !1,
					"data-entity": e.entity,
					"data-field": e.property
				}),
				/* @__PURE__ */ s("label", {
					className: "checkbox",
					htmlFor: `${e.entity}-${e.property}`,
					children: t
				}),
				I.renderFieldError(a, e)
			]
		});
	},
	renderSwitch(e) {
		let { entity: t, property: n, readOnly: r, columnWidth: i, center: a, style: o, hidden: l, visible: u, color: d } = e, f = I.getColumnHeader(e), p = I.getValue.call(this, e) || !1;
		return l || e.hasOwnProperty("visible") && !u ? /* @__PURE__ */ s("div", { className: `col-xs-${i}` }) : /* @__PURE__ */ c("div", {
			className: `col-xs-${i} ${a ? "text-center" : ""}`,
			style: o,
			children: [
				/* @__PURE__ */ s("h2", { children: f }),
				I.renderSubheader(e),
				_.renderSwitchComponent({
					onChange: I.changeField.bind(this, e),
					checked: p,
					entity: t,
					property: n,
					readOnly: r,
					color: d
				})
			]
		});
	},
	renderField(e) {
		let { columnOffset: t, columnWidth: n, containerClassSuffix: r, entitiesIndex: i, entity: a, errorsProperty: l, hidden: u, inputStyles: d, noneOption: f, optionDisplayProperty: p, optionsArrayName: m, placeholder: h, property: g, readOnly: v, rows: b, styles: x, type: S, visible: C } = e, T = t ? `col-xs-${n} col-xs-offset-${t}` : `col-xs-${n}`;
		if (r && (T += ` ${r}`), u || e.hasOwnProperty("visible") && !C) return /* @__PURE__ */ s("div", { className: T });
		let E = I.getErrors.call(this, e), O = I.fieldHasError(E, l || g), k = I.errorText(E, l || g), A;
		switch (S) {
			case "modal":
				if (p == null) throw `missing optionDisplayProperty (rendering ${g} field)`;
				let t = g.slice(0, -2), r = m || `${t}s`;
				if (this.state[r] === void 0) throw `this.state.${r} does not exist (rendering ${g} field)`;
				let l = this.state[a][`${t}Id`];
				return A = "", this.state[r] && l && (A = re({
					array: this.state[r],
					property: "id",
					value: +l
				})[p]), /* @__PURE__ */ c(o, { children: [
					/* @__PURE__ */ c("div", {
						className: `col-xs-${n - 1}`,
						style: x,
						children: [
							I.renderHeader(e),
							/* @__PURE__ */ s("input", {
								className: I.inputClassName(O),
								onChange: I.changeField.bind(this, e),
								value: A,
								placeholder: h,
								"data-field": g,
								readOnly: !0,
								style: d
							}),
							I.renderTagsBelowField(e, k)
						]
					}),
					v ? /* @__PURE__ */ s("div", { className: "col-xs-1" }) : /* @__PURE__ */ s("div", {
						className: "col-xs-1 select-from-modal",
						onClick: _.changeState.bind(this, `${t}sModalOpen`, !0)
					}),
					/* @__PURE__ */ s(w, {
						isOpen: this.state[`${t}sModalOpen`],
						onClose: _.closeModals.bind(this),
						options: y(this.state[r], p),
						property: p,
						func: (n) => {
							I.selectModalOption.call(this, n, t, e);
						},
						noneOption: f
					}, 3)
				] });
			case "textbox": return A = I.getValue.call(this, e), /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				style: x,
				className: `jsx-729133289 textbox-field ${T}`,
				children: [
					I.renderHeader(e),
					/* @__PURE__ */ s("textarea", {
						rows: b,
						onChange: I.changeField.bind(this, e),
						value: A,
						"data-entity": a,
						"data-field": g,
						style: d,
						readOnly: v,
						className: "jsx-729133289 " + (I.inputClassName(O) || "")
					}),
					I.renderTagsBelowField(e, k),
					I.renderCharacterCount.call(this, e)
				]
			}), /* @__PURE__ */ s(D, {
				id: "729133289",
				children: ["textarea.jsx-729133289{vertical-align:top;}", ".textbox-field.jsx-729133289{position:relative;}"]
			})] });
			case "json": return A = I.getValue.call(this, e), /* @__PURE__ */ c("div", {
				className: T,
				style: x,
				children: [
					I.renderHeader(e),
					/* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("textarea", {
						rows: b,
						onChange: I.changeField.bind(this, e),
						value: A,
						"data-entity": a,
						"data-field": g,
						"data-json": !0,
						style: d,
						className: "jsx-2417153641 " + (I.inputClassName(O) || "")
					}), /* @__PURE__ */ s(D, {
						id: "2417153641",
						children: ["textarea.jsx-2417153641{font-family:monospace;font-size:14px;}"]
					})] }),
					I.renderTagsBelowField(e, k)
				]
			});
			default: return A = I.getValue.call(this, e), /* @__PURE__ */ c("div", {
				className: T,
				style: x,
				children: [
					I.renderHeader(e),
					I.renderLeftLabel(e),
					/* @__PURE__ */ s("input", {
						className: I.inputClassName(O),
						onChange: I.changeField.bind(this, e),
						value: A,
						"data-entity": a,
						"data-field": g,
						placeholder: h,
						readOnly: v,
						"data-test-index": i,
						style: d
					}),
					I.renderTagsBelowField(e, k)
				]
			});
		}
	},
	renderTagsBelowField(e, t) {
		let { uploadLinkFunction: n, showErrorText: r, showFieldError: i } = e;
		return /* @__PURE__ */ c(o, { children: [
			I.renderUploadLink(n),
			I.renderLink(e),
			I.renderWarning(e),
			r === !1 ? null : i === !1 ? I.renderFieldError("", e) : I.renderFieldError(t, e)
		] });
	},
	renderFieldError(e, t) {
		let { hideFieldError: n } = t;
		return n ? null : e ? k.createElement("div", { className: "yes-field-error" }, e) : k.createElement("div", { className: "no-field-error" });
	},
	renderHeader(e) {
		let { columnHeader: t, hideHeader: n, property: r, redHeader: i, subheader: a } = e;
		return n ? null : /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("h2", {
			style: i ? { color: "red" } : null,
			children: t || M(r)
		}), a ? /* @__PURE__ */ s("p", {
			className: "subheader",
			children: a
		}) : null] });
	},
	renderLeftLabel(e) {
		let { leftLabel: t } = e;
		return t ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("label", {
			className: "jsx-2534008010",
			children: t
		}), /* @__PURE__ */ s(D, {
			id: "2534008010",
			children: ["label.jsx-2534008010{position:absolute;right:100%;width:300px;text-align:right;margin-top:10px;font-family:\"TeachableSans-Medium\";font-size:12px;color:#2c2f33;}"]
		})] }) : null;
	},
	renderSubheader(e) {
		if (e.subheader) return /* @__PURE__ */ s("p", {
			className: "subheader",
			children: e.subheader
		});
	},
	renderCharacterCount(e) {
		if (e.characterCount) {
			let t = this.state.film[e.property] ? this.state.film[e.property].length : 0;
			return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				className: "jsx-2071804963 character-count",
				children: [
					"(",
					t,
					" characters)"
				]
			}), /* @__PURE__ */ s(D, {
				id: "2071804963",
				children: [".jsx-2071804963{position:absolute;font-size:11px;text-align:right;bottom:10px;right:15px;}"]
			})] });
		}
	},
	renderUploadLink(e) {
		if (e) return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("a", {
			onClick: e,
			className: "jsx-472014987 upload",
			children: "Upload Image"
		}), /* @__PURE__ */ s(D, {
			id: "472014987",
			children: ["a.upload.jsx-472014987{margin-top:10px;display:inline-block;font-size:10px;cursor:pointer;color:#95949b;}"]
		})] });
	},
	renderLink(e) {
		let { linkText: t, linkUrl: n, linkNewWindow: r } = e;
		if (t) return /* @__PURE__ */ s("a", {
			className: "link",
			href: n,
			target: r ? "_blank" : "_self",
			children: t
		});
	},
	renderWarning(e) {
		let { warnIf: t, warning: n } = e;
		if (t) return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("p", {
			className: "jsx-3283234700",
			children: n
		}), /* @__PURE__ */ s(D, {
			id: "3283234700",
			children: ["p.jsx-3283234700{margin-top:10px;background-color:lightyellow;padding:10px;border-radius:5px;font-family:\"TeachableSans-Bold\";}"]
		})] });
	},
	fieldHasError(e, t) {
		if (!e) throw `missing errors for ${t} field!`;
		return Object.keys(e).includes(t);
	},
	errorText(e, t) {
		if (!e) throw `missing errors for ${t} field!`;
		let n = e[t];
		return n ? n[0] : "";
	},
	inputClassName(e) {
		return e ? "error" : "";
	},
	inputClassNameFromErrors(e, t) {
		let n = I.fieldHasError(e, t);
		return I.inputClassName(n);
	},
	saveButtonText() {
		return this.state.changesToSave ? "Save" : this.state.justSaved ? "Saved" : "No Changes";
	},
	selectModalOption(e, t, n) {
		let { property: r, errorsProperty: i, entity: a } = n, o = I.getErrors.call(this, n);
		I.removeFieldError(o, i || r);
		let s = this.changeFieldArgs(), c = this.state[a];
		c[r] = e.id;
		let l = {
			[a]: c,
			[`${t}sModalOpen`]: !1
		};
		this.changeFieldArgs().changesFunction && (l.changesToSave = s.changesFunction()), s.callback && s.callback.call(this, l[a]), this.setState(l);
	},
	stringifyJSONFields(e) {
		let { entity: t, jsonFields: n } = e;
		return n.forEach((e) => {
			t[e] = JSON.stringify(t[e], null, 2);
		}), t;
	},
	updateEntity() {
		let e = this.props.entityName, [t, n] = P();
		this.props.updateEntity({
			id: t,
			directory: n,
			entityName: e,
			entity: this.state[e]
		}).then(() => {
			let t = this.props[e];
			this.setState({
				spinner: !1,
				[e]: t,
				[`${e}Saved`]: N(t),
				changesToSave: !1
			});
		}, () => {
			this.setState({
				spinner: !1,
				errors: this.props.errors
			});
		});
	},
	getAllErrors() {
		return typeof Errors > "u" ? this.changeFieldArgs().allErrors : Errors;
	},
	removeFinanceSymbolsFromEntity(e) {
		let { entity: t, fields: n } = e, r = N(t);
		return n.forEach((e) => {
			r[e] && (r[e] = A(t[e]));
		}), r;
	}
};
// src/containers/button.jsx
function L(e) {
	let { className: t, color: n, disabled: r = !1, disabledTooltip: i, float: a = !1, hoverColor: l, marginBottom: u = !1, marginLeft: d = !1, marginRight: f = !1, onClick: p, square: m = !1, style: g, submit: v = !1, text: y } = e, b = [t, _.renderDisabledButtonClass(r)].filter((e) => e).join(" ");
	return /* @__PURE__ */ c(o, { children: [
		r && i ? /* @__PURE__ */ s(h, { id: "tooltip" }) : null,
		/* @__PURE__ */ s("div", {
			"data-tooltip-id": "tooltip",
			"data-tooltip-content": i,
			"data-tooltip-placement": "top",
			className: D.dynamic([["3104343331", [
				a ? "right" : "none",
				f ? "30px" : 0,
				d ? "30px" : 0,
				m ? "Bold" : "Medium",
				m ? "12px 20px" : "15px 40px",
				m ? "5px" : "100px",
				n ? `${n} !important` : "var(--button-color)",
				u ? "30px" : 0,
				l ? `${l} !important` : "var(--highlight-color)"
			]]]),
			children: v ? /* @__PURE__ */ s("input", {
				type: "submit",
				style: g,
				value: y,
				onClick: (e) => {
					e.preventDefault(), p();
				},
				className: D.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					u ? "30px" : 0,
					l ? `${l} !important` : "var(--highlight-color)"
				]]]) + " " + (b || "")
			}) : /* @__PURE__ */ s("a", {
				"tooltip-id": "button",
				style: g,
				onClick: () => p(),
				className: D.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					u ? "30px" : 0,
					l ? `${l} !important` : "var(--highlight-color)"
				]]]) + " " + (b || ""),
				children: y
			})
		}),
		/* @__PURE__ */ s(D, {
			id: "3104343331",
			dynamic: [
				a ? "right" : "none",
				f ? "30px" : 0,
				d ? "30px" : 0,
				m ? "Bold" : "Medium",
				m ? "12px 20px" : "15px 40px",
				m ? "5px" : "100px",
				n ? `${n} !important` : "var(--button-color)",
				u ? "30px" : 0,
				l ? `${l} !important` : "var(--highlight-color)"
			],
			children: [
				`div.__jsx-style-dynamic-selector{display:inline-block;float:${a ? "right" : "none"};margin-right:${f ? "30px" : 0};margin-left:${d ? "30px" : 0};}`,
				`a.__jsx-style-dynamic-selector,input.__jsx-style-dynamic-selector{display:inline-block;font-family:"TeachableSans-${m ? "Bold" : "Medium"}";padding:${m ? "12px 20px" : "15px 40px"};text-align:center;font-size:12px;line-height:17px;border-radius:${m ? "5px" : "100px"};background-color:${n ? `${n} !important` : "var(--button-color)"};color:white;-webkit-letter-spacing:inherit;-moz-letter-spacing:inherit;-ms-letter-spacing:inherit;letter-spacing:inherit;border:none;cursor:pointer;margin-bottom:${u ? "30px" : 0};-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}`,
				`a.__jsx-style-dynamic-selector:hover,input.__jsx-style-dynamic-selector:hover{-webkit-text-decoration:none;text-decoration:none;background-color:${l ? `${l} !important` : "var(--highlight-color)"};color:white;}`,
				"a.disabled.__jsx-style-dynamic-selector,input.disabled.__jsx-style-dynamic-selector{pointer-events:none;opacity:0.65;}"
			]
		})
	] });
}
// src/containers/confirm-delete.jsx
var R = {
	overlay: { background: "rgba(0, 0, 0, 0.50)" },
	content: {
		background: "#FFFFFF",
		margin: "auto",
		maxWidth: 540,
		height: 207,
		border: "solid 1px red",
		borderRadius: "6px",
		textAlign: "center",
		color: "#5F5F5F",
		paddingTop: "36px"
	}
};
function de(e) {
	let { closeModal: t, confirmDelete: n, entityName: r, isOpen: i } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		isOpen: i,
		onRequestClose: t,
		contentLabel: "Modal",
		style: R,
		children: /* @__PURE__ */ c("div", {
			className: "jsx-2938093575 confirm-delete",
			children: [
				/* @__PURE__ */ c("h1", {
					className: "jsx-2938093575",
					children: [
						"Are you sure you want to permanently delete this ",
						u(r),
						"?"
					]
				}),
				/* @__PURE__ */ s(L, {
					text: "Yes",
					onClick: n,
					style: {
						backgroundColor: "#B40404",
						marginRight: 40
					},
					hoverColor: "red"
				}),
				/* @__PURE__ */ s(L, {
					text: "No",
					onClick: t
				})
			]
		})
	}), /* @__PURE__ */ s(D, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/delete-button.jsx
function z(e) {
	let { styles: t, confirmDelete: n, disabled: r = !1, entityName: a } = e, [l, u] = i(!1);
	return /* @__PURE__ */ c(o, { children: [
		/* @__PURE__ */ s("a", {
			style: t,
			onClick: () => u(!0),
			className: `jsx-1140610177 ${_.renderDisabledButtonClass(r)}`,
			children: "Delete"
		}),
		/* @__PURE__ */ s(de, {
			isOpen: l,
			entityName: a,
			confirmDelete: (e) => {
				u(!1), n(e);
			},
			closeModal: () => {
				u(!1);
			}
		}),
		/* @__PURE__ */ s(D, {
			id: "1140610177",
			children: [
				"a.jsx-1140610177{float:right;color:#e9563d;background-color:white;border:solid 0.5px #e9563d;font-family:\"TeachableSans-Medium\";border-radius:100px;padding:15px 40px;font-size:12px;cursor:pointer;}",
				"a.jsx-1140610177:hover{color:#e9563d;background-color:#fbddd8;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}",
				"a.disabled.jsx-1140610177{pointer-events:none;opacity:0.65;}"
			]
		})
	] });
}
// src/containers/save-button.jsx
function et(e) {
	let { onClick: t, disabled: n, changesToSave: r, justSaved: i, marginBottom: a = !1 } = e;
	return /* @__PURE__ */ s(L, {
		style: { width: "165px" },
		onClick: t,
		disabled: n || !r,
		text: r ? "Save" : i ? "Saved" : "No Changes",
		marginBottom: a
	});
}
// src/containers/bottom-buttons.jsx
function B(e) {
	let { entityName: t, confirmDelete: n, clickSave: r, disabled: i, changesToSave: a, justSaved: o, marginBottom: l = !1, children: u } = e;
	return /* @__PURE__ */ c("div", { children: [
		/* @__PURE__ */ s(et, {
			justSaved: o,
			changesToSave: a,
			disabled: i,
			onClick: () => {
				r();
			},
			marginBottom: l
		}),
		/* @__PURE__ */ s(z, {
			entityName: t,
			confirmDelete: n
		}),
		u
	] });
}
// src/containers/confirm-modal.jsx
function tt(e) {
	let { headerText: t, confirm: n, cancel: r, dismiss: i, isOpen: l } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		isOpen: l,
		onRequestClose: i || r,
		contentLabel: "Modal",
		style: {
			overlay: { background: "rgba(0, 0, 0, 0.50)" },
			content: {
				background: "#F5F6F7",
				padding: "20px 20px 30px 20px",
				margin: "auto",
				maxWidth: 600,
				height: 146
			}
		},
		children: /* @__PURE__ */ c("div", {
			className: "jsx-2141275040 confirm-modal text-center",
			children: [
				/* @__PURE__ */ s("h1", {
					className: "jsx-2141275040",
					children: t
				}),
				n && /* @__PURE__ */ s(L, {
					text: "Yes",
					onClick: n,
					marginRight: !0
				}),
				r && /* @__PURE__ */ s(L, {
					text: "No",
					onClick: r
				}),
				i && /* @__PURE__ */ s(L, {
					text: "OK",
					onClick: i
				})
			]
		})
	}), /* @__PURE__ */ s(D, {
		id: "2141275040",
		children: ["h1.jsx-2141275040{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin-bottom:20px;}"]
	})] });
}
// src/containers/spinner.jsx
function nt(e) {
	let { spinnerSize: t = 90, styles: n = {}, visible: r } = e, i = Object.assign({
		width: t,
		height: t,
		left: "calc(50% - " + t / 2 + "px)",
		top: "calc(50% - " + t / 2 + "px)"
	}, n);
	return r ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
		style: i,
		className: "jsx-105640561 spinner handy-component-spinner"
	}), /* @__PURE__ */ s(D, {
		id: "105640561",
		children: [".jsx-105640561{position:absolute;background-position:center;opacity:0.75;}"]
	})] }) : null;
}
// src/containers/grayed-out.jsx
function V(e) {
	let { visible: t, borderRadius: n, style: r = {} } = e;
	return t ? /* @__PURE__ */ s("div", {
		className: "grayed-out",
		style: Object.assign({
			position: "absolute",
			backgroundColor: "gray",
			opacity: .1,
			width: "100%",
			height: "100%",
			borderRadius: n || 5,
			top: 0,
			left: 0
		}, r)
	}) : null;
}
// src/containers/table.jsx
var rt = (e, t) => {
	let { width: n, isDeleteButton: r, useArrows: i } = e;
	if (n) return { width: n };
	if (r) return { width: 27 };
	if (i) return { width: 90 };
	if (t) return { width: t };
}, it = (e, t) => {
	if (!e) return null;
	let n = {};
	return e.forEach((e) => {
		let { func: r, style: i } = e;
		r(t) && (n = Object.assign(n, i));
	}), n;
}, at = (e, t) => {
	let n = {};
	return e.forEach((e) => {
		e.totalRow && (e.totalFunction ? n[e.name] = t.reduce((t, n) => t + e.totalFunction(n), 0) : n[e.name] = t.reduce((t, n) => t + n[e.name], 0), n.isTotalRow = !0);
	}), Object.keys(n).length ? [n] : [];
};
function ot({ alphabetize: e, clickDelete: t, clickEdit: n, clickRow: r, columns: a, defaultColumnWidth: l, defaultSearchColumn: u, hover: d = !0, fixed: f = !1, links: p = !0, marginBottom: m, rows: h, searchText: y, sortable: x = !0, style: S = {}, styleIf: C, test: w, urlPrefix: T, urlProperty: E }) {
	m && Object.assign(S, { marginBottom: 30 });
	let O = a.reduce((e, t) => {
		if (typeof t == "string") e.push({ name: t });
		else {
			let { include: n = !0 } = t;
			n && e.push(t);
		}
		return e;
	}, []);
	t && !O.find((e) => e.isDeleteButton) && O.push({ isDeleteButton: !0 });
	let [k, A] = i(u ? O.find((e) => e.name === u) : O[0]);
	O.length === 1 && (x = !1);
	let ee = (e) => b(k.sortColumn || k.name, e, k), j = v.filterSearchText({
		entities: h,
		text: y,
		property: k.name
	}), te = g(j, [ee.bind(this)], k.sortDir || "asc");
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
		className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " horizontal-scroll",
		children: /* @__PURE__ */ c("table", {
			style: S,
			"data-test": w,
			className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (!d && "no-hover" || ""),
			children: [/* @__PURE__ */ s("thead", {
				className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: /* @__PURE__ */ s("tr", {
					className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: O.map((e, t) => {
						let { name: n, header: r, blankHeader: i, sortable: a = !0, centered: o } = e, c = i ? "" : r || M(n || ""), u = o ? "text-center" : "";
						return x && a ? /* @__PURE__ */ s("th", {
							style: rt(e, l),
							className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: /* @__PURE__ */ s("div", {
								onClick: () => {
									A(e);
								},
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (v.sortClass(n, k) || ""),
								children: c
							})
						}, t) : /* @__PURE__ */ s("th", {
							style: rt(e, l),
							className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: c
						}, t);
					})
				})
			}), /* @__PURE__ */ c("tbody", {
				className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: [/* @__PURE__ */ s("tr", {
					className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: /* @__PURE__ */ s("td", { className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) })
				}), (x || e ? te : j).concat(at(O, h)).map((e, i) => {
					let { isTotalRow: a } = e;
					return /* @__PURE__ */ s("tr", {
						style: it(C, e),
						className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (a && "total-row no-hover" || ""),
						children: O.map((o, l) => {
							let { bold: u, boldIf: d, buttonText: m, clickButton: h, clickSwitch: g, displayFunction: v, isButton: y, isDeleteButton: b, isEditButton: x, isSwitch: S, switchChecked: C, switchDisabled: w = (e) => !1, name: O, redIf: k, displayIf: A, useArrows: ee, arrowsIf: j, clickLeft: te, clickRight: M, centered: ne } = o;
							if (A && !A(e)) return /* @__PURE__ */ s("td", { className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, l);
							let N = [];
							(a || u || d && d(e)) && N.push("bold"), k && k(e) && N.push("red"), ne && N.push("text-center");
							let P = N.join(" "), re = v ? v(e) : e[O];
							return a && (b || x || y || S) ? /* @__PURE__ */ s("td", { className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, l) : b ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ s("div", {
									onClick: () => t(e),
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " x-gray-circle"
								})
							}, l) : x ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ s("div", {
									onClick: () => n(e),
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " edit-image"
								})
							}, l) : y ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: /* @__PURE__ */ s("div", {
									onClick: () => h(e),
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding custom-button",
									children: m
								})
							}, l) : S ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: _.renderSwitchComponent({
									onChange: (t) => {
										g(e, t.target.checked);
									},
									checked: C(e),
									readOnly: w(e),
									width: 50,
									height: 24,
									circleSize: 16
								})
							}, l) : ee || j && j(e) ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: /* @__PURE__ */ c("div", {
									"data-test": `${i}-${l}`,
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: [
										/* @__PURE__ */ s("div", {
											onClick: () => {
												te(e);
											},
											className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow left-arrow"
										}),
										/* @__PURE__ */ s("p", {
											className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrows-cell-value",
											children: re
										}),
										/* @__PURE__ */ s("div", {
											onClick: () => {
												M(e);
											},
											className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow right-arrow"
										})
									]
								})
							}, l) : p ? r ? /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: /* @__PURE__ */ s("div", {
									onClick: () => {
										r(e);
									},
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding pointer",
									children: re
								})
							}, l) : /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: /* @__PURE__ */ s("a", {
									href: `/${T}/${E ? e[E] : e.id}`,
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
									children: re
								})
							}, l) : /* @__PURE__ */ s("td", {
								className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (P || ""),
								children: /* @__PURE__ */ s("div", {
									"data-test": `${i}-${l}`,
									className: D.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: re
								})
							}, l);
						})
					}, i);
				})]
			})]
		})
	}), /* @__PURE__ */ s(D, {
		id: "160235010",
		dynamic: [f ? "fixed" : "auto"],
		children: [
			".horizontal-scroll.__jsx-style-dynamic-selector{overflow-x:scroll;}",
			`table.__jsx-style-dynamic-selector{width:100%;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;font-size:12px;line-height:17px;table-layout:${f ? "fixed" : "auto"} color:#96939B;}`,
			"thead.__jsx-style-dynamic-selector{border-bottom:solid 1px #dadee2;}",
			"th.__jsx-style-dynamic-selector{font-family:'TeachableSans-SemiBold';color:black;padding-bottom:20px;}",
			"th.__jsx-style-dynamic-selector:first-of-type{padding-left:10px;}",
			"th.__jsx-style-dynamic-selector div.__jsx-style-dynamic-selector{display:inline;}",
			"th.__jsx-style-dynamic-selector div.sort-header-active.__jsx-style-dynamic-selector{cursor:pointer;color:var(--highlight-color,#000);font-family:'TeachableSans-ExtraBold';}",
			"th.__jsx-style-dynamic-selector div.sort-header-inactive.__jsx-style-dynamic-selector{cursor:pointer;}",
			"tr.__jsx-style-dynamic-selector:first-child td.__jsx-style-dynamic-selector{padding-top:10px;}",
			"tr.bold.__jsx-style-dynamic-selector td.__jsx-style-dynamic-selector,td.bold.__jsx-style-dynamic-selector{font-family:'TeachableSans-SemiBold';color:black;}",
			".red.__jsx-style-dynamic-selector{color:red;}",
			"table.__jsx-style-dynamic-selector:not(.no-hover) tr.__jsx-style-dynamic-selector:not(:first-child):not(.no-hover):hover{background-color:#F5F5F5;}",
			"td.__jsx-style-dynamic-selector{position:relative;white-space:nowrap;}",
			"td.__jsx-style-dynamic-selector:first-of-type{padding-left:10px;}",
			"a.__jsx-style-dynamic-selector,.link-padding.__jsx-style-dynamic-selector{display:block;width:100%;padding:10px 0;}",
			".link-padding.pointer.__jsx-style-dynamic-selector{cursor:pointer;}",
			".custom-button.__jsx-style-dynamic-selector{cursor:pointer;}",
			".custom-button.__jsx-style-dynamic-selector:hover{-webkit-text-decoration:underline;text-decoration:underline;}",
			"td.button.__jsx-style-dynamic-selector{padding-top:10px;line-height:17px;vertical-align:top;}",
			".x-gray-circle.__jsx-style-dynamic-selector,.edit-image.__jsx-style-dynamic-selector{display:inline-block;width:17px;height:17px;cursor:pointer;background-size:contain;}",
			".arrow.__jsx-style-dynamic-selector{display:inline-block;width:20px;height:17px;background-size:30%;background-position:center;vertical-align:middle;cursor:pointer;}",
			".arrows-cell-value.__jsx-style-dynamic-selector{display:inline-block;width:50px;text-align:center;vertical-align:middle;}",
			".total-row.__jsx-style-dynamic-selector .left-arrow.__jsx-style-dynamic-selector,.total-row.__jsx-style-dynamic-selector .right-arrow.__jsx-style-dynamic-selector{background-image:none;}"
		]
	})] });
}
// src/containers/full-index.jsx
function st(e) {
	let { children: t, entityName: n, header: r, includeNewButton: o, includeSearchBar: u = !0, modalDimensions: f, modalRows: p, addButtonText: m } = e, h = e.entityNamePlural || `${n}s`, g = e.directory || d(h), v = l(h), y = e.columns.map((e) => typeof e == "string" ? { name: e } : e), [b, x] = i(!0), [C, w] = i([]), [T, E] = i(""), [D, O] = i(!1), A = k.Children.map(t, (e) => k.cloneElement(e, {
		entityName: n,
		entityNamePlural: h,
		callback: (e) => {
			ee(e);
		}
	}));
	ae(() => {
		fetch(`/api/${g}`).then((e) => e.json()).then((e) => {
			w(e[v]), x(!1);
		});
	}, []);
	let ee = (e) => {
		O(!1), w(e);
	};
	return /* @__PURE__ */ c("div", {
		className: "handy-component full-index",
		children: [
			/* @__PURE__ */ s("h1", { children: r || M(h) }),
			o && /* @__PURE__ */ s(L, {
				onClick: () => {
					O(!0);
				},
				text: m || `Add ${M(n)}`,
				disabled: b,
				float: !0,
				className: "add-button"
			}),
			u && /* @__PURE__ */ s(S, {
				margin: o,
				onChange: (e) => {
					E(e.target.value);
				},
				value: T
			}),
			/* @__PURE__ */ c("div", {
				className: "white-box",
				children: [
					/* @__PURE__ */ s(V, { visible: b }),
					/* @__PURE__ */ s(nt, { visible: b }),
					/* @__PURE__ */ s(ot, {
						columns: y,
						rows: C,
						searchText: T,
						urlPrefix: d(h),
						alphabetize: !0
					})
				]
			}),
			o && /* @__PURE__ */ s(a, {
				isOpen: D,
				onRequestClose: () => {
					O(!1);
				},
				contentLabel: "Modal",
				style: _.newEntityModalStyles(f, p),
				children: A
			})
		]
	});
}
// src/containers/outline-button.jsx
function H(e) {
	let { text: t, style: n, onClick: r, disabled: i = !1, marginRight: a = !1, marginLeft: l = !1, marginBottom: u = !1, float: d = !1, color: f } = e, p = f || "var(--button-color)";
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("a", {
		style: n,
		onClick: r,
		className: D.dynamic([["412713471", [
			p,
			p,
			d ? "right" : "none",
			a ? "30px" : 0,
			l ? "30px" : 0,
			u ? "30px" : 0,
			p
		]]]) + ` ${_.renderDisabledButtonClass(i)}`,
		children: t
	}), /* @__PURE__ */ s(D, {
		id: "412713471",
		dynamic: [
			p,
			p,
			d ? "right" : "none",
			a ? "30px" : 0,
			l ? "30px" : 0,
			u ? "30px" : 0,
			p
		],
		children: [
			`a.__jsx-style-dynamic-selector{padding:7px 20px;line-height:17px;min-width:120px;display:inline-block;font-family:'TeachableSans-Regular';color:${p};border:solid 1px ${p};text-align:center;font-size:12px;border-radius:100px;background-color:white;-webkit-letter-spacing:inherit;-moz-letter-spacing:inherit;-ms-letter-spacing:inherit;letter-spacing:inherit;cursor:pointer;float:${d ? "right" : "none"};margin-right:${a ? "30px" : 0};margin-left:${l ? "30px" : 0};margin-bottom:${u ? "30px" : 0};}`,
			`a.__jsx-style-dynamic-selector:hover{color:${p};-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}`,
			"a.disabled.__jsx-style-dynamic-selector{pointer-events:none;}"
		]
	})] });
}
// src/containers/list-box.jsx
function ct(e) {
	let { entities: t, entityNamePlural: n, clickDelete: r, style: i, displayFunction: a, displayProperty: l, clickAdd: u, entityName: d, buttonText: f, sort: p, styleIf: m, highlight: h = !1 } = e, g = n || `${d}s`, _ = (e) => l ? e[l] : a(e), v = (e, t) => {
		if (!e) return null;
		let n = {};
		return e.forEach((e) => {
			let { func: r, style: i } = e;
			r(t) && (n = Object.assign(n, i));
		}), n;
	};
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
		style: i,
		className: D.dynamic([["3592450809", [u ? 15 : 30]]]),
		children: [/* @__PURE__ */ s("ul", {
			"data-test": ne(g),
			className: D.dynamic([["3592450809", [u ? 15 : 30]]]),
			children: (p ? t.sort((e, t) => _(e).localeCompare(_(t))) : t).map((e, t) => /* @__PURE__ */ c("li", {
				style: v(m, e),
				className: D.dynamic([["3592450809", [u ? 15 : 30]]]) + " " + ((h ? "highlight" : "") || ""),
				children: [_(e), r && /* @__PURE__ */ s("div", {
					onClick: () => {
						r(e);
					},
					className: D.dynamic([["3592450809", [u ? 15 : 30]]]) + " x-gray-circle"
				})]
			}, t))
		}), u && /* @__PURE__ */ s(H, {
			text: f || `Add ${M(d)}`,
			onClick: () => {
				u();
			}
		})]
	}), /* @__PURE__ */ s(D, {
		id: "3592450809",
		dynamic: [u ? 15 : 30],
		children: [
			`ul.__jsx-style-dynamic-selector{border:1px solid #e4e9ed;border-radius:5px;padding:10px;margin-bottom:${u ? 15 : 30}px;}`,
			"li.highlight.__jsx-style-dynamic-selector:hover{background-color:#f5f5f5;}",
			"li.__jsx-style-dynamic-selector{padding:5px;position:relative;}",
			"li.__jsx-style-dynamic-selector:not(:last-of-type){margin-bottom:5px;}",
			".x-gray-circle.__jsx-style-dynamic-selector{display:inline-block;position:absolute;right:10px;background-size:contain;width:17px;height:17px;cursor:pointer;}"
		]
	})] });
}
// src/containers/utils/dom.js
var lt = (e, t) => document.querySelectorAll(e).forEach((e) => e.classList.add(t)), ut = (e, t) => document.querySelectorAll(e).forEach((e) => e.classList.remove(t));
// src/containers/list-box-reorderable.jsx
function dt(e) {
	let { entityName: t, entityNamePlural: n, entities: r, clickDelete: i, clickAdd: a, displayFunction: l, displayProperty: u, style: d, highlight: f = !1 } = e, p = n || `${t}s`, m = (e) => {
		lt("*", "grabbing"), e.target.parentElement.classList.add("grabbed-element"), e.target.parentElement.parentElement.classList.add("grab-section");
	}, h = (e) => {
		ut("*", "grabbing"), e.target.parentElement.classList.remove("grabbed-element"), e.target.parentElement.parentElement.classList.remove("grab-section");
	};
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
		style: d,
		className: "jsx-3398241606",
		children: [/* @__PURE__ */ c("ul", {
			"data-test": ne(p),
			className: "jsx-3398241606",
			children: [/* @__PURE__ */ s("li", {
				"data-index": "-1",
				"data-section": p,
				className: "jsx-3398241606 drop-zone"
			}), x(r, "order").map((e, t) => /* @__PURE__ */ c("div", {
				className: "jsx-3398241606",
				children: [/* @__PURE__ */ c("li", {
					"data-id": e.id,
					"data-index": t,
					"data-section": p,
					className: "jsx-3398241606 " + ((f ? "highlight" : "") || ""),
					children: [
						u ? e[u] : l(e),
						/* @__PURE__ */ s("div", {
							onMouseDown: m.bind(this),
							onMouseUp: h.bind(this),
							className: "jsx-3398241606 handle"
						}),
						/* @__PURE__ */ s("div", {
							onClick: () => {
								i(e.id);
							},
							"data-id": e.id,
							className: "jsx-3398241606 x-gray-circle"
						})
					]
				}), /* @__PURE__ */ s("li", {
					"data-index": t,
					"data-section": p,
					className: "jsx-3398241606 drop-zone"
				})]
			}, e.id))]
		}), /* @__PURE__ */ s(H, {
			text: `Add ${M(t)}`,
			onClick: () => {
				a();
			}
		})]
	}), /* @__PURE__ */ s(D, {
		id: "3398241606",
		children: [
			"ul.jsx-3398241606{padding:4px 11px;border:1px solid #e4e9ed;border-radius:5px;margin-bottom:15px;}",
			"li.highlight.jsx-3398241606:hover{background-color:#f5f5f5;}",
			"li.drop-zone.jsx-3398241606{height:7px;}",
			"li.drop-zone.highlight.jsx-3398241606{border:dashed 1px black;}",
			"li.jsx-3398241606:not(.drop-zone){padding:4px;position:relative;}",
			".x-gray-circle.jsx-3398241606{display:inline-block;position:absolute;right:4px;background-size:contain;width:17px;height:17px;cursor:pointer;}",
			".handle.jsx-3398241606{display:inline-block;position:absolute;right:30px;background-position:50%;background-size:17px;background-repeat:no-repeat;width:17px;height:17px;cursor:-webkit-grab;cursor:-moz-grab;cursor:grab;}"
		]
	})] });
}
// src/containers/list-entry.jsx
function en(e) {
	let { id: t, text: n, clickDelete: r } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("li", {
		className: "jsx-3767672847",
		children: [n, /* @__PURE__ */ s("div", {
			onClick: () => {
				r(t);
			},
			className: "jsx-3767672847 x-gray-circle"
		})]
	}), /* @__PURE__ */ s(D, {
		id: "3767672847",
		children: ["li.jsx-3767672847{position:relative;border:1px solid #E4E9ED;border-radius:5px;padding:15px;margin-bottom:15px;}", ".x-gray-circle.jsx-3767672847{display:inline-block;position:absolute;right:15px;background-size:contain;width:17px;height:17px;cursor:pointer;}"]
	})] });
}
// src/containers/message.jsx
function tn() {
	let [e, t] = i(""), [n, r] = i("");
	if (ae(() => {
		let e = localStorage.getItem("message");
		e && (t(e), r(localStorage.getItem("message-color")), localStorage.removeItem("message"), localStorage.removeItem("message-color"));
	}, []), e) {
		let r = e.split("\n");
		return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
			className: `jsx-2007065630 message-box${n ? ` ${n}` : ""}`,
			children: [/* @__PURE__ */ s("div", {
				onClick: () => {
					t("");
				},
				className: "jsx-2007065630 message-close"
			}), r.map((e, t) => /* @__PURE__ */ s("p", {
				className: "jsx-2007065630",
				children: e
			}, t))]
		}), /* @__PURE__ */ s(D, {
			id: "2007065630",
			children: [
				".message-box.jsx-2007065630{position:relative;background:#FFFFFF;padding:18px 16px;border-radius:6px;box-shadow:1px 2px 3px 0px #E6E9EC;margin-bottom:30px;}",
				".green.jsx-2007065630{background-color:#00C79F;box-shadow:1px 2px 3px 0px #A9A9A9;}",
				".light-green.jsx-2007065630{background-color:#A9F5A9;box-shadow:1px 2px 3px 0px #A9A9A9;}",
				".yellow.jsx-2007065630{background-color:#F2F5A9;box-shadow:1px 2px 3px 0px #A9A9A9;}",
				".red.jsx-2007065630{background-color:#FA5858;box-shadow:1px 2px 3px 0px #A9A9A9;}",
				".message-box.jsx-2007065630 .message-close.jsx-2007065630{position:absolute;right:16px;width:17px;height:17px;cursor:pointer;background-size:17px;background-position:50%;background-repeat:no-repeat;}",
				".message-box.jsx-2007065630 p.jsx-2007065630:first-of-type{font-family:'TeachableSans-SemiBold';}",
				".message-box.jsx-2007065630 p.jsx-2007065630:not(:last-of-type){margin-bottom:5px;}"
			]
		})] });
	}
	return null;
}
// src/containers/modal-message.jsx
function nn(e) {
	let { memo: t, message: n } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
		className: "jsx-2938093575 modal-message",
		children: [/* @__PURE__ */ s("h1", {
			className: "jsx-2938093575",
			children: n
		}), t && /* @__PURE__ */ s("p", {
			className: "jsx-2938093575",
			children: t
		})]
	}), /* @__PURE__ */ s(D, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/utils/compare.js
var rn = (e, t) => JSON.stringify(e) === JSON.stringify(t), an = (e) => {
	if (!/^\d{1,2}\/\d{1,2}\/\d{2}$/.test(e)) return !1;
	let t = e.split("/"), n = parseInt(t[1], 10), r = parseInt(t[0], 10), i = parseInt(t[2], 10);
	if (r == 0 || r > 12) return !1;
	let a = [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	return (i % 400 == 0 || i % 100 != 0 && i % 4 == 0) && (a[1] = 29), n > 0 && n <= a[r - 1];
}, on = (e) => !isNaN(e) && !isNaN(parseFloat(e));
// node_modules/nice-select2/dist/js/nice-select2.esm.js
function sn(e, t) {
	this.v = e, this.k = t;
}
function cn(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ln(e, t) {
	return function(e) {
		if (Array.isArray(e)) return e;
	}(e) || function(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return cn(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cn(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function un(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof sn;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
un.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, un.prototype.next = function(e) {
	return this._invoke("next", e);
}, un.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, un.prototype.return = function(e) {
	return this._invoke("return", e);
};
var dn = Object.entries, er = Object.setPrototypeOf, tr = Object.isFrozen, nr = Object.getPrototypeOf, rr = Object.getOwnPropertyDescriptor, U = Object.freeze, W = Object.seal, ir = Object.create, ar = typeof Reflect < "u" && Reflect, or = ar.apply, sr = ar.construct;
U ||= function(e) {
	return e;
}, W ||= function(e) {
	return e;
}, or ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, sr ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var cr = q(Array.prototype.forEach), lr = q(Array.prototype.lastIndexOf), ur = q(Array.prototype.pop), dr = q(Array.prototype.push), ei = q(Array.prototype.splice), ti = Array.isArray, ni = q(String.prototype.toLowerCase), ri = q(String.prototype.toString), ii = q(String.prototype.match), ai = q(String.prototype.replace), oi = q(String.prototype.indexOf), si = q(String.prototype.trim), ci = q(Number.prototype.toString), li = q(Boolean.prototype.toString), ui = typeof BigInt > "u" ? null : q(BigInt.prototype.toString), di = typeof Symbol > "u" ? null : q(Symbol.prototype.toString), G = q(Object.prototype.hasOwnProperty), ea = q(Object.prototype.toString), K = q(RegExp.prototype.test), ta = (na = TypeError, function() {
	return sr(na, [...arguments]);
}), na;
function q(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return or(e, t, n);
	};
}
function J(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ni;
	if (er && er(e, null), !ti(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (tr(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function ra(e) {
	for (let t = 0; t < e.length; t++) G(e, t) || (e[t] = null);
	return e;
}
function Y(e) {
	let t = ir(null);
	for (let r of dn(e)) {
		var n = ln(r, 2);
		let i = n[0], a = n[1];
		G(e, i) && (t[i] = ti(a) ? ra(a) : a && typeof a == "object" && a.constructor === Object ? Y(a) : a);
	}
	return t;
}
function X(e, t) {
	for (; e !== null;) {
		let n = rr(e, t);
		if (n) {
			if (n.get) return q(n.get);
			if (typeof n.value == "function") return q(n.value);
		}
		e = nr(e);
	}
	return function() {
		return null;
	};
}
var ia = U(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), aa = U(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), oa = U([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), sa = U([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), ca = U(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), la = U([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), ua = U(["#text"]), da = U(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), eo = U(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), to = U(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), no = U([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), ro = W(/{{[\w\W]*|^[\w\W]*}}/g), io = W(/<%[\w\W]*|^[\w\W]*%>/g), ao = W(/\${[\w\W]*/g), oo = W(/^data-[\-\w.\u00B7-\uFFFF]+$/), so = W(/^aria-[\-\w]+$/), co = W(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), lo = W(/^(?:\w+script|data):/i), uo = W(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), es = W(/^html$/i), ts = W(/^[a-z][.\w]*(-[.\w]+)+$/i), ns = W(/<[/\w!]/g), rs = W(/<[/\w]/g), is = W(/<\/no(script|embed|frames)/i), as = W(/\/>/i), os = [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
], ss = U(J({}, os)), cs = function() {
	let e = {};
	return cr(os, (t) => {
		e[t] = W(RegExp("</" + t + "(?=[\\t\\n\\f\\r />])", "i"));
	}), U(e);
}(), ls = function(e, t, n, r) {
	return G(e, t) && ti(e[t]) ? J(r.base ? Y(r.base) : {}, e[t], r.transform) : n;
}, us = function(e, t, n) {
	let r = G(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Y(r) : n();
}, ds = function e() {
	let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : typeof window > "u" ? null : window, n = (t) => e(t);
	if (n.version = "3.4.16", n.removed = [], !t || !t.document || t.document.nodeType !== 9 || !t.Element) return n.isSupported = !1, n;
	let r = t.document, i = r, a = i.currentScript;
	t.DocumentFragment;
	let o = t.HTMLTemplateElement, s = t.Node, c = t.Element, l = t.NodeFilter;
	t.NamedNodeMap === void 0 && (t.NamedNodeMap || t.MozNamedAttrMap), t.HTMLFormElement;
	let u = t.DOMParser, d = t.trustedTypes, f = c.prototype, p = X(f, "cloneNode"), m = X(f, "remove"), h = X(f, "removeAttributeNode"), g = X(f, "nextSibling"), _ = X(f, "childNodes"), v = X(f, "parentNode"), y = X(f, "shadowRoot"), b = X(f, "attributes"), x = s && s.prototype ? X(s.prototype, "nodeType") : null, S = s && s.prototype ? X(s.prototype, "nodeName") : null, C = s && s.prototype ? X(s.prototype, "ownerDocument") : null, w = function(e) {
		return x ? x(e) : e.nodeType;
	}, T = function(e) {
		return S ? S(e) : e.nodeName;
	};
	if (typeof o == "function") {
		let e = r.createElement("template");
		e.content && e.content.ownerDocument && (r = e.content.ownerDocument);
	}
	let E, D, O = "", k = !1, A = 0, ee = function() {
		if (A > 0) throw ta("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, j = function(e) {
		ee(), A++;
		try {
			return E.createHTML(e);
		} finally {
			A--;
		}
	}, te = r, M = te.implementation, ne = te.createNodeIterator, N = te.createDocumentFragment, P = te.getElementsByTagName, re = i.importNode, F = {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
	n.isSupported = typeof dn == "function" && typeof v == "function" && M && M.createHTMLDocument !== void 0;
	let ie = ro, ae = io, oe = ao, se = oo, ce = so, le = lo, ue = uo, I = ts, L = co, R = null, de = J({}, [
		...ia,
		...aa,
		...oa,
		...ca,
		...ua
	]), z = null, et = J({}, [
		...da,
		...eo,
		...to,
		...no
	]), B = Object.seal(ir(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), tt = null, nt = null, V = Object.seal(ir(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), rt = !0, it = !0, at = !1, ot = !0, st = !1, H = !0, ct = !1, lt = !1, ut = null, dt = null, en = !1, tn = !1, nn = !1, rn = !1, an = !0, on = !1, sn = "user-content-", cn = !0, ln = !1, un = {}, er = null, tr = J({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), nr = null, rr = J({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ar = null, or = J({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), sr = "http://www.w3.org/1998/Math/MathML", na = "http://www.w3.org/2000/svg", q = "http://www.w3.org/1999/xhtml", ra = q, os = !1, ds = null, ec = J({}, [
		sr,
		na,
		q
	], ri), tc = U([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), nc = J({}, tc), rc = U(["annotation-xml"]), ic = J({}, rc), ac = J({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), Z = null, Q = ["application/xhtml+xml", "text/html"], $ = null, oc = null, sc = r.createElement("form"), cc = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, lc = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (oc && oc === e) return;
		e && typeof e == "object" || (e = {}), e = Y(e), Z = Q.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, $ = Z === "application/xhtml+xml" ? ri : ni, R = ls(e, "ALLOWED_TAGS", de, { transform: $ }), z = ls(e, "ALLOWED_ATTR", et, { transform: $ }), ds = ls(e, "ALLOWED_NAMESPACES", ec, { transform: ri }), ar = ls(e, "ADD_URI_SAFE_ATTR", or, {
			transform: $,
			base: or
		}), nr = ls(e, "ADD_DATA_URI_TAGS", rr, {
			transform: $,
			base: rr
		}), er = ls(e, "FORBID_CONTENTS", tr, { transform: $ }), tt = ls(e, "FORBID_TAGS", Y({}), { transform: $ }), nt = ls(e, "FORBID_ATTR", Y({}), { transform: $ }), un = !!G(e, "USE_PROFILES") && (e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Y(e.USE_PROFILES) : e.USE_PROFILES), rt = !1 !== e.ALLOW_ARIA_ATTR, it = !1 !== e.ALLOW_DATA_ATTR, at = e.ALLOW_UNKNOWN_PROTOCOLS || !1, ot = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, st = e.SAFE_FOR_TEMPLATES || !1, H = !1 !== e.SAFE_FOR_XML, ct = e.WHOLE_DOCUMENT || !1, tn = e.RETURN_DOM || !1, nn = e.RETURN_DOM_FRAGMENT || !1, rn = e.RETURN_TRUSTED_TYPE || !1, en = e.FORCE_BODY || !1, an = !1 !== e.SANITIZE_DOM, on = e.SANITIZE_NAMED_PROPS || !1, cn = !1 !== e.KEEP_CONTENT, ln = e.IN_PLACE || !1, L = function(e) {
			try {
				return K(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : co, ra = typeof e.NAMESPACE == "string" ? e.NAMESPACE : q, nc = us(e, "MATHML_TEXT_INTEGRATION_POINTS", () => J({}, tc)), ic = us(e, "HTML_INTEGRATION_POINTS", () => J({}, rc));
		let t = us(e, "CUSTOM_ELEMENT_HANDLING", () => ir(null));
		if (B = ir(null), G(t, "tagNameCheck") && cc(t.tagNameCheck) && (B.tagNameCheck = t.tagNameCheck), G(t, "attributeNameCheck") && cc(t.attributeNameCheck) && (B.attributeNameCheck = t.attributeNameCheck), G(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (B.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), W(B), st && (it = !1), nn && (tn = !0), un && (R = J({}, ua), z = ir(null), !0 === un.html && (J(R, ia), J(z, da)), !0 === un.svg && (J(R, aa), J(z, eo), J(z, no)), !0 === un.svgFilters && (J(R, oa), J(z, eo), J(z, no)), !0 === un.mathMl && (J(R, ca), J(z, to), J(z, no))), V.tagCheck = null, V.attributeCheck = null, G(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? V.tagCheck = e.ADD_TAGS : ti(e.ADD_TAGS) && (R === de && (R = Y(R)), J(R, e.ADD_TAGS, $))), G(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? V.attributeCheck = e.ADD_ATTR : ti(e.ADD_ATTR) && (z === et && (z = Y(z)), J(z, e.ADD_ATTR, $))), G(e, "ADD_FORBID_CONTENTS") && ti(e.ADD_FORBID_CONTENTS) && (er === tr && (er = Y(er)), J(er, e.ADD_FORBID_CONTENTS, $)), cn && (R["#text"] = !0), ct && J(R, [
			"html",
			"head",
			"body"
		]), R.table && (J(R, ["tbody"]), delete tt.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw ta("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ta("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = E;
			E = e.TRUSTED_TYPES_POLICY;
			try {
				O = j("");
			} catch (e) {
				throw E = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (E = void 0, O = "") : (E === void 0 && (k ||= (D = function(e, t) {
			if (typeof e != "object" || typeof e.createPolicy != "function") return null;
			let n = null, r = "data-tt-policy-suffix";
			t && t.hasAttribute(r) && (n = t.getAttribute(r));
			let i = "dompurify" + (n ? "#" + n : "");
			try {
				return e.createPolicy(i, {
					createHTML: (e) => e,
					createScriptURL: (e) => e
				});
			} catch {
				return console.warn("TrustedTypes policy " + i + " could not be created."), null;
			}
		}(d, a), !0), E = D), E && typeof O == "string" && (O = j("")));
		U && U(e), oc = e;
	}, uc = J({}, [
		...aa,
		...oa,
		...sa
	]), dc = J({}, [...ca, ...la]), el = function(e) {
		dr(n.removed, { element: e });
		try {
			v(e).removeChild(e);
		} catch {
			if (m(e), !v(e)) throw ta("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, tl = function(e, t, n) {
		try {
			h(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, nl = function(e) {
		al(e);
		let t = _(e);
		if (t) {
			let e = [];
			cr(t, (t) => {
				dr(e, t);
			}), cr(e, (e) => {
				try {
					m(e);
				} catch {}
			});
		}
		let n = b(e);
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			typeof i == "string" && tl(e, r, i);
		}
	}, rl = function(e, t, r) {
		if (!r) try {
			r = t.getAttributeNode(e);
		} catch {
			r = null;
		}
		dr(n.removed, {
			attribute: r || null,
			from: t
		});
		try {
			r ? h(t, r) : t.removeAttribute(e);
		} catch {
			try {
				t.removeAttribute(e);
			} catch {}
		}
		if (e === "is") {
			if (tn || nn) try {
				el(t);
			} catch {}
			else try {
				t.setAttribute(e, "");
			} catch {}
		}
	}, il = function(e) {
		let t = b(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			typeof i != "string" || z[$(i)] || tl(e, r, i);
		}
	}, al = function(e) {
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop();
			w(e) === 1 && il(e);
			let n = _(e);
			if (n) for (let e = n.length - 1; e >= 0; --e) t.push(n[e]);
		}
	}, ol = function(e, t) {
		return !!H && (e === "patchsrc" || e === "for" && t !== "label" && t !== "output");
	}, sl = function(e) {
		let t = null, n = null;
		if (en) e = "<remove></remove>" + e;
		else {
			let t = ii(e, /^[\r\n\t ]+/);
			n = t && t[0];
		}
		Z === "application/xhtml+xml" && ra === q && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = E ? j(e) : e;
		if (ra === q) try {
			t = new u().parseFromString(i, Z);
		} catch {}
		if (!t || !t.documentElement) {
			t = M.createDocument(ra, "template", null);
			try {
				t.documentElement.innerHTML = os ? O : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && n && a.insertBefore(r.createTextNode(n), a.childNodes[0] || null), ra === q ? P.call(t, ct ? "html" : "body")[0] : ct ? t.documentElement : a;
	}, cl = function(e) {
		let t = C ? C(e) : e.ownerDocument;
		return ne.call(t || e, e, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
	}, ll = function(e) {
		return e = ai(e, ie, " "), e = ai(e, ae, " "), ai(e, oe, " ");
	}, ul = function(e) {
		e.normalize();
		let t = C ? C(e) : e.ownerDocument, n = ne.call(t || e, e, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = ll(r.data), r = n.nextNode();
		let i = e.querySelectorAll?.call(e, "template");
		i && cr(i, (e) => {
			eu(e.content) && ul(e.content);
		});
	}, dl = function(e) {
		let t = S ? S(e) : null;
		return typeof t == "string" && $(t) === "form" && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== b(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== x(e) || e.childNodes !== _(e));
	}, eu = function(e) {
		if (!x || typeof e != "object" || !e) return !1;
		try {
			return x(e) === 11;
		} catch {
			return !1;
		}
	}, tu = function(e) {
		if (!x || typeof e != "object" || !e) return !1;
		try {
			return typeof x(e) == "number";
		} catch {
			return !1;
		}
	};
	function nu(e, t, r) {
		e.length !== 0 && cr(e, (e) => {
			e.call(n, t, r, oc);
		});
	}
	let ru = function(e, t) {
		return e instanceof RegExp ? K(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, iu = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Y(t) : t;
	}, au = function(e, t) {
		return e !== t && v(e) === null && (ln && al(e), !0);
	}, ou = function(e, t) {
		if (nu(F.beforeSanitizeElements, e, null), au(e, t)) return !0;
		if (dl(e)) return el(e), !0;
		let r = $(T(e));
		if (R = iu(F.uponSanitizeElement, R, de, ut), nu(F.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: R
		}), au(e, t)) return !0;
		if (H && e.hasChildNodes() && !tu(e.firstElementChild) && K(ns, e.textContent) && K(ns, e.innerHTML) || H && e.namespaceURI === q && ss[r] && (tu(e.firstElementChild) || typeof e.textContent == "string" && K(cs[r], e.textContent)) || e.nodeType === 7 || H && e.nodeType === 8 && K(rs, e.data)) return el(e), !0;
		if (tt[r] || !(V.tagCheck instanceof Function && V.tagCheck(r)) && !R[r]) {
			let n = function(e, t, n) {
				if (!tt[t] && lu(t) && ru(B.tagNameCheck, t)) return !1;
				if (cn && !er[t]) {
					let t = v(e), r = _(e);
					if (r && t) for (let i = r.length - 1; i >= 0; --i) {
						let a = e === n ? p(r[i], !0) : r[i];
						t.insertBefore(a, g(e));
					}
				}
				return el(e), !0;
			}(e, r, t);
			return !(!1 !== n || (nu(F.afterSanitizeElements, e, null), !au(e, t))) || n;
		}
		if (w(e) === 1 && !function(e) {
			let t = v(e);
			t && t.tagName || (t = {
				namespaceURI: ra,
				tagName: "template"
			});
			let n = ni(e.tagName), r = ni(t.tagName);
			return !!ds[e.namespaceURI] && (e.namespaceURI === na ? function(e, t, n) {
				return t.namespaceURI === q ? e === "svg" : t.namespaceURI === sr ? e === "svg" && (n === "annotation-xml" || nc[n]) : !!uc[e];
			}(n, t, r) : e.namespaceURI === sr ? function(e, t, n) {
				return t.namespaceURI === q ? e === "math" : t.namespaceURI === na ? e === "math" && ic[n] : !!dc[e];
			}(n, t, r) : e.namespaceURI === q ? function(e, t, n) {
				return !(t.namespaceURI === na && !ic[n]) && !(t.namespaceURI === sr && !nc[n]) && !dc[e] && (ac[e] || !uc[e]);
			}(n, t, r) : !(Z !== "application/xhtml+xml" || !ds[e.namespaceURI]));
		}(e) || (r === "noscript" || r === "noembed" || r === "noframes") && K(is, e.innerHTML)) return el(e), !0;
		if (st && e.nodeType === 3) {
			let t = ll(e.textContent);
			e.textContent !== t && (dr(n.removed, { element: e.cloneNode() }), e.textContent = t);
		}
		return nu(F.afterSanitizeElements, e, null), au(e, t);
	}, su = function(e, t, n) {
		if (nt[t] || ol(t, e) || an && (t === "id" || t === "name") && (n in r || n in sc)) return !1;
		let i = z[t] || V.attributeCheck instanceof Function && V.attributeCheck(t, e);
		return !(!it || !K(se, t)) || !(!rt || !K(ce, t)) || (i ? !(!ar[t] && !K(L, ai(n, ue, "")) && (t !== "src" && t !== "xlink:href" && t !== "href" || e === "script" || oi(n, "data:") !== 0 || !nr[e]) && (!at || K(le, ai(n, ue, ""))) && n) : lu(e) && ru(B.tagNameCheck, e) && ru(B.attributeNameCheck, t, e) || t === "is" && B.allowCustomizedBuiltInElements && ru(B.tagNameCheck, n));
	}, cu = J({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), lu = function(e) {
		return !cu[ni(e)] && K(I, e);
	}, uu = function(e, t, n, r) {
		if (E && typeof d == "object" && typeof d.getAttributeType == "function" && !n) switch (d.getAttributeType(e, t)) {
			case "TrustedHTML": return j(r);
			case "TrustedScriptURL": return function(e) {
				ee(), A++;
				try {
					return E.createScriptURL(e);
				} finally {
					A--;
				}
			}(r);
		}
		return r;
	}, du = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !dl(e) || (el(e), !1);
		} catch {
			return rl(t, e), !1;
		}
	}, ed = function(e, t) {
		if (nu(F.beforeSanitizeAttributes, e, null), au(e, t)) return;
		let r = e.attributes;
		if (!r || dl(e)) return;
		z = iu(F.uponSanitizeAttribute, z, et, dt);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: z,
			forceKeepAttr: void 0
		}, a = r.length, o = $(e.nodeName);
		for (; a--;) {
			let t = r[a], s = t.name, c = t.namespaceURI, l = t.value, u = $(s), d = s === "value" ? l : si(l), f = !1;
			i.attrName = u, i.attrValue = d, i.keepAttr = !0, i.forceKeepAttr = void 0, nu(F.uponSanitizeAttribute, e, i), d = i.attrValue, !on || u !== "id" && u !== "name" || oi(d, sn) === 0 || (rl(s, e, t), d = sn + d, f = !0), H && K(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, d) || u === "attributename" && ii(d, "href") ? rl(s, e, t) : i.forceKeepAttr || (!i.keepAttr || !ot && K(as, d) ? rl(s, e, t) : (st && (d = ll(d)), su(o, u, d) ? (d = uu(o, u, c, d)) !== l && du(e, s, c, d) && f && ur(n.removed) : rl(s, e, t)));
		}
		nu(F.afterSanitizeAttributes, e, null), au(e, t);
	}, td = function(e) {
		let t = null, n = cl(e);
		for (nu(F.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (nu(F.uponSanitizeShadowNode, t, null), ou(t, e), ed(t, e), eu(t.content) && td(t.content), w(t) === 1) {
			let e = y(t);
			eu(e) && (nd(e), td(e));
		}
		nu(F.afterSanitizeShadowDOM, e, null);
	}, nd = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				td(e.shadow);
				continue;
			}
			let n = e.node, r = w(n) === 1, i = _(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = S ? S(n) : null;
				if (typeof e == "string" && $(e) === "template") {
					let e = n.content;
					eu(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = y(n);
				eu(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return n.sanitize = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = null, a = null, o = null, s = null;
		if ((os = !e) && (e = "<!-->"), typeof e != "string" && !tu(e) && typeof (e = function(e) {
			switch (typeof e) {
				case "string": return e;
				case "number": return ci(e);
				case "boolean": return li(e);
				case "bigint": return ui ? ui(e) : "0";
				case "symbol": return di ? di(e) : "Symbol()";
				case "undefined":
				default: return ea(e);
				case "function":
				case "object": {
					if (e === null) return ea(e);
					let t = e, n = X(t, "toString");
					if (typeof n == "function") {
						let e = n(t);
						return typeof e == "string" ? e : ea(e);
					}
					return ea(e);
				}
			}
		}(e)) != "string") throw ta("dirty is not a string, aborting");
		if (!n.isSupported) return e;
		lt ? (R = ut, z = dt) : lc(t), (F.uponSanitizeElement.length > 0 || F.uponSanitizeAttribute.length > 0) && (R = Y(R)), F.uponSanitizeAttribute.length > 0 && (z = Y(z)), n.removed = [];
		let c = ln && typeof e != "string" && tu(e);
		if (c) {
			(function(e) {
				if (!H) return;
				let t = [e];
				for (; t.length > 0;) {
					let e = t.pop(), n = w(e);
					if (n === 7 || n === 8 && K(rs, e.data)) {
						try {
							m(e);
						} catch {}
						continue;
					}
					if (n === 1) {
						let t = $(T(e));
						try {
							e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"), e.hasAttribute && e.hasAttribute("for") && ol("for", t) && e.removeAttribute("for");
						} catch {}
					}
					let r = _(e);
					if (r) for (let e = r.length - 1; e >= 0; --e) t.push(r[e]);
				}
			})(e);
			let t = T(e);
			if (typeof t == "string") {
				let n = $(t);
				if (!R[n] || tt[n]) throw nl(e), ta("root node is forbidden and cannot be sanitized in-place");
			}
			if (dl(e)) throw nl(e), ta("root node is clobbered and cannot be sanitized in-place");
			try {
				nd(e);
			} catch (t) {
				throw nl(e), t;
			}
		} else if (tu(e)) r = sl("<!---->"), (a = r.ownerDocument.importNode(e, !0)).nodeType === 1 && a.nodeName === "BODY" || a.nodeName === "HTML" ? r = a : r.appendChild(a), nd(r);
		else {
			if (!tn && !st && !ct && e.indexOf("<") === -1) return E && rn ? j(e) : e;
			if (!(r = sl(e))) return tn ? null : rn ? O : "";
		}
		r && en && el(r.firstChild);
		let l = c ? e : r;
		try {
			let e = cl(l);
			for (; o = e.nextNode();) ou(o, l), ed(o, l), eu(o.content) && td(o.content);
		} catch (t) {
			throw c && (nl(e), cr(n.removed, (e) => {
				e.element && al(e.element);
			})), t;
		}
		if (c) {
			let t = !1;
			if (cr(n.removed, (n) => {
				n.element && (n.element === e && (t = !0), al(n.element));
			}), t) throw ta("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return st && ul(e), e;
		}
		if (tn) {
			if (st && ul(r), nn) for (s = N.call(r.ownerDocument); r.firstChild;) s.appendChild(r.firstChild);
			else s = r;
			return (z.shadowroot || z.shadowrootmode) && (s = re.call(i, s, !0)), s;
		}
		let u = ct ? r.outerHTML : r.innerHTML;
		return ct && R["!doctype"] && r.ownerDocument && r.ownerDocument.doctype && r.ownerDocument.doctype.name && K(es, r.ownerDocument.doctype.name) && (u = "<!DOCTYPE " + r.ownerDocument.doctype.name + ">\n" + u), st && (u = ll(u)), E && rn ? j(u) : u;
	}, n.setConfig = function() {
		lc(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), lt = !0, ut = R, dt = z;
	}, n.clearConfig = function() {
		oc = null, lt = !1, ut = null, dt = null, E = D, O = "";
	}, n.isValidAttribute = function(e, t, n) {
		oc || lc({});
		let r = $(e), i = $(t);
		return su(r, i, n);
	}, n.addHook = function(e, t) {
		typeof t == "function" && G(F, e) && dr(F[e], t);
	}, n.removeHook = function(e, t) {
		if (G(F, e)) {
			if (t !== void 0) {
				let n = lr(F[e], t);
				return n === -1 ? void 0 : ei(F[e], n, 1)[0];
			}
			return ur(F[e]);
		}
	}, n.removeHooks = function(e) {
		G(F, e) && (F[e] = []);
	}, n.removeAllHooks = function() {
		F = {
			afterSanitizeAttributes: [],
			afterSanitizeElements: [],
			afterSanitizeShadowDOM: [],
			beforeSanitizeAttributes: [],
			beforeSanitizeElements: [],
			beforeSanitizeShadowDOM: [],
			uponSanitizeAttribute: [],
			uponSanitizeElement: [],
			uponSanitizeShadowNode: []
		};
	}, n;
}(), ec = (e, t, n = {}) => {
	let r;
	r = t === "click" ? MouseEvent : t === "change" ? Event : t.includes("focus") ? FocusEvent : UIEvent;
	let i = new r(t, {
		bubbles: !0,
		cancelable: !1,
		...n
	});
	e.dispatchEvent(i);
}, tc = (e) => ec(e, "click"), nc = (e) => ec(e, "change"), rc = (e) => ec(e, "modalclose"), ic = (e, t) => e[t] === void 0 ? e.getAttribute(t) : e[t], ac = (e, t) => e?.classList.contains(t), Z = (e, t) => e?.classList.add(t), Q = (e, t) => e?.classList.remove(t), $ = {
	data: null,
	searchable: !0,
	showSelectedItems: !0,
	placeholder: "Select an option",
	searchtext: "Search",
	selectedtext: "selected",
	hideSelect: !0
}, oc = class {
	constructor(e, t = {}) {
		if (!e) throw Error("No element provided to NiceSelect");
		if (!(e instanceof Element)) throw Error("Invalid element provided to NiceSelect - must be a valid DOM element");
		this.el = e, this.el._niceSelect = this, this.config = {
			...$,
			...t
		}, this.data = this.config.data, this.selectedOptions = [], this.placeholder = ic(this.el, "placeholder") || this.config.placeholder, this.searchtext = ic(this.el, "searchtext") || this.config.searchtext, this.selectedtext = ic(this.el, "selectedtext") || this.config.selectedtext, this.dropdown = null, this.selectionList = null, this.multiple = ic(this.el, "multiple"), this.disabled = ic(this.el, "disabled"), this.#e(), this.#c();
	}
	update(e = "") {
		let t = this;
		e != "" && (t = e.target._niceSelect), t.#h();
	}
	disable() {
		this.disabled || (this.disabled = !0, Z(this.dropdown, "disabled"));
	}
	enable() {
		this.disabled && (this.disabled = !1, Q(this.dropdown, "disabled"));
	}
	clear() {
		this.#m(), this.selectedOptions = [], this.#i(), this.update(), nc(this.el);
	}
	destroy() {
		this.selectionList && this.#S(), this.dropdown && (this.dropdown.remove(), this.el.classList.remove("hidden-select"));
	}
	focus(e = "") {
		var t;
		if (ac(this.dropdown, "open") ? this.multiple ? e === this.dropdown.querySelector(".multiple-options") && (Q(this.dropdown, "open"), rc(this.el)) : (Q(this.dropdown, "open"), rc(this.el)) : (Z(this.dropdown, "open"), t = this.el, ec(t, "modalopen")), ac(this.dropdown, "open")) {
			let e = this.dropdown.querySelector(".nice-select-search");
			e && (e.value = "", e.focus());
			let t = this.dropdown.querySelector(".focus");
			t && Q(t, "focus");
			let n = this.dropdown.querySelector(".selected");
			n && Z(n, "focus"), this.dropdown.querySelectorAll("ul li").forEach((e) => e.style.display = "");
		} else this.dropdown.focus();
	}
	#e(e = !0) {
		this.data ? this.#t(this.data) : this.#n(e), this.el.classList.remove("hidden-select"), this.#r(), this.config.hideSelect && this.el.classList.add("hidden-select"), this.#l();
	}
	#t(e) {
		this.options = e.map((e) => ({
			data: e,
			attributes: {
				selected: !!e.selected,
				disabled: !!e.disabled,
				optgroup: e.value === "optgroup"
			}
		}));
	}
	#n(e) {
		let t = Array.from(this.el.querySelectorAll("option,optgroup")), n = [], r = [];
		this.data = t.map((t) => {
			let i, a = t.selected;
			e && t.selected && !t.defaultSelected && (a = !1), i = t.tagName === "OPTGROUP" ? {
				text: t.label,
				value: "optgroup"
			} : {
				text: ds.sanitize(t.dataset.display ?? t.innerText, { USE_PROFILES: { html: !0 } }),
				value: t.value,
				extra: t.dataset.extra,
				selected: a,
				disabled: t.disabled
			};
			let o = {
				selected: a,
				disabled: t.disabled,
				optgroup: t.tagName === "OPTGROUP"
			}, s = {
				data: i,
				attributes: o,
				element: null
			};
			return n.push(s), o.selected && r.push(s), i;
		}), this.options = n, this.selectedOptions = r;
	}
	#r() {
		let e = [
			"nice-select",
			ic(this.el, "class") || "",
			this.disabled ? "disabled" : "",
			this.multiple ? "has-multiple" : ""
		].filter(Boolean), t = this.config.searchable ? `
      <div class="nice-select-search-box">
        <input type="text" class="nice-select-search" placeholder="${this.searchtext}..." title="search"/>
      </div>
    ` : "", n = `
      <div class="${e.join(" ")}" tabindex="${this.disabled ? "" : 0}">
        <span class="${this.multiple ? "multiple-options" : "current"}"></span>
        <div class="nice-select-dropdown">
          ${t}
          <ul class="list"></ul>
        </div>
      </div>
    `;
		this.el.insertAdjacentHTML("afterend", n), this.dropdown = this.el.nextElementSibling, this.#i(), this.#a();
	}
	#i() {
		if (this.multiple) {
			let e = "";
			window.getComputedStyle(this.dropdown).width === "auto" || this.selectedOptions.length < 2 ? (this.selectedOptions.forEach((t, n, r) => {
				let i = t.data.text;
				n !== r.length - 1 && (i += ", ");
				let a = document.createElement("span");
				a.classList.add("current"), a.textContent = i, e += a.outerHTML;
			}), e ||= this.placeholder) : e = `${this.selectedOptions.length} ${this.selectedtext}`, this.dropdown.querySelector(".multiple-options").innerHTML = ds.sanitize(e, { USE_PROFILES: { html: !0 } });
		} else {
			let e = this.selectedOptions.length > 0 ? this.selectedOptions[0].data.text : this.placeholder;
			this.dropdown.querySelector(".current").textContent = e;
		}
	}
	#a() {
		let e = this.dropdown.querySelector("ul");
		this.options.forEach((t) => {
			this.multiple && this.config.showSelectedItems && this.#C(t), e.appendChild(this.#o(t));
		});
	}
	#o(e) {
		let t = document.createElement("li");
		if (t.innerHTML = ds.sanitize(e.data.text, { USE_PROFILES: { html: !0 } }), e.data.extra !== void 0 && t.appendChild(this.#s(e.data.extra)), e.attributes.optgroup) Z(t, "optgroup");
		else {
			t.setAttribute("data-value", e.data.value);
			let n = ["option"];
			e.attributes.selected && n.push("selected"), e.attributes.disabled && n.push("disabled"), t.classList.add(...n), t.addEventListener("click", (t) => this.#f(e, t));
		}
		return e.element = t, t;
	}
	#s(e) {
		let t = document.createElement("span");
		return t.innerHTML = ds.sanitize(e, { USE_PROFILES: { html: !0 } }), Z(t, "extra"), t;
	}
	#c() {
		this.el.addEventListener("invalid", () => this.#x("invalid")), window.addEventListener("click", (e) => this.#_(e)), this.el.addEventListener("change", this.update);
	}
	#l() {
		this.dropdown.addEventListener("click", (e) => this.#d(e)), this.dropdown.addEventListener("keydown", (e) => this.#v(e)), this.dropdown.addEventListener("focusin", () => {
			return e = this.el, ec(e, "focusin");
			var e;
		}), this.dropdown.addEventListener("focusout", () => {
			return e = this.el, ec(e, "focusout");
			var e;
		}), this.config.searchable && this.#u();
	}
	#u() {
		let e = this.dropdown.querySelector(".nice-select-search");
		e && (e.addEventListener("click", (e) => e.stopPropagation()), e.addEventListener("input", (e) => this.onSearchChanged(e)));
	}
	#d(e) {
		e.preventDefault(), this.focus(e.target);
	}
	#f(e, t) {
		let n = t.currentTarget;
		if (!ac(n, "disabled")) {
			if (this.multiple) {
				let t;
				ac(n, "selected") ? (t = !1, Q(n, "selected"), this.selectedOptions = this.selectedOptions.filter((t) => t.data !== e.data)) : (t = !0, Z(n, "selected"), this.selectedOptions.push(e)), e.data.selected = t, e.attributes.selected = t;
			} else {
				this.dropdown.querySelectorAll("li.selected").forEach((e) => Q(e, "selected")), Z(n, "selected"), this.selectedOptions = [e];
				let t = this.options.find((e) => e.attributes.selected);
				t && (t.data.selected = !1, t.attributes.selected = !1), e.data.selected = !0, e.attributes.selected = !0;
			}
			this.#i(), this.#p(), this.#g();
		}
	}
	#p() {
		let e = this.el;
		this.selectedOptions.length > 0 ? e.value = this.selectedOptions[0].data.value : (e.value = "", e.selectedIndex = -1), this.options.forEach((t) => {
			let n = Array.from(e.options).find((e) => String(e.dataset.display || e.textContent).trim().toLowerCase() === String(t.data.text).trim().toLowerCase());
			(n ??= Array.from(e.options).find((e) => String(e.value).trim().toLowerCase() === String(t.data.value).trim().toLowerCase())) == null ? console.warn(`No matching option found for value: "${t.data.value}" in select element`, e) : t.attributes.selected ? n.selected = !0 : n.selected = !1;
		}), e.removeEventListener("change", this.update), nc(e), e.addEventListener("change", this.update);
	}
	#m() {
		if (this.multiple) {
			let e = this.el;
			this.selectedOptions.forEach((t) => {
				let n = e.querySelector(`option[value="${t.data.value}"]`);
				n && (n.selected = !1);
			});
		} else this.selectedOptions.length > 0 && (this.el.selectedIndex = -1);
		nc(this.el);
	}
	#h() {
		if (this.dropdown) {
			let e = ac(this.dropdown, "open");
			this.#S(), this.dropdown.remove(), this.data = null, this.#e(!1), e && tc(this.dropdown);
		}
		ic(this.el, "disabled") ? this.disable() : this.enable();
	}
	#g() {
		this.config.showSelectedItems && (this.#S(), this.selectedOptions.forEach((e) => {
			this.#C(e);
		}));
	}
	#_(e) {
		this.dropdown.contains(e.target) || (Q(this.dropdown, "open"), rc(this.el));
	}
	#v(e) {
		let t = this.dropdown.querySelector(".focus"), n = ac(this.dropdown, "open");
		if (e.key === "Enter") tc(n ? t : this.dropdown);
		else if (e.key === "ArrowDown") {
			if (n) {
				let e = this.#y(t);
				e && (t && Q(t, "focus"), Z(e, "focus"));
			} else tc(this.dropdown);
			e.preventDefault();
		} else if (e.key === "ArrowUp") {
			if (n) {
				let e = this.#b(t);
				e && (t && Q(t, "focus"), Z(e, "focus"));
			} else tc(this.dropdown);
			e.preventDefault();
		} else if (e.key === "Escape" && n) tc(this.dropdown);
		else if ((e.key === " " || e.key === "Spacebar") && n) return !1;
		let r = this.dropdown.querySelector(".focus");
		return r && r.scrollIntoView({ block: "center" }), !1;
	}
	#y(e) {
		let t = e ? e.nextElementSibling : this.dropdown.querySelector(".list .option");
		for (; t;) {
			if (!ac(t, "disabled") && t.style.display !== "none") return t;
			t = t.nextElementSibling;
		}
		return null;
	}
	#b(e) {
		let t = e ? e.previousElementSibling : this.dropdown.querySelector(".list .option:last-child");
		for (; t;) {
			if (!ac(t, "disabled") && t.style.display !== "none") return t;
			t = t.previousElementSibling;
		}
		return null;
	}
	onSearchChanged(e) {
		let t = e.target.value.toLowerCase();
		t === "" ? this.options.forEach((e) => e.element.style.display = "") : ac(this.dropdown, "open") && this.options.forEach((e) => {
			e.element.style.display = e.data.text.toLowerCase().includes(t) ? "" : "none";
		}), this.dropdown.querySelectorAll(".focus").forEach((e) => Q(e, "focus"));
		let n = this.#y(null);
		n && Z(n, "focus");
	}
	#x(e) {
		e === "invalid" ? (Z(this.dropdown, "invalid"), Q(this.dropdown, "valid")) : (Z(this.dropdown, "valid"), Q(this.dropdown, "invalid"));
	}
	#S() {
		this.selectionList != null && (this.selectionList.remove(), this.selectionList = null);
	}
	#C(e) {
		if (!this.multiple || e.data.disabled || e.data.value == "" || !e.attributes.selected) return;
		if (this.selectionList == null) this.selectionList = document.createElement("ul"), this.selectionList.classList.add("select-selection-list"), this.el.after(this.selectionList);
		else if (this.selectionList.querySelector(`[data-value="${e.data.value}"]`) != null) return;
		let t = document.createElement("li");
		t.classList.add("select-selection"), t.dataset.value = e.data.value;
		let n = document.createElement("button");
		n.classList.add("small", "remove-select-selection");
		let r = document.createElement("span");
		r.classList.add("remove-select-selection"), r.textContent = "x", n.appendChild(r), t.appendChild(n), (r = document.createElement("span")).classList.add("selected-name"), r.textContent = e.data.text, t.appendChild(r), this.selectionList.appendChild(t), t.querySelectorAll(".remove-select-selection").forEach((e) => e.addEventListener("click", this.#w.bind(this)));
	}
	#w(e) {
		if (this.selectionList == null || (e.target != null && (e = e.target), e.matches == null || !e.matches(".remove-select-selection"))) return;
		let t = e.closest("li.select-selection"), n = this.options.find((e) => e.data.value === t.dataset.value).element;
		n && n.matches(".selected") && n.click();
	}
}, 
// src/containers/utils/nice-select.js
sc = {
	searchable: !1,
	showSelectedItems: !1
}, cc = (e, t) => {
	new oc(e, sc).update();
	let n = (e) => {
		e.stopPropagation(), t(e);
	};
	e.addEventListener("change", n), e._niceSelectChange = n;
}, lc = (e) => {
	document.querySelectorAll(e.selector).forEach((e) => {
		e._niceSelect?.destroy(), delete e._niceSelect, e.removeEventListener("change", oc.prototype.update), e._niceSelectChange && (e.removeEventListener("change", e._niceSelectChange), delete e._niceSelectChange);
	});
}, uc = (e) => {
	lc(e), document.querySelectorAll(e.selector).forEach((t) => cc(t, e.func));
}, dc = (e) => {
	document.querySelectorAll(e.selector).forEach((t) => {
		((e) => e.nextElementSibling?.classList.contains("nice-select"))(t) || cc(t, e.func);
	});
}, 
// src/containers/simple-details.jsx
el, tl = class extends ie {
	constructor(e) {
		super(e), el = this.props.entityNamePlural || `${this.props.entityName}s`;
		let t = {
			spinner: !0,
			[this.props.entityName]: this.props.initialEntity,
			[`${this.props.entityName}Saved`]: this.props.initialEntity,
			errors: [],
			copyModalOpen: !1
		};
		this.props.fetchData && this.props.fetchData.forEach((e) => {
			t[e] = [];
		}), this.state = t;
	}
	componentDidMount() {
		let { entityName: e, fetchData: t } = this.props, [n, r] = P();
		fetch(`/api/${r}/${n}`).then((e) => e.json()).then((n) => {
			let r = {
				spinner: !1,
				[e]: n[e],
				[`${e}Saved`]: N(n[e]),
				changesToSave: !1
			};
			t && t.forEach((e) => {
				r[e] = n[e];
			}), this.setState(r, () => {
				dc({
					selector: "select",
					func: I.changeDropdownField.bind(this)
				});
			});
		});
	}
	changeFieldArgs() {
		return { changesFunction: this.checkForChanges.bind(this) };
	}
	checkForChanges() {
		return !rn(this.state[this.props.entityName], this.state[`${this.props.entityName}Saved`]);
	}
	clickSave() {
		let { entityName: e, csrfToken: t, fields: n } = this.props, r = null;
		if (t) {
			let e = document.querySelector("meta[name=\"csrf-token\"]");
			e && (r = e.getAttribute("content"));
		}
		this.setState({
			spinner: !0,
			justSaved: !0
		}, () => {
			let [t, i] = P(), a = ((e, t) => (t.flat().forEach((t) => {
				t.removeFinanceSymbols && (e[t.property] = A(e[t.property]));
			}), e))(this.state[e], n);
			fetch(`/api/${i}/${t}`, {
				method: "PATCH",
				headers: {
					"x-csrf-token": r,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ [d(e)]: E(a) })
			}).then(async (t) => {
				let n = await t.json();
				if (!t.ok) return Promise.reject(n);
				let r = n[e];
				this.setState({
					spinner: !1,
					[e]: r,
					[`${e}Saved`]: N(r),
					changesToSave: !1
				});
			}).catch((e) => {
				let { errors: t } = e;
				this.setState({
					spinner: !1,
					errors: t
				});
			});
		});
	}
	removeFinanceSymbols(e) {
		return this.props.fields.flat().forEach((t) => {
			t.removeFinanceSymbols && (e[t.property] = A(e[t.property]));
		}), e;
	}
	clickCopy() {
		this.setState({ copyModalOpen: !0 });
	}
	render() {
		let { hideDeleteButton: e, entityName: t, header: n, fields: r, copy: i } = this.props, { spinner: a, justSaved: o, changesToSave: l } = this.state, u = k.Children.map(this.props.children, (e) => k.cloneElement(e, {
			entityName: t,
			entityNamePlural: el,
			initialEntity: this.state[`${t}Saved`]
		}));
		return /* @__PURE__ */ c("div", {
			className: "handy-component details-component",
			children: [
				/* @__PURE__ */ s("h1", { children: n || `${M(t)} Details` }),
				/* @__PURE__ */ c("div", {
					className: "white-box",
					children: [
						r.map((e, t) => /* @__PURE__ */ s("div", {
							className: "row",
							children: e.map((e, t) => /* @__PURE__ */ s("div", { children: this.renderField(e) }, t))
						}, t)),
						/* @__PURE__ */ c("div", { children: [
							/* @__PURE__ */ s(et, {
								justSaved: o,
								changesToSave: l,
								disabled: a,
								onClick: () => {
									this.clickSave();
								}
							}),
							!e && /* @__PURE__ */ s(z, {
								entityName: t,
								confirmDelete: I.confirmDelete.bind(this, {
									callback: this.props.customDeletePath || this.props.deleteCallback ? this.deleteCallback.bind(this) : null,
									csrfToken: this.props.csrfToken
								})
							}),
							i && /* @__PURE__ */ s(L, {
								float: !0,
								margin: !0,
								text: "Copy",
								disabled: a,
								onClick: () => {
									this.clickCopy();
								}
							})
						] }),
						/* @__PURE__ */ s(V, { visible: a }),
						/* @__PURE__ */ s(nt, { visible: a })
					]
				}),
				this.renderCopyModal.call(this, u)
			]
		});
	}
	renderField(e) {
		switch (e.entity = this.props.entityName, e.type) {
			case "dropdown": return I.renderDropDown.bind(this)(e);
			case "switch": return I.renderSwitch.bind(this)(e);
			default: return I.renderField.bind(this)(e);
		}
	}
	deleteCallback() {
		let { deleteCallback: e, customDeletePath: t } = this.props;
		e ? e.call(this) : window.location.pathname = t;
	}
	renderCopyModal(e) {
		if (this.props.children) return /* @__PURE__ */ s(a, {
			isOpen: this.state.copyModalOpen,
			onRequestClose: _.closeModals.bind(this),
			contentLabel: "Modal",
			style: _.modalStyles(this.props.modalDimensions, this.props.modalRows),
			children: e
		});
	}
}, 
// src/containers/utils/mutate.js
nl = (e, t) => {
	let n = e.indexOf(t);
	return n >= 0 && e.splice(n, 1), e;
}, 
// src/containers/search-criteria.jsx
rl = class extends ie {
	constructor(e) {
		super(e), this.state = {
			criteria: {},
			buttonText: Object.keys(this.props.criteria).length > 0 ? "Update Search" : "Search"
		};
	}
	componentDidMount() {
		this.props.criteria ? this.setState({ criteria: this.props.criteria }, () => {
			this.setupNiceSelectIfNeeded();
		}) : this.setupNiceSelectIfNeeded();
		let e = this.props.fields.filter((e) => e.type === "modal");
		e.length > 0 && this.fetchDynamicData(e);
	}
	setupNiceSelectIfNeeded() {
		this.niceSelectRequired() && dc({
			selector: "select",
			func: this.updateField.bind(this)
		});
	}
	niceSelectRequired() {
		return this.props.fields.filter((e) => ["static dropdown", "yes/no"].indexOf(e.type) > -1).length > 0;
	}
	fetchDynamicData(e) {
		this.setState({ spinner: !0 }), fetch(`/api/${d(this.props.entityNamePlural)}/new`).then((e) => e.json()).then((t) => {
			let n = { spinner: !1 };
			e.forEach((e) => {
				n[e.responseArrayName] = t[e.responseArrayName];
			}), this.setState(n, () => {
				this.setupNiceSelectIfNeeded();
			});
		});
	}
	validateCriteria(e) {
		for (let [t, n] of Object.entries(e)) if (n.minValue) {
			let { minValue: r, maxValue: i } = n;
			(on(r) == 0 || on(i) == 0 || +i < +r) && delete e[t];
		} else if (n.startDate) {
			let { startDate: r, endDate: i } = n;
			(an(r) == 0 || an(i) == 0 || Date.parse(r) > Date.parse(i)) && delete e[t];
		} else if (Array.isArray(n.value)) n.value.length === 0 && delete e[t];
		else if (n.hasOwnProperty("value")) {
			let r = n.value.toString().trim();
			r === "" ? delete e[t] : e[t].value = r;
		}
		return e;
	}
	clickSearch() {
		let e = this.validateCriteria(this.state.criteria);
		this.props.callback.call(this, e);
	}
	updateField(e) {
		let t = e.target.dataset.field, n = e.target.value, { criteria: r } = this.state;
		r[t].value = n, this.setState({ criteria: r });
	}
	updateRangeField(e, t) {
		let n = t.target.dataset.field, r = t.target.value, { criteria: i } = this.state;
		i[n][e] = r, this.setState({ criteria: i });
	}
	updateCheckbox(e, t) {
		let n = t.target.checked, r = `div[data-test-field="${e.name}"] select`, { criteria: i } = this.state;
		n ? i[e.name] = this.initializeObject(e) : (this.niceSelectRequired() && lc({ selector: r }), delete i[e.name]), this.setState({ criteria: i }, () => {
			n && this.niceSelectRequired() && dc({
				selector: r,
				func: this.updateField.bind(this)
			});
		});
	}
	updateOptionCheckbox(e, t, n) {
		let r = n.target.checked, { criteria: i } = this.state, a = i[e.name].value;
		r ? a.push(t.value) : nl(a, t.value), this.setState({ criteria: i });
	}
	initializeObject(e) {
		let { name: t, dbName: n } = e, r = {};
		switch (e.type) {
			case "number range":
				r.minValue = 0, r.maxValue = 1;
				break;
			case "date range":
				let t = /* @__PURE__ */ new Date();
				r.startDate = ee(t), r.endDate = ee(t);
				break;
			case "static dropdown":
				r.value = e.options[0].value;
				break;
			case "checkboxes":
				r.value = [];
				break;
			case "yes/no":
				r.value = "true";
				break;
			case "modal":
				let n = this.state[e.responseArrayName][0];
				r.value = n.id, r.text = n[e.optionDisplayProperty];
				break;
			default: r.value = "", e.fuzzy && (r.fuzzy = !0);
		}
		return n && (r.dbName = n), r;
	}
	isFieldActive(e) {
		let { criteria: t } = this.state, n = Object.keys(t).indexOf(e.name) > -1;
		switch (e.type) {
			case "number range": return n && Object.keys(t[e.name]).indexOf("minValue") > -1;
			case "date range": return n && Object.keys(t[e.name]).indexOf("startDate") > -1;
			default: return n && Object.keys(t[e.name]).indexOf("value") > -1;
		}
	}
	selectModalOption(e, t, n) {
		let { criteria: r } = this.state;
		r[e.name].value = t.id, r[e.name].text = t[e.optionDisplayProperty];
		let i = {
			criteria: r,
			[n]: !1
		};
		this.setState(i);
	}
	render() {
		let { spinner: e, buttonText: t } = this.state;
		return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
			className: "jsx-3038032855 search-criteria handy-component admin-modal",
			children: [
				/* @__PURE__ */ c("form", {
					className: "jsx-3038032855 white-box",
					children: [
						this.renderFields(),
						/* @__PURE__ */ s("hr", { className: "jsx-3038032855" }),
						/* @__PURE__ */ s(L, {
							onClick: () => this.clickSearch(),
							text: t,
							disabled: e,
							submit: !0
						})
					]
				}),
				/* @__PURE__ */ s(V, { visible: e }),
				/* @__PURE__ */ s(nt, { visible: e })
			]
		}), /* @__PURE__ */ s(D, {
			id: "3038032855",
			children: ["hr.jsx-3038032855{margin-left:-32px;width:calc(100% + 64px);margin-bottom:30px;}"]
		})] });
	}
	renderFields() {
		return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
			style: { height: this.props.rows * 119 },
			className: "jsx-749171507 fields-container",
			children: this.props.fields.map((e) => {
				let t = this.isFieldActive(e);
				return /* @__PURE__ */ s("div", {
					"data-test-field": e.name,
					className: "jsx-749171507 " + ((t ? "" : "disabled") || ""),
					children: /* @__PURE__ */ c("div", {
						className: "jsx-749171507 row",
						children: [/* @__PURE__ */ s("div", {
							className: "jsx-749171507 col-xs-2",
							children: /* @__PURE__ */ s("div", {
								className: "jsx-749171507 switch-container",
								children: _.renderSwitchComponent({
									onChange: this.updateCheckbox.bind(this, e),
									checked: t,
									property: e.name
								})
							})
						}), this.renderField.call(this, e, t)]
					})
				}, `${e.name}${e.type === "number range" ? "-range" : ""}`);
			})
		}), /* @__PURE__ */ s(D, {
			id: "749171507",
			children: [
				".fields-container.jsx-749171507{overflow:scroll;}",
				".row.jsx-749171507{margin-left:0;margin-right:0;}",
				".disabled.jsx-749171507 h2.jsx-749171507{color:lightgray;}",
				".switch-container.jsx-749171507{margin-top:33px;}"
			]
		})] });
	}
	renderField(e, t) {
		let { criteria: n } = this.state, r = e.columnHeader || M(e.name), i = n[e.name] && n[e.name].hasOwnProperty("value") ? n[e.name].value : "", a = n[e.name] && n[e.name].hasOwnProperty("text") ? n[e.name].text : "";
		switch (e.type) {
			case "yes/no": return t ? /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ c("select", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t,
						children: [/* @__PURE__ */ s("option", {
							value: "t",
							children: "Yes"
						}), /* @__PURE__ */ s("option", {
							value: "f",
							children: "No"
						})]
					}),
					/* @__PURE__ */ s("div", { className: "no-dropdown-field-error" })
				]
			}) : /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ s("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ s("div", { className: "no-field-error" })
				]
			});
			case "static dropdown": return t ? /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ s("select", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t,
						children: this.renderOptions(e.options)
					}),
					/* @__PURE__ */ s("div", { className: "no-dropdown-field-error" })
				]
			}) : /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ s("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ s("div", { className: "no-field-error" })
				]
			});
			case "checkboxes": return t ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				className: `jsx-966757463 col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ s("h2", {
						className: "jsx-966757463",
						children: r
					}),
					/* @__PURE__ */ s("div", {
						className: "jsx-966757463 checkboxes-container",
						children: this.renderCheckboxes(e)
					}),
					/* @__PURE__ */ s("div", { className: "jsx-966757463 no-field-error" })
				]
			}), /* @__PURE__ */ s(D, {
				id: "966757463",
				children: [".checkboxes-container.jsx-966757463{border:1px solid #E4E9ED;border-radius:3px;padding:15px;padding-bottom:7px;}"]
			})] }) : /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ s("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ s("div", { className: "no-field-error" })
				]
			});
			case "modal":
				let l = `${e.name}sModalOpen`;
				return /* @__PURE__ */ c(o, { children: [
					/* @__PURE__ */ c("div", {
						className: `col-xs-${e.columnWidth} `,
						children: [
							/* @__PURE__ */ s("h2", { children: r }),
							/* @__PURE__ */ s("input", {
								onChange: this.updateField.bind(this),
								"data-field": e.name,
								value: a,
								disabled: !t,
								readOnly: !0
							}),
							/* @__PURE__ */ s("div", { className: "no-field-error" })
						]
					}),
					t ? /* @__PURE__ */ s("div", {
						className: "col-xs-1 select-from-modal",
						onClick: _.changeState.bind(this, l, !0)
					}) : null,
					/* @__PURE__ */ s(w, {
						isOpen: this.state[l],
						onClose: _.closeModals.bind(this),
						options: this.state[e.responseArrayName] || [],
						property: e.optionDisplayProperty,
						func: (t) => {
							this.selectModalOption(e, t, l);
						},
						noneOption: !1
					})
				] });
			case "number range":
				let u = n[e.name] && n[e.name].hasOwnProperty("minValue") ? n[e.name].minValue : "", d = n[e.name] && n[e.name].hasOwnProperty("maxValue") ? n[e.name].maxValue : "", f = on(u), p = on(d), m = f && p && +u > +d, h = t && (!f || m), g = t && (!p || m);
				return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
					className: `jsx-455868944 col-xs-${e.columnWidth} `,
					children: [
						/* @__PURE__ */ s("h2", {
							className: "jsx-455868944",
							children: r
						}),
						"Min: ",
						/* @__PURE__ */ s("input", {
							onChange: this.updateRangeField.bind(this, "minValue"),
							"data-field": e.name,
							value: u,
							disabled: !t,
							className: `jsx-455868944 number-range min ${h ? "red" : ""}`
						}),
						"Max: ",
						/* @__PURE__ */ s("input", {
							onChange: this.updateRangeField.bind(this, "maxValue"),
							"data-field": e.name,
							value: d,
							disabled: !t,
							className: `jsx-455868944 number-range max ${g ? "red" : ""}`
						}),
						/* @__PURE__ */ s("div", { className: "jsx-455868944 no-field-error" })
					]
				}), /* @__PURE__ */ s(D, {
					id: "455868944",
					children: [
						".number-range.jsx-455868944{width:100px !important;}",
						".min.jsx-455868944{margin-right:15px;}",
						".red.jsx-455868944{border:solid 1px red !important;}"
					]
				})] });
			case "date range":
				let v = n[e.name] && n[e.name].hasOwnProperty("startDate") ? n[e.name].startDate : "", y = n[e.name] && n[e.name].hasOwnProperty("endDate") ? n[e.name].endDate : "", b = an(v), x = an(y), S = b && x && Date.parse(v) > Date.parse(y), C = t && (!b || S), T = t && (!x || S);
				return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
					className: `jsx-455868944 col-xs-${e.columnWidth} `,
					children: [
						/* @__PURE__ */ s("h2", {
							className: "jsx-455868944",
							children: r
						}),
						"Start Date: ",
						/* @__PURE__ */ s("input", {
							onChange: this.updateRangeField.bind(this, "startDate"),
							"data-field": e.name,
							value: v,
							disabled: !t,
							className: `jsx-455868944 number-range min ${C ? "red" : ""}`
						}),
						"End Date: ",
						/* @__PURE__ */ s("input", {
							onChange: this.updateRangeField.bind(this, "endDate"),
							"data-field": e.name,
							value: y,
							disabled: !t,
							className: `jsx-455868944 number-range max ${T ? "red" : ""}`
						}),
						/* @__PURE__ */ s("div", { className: "jsx-455868944 no-field-error" })
					]
				}), /* @__PURE__ */ s(D, {
					id: "455868944",
					children: [
						".number-range.jsx-455868944{width:100px !important;}",
						".min.jsx-455868944{margin-right:15px;}",
						".red.jsx-455868944{border:solid 1px red !important;}"
					]
				})] });
			default: return /* @__PURE__ */ c("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ s("h2", { children: r }),
					/* @__PURE__ */ s("input", {
						className: "test-input-field",
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ s("div", { className: "no-field-error" })
				]
			});
		}
	}
	renderOptions(e) {
		return e.map((e, t) => /* @__PURE__ */ s("option", {
			value: e.value,
			children: e.text
		}, t));
	}
	renderCheckboxes(e) {
		return e.options.map((t, n) => {
			let r = `box-${e.id}-${n}`;
			return /* @__PURE__ */ c("div", {
				className: "jsx-3435652143",
				children: [/* @__PURE__ */ c("div", {
					className: "jsx-3435652143 checkbox-container",
					children: [/* @__PURE__ */ s("input", {
						id: r,
						type: "checkbox",
						onChange: this.updateOptionCheckbox.bind(this, e, t),
						checked: this.state.criteria[e.name].value.indexOf(t.value) > -1,
						className: "jsx-3435652143"
					}), /* @__PURE__ */ s("label", {
						htmlFor: r,
						className: "jsx-3435652143",
						children: t.text
					})]
				}), /* @__PURE__ */ s(D, {
					id: "3435652143",
					children: [
						".checkbox-container.jsx-3435652143{margin-bottom:8px;}",
						"input.jsx-3435652143,label.jsx-3435652143{display:inline-block;vertical-align:middle;}",
						"label.jsx-3435652143{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}",
						"input.jsx-3435652143{margin:0 !important;margin-right:10px !important;display:inline-block;}"
					]
				})]
			}, n);
		});
	}
}, il = (e, t, n) => {
	Array.isArray(t) ? t.forEach((t, r) => {
		/\[\]$/.test(e) ? n(e, t) : il(`${e}[${typeof t == "object" && t ? r : ""}]`, t, n);
	}) : ((e) => Object.prototype.toString.call(e) === "[object Object]")(t) ? Object.keys(t).forEach((r) => il(`${e}[${r}]`, t[r], n)) : n(e, t);
}, al = (e) => {
	let t = [], n = (e, n) => {
		let r = typeof n == "function" ? n() : n;
		t.push(`${encodeURIComponent(e)}=${encodeURIComponent(r ?? "")}`);
	};
	return Object.keys(e).forEach((t) => il(t, e[t], n)), t.join("&").replace(/%20/g, "+");
}, 
// src/containers/search-index.jsx
ol = class extends ie {
	constructor(e) {
		super(e);
		let t = this.props.entityNamePlural || `${this.props.entityName}s`, n = d(t), r = l(t), i = this.props.columns.map((e) => typeof e == "string" ? { name: e } : e), a = {
			entityNamePlural: t,
			directory: n,
			arrayName: r,
			spinner: !0,
			[r]: [],
			orderByColumn: i[0],
			orderByDir: i[0].sortDir || "asc",
			newEntityModalOpen: !1,
			searchModalOpen: !1,
			columns: i,
			page: 1,
			pages: [],
			searchCriteria: {}
		};
		this.state = a;
	}
	componentDidMount() {
		let { preserveSearchCriteria: e, defaultSearchCriteria: t } = this.props, n = localStorage.getItem(`${this.state.entityNamePlural}SearchCriteria`);
		if (e && n) {
			let e = JSON.parse(n);
			this.setState({ searchCriteria: e }, () => {
				this.fetchEntities();
			});
		} else t ? this.setState({ searchCriteria: t }, () => {
			this.fetchEntities();
		}) : this.fetchEntities();
	}
	componentDidUpdate() {
		_.updateJobModal.call(this);
	}
	fetchEntities() {
		let { batchSize: e, staticSearchCriteria: t } = this.props, { directory: n, page: r, orderByColumn: i, orderByDir: a, searchCriteria: o, arrayName: s } = this.state, c = Object.assign({}, o, t || {}), l = {
			batchSize: e,
			page: r,
			orderBy: i.dbName || d(i.name),
			orderDir: a,
			searchCriteria: c
		};
		fetch(`/api/${n}?${al(E(l))}`).then((e) => e.json()).then((e) => {
			let { morePages: t, pageNumbers: n } = e;
			this.setState({
				spinner: !1,
				[s]: e[s],
				morePages: t,
				pageNumbers: n
			});
		});
	}
	updateIndex(e) {
		this.setState({
			newEntityModalOpen: !1,
			[this.state.arrayName]: e
		});
	}
	changePage(e) {
		this.setState({
			spinner: !0,
			page: e
		}, () => {
			this.fetchEntities();
		});
	}
	columnHeaderClass(e) {
		return e.orderByDisabled ? "" : this.state.orderByColumn === e ? "sort-header-active" : "sort-header-inactive";
	}
	clickHeader(e) {
		if (!e.orderByDisabled) {
			let t;
			t = this.state.orderByColumn.name === e.name ? this.state.orderByDir === "asc" ? "desc" : "asc" : e.sortDir || "asc", this.setState({
				spinner: !0,
				page: 1,
				[this.state.arrayName]: [],
				orderByColumn: e,
				orderByDir: t
			}, () => {
				this.fetchEntities();
			});
		}
	}
	clickExport() {
		let { orderByColumn: e, searchCriteria: t, directory: n } = this.state;
		this.setState({ spinner: !0 });
		let r = {
			order_by: e.dbName || d(e.name),
			order_dir: e.sortDir || "asc",
			search_criteria: E(t)
		};
		fetch(`/api/${n}/export?${al(r)}`).then((e) => e.json()).then((e) => {
			this.setState({
				job: e.job,
				spinner: !1,
				jobModalOpen: !0
			});
		});
	}
	newEntityCallback() {
		this.updateSearchCriteria(this.state.searchCriteria);
	}
	updateSearchCriteria(e) {
		this.setState({
			searchCriteria: e,
			searchModalOpen: !1,
			newEntityModalOpen: !1,
			spinner: !0,
			page: 1,
			[this.state.arrayName]: []
		}, () => {
			this.fetchEntities();
		}), this.props.preserveSearchCriteria && localStorage.setItem(`${this.state.entityNamePlural}SearchCriteria`, JSON.stringify(e));
	}
	render() {
		let { showNewButton: e, showExportButton: t, newButtonText: n, entityName: r, header: i, searchModalRows: a } = this.props, { spinner: o, columns: l, directory: u, arrayName: d, entityNamePlural: f, searchCriteria: p } = this.state, m = Object.keys(p).length > 0, h = k.Children.map(this.props.children, (e) => {
			if (e && e.props.fields) return k.cloneElement(e, {
				callback: this.updateSearchCriteria.bind(this),
				criteria: p,
				rows: a,
				entityNamePlural: f
			});
		}), g = k.Children.map(this.props.children, (e) => {
			if (e && e.props.initialEntity) return k.cloneElement(e, {
				entityName: r,
				entityNamePlural: f,
				callback: this.newEntityCallback.bind(this)
			});
		});
		return /* @__PURE__ */ c("div", {
			className: "jsx-2891025996 search-index handy-component",
			children: [
				/* @__PURE__ */ s("h1", {
					className: "jsx-2891025996",
					children: i || M(f)
				}),
				e && /* @__PURE__ */ s(L, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					text: n || `Add ${M(r)}`,
					onClick: v.clickNew.bind(this)
				}),
				t && /* @__PURE__ */ s(L, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					onClick: this.clickExport.bind(this),
					text: "Export"
				}),
				/* @__PURE__ */ s("a", {
					onClick: _.changeState.bind(this, "searchModalOpen", !this.state.searchModalOpen),
					className: "jsx-2891025996 " + ("btn search-button" + _.renderDisabledButtonClass(this.state.spinner) + (m ? " active" : "") || "")
				}),
				/* @__PURE__ */ c("div", {
					className: "jsx-2891025996 white-box",
					children: [
						/* @__PURE__ */ c("div", {
							className: "jsx-2891025996 top-section",
							children: [
								/* @__PURE__ */ s(V, { visible: o }),
								/* @__PURE__ */ s(nt, { visible: o }),
								/* @__PURE__ */ s("div", {
									className: "jsx-2891025996 horizontal-scroll",
									children: /* @__PURE__ */ c("table", {
										className: "jsx-2891025996 admin-table sortable",
										children: [/* @__PURE__ */ s("thead", {
											className: "jsx-2891025996",
											children: /* @__PURE__ */ s("tr", {
												className: "jsx-2891025996",
												children: l.map((e, t) => /* @__PURE__ */ s("th", {
													style: this.columnWidth(e),
													className: "jsx-2891025996",
													children: /* @__PURE__ */ s("div", {
														onClick: () => {
															this.clickHeader(e);
														},
														className: "jsx-2891025996 " + (this.columnHeaderClass.call(this, e) || ""),
														children: e.header || M(e.name)
													})
												}, t))
											})
										}), /* @__PURE__ */ c("tbody", {
											className: "jsx-2891025996",
											children: [/* @__PURE__ */ s("tr", {
												className: "jsx-2891025996",
												children: l.map((e, t) => /* @__PURE__ */ s("td", { className: "jsx-2891025996" }, t))
											}), this.state[d].map((e, t) => /* @__PURE__ */ s("tr", {
												className: "jsx-2891025996 " + ((this.props.useLinks ? "" : "no-links") || ""),
												children: l.map((t, n) => {
													let r = e[t.name], i = t.convertToLocalTime ? j(/* @__PURE__ */ new Date(r * 1e3)) : r;
													return this.props.useLinks === !1 ? /* @__PURE__ */ s("td", {
														className: "jsx-2891025996 " + (t.classes || ""),
														children: /* @__PURE__ */ s("a", {
															className: "jsx-2891025996",
															children: i
														})
													}, n) : /* @__PURE__ */ s("td", {
														className: "jsx-2891025996 " + (t.classes || ""),
														children: /* @__PURE__ */ s("a", {
															href: `/${u}/${e.id}${t.links || ""}`,
															target: this.props.openNewTabs ? "_blank" : "_self",
															className: "jsx-2891025996",
															children: i
														})
													}, n);
												})
											}, t))]
										})]
									})
								})
							]
						}),
						/* @__PURE__ */ s("hr", { className: "jsx-2891025996" }),
						this.renderPageLinks()
					]
				}),
				this.renderNewModal.call(this, g),
				this.renderSearchModal.call(this, h),
				_.renderJobModal.call(this, this.state.job),
				/* @__PURE__ */ s(D, {
					id: "2891025996",
					children: [
						".horizontal-scroll.jsx-2891025996{overflow-x:scroll;}",
						"table.jsx-2891025996{table-layout:fixed;width:100%;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;font-size:12px;line-height:17px;}",
						"table.jsx-2891025996:not(.no-hover) tr.jsx-2891025996:not(:first-child):not(.no-hover):hover{background-color:#F5F5F5;}",
						"thead.jsx-2891025996{border-bottom:solid 1px #dadee2;}",
						"th.jsx-2891025996{font-family:'TeachableSans-SemiBold';color:black;padding-bottom:20px;}",
						"th.jsx-2891025996:first-of-type{padding-left:10px;}",
						"th.jsx-2891025996 div.jsx-2891025996{display:inline;}",
						"th.jsx-2891025996 div.sort-header-active.jsx-2891025996{cursor:pointer;color:var(--highlight-color,#000);font-family:'TeachableSans-ExtraBold';}",
						"th.jsx-2891025996 div.sort-header-inactive.jsx-2891025996{cursor:pointer;}",
						"tr.jsx-2891025996:first-child td.jsx-2891025996{padding-top:10px;}",
						"tr.bold.jsx-2891025996 td.jsx-2891025996{font-family:'TeachableSans-Medium';color:black;}",
						"td.jsx-2891025996{overflow:hidden;white-space:nowrap;position:relative;color:#96939B;}",
						"td.jsx-2891025996:first-of-type{padding-left:10px;}",
						"td.bold.jsx-2891025996{font-family:'TeachableSans-Medium';color:black;}",
						"td.jsx-2891025996 a.jsx-2891025996{display:block;width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding:10px 20px 10px 0;}",
						".search-button.jsx-2891025996{float:right;width:47px;height:47px;padding:0;background-color:white;background-repeat:no-repeat;background-position:center;border:1px solid #E4E9ED;border-radius:100px;cursor:pointer;}",
						".search-button.jsx-2891025996:hover{border:1px solid #CBD0D4;}",
						".search-button.jsx-2891025996:active{box-shadow:none;}",
						".search-button.active.jsx-2891025996{background-color:var(--button-color);}",
						".search-button.active.jsx-2891025996:hover{background-color:var(--highlight-color);}",
						".white-box.jsx-2891025996{padding:0 !important;}",
						"hr.jsx-2891025996{width:100% !important;margin-left:0 !important;margin-bottom:0 !important;}",
						".top-section.jsx-2891025996,.page-links.jsx-2891025996{padding:36px 32px;}"
					]
				})
			]
		});
	}
	renderSearchModal(e) {
		return /* @__PURE__ */ s(a, {
			isOpen: this.state.searchModalOpen,
			onRequestClose: _.closeModals.bind(this),
			contentLabel: "Modal",
			style: _.searchModalStyles(this.props.searchModalDimensions, this.props.searchModalRows),
			children: e
		});
	}
	renderNewModal(e) {
		if (this.props.showNewButton) return /* @__PURE__ */ s(a, {
			isOpen: this.state.newEntityModalOpen,
			onRequestClose: _.closeModals.bind(this),
			contentLabel: "Modal",
			style: _.newEntityModalStyles(this.props.newModalDimensions, this.props.newModalRows),
			children: e
		});
	}
	renderPageLinks() {
		let { pageNumbers: e, morePages: t } = this.state;
		if (!e) return null;
		let n = e[0] !== 1, r = t, i = e.length;
		return n && (i += 1), r && (i += 1), /* @__PURE__ */ c("div", {
			className: D.dynamic([["3170455791", [i]]]) + " page-links-section",
			children: [/* @__PURE__ */ s("div", {
				className: D.dynamic([["3170455791", [i]]]) + " page-link-boxes-container",
				children: /* @__PURE__ */ c("div", {
					className: D.dynamic([["3170455791", [i]]]) + " page-link-boxes-grid",
					children: [
						n ? /* @__PURE__ */ s("div", {
							className: D.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "←"
						}) : null,
						e.map((e) => e === this.state.page ? /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(this.state.page - 1);
							},
							className: D.dynamic([["3170455791", [i]]]) + " page-link-box current-page",
							children: e
						}, e) : /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(e);
							},
							className: D.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: e
						}, e)),
						r ? /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(this.state.page + 1);
							},
							className: D.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "→"
						}) : null
					]
				})
			}), /* @__PURE__ */ s(D, {
				id: "3170455791",
				dynamic: [i],
				children: [
					".page-links-section.__jsx-style-dynamic-selector{padding:36px 32px;text-align:center;}",
					".page-link-boxes-container.__jsx-style-dynamic-selector{display:inline-block;}",
					`.page-link-boxes-grid.__jsx-style-dynamic-selector{display:grid;grid-template-columns:repeat(${i},50px);grid-column-gap:10px;justify-items:center;}`,
					".page-link-box.__jsx-style-dynamic-selector{text-align:center;}",
					".current-page.__jsx-style-dynamic-selector{color:#01647C;font-family:'TeachableSans-ExtraBold';}",
					".page-link-box.clickable.__jsx-style-dynamic-selector{cursor:pointer;}"
				]
			})]
		});
	}
	columnWidth(e) {
		if (e.width) return { width: +e.width };
	}
}, 
// src/containers/utils/misc.js
sl = () => {
	let e = /* @__PURE__ */ new Date();
	return `${e.getMonth() + 1}/${e.getDate()}/${e.getFullYear().toString().slice(-2)}`;
}, cl = (e) => {
	let { currentOrder: t, draggedIndex: n, dropZoneIndex: r } = e, i = {};
	r == -1 && (i[0] = t[n], delete t[n]);
	for (var a = Object.values(t), o = 0; o < Object.keys(t).length; o++) (r == -1 || o != n) && (i[Object.keys(i).length] = a[o]), o == r && (i[Object.keys(i).length] = a[n]);
	return i;
}, 
// src/index.js
ll = {
	overlay: { background: "rgba(0, 0, 0, 0.50)" },
	content: {
		background: "#FFFFFF",
		margin: "auto",
		maxWidth: 540,
		height: "90%",
		border: "solid 1px #5F5F5F",
		borderRadius: "6px",
		textAlign: "center",
		color: "#5F5F5F"
	}
};
export { B as BottomButtons, L as Button, _ as Common, de as ConfirmDelete, tt as ConfirmModal, z as DeleteButton, I as Details, st as FullIndex, V as GrayedOut, v as Index, ct as ListBox, dt as ListBoxReorderable, en as ListEntry, T as MONTHS, tn as Message, nn as ModalMessage, w as ModalSelect, ll as ModalSelectStyles, H as OutlineButton, et as SaveButton, S as SearchBar, rl as SearchCriteria, ol as SearchIndex, tl as SimpleDetails, nt as Spinner, ot as Table, y as alphabetizeArrayOfObjects, b as commonSort, E as convertObjectKeysToUnderscore, se as createEntity, N as deepCopy, le as deleteEntity, lc as destroyNiceSelect, e as ellipsis, oe as fetchEntities, r as fetchEntity, ue as getCsrfToken, ne as hyphenCase, rn as objectsAreEqual, O as ordinatize, P as parseUrl, re as pluckFromObjectsArray, t as pluralize, cl as rearrangeFields, A as removeFinanceSymbols, nl as removeFromArray, uc as resetNiceSelect, n as sendRequest, dc as setUpNiceSelect, x as sortArrayOfObjects, an as stringIsDate, on as stringIsNumber, ee as stringifyDate, j as stringifyFullDate, te as stringifyJSONFields, M as titleCase, sl as todayDMY, ce as updateEntity };

//# sourceMappingURL=index.mjs.map