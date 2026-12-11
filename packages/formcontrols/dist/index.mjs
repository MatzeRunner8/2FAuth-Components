import { openBlock as l, createElementBlock as s, normalizeClass as u, renderSlot as A, createTextVNode as I, toDisplayString as c, createElementVNode as i, createVNode as S, unref as t, withCtx as F, createCommentVNode as o, useAttrs as G, computed as C, withDirectives as K, vModelCheckbox as H, withKeys as E, withModifiers as p, mergeProps as z, createBlock as v, ref as T, useModel as Z, Fragment as R, renderList as U, vModelSelect as J, mergeModels as Q } from "vue";
import { LucideChevronRight as D, LucideLock as N, LucideEyeOff as X, LucideEye as Y, LucideLockOpen as _ } from "@lucide/vue";
import { LucideGenericIcon as O } from "@2fauth/ui";
import { UseColorMode as j } from "@vueuse/components";
import { useColorMode as ee } from "@vueuse/core";
const te = ["type", "disabled"], q = {
  __name: "VueButton",
  props: {
    label: {
      type: String,
      default: "[[label]]"
    },
    color: {
      type: String,
      default: "is-link"
    },
    isLoading: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    nativeType: {
      type: String,
      default: "submit",
      required: !0
    }
  },
  setup(e) {
    const n = e;
    return (a, y) => (l(), s("button", {
      type: e.nativeType,
      disabled: e.isLoading || e.isDisabled,
      class: u({
        button: !0,
        [`${e.color}`]: !0,
        "is-loading": e.isLoading
      })
    }, [
      A(a.$slots, "default", {}, () => [
        I(c(a.$t(n.label)), 1)
      ])
    ], 10, te));
  }
}, le = { class: "field is-grouped" }, ae = { class: "control" }, ie = {
  key: 0,
  class: "control"
}, gt = {
  __name: "FormButtons",
  props: {
    showCancelButton: {
      type: Boolean,
      default: !1
    },
    isBusy: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    submitLabel: {
      type: String,
      default: "label.submit"
    },
    cancelLabel: {
      type: String,
      default: "label.cancel"
    },
    color: {
      type: String,
      default: "is-link"
    },
    submitId: {
      type: String,
      default: "btnSubmit"
    },
    cancelId: {
      type: String,
      default: "btnCancel"
    }
  },
  emits: ["submit", "cancel"],
  setup(e, { emit: n }) {
    const a = n;
    return (y, b) => (l(), s("div", le, [
      i("div", ae, [
        S(t(q), {
          onClick: b[0] || (b[0] = (d) => a("submit")),
          id: e.submitId,
          nativeType: "submit",
          color: e.color,
          isLoading: e.isBusy,
          disabled: e.isDisabled
        }, {
          default: F(() => [
            I(c(y.$t(e.submitLabel)), 1)
          ]),
          _: 1
        }, 8, ["id", "color", "isLoading", "disabled"])
      ]),
      e.showCancelButton ? (l(), s("div", ie, [
        S(t(q), {
          onClick: b[1] || (b[1] = (d) => a("cancel")),
          id: e.cancelId,
          nativeType: "button",
          color: "is-text"
        }, {
          default: F(() => [
            I(c(y.$t(e.cancelLabel)), 1)
          ]),
          _: 1
        }, 8, ["id"])
      ])) : o("", !0)
    ]));
  }
};
function $(e, n) {
  let a;
  switch (n = n.toString(), e) {
    case "text":
      a = "txt";
      break;
    case "button":
      a = "btn";
      break;
    case "email":
      a = "eml";
      break;
    case "password":
      a = "pwd";
      break;
    case "radio":
      a = "rdo";
      break;
    case "label":
      a = "lbl";
      break;
    case "select":
      a = "sel";
      break;
    case "legend":
      a = "leg";
      break;
    case "error":
      a = "err";
      break;
    default:
      a = "txt";
      break;
  }
  return {
    inputId: a + n[0].toUpperCase() + n.toLowerCase().slice(1)
  };
}
function w(e) {
  return {
    valErrorId: "valError" + e[0].toUpperCase() + e.toLowerCase().slice(1)
  };
}
const se = ["id", "name", "disabled", "aria-describedby"], ne = ["for", "onKeypress"], de = { class: "icon-text" }, oe = {
  key: 0,
  class: "icon"
}, re = ["id"], bt = /* @__PURE__ */ Object.assign({
  inheritAttrs: !1
}, {
  __name: "FormCheckbox",
  props: {
    modelValue: Boolean,
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    label: {
      type: String,
      default: ""
    },
    labelClass: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    },
    isIndented: Boolean,
    isDisabled: Boolean,
    isLocked: Boolean,
    isWarning: Boolean,
    isDanger: Boolean
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const a = e, y = n, b = $("legend", a.fieldName).inputId, d = G(), r = C({
      get() {
        return a.modelValue;
      },
      set(k) {
        y("update:modelValue", k);
      }
    });
    function m() {
      d.disabled != !0 && (r.value = !r.value);
    }
    return (k, L) => (l(), s("div", {
      class: u(["field is-flex", { "is-left-bordered-warning": e.isWarning, "is-left-bordered-danger": e.isDanger }])
    }, [
      e.isIndented ? (l(), s("div", {
        key: 0,
        class: u(["pr-1", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        S(t(D), { class: "has-text-grey rotate-135" })
      ], 2)) : o("", !0),
      i("div", null, [
        K(i("input", {
          id: e.fieldName,
          type: "checkbox",
          name: e.fieldName,
          class: "is-checkradio is-info",
          "onUpdate:modelValue": L[0] || (L[0] = (h) => r.value = h),
          disabled: e.isDisabled || e.isLocked,
          "aria-describedby": e.help ? t(b) : void 0
        }, null, 8, se), [
          [H, r.value]
        ]),
        i("label", {
          tabindex: "0",
          for: e.fieldName,
          class: u(["label", e.labelClass]),
          onKeypress: E(p(m, ["prevent"]), ["space"])
        }, [
          i("span", de, [
            i("span", null, c(k.$t(a.label)), 1),
            e.isLocked ? (l(), s("span", oe, [
              S(t(N), { class: "icon-size-1" })
            ])) : o("", !0)
          ])
        ], 42, ne),
        e.help ? (l(), s("p", {
          key: 0,
          id: t(b),
          class: "help"
        }, c(k.$t(e.help)), 9, re)) : o("", !0)
      ])
    ], 2));
  }
}), ue = { role: "alert" }, ce = ["id"], V = {
  __name: "FormFieldError",
  props: {
    error: {
      type: String,
      required: !0
    },
    field: {
      type: String,
      required: !0
    },
    alertType: {
      type: String,
      default: "is-danger"
    }
  },
  setup(e) {
    const n = e, { valErrorId: a } = w(n.field);
    return (y, b) => (l(), s("div", ue, [
      i("p", {
        id: t(a),
        class: u(["help", e.alertType])
      }, c(e.error), 11, ce)
    ]));
  }
}, fe = { class: "field" }, me = ["for"], ge = { class: "icon-text" }, be = {
  key: 0,
  class: "icon"
}, ye = ["disabled", "id", "name", "type", "value", "placeholder", "maxlength", "aria-describedby", "aria-invalid", "aria-errormessage"], he = {
  key: 0,
  class: "icon is-small is-left"
}, ke = {
  key: 1,
  class: "icon is-small is-right"
}, ve = ["id"], yt = /* @__PURE__ */ Object.assign({
  inheritAttrs: !1
}, {
  __name: "FormField",
  props: {
    modelValue: [String, Number, Boolean],
    label: {
      type: String,
      default: ""
    },
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    errorMessage: [String],
    inputType: {
      type: String,
      default: "text"
    },
    placeholder: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    },
    hasOffset: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    maxLength: {
      type: Number,
      default: null
    },
    isIndented: Boolean,
    isLocked: Boolean,
    leftIcon: {
      type: String,
      default: ""
    },
    rightIcon: {
      type: String,
      default: ""
    },
    iconSize: {
      type: Number,
      default: 20
    },
    iconColor: {
      type: String,
      default: "currentColor"
    },
    iconStrokeWidth: {
      type: Number,
      default: 2
    },
    idSuffix: {
      type: String,
      default: ""
    }
  },
  setup(e) {
    const n = e, { inputId: a } = $(n.inputType, n.fieldName + n.idSuffix), { valErrorId: y } = w(n.fieldName), b = $("legend", n.fieldName).inputId;
    return (d, r) => (l(), s("div", {
      class: u(["mb-3", { "pt-3": e.hasOffset, "is-flex": e.isIndented }])
    }, [
      e.isIndented ? (l(), s("div", {
        key: 0,
        class: u(["pr-1", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        S(t(D), { class: "has-text-grey rotate-135" })
      ], 2)) : o("", !0),
      i("div", fe, [
        i("label", {
          for: t(a),
          class: u(["label", { "is-opacity-5": e.isDisabled || e.isLocked }])
        }, [
          i("span", ge, [
            i("span", null, c(d.$t(n.label)), 1),
            e.isLocked ? (l(), s("span", be, [
              S(t(N), { class: "icon-size-1" })
            ])) : o("", !0)
          ])
        ], 10, me),
        i("div", {
          class: u(["control", { "has-icons-left": e.leftIcon, "has-icons-right": e.rightIcon }])
        }, [
          i("input", z({
            disabled: e.isDisabled || e.isLocked,
            id: t(a),
            name: e.fieldName,
            type: e.inputType,
            class: "input",
            value: e.modelValue,
            placeholder: e.placeholder
          }, d.$attrs, {
            onInput: r[0] || (r[0] = (m) => d.$emit("update:modelValue", m.target.value)),
            onChange: r[1] || (r[1] = (m) => d.$emit("change:modelValue", m.target.value)),
            maxlength: e.maxLength,
            "aria-describedby": e.help ? t(b) : void 0,
            "aria-invalid": e.errorMessage != null,
            "aria-errormessage": e.errorMessage != null ? t(y) : void 0
          }), null, 16, ye),
          e.leftIcon ? (l(), s("span", he, [
            e.leftIcon ? (l(), v(t(O), {
              key: 0,
              name: e.leftIcon,
              "stroke-width": e.iconStrokeWidth,
              size: e.iconSize,
              color: e.iconColor
            }, null, 8, ["name", "stroke-width", "size", "color"])) : o("", !0)
          ])) : o("", !0),
          e.rightIcon ? (l(), s("span", ke, [
            e.rightIcon ? (l(), v(t(O), {
              key: 0,
              name: e.rightIcon,
              "stroke-width": e.iconStrokeWidth,
              size: e.iconSize,
              color: e.iconColor
            }, null, 8, ["name", "stroke-width", "size", "color"])) : o("", !0)
          ])) : o("", !0)
        ], 2),
        e.errorMessage != null ? (l(), v(t(V), {
          key: 0,
          error: e.errorMessage,
          field: e.fieldName
        }, null, 8, ["error", "field"])) : o("", !0),
        e.help ? (l(), s("p", {
          key: 1,
          id: t(b),
          class: "help"
        }, c(d.$t(e.help)), 9, ve)) : o("", !0)
      ])
    ], 2));
  }
}), $e = ["for"], Se = { class: "icon-text" }, Ie = {
  key: 0,
  class: "icon"
}, Le = { class: "control has-icons-right" }, Be = ["disabled", "name", "id", "type", "value", "placeholder", "aria-describedby", "aria-invalid", "aria-errormessage"], Ce = ["title"], Ne = ["title"], pe = {
  key: 0,
  class: "help is-warning"
}, Ve = {
  key: 2,
  class: "help"
}, we = ["id"], Me = { class: "column is-one-third" }, Te = { class: "has-text-weight-semibold" }, De = { class: "column" }, xe = { class: "has-text-weight-semibold" }, ht = /* @__PURE__ */ Object.assign({
  inheritAttrs: !0
}, {
  __name: "FormPasswordField",
  props: {
    modelValue: [String],
    label: {
      type: String,
      default: ""
    },
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    errorMessage: [String],
    inputType: {
      type: String,
      default: "password"
    },
    placeholder: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    },
    hasOffset: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    showRules: {
      type: Boolean,
      default: !1
    },
    idSuffix: {
      type: String,
      default: ""
    },
    isLocked: Boolean
  },
  setup(e) {
    const n = e, { inputId: a } = $(n.inputType, n.fieldName + n.idSuffix), { valErrorId: y } = w(n.fieldName), b = $("legend", n.fieldName).inputId, d = T(n.inputType), r = T(!1), m = C(() => /[a-z]/.test(n.modelValue ?? "")), k = C(() => /[A-Z]/.test(n.modelValue ?? "")), L = C(() => /[0-9]/.test(n.modelValue ?? "")), h = C(() => /[^A-Za-z0-9]/.test(n.modelValue ?? "")), x = C(() => n.modelValue?.length >= 8);
    function P(f) {
      typeof f.getModifierState == "function" && (r.value = !!f.getModifierState("CapsLock"));
    }
    function M(f) {
      d.value != f && (d.value = f);
    }
    return (f, g) => (l(), s("div", {
      class: u(["field", { "pt-3": e.hasOffset }])
    }, [
      i("label", {
        for: t(a),
        class: "label"
      }, [
        i("span", Se, [
          i("span", null, c(f.$t(n.label)), 1),
          e.isLocked ? (l(), s("span", Ie, [
            S(t(N), { class: "icon-size-1" })
          ])) : o("", !0)
        ])
      ], 8, $e),
      i("div", Le, [
        i("input", z({
          disabled: e.isDisabled || e.isLocked,
          name: e.fieldName,
          id: t(a),
          type: d.value,
          class: "input",
          value: e.modelValue,
          placeholder: e.placeholder
        }, f.$attrs, {
          onInput: g[0] || (g[0] = (B) => f.$emit("update:modelValue", B.target.value)),
          onKeyup: P,
          "aria-describedby": e.help ? t(b) : void 0,
          "aria-invalid": e.errorMessage != null,
          "aria-errormessage": e.errorMessage != null ? t(y) : void 0
        }), null, 16, Be),
        d.value == "password" ? (l(), s("span", {
          key: 0,
          role: "button",
          id: "btnTogglePassword",
          tabindex: "0",
          class: "icon is-small is-right is-clickable",
          onKeyup: g[1] || (g[1] = E((B) => M("text"), ["enter"])),
          onClick: g[2] || (g[2] = (B) => M("text")),
          title: f.$t("tooltip.reveal_password")
        }, [
          S(t(X))
        ], 40, Ce)) : (l(), s("span", {
          key: 1,
          role: "button",
          id: "btnTogglePassword",
          tabindex: "0",
          class: "icon is-small is-right is-clickable",
          onKeyup: g[3] || (g[3] = E((B) => M("password"), ["enter"])),
          onClick: g[4] || (g[4] = (B) => M("password")),
          title: f.$t("tooltip.hide_password")
        }, [
          S(t(Y))
        ], 40, Ne))
      ]),
      r.value ? (l(), s("p", pe, c(f.$t("message.caps_lock_is_on")), 1)) : o("", !0),
      e.errorMessage != null ? (l(), v(t(V), {
        key: 1,
        error: e.errorMessage,
        field: e.fieldName
      }, null, 8, ["error", "field"])) : o("", !0),
      e.help ? (l(), s("p", Ve, c(f.$t(e.help)), 1)) : o("", !0),
      e.showRules ? (l(), s("div", {
        key: 3,
        id: t(b),
        class: "columns is-mobile is-size-7 mt-0"
      }, [
        i("div", Me, [
          i("span", Te, c(f.$t("message.mandatory_rules")), 1),
          g[5] || (g[5] = i("br", null, null, -1)),
          i("span", {
            class: u(["is-underscored", { "is-dot": x.value }]),
            id: "valPwdIsLongEnough"
          }, null, 2),
          I(c(f.$t("message.is_long_enough")), 1),
          g[6] || (g[6] = i("br", null, null, -1))
        ]),
        i("div", De, [
          i("span", xe, c(f.$t("message.optional_rules_you_should_follow")), 1),
          g[7] || (g[7] = i("br", null, null, -1)),
          i("span", {
            class: u(["is-underscored", { "is-dot": m.value }]),
            id: "valPwdHasLowerCase"
          }, null, 2),
          I(c(f.$t("message.has_lower_case")), 1),
          g[8] || (g[8] = i("br", null, null, -1)),
          i("span", {
            class: u(["is-underscored", { "is-dot": k.value }]),
            id: "valPwdHasUpperCase"
          }, null, 2),
          I(c(f.$t("message.has_upper_case")), 1),
          g[9] || (g[9] = i("br", null, null, -1)),
          i("span", {
            class: u(["is-underscored", { "is-dot": h.value }]),
            id: "valPwdHasSpecialChar"
          }, null, 2),
          I(c(f.$t("message.has_special_char")), 1),
          g[10] || (g[10] = i("br", null, null, -1)),
          i("span", {
            class: u(["is-underscored", { "is-dot": L.value }]),
            id: "valPwdHasNumber"
          }, null, 2),
          I(c(f.$t("message.has_number")), 1)
        ])
      ], 8, we)) : o("", !0)
    ], 2));
  }
}), Fe = { class: "field is-flex" }, ze = ["for"], Pe = ["disabled", "id", "type", "value", "placeholder", "maxlength", "aria-describedby", "aria-invalid", "aria-errormessage"], Ee = {
  key: 0,
  class: "control"
}, Oe = ["title"], qe = { class: "icon" }, Ae = {
  key: 1,
  class: "control"
}, Ke = ["title"], Re = { class: "icon has-text-danger" }, Ue = ["id"], kt = /* @__PURE__ */ Object.assign({
  inheritAttrs: !1
}, {
  __name: "FormProtectedField",
  props: {
    modelValue: String,
    modelModifiers: { default: () => ({}) },
    enableProtection: {
      type: Boolean,
      default: !1
    },
    label: {
      type: String,
      default: ""
    },
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    errorMessage: [String],
    inputType: {
      type: String,
      default: "text"
    },
    placeholder: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    },
    hasOffset: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    isExpanded: {
      type: Boolean,
      default: !0
    },
    maxLength: {
      type: Number,
      default: null
    },
    idSuffix: {
      type: String,
      default: ""
    },
    isIndented: Boolean,
    isLocked: Boolean
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const a = e, { inputId: y } = $(a.inputType, a.fieldName + a.idSuffix), { valErrorId: b } = w(a.fieldName), d = $("legend", a.fieldName).inputId, r = T(a.enableProtection), m = T(!1), k = T(0), L = C(() => !!(a.isDisabled || a.isLocked || a.enableProtection == !0 && r.value == !0)), h = n;
    function x(f) {
      const g = f.target.value.replace(/\s+/g, "");
      h("update:modelValue", g);
    }
    function P(f) {
      let g = f.target.value;
      m.value = g.includes(" "), h("update:modelValue", g);
    }
    function M(f) {
      m.value = f.target.value.includes(" "), k.value += 1;
    }
    return (f, g) => (l(), s("div", Fe, [
      e.isIndented ? (l(), s("div", {
        key: 0,
        class: u(["pr-1", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        S(t(D), { class: "has-text-grey rotate-135" })
      ], 2)) : o("", !0),
      i("div", null, [
        i("label", {
          for: t(y),
          class: u(["label", { "is-opacity-5": e.isDisabled || e.isLocked }])
        }, [
          I(c(f.$t(a.label)), 1),
          e.isLocked ? (l(), v(t(N), {
            key: 0,
            class: "ml-2 icon-size-1"
          })) : o("", !0)
        ], 10, ze),
        i("div", {
          class: u(["field has-addons mb-0", { "pt-3": e.hasOffset }])
        }, [
          i("div", {
            class: u(["control", { "is-expanded": e.isExpanded }])
          }, [
            (l(), s("input", z({
              key: k.value,
              disabled: L.value,
              id: t(y),
              type: e.inputType,
              class: "input",
              value: e.modelValue,
              placeholder: e.placeholder
            }, f.$attrs, {
              onInput: P,
              onChange: x,
              onBlur: M,
              maxlength: e.maxLength,
              "aria-describedby": e.help ? t(d) : void 0,
              "aria-invalid": e.errorMessage != null,
              "aria-errormessage": e.errorMessage != null ? t(b) : void 0
            }), null, 16, Pe))
          ], 2),
          e.enableProtection && !e.isLocked ? (l(), v(t(j), { key: 0 }, {
            default: F(({ mode: B }) => [
              r.value ? (l(), s("div", Ee, [
                i("button", {
                  type: "button",
                  class: u(["button field-lock", { "is-dark": B == "dark" }]),
                  onClick: g[0] || (g[0] = p((W) => r.value = !1, ["stop"])),
                  title: f.$t("tooltip.unlock")
                }, [
                  i("span", qe, [
                    S(t(N))
                  ])
                ], 10, Oe)
              ])) : (l(), s("div", Ae, [
                i("button", {
                  type: "button",
                  class: u(["button field-unlock", { "is-dark": B == "dark" }]),
                  onClick: g[1] || (g[1] = p((W) => r.value = !0, ["stop"])),
                  title: f.$t("tooltip.lock")
                }, [
                  i("span", Re, [
                    S(t(_))
                  ])
                ], 10, Ke)
              ]))
            ]),
            _: 1
          })) : o("", !0)
        ], 2),
        m.value ? (l(), v(t(V), {
          key: 0,
          error: f.$t("error.spaces_are_ignored"),
          field: "spaces",
          alertType: "is-warning"
        }, null, 8, ["error"])) : o("", !0),
        e.errorMessage != null ? (l(), v(t(V), {
          key: 1,
          error: e.errorMessage,
          field: e.fieldName
        }, null, 8, ["error", "field"])) : o("", !0),
        e.help ? (l(), s("p", {
          key: 2,
          id: t(d),
          class: "help"
        }, c(f.$t(e.help)), 9, Ue)) : o("", !0)
      ])
    ]));
  }
}), je = { class: "field is-flex" }, We = ["for"], Ge = { class: "control" }, He = ["id", "name", "disabled", "aria-describedby", "aria-invalid", "aria-errormessage"], Ze = ["value"], Je = ["id"], vt = {
  __name: "FormSelect",
  props: /* @__PURE__ */ Q({
    label: {
      type: String,
      default: ""
    },
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    errorMessage: [String],
    options: {
      type: Array,
      required: !0
    },
    help: {
      type: String,
      default: ""
    },
    isIndented: Boolean,
    isDisabled: Boolean,
    isLocked: Boolean,
    isLoading: {
      type: Boolean,
      default: !1
    },
    idSuffix: {
      type: String,
      default: ""
    }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const n = Z(e, "modelValue"), a = e, { inputId: y } = $("select", a.fieldName + a.idSuffix), { valErrorId: b } = w(a.fieldName), d = $("legend", a.fieldName + a.idSuffix).inputId;
    return (r, m) => (l(), s("div", je, [
      e.isIndented ? (l(), s("div", {
        key: 0,
        class: u(["pr-1", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        S(t(D), { class: "has-text-grey rotate-135" })
      ], 2)) : o("", !0),
      i("div", null, [
        i("label", {
          for: t(y),
          class: u(["label", { "is-opacity-5": e.isDisabled || e.isLocked }])
        }, [
          I(c(r.$t(a.label)), 1),
          e.isLocked ? (l(), v(t(N), {
            key: 0,
            class: "ml-2 icon-size-1"
          })) : o("", !0)
        ], 10, We),
        i("div", Ge, [
          i("div", {
            class: u(["select", { "is-loading": e.isLoading == !0 }])
          }, [
            K(i("select", {
              id: t(y),
              name: e.fieldName,
              "onUpdate:modelValue": m[0] || (m[0] = (k) => n.value = k),
              disabled: e.isDisabled || e.isLocked,
              "aria-describedby": e.help ? t(d) : void 0,
              "aria-invalid": e.errorMessage != null,
              "aria-errormessage": e.errorMessage != null ? t(b) : void 0
            }, [
              (l(!0), s(R, null, U(e.options, (k) => (l(), s("option", {
                key: k.value,
                value: k.value
              }, c(r.$t(k.text)), 9, Ze))), 128))
            ], 8, He), [
              [J, n.value]
            ])
          ], 2),
          A(r.$slots, "default")
        ]),
        e.errorMessage != null ? (l(), v(t(V), {
          key: 0,
          error: e.errorMessage,
          field: e.fieldName
        }, null, 8, ["error", "field"])) : o("", !0),
        e.help ? (l(), s("p", {
          key: 1,
          id: t(d),
          class: "help"
        }, c(r.$t(e.help)), 9, Je)) : o("", !0)
      ])
    ]));
  }
}, Qe = ["for"], Xe = ["disabled", "name", "id", "value", "placeholder", "maxlength", "aria-describedby", "aria-invalid", "aria-errormessage"], Ye = ["id"], $t = /* @__PURE__ */ Object.assign({
  inheritAttrs: !1
}, {
  __name: "FormTextarea",
  props: {
    modelValue: [String, Number, Boolean],
    label: {
      type: String,
      default: ""
    },
    fieldName: {
      type: String,
      default: "",
      required: !0
    },
    errorMessage: [String],
    placeholder: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    },
    fontSize: {
      type: String,
      default: "is-small"
    },
    hasOffset: {
      type: Boolean,
      default: !1
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    maxLength: {
      type: Number,
      default: null
    },
    isIndented: Boolean,
    isLocked: Boolean,
    leftIcon: {
      type: String,
      default: ""
    },
    rightIcon: {
      type: String,
      default: ""
    },
    idSuffix: {
      type: String,
      default: ""
    }
  },
  setup(e) {
    const n = e, { inputId: a } = $(n.inputType, n.fieldName + n.idSuffix), { valErrorId: y } = w(n.fieldName), b = $("legend", n.fieldName).inputId;
    return (d, r) => (l(), s("div", {
      class: u(["mb-3", { "pt-3": e.hasOffset, "is-flex": e.isIndented }])
    }, [
      e.isIndented ? (l(), s("div", {
        key: 0,
        class: u(["mx-2 pr-1", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        S(t(D), { class: "has-text-grey rotate-135" })
      ], 2)) : o("", !0),
      i("div", {
        class: u(["field", { "is-flex-grow-5": e.isIndented }])
      }, [
        e.label ? (l(), s("label", {
          key: 0,
          for: t(a),
          class: "label"
        }, [
          I(c(d.$t(n.label)), 1),
          e.isLocked ? (l(), v(t(N), {
            key: 0,
            class: "ml-2 icon-size-1"
          })) : o("", !0)
        ], 8, Qe)) : o("", !0),
        i("div", {
          class: u(["control", { "has-icons-left": e.leftIcon, "has-icons-right": e.rightIcon }])
        }, [
          i("textarea", z({
            disabled: e.isDisabled || e.isLocked,
            name: e.fieldName,
            id: t(a),
            class: ["textarea has-fixed-size", e.fontSize],
            value: e.modelValue,
            placeholder: e.placeholder
          }, d.$attrs, {
            onInput: r[0] || (r[0] = (m) => d.$emit("update:modelValue", m.target.value)),
            onChange: r[1] || (r[1] = (m) => d.$emit("change:modelValue", m.target.value)),
            maxlength: e.maxLength,
            "aria-describedby": e.help ? t(b) : void 0,
            "aria-invalid": e.errorMessage != null,
            "aria-errormessage": e.errorMessage != null ? t(y) : void 0
          }), null, 16, Xe)
        ], 2),
        e.errorMessage != null ? (l(), v(t(V), {
          key: 1,
          error: e.errorMessage,
          field: e.fieldName
        }, null, 8, ["error", "field"])) : o("", !0),
        e.help ? (l(), s("p", {
          key: 2,
          id: t(b),
          class: "help"
        }, c(d.$t(e.help)), 9, Ye)) : o("", !0)
      ], 2)
    ], 2));
  }
}), _e = ["aria-describedby", "aria-invalid", "aria-errormessage"], et = ["id", "title", "aria-checked", "disabled", "onClick"], tt = ["id", "checked", "value", "disabled"], lt = {
  key: 0,
  class: "is-block is-size-7"
}, at = ["for"], it = ["id"], St = {
  __name: "FormToggle",
  props: {
    modelValue: [String, Number, Boolean],
    choices: {
      type: Array,
      required: !0
    },
    fieldName: {
      type: String,
      required: !0
    },
    errorMessage: [String],
    hasOffset: Boolean,
    isDisabled: Boolean,
    isLocked: Boolean,
    label: {
      type: String,
      default: ""
    },
    help: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const a = e, y = n, { valErrorId: b } = w(a.fieldName), d = $("legend", a.fieldName).inputId;
    function r(m) {
      y("update:modelValue", m);
    }
    return (m, k) => (l(), s("div", {
      class: u(["field", { "pt-3": e.hasOffset }])
    }, [
      e.label ? (l(), s("span", {
        key: 0,
        class: u(["label", { "is-opacity-5": e.isDisabled || e.isLocked }])
      }, [
        I(c(m.$t(a.label)), 1),
        e.isLocked ? (l(), v(t(N), {
          key: 0,
          class: "ml-2 icon-size-1"
        })) : o("", !0)
      ], 2)) : o("", !0),
      i("div", {
        id: "rdoGroup",
        role: "radiogroup",
        "aria-describedby": e.help ? t(d) : void 0,
        "aria-invalid": e.errorMessage != null,
        "aria-errormessage": e.errorMessage != null ? t(b) : void 0,
        class: "is-toggle buttons"
      }, [
        S(t(j), null, {
          default: F(({ mode: L }) => [
            (l(!0), s(R, null, U(e.choices, (h) => (l(), s("button", {
              key: h.value,
              id: t($)("button", e.fieldName + h.value).inputId,
              role: "radio",
              type: "button",
              class: u(["button", {
                "is-link": e.modelValue === h.value,
                "is-dark": L == "dark" && e.modelValue !== h.value,
                "is-multiline": h.legend
              }]),
              title: h.title ? m.$t(h.title) : m.$t(h.text),
              "aria-checked": e.modelValue === h.value,
              disabled: e.isDisabled || e.isLocked,
              onClick: p((x) => r(h.value), ["stop"])
            }, [
              i("input", {
                id: t($)("radio", h.value).inputId,
                type: "radio",
                class: "is-hidden",
                checked: e.modelValue === h.value,
                value: h.value,
                disabled: e.isDisabled || e.isLocked
              }, null, 8, tt),
              h.legend ? (l(), s("span", lt, c(m.$t(h.legend)), 1)) : o("", !0),
              h.icon ? (l(), v(t(O), {
                key: 1,
                name: h.icon,
                class: "mr-2"
              }, null, 8, ["name"])) : o("", !0),
              i("label", {
                for: t($)("button", e.fieldName + h.value).inputId,
                class: "is-clickable"
              }, c(m.$t(h.text)), 9, at)
            ], 10, et))), 128))
          ]),
          _: 1
        })
      ], 8, _e),
      e.errorMessage != null ? (l(), v(t(V), {
        key: 1,
        error: e.errorMessage,
        field: e.fieldName
      }, null, 8, ["error", "field"])) : o("", !0),
      e.help ? (l(), s("p", {
        key: 2,
        id: t(d),
        class: "help"
      }, c(m.$t(a.help)), 9, it)) : o("", !0)
    ], 2));
  }
}, st = {
  key: 0,
  class: "control"
}, nt = ["aria-label"], dt = ["aria-label"], ot = {
  key: 1,
  class: "control"
}, It = {
  __name: "NavigationButton",
  props: {
    currentPageTitle: {
      type: String,
      default: ""
    },
    previousPageTitle: {
      type: String,
      default: ""
    },
    action: {
      type: String,
      default: "close"
    },
    useLinkTag: {
      type: Boolean,
      default: !0
    },
    isText: {
      type: Boolean,
      default: !1
    },
    isCapture: {
      type: Boolean,
      default: !1
    },
    isRounded: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["closed", "goback", "canceled"],
  setup(e, { emit: n }) {
    const a = ee(), y = e, b = C(() => "button" + (a.value === "dark" && y.isText == !1 && y.isCapture == !1 ? " is-dark" : "") + (y.isText == !0 ? " is-text" : "") + (y.isCapture == !0 ? " is-large is-warning" : "") + (y.isRounded == !0 ? " is-rounded" : ""));
    return (d, r) => e.useLinkTag ? (l(), s("p", st, [
      e.action == "close" ? (l(), s("a", {
        key: 0,
        id: "lnkClose",
        onClick: r[0] || (r[0] = p((m) => d.$emit("closed"), ["prevent"])),
        class: u(b.value),
        tabindex: "0",
        role: "button",
        "aria-label": d.$t("tooltip.close_the_x_page", { pagetitle: e.currentPageTitle })
      }, c(d.$t("label.close")), 11, nt)) : e.action == "back" ? (l(), s("a", {
        key: 1,
        id: "lnkBack",
        onClick: r[1] || (r[1] = p((m) => d.$emit("goback"), ["prevent"])),
        class: u(b.value),
        "aria-label": d.$t("tooltip.go_back_to_the_x_page", { pagetitle: e.previousPageTitle })
      }, c(d.$t("label.back")), 11, dt)) : e.action == "cancel" ? (l(), s("a", {
        key: 2,
        id: "lnkCancel",
        onClick: r[2] || (r[2] = p((m) => d.$emit("canceled"), ["prevent"])),
        class: u(b.value)
      }, c(d.$t("label.cancel")), 3)) : o("", !0)
    ])) : (l(), s("p", ot, [
      e.action == "close" ? (l(), s("button", {
        key: 0,
        id: "btnClose",
        class: u(b.value),
        onClick: r[3] || (r[3] = (m) => d.$emit("closed")),
        type: "button"
      }, c(d.$t("label.close")), 3)) : o("", !0),
      e.action == "cancel" ? (l(), s("button", {
        key: 1,
        id: "btnCancel",
        class: u(b.value),
        onClick: r[4] || (r[4] = (m) => d.$emit("canceled")),
        type: "button"
      }, c(d.$t("label.cancel")), 3)) : o("", !0)
    ]));
  }
};
export {
  gt as FormButtons,
  bt as FormCheckbox,
  yt as FormField,
  V as FormFieldError,
  ht as FormPasswordField,
  kt as FormProtectedField,
  vt as FormSelect,
  $t as FormTextarea,
  St as FormToggle,
  It as NavigationButton,
  q as VueButton
};
