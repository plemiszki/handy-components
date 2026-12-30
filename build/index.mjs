import W from "styled-jsx/style.js";
import G, { Component as st, useEffect as lt, useRef as i, useState as a } from "react";
import o from "react-modal";
import s from "@mui/material/CircularProgress";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import d from "@mui/icons-material/Clear";
import { camelCase as f, noCase as p, snakeCase as m } from "change-case";
import { titleCase as h } from "title-case";
import g from "lodash/get.js";
import _ from "lodash/set.js";
import { Tooltip as v } from "react-tooltip";
import y from "@mui/material/IconButton";
import b from "@mui/icons-material/AddBoxOutlined";
import x from "@mui/icons-material/FileDownloadOutlined";
import S from "@mui/icons-material/FilterAlt";
import C from "@mui/icons-material/FilterAltOff";
import w from "@mui/icons-material/ChevronRight";
import T from "@mui/icons-material/ChevronLeft";
import E from "lodash/orderBy.js";
import { DndContext as D, KeyboardSensor as O, PointerSensor as k, closestCenter as A, useSensor as ee, useSensors as te } from "@dnd-kit/core";
import { SortableContext as ne, arrayMove as j, sortableKeyboardCoordinates as M, useSortable as N, verticalListSortingStrategy as P } from "@dnd-kit/sortable";
import { restrictToParentElement as F, restrictToVerticalAxis as re } from "@dnd-kit/modifiers";
import { CSS as ie } from "@dnd-kit/utilities";
import ae from "nice-select2";
// src/containers/progress.jsx
function I(e) {
	let { spinnerSize: t = 60, styles: n = {}, visible: r } = e;
	if (!r) return null;
	let i = Object.assign({
		left: `calc(50% - ${t / 2}px)`,
		top: `calc(50% - ${t / 2}px)`
	}, n);
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
		style: i,
		className: "jsx-1783292938 spinner handy-progress",
		children: /* @__PURE__ */ l(s, {
			"aria-label": "Loading…",
			size: t,
			sx: {
				color: "#000",
				display: "block"
			}
		})
	}), /* @__PURE__ */ l(W, {
		id: "1783292938",
		children: [".spinner.handy-progress.jsx-1783292938{position:absolute;line-height:0;background-image:none;}"]
	})] });
}
// src/containers/job-modal.jsx
function oe({ job: e, isOpen: t, onClose: n }) {
	if (!e) return null;
	let r = e.status === "failed" || e.status === "success" && e.metadata.useErrorsModalOnSuccess, i = e.status === "success" && e.metadata.showSuccessMessageModal;
	return r ? /* @__PURE__ */ u(o, {
		isOpen: t,
		onRequestClose: n,
		contentLabel: "Modal",
		style: L.jobErrorsModalStyles(),
		children: [/* @__PURE__ */ u("div", {
			className: "jsx-4165439150 errors-modal",
			children: [/* @__PURE__ */ l("h1", {
				className: "jsx-4165439150",
				children: e.firstLine
			}), e.errorsText.split("\n").map((e, t) => {
				let n = "";
				return e.substr(e.length - 3) === " :)" && (n = " green", e = e.substr(0, e.length - 3)), /* @__PURE__ */ l("div", {
					className: `jsx-4165439150 error${n}`,
					children: e
				}, t);
			})]
		}), /* @__PURE__ */ l(W, {
			id: "4165439150",
			children: [
				"h1.jsx-4165439150{color:#2c2f33;font-family:\"TeachableSans-SemiBold\";font-size:20px;line-height:27px;max-width:350px;margin:auto;margin-bottom:10px;}",
				".error.jsx-4165439150{font-size:14px;line-height:22px;background:pink;border:solid 1px red;border-radius:5px;padding:3px;margin-bottom:5px;color:black;}",
				".error.green.jsx-4165439150{background:lightgreen;border:solid 1px green;}"
			]
		})]
	}) : i ? /* @__PURE__ */ u(o, {
		isOpen: t,
		contentLabel: "Modal",
		style: L.jobSuccessModalStyles(),
		children: [/* @__PURE__ */ u("div", {
			className: "jsx-1768850469",
			children: [/* @__PURE__ */ l("h1", {
				className: "jsx-1768850469",
				children: e.firstLine
			}), /* @__PURE__ */ l("a", {
				onClick: n,
				className: "jsx-1768850469",
				children: "OK"
			})]
		}), /* @__PURE__ */ l(W, {
			id: "1768850469",
			children: [
				"h1.jsx-1768850469{color:#2c2f33;font-family:\"TeachableSans-SemiBold\";font-size:20px;line-height:27px;max-width:none;margin:auto;margin-bottom:20px;}",
				"a.jsx-1768850469{display:inline-block;text-align:center;font-size:12px;border-radius:100px;font-family:\"TeachableSans-Bold\";padding:15px 40px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;color:white;background-color:var(--button-color);cursor:pointer;}",
				"a.jsx-1768850469:hover{background-color:var(--highlight-color);}"
			]
		})]
	}) : /* @__PURE__ */ l(o, {
		isOpen: t,
		contentLabel: "Modal",
		style: L.jobModalStyles(),
		children: /* @__PURE__ */ u("div", {
			className: "jobs-modal",
			children: [
				/* @__PURE__ */ l(I, {
					visible: !0,
					styles: { top: "calc(35% - 30px)" }
				}),
				/* @__PURE__ */ l("div", {
					className: "first-line",
					children: e.firstLine
				}),
				/* @__PURE__ */ u("div", {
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
// src/containers/modules/common.jsx
var L = {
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
		if (e) return G.createElement("div", {
			className: "grayed-out",
			style: i
		});
	},
	renderJobModal: function(e) {
		return /* @__PURE__ */ l(oe, {
			job: e,
			isOpen: this.state.jobModalOpen,
			onClose: L.closeModals.bind(this)
		});
	},
	renderSpinner: (e, t = {}) => {
		let { spinnerSize: n = 90, styles: r = {} } = t, i = Object.assign({
			width: n,
			height: n,
			left: "calc(50% - " + n / 2 + "px)",
			top: "calc(50% - " + n / 2 + "px)"
		}, r);
		if (e) return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
			style: i,
			className: "jsx-2531000965 spinner"
		}), /* @__PURE__ */ l(W, {
			id: "2531000965",
			children: [".jsx-2531000965{position:absolute;background-position:center;opacity:0.75;}"]
		})] });
	},
	renderSwitchComponent(e = {}) {
		let { height: t = 34, width: n = 60, circleSize: r = 26, color: i, inputClassName: a = null } = e, o = n - r - 8;
		return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("label", {
			className: W.dynamic([["1660798313", [
				n,
				t,
				i ? `#${i}` : "var(--button-color)",
				o,
				o,
				o,
				r,
				r
			]]]),
			children: [/* @__PURE__ */ l("input", {
				type: "checkbox",
				onChange: e.onChange,
				checked: e.checked,
				"data-entity": e.entity,
				"data-field": e.property,
				disabled: e.readOnly,
				className: W.dynamic([["1660798313", [
					n,
					t,
					i ? `#${i}` : "var(--button-color)",
					o,
					o,
					o,
					r,
					r
				]]]) + " " + (a || "")
			}), /* @__PURE__ */ l("div", {
				"data-test": e.testLabel,
				className: W.dynamic([["1660798313", [
					n,
					t,
					i ? `#${i}` : "var(--button-color)",
					o,
					o,
					o,
					r,
					r
				]]]) + " oval"
			})]
		}), /* @__PURE__ */ l(W, {
			id: "1660798313",
			dynamic: [
				n,
				t,
				i ? `#${i}` : "var(--button-color)",
				o,
				o,
				o,
				r,
				r
			],
			children: [
				`label.__jsx-style-dynamic-selector{position:relative;display:inline-block;vertical-align:middle;width:${n}px;height:${t}px;}`,
				"input.__jsx-style-dynamic-selector{display:none !important;}",
				`input.__jsx-style-dynamic-selector:checked+div.oval.__jsx-style-dynamic-selector{background-color:${i ? `#${i}` : "var(--button-color)"};}`,
				`input.__jsx-style-dynamic-selector:checked+div.oval.__jsx-style-dynamic-selector:before{-webkit-transform:translateX(${o}px);-ms-transform:translateX(${o}px);-webkit-transform:translateX(${o}px);-ms-transform:translateX(${o}px);transform:translateX(${o}px);}`,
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
						}) : (clearInterval(this.state.updateJobInterval), L.finishJob.call(this, Object.assign(e, { job: n })));
					});
				}, 1500);
				this.setState({ updateJobInterval: n });
			} else t.status !== "success" && t.status !== "failed" || n || L.finishJob.call(this, Object.assign(e, { job: t }));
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
R = {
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
z = (e, t) => {
	if (e === void 0) throw `alphabetize array of objects - array is missing (alphabetizing by ${t})`;
	if (t === void 0) throw "alphabetize array of objects - property is missing";
	return e.sort(function(e, n) {
		if (e[t] === void 0 || n[t] === void 0) throw `alphabetize array of objects - ${t} property does not exist in array element`;
		return e[t].toString().toUpperCase() < n[t].toString().toUpperCase() ? -1 : +(e[t].toString().toUpperCase() > n[t].toString().toUpperCase());
	});
}, B = (e, t, n) => {
	if (!e || !t) throw "commonSort is missing proper arguments";
	var r = t[e];
	if (n && n.date) {
		let e = n.dateSortFirst || [], t = n.dateSortLast || [];
		return e.includes(r) ? /* @__PURE__ */ new Date("Jan 01 1900") : t.includes(r) ? /* @__PURE__ */ new Date("Jan 01 3000") : new Date(r);
	}
	return typeof r == "string" || r instanceof String ? r.toLowerCase() : typeof r == "boolean" ? r.toString().toLowerCase() : r;
}, se = (e, t) => {
	let n = Array.isArray(t) ? t[0] : t;
	return e.sort(function(e, r) {
		return parseInt(e[n]) < parseInt(r[n]) ? -1 : parseInt(e[n]) > parseInt(r[n]) ? 1 : Array.isArray(t) ? (n = t[1], parseInt(e[n]) < parseInt(r[n]) ? -1 : +(parseInt(e[n]) > parseInt(r[n]))) : 0;
	});
};
// src/containers/search-bar.jsx
function ce(e) {
	let { margin: t = !1, onChange: n, onClear: r, value: a, style: o } = e, s = i(null);
	return /* @__PURE__ */ u(c, { children: [r ? /* @__PURE__ */ u("span", {
		style: o,
		className: W.dynamic([["3057536550", [t ? "30px" : "0", t ? "30px" : "0"]]]) + " search-bar",
		children: [/* @__PURE__ */ l("input", {
			ref: s,
			onChange: n,
			value: a,
			className: W.dynamic([["3057536550", [t ? "30px" : "0", t ? "30px" : "0"]]]) + " search-box clearable"
		}), a && /* @__PURE__ */ l("button", {
			type: "button",
			onClick: () => {
				r(), s.current?.focus();
			},
			"aria-label": "Clear search",
			title: "Clear search",
			className: W.dynamic([["3057536550", [t ? "30px" : "0", t ? "30px" : "0"]]]) + " clear",
			children: /* @__PURE__ */ l(d, { sx: {
				fontSize: 18,
				display: "block"
			} })
		})]
	}) : /* @__PURE__ */ l("input", {
		onChange: n,
		value: a,
		style: o,
		className: W.dynamic([["3057536550", [t ? "30px" : "0", t ? "30px" : "0"]]]) + " search-box"
	}), /* @__PURE__ */ l(W, {
		id: "3057536550",
		dynamic: [t ? "30px" : "0", t ? "30px" : "0"],
		children: [
			`input.search-box.__jsx-style-dynamic-selector{float:right;width:250px;font-size:12px;line-height:17px;color:#5f5f5f;padding:15px 15px 15px 50px;background-position:15px 15px;border:solid 1px #e4e9ed;border-radius:100px;margin-right:${t ? "30px" : "0"};}`,
			`.search-bar.__jsx-style-dynamic-selector{position:relative;display:block;float:right;margin-right:${t ? "30px" : "0"};}`,
			"input.search-box.clearable.__jsx-style-dynamic-selector{float:none;display:block;margin-right:0;padding-right:40px;}",
			".clear.__jsx-style-dynamic-selector{position:absolute;top:50%;right:12px;-webkit-transform:translateY(-50%);-ms-transform:translateY(-50%);transform:translateY(-50%);padding:4px;border:none;border-radius:50%;background:transparent;color:#bebebe;cursor:pointer;line-height:0;-webkit-transition:color 150ms;transition:color 150ms;}",
			".clear.__jsx-style-dynamic-selector:hover{color:#888888;}"
		]
	})] });
}
// src/containers/modal-select.jsx
var V = {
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
function H(e) {
	let { func: t, noneOption: n, options: r, property: i, isOpen: s, onClose: d, zIndex: f } = e;
	if (f) {
		let { overlay: e, ...t } = V;
		e = Object.assign(e, { zIndex: f }), V = {
			overlay: e,
			...t
		};
	}
	let [p, m] = a(""), h = R.filterSearchText({
		entities: r,
		text: p,
		property: i
	});
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l(o, {
		isOpen: s,
		onRequestClose: d.bind(this),
		style: V,
		children: /* @__PURE__ */ u("div", {
			className: "jsx-490815006 modal-select handy-component",
			children: [/* @__PURE__ */ l(ce, {
				onChange: (e) => {
					m(e.target.value);
				},
				value: p,
				style: {
					float: "none",
					width: "100%",
					marginBottom: 10
				}
			}), /* @__PURE__ */ u("ul", {
				className: "jsx-490815006",
				children: [n && /* @__PURE__ */ l("li", {
					onClick: () => {
						m(""), t(option);
					},
					"data-id": null,
					"data-type": null,
					className: "jsx-490815006",
					children: "(None)"
				}), z(h, i).map((e, n) => /* @__PURE__ */ l("li", {
					onClick: () => {
						m(""), t(e);
					},
					"data-id": e.id,
					"data-type": e.itemType,
					className: "jsx-490815006",
					children: e[i]
				}, n))]
			})]
		})
	}), /* @__PURE__ */ l(W, {
		id: "490815006",
		children: [
			"li.jsx-490815006{line-height:17px;cursor:pointer;padding:10px;border:solid 1px #5F5F5F;border-radius:6px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;margin-bottom:10px;}",
			"li.jsx-490815006:last-of-type{margin-bottom:0;}",
			"li.jsx-490815006:hover{background-color:#F5F6F7;}"
		]
	})] });
}
// src/containers/utils/convert.js
var le = [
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
], U = (e) => {
	if (Array.isArray(e) || [
		"string",
		"number",
		"boolean"
	].indexOf(typeof e) > -1) return e;
	let t = {};
	return Object.keys(e).forEach((n) => {
		let r = e[n];
		r && typeof r == "object" && Array.isArray(r) === !1 && (r = U(r)), t[m(n)] = r;
	}), t;
}, e = (e, t) => e.length > t ? e.slice(0, t) + "..." : e, ue = (e) => {
	var t = e % 10, n = e % 100;
	return t == 1 && n != 11 ? e + "st" : t == 2 && n != 12 ? e + "nd" : t == 3 && n != 13 ? e + "rd" : e + "th";
}, t = (e, t) => t === 1 ? e : e + "s", K = (e) => e.replace("$", "").replace(",", ""), de = (e) => e.getMonth() + 1 + "/" + e.getDate() + "/" + e.getFullYear().toString().slice(-2), et = (e) => `${le[e.getMonth()]} ${ue(e.getDate())}, ${e.getFullYear()}`, tt = (e) => {
	let { entity: t, jsonFields: n } = e;
	return n.forEach((e) => {
		t[e] = JSON.stringify(t[e], null, 2);
	}), t;
}, q = (e) => h(p(e)), nt = (e) => p(e).replaceAll(" ", "-"), 
// src/containers/utils/copy.js
J = (e) => {
	if (typeof e == "object") {
		if (Array.isArray(e)) {
			for (var t = e.length, n = Array(t), r = 0; r < t; r++) n[r] = J(e[r]);
			return n;
		}
		var n = {};
		for (var i in n.prototype = e.prototype, e) n[i] = J(e[i]);
		return n;
	}
	return e;
}, 
// src/containers/utils/extract.js
Y = () => {
	let e = window.location.pathname.split("/");
	return [e[e.length - 1], e[e.length - 2]];
}, rt = (e) => {
	for (let t = 0; t < e.array.length; t++) if (e.array[t][e.property] === e.value) return e.array[t];
}, it = (e, t, n) => {
	Array.isArray(t) ? t.forEach((t, r) => {
		/\[\]$/.test(e) ? n(e, t) : it(`${e}[${typeof t == "object" && t ? r : ""}]`, t, n);
	}) : ((e) => Object.prototype.toString.call(e) === "[object Object]")(t) ? Object.keys(t).forEach((r) => it(`${e}[${r}]`, t[r], n)) : n(e, t);
}, X = (e) => {
	let t = [], n = (e, n) => {
		let r = typeof n == "function" ? n() : n;
		t.push(`${encodeURIComponent(e)}=${encodeURIComponent(r ?? "")}`);
	};
	return Object.keys(e).forEach((t) => it(t, e[t], n)), t.join("&").replace(/%20/g, "+");
}, 
// src/containers/utils/requests.js
at = ({ args: e, requiredArgs: t, prefix: n }) => {
	t.forEach((t) => {
		if (!Object.keys(e).includes(t)) throw n ? `${n} - ${t} missing` : `${t} missing`;
	});
}, ot = (e, t = {}) => {
	let { method: n = "GET", data: r } = t, i = { method: n };
	if (n === "GET" && r && (e = `${e}?${new URLSearchParams(U(r))}`), n !== "GET") {
		let e = {
			"x-csrf-token": Z(),
			"Content-Type": "application/json"
		};
		i = {
			...i,
			headers: e
		}, r && (i = {
			...i,
			body: JSON.stringify(U(r))
		});
	}
	return fetch(e, i).then(async (e) => {
		let t = await e.json();
		return e.ok ? Promise.resolve(t) : Promise.reject(t);
	});
}, n = (e = {}) => {
	let { directory: t = Y()[1], id: n = Y()[0] } = e;
	return fetch(`/api/${t}/${n}`).then((e) => e.json());
}, ct = (e = {}) => {
	let { directory: t = Y()[0], data: n } = e, r = `/api/${t}`;
	return n && (r = `${r}?${X(U(n))}`), fetch(r).then((e) => e.json());
}, r = (e = {}) => {
	let { directory: t = Y()[0], entityName: n, entity: r, additionalData: i } = e;
	at({
		args: e,
		requiredArgs: [
			"entityName",
			"entity",
			"directory"
		],
		prefix: "create entity"
	});
	let a = Z(), o = { [m(n)]: U(r) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(o, { [m(e)]: U(i[e]) });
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
}, ut = (e = {}) => {
	let { id: t = Y()[0], directory: n = Y()[1], entityName: r, additionalData: i, jsonFieldsToConvert: a = [] } = e, { entity: o } = e;
	if (!n) throw "update entity - missing directory";
	a && (a.forEach((e) => {
		let t = o[e];
		t = U(t), o[e] = t;
	}), o = tt({
		entity: o,
		jsonFields: a
	}));
	let s = Z(), c = { [m(r)]: U(o) };
	return i && Object.keys(i).forEach((e) => {
		Object.assign(c, { [m(e)]: U(i[e]) });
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
}, dt = (e = {}) => {
	let { id: t = Y()[0], directory: n = Y()[1] } = e, r = Z();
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
}, Z = () => {
	let e = document.querySelector("meta[name=\"csrf-token\"]");
	return e ? e.getAttribute("content") : null;
}, 
// src/containers/modules/details.jsx
Q = {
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
		Q.changeField.call(this, {
			entity: t,
			property: n
		}, e);
	},
	changeField(e, t) {
		let { entities: n, entitiesIndex: r, entity: i, errorsProperty: a, property: o, nestedKeys: s = [] } = e, c = this.changeFieldArgs(), l = Q.getErrors.call(this, e), u = t.target, d, f;
		Q.removeFieldError(l, a || o), d = u.tagName === "SELECT" ? ((e) => e === "t" || e !== "f" && e)(u.value) : u.type === "checkbox" ? u.checked : u.value, i ? f = this.state[i] : n && (f = this.state[n][r]), _(f, [o].concat(s), d), c.beforeSave && c.beforeSave.call(this, f, o, d);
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
		}), dt().then((e) => {
			if (t) t.call({}, e);
			else {
				let e = Y()[1];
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
		return e.columnHeader || q(e.property);
	},
	getValue(e) {
		let { value: t, entity: n, entities: r, entitiesIndex: i, property: a, nestedKeys: o = [] } = e;
		if (t) return t || "";
		if (n) {
			let e = [n, a].concat(o);
			return g(this.state, e, "");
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
		let t = Q.getColumnHeader(e), { errors: n } = this.state, { entity: r, property: i, errorsProperty: a, hideFieldError: o } = e, s = Q.fieldHasError(n, a || i), d = Q.errorText(n, a || i), f;
		if (f = e.boolean && e.readOnly ? this.state[r][i] ? "Yes" : "No" : e.boolean ? (this.state[r][i] ? "t" : "f") || "" : this.state[r][i] || "", !e.boolean) {
			if (!e.options && !e.optionsArrayName) throw `render dropdown - missing 'options' or 'optionsArrayName' argument (rendering ${e.property} field)`;
			if (!e.options && this.state[e.optionsArrayName] === void 0) throw `render dropdown - this.state.${optionsArrayName} does not exist (rendering ${e.property} field)`;
		}
		let p = e.options || this.state[e.optionsArrayName];
		if (e.readOnly) {
			if (!e.boolean && f !== "") {
				if (e.optional && e.noneValue === f) f = "(None)";
				else {
					let t = p.find((t) => (e.optionValueProperty ? t[e.optionValueProperty] : t.value || t.id) == f);
					f = t ? t[e.optionDisplayProperty] : "";
				}
			}
			return Q.renderField.call(this, Object.assign(e, { value: f }));
		}
		return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
			className: `jsx-675601289 col-xs-${e.columnWidth} ${s ? "has-error" : ""} ${e.maxOptions ? `select-scroll-${e.maxOptions}` : "select-scroll-6"}`,
			children: [
				/* @__PURE__ */ l("h2", {
					className: "jsx-675601289",
					children: t
				}),
				Q.renderSubheader(e),
				/* @__PURE__ */ u("select", {
					onChange: Q.changeDropdownField.bind(this, e),
					value: f,
					"data-entity": e.entity,
					"data-field": e.property,
					className: "jsx-675601289",
					children: [function(e) {
						if (e.optional) return /* @__PURE__ */ l("option", {
							value: e.noneValue || "",
							children: "(None)"
						}, -1);
					}(e), function(e, t) {
						return e.boolean ? [/* @__PURE__ */ l("option", {
							value: "t",
							children: "Yes"
						}, 0), /* @__PURE__ */ l("option", {
							value: "f",
							children: "No"
						}, 1)] : z(t, e.optionSortProperty || e.optionDisplayProperty || "text").map((t, n) => /* @__PURE__ */ l("option", {
							value: t[e.optionValueProperty] || t.value || t.id,
							children: t[e.optionDisplayProperty || "text"]
						}, n));
					}(e, p)]
				}),
				o ? null : Q.renderDropdownFieldError(d)
			]
		}), /* @__PURE__ */ l(W, {
			id: "675601289",
			children: [".has-error.jsx-675601289 .nice-select.jsx-675601289{border-color:red;-webkit-transition:none;transition:none;}"]
		})] });
	},
	renderDropdownFieldError(e) {
		return e ? G.createElement("div", { className: "yes-dropdown-field-error" }, e) : G.createElement("div", { className: "no-dropdown-field-error" });
	},
	renderCheckbox(e) {
		let t = Q.getColumnHeader(e), { errors: n } = this.state, { property: r, errorsProperty: i } = e, a = Q.errorText(n, i || r);
		return e.hidden ? /* @__PURE__ */ l("div", { className: `col-xs-${e.columnWidth}` }) : /* @__PURE__ */ u("div", {
			className: `col-xs-${e.columnWidth}`,
			children: [
				/* @__PURE__ */ l("input", {
					id: `${e.entity}-${e.property}`,
					className: "checkbox",
					type: "checkbox",
					onChange: Q.changeField.bind(this, e),
					checked: this.state[e.entity][e.property] || !1,
					"data-entity": e.entity,
					"data-field": e.property
				}),
				/* @__PURE__ */ l("label", {
					className: "checkbox",
					htmlFor: `${e.entity}-${e.property}`,
					children: t
				}),
				Q.renderFieldError(a, e)
			]
		});
	},
	renderSwitch(e) {
		let { entity: t, property: n, readOnly: r, columnWidth: i, center: a, style: o, hidden: s, visible: c, color: d } = e, f = Q.getColumnHeader(e), p = Q.getValue.call(this, e) || !1;
		return s || e.hasOwnProperty("visible") && !c ? /* @__PURE__ */ l("div", { className: `col-xs-${i}` }) : /* @__PURE__ */ u("div", {
			className: `col-xs-${i} ${a ? "text-center" : ""}`,
			style: o,
			children: [
				/* @__PURE__ */ l("h2", { children: f }),
				Q.renderSubheader(e),
				L.renderSwitchComponent({
					onChange: Q.changeField.bind(this, e),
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
		let { columnOffset: t, columnWidth: n, containerClassSuffix: r, entitiesIndex: i, entity: a, errorsProperty: o, hidden: s, inputStyles: d, noneOption: f, optionDisplayProperty: p, optionsArrayName: m, placeholder: h, property: g, readOnly: _, rows: v, styles: y, type: b, visible: x } = e, S = t ? `col-xs-${n} col-xs-offset-${t}` : `col-xs-${n}`;
		if (r && (S += ` ${r}`), s || e.hasOwnProperty("visible") && !x) return /* @__PURE__ */ l("div", { className: S });
		let C = Q.getErrors.call(this, e), w = Q.fieldHasError(C, o || g), T = Q.errorText(C, o || g), E;
		switch (b) {
			case "modal":
				if (p == null) throw `missing optionDisplayProperty (rendering ${g} field)`;
				let t = g.slice(0, -2), r = m || `${t}s`;
				if (this.state[r] === void 0) throw `this.state.${r} does not exist (rendering ${g} field)`;
				let o = this.state[a][`${t}Id`];
				if (E = "", this.state[r] && o) {
					let e = rt({
						array: this.state[r],
						property: "id",
						value: +o
					});
					E = e ? e[p] : "";
				}
				return /* @__PURE__ */ u(c, { children: [
					/* @__PURE__ */ u("div", {
						className: `col-xs-${n - 1}`,
						style: y,
						children: [
							Q.renderHeader(e),
							/* @__PURE__ */ l("input", {
								className: Q.inputClassName(w),
								onChange: Q.changeField.bind(this, e),
								value: E,
								placeholder: h,
								"data-field": g,
								readOnly: !0,
								style: d
							}),
							Q.renderTagsBelowField(e, T)
						]
					}),
					_ ? /* @__PURE__ */ l("div", { className: "col-xs-1" }) : /* @__PURE__ */ l("div", {
						className: "col-xs-1 select-from-modal",
						onClick: L.changeState.bind(this, `${t}sModalOpen`, !0)
					}),
					/* @__PURE__ */ l(H, {
						isOpen: this.state[`${t}sModalOpen`],
						onClose: L.closeModals.bind(this),
						options: z(this.state[r], p),
						property: p,
						func: (n) => {
							Q.selectModalOption.call(this, n, t, e);
						},
						noneOption: f
					}, 3)
				] });
			case "textbox": return E = Q.getValue.call(this, e), /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
				style: y,
				className: `jsx-729133289 textbox-field ${S}`,
				children: [
					Q.renderHeader(e),
					/* @__PURE__ */ l("textarea", {
						rows: v,
						onChange: Q.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						style: d,
						readOnly: _,
						className: "jsx-729133289 " + (Q.inputClassName(w) || "")
					}),
					Q.renderTagsBelowField(e, T),
					Q.renderCharacterCount.call(this, e)
				]
			}), /* @__PURE__ */ l(W, {
				id: "729133289",
				children: ["textarea.jsx-729133289{vertical-align:top;}", ".textbox-field.jsx-729133289{position:relative;}"]
			})] });
			case "json": return E = Q.getValue.call(this, e), /* @__PURE__ */ u("div", {
				className: S,
				style: y,
				children: [
					Q.renderHeader(e),
					/* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("textarea", {
						rows: v,
						onChange: Q.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						"data-json": !0,
						style: d,
						className: "jsx-2417153641 " + (Q.inputClassName(w) || "")
					}), /* @__PURE__ */ l(W, {
						id: "2417153641",
						children: ["textarea.jsx-2417153641{font-family:monospace;font-size:14px;}"]
					})] }),
					Q.renderTagsBelowField(e, T)
				]
			});
			default: return E = Q.getValue.call(this, e), /* @__PURE__ */ u("div", {
				className: S,
				style: y,
				children: [
					Q.renderHeader(e),
					Q.renderLeftLabel(e),
					/* @__PURE__ */ l("input", {
						className: Q.inputClassName(w),
						onChange: Q.changeField.bind(this, e),
						value: E,
						"data-entity": a,
						"data-field": g,
						placeholder: h,
						readOnly: _,
						"data-test-index": i,
						style: d
					}),
					Q.renderTagsBelowField(e, T)
				]
			});
		}
	},
	renderTagsBelowField(e, t) {
		let { uploadLinkFunction: n, showErrorText: r, showFieldError: i } = e;
		return /* @__PURE__ */ u(c, { children: [
			Q.renderUploadLink(n),
			Q.renderLink(e),
			Q.renderWarning(e),
			r === !1 ? null : i === !1 ? Q.renderFieldError("", e) : Q.renderFieldError(t, e)
		] });
	},
	renderFieldError(e, t) {
		let { hideFieldError: n } = t;
		return n ? null : e ? G.createElement("div", { className: "yes-field-error" }, e) : G.createElement("div", { className: "no-field-error" });
	},
	renderHeader(e) {
		let { columnHeader: t, hideHeader: n, property: r, redHeader: i, subheader: a } = e;
		return n ? null : /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("h2", {
			style: i ? { color: "red" } : null,
			children: t || q(r)
		}), a ? /* @__PURE__ */ l("p", {
			className: "subheader",
			children: a
		}) : null] });
	},
	renderLeftLabel(e) {
		let { leftLabel: t } = e;
		return t ? /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("label", {
			className: "jsx-2534008010",
			children: t
		}), /* @__PURE__ */ l(W, {
			id: "2534008010",
			children: ["label.jsx-2534008010{position:absolute;right:100%;width:300px;text-align:right;margin-top:10px;font-family:\"TeachableSans-Medium\";font-size:12px;color:#2c2f33;}"]
		})] }) : null;
	},
	renderSubheader(e) {
		if (e.subheader) return /* @__PURE__ */ l("p", {
			className: "subheader",
			children: e.subheader
		});
	},
	renderCharacterCount(e) {
		if (e.characterCount) {
			let t = this.state.film[e.property] ? this.state.film[e.property].length : 0;
			return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
				className: "jsx-2071804963 character-count",
				children: [
					"(",
					t,
					" characters)"
				]
			}), /* @__PURE__ */ l(W, {
				id: "2071804963",
				children: [".jsx-2071804963{position:absolute;font-size:11px;text-align:right;bottom:10px;right:15px;}"]
			})] });
		}
	},
	renderUploadLink(e) {
		if (e) return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("a", {
			onClick: e,
			className: "jsx-472014987 upload",
			children: "Upload Image"
		}), /* @__PURE__ */ l(W, {
			id: "472014987",
			children: ["a.upload.jsx-472014987{margin-top:10px;display:inline-block;font-size:10px;cursor:pointer;color:#95949b;}"]
		})] });
	},
	renderLink(e) {
		let { linkText: t, linkUrl: n, linkNewWindow: r } = e;
		if (t) return /* @__PURE__ */ l("a", {
			className: "link",
			href: n,
			target: r ? "_blank" : "_self",
			children: t
		});
	},
	renderWarning(e) {
		let { warnIf: t, warning: n } = e;
		if (t) return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("p", {
			className: "jsx-3283234700",
			children: n
		}), /* @__PURE__ */ l(W, {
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
		let n = Q.fieldHasError(e, t);
		return Q.inputClassName(n);
	},
	saveButtonText() {
		return this.state.changesToSave ? "Save" : this.state.justSaved ? "Saved" : "No Changes";
	},
	selectModalOption(e, t, n) {
		let { property: r, errorsProperty: i, entity: a } = n, o = Q.getErrors.call(this, n);
		Q.removeFieldError(o, i || r);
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
		let e = this.props.entityName, [t, n] = Y();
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
				[`${e}Saved`]: J(t),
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
		let { entity: t, fields: n } = e, r = J(t);
		return n.forEach((e) => {
			r[e] && (r[e] = K(t[e]));
		}), r;
	}
};
// src/containers/button.jsx
function $(e) {
	let { className: t, color: n, disabled: r = !1, disabledTooltip: i, float: a = !1, hoverColor: o, marginBottom: s = !1, marginLeft: d = !1, marginRight: f = !1, onClick: p, square: m = !1, style: h, submit: g = !1, text: _ } = e, y = [t, L.renderDisabledButtonClass(r)].filter((e) => e).join(" ");
	return /* @__PURE__ */ u(c, { children: [
		r && i ? /* @__PURE__ */ l(v, { id: "tooltip" }) : null,
		/* @__PURE__ */ l("div", {
			"data-tooltip-id": "tooltip",
			"data-tooltip-content": i,
			"data-tooltip-placement": "top",
			className: W.dynamic([["3104343331", [
				a ? "right" : "none",
				f ? "30px" : 0,
				d ? "30px" : 0,
				m ? "Bold" : "Medium",
				m ? "12px 20px" : "15px 40px",
				m ? "5px" : "100px",
				n ? `${n} !important` : "var(--button-color)",
				s ? "30px" : 0,
				o ? `${o} !important` : "var(--highlight-color)"
			]]]),
			children: g ? /* @__PURE__ */ l("input", {
				type: "submit",
				style: h,
				value: _,
				onClick: (e) => {
					e.preventDefault(), p();
				},
				className: W.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					s ? "30px" : 0,
					o ? `${o} !important` : "var(--highlight-color)"
				]]]) + " " + (y || "")
			}) : /* @__PURE__ */ l("a", {
				"tooltip-id": "button",
				style: h,
				onClick: () => p(),
				className: W.dynamic([["3104343331", [
					a ? "right" : "none",
					f ? "30px" : 0,
					d ? "30px" : 0,
					m ? "Bold" : "Medium",
					m ? "12px 20px" : "15px 40px",
					m ? "5px" : "100px",
					n ? `${n} !important` : "var(--button-color)",
					s ? "30px" : 0,
					o ? `${o} !important` : "var(--highlight-color)"
				]]]) + " " + (y || ""),
				children: _
			})
		}),
		/* @__PURE__ */ l(W, {
			id: "3104343331",
			dynamic: [
				a ? "right" : "none",
				f ? "30px" : 0,
				d ? "30px" : 0,
				m ? "Bold" : "Medium",
				m ? "12px 20px" : "15px 40px",
				m ? "5px" : "100px",
				n ? `${n} !important` : "var(--button-color)",
				s ? "30px" : 0,
				o ? `${o} !important` : "var(--highlight-color)"
			],
			children: [
				`div.__jsx-style-dynamic-selector{display:inline-block;float:${a ? "right" : "none"};margin-right:${f ? "30px" : 0};margin-left:${d ? "30px" : 0};}`,
				`a.__jsx-style-dynamic-selector,input.__jsx-style-dynamic-selector{display:inline-block;font-family:"TeachableSans-${m ? "Bold" : "Medium"}";padding:${m ? "12px 20px" : "15px 40px"};text-align:center;font-size:12px;line-height:17px;border-radius:${m ? "5px" : "100px"};background-color:${n ? `${n} !important` : "var(--button-color)"};color:white;-webkit-letter-spacing:inherit;-moz-letter-spacing:inherit;-ms-letter-spacing:inherit;letter-spacing:inherit;border:none;cursor:pointer;margin-bottom:${s ? "30px" : 0};-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}`,
				`a.__jsx-style-dynamic-selector:hover,input.__jsx-style-dynamic-selector:hover{-webkit-text-decoration:none;text-decoration:none;background-color:${o ? `${o} !important` : "var(--highlight-color)"};color:white;}`,
				"a.disabled.__jsx-style-dynamic-selector,input.disabled.__jsx-style-dynamic-selector{pointer-events:none;opacity:0.65;}"
			]
		})
	] });
}
// src/containers/confirm-delete.jsx
var en = {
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
function tn(e) {
	let { closeModal: t, confirmDelete: n, entityName: r, isOpen: i } = e;
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l(o, {
		isOpen: i,
		onRequestClose: t,
		contentLabel: "Modal",
		style: en,
		children: /* @__PURE__ */ u("div", {
			className: "jsx-2938093575 confirm-delete",
			children: [
				/* @__PURE__ */ u("h1", {
					className: "jsx-2938093575",
					children: [
						"Are you sure you want to permanently delete this ",
						p(r),
						"?"
					]
				}),
				/* @__PURE__ */ l($, {
					text: "Yes",
					onClick: n,
					style: {
						backgroundColor: "#B40404",
						marginRight: 40
					},
					hoverColor: "red"
				}),
				/* @__PURE__ */ l($, {
					text: "No",
					onClick: t
				})
			]
		})
	}), /* @__PURE__ */ l(W, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/delete-button.jsx
function nn(e) {
	let { styles: t, confirmDelete: n, disabled: r = !1, entityName: i } = e, [o, s] = a(!1);
	return /* @__PURE__ */ u(c, { children: [
		/* @__PURE__ */ l("a", {
			style: t,
			onClick: () => s(!0),
			className: `jsx-1140610177 ${L.renderDisabledButtonClass(r)}`,
			children: "Delete"
		}),
		/* @__PURE__ */ l(tn, {
			isOpen: o,
			entityName: i,
			confirmDelete: (e) => {
				s(!1), n(e);
			},
			closeModal: () => {
				s(!1);
			}
		}),
		/* @__PURE__ */ l(W, {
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
function rn(e) {
	let { onClick: t, disabled: n, changesToSave: r, justSaved: i, marginBottom: a = !1 } = e;
	return /* @__PURE__ */ l($, {
		style: { width: "165px" },
		onClick: t,
		disabled: n || !r,
		text: r ? "Save" : i ? "Saved" : "No Changes",
		marginBottom: a
	});
}
// src/containers/bottom-buttons.jsx
function an(e) {
	let { entityName: t, confirmDelete: n, clickSave: r, disabled: i, changesToSave: a, justSaved: o, marginBottom: s = !1, children: c } = e;
	return /* @__PURE__ */ u("div", { children: [
		/* @__PURE__ */ l(rn, {
			justSaved: o,
			changesToSave: a,
			disabled: i,
			onClick: () => {
				r();
			},
			marginBottom: s
		}),
		/* @__PURE__ */ l(nn, {
			entityName: t,
			confirmDelete: n
		}),
		c
	] });
}
// src/containers/confirm-modal.jsx
function on(e) {
	let { headerText: t, confirm: n, cancel: r, dismiss: i, isOpen: a } = e;
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l(o, {
		isOpen: a,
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
		children: /* @__PURE__ */ u("div", {
			className: "jsx-2141275040 confirm-modal text-center",
			children: [
				/* @__PURE__ */ l("h1", {
					className: "jsx-2141275040",
					children: t
				}),
				n && /* @__PURE__ */ l($, {
					text: "Yes",
					onClick: n,
					marginRight: !0
				}),
				r && /* @__PURE__ */ l($, {
					text: "No",
					onClick: r
				}),
				i && /* @__PURE__ */ l($, {
					text: "OK",
					onClick: i
				})
			]
		})
	}), /* @__PURE__ */ l(W, {
		id: "2141275040",
		children: ["h1.jsx-2141275040{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin-bottom:20px;}"]
	})] });
}
// src/containers/nested-header.jsx
var sn = ({ to: e, children: t, ...n }) => /* @__PURE__ */ l("a", {
	href: e,
	...n,
	children: t
});
function cn({ parents: e = [], text: t, linkComponent: n = sn }) {
	return /* @__PURE__ */ u("span", {
		className: "jsx-1149041191 nested-header",
		children: [
			e.map(({ label: e, href: t }, r) => /* @__PURE__ */ u(G.Fragment, { children: [t ? /* @__PURE__ */ l(n, {
				to: t,
				children: e
			}) : /* @__PURE__ */ l("span", {
				className: "jsx-1149041191",
				children: e
			}), /* @__PURE__ */ l(w, {
				className: "chevron",
				sx: { fontSize: 22 }
			})] }, r)),
			/* @__PURE__ */ l("span", {
				className: "jsx-1149041191",
				children: t
			}),
			/* @__PURE__ */ l(W, {
				id: "1149041191",
				children: [
					".nested-header.jsx-1149041191{display:-webkit-inline-box;display:-webkit-inline-flex;display:-ms-inline-flexbox;display:inline-flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px;}",
					".nested-header.jsx-1149041191 a{color:inherit;-webkit-transition:color 150ms;transition:color 150ms;}",
					".nested-header.jsx-1149041191 a:hover{color:var(--highlight-color,#000);}",
					".nested-header.jsx-1149041191 .chevron{display:block;color:rgba(0,0,0,0.5);}"
				]
			})
		]
	});
}
// src/containers/page-links.jsx
var ln = (e, t) => {
	let n = [.../* @__PURE__ */ new Set([
		1,
		e - 2,
		e - 1,
		e,
		e + 1,
		e + 2,
		t
	])].filter((e) => e >= 1 && e <= t).sort((e, t) => e - t);
	return n.reduce((e, t, r) => (r > 0 && t - n[r - 1] > 1 && e.push(null), e.push(t), e), []);
};
function un({ page: e, pageCount: t, disabled: n, onChange: r }) {
	return t <= 1 ? null : /* @__PURE__ */ u("nav", {
		"aria-label": "Pages",
		className: "jsx-4233951203 page-links",
		children: [
			/* @__PURE__ */ l("button", {
				type: "button",
				disabled: n || e === 1,
				onClick: () => {
					r(e - 1);
				},
				"aria-label": "Previous page",
				className: "jsx-4233951203 arrow",
				children: /* @__PURE__ */ l(T, { sx: {
					fontSize: 20,
					display: "block"
				} })
			}),
			ln(e, t).map((t, i) => t === null ? /* @__PURE__ */ l("span", {
				className: "jsx-4233951203 gap",
				children: "…"
			}, `gap-${i}`) : /* @__PURE__ */ l("button", {
				type: "button",
				disabled: n && t !== e,
				onClick: () => {
					t !== e && r(t);
				},
				"aria-current": t === e ? "page" : void 0,
				"aria-label": `Page ${t}`,
				className: "jsx-4233951203 " + ((t === e ? "current" : void 0) || ""),
				children: t
			}, t)),
			/* @__PURE__ */ l("button", {
				type: "button",
				disabled: n || e === t,
				onClick: () => {
					r(e + 1);
				},
				"aria-label": "Next page",
				className: "jsx-4233951203 arrow",
				children: /* @__PURE__ */ l(w, { sx: {
					fontSize: 20,
					display: "block"
				} })
			}),
			/* @__PURE__ */ l(W, {
				id: "4233951203",
				children: [
					".page-links.jsx-4233951203{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:4px;margin-top:10px;padding-top:13.5px;border-top:1px solid #e4e9ed;font-size:12px;}",
					"button.jsx-4233951203{min-width:32px;height:32px;padding:0 6px;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;border:none;border-radius:4px;background:transparent;color:rgba(0,0,0,0.9);cursor:pointer;-webkit-transition:color 150ms;transition:color 150ms;}",
					"button.jsx-4233951203:hover.jsx-4233951203:not(:disabled):not(.current){color:var(--highlight-color,#000);}",
					"button.current.jsx-4233951203{color:var(--highlight-color,#000);font-family:\"TeachableSans-ExtraBold\";cursor:default;}",
					"button.jsx-4233951203:disabled.jsx-4233951203:not(.current){color:rgba(0,0,0,0.26);cursor:default;}",
					".gap.jsx-4233951203{min-width:20px;text-align:center;color:#96939b;}"
				]
			})
		]
	});
}
// src/containers/grayed-out.jsx
function dn(e) {
	let { visible: t, borderRadius: n, style: r = {} } = e;
	return t ? /* @__PURE__ */ l("div", {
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
var er = (e, t) => {
	let { width: n, isDeleteButton: r, useArrows: i } = e;
	if (n) return { width: n };
	if (r) return { width: 27 };
	if (i) return { width: 90 };
	if (t) return { width: t };
}, tr = (e, t) => {
	if (!e) return null;
	let n = {};
	return e.forEach((e) => {
		let { func: r, style: i } = e;
		r(t) && (n = Object.assign(n, i));
	}), n;
}, nr = (e, t) => {
	let n = {};
	return e.forEach((e) => {
		e.totalRow && (e.totalFunction ? n[e.name] = t.reduce((t, n) => t + e.totalFunction(n), 0) : n[e.name] = t.reduce((t, n) => t + n[e.name], 0), n.isTotalRow = !0);
	}), Object.keys(n).length ? [n] : [];
};
function rr({ alphabetize: e, clickDelete: t, clickEdit: n, clickRow: r, columns: i, defaultColumnWidth: o, defaultSearchColumn: s, hover: d = !0, fixed: f = !1, links: p = !0, marginBottom: m, onClickHeader: h, rows: g, searchText: _, sortable: v = !0, sortedColumn: y, style: b = {}, styleIf: x, test: S, urlPrefix: C, urlProperty: w }) {
	m && Object.assign(b, { marginBottom: 30 });
	let T = i.reduce((e, t) => {
		if (typeof t == "string") e.push({ name: t });
		else {
			let { include: n = !0 } = t;
			n && e.push(t);
		}
		return e;
	}, []);
	t && !T.find((e) => e.isDeleteButton) && T.push({ isDeleteButton: !0 });
	let [D, O] = a(s ? T.find((e) => e.name === s) : T[0]);
	T.length === 1 && (v = !1);
	let k = !!h, A = k ? T.find((e) => e.name === y) || T[0] : D, ee = (e) => B(D.sortColumn || D.name, e, D), te = R.filterSearchText({
		entities: g,
		text: _,
		property: D.name
	}), ne = E(te, [ee.bind(this)], D.sortDir || "asc");
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
		className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " horizontal-scroll",
		children: /* @__PURE__ */ u("table", {
			style: b,
			"data-test": S,
			className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (!d && "no-hover" || ""),
			children: [/* @__PURE__ */ l("thead", {
				className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: /* @__PURE__ */ l("tr", {
					className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: T.map((e, t) => {
						let { name: n, header: r, blankHeader: i, sortable: a = !0, centered: s } = e, c = i ? "" : r || q(n || ""), u = s ? "text-center" : "";
						return v && a ? /* @__PURE__ */ l("th", {
							style: er(e, o),
							className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: /* @__PURE__ */ l("div", {
								onClick: () => {
									k ? h(e) : O(e);
								},
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (R.sortClass(n, A) || ""),
								children: c
							})
						}, t) : /* @__PURE__ */ l("th", {
							style: er(e, o),
							className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (u || ""),
							children: c
						}, t);
					})
				})
			}), /* @__PURE__ */ u("tbody", {
				className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
				children: [/* @__PURE__ */ l("tr", {
					className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
					children: /* @__PURE__ */ l("td", { className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) })
				}), (!k && (v || e) ? ne : te).concat(nr(T, g)).map((e, i) => {
					let { isTotalRow: a } = e;
					return /* @__PURE__ */ l("tr", {
						style: tr(x, e),
						className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (a && "total-row no-hover" || ""),
						children: T.map((o, s) => {
							let { bold: c, boldIf: d, buttonText: m, clickButton: h, clickSwitch: g, displayFunction: _, isButton: v, isDeleteButton: y, isEditButton: b, isSwitch: x, switchChecked: S, switchDisabled: T = (e) => !1, name: E, redIf: D, displayIf: O, useArrows: k, arrowsIf: A, clickLeft: ee, clickRight: te, centered: ne } = o;
							if (O && !O(e)) return /* @__PURE__ */ l("td", { className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, s);
							let j = [];
							(a || c || d && d(e)) && j.push("bold"), D && D(e) && j.push("red"), ne && j.push("text-center");
							let M = j.join(" "), N = _ ? _(e) : e[E];
							return a && (y || b || v || x) ? /* @__PURE__ */ l("td", { className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) }, s) : y ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ l("div", {
									onClick: () => t(e),
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " x-gray-circle"
								})
							}, s) : b ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " button",
								children: /* @__PURE__ */ l("div", {
									onClick: () => n(e),
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " edit-image"
								})
							}, s) : v ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: /* @__PURE__ */ l("div", {
									onClick: () => h(e),
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding custom-button",
									children: m
								})
							}, s) : x ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: L.renderSwitchComponent({
									onChange: (t) => {
										g(e, t.target.checked);
									},
									checked: S(e),
									readOnly: T(e),
									width: 50,
									height: 24,
									circleSize: 16
								})
							}, s) : k || A && A(e) ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: /* @__PURE__ */ u("div", {
									"data-test": `${i}-${s}`,
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: [
										/* @__PURE__ */ l("div", {
											onClick: () => {
												ee(e);
											},
											className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow left-arrow"
										}),
										/* @__PURE__ */ l("p", {
											className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrows-cell-value",
											children: N
										}),
										/* @__PURE__ */ l("div", {
											onClick: () => {
												te(e);
											},
											className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " arrow right-arrow"
										})
									]
								})
							}, s) : p ? r ? /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: /* @__PURE__ */ l("div", {
									onClick: () => {
										r(e);
									},
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding pointer",
									children: N
								})
							}, s) : /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: /* @__PURE__ */ l("a", {
									href: `/${C}/${w ? e[w] : e.id}`,
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]),
									children: N
								})
							}, s) : /* @__PURE__ */ l("td", {
								className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " " + (M || ""),
								children: /* @__PURE__ */ l("div", {
									"data-test": `${i}-${s}`,
									className: W.dynamic([["160235010", [f ? "fixed" : "auto"]]]) + " link-padding",
									children: N
								})
							}, s);
						})
					}, i);
				})]
			})]
		})
	}), /* @__PURE__ */ l(W, {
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
// src/containers/warning-box.jsx
function ir(e) {
	let { children: t, className: n, style: r } = e;
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
		style: r,
		className: `jsx-1485694725 warning-box${n ? ` ${n}` : ""}`,
		children: t
	}), /* @__PURE__ */ l(W, {
		id: "1485694725",
		children: [".warning-box.jsx-1485694725{background-color:#f2f5a9;padding:18px 16px;border-radius:6px;box-shadow:1px 2px 3px 0px #a9a9a9;font-family:\"TeachableSans-SemiBold\";}"]
	})] });
}
// src/containers/utils/use-job.js
var ar = () => {
	let [e, t] = a(null), [n, r] = a(!1), i = e?.status === "running";
	return lt(() => {
		if (!i) return;
		let n = window.setInterval(() => {
			fetch(`/api/jobs/${e.id}`).then((e) => e.ok ? e.json() : null).catch(() => null).then((e) => {
				e && t(e.job);
			});
		}, 1500);
		return () => window.clearInterval(n);
	}, [e?.id, i]), lt(() => {
		if (e?.status !== "success") return;
		let { metadata: t = {} } = e;
		!t.useErrorsModalOnSuccess && !t.showSuccessMessageModal && r(!1), t.url && (window.location.href = t.url);
	}, [e?.id, e?.status]), {
		startJob: (e) => {
			t(e), r(!0);
		},
		jobModalProps: {
			job: e,
			isOpen: n,
			onClose: () => r(!1)
		}
	};
}, 
// src/containers/debounced-search-index.jsx
or = ({ width: e, height: t }) => ({
	overlay: { background: "rgba(0, 0, 0, 0.50)" },
	content: {
		background: "#F5F6F7",
		padding: 0,
		margin: "auto",
		maxWidth: e,
		height: t
	}
}), sr = (e) => Object.values(e).some((e) => Array.isArray(e) ? e.length > 0 : !!e);
function cr(e) {
	let { children: t, entityName: n, header: r, headerParents: i, linkComponent: s, beforeSearchBar: c, includeNewButton: d, includeExportButton: p, includeSearchBar: h = !0, modalDimensions: g, modalRows: _, addButtonText: v, data: w, perPage: T = 14, debounceDelay: E = 300, filterModalDimensions: D = {
		width: 1e3,
		height: 420
	}, links: O = !0, defaultSortColumn: k, filterParam: A, filterRows: ee, preserveFilter: te, embedded: ne } = e, j = e.entityNamePlural || `${n}s`, M = e.directory || m(j), N = f(j), P = e.columns.map((e) => typeof e == "string" ? { name: e } : e), [F, re] = a(!0), [ie, ae] = a([]), [R, z] = a(""), [B, se] = a(""), [V, H] = a(1), le = P.find((e) => e.name === k) || P[0], [U, ue] = a(le.name), [K, de] = a(le.sortDir || "asc"), [et, tt] = a(1), [nt, J] = a(0), [Y, rt] = a(!1), [it, X] = a(!1), [at, st] = a(!1), [ut, dt] = a({}), Z = `${j}Filter`, [Q, $] = a(() => {
		if (!te) return {};
		try {
			return JSON.parse(localStorage.getItem(Z)) || {};
		} catch {
			return {};
		}
	}), { startJob: en, jobModalProps: tn } = ar(), nn = G.Children.toArray(t), rn = nn.find((e) => e.props.initialEntity), an = nn.find((e) => !e.props.initialEntity), on = rn && G.cloneElement(rn, {
		entityName: n,
		entityNamePlural: j,
		callback: () => {
			ei();
		}
	}), sn = () => st(!0), ln = () => st(!1), er = (e) => {
		$(e), H(1), ln(), te && localStorage.setItem(Z, JSON.stringify(e));
	}, tr = !!(an && an.props.fields), nr = an && G.cloneElement(an, {
		...ut,
		...tr ? {
			rows: ee,
			entityNamePlural: j
		} : {},
		values: Q,
		onClose: er
	}), cr = sr(Q);
	lt(() => {
		let e = R.trim();
		if (e === B) return;
		let t = window.setTimeout(() => {
			se(e), H(1);
		}, E);
		return () => window.clearTimeout(t);
	}, [R]);
	let lr = P.find((e) => e.name === U) || P[0], ur = (e) => {
		e.name === U ? de((e) => e === "asc" ? "desc" : "asc") : (ue(e.name), de(e.sortDir || "asc")), H(1);
	}, dr = {
		...w,
		...A ? { [A]: Q } : Q,
		search: B,
		orderBy: lr.dbName || m(lr.name),
		orderDir: K
	};
	lt(() => {
		let e = !1;
		return re(!0), ct({
			directory: M,
			data: {
				...dr,
				page: V,
				perPage: T
			}
		}).then((t) => {
			if (e) return;
			let { [N]: n, pagination: r, ...i } = t;
			ae(n), dt(i), H(r.page), tt(r.pageCount), re(!1), rt(!0);
		}), () => {
			e = !0;
		};
	}, [
		B,
		V,
		U,
		K,
		Q,
		nt
	]);
	let ei = () => {
		X(!1), J((e) => e + 1);
	}, ti = () => {
		re(!0), ot(`/api/${M}/export`, {
			method: "POST",
			data: dr
		}).then((e) => {
			re(!1), en(e.job);
		});
	}, ni = v || `Add ${q(n)}`, ri = `Export ${q(j)}`;
	return Y ? /* @__PURE__ */ u("div", {
		className: "jsx-219379951 handy-component debounced-search-index",
		children: [
			/* @__PURE__ */ u("div", {
				className: "jsx-219379951 header-row",
				children: [
					/* @__PURE__ */ l("h1", {
						className: "jsx-219379951",
						children: i ? /* @__PURE__ */ l(cn, {
							parents: i,
							text: r || q(j),
							linkComponent: s
						}) : r || q(j)
					}),
					c && /* @__PURE__ */ l("div", {
						className: "jsx-219379951 before-search-bar",
						children: c
					}),
					h && /* @__PURE__ */ l(ce, {
						onChange: (e) => {
							z(e.target.value);
						},
						value: R,
						onClear: () => {
							z(""), B !== "" && (se(""), H(1));
						},
						style: {
							float: "none",
							marginBottom: 12
						}
					}),
					/* @__PURE__ */ u("div", {
						className: "jsx-219379951 icon-buttons",
						children: [
							d && /* @__PURE__ */ l(y, {
								onClick: () => {
									X(!0);
								},
								disabled: F,
								"aria-label": ni,
								title: ni,
								children: /* @__PURE__ */ l(b, { sx: {
									fontSize: 26,
									display: "block"
								} })
							}),
							nr && /* @__PURE__ */ l(y, {
								className: cr ? "filter-active" : void 0,
								onClick: sn,
								disabled: F,
								"aria-label": "Filter",
								title: cr ? "Filter (active)" : "Filter",
								children: /* @__PURE__ */ l(cr ? S : C, { sx: {
									fontSize: 26,
									display: "block"
								} })
							}),
							p && /* @__PURE__ */ l(y, {
								onClick: ti,
								disabled: F,
								"aria-label": ri,
								title: ri,
								children: /* @__PURE__ */ l(x, { sx: {
									fontSize: 26,
									display: "block"
								} })
							})
						]
					})
				]
			}),
			ie.length > 0 ? /* @__PURE__ */ u("div", {
				className: "jsx-219379951 white-box",
				children: [
					/* @__PURE__ */ l(dn, { visible: F }),
					/* @__PURE__ */ l(I, { visible: F }),
					/* @__PURE__ */ l(rr, {
						columns: P,
						rows: ie,
						searchText: "",
						sortedColumn: U,
						onClickHeader: ur,
						links: O,
						urlPrefix: m(j)
					}),
					/* @__PURE__ */ l(un, {
						page: V,
						pageCount: et,
						disabled: F,
						onChange: H
					})
				]
			}) : /* @__PURE__ */ l(ir, { children: "No results to display." }),
			d && /* @__PURE__ */ l(o, {
				isOpen: it,
				onRequestClose: () => {
					X(!1);
				},
				contentLabel: "Modal",
				style: L.newEntityModalStyles(g, _),
				children: on
			}),
			nr && /* @__PURE__ */ l(o, {
				isOpen: at,
				onRequestClose: ln,
				contentLabel: "Filter",
				style: tr ? L.searchModalStyles(D, ee) : or(D),
				children: nr
			}),
			/* @__PURE__ */ l(oe, { ...tn }),
			/* @__PURE__ */ l(W, {
				id: "219379951",
				children: [
					".debounced-search-index.jsx-219379951 .white-box.jsx-219379951{padding-top:32px;padding-bottom:32px;}",
					".debounced-search-index.jsx-219379951 thead th{padding-bottom:19px;white-space:nowrap;}",
					".debounced-search-index.jsx-219379951 th:not(:last-child),.debounced-search-index.jsx-219379951 td:not(:last-child){padding-right:30px;}",
					".header-row.jsx-219379951{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:flex-start;-webkit-box-align:flex-start;-ms-flex-align:flex-start;align-items:flex-start;}",
					"h1.jsx-219379951{-webkit-flex:1;-ms-flex:1;flex:1;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;height:49px;margin:0;}",
					".before-search-bar.jsx-219379951{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;height:49px;margin-right:20px;}",
					".icon-buttons.jsx-219379951{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;height:49px;margin-left:10px;}",
					".icon-buttons.jsx-219379951 .MuiIconButton-root{color:rgba( 0, 0, 0, 0.9 );-webkit-transition:color 150ms;transition:color 150ms;}",
					".icon-buttons.jsx-219379951 .MuiIconButton-root:hover{background-color:transparent;color:var(--highlight-color,#000);}",
					".icon-buttons.jsx-219379951 .MuiIconButton-root.filter-active,.icon-buttons.jsx-219379951 .MuiIconButton-root.filter-active:hover{color:red;}",
					".icon-buttons.jsx-219379951 .MuiIconButton-root.Mui-disabled{color:rgba(0,0,0,0.26);}"
				]
			})
		]
	}) : /* @__PURE__ */ u("div", {
		className: `jsx-367227714 initial-load${ne ? " embedded" : ""}`,
		children: [/* @__PURE__ */ l(I, { visible: !0 }), /* @__PURE__ */ l(W, {
			id: "367227714",
			children: [".initial-load.jsx-367227714{position:absolute;inset:0;}", ".initial-load.embedded.jsx-367227714{position:relative;height:200px;}"]
		})]
	});
}
// src/containers/spinner.jsx
function lr(e) {
	let { spinnerSize: t = 90, styles: n = {}, visible: r } = e, i = Object.assign({
		width: t,
		height: t,
		left: "calc(50% - " + t / 2 + "px)",
		top: "calc(50% - " + t / 2 + "px)"
	}, n);
	return r ? /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
		style: i,
		className: "jsx-105640561 spinner handy-component-spinner"
	}), /* @__PURE__ */ l(W, {
		id: "105640561",
		children: [".jsx-105640561{position:absolute;background-position:center;opacity:0.75;}"]
	})] }) : null;
}
// src/containers/full-index.jsx
function ur(e) {
	let { children: t, entityName: n, header: r, includeNewButton: i, includeSearchBar: s = !0, modalDimensions: c, modalRows: d, addButtonText: p } = e, h = e.entityNamePlural || `${n}s`, g = e.directory || m(h), _ = f(h), v = e.columns.map((e) => typeof e == "string" ? { name: e } : e), [y, b] = a(!0), [x, S] = a([]), [C, w] = a(""), [T, E] = a(!1), D = G.Children.map(t, (e) => G.cloneElement(e, {
		entityName: n,
		entityNamePlural: h,
		callback: (e) => {
			O(e);
		}
	}));
	lt(() => {
		fetch(`/api/${g}`).then((e) => e.json()).then((e) => {
			S(e[_]), b(!1);
		});
	}, []);
	let O = (e) => {
		E(!1), S(e);
	};
	return /* @__PURE__ */ u("div", {
		className: "handy-component full-index",
		children: [
			/* @__PURE__ */ l("h1", { children: r || q(h) }),
			i && /* @__PURE__ */ l($, {
				onClick: () => {
					E(!0);
				},
				text: p || `Add ${q(n)}`,
				disabled: y,
				float: !0,
				className: "add-button"
			}),
			s && /* @__PURE__ */ l(ce, {
				margin: i,
				onChange: (e) => {
					w(e.target.value);
				},
				value: C
			}),
			/* @__PURE__ */ u("div", {
				className: "white-box",
				children: [
					/* @__PURE__ */ l(dn, { visible: y }),
					/* @__PURE__ */ l(lr, { visible: y }),
					/* @__PURE__ */ l(rr, {
						columns: v,
						rows: x,
						searchText: C,
						urlPrefix: m(h),
						alphabetize: !0
					})
				]
			}),
			i && /* @__PURE__ */ l(o, {
				isOpen: T,
				onRequestClose: () => {
					E(!1);
				},
				contentLabel: "Modal",
				style: L.newEntityModalStyles(c, d),
				children: D
			})
		]
	});
}
// src/containers/outline-button.jsx
function dr(e) {
	let { text: t, style: n, onClick: r, disabled: i = !1, marginRight: a = !1, marginLeft: o = !1, marginBottom: s = !1, float: d = !1, color: f } = e, p = f || "var(--button-color)";
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("a", {
		style: n,
		onClick: r,
		className: W.dynamic([["412713471", [
			p,
			p,
			d ? "right" : "none",
			a ? "30px" : 0,
			o ? "30px" : 0,
			s ? "30px" : 0,
			p
		]]]) + ` ${L.renderDisabledButtonClass(i)}`,
		children: t
	}), /* @__PURE__ */ l(W, {
		id: "412713471",
		dynamic: [
			p,
			p,
			d ? "right" : "none",
			a ? "30px" : 0,
			o ? "30px" : 0,
			s ? "30px" : 0,
			p
		],
		children: [
			`a.__jsx-style-dynamic-selector{padding:7px 20px;line-height:17px;min-width:120px;display:inline-block;font-family:'TeachableSans-Regular';color:${p};border:solid 1px ${p};text-align:center;font-size:12px;border-radius:100px;background-color:white;-webkit-letter-spacing:inherit;-moz-letter-spacing:inherit;-ms-letter-spacing:inherit;letter-spacing:inherit;cursor:pointer;float:${d ? "right" : "none"};margin-right:${a ? "30px" : 0};margin-left:${o ? "30px" : 0};margin-bottom:${s ? "30px" : 0};}`,
			`a.__jsx-style-dynamic-selector:hover{color:${p};-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}`,
			"a.disabled.__jsx-style-dynamic-selector{pointer-events:none;}"
		]
	})] });
}
// src/containers/list-box.jsx
function ei(e) {
	let { entities: t, entityNamePlural: n, clickDelete: r, style: i, displayFunction: a, displayProperty: o, clickAdd: s, entityName: d, buttonText: f, sort: p, styleIf: m, highlight: h = !1 } = e, g = n || `${d}s`, _ = (e) => o ? e[o] : a(e), v = (e, t) => {
		if (!e) return null;
		let n = {};
		return e.forEach((e) => {
			let { func: r, style: i } = e;
			r(t) && (n = Object.assign(n, i));
		}), n;
	};
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
		style: i,
		className: W.dynamic([["3592450809", [s ? 15 : 30]]]),
		children: [/* @__PURE__ */ l("ul", {
			"data-test": nt(g),
			className: W.dynamic([["3592450809", [s ? 15 : 30]]]),
			children: (p ? t.sort((e, t) => _(e).localeCompare(_(t))) : t).map((e, t) => /* @__PURE__ */ u("li", {
				style: v(m, e),
				className: W.dynamic([["3592450809", [s ? 15 : 30]]]) + " " + ((h ? "highlight" : "") || ""),
				children: [_(e), r && /* @__PURE__ */ l("div", {
					onClick: () => {
						r(e);
					},
					className: W.dynamic([["3592450809", [s ? 15 : 30]]]) + " x-gray-circle"
				})]
			}, t))
		}), s && /* @__PURE__ */ l(dr, {
			text: f || `Add ${q(d)}`,
			onClick: () => {
				s();
			}
		})]
	}), /* @__PURE__ */ l(W, {
		id: "3592450809",
		dynamic: [s ? 15 : 30],
		children: [
			`ul.__jsx-style-dynamic-selector{border:1px solid #e4e9ed;border-radius:5px;padding:10px;margin-bottom:${s ? 15 : 30}px;}`,
			"li.highlight.__jsx-style-dynamic-selector:hover{background-color:#f5f5f5;}",
			"li.__jsx-style-dynamic-selector{padding:5px;position:relative;}",
			"li.__jsx-style-dynamic-selector:not(:last-of-type){margin-bottom:5px;}",
			".x-gray-circle.__jsx-style-dynamic-selector{display:inline-block;position:absolute;right:10px;background-size:contain;width:17px;height:17px;cursor:pointer;}"
		]
	})] });
}
// src/containers/list-box-reorderable.jsx
function ti(e) {
	let { entityName: t, entityNamePlural: n, entities: r, clickDelete: i, clickAdd: o, onReorder: s, displayFunction: d, displayProperty: f, style: p, highlight: m = !1 } = e, h = n || `${t}s`, [g, _] = a(null), [v, y] = a(r);
	r !== v && (y(r), _(null));
	let b = g || se(r, "order"), x = !!s && b.length > 1, S = te(ee(k), ee(O, { coordinateGetter: M })), C = () => document.body.classList.add("handy-dragging"), w = () => document.body.classList.remove("handy-dragging");
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
		style: p,
		className: "jsx-575401391",
		children: [/* @__PURE__ */ l(D, {
			sensors: S,
			collisionDetection: A,
			modifiers: [re, F],
			onDragStart: C,
			onDragEnd: ({ active: e, over: t }) => {
				if (w(), !t || e.id === t.id) return;
				let n = j(b, b.findIndex((t) => t.id === e.id), b.findIndex((e) => e.id === t.id)).map((e, t) => ({
					...e,
					order: t
				}));
				_(n), s(n);
			},
			onDragCancel: w,
			accessibility: { container: document.body },
			children: /* @__PURE__ */ l(ne, {
				items: b.map((e) => e.id),
				strategy: P,
				children: /* @__PURE__ */ l("ul", {
					"data-test": nt(h),
					className: "jsx-575401391",
					children: b.map((e) => /* @__PURE__ */ l(ni, {
						entity: e,
						text: f ? e[f] : d(e),
						reorderable: x,
						highlight: m,
						clickDelete: i
					}, e.id))
				})
			})
		}), /* @__PURE__ */ l(dr, {
			text: `Add ${q(t)}`,
			onClick: () => {
				o();
			}
		})]
	}), /* @__PURE__ */ l(W, {
		id: "575401391",
		children: ["ul.jsx-575401391{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;gap:7px;padding:11px;border:1px solid #e4e9ed;border-radius:5px;margin-bottom:15px;}", "body.handy-dragging,body.handy-dragging *{cursor:-webkit-grabbing !important;cursor:-moz-grabbing !important;cursor:grabbing !important;}"]
	})] });
}
function ni({ entity: e, text: t, reorderable: n, highlight: r, clickDelete: i }) {
	let { attributes: a, listeners: o, setNodeRef: s, setActivatorNodeRef: d, transform: f, transition: p, isDragging: m } = N({
		id: e.id,
		disabled: !n
	}), h = [r && "highlight", m && "dragging"].filter(Boolean).join(" ");
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("li", {
		ref: s,
		style: {
			transform: ie.Translate.toString(f),
			transition: p
		},
		"data-id": e.id,
		className: "jsx-2359488772 " + (h || ""),
		children: [
			t,
			n && /* @__PURE__ */ l("div", {
				ref: d,
				"aria-label": `Drag to reorder ${t}`,
				...a,
				...o,
				className: "jsx-2359488772 " + (o && o.className != null && o.className || a && a.className != null && a.className || "handle")
			}),
			/* @__PURE__ */ l("div", {
				onClick: () => {
					i(e.id);
				},
				"data-id": e.id,
				className: "jsx-2359488772 x-gray-circle"
			})
		]
	}), /* @__PURE__ */ l(W, {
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
function ri(e) {
	let { id: t, text: n, clickDelete: r } = e;
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("li", {
		className: "jsx-3767672847",
		children: [n, /* @__PURE__ */ l("div", {
			onClick: () => {
				r(t);
			},
			className: "jsx-3767672847 x-gray-circle"
		})]
	}), /* @__PURE__ */ l(W, {
		id: "3767672847",
		children: ["li.jsx-3767672847{position:relative;border:1px solid #E4E9ED;border-radius:5px;padding:15px;margin-bottom:15px;}", ".x-gray-circle.jsx-3767672847{display:inline-block;position:absolute;right:15px;background-size:contain;width:17px;height:17px;cursor:pointer;}"]
	})] });
}
// src/containers/message.jsx
function ii() {
	let [e, t] = a(""), [n, r] = a("");
	if (lt(() => {
		let e = localStorage.getItem("message");
		e && (t(e), r(localStorage.getItem("message-color")), localStorage.removeItem("message"), localStorage.removeItem("message-color"));
	}, []), e) {
		let r = e.split("\n");
		return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
			className: `jsx-2007065630 message-box${n ? ` ${n}` : ""}`,
			children: [/* @__PURE__ */ l("div", {
				onClick: () => {
					t("");
				},
				className: "jsx-2007065630 message-close"
			}), r.map((e, t) => /* @__PURE__ */ l("p", {
				className: "jsx-2007065630",
				children: e
			}, t))]
		}), /* @__PURE__ */ l(W, {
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
function ai(e) {
	let { memo: t, message: n } = e;
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
		className: "jsx-2938093575 modal-message",
		children: [/* @__PURE__ */ l("h1", {
			className: "jsx-2938093575",
			children: n
		}), t && /* @__PURE__ */ l("p", {
			className: "jsx-2938093575",
			children: t
		})]
	}), /* @__PURE__ */ l(W, {
		id: "2938093575",
		children: ["h1.jsx-2938093575{color:#2C2F33;font-family:'TeachableSans-SemiBold';font-size:20px;line-height:27px;margin:auto;margin-bottom:30px;}"]
	})] });
}
// src/containers/utils/compare.js
var oi = (e, t) => JSON.stringify(e) === JSON.stringify(t), si = (e) => {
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
}, ci = (e) => !isNaN(e) && !isNaN(parseFloat(e)), 
// src/containers/utils/nice-select.js
li = {
	searchable: !1,
	showSelectedItems: !1
}, ui = (e, t) => {
	new ae(e, li).update();
	let n = (e) => {
		e.stopPropagation(), t(e);
	};
	e.addEventListener("change", n), e._niceSelectChange = n;
}, di = (e) => {
	document.querySelectorAll(e.selector).forEach((e) => {
		e._niceSelect?.destroy(), delete e._niceSelect, e.removeEventListener("change", ae.prototype.update), e._niceSelectChange && (e.removeEventListener("change", e._niceSelectChange), delete e._niceSelectChange);
	});
}, ea = (e) => {
	di(e), document.querySelectorAll(e.selector).forEach((t) => ui(t, e.func));
}, ta = (e) => {
	document.querySelectorAll(e.selector).forEach((t) => {
		((e) => e.nextElementSibling?.classList.contains("nice-select"))(t) || ui(t, e.func);
	});
}, 
// src/containers/simple-details.jsx
na, ra = class extends st {
	constructor(e) {
		super(e), na = this.props.entityNamePlural || `${this.props.entityName}s`;
		let t = {
			spinner: !0,
			loaded: !1,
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
		let { entityName: e, fetchData: t } = this.props, [n, r] = Y();
		fetch(`/api/${r}/${n}`).then((e) => e.json()).then((n) => {
			let r = {
				spinner: !1,
				loaded: !0,
				[e]: n[e],
				[`${e}Saved`]: J(n[e]),
				changesToSave: !1
			};
			t && t.forEach((e) => {
				r[e] = n[e];
			}), this.setState(r, () => {
				ta({
					selector: "select",
					func: Q.changeDropdownField.bind(this)
				});
			});
		});
	}
	changeFieldArgs() {
		return { changesFunction: this.checkForChanges.bind(this) };
	}
	checkForChanges() {
		return !oi(this.state[this.props.entityName], this.state[`${this.props.entityName}Saved`]);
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
			let [t, i] = Y(), a = ((e, t) => (t.flat().forEach((t) => {
				t.removeFinanceSymbols && (e[t.property] = K(e[t.property]));
			}), e))(this.state[e], n);
			fetch(`/api/${i}/${t}`, {
				method: "PATCH",
				headers: {
					"x-csrf-token": r,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ [m(e)]: U(a) })
			}).then(async (t) => {
				let n = await t.json();
				if (!t.ok) return Promise.reject(n);
				let r = n[e];
				this.setState({
					spinner: !1,
					[e]: r,
					[`${e}Saved`]: J(r),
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
			t.removeFinanceSymbols && (e[t.property] = K(e[t.property]));
		}), e;
	}
	clickCopy() {
		this.setState({ copyModalOpen: !0 });
	}
	render() {
		let { hideDeleteButton: e, entityName: t, header: n, headerParents: r, linkComponent: i, fields: a, copy: o } = this.props, s = n || `${q(t)} Details`, c = this.state[`${t}Saved`], d = typeof r == "function" ? r(c) : r, { spinner: f, justSaved: p, changesToSave: m } = this.state;
		if (!this.state.loaded) return /* @__PURE__ */ l("div", {
			className: "handy-component details-component",
			style: {
				position: "absolute",
				inset: 0
			},
			children: /* @__PURE__ */ l(I, { visible: !0 })
		});
		let h = G.Children.map(this.props.children, (e) => G.cloneElement(e, {
			entityName: t,
			entityNamePlural: na,
			initialEntity: this.state[`${t}Saved`]
		}));
		return /* @__PURE__ */ u("div", {
			className: "handy-component details-component",
			children: [
				/* @__PURE__ */ l("h1", { children: d ? /* @__PURE__ */ l(cn, {
					parents: d,
					text: s,
					linkComponent: i
				}) : s }),
				/* @__PURE__ */ u("div", {
					className: "white-box",
					children: [
						a.map((e, t) => /* @__PURE__ */ l("div", {
							className: "row",
							children: e.map((e, t) => /* @__PURE__ */ l("div", { children: this.renderField(e) }, t))
						}, t)),
						/* @__PURE__ */ u("div", { children: [
							/* @__PURE__ */ l(rn, {
								justSaved: p,
								changesToSave: m,
								disabled: f,
								onClick: () => {
									this.clickSave();
								}
							}),
							!e && /* @__PURE__ */ l(nn, {
								entityName: t,
								confirmDelete: Q.confirmDelete.bind(this, {
									callback: this.props.customDeletePath || this.props.deleteCallback ? this.deleteCallback.bind(this) : null,
									csrfToken: this.props.csrfToken
								})
							}),
							o && /* @__PURE__ */ l($, {
								float: !0,
								margin: !0,
								text: "Copy",
								disabled: f,
								onClick: () => {
									this.clickCopy();
								}
							})
						] }),
						/* @__PURE__ */ l(dn, { visible: f }),
						/* @__PURE__ */ l(I, { visible: f })
					]
				}),
				this.renderCopyModal.call(this, h)
			]
		});
	}
	renderField(e) {
		switch (e.entity = this.props.entityName, e.type) {
			case "dropdown": return Q.renderDropDown.bind(this)(e);
			case "switch": return Q.renderSwitch.bind(this)(e);
			default: return Q.renderField.bind(this)(e);
		}
	}
	deleteCallback() {
		let { deleteCallback: e, customDeletePath: t } = this.props;
		e ? e.call(this) : window.location.pathname = t;
	}
	renderCopyModal(e) {
		if (this.props.children) return /* @__PURE__ */ l(o, {
			isOpen: this.state.copyModalOpen,
			onRequestClose: L.closeModals.bind(this),
			contentLabel: "Modal",
			style: L.modalStyles(this.props.modalDimensions, this.props.modalRows),
			children: e
		});
	}
}, 
// src/containers/utils/mutate.js
ia = (e, t) => {
	let n = e.indexOf(t);
	return n >= 0 && e.splice(n, 1), e;
}, 
// src/containers/search-criteria.jsx
aa = class extends st {
	constructor(e) {
		super(e), this.state = {
			criteria: {},
			buttonText: Object.keys(this.appliedCriteria()).length > 0 ? "Update Search" : "Search"
		};
	}
	appliedCriteria() {
		return this.props.values || this.props.criteria || {};
	}
	componentDidMount() {
		this.props.values || this.props.criteria ? this.setState({ criteria: structuredClone(this.appliedCriteria()) }, () => {
			this.setupNiceSelectIfNeeded();
		}) : this.setupNiceSelectIfNeeded();
		let e = this.props.fields.filter((e) => e.type === "modal");
		e.length > 0 && this.fetchDynamicData(e);
	}
	setupNiceSelectIfNeeded() {
		this.niceSelectRequired() && ta({
			selector: "select",
			func: this.updateField.bind(this)
		});
	}
	niceSelectRequired() {
		return this.props.fields.filter((e) => ["static dropdown", "yes/no"].indexOf(e.type) > -1).length > 0;
	}
	fetchDynamicData(e) {
		this.setState({ spinner: !0 }), fetch(`/api/${m(this.props.entityNamePlural)}/new`).then((e) => e.json()).then((t) => {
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
			(ci(r) == 0 || ci(i) == 0 || +i < +r) && delete e[t];
		} else if (n.startDate) {
			let { startDate: r, endDate: i } = n;
			(si(r) == 0 || si(i) == 0 || Date.parse(r) > Date.parse(i)) && delete e[t];
		} else if (Array.isArray(n.value)) n.value.length === 0 && delete e[t];
		else if (n.hasOwnProperty("value")) {
			let r = n.value.toString().trim();
			r === "" ? delete e[t] : e[t].value = r;
		}
		return e;
	}
	clickSearch() {
		let e = this.validateCriteria(this.state.criteria);
		(this.props.onClose || this.props.callback).call(this, e);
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
		n ? i[e.name] = this.initializeObject(e) : (this.niceSelectRequired() && di({ selector: r }), delete i[e.name]), this.setState({ criteria: i }, () => {
			n && this.niceSelectRequired() && ta({
				selector: r,
				func: this.updateField.bind(this)
			});
		});
	}
	updateOptionCheckbox(e, t, n) {
		let r = n.target.checked, { criteria: i } = this.state, a = i[e.name].value;
		r ? a.push(t.value) : ia(a, t.value), this.setState({ criteria: i });
	}
	initializeObject(e) {
		let { name: t, dbName: n } = e, r = {};
		switch (e.type) {
			case "number range":
				r.minValue = 0, r.maxValue = 1;
				break;
			case "date range":
				let t = /* @__PURE__ */ new Date();
				r.startDate = de(t), r.endDate = de(t);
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
		return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
			className: "jsx-3038032855 search-criteria handy-component admin-modal",
			children: [
				/* @__PURE__ */ u("form", {
					className: "jsx-3038032855 white-box",
					children: [
						this.renderFields(),
						/* @__PURE__ */ l("hr", { className: "jsx-3038032855" }),
						/* @__PURE__ */ l($, {
							onClick: () => this.clickSearch(),
							text: t,
							disabled: e,
							submit: !0
						})
					]
				}),
				/* @__PURE__ */ l(dn, { visible: e }),
				/* @__PURE__ */ l(I, { visible: e })
			]
		}), /* @__PURE__ */ l(W, {
			id: "3038032855",
			children: ["hr.jsx-3038032855{margin-left:-32px;width:calc(100% + 64px);margin-bottom:30px;}"]
		})] });
	}
	renderFields() {
		return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
			style: { height: this.props.rows * 119 },
			className: "jsx-749171507 fields-container",
			children: this.props.fields.map((e) => {
				let t = this.isFieldActive(e);
				return /* @__PURE__ */ l("div", {
					"data-test-field": e.name,
					className: "jsx-749171507 " + ((t ? "" : "disabled") || ""),
					children: /* @__PURE__ */ u("div", {
						className: "jsx-749171507 row",
						children: [/* @__PURE__ */ l("div", {
							className: "jsx-749171507 col-xs-2",
							children: /* @__PURE__ */ l("div", {
								className: "jsx-749171507 switch-container",
								children: L.renderSwitchComponent({
									onChange: this.updateCheckbox.bind(this, e),
									checked: t,
									property: e.name
								})
							})
						}), this.renderField.call(this, e, t)]
					})
				}, `${e.name}${e.type === "number range" ? "-range" : ""}`);
			})
		}), /* @__PURE__ */ l(W, {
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
		let { criteria: n } = this.state, r = e.columnHeader || q(e.name), i = n[e.name] && n[e.name].hasOwnProperty("value") ? n[e.name].value : "", a = n[e.name] && n[e.name].hasOwnProperty("text") ? n[e.name].text : "";
		switch (e.type) {
			case "yes/no": return t ? /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ u("select", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t,
						children: [/* @__PURE__ */ l("option", {
							value: "t",
							children: "Yes"
						}), /* @__PURE__ */ l("option", {
							value: "f",
							children: "No"
						})]
					}),
					/* @__PURE__ */ l("div", { className: "no-dropdown-field-error" })
				]
			}) : /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ l("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ l("div", { className: "no-field-error" })
				]
			});
			case "static dropdown": return t ? /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ l("select", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t,
						children: this.renderOptions(e.options)
					}),
					/* @__PURE__ */ l("div", { className: "no-dropdown-field-error" })
				]
			}) : /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ l("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ l("div", { className: "no-field-error" })
				]
			});
			case "checkboxes": return t ? /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
				className: `jsx-966757463 col-xs-${e.columnWidth}`,
				children: [
					/* @__PURE__ */ l("h2", {
						className: "jsx-966757463",
						children: r
					}),
					/* @__PURE__ */ l("div", {
						className: "jsx-966757463 checkboxes-container",
						children: this.renderCheckboxes(e)
					}),
					/* @__PURE__ */ l("div", { className: "jsx-966757463 no-field-error" })
				]
			}), /* @__PURE__ */ l(W, {
				id: "966757463",
				children: [".checkboxes-container.jsx-966757463{border:1px solid #E4E9ED;border-radius:3px;padding:15px;padding-bottom:7px;}"]
			})] }) : /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ l("input", {
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ l("div", { className: "no-field-error" })
				]
			});
			case "modal":
				let o = `${e.name}sModalOpen`;
				return /* @__PURE__ */ u(c, { children: [
					/* @__PURE__ */ u("div", {
						className: `col-xs-${e.columnWidth} `,
						children: [
							/* @__PURE__ */ l("h2", { children: r }),
							/* @__PURE__ */ l("input", {
								onChange: this.updateField.bind(this),
								"data-field": e.name,
								value: a,
								disabled: !t,
								readOnly: !0
							}),
							/* @__PURE__ */ l("div", { className: "no-field-error" })
						]
					}),
					t ? /* @__PURE__ */ l("div", {
						className: "col-xs-1 select-from-modal",
						onClick: L.changeState.bind(this, o, !0)
					}) : null,
					/* @__PURE__ */ l(H, {
						isOpen: this.state[o],
						onClose: L.closeModals.bind(this),
						options: this.state[e.responseArrayName] || [],
						property: e.optionDisplayProperty,
						func: (t) => {
							this.selectModalOption(e, t, o);
						},
						noneOption: !1
					})
				] });
			case "number range":
				let s = n[e.name] && n[e.name].hasOwnProperty("minValue") ? n[e.name].minValue : "", d = n[e.name] && n[e.name].hasOwnProperty("maxValue") ? n[e.name].maxValue : "", f = ci(s), p = ci(d), m = f && p && +s > +d, h = t && (!f || m), g = t && (!p || m);
				return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
					className: `jsx-455868944 col-xs-${e.columnWidth} `,
					children: [
						/* @__PURE__ */ l("h2", {
							className: "jsx-455868944",
							children: r
						}),
						"Min: ",
						/* @__PURE__ */ l("input", {
							onChange: this.updateRangeField.bind(this, "minValue"),
							"data-field": e.name,
							value: s,
							disabled: !t,
							className: `jsx-455868944 number-range min ${h ? "red" : ""}`
						}),
						"Max: ",
						/* @__PURE__ */ l("input", {
							onChange: this.updateRangeField.bind(this, "maxValue"),
							"data-field": e.name,
							value: d,
							disabled: !t,
							className: `jsx-455868944 number-range max ${g ? "red" : ""}`
						}),
						/* @__PURE__ */ l("div", { className: "jsx-455868944 no-field-error" })
					]
				}), /* @__PURE__ */ l(W, {
					id: "455868944",
					children: [
						".number-range.jsx-455868944{width:100px !important;}",
						".min.jsx-455868944{margin-right:15px;}",
						".red.jsx-455868944{border:solid 1px red !important;}"
					]
				})] });
			case "date range":
				let _ = n[e.name] && n[e.name].hasOwnProperty("startDate") ? n[e.name].startDate : "", v = n[e.name] && n[e.name].hasOwnProperty("endDate") ? n[e.name].endDate : "", y = si(_), b = si(v), x = y && b && Date.parse(_) > Date.parse(v), S = t && (!y || x), C = t && (!b || x);
				return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
					className: `jsx-455868944 col-xs-${e.columnWidth} `,
					children: [
						/* @__PURE__ */ l("h2", {
							className: "jsx-455868944",
							children: r
						}),
						"Start Date: ",
						/* @__PURE__ */ l("input", {
							onChange: this.updateRangeField.bind(this, "startDate"),
							"data-field": e.name,
							value: _,
							disabled: !t,
							className: `jsx-455868944 number-range min ${S ? "red" : ""}`
						}),
						"End Date: ",
						/* @__PURE__ */ l("input", {
							onChange: this.updateRangeField.bind(this, "endDate"),
							"data-field": e.name,
							value: v,
							disabled: !t,
							className: `jsx-455868944 number-range max ${C ? "red" : ""}`
						}),
						/* @__PURE__ */ l("div", { className: "jsx-455868944 no-field-error" })
					]
				}), /* @__PURE__ */ l(W, {
					id: "455868944",
					children: [
						".number-range.jsx-455868944{width:100px !important;}",
						".min.jsx-455868944{margin-right:15px;}",
						".red.jsx-455868944{border:solid 1px red !important;}"
					]
				})] });
			default: return /* @__PURE__ */ u("div", {
				className: `col-xs-${e.columnWidth} `,
				children: [
					/* @__PURE__ */ l("h2", { children: r }),
					/* @__PURE__ */ l("input", {
						className: "test-input-field",
						onChange: this.updateField.bind(this),
						"data-field": e.name,
						value: i,
						disabled: !t
					}),
					/* @__PURE__ */ l("div", { className: "no-field-error" })
				]
			});
		}
	}
	renderOptions(e) {
		return e.map((e, t) => /* @__PURE__ */ l("option", {
			value: e.value,
			children: e.text
		}, t));
	}
	renderCheckboxes(e) {
		return e.options.map((t, n) => {
			let r = `box-${e.id}-${n}`;
			return /* @__PURE__ */ u("div", {
				className: "jsx-3435652143",
				children: [/* @__PURE__ */ u("div", {
					className: "jsx-3435652143 checkbox-container",
					children: [/* @__PURE__ */ l("input", {
						id: r,
						type: "checkbox",
						onChange: this.updateOptionCheckbox.bind(this, e, t),
						checked: this.state.criteria[e.name].value.indexOf(t.value) > -1,
						className: "jsx-3435652143"
					}), /* @__PURE__ */ l("label", {
						htmlFor: r,
						className: "jsx-3435652143",
						children: t.text
					})]
				}), /* @__PURE__ */ l(W, {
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
}, 
// src/containers/search-index.jsx
oa = class extends st {
	constructor(e) {
		super(e);
		let t = this.props.entityNamePlural || `${this.props.entityName}s`, n = m(t), r = f(t), i = this.props.columns.map((e) => typeof e == "string" ? { name: e } : e), a = {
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
		L.updateJobModal.call(this);
	}
	fetchEntities() {
		let { batchSize: e, staticSearchCriteria: t } = this.props, { directory: n, page: r, orderByColumn: i, orderByDir: a, searchCriteria: o, arrayName: s } = this.state, c = Object.assign({}, o, t || {}), l = {
			batchSize: e,
			page: r,
			orderBy: i.dbName || m(i.name),
			orderDir: a,
			searchCriteria: c
		};
		fetch(`/api/${n}?${X(U(l))}`).then((e) => e.json()).then((e) => {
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
			order_by: e.dbName || m(e.name),
			order_dir: e.sortDir || "asc",
			search_criteria: U(t)
		};
		fetch(`/api/${n}/export?${X(r)}`).then((e) => e.json()).then((e) => {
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
		let { showNewButton: e, showExportButton: t, newButtonText: n, entityName: r, header: i, searchModalRows: a } = this.props, { spinner: o, columns: s, directory: c, arrayName: d, entityNamePlural: f, searchCriteria: p } = this.state, m = Object.keys(p).length > 0, h = G.Children.map(this.props.children, (e) => {
			if (e && e.props.fields) return G.cloneElement(e, {
				callback: this.updateSearchCriteria.bind(this),
				criteria: p,
				rows: a,
				entityNamePlural: f
			});
		}), g = G.Children.map(this.props.children, (e) => {
			if (e && e.props.initialEntity) return G.cloneElement(e, {
				entityName: r,
				entityNamePlural: f,
				callback: this.newEntityCallback.bind(this)
			});
		});
		return /* @__PURE__ */ u("div", {
			className: "jsx-2891025996 search-index handy-component",
			children: [
				/* @__PURE__ */ l("h1", {
					className: "jsx-2891025996",
					children: i || q(f)
				}),
				e && /* @__PURE__ */ l($, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					text: n || `Add ${q(r)}`,
					onClick: R.clickNew.bind(this)
				}),
				t && /* @__PURE__ */ l($, {
					float: !0,
					marginLeft: !0,
					disabled: o,
					onClick: this.clickExport.bind(this),
					text: "Export"
				}),
				/* @__PURE__ */ l("a", {
					onClick: L.changeState.bind(this, "searchModalOpen", !this.state.searchModalOpen),
					className: "jsx-2891025996 " + ("btn search-button" + L.renderDisabledButtonClass(this.state.spinner) + (m ? " active" : "") || "")
				}),
				/* @__PURE__ */ u("div", {
					className: "jsx-2891025996 white-box",
					children: [
						/* @__PURE__ */ u("div", {
							className: "jsx-2891025996 top-section",
							children: [
								/* @__PURE__ */ l(dn, { visible: o }),
								/* @__PURE__ */ l(lr, { visible: o }),
								/* @__PURE__ */ l("div", {
									className: "jsx-2891025996 horizontal-scroll",
									children: /* @__PURE__ */ u("table", {
										className: "jsx-2891025996 admin-table sortable",
										children: [/* @__PURE__ */ l("thead", {
											className: "jsx-2891025996",
											children: /* @__PURE__ */ l("tr", {
												className: "jsx-2891025996",
												children: s.map((e, t) => /* @__PURE__ */ l("th", {
													style: this.columnWidth(e),
													className: "jsx-2891025996",
													children: /* @__PURE__ */ l("div", {
														onClick: () => {
															this.clickHeader(e);
														},
														className: "jsx-2891025996 " + (this.columnHeaderClass.call(this, e) || ""),
														children: e.header || q(e.name)
													})
												}, t))
											})
										}), /* @__PURE__ */ u("tbody", {
											className: "jsx-2891025996",
											children: [/* @__PURE__ */ l("tr", {
												className: "jsx-2891025996",
												children: s.map((e, t) => /* @__PURE__ */ l("td", { className: "jsx-2891025996" }, t))
											}), this.state[d].map((e, t) => /* @__PURE__ */ l("tr", {
												className: "jsx-2891025996 " + ((this.props.useLinks ? "" : "no-links") || ""),
												children: s.map((t, n) => {
													let r = e[t.name], i = t.convertToLocalTime ? et(/* @__PURE__ */ new Date(r * 1e3)) : r;
													return this.props.useLinks === !1 ? /* @__PURE__ */ l("td", {
														className: "jsx-2891025996 " + (t.classes || ""),
														children: /* @__PURE__ */ l("a", {
															className: "jsx-2891025996",
															children: i
														})
													}, n) : /* @__PURE__ */ l("td", {
														className: "jsx-2891025996 " + (t.classes || ""),
														children: /* @__PURE__ */ l("a", {
															href: `/${c}/${e.id}${t.links || ""}`,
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
						/* @__PURE__ */ l("hr", { className: "jsx-2891025996" }),
						this.renderPageLinks()
					]
				}),
				this.renderNewModal.call(this, g),
				this.renderSearchModal.call(this, h),
				L.renderJobModal.call(this, this.state.job),
				/* @__PURE__ */ l(W, {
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
		return /* @__PURE__ */ l(o, {
			isOpen: this.state.searchModalOpen,
			onRequestClose: L.closeModals.bind(this),
			contentLabel: "Modal",
			style: L.searchModalStyles(this.props.searchModalDimensions, this.props.searchModalRows),
			children: e
		});
	}
	renderNewModal(e) {
		if (this.props.showNewButton) return /* @__PURE__ */ l(o, {
			isOpen: this.state.newEntityModalOpen,
			onRequestClose: L.closeModals.bind(this),
			contentLabel: "Modal",
			style: L.newEntityModalStyles(this.props.newModalDimensions, this.props.newModalRows),
			children: e
		});
	}
	renderPageLinks() {
		let { pageNumbers: e, morePages: t } = this.state;
		if (!e) return null;
		let n = e[0] !== 1, r = t, i = e.length;
		return n && (i += 1), r && (i += 1), /* @__PURE__ */ u("div", {
			className: W.dynamic([["3170455791", [i]]]) + " page-links-section",
			children: [/* @__PURE__ */ l("div", {
				className: W.dynamic([["3170455791", [i]]]) + " page-link-boxes-container",
				children: /* @__PURE__ */ u("div", {
					className: W.dynamic([["3170455791", [i]]]) + " page-link-boxes-grid",
					children: [
						n ? /* @__PURE__ */ l("div", {
							className: W.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "←"
						}) : null,
						e.map((e) => e === this.state.page ? /* @__PURE__ */ l("div", {
							onClick: () => {
								this.changePage(this.state.page - 1);
							},
							className: W.dynamic([["3170455791", [i]]]) + " page-link-box current-page",
							children: e
						}, e) : /* @__PURE__ */ l("div", {
							onClick: () => {
								this.changePage(e);
							},
							className: W.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: e
						}, e)),
						r ? /* @__PURE__ */ l("div", {
							onClick: () => {
								this.changePage(this.state.page + 1);
							},
							className: W.dynamic([["3170455791", [i]]]) + " page-link-box clickable",
							children: "→"
						}) : null
					]
				})
			}), /* @__PURE__ */ l(W, {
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
sa = () => {
	let e = /* @__PURE__ */ new Date();
	return `${e.getMonth() + 1}/${e.getDate()}/${e.getFullYear().toString().slice(-2)}`;
}, ca = (e) => {
	let { currentOrder: t, draggedIndex: n, dropZoneIndex: r } = e, i = {};
	r == -1 && (i[0] = t[n], delete t[n]);
	for (var a = Object.values(t), o = 0; o < Object.keys(t).length; o++) (r == -1 || o != n) && (i[Object.keys(i).length] = a[o]), o == r && (i[Object.keys(i).length] = a[n]);
	return i;
}, 
// src/index.js
la = {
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
export { an as BottomButtons, $ as Button, L as Common, tn as ConfirmDelete, on as ConfirmModal, cr as DebouncedSearchIndex, nn as DeleteButton, Q as Details, ur as FullIndex, dn as GrayedOut, R as Index, oe as JobModal, ei as ListBox, ti as ListBoxReorderable, ri as ListEntry, le as MONTHS, ii as Message, ai as ModalMessage, H as ModalSelect, la as ModalSelectStyles, cn as NestedHeader, dr as OutlineButton, un as PageLinks, I as Progress, rn as SaveButton, ce as SearchBar, aa as SearchCriteria, oa as SearchIndex, ra as SimpleDetails, lr as Spinner, rr as Table, ir as WarningBox, z as alphabetizeArrayOfObjects, B as commonSort, U as convertObjectKeysToUnderscore, r as createEntity, J as deepCopy, dt as deleteEntity, di as destroyNiceSelect, e as ellipsis, ct as fetchEntities, n as fetchEntity, Z as getCsrfToken, nt as hyphenCase, oi as objectsAreEqual, ue as ordinatize, Y as parseUrl, rt as pluckFromObjectsArray, t as pluralize, ca as rearrangeFields, K as removeFinanceSymbols, ia as removeFromArray, ea as resetNiceSelect, ot as sendRequest, ta as setUpNiceSelect, se as sortArrayOfObjects, si as stringIsDate, ci as stringIsNumber, de as stringifyDate, et as stringifyFullDate, tt as stringifyJSONFields, q as titleCase, sa as todayDMY, ut as updateEntity, ar as useJob };

//# sourceMappingURL=index.mjs.map