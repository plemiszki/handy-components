import R from "styled-jsx/style.js";
import z, { Component as W, useEffect as de, useState as i } from "react";
import a from "react-modal";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { camelCase as l, noCase as u, snakeCase as d } from "change-case";
import { titleCase as f } from "title-case";
import p from "lodash/get.js";
import m from "lodash/set.js";
import { Tooltip as h } from "react-tooltip";
import g from "lodash/orderBy.js";
import { DndContext as _, KeyboardSensor as v, PointerSensor as y, closestCenter as b, useSensor as x, useSensors as S } from "@dnd-kit/core";
import { SortableContext as C, arrayMove as w, sortableKeyboardCoordinates as T, useSortable as E, verticalListSortingStrategy as D } from "@dnd-kit/sortable";
import { restrictToParentElement as O, restrictToVerticalAxis as ee } from "@dnd-kit/modifiers";
import { CSS as k } from "@dnd-kit/utilities";
import A from "nice-select2";
// src/containers/modules/common.jsx
var j = {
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
		if (e) return z.createElement("div", {
			className: "grayed-out",
			style: i
		});
	},
	renderJobModal: function(e, t = {}) {
		if (e) {
			let t = e.status === "failed" || e.status === "success" && e.metadata.useErrorsModalOnSuccess, n = e.status === "success" && e.metadata.showSuccessMessageModal;
			return t ? /* @__PURE__ */ c(a, {
				isOpen: this.state.jobModalOpen,
				onRequestClose: j.closeModals.bind(this),
				contentLabel: "Modal",
				style: j.jobErrorsModalStyles(),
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
				}), /* @__PURE__ */ s(R, {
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
				style: j.jobSuccessModalStyles(),
				children: [/* @__PURE__ */ c("div", {
					className: "jsx-2014585927",
					children: [/* @__PURE__ */ s("h1", {
						className: "jsx-2014585927",
						children: this.state.job.firstLine
					}), /* @__PURE__ */ s("a", {
						onClick: j.closeModals.bind(this),
						className: "jsx-2014585927",
						children: "OK"
					})]
				}), /* @__PURE__ */ s(R, {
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
				style: j.jobModalStyles(),
				children: /* @__PURE__ */ c("div", {
					className: "jobs-modal",
					children: [
						j.renderSpinner(!0, { styles: { top: "calc(35% - 45px)" } }),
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
		}), /* @__PURE__ */ s(R, {
			id: "2531000965",
			children: [".jsx-2531000965{position:absolute;background-position:center;opacity:0.75;}"]
		})] });
	},
	renderSwitchComponent(e = {}) {
		let { height: t = 34, width: n = 60, circleSize: r = 26, color: i, inputClassName: a = null } = e, l = n - r - 8;
		return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("label", {
			className: R.dynamic([["1660798313", [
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
				className: R.dynamic([["1660798313", [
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
				className: R.dynamic([["1660798313", [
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
		}), /* @__PURE__ */ s(R, {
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
						}) : (clearInterval(this.state.updateJobInterval), j.finishJob.call(this, Object.assign(e, { job: n })));
					});
				}, 1500);
				this.setState({ updateJobInterval: n });
			} else t.status !== "success" && t.status !== "failed" || n || j.finishJob.call(this, Object.assign(e, { job: t }));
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
M = {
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
N = (e, t) => {
	if (e === void 0) throw `alphabetize array of objects - array is missing (alphabetizing by ${t})`;
	if (t === void 0) throw "alphabetize array of objects - property is missing";
	return e.sort(function(e, n) {
		if (e[t] === void 0 || n[t] === void 0) throw `alphabetize array of objects - ${t} property does not exist in array element`;
		return e[t].toString().toUpperCase() < n[t].toString().toUpperCase() ? -1 : +(e[t].toString().toUpperCase() > n[t].toString().toUpperCase());
	});
}, P = (e, t, n) => {
	if (!e || !t) throw "commonSort is missing proper arguments";
	var r = t[e];
	if (n && n.date) {
		let e = n.dateSortFirst || [], t = n.dateSortLast || [];
		return e.includes(r) ? /* @__PURE__ */ new Date("Jan 01 1900") : t.includes(r) ? /* @__PURE__ */ new Date("Jan 01 3000") : new Date(r);
	}
	return typeof r == "string" || r instanceof String ? r.toLowerCase() : typeof r == "boolean" ? r.toString().toLowerCase() : r;
}, F = (e, t) => {
	let n = Array.isArray(t) ? t[0] : t;
	return e.sort(function(e, r) {
		return parseInt(e[n]) < parseInt(r[n]) ? -1 : parseInt(e[n]) > parseInt(r[n]) ? 1 : Array.isArray(t) ? (n = t[1], parseInt(e[n]) < parseInt(r[n]) ? -1 : +(parseInt(e[n]) > parseInt(r[n]))) : 0;
	});
};
// src/containers/search-bar.jsx
function I(e) {
	let { margin: t = !1, onChange: n, value: r, style: i } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("input", {
		onChange: n,
		value: r,
		style: i,
		className: R.dynamic([["3419933195", [t ? "30px" : "0"]]]) + " search-box"
	}), /* @__PURE__ */ s(R, {
		id: "3419933195",
		dynamic: [t ? "30px" : "0"],
		children: [`input.search-box.__jsx-style-dynamic-selector{float:right;width:250px;font-size:12px;line-height:17px;color:#5F5F5F;padding:15px 15px 15px 50px;background-position:15px 15px;border:solid 1px #E4E9ED;border-radius:100px;margin-right:${t ? "30px" : "0"};}`]
	})] });
}
// src/containers/modal-select.jsx
var te = {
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
function ne(e) {
	let { func: t, noneOption: n, options: r, property: l, isOpen: u, onClose: d, zIndex: f } = e;
	if (f) {
		let { overlay: e, ...t } = te;
		e = Object.assign(e, { zIndex: f }), te = {
			overlay: e,
			...t
		};
	}
	let [p, m] = i(""), h = M.filterSearchText({
		entities: r,
		text: p,
		property: l
	});
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		isOpen: u,
		onRequestClose: d.bind(this),
		style: te,
		children: /* @__PURE__ */ c("div", {
			className: "jsx-490815006 modal-select handy-component",
			children: [/* @__PURE__ */ s(I, {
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
				}), N(h, l).map((e, n) => /* @__PURE__ */ s("li", {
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
	}), /* @__PURE__ */ s(R, {
		id: "490815006",
		children: [
			"li.jsx-490815006{line-height:17px;cursor:pointer;padding:10px;border:solid 1px #5F5F5F;border-radius:6px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;margin-bottom:10px;}",
			"li.jsx-490815006:last-of-type{margin-bottom:0;}",
			"li.jsx-490815006:hover{background-color:#F5F6F7;}"
		]
	})] });
}
// src/containers/utils/convert.js
var re = [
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
], L = (e) => {
	if (Array.isArray(e) || [
		"string",
		"number",
		"boolean"
	].indexOf(typeof e) > -1) return e;
	let t = {};
	return Object.keys(e).forEach((n) => {
		let r = e[n];
		r && typeof r == "object" && Array.isArray(r) === !1 && (r = L(r)), t[d(n)] = r;
	}), t;
}, e = (e, t) => e.length > t ? e.slice(0, t) + "..." : e, ie = (e) => {
	var t = e % 10, n = e % 100;
	return t == 1 && n != 11 ? e + "st" : t == 2 && n != 12 ? e + "nd" : t == 3 && n != 13 ? e + "rd" : e + "th";
}, t = (e, t) => t === 1 ? e : e + "s", B = (e) => e.replace("$", "").replace(",", ""), ae = (e) => e.getMonth() + 1 + "/" + e.getDate() + "/" + e.getFullYear().toString().slice(-2), oe = (e) => `${re[e.getMonth()]} ${ie(e.getDate())}, ${e.getFullYear()}`, se = (e) => {
	let { entity: t, jsonFields: n } = e;
	return n.forEach((e) => {
		t[e] = JSON.stringify(t[e], null, 2);
	}), t;
}, V = (e) => f(u(e)), ce = (e) => u(e).replaceAll(" ", "-"), 
// src/containers/utils/copy.js
H = (e) => {
	if (typeof e == "object") {
		if (Array.isArray(e)) {
			for (var t = e.length, n = Array(t), r = 0; r < t; r++) n[r] = H(e[r]);
			return n;
		}
		var n = {};
		for (var i in n.prototype = e.prototype, e) n[i] = H(e[i]);
		return n;
	}
	return e;
}, 
// src/containers/utils/extract.js
U = () => {
	let e = window.location.pathname.split("/");
	return [e[e.length - 1], e[e.length - 2]];
}, le = (e) => {
	for (let t = 0; t < e.array.length; t++) if (e.array[t][e.property] === e.value) return e.array[t];
}, 
// src/containers/utils/requests.js
ue = ({ args: e, requiredArgs: t, prefix: n }) => {
	t.forEach((t) => {
		if (!Object.keys(e).includes(t)) throw n ? `${n} - ${t} missing` : `${t} missing`;
	});
}, n = (e, t = {}) => {
	let { method: n = "GET", data: r } = t, i = { method: n };
	if (n === "GET" && r && (e = `${e}?${new URLSearchParams(L(r))}`), n !== "GET") {
		let e = {
			"x-csrf-token": G(),
			"Content-Type": "application/json"
		};
		i = {
			...i,
			headers: e
		}, r && (i = {
			...i,
			body: JSON.stringify(L(r))
		});
	}
	return fetch(e, i).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, r = (e = {}) => {
	let { directory: t = U()[1], id: n = U()[0] } = e;
	return fetch(`/api/${t}/${n}`).then((e) => e.json());
}, et = (e = {}) => {
	let { directory: t = U()[0], data: n } = e, r = `/api/${t}`;
	return n && (r = `${r}?${new URLSearchParams(L(n))}`), fetch(r).then((e) => e.json());
}, tt = (e = {}) => {
	let { directory: t = U()[0], entityName: n, entity: r, additionalData: i } = e;
	ue({
		args: e,
		requiredArgs: [
			"entityName",
			"entity",
			"directory"
		],
		prefix: "create entity"
	});
	let a = G(), o = { [d(n)]: L(r) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(o, { [d(e)]: L(i[e]) });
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
}, nt = (e = {}) => {
	let { id: t = U()[0], directory: n = U()[1], entityName: r, additionalData: i, jsonFieldsToConvert: a = [] } = e, { entity: o } = e;
	if (!n) throw "update entity - missing directory";
	a && (a.forEach((e) => {
		let t = o[e];
		t = L(t), o[e] = t;
	}), o = se({
		entity: o,
		jsonFields: a
	}));
	let s = G(), c = { [d(r)]: L(o) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(c, { [d(e)]: L(i[e]) });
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
}, rt = (e = {}) => {
	let { id: t = U()[0], directory: n = U()[1] } = e, r = G();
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
}, G = () => {
	let e = document.querySelector("meta[name=\"csrf-token\"]");
	return e ? e.getAttribute("content") : null;
}, 
// src/containers/modules/details.jsx
K = {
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
		K.changeField.call(this, {
			entity: t,
			property: n
		}, e);
	},
	changeField(e, t) {
		let { entities: n, entitiesIndex: r, entity: i, errorsProperty: a, property: o, nestedKeys: s = [] } = e, c = this.changeFieldArgs(), l = K.getErrors.call(this, e), u = t.target, d, f;
		K.removeFieldError(l, a || o), d = u.tagName === "SELECT" ? ((e) => e === "t" || e !== "f" && e)(u.value) : u.type === "checkbox" ? u.checked : u.value, i ? f = this.state[i] : n && (f = this.state[n][r]), m(f, [o].concat(s), d), c.beforeSave && c.beforeSave.call(this, f, o, d);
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
		}), rt().then((e) => {
			if (t) t.call({}, e);
			else {
				let e = U()[1];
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
		return e.columnHeader || V(e.property);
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
		let t = K.getColumnHeader(e), { errors: n } = this.state, { entity: r, property: i, errorsProperty: a, hideFieldError: l } = e, u = K.fieldHasError(n, a || i), d = K.errorText(n, a || i), f;
		if (f = e.boolean && e.readOnly ? this.state[r][i] ? "Yes" : "No" : e.boolean ? (this.state[r][i] ? "t" : "f") || "" : this.state[r][i] || "", !e.boolean) {
			if (!e.options && !e.optionsArrayName) throw `render dropdown - missing 'options' or 'optionsArrayName' argument (rendering ${e.property} field)`;
			if (!e.options && this.state[e.optionsArrayName] === void 0) throw `render dropdown - this.state.${optionsArrayName} does not exist (rendering ${e.property} field)`;
		}
		let p = e.options || this.state[e.optionsArrayName];
		return e.readOnly ? (!e.boolean && f !== "" && (f = e.optional && e.noneValue === f ? "(None)" : p.find((t) => (e.optionValueProperty ? t[e.optionValueProperty] : t.value || t.id) == f)[e.optionDisplayProperty]), K.renderField.call(this, Object.assign(e, { value: f }))) : /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
			className: `jsx-675601289 col-xs-${e.columnWidth} ${u ? "has-error" : ""} ${e.maxOptions ? `select-scroll-${e.maxOptions}` : "select-scroll-6"}`,
			children: [
				/* @__PURE__ */ s("h2", {
					className: "jsx-675601289",
					children: t
				}),
				K.renderSubheader(e),
				/* @__PURE__ */ c("select", {
					onChange: K.changeDropdownField.bind(this, e),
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
						}, 1)] : N(t, e.optionSortProperty || e.optionDisplayProperty || "text").map((t, n) => /* @__PURE__ */ s("option", {
							value: t[e.optionValueProperty] || t.value || t.id,
							children: t[e.optionDisplayProperty || "text"]
						}, n));
					}(e, p)]
				}),
				l ? null : K.renderDropdownFieldError(d)
			]
		}), /* @__PURE__ */ s(R, {
			id: "675601289",
			children: [".has-error.jsx-675601289 .nice-select.jsx-675601289{border-color:red;-webkit-transition:none;transition:none;}"]
		})] });
	},
	renderDropdownFieldError(e) {
		return e ? z.createElement("div", { className: "yes-dropdown-field-error" }, e) : z.createElement("div", { className: "no-dropdown-field-error" });
	},
	renderCheckbox(e) {
		let t = K.getColumnHeader(e), { errors: n } = this.state, { property: r, errorsProperty: i } = e, a = K.errorText(n, i || r);
		return e.hidden ? /* @__PURE__ */ s("div", { className: `col-xs-${e.columnWidth}` }) : /* @__PURE__ */ c("div", {
			className: `col-xs-${e.columnWidth}`,
			children: [
				/* @__PURE__ */ s("input", {
					id: `${e.entity}-${e.property}`,
					className: "checkbox",
					type: "checkbox",
					onChange: K.changeField.bind(this, e),
					checked: this.state[e.entity][e.property] || !1,
					"data-entity": e.entity,
					"data-field": e.property
				}),
				/* @__PURE__ */ s("label", {
					className: "checkbox",
					htmlFor: `${e.entity}-${e.property}`,
					children: t
				}),
				K.renderFieldError(a, e)
			]
		});
	},
	renderSwitch(e) {
		let { entity: t, property: n, readOnly: r, columnWidth: i, center: a, style: o, hidden: l, visible: u, color: d } = e, f = K.getColumnHeader(e), p = K.getValue.call(this, e) || !1;
		return l || e.hasOwnProperty("visible") && !u ? /* @__PURE__ */ s("div", { className: `col-xs-${i}` }) : /* @__PURE__ */ c("div", {
			className: `col-xs-${i} ${a ? "text-center" : ""}`,
			style: o,
			children: [
				/* @__PURE__ */ s("h2", { children: f }),
				K.renderSubheader(e),
				j.renderSwitchComponent({
					onChange: K.changeField.bind(this, e),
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
		let { columnOffset: t, columnWidth: n, containerClassSuffix: r, entitiesIndex: i, entity: a, errorsProperty: l, hidden: u, inputStyles: d, noneOption: f, optionDisplayProperty: p, optionsArrayName: m, placeholder: h, property: g, readOnly: _, rows: v, styles: y, type: b, visible: x } = e, S = t ? `col-xs-${n} col-xs-offset-${t}` : `col-xs-${n}`;
		if (r && (S += ` ${r}`), u || e.hasOwnProperty("visible") && !x) return /* @__PURE__ */ s("div", { className: S });
		let C = K.getErrors.call(this, e), w = K.fieldHasError(C, l || g), T = K.errorText(C, l || g), E;
		switch (b) {
			case "modal":
				if (p == null) throw `missing optionDisplayProperty (rendering ${g} field)`;
				let t = g.slice(0, -2), r = m || `${t}s`;
				if (this.state[r] === void 0) throw `this.state.${r} does not exist (rendering ${g} field)`;
				let l = this.state[a][`${t}Id`];
				return E = "", this.state[r] && l && (E = le({
					array: this.state[r],
					property: "id",
					value: +l
				})[p]), /* @__PURE__ */ c(o, { children: [
					/* @__PURE__ */ c("div", {
						className: `col-xs-${n - 1}`,
						style: y,
						children: [
							K.renderHeader(e),
							/* @__PURE__ */ s("input", {
								className: K.inputClassName(w),
								onChange: K.changeField.bind(this, e),
								value: E,
								placeholder: h,
								"data-field": g,
								readOnly: !0,
								style: d
							}),
							K.renderTagsBelowField(e, T)
						]
					}),
					_ ? /* @__PURE__ */ s("div", { className: "col-xs-1" }) : /* @__PURE__ */ s("div", {
						className: "col-xs-1 select-from-modal",
						onClick: j.changeState.bind(this, `${t}sModalOpen`, !0)
					}),
					/* @__PURE__ */ s(ne, {
						isOpen: this.state[`${t}sModalOpen`],
						onClose: j.closeModals.bind(this),
						options: N(this.state[r], p),
						property: p,
						func: (n) => {
							K.selectModalOption.call(this, n, t, e);
						},
						noneOption: f
					}, 3)
				] });
			case "textbox": return E = K.getValue.call(this, e), /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				style: y,
				className: `jsx-729133289 textbox-field ${S}`,
				children: [
					K.renderHeader(e),
					/* @__PURE__ */ s("textarea", {
						rows: v,
						onChange: K.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						style: d,
						readOnly: _,
						className: "jsx-729133289 " + (K.inputClassName(w) || "")
					}),
					K.renderTagsBelowField(e, T),
					K.renderCharacterCount.call(this, e)
				]
			}), /* @__PURE__ */ s(R, {
				id: "729133289",
				children: ["textarea.jsx-729133289{vertical-align:top;}", ".textbox-field.jsx-729133289{position:relative;}"]
			})] });
			case "json": return E = K.getValue.call(this, e), /* @__PURE__ */ c("div", {
				className: S,
				style: y,
				children: [
					K.renderHeader(e),
					/* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("textarea", {
						rows: v,
						onChange: K.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						"data-json": !0,
						style: d,
						className: "jsx-2417153641 " + (K.inputClassName(w) || "")
					}), /* @__PURE__ */ s(R, {
						id: "2417153641",
						children: ["textarea.jsx-2417153641{font-family:monospace;font-size:14px;}"]
					})] }),
					K.renderTagsBelowField(e, T)
				]
			});
			default: return E = K.getValue.call(this, e), /* @__PURE__ */ c("div", {
				className: S,
				style: y,
				children: [
					K.renderHeader(e),
					K.renderLeftLabel(e),
					/* @__PURE__ */ s("input", {
						className: K.inputClassName(w),
						onChange: K.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						placeholder: h,
						readOnly: _,
						"data-test-index": i,
						style: d
					}),
					K.renderTagsBelowField(e, T)
				]
			});
		}
	},
	renderTagsBelowField(e, t) {
		let { uploadLinkFunction: n, showErrorText: r, showFieldError: i } = e;
		return /* @__PURE__ */ c(o, { children: [
			K.renderUploadLink(n),
			K.renderLink(e),
			K.renderWarning(e),
			r === !1 ? null : i === !1 ? K.renderFieldError("", e) : K.renderFieldError(t, e)
		] });
	},
	renderFieldError(e, t) {
		let { hideFieldError: n } = t;
		return n ? null : e ? z.createElement("div", { className: "yes-field-error" }, e) : z.createElement("div", { className: "no-field-error" });
	},
	renderHeader(e) {
		let { columnHeader: t, hideHeader: n, property: r, redHeader: i, subheader: a } = e;
		return n ? null : /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("h2", {
			style: i ? { color: "red" } : null,
			children: t || V(r)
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
		}), /* @__PURE__ */ s(R, {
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
			}), /* @__PURE__ */ s(R, {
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
		}), /* @__PURE__ */ s(R, {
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
		}), /* @__PURE__ */ s(R, {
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
		let n = K.fieldHasError(e, t);
		return K.inputClassName(n);
	},
	saveButtonText() {
		return this.state.changesToSave ? "Save" : this.state.justSaved ? "Saved" : "No Changes";
	},
	selectModalOption(e, t, n) {
		let { property: r, errorsProperty: i, entity: a } = n, o = K.getErrors.call(this, n);
		K.removeFieldError(o, i || r);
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
		let e = this.props.entityName, [t, n] = U();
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
				[`${e}Saved`]: H(t),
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
		let { entity: t, fields: n } = e, r = H(t);
		return n.forEach((e) => {
			r[e] && (r[e] = B(t[e]));
		}), r;
	}
};
// src/containers/button.jsx
function q(e) {
	let { className: t, color: n, disabled: r = !1, disabledTooltip: i, float: a = !1, hoverColor: l, marginBottom: u = !1, marginLeft: d = !1, marginRight: f = !1, onClick: p, square: m = !1, style: g, submit: _ = !1, text: v } = e, y = [t, j.renderDisabledButtonClass(r)].filter((e) => e).join(" ");
	return /* @__PURE__ */ c(o, { children: [
		r && i ? /* @__PURE__ */ s(h, { id: "tooltip" }) : null,
		/* @__PURE__ */ s("div", {
			"data-tooltip-id": "tooltip",
			"data-tooltip-content": i,
			"data-tooltip-placement": "top",
			className: R.dynamic([["3104343331", [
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
			children: _ ? /* @__PURE__ */ s("input", {
				type: "submit",
				style: g,
				value: v,
				onClick: (e) => {
					e.preventDefault(), p();
				},
				className: R.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					u ? "30px" : 0,
					l ? `${l} !important` : "var(--highlight-color)"
				]]]) + " " + (y || "")
			}) : /* @__PURE__ */ s("a", {
				"tooltip-id": "button",
				style: g,
				onClick: () => p(),
				className: R.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					u ? "30px" : 0,
					l ? `${l} !important` : "var(--highlight-color)"
				]]]) + " " + (y || ""),
				children: v
			})
		}),
		/* @__PURE__ */ s(R, {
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
var it = {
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
function at(e) {
	let { closeModal: t, confirmDelete: n, entityName: r, isOpen: i } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		isOpen: i,
		onRequestClose: t,
		contentLabel: "Modal",
		style: it,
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
				/* @__PURE__ */ s(q, {
					text: "Yes",
					onClick: n,
					style: {
						backgroundColor: "#B40404",
						marginRight: 40
					},
					hoverColor: "red"
				}),
				/* @__PURE__ */ s(q, {
					text: "No",
					onClick: t
				})
			]
		})
	}), /* @__PURE__ */ s(R, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/delete-button.jsx
function ot(e) {
	let { styles: t, confirmDelete: n, disabled: r = !1, entityName: a } = e, [l, u] = i(!1);
	return /* @__PURE__ */ c(o, { children: [
		/* @__PURE__ */ s("a", {
			style: t,
			onClick: () => u(!0),
			className: `jsx-1140610177 ${j.renderDisabledButtonClass(r)}`,
			children: "Delete"
		}),
		/* @__PURE__ */ s(at, {
			isOpen: l,
			entityName: a,
			confirmDelete: (e) => {
				u(!1), n(e);
			},
			closeModal: () => {
				u(!1);
			}
		}),
		/* @__PURE__ */ s(R, {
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
function st(e) {
	let { onClick: t, disabled: n, changesToSave: r, justSaved: i, marginBottom: a = !1 } = e;
	return /* @__PURE__ */ s(q, {
		style: { width: "165px" },
		onClick: t,
		disabled: n || !r,
		text: r ? "Save" : i ? "Saved" : "No Changes",
		marginBottom: a
	});
}
// src/containers/bottom-buttons.jsx
function ct(e) {
	let { entityName: t, confirmDelete: n, clickSave: r, disabled: i, changesToSave: a, justSaved: o, marginBottom: l = !1, children: u } = e;
	return /* @__PURE__ */ c("div", { children: [
		/* @__PURE__ */ s(st, {
			justSaved: o,
			changesToSave: a,
			disabled: i,
			onClick: () => {
				r();
			},
			marginBottom: l
		}),
		/* @__PURE__ */ s(ot, {
			entityName: t,
			confirmDelete: n
		}),
		u
	] });
}
// src/containers/confirm-modal.jsx
function lt(e) {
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
				n && /* @__PURE__ */ s(q, {
					text: "Yes",
					onClick: n,
					marginRight: !0
				}),
				r && /* @__PURE__ */ s(q, {
					text: "No",
					onClick: r
				}),
				i && /* @__PURE__ */ s(q, {
					text: "OK",
					onClick: i
				})
			]
		})
	}), /* @__PURE__ */ s(R, {
		id: "2141275040",
		children: ["h1.jsx-2141275040{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin-bottom:20px;}"]
	})] });
}
// src/containers/spinner.jsx
function J(e) {
	let { spinnerSize: t = 90, styles: n = {}, visible: r } = e, i = Object.assign({
		width: t,
		height: t,
		left: "calc(50% - " + t / 2 + "px)",
		top: "calc(50% - " + t / 2 + "px)"
	}, n);
	return r ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
		style: i,
		className: "jsx-105640561 spinner handy-component-spinner"
	}), /* @__PURE__ */ s(R, {
		id: "105640561",
		children: [".jsx-105640561{position:absolute;background-position:center;opacity:0.75;}"]
	})] }) : null;
}
// src/containers/grayed-out.jsx
function Y(e) {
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
var ut = (e, t) => {
	let { width: n, isDeleteButton: r, useArrows: i } = e;
	if (n) return { width: n };
	if (r) return { width: 27 };
	if (i) return { width: 90 };
	if (t) return { width: t };
}, dt = (e, t) => {
	if (!e) return null;
	let n = {};
	return e.forEach((e) => {
		let { func: r, style: i } = e;
		r(t) && (n = Object.assign(n, i));
	}), n;
}, en = (e, t) => {
	let n = {};
	return e.forEach((e) => {
		e.totalRow && (e.totalFunction ? n[e.name] = t.reduce((t, n) => t + e.totalFunction(n), 0) : n[e.name] = t.reduce((t, n) => t + n[e.name], 0), n.isTotalRow = !0);
	}), Object.keys(n).length ? [n] : [];
};
function tn({ alphabetize: e, clickDelete: t, clickEdit: n, clickRow: r, columns: a, defaultColumnWidth: l, defaultSearchColumn: u, hover: d = !0, fixed: f = !1, links: p = !0, marginBottom: m, rows: h, searchText: _, sortable: v = !0, style: y = {}, styleIf: b, test: x, urlPrefix: S, urlProperty: C }) {
	m && Object.assign(y, { marginBottom: 30 });
	let w = a.reduce((e, t) => {
		if (typeof t == "string") e.push({ name: t });
		else {
			let { include: n = !0 } = t;
			n && e.push(t);
		}
		return e;
	}, []);
	t && !w.find((e) => e.isDeleteButton) && w.push({ isDeleteButton: !0 });
	let [T, E] = i(u ? w.find((e) => e.name === u) : w[0]);
	w.length === 1 && (v = !1);
	let D = (e) => P(T.sortColumn || T.name, e, T), O = M.filterSearchText({
		entities: h,
		text: _,
		property: T.name
	}), ee = g(O, [D.bind(this)], T.sortDir || "asc");
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
		className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " horizontal-scroll",
		children: /* @__PURE__ */ c("table", {
			style: y,
			"data-test": x,
			className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (!d && "no-hover" || ""),
			children: [/* @__PURE__ */ s("thead", {
				className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: /* @__PURE__ */ s("tr", {
					className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: w.map((e, t) => {
						let { name: n, header: r, blankHeader: i, sortable: a = !0, centered: o } = e, c = i ? "" : r || V(n || ""), u = o ? "text-center" : "";
						return v && a ? /* @__PURE__ */ s("th", {
							style: ut(e, l),
							className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: /* @__PURE__ */ s("div", {
								onClick: () => {
									E(e);
								},
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M.sortClass(n, T) || ""),
								children: c
							})
						}, t) : /* @__PURE__ */ s("th", {
							style: ut(e, l),
							className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: c
						}, t);
					})
				})
			}), /* @__PURE__ */ c("tbody", {
				className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: [/* @__PURE__ */ s("tr", {
					className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: /* @__PURE__ */ s("td", { className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) })
				}), (v || e ? ee : O).concat(en(w, h)).map((e, i) => {
					let { isTotalRow: a } = e;
					return /* @__PURE__ */ s("tr", {
						style: dt(b, e),
						className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (a && "total-row no-hover" || ""),
						children: w.map((o, l) => {
							let { bold: u, boldIf: d, buttonText: m, clickButton: h, clickSwitch: g, displayFunction: _, isButton: v, isDeleteButton: y, isEditButton: b, isSwitch: x, switchChecked: w, switchDisabled: T = (e) => !1, name: E, redIf: D, displayIf: O, useArrows: ee, arrowsIf: k, clickLeft: A, clickRight: M, centered: N } = o;
							if (O && !O(e)) return /* @__PURE__ */ s("td", { className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, l);
							let P = [];
							(a || u || d && d(e)) && P.push("bold"), D && D(e) && P.push("red"), N && P.push("text-center");
							let F = P.join(" "), I = _ ? _(e) : e[E];
							return a && (y || b || v || x) ? /* @__PURE__ */ s("td", { className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, l) : y ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ s("div", {
									onClick: () => t(e),
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " x-gray-circle"
								})
							}, l) : b ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ s("div", {
									onClick: () => n(e),
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " edit-image"
								})
							}, l) : v ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: /* @__PURE__ */ s("div", {
									onClick: () => h(e),
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding custom-button",
									children: m
								})
							}, l) : x ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: j.renderSwitchComponent({
									onChange: (t) => {
										g(e, t.target.checked);
									},
									checked: w(e),
									readOnly: T(e),
									width: 50,
									height: 24,
									circleSize: 16
								})
							}, l) : ee || k && k(e) ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: /* @__PURE__ */ c("div", {
									"data-test": `${i}-${l}`,
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: [
										/* @__PURE__ */ s("div", {
											onClick: () => {
												A(e);
											},
											className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow left-arrow"
										}),
										/* @__PURE__ */ s("p", {
											className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrows-cell-value",
											children: I
										}),
										/* @__PURE__ */ s("div", {
											onClick: () => {
												M(e);
											},
											className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow right-arrow"
										})
									]
								})
							}, l) : p ? r ? /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: /* @__PURE__ */ s("div", {
									onClick: () => {
										r(e);
									},
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding pointer",
									children: I
								})
							}, l) : /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: /* @__PURE__ */ s("a", {
									href: `/${S}/${C ? e[C] : e.id}`,
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
									children: I
								})
							}, l) : /* @__PURE__ */ s("td", {
								className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (F || ""),
								children: /* @__PURE__ */ s("div", {
									"data-test": `${i}-${l}`,
									className: R.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: I
								})
							}, l);
						})
					}, i);
				})]
			})]
		})
	}), /* @__PURE__ */ s(R, {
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
function nn(e) {
	let { children: t, entityName: n, header: r, includeNewButton: o, includeSearchBar: u = !0, modalDimensions: f, modalRows: p, addButtonText: m } = e, h = e.entityNamePlural || `${n}s`, g = e.directory || d(h), _ = l(h), v = e.columns.map((e) => typeof e == "string" ? { name: e } : e), [y, b] = i(!0), [x, S] = i([]), [C, w] = i(""), [T, E] = i(!1), D = z.Children.map(t, (e) => z.cloneElement(e, {
		entityName: n,
		entityNamePlural: h,
		callback: (e) => {
			O(e);
		}
	}));
	de(() => {
		fetch(`/api/${g}`).then((e) => e.json()).then((e) => {
			S(e[_]), b(!1);
		});
	}, []);
	let O = (e) => {
		E(!1), S(e);
	};
	return /* @__PURE__ */ c("div", {
		className: "handy-component full-index",
		children: [
			/* @__PURE__ */ s("h1", { children: r || V(h) }),
			o && /* @__PURE__ */ s(q, {
				onClick: () => {
					E(!0);
				},
				text: m || `Add ${V(n)}`,
				disabled: y,
				float: !0,
				className: "add-button"
			}),
			u && /* @__PURE__ */ s(I, {
				margin: o,
				onChange: (e) => {
					w(e.target.value);
				},
				value: C
			}),
			/* @__PURE__ */ c("div", {
				className: "white-box",
				children: [
					/* @__PURE__ */ s(Y, { visible: y }),
					/* @__PURE__ */ s(J, { visible: y }),
					/* @__PURE__ */ s(tn, {
						columns: v,
						rows: x,
						searchText: C,
						urlPrefix: d(h),
						alphabetize: !0
					})
				]
			}),
			o && /* @__PURE__ */ s(a, {
				isOpen: T,
				onRequestClose: () => {
					E(!1);
				},
				contentLabel: "Modal",
				style: j.newEntityModalStyles(f, p),
				children: D
			})
		]
	});
}
// src/containers/outline-button.jsx
function rn(e) {
	let { text: t, style: n, onClick: r, disabled: i = !1, marginRight: a = !1, marginLeft: l = !1, marginBottom: u = !1, float: d = !1, color: f } = e, p = f || "var(--button-color)";
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("a", {
		style: n,
		onClick: r,
		className: R.dynamic([["412713471", [
			p,
			p,
			d ? "right" : "none",
			a ? "30px" : 0,
			l ? "30px" : 0,
			u ? "30px" : 0,
			p
		]]]) + ` ${j.renderDisabledButtonClass(i)}`,
		children: t
	}), /* @__PURE__ */ s(R, {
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
function an(e) {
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
		className: R.dynamic([["3592450809", [u ? 15 : 30]]]),
		children: [/* @__PURE__ */ s("ul", {
			"data-test": ce(g),
			className: R.dynamic([["3592450809", [u ? 15 : 30]]]),
			children: (p ? t.sort((e, t) => _(e).localeCompare(_(t))) : t).map((e, t) => /* @__PURE__ */ c("li", {
				style: v(m, e),
				className: R.dynamic([["3592450809", [u ? 15 : 30]]]) + " " + ((h ? "highlight" : "") || ""),
				children: [_(e), r && /* @__PURE__ */ s("div", {
					onClick: () => {
						r(e);
					},
					className: R.dynamic([["3592450809", [u ? 15 : 30]]]) + " x-gray-circle"
				})]
			}, t))
		}), u && /* @__PURE__ */ s(rn, {
			text: f || `Add ${V(d)}`,
			onClick: () => {
				u();
			}
		})]
	}), /* @__PURE__ */ s(R, {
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
// src/containers/list-box-reorderable.jsx
function on(e) {
	let { entityName: t, entityNamePlural: n, entities: r, clickDelete: a, clickAdd: l, onReorder: u, displayFunction: d, displayProperty: f, style: p, highlight: m = !1 } = e, h = n || `${t}s`, [g, E] = i(null), [k, A] = i(r);
	r !== k && (A(r), E(null));
	let j = g || F(r, "order"), M = !!u && j.length > 1, N = S(x(y), x(v, { coordinateGetter: T })), P = () => document.body.classList.add("handy-dragging"), I = () => document.body.classList.remove("handy-dragging");
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
		style: p,
		className: "jsx-575401391",
		children: [/* @__PURE__ */ s(_, {
			sensors: N,
			collisionDetection: b,
			modifiers: [ee, O],
			onDragStart: P,
			onDragEnd: ({ active: e, over: t }) => {
				if (I(), !t || e.id === t.id) return;
				let n = w(j, j.findIndex((t) => t.id === e.id), j.findIndex((e) => e.id === t.id)).map((e, t) => ({
					...e,
					order: t
				}));
				E(n), u(n);
			},
			onDragCancel: I,
			accessibility: { container: document.body },
			children: /* @__PURE__ */ s(C, {
				items: j.map((e) => e.id),
				strategy: D,
				children: /* @__PURE__ */ s("ul", {
					"data-test": ce(h),
					className: "jsx-575401391",
					children: j.map((e) => /* @__PURE__ */ s(sn, {
						entity: e,
						text: f ? e[f] : d(e),
						reorderable: M,
						highlight: m,
						clickDelete: a
					}, e.id))
				})
			})
		}), /* @__PURE__ */ s(rn, {
			text: `Add ${V(t)}`,
			onClick: () => {
				l();
			}
		})]
	}), /* @__PURE__ */ s(R, {
		id: "575401391",
		children: ["ul.jsx-575401391{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;gap:7px;padding:11px;border:1px solid #e4e9ed;border-radius:5px;margin-bottom:15px;}", "body.handy-dragging,body.handy-dragging *{cursor:-webkit-grabbing !important;cursor:-moz-grabbing !important;cursor:grabbing !important;}"]
	})] });
}
function sn({ entity: e, text: t, reorderable: n, highlight: r, clickDelete: i }) {
	let { attributes: a, listeners: l, setNodeRef: u, setActivatorNodeRef: d, transform: f, transition: p, isDragging: m } = E({
		id: e.id,
		disabled: !n
	}), h = [r && "highlight", m && "dragging"].filter(Boolean).join(" ");
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("li", {
		ref: u,
		style: {
			transform: k.Translate.toString(f),
			transition: p
		},
		"data-id": e.id,
		className: "jsx-2359488772 " + (h || ""),
		children: [
			t,
			n && /* @__PURE__ */ s("div", {
				ref: d,
				"aria-label": `Drag to reorder ${t}`,
				...a,
				...l,
				className: "jsx-2359488772 " + (l && l.className != null && l.className || a && a.className != null && a.className || "handle")
			}),
			/* @__PURE__ */ s("div", {
				onClick: () => {
					i(e.id);
				},
				"data-id": e.id,
				className: "jsx-2359488772 x-gray-circle"
			})
		]
	}), /* @__PURE__ */ s(R, {
		id: "2359488772",
		children: [
			"li.jsx-2359488772{padding:4px;position:relative;border-radius:3px;}",
			"li.highlight.jsx-2359488772:hover{background-color:#f5f5f5;}",
			"li.dragging.jsx-2359488772{z-index:1;background-color:#ced8f6;}",
			".x-gray-circle.jsx-2359488772{display:inline-block;position:absolute;right:4px;background-size:contain;width:17px;height:17px;cursor:pointer;}",
			".handle.jsx-2359488772{display:inline-block;position:absolute;right:30px;background-position:50%;background-size:17px;background-repeat:no-repeat;width:17px;height:17px;cursor:-webkit-grab;cursor:-moz-grab;cursor:grab;touch-action:none;}",
			"li.dragging.jsx-2359488772 .handle.jsx-2359488772{cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing;}"
		]
	})] });
}
// src/containers/list-entry.jsx
function cn(e) {
	let { id: t, text: n, clickDelete: r } = e;
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("li", {
		className: "jsx-3767672847",
		children: [n, /* @__PURE__ */ s("div", {
			onClick: () => {
				r(t);
			},
			className: "jsx-3767672847 x-gray-circle"
		})]
	}), /* @__PURE__ */ s(R, {
		id: "3767672847",
		children: ["li.jsx-3767672847{position:relative;border:1px solid #E4E9ED;border-radius:5px;padding:15px;margin-bottom:15px;}", ".x-gray-circle.jsx-3767672847{display:inline-block;position:absolute;right:15px;background-size:contain;width:17px;height:17px;cursor:pointer;}"]
	})] });
}
// src/containers/message.jsx
function ln() {
	let [e, t] = i(""), [n, r] = i("");
	if (de(() => {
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
		}), /* @__PURE__ */ s(R, {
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
function un(e) {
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
	}), /* @__PURE__ */ s(R, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/utils/compare.js
var dn = (e, t) => JSON.stringify(e) === JSON.stringify(t), X = (e) => {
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
}, Z = (e) => !isNaN(e) && !isNaN(parseFloat(e)), 
// src/containers/utils/nice-select.js
er = {
	searchable: !1,
	showSelectedItems: !1
}, tr = (e, t) => {
	new A(e, er).update();
	let n = (e) => {
		e.stopPropagation(), t(e);
	};
	e.addEventListener("change", n), e._niceSelectChange = n;
}, nr = (e) => {
	document.querySelectorAll(e.selector).forEach((e) => {
		e._niceSelect?.destroy(), delete e._niceSelect, e.removeEventListener("change", A.prototype.update), e._niceSelectChange && (e.removeEventListener("change", e._niceSelectChange), delete e._niceSelectChange);
	});
}, rr = (e) => {
	nr(e), document.querySelectorAll(e.selector).forEach((t) => tr(t, e.func));
}, Q = (e) => {
	document.querySelectorAll(e.selector).forEach((t) => {
		((e) => e.nextElementSibling?.classList.contains("nice-select"))(t) || tr(t, e.func);
	});
}, 
// src/containers/simple-details.jsx
ir, ar = class extends W {
	constructor(e) {
		super(e), ir = this.props.entityNamePlural || `${this.props.entityName}s`;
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
		let { entityName: e, fetchData: t } = this.props, [n, r] = U();
		fetch(`/api/${r}/${n}`).then((e) => e.json()).then((n) => {
			let r = {
				spinner: !1,
				[e]: n[e],
				[`${e}Saved`]: H(n[e]),
				changesToSave: !1
			};
			t && t.forEach((e) => {
				r[e] = n[e];
			}), this.setState(r, () => {
				Q({
					selector: "select",
					func: K.changeDropdownField.bind(this)
				});
			});
		});
	}
	changeFieldArgs() {
		return { changesFunction: this.checkForChanges.bind(this) };
	}
	checkForChanges() {
		return !dn(this.state[this.props.entityName], this.state[`${this.props.entityName}Saved`]);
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
			let [t, i] = U(), a = ((e, t) => (t.flat().forEach((t) => {
				t.removeFinanceSymbols && (e[t.property] = B(e[t.property]));
			}), e))(this.state[e], n);
			fetch(`/api/${i}/${t}`, {
				method: "PATCH",
				headers: {
					"x-csrf-token": r,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ [d(e)]: L(a) })
			}).then(async (t) => {
				let n = await t.json();
				if (!t.ok) return Promise.reject(n);
				let r = n[e];
				this.setState({
					spinner: !1,
					[e]: r,
					[`${e}Saved`]: H(r),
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
			t.removeFinanceSymbols && (e[t.property] = B(e[t.property]));
		}), e;
	}
	clickCopy() {
		this.setState({ copyModalOpen: !0 });
	}
	render() {
		let { hideDeleteButton: e, entityName: t, header: n, fields: r, copy: i } = this.props, { spinner: a, justSaved: o, changesToSave: l } = this.state, u = z.Children.map(this.props.children, (e) => z.cloneElement(e, {
			entityName: t,
			entityNamePlural: ir,
			initialEntity: this.state[`${t}Saved`]
		}));
		return /* @__PURE__ */ c("div", {
			className: "handy-component details-component",
			children: [
				/* @__PURE__ */ s("h1", { children: n || `${V(t)} Details` }),
				/* @__PURE__ */ c("div", {
					className: "white-box",
					children: [
						r.map((e, t) => /* @__PURE__ */ s("div", {
							className: "row",
							children: e.map((e, t) => /* @__PURE__ */ s("div", { children: this.renderField(e) }, t))
						}, t)),
						/* @__PURE__ */ c("div", { children: [
							/* @__PURE__ */ s(st, {
								justSaved: o,
								changesToSave: l,
								disabled: a,
								onClick: () => {
									this.clickSave();
								}
							}),
							!e && /* @__PURE__ */ s(ot, {
								entityName: t,
								confirmDelete: K.confirmDelete.bind(this, {
									callback: this.props.customDeletePath || this.props.deleteCallback ? this.deleteCallback.bind(this) : null,
									csrfToken: this.props.csrfToken
								})
							}),
							i && /* @__PURE__ */ s(q, {
								float: !0,
								margin: !0,
								text: "Copy",
								disabled: a,
								onClick: () => {
									this.clickCopy();
								}
							})
						] }),
						/* @__PURE__ */ s(Y, { visible: a }),
						/* @__PURE__ */ s(J, { visible: a })
					]
				}),
				this.renderCopyModal.call(this, u)
			]
		});
	}
	renderField(e) {
		switch (e.entity = this.props.entityName, e.type) {
			case "dropdown": return K.renderDropDown.bind(this)(e);
			case "switch": return K.renderSwitch.bind(this)(e);
			default: return K.renderField.bind(this)(e);
		}
	}
	deleteCallback() {
		let { deleteCallback: e, customDeletePath: t } = this.props;
		e ? e.call(this) : window.location.pathname = t;
	}
	renderCopyModal(e) {
		if (this.props.children) return /* @__PURE__ */ s(a, {
			isOpen: this.state.copyModalOpen,
			onRequestClose: j.closeModals.bind(this),
			contentLabel: "Modal",
			style: j.modalStyles(this.props.modalDimensions, this.props.modalRows),
			children: e
		});
	}
}, 
// src/containers/utils/mutate.js
or = (e, t) => {
	let n = e.indexOf(t);
	return n >= 0 && e.splice(n, 1), e;
}, 
// src/containers/search-criteria.jsx
sr = class extends W {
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
		this.niceSelectRequired() && Q({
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
			(Z(r) == 0 || Z(i) == 0 || +i < +r) && delete e[t];
		} else if (n.startDate) {
			let { startDate: r, endDate: i } = n;
			(X(r) == 0 || X(i) == 0 || Date.parse(r) > Date.parse(i)) && delete e[t];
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
		n ? i[e.name] = this.initializeObject(e) : (this.niceSelectRequired() && nr({ selector: r }), delete i[e.name]), this.setState({ criteria: i }, () => {
			n && this.niceSelectRequired() && Q({
				selector: r,
				func: this.updateField.bind(this)
			});
		});
	}
	updateOptionCheckbox(e, t, n) {
		let r = n.target.checked, { criteria: i } = this.state, a = i[e.name].value;
		r ? a.push(t.value) : or(a, t.value), this.setState({ criteria: i });
	}
	initializeObject(e) {
		let { name: t, dbName: n } = e, r = {};
		switch (e.type) {
			case "number range":
				r.minValue = 0, r.maxValue = 1;
				break;
			case "date range":
				let t = /* @__PURE__ */ new Date();
				r.startDate = ae(t), r.endDate = ae(t);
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
						/* @__PURE__ */ s(q, {
							onClick: () => this.clickSearch(),
							text: t,
							disabled: e,
							submit: !0
						})
					]
				}),
				/* @__PURE__ */ s(Y, { visible: e }),
				/* @__PURE__ */ s(J, { visible: e })
			]
		}), /* @__PURE__ */ s(R, {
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
								children: j.renderSwitchComponent({
									onChange: this.updateCheckbox.bind(this, e),
									checked: t,
									property: e.name
								})
							})
						}), this.renderField.call(this, e, t)]
					})
				}, `${e.name}${e.type === "number range" ? "-range" : ""}`);
			})
		}), /* @__PURE__ */ s(R, {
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
		let { criteria: n } = this.state, r = e.columnHeader || V(e.name), i = n[e.name] && n[e.name].hasOwnProperty("value") ? n[e.name].value : "", a = n[e.name] && n[e.name].hasOwnProperty("text") ? n[e.name].text : "";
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
			}), /* @__PURE__ */ s(R, {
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
						onClick: j.changeState.bind(this, l, !0)
					}) : null,
					/* @__PURE__ */ s(ne, {
						isOpen: this.state[l],
						onClose: j.closeModals.bind(this),
						options: this.state[e.responseArrayName] || [],
						property: e.optionDisplayProperty,
						func: (t) => {
							this.selectModalOption(e, t, l);
						},
						noneOption: !1
					})
				] });
			case "number range":
				let u = n[e.name] && n[e.name].hasOwnProperty("minValue") ? n[e.name].minValue : "", d = n[e.name] && n[e.name].hasOwnProperty("maxValue") ? n[e.name].maxValue : "", f = Z(u), p = Z(d), m = f && p && +u > +d, h = t && (!f || m), g = t && (!p || m);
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
				}), /* @__PURE__ */ s(R, {
					id: "455868944",
					children: [
						".number-range.jsx-455868944{width:100px !important;}",
						".min.jsx-455868944{margin-right:15px;}",
						".red.jsx-455868944{border:solid 1px red !important;}"
					]
				})] });
			case "date range":
				let _ = n[e.name] && n[e.name].hasOwnProperty("startDate") ? n[e.name].startDate : "", v = n[e.name] && n[e.name].hasOwnProperty("endDate") ? n[e.name].endDate : "", y = X(_), b = X(v), x = y && b && Date.parse(_) > Date.parse(v), S = t && (!y || x), C = t && (!b || x);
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
							value: _,
							disabled: !t,
							className: `jsx-455868944 number-range min ${S ? "red" : ""}`
						}),
						"End Date: ",
						/* @__PURE__ */ s("input", {
							onChange: this.updateRangeField.bind(this, "endDate"),
							"data-field": e.name,
							value: v,
							disabled: !t,
							className: `jsx-455868944 number-range max ${C ? "red" : ""}`
						}),
						/* @__PURE__ */ s("div", { className: "jsx-455868944 no-field-error" })
					]
				}), /* @__PURE__ */ s(R, {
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
				}), /* @__PURE__ */ s(R, {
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
}, $ = (e, t, n) => {
	Array.isArray(t) ? t.forEach((t, r) => {
		/\[\]$/.test(e) ? n(e, t) : $(`${e}[${typeof t == "object" && t ? r : ""}]`, t, n);
	}) : ((e) => Object.prototype.toString.call(e) === "[object Object]")(t) ? Object.keys(t).forEach((r) => $(`${e}[${r}]`, t[r], n)) : n(e, t);
}, cr = (e) => {
	let t = [], n = (e, n) => {
		let r = typeof n == "function" ? n() : n;
		t.push(`${encodeURIComponent(e)}=${encodeURIComponent(r ?? "")}`);
	};
	return Object.keys(e).forEach((t) => $(t, e[t], n)), t.join("&").replace(/%20/g, "+");
}, 
// src/containers/search-index.jsx
lr = class extends W {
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
		j.updateJobModal.call(this);
	}
	fetchEntities() {
		let { batchSize: e, staticSearchCriteria: t } = this.props, { directory: n, page: r, orderByColumn: i, orderByDir: a, searchCriteria: o, arrayName: s } = this.state, c = Object.assign({}, o, t || {}), l = {
			batchSize: e,
			page: r,
			orderBy: i.dbName || d(i.name),
			orderDir: a,
			searchCriteria: c
		};
		fetch(`/api/${n}?${cr(L(l))}`).then((e) => e.json()).then((e) => {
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
			search_criteria: L(t)
		};
		fetch(`/api/${n}/export?${cr(r)}`).then((e) => e.json()).then((e) => {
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
		let { showNewButton: e, showExportButton: t, newButtonText: n, entityName: r, header: i, searchModalRows: a } = this.props, { spinner: o, columns: l, directory: u, arrayName: d, entityNamePlural: f, searchCriteria: p } = this.state, m = Object.keys(p).length > 0, h = z.Children.map(this.props.children, (e) => {
			if (e && e.props.fields) return z.cloneElement(e, {
				callback: this.updateSearchCriteria.bind(this),
				criteria: p,
				rows: a,
				entityNamePlural: f
			});
		}), g = z.Children.map(this.props.children, (e) => {
			if (e && e.props.initialEntity) return z.cloneElement(e, {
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
					children: i || V(f)
				}),
				e && /* @__PURE__ */ s(q, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					text: n || `Add ${V(r)}`,
					onClick: M.clickNew.bind(this)
				}),
				t && /* @__PURE__ */ s(q, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					onClick: this.clickExport.bind(this),
					text: "Export"
				}),
				/* @__PURE__ */ s("a", {
					onClick: j.changeState.bind(this, "searchModalOpen", !this.state.searchModalOpen),
					className: "jsx-2891025996 " + ("btn search-button" + j.renderDisabledButtonClass(this.state.spinner) + (m ? " active" : "") || "")
				}),
				/* @__PURE__ */ c("div", {
					className: "jsx-2891025996 white-box",
					children: [
						/* @__PURE__ */ c("div", {
							className: "jsx-2891025996 top-section",
							children: [
								/* @__PURE__ */ s(Y, { visible: o }),
								/* @__PURE__ */ s(J, { visible: o }),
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
														children: e.header || V(e.name)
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
													let r = e[t.name], i = t.convertToLocalTime ? oe(/* @__PURE__ */ new Date(r * 1e3)) : r;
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
				j.renderJobModal.call(this, this.state.job),
				/* @__PURE__ */ s(R, {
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
			onRequestClose: j.closeModals.bind(this),
			contentLabel: "Modal",
			style: j.searchModalStyles(this.props.searchModalDimensions, this.props.searchModalRows),
			children: e
		});
	}
	renderNewModal(e) {
		if (this.props.showNewButton) return /* @__PURE__ */ s(a, {
			isOpen: this.state.newEntityModalOpen,
			onRequestClose: j.closeModals.bind(this),
			contentLabel: "Modal",
			style: j.newEntityModalStyles(this.props.newModalDimensions, this.props.newModalRows),
			children: e
		});
	}
	renderPageLinks() {
		let { pageNumbers: e, morePages: t } = this.state;
		if (!e) return null;
		let n = e[0] !== 1, r = t, i = e.length;
		return n && (i += 1), r && (i += 1), /* @__PURE__ */ c("div", {
			className: R.dynamic([["3170455791", [i]]]) + " page-links-section",
			children: [/* @__PURE__ */ s("div", {
				className: R.dynamic([["3170455791", [i]]]) + " page-link-boxes-container",
				children: /* @__PURE__ */ c("div", {
					className: R.dynamic([["3170455791", [i]]]) + " page-link-boxes-grid",
					children: [
						n ? /* @__PURE__ */ s("div", {
							className: R.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "←"
						}) : null,
						e.map((e) => e === this.state.page ? /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(this.state.page - 1);
							},
							className: R.dynamic([["3170455791", [i]]]) + " page-link-box current-page",
							children: e
						}, e) : /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(e);
							},
							className: R.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: e
						}, e)),
						r ? /* @__PURE__ */ s("div", {
							onClick: () => {
								this.changePage(this.state.page + 1);
							},
							className: R.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "→"
						}) : null
					]
				})
			}), /* @__PURE__ */ s(R, {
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
ur = () => {
	let e = /* @__PURE__ */ new Date();
	return `${e.getMonth() + 1}/${e.getDate()}/${e.getFullYear().toString().slice(-2)}`;
}, dr = (e) => {
	let { currentOrder: t, draggedIndex: n, dropZoneIndex: r } = e, i = {};
	r == -1 && (i[0] = t[n], delete t[n]);
	for (var a = Object.values(t), o = 0; o < Object.keys(t).length; o++) (r == -1 || o != n) && (i[Object.keys(i).length] = a[o]), o == r && (i[Object.keys(i).length] = a[n]);
	return i;
}, 
// src/index.js
ei = {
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
export { ct as BottomButtons, q as Button, j as Common, at as ConfirmDelete, lt as ConfirmModal, ot as DeleteButton, K as Details, nn as FullIndex, Y as GrayedOut, M as Index, an as ListBox, on as ListBoxReorderable, cn as ListEntry, re as MONTHS, ln as Message, un as ModalMessage, ne as ModalSelect, ei as ModalSelectStyles, rn as OutlineButton, st as SaveButton, I as SearchBar, sr as SearchCriteria, lr as SearchIndex, ar as SimpleDetails, J as Spinner, tn as Table, N as alphabetizeArrayOfObjects, P as commonSort, L as convertObjectKeysToUnderscore, tt as createEntity, H as deepCopy, rt as deleteEntity, nr as destroyNiceSelect, e as ellipsis, et as fetchEntities, r as fetchEntity, G as getCsrfToken, ce as hyphenCase, dn as objectsAreEqual, ie as ordinatize, U as parseUrl, le as pluckFromObjectsArray, t as pluralize, dr as rearrangeFields, B as removeFinanceSymbols, or as removeFromArray, rr as resetNiceSelect, n as sendRequest, Q as setUpNiceSelect, F as sortArrayOfObjects, X as stringIsDate, Z as stringIsNumber, ae as stringifyDate, oe as stringifyFullDate, se as stringifyJSONFields, V as titleCase, ur as todayDMY, nt as updateEntity };

//# sourceMappingURL=index.mjs.map