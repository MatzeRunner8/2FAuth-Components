import { ref as x, computed as I, onMounted as ne, openBlock as t, createElementBlock as a, normalizeClass as c, Fragment as A, renderList as j, onUnmounted as he, resolveComponent as H, createBlock as O, withCtx as $, toDisplayString as p, createCommentVNode as f, renderSlot as T, useModel as G, unref as d, createElementVNode as i, withModifiers as z, createTextVNode as S, createVNode as h, mergeModels as F, watch as Ae, resolveDynamicComponent as qe, inject as ee, toValue as K, useTemplateRef as te, withKeys as B, withDirectives as D, vShow as se, nextTick as $e, vModelText as Ve, Transition as q, vModelCheckbox as ue, normalizeStyle as _e } from "vue";
import { LucideChevronDown as Ee, LucideStar as R, LucideUsers as oe, LucideUserCheck as ae, LucideAtSign as xe, LucideSquareSlash as ze, Info as Ke, ShieldUser as We, UsersRound as je, Settings as He, ScanFace as Qe, KeySquare as Xe, CircleUser as Je, SlidersHorizontal as Ye, Slash as Ze, MonitorCheck as et, List as tt, Grid3X3 as st, Moon as ot, Sun as at, LucideMenu as ce, LucideX as Pe, LucideLoaderCircle as W, LucideEye as de, LucideEyeOff as pe, LucideExternalLink as nt, LucideSearch as it, LucideCircleAlert as Se, LucideUserPlus as Ce, LucideUserPen as Oe, LucideQrCode as Me, LucideHistory as Te, LucideCircleEllipsis as lt, LucideCircleX as rt, LucideEllipsis as ut, LucideSquarePen as ct, LucideTrash2 as dt } from "@lucide/vue";
import { UseColorMode as Q } from "@vueuse/components";
import { NavigationButton as pt } from "@2fauth/formcontrols";
import { useNotification as ft } from "@kyvg/vue3-notification";
import { useClipboard as Le } from "@vueuse/core";
import { createI18n as ht } from "vue-i18n";
const vt = ["data-is-active"], yt = {
  __name: "Dots",
  props: {
    stepCount: {
      type: Number,
      default: 10
    },
    initialIndex: {
      type: Number,
      default: null
    },
    period: {
      // Used only to identify the dots component when accessed using refs
      type: Number,
      default: null
    },
    isCondensed: {
      type: Boolean
    }
  },
  setup(o, { expose: m }) {
    const r = o, v = x(0), e = I(() => v.value == -1);
    function k(n) {
      v.value = n < r.stepCount ? n + 1 : 1;
    }
    function g() {
      v.value = -1;
    }
    return ne(() => {
      isNaN(r.initialIndex) || k(r.initialIndex);
    }), m({
      turnOn: k,
      turnOff: g,
      props: r
    }), (n, l) => (t(), a("ul", {
      class: c(["dots", { off: e.value, condensed: o.isCondensed }])
    }, [
      (t(!0), a(A, null, j(o.stepCount, (y) => (t(), a("li", {
        key: y,
        "data-is-active": y == v.value ? !0 : null
      }, null, 8, vt))), 128))
    ], 2));
  }
}, mt = {
  __name: "DotsController",
  props: {
    step_count: {
      type: Number,
      default: 10
    },
    period: {
      type: Number,
      default: 30
    },
    generated_at: Number,
    autostart: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["stepping-started", "stepping-ended", "stepped-up"],
  setup(o, { expose: m, emit: r }) {
    const v = o, e = x(null), k = x(null), g = x(null), n = x(null), l = x(null), y = I(() => e.value % v.period), b = I(() => v.period - y.value), s = I(() => v.period / v.step_count), u = I(() => {
      let N = y.value * v.step_count / v.period;
      return Math.floor(N) + 0;
    }), M = r, w = (N = 0) => {
      L(), e.value = N != 0 ? N : v.generated_at, M("stepping-started", u.value), l.value = u.value, k.value = setTimeout(function() {
        L(), M("stepping-ended");
      }, b.value * 1e3);
      let U = Math.ceil(y.value / s.value) * s.value - y.value;
      g.value = setTimeout(function() {
        U > 0 && (l.value += 1, M("stepped-up", l.value)), n.value = setInterval(function() {
          l.value += 1, M("stepped-up", l.value);
        }, s.value * 1e3);
      }, U * 1e3);
    }, L = () => {
      clearTimeout(k.value), clearTimeout(g.value), clearInterval(n.value), l.value = e.value = null;
    };
    return ne(() => {
      v.autostart == !0 && w();
    }), he(() => {
      L();
    }), m({
      startStepping: w,
      reset: L,
      props: v
    }), (N, U) => (t(), a("div"));
  }
}, kt = {
  key: 0,
  class: "title"
}, gt = {
  key: 1,
  id: "punchline",
  class: "block"
}, ba = {
  __name: "FormWrapper",
  props: {
    title: {
      type: String,
      default: ""
    },
    punchline: {
      type: String,
      default: ""
    }
  },
  setup(o) {
    return (m, r) => {
      const v = H("ResponsiveWidthWrapper");
      return t(), O(v, null, {
        default: $(() => [
          o.title ? (t(), a("h1", kt, p(m.$t(o.title)), 1)) : f("", !0),
          o.punchline ? (t(), a("div", gt, p(m.$t(o.punchline)), 1)) : f("", !0),
          T(m.$slots, "default")
        ]),
        _: 3
      });
    };
  }
}, bt = ["title"], wa = {
  __name: "GroupCallToSwitch",
  props: /* @__PURE__ */ F({
    currentGroup: {
      type: String,
      default: null
    },
    activeGroup: {
      type: Number,
      default: 0
    },
    filteredCount: {
      type: Number,
      default: null
    },
    useShare: {
      type: Boolean,
      default: !1
    }
  }, {
    showGroupSwitch: {},
    showGroupSwitchModifiers: {}
  }),
  emits: ["update:showGroupSwitch"],
  setup(o) {
    const m = G(o, "showGroupSwitch");
    return (r, v) => (t(), O(d(Q), null, {
      default: $(({ mode: e }) => [
        i("button", {
          type: "button",
          id: "btnShowGroupSwitch",
          title: r.$t("tooltip.show_group_selector"),
          tabindex: "1",
          class: c(["button is-text is-like-text has-text-grey-dark", { "has-text-grey": e != "dark" }]),
          onClick: v[0] || (v[0] = z((k) => m.value = !m.value, ["stop"]))
        }, [
          parseInt(o.activeGroup) == -1 ? (t(), a(A, { key: 0 }, [
            S(p(r.$t("label.group_less")) + " (" + p(o.filteredCount) + ")  ", 1)
          ], 64)) : o.useShare && parseInt(o.activeGroup) == -2 ? (t(), a(A, { key: 1 }, [
            S(p(r.$t("label.shared_by_me")) + " (" + p(o.filteredCount) + ")  ", 1)
          ], 64)) : o.useShare && parseInt(o.activeGroup) == -3 ? (t(), a(A, { key: 2 }, [
            S(p(r.$t("label.shared_with_me")) + " (" + p(o.filteredCount) + ")  ", 1)
          ], 64)) : o.currentGroup ? (t(), a(A, { key: 3 }, [
            S(p(o.currentGroup) + " (" + p(o.filteredCount) + ")  ", 1)
          ], 64)) : (t(), a(A, { key: 4 }, [
            S(p(r.$t("label.all")) + " (" + p(o.filteredCount) + ")  ", 1)
          ], 64)),
          h(d(Ee), { class: "mt-1" })
        ], 10, bt)
      ]),
      _: 1
    }));
  }
}, wt = ["title"], $t = ["title"], _t = ["onClick"], St = { class: "chip-label mr-1" }, Ct = ["title"], Ot = ["title"], Mt = ["title"], $a = {
  __name: "GroupChips",
  props: /* @__PURE__ */ F({
    groups: Array,
    filteredCount: {
      type: Number,
      default: null
    },
    useVirtualChips: {
      type: Boolean,
      default: !1
    },
    useShare: {
      type: Boolean,
      default: !1
    },
    useShareAllScope: {
      type: Boolean,
      default: !1
    },
    useFavorites: {
      type: Boolean,
      default: !1
    },
    isRightAligned: {
      type: Boolean,
      default: !1
    }
  }, {
    activeGroup: {},
    activeGroupModifiers: {},
    showGroupSwitch: {},
    showGroupSwitchModifiers: {},
    showFavoritesOnly: {},
    showFavoritesOnlyModifiers: {}
  }),
  emits: /* @__PURE__ */ F([
    "active-group-changed"
  ], ["update:activeGroup", "update:showGroupSwitch", "update:showFavoritesOnly"]),
  setup(o, { emit: m }) {
    const r = G(o, "activeGroup"), v = G(o, "showGroupSwitch"), e = G(o, "showFavoritesOnly"), k = o, g = m;
    function n(l) {
      r.value = l, g("active-group-changed", l);
    }
    return (l, y) => (t(), a("div", {
      id: "groupChips",
      class: c(["mx-3 tags", k.isRightAligned ? "is-justify-content-right" : "is-justify-content-center"])
    }, [
      h(d(Q), null, {
        default: $(({ mode: b }) => [
          i("button", {
            class: c(["button tag", { "is-white": b != "dark", "has-text-grey": r.value != 0 }]),
            onClick: y[0] || (y[0] = (s) => n(-0)),
            title: l.$t("label.all_accounts")
          }, p(l.$t("label.all")) + p(r.value == 0 ? ` • ${o.filteredCount}` : ""), 11, wt),
          o.useFavorites ? (t(), a("button", {
            key: 0,
            class: c(["button tag", { "has-text-grey": b == "dark", "is-white has-text-grey": b != "dark" }]),
            onClick: y[1] || (y[1] = (s) => e.value = !e.value),
            title: l.$t("tooltip.show_favorites_only")
          }, [
            e.value ? (t(), O(d(R), {
              key: 0,
              class: c(["icon-size-0-9", b == "dark" ? "has-text-warning-dark-invert" : "has-text-grey"]),
              fill: "#ffb400"
            }, null, 8, ["class"])) : (t(), O(d(R), {
              key: 1,
              class: "icon-size-0-9"
            }))
          ], 10, $t)) : f("", !0),
          (t(!0), a(A, null, j(o.groups, (s) => (t(), a(A, {
            key: s.id
          }, [
            s.id != 0 && s.show_in_chips || r.value > 0 && s.id == r.value && s.show_in_chips != !0 ? (t(), a("button", {
              key: 0,
              class: c(["button tag", { "has-text-grey": b == "dark" && r.value != s.id, "is-white has-text-grey": b != "dark" && r.value != s.id, "is-link": r.value == s.id }]),
              onClick: (u) => n(s.id)
            }, [
              i("span", St, p(s.name), 1),
              S(p(r.value == s.id ? `• ${o.filteredCount}` : ""), 1)
            ], 10, _t)) : f("", !0)
          ], 64))), 128)),
          i("button", {
            class: c(["button tag has-text-grey", b == "dark" ? "" : "is-white"]),
            onClick: y[2] || (y[2] = (s) => v.value = !0)
          }, " ... ", 2),
          o.useVirtualChips ? (t(), a(A, { key: 1 }, [
            o.useShare ? (t(), a("button", {
              key: 0,
              class: c(["button tag", { "has-text-grey": b == "dark" && r.value != -2, "is-white has-text-grey": b != "dark" && r.value != -2, "is-link": r.value == -2 }]),
              onClick: y[3] || (y[3] = (s) => n(-2)),
              title: l.$t("label.accounts_I_m_sharing")
            }, [
              o.useShareAllScope ? (t(), a(A, { key: 0 }, [
                h(d(oe), { class: "icon-size-0-9 mr-1" }),
                y[6] || (y[6] = S("| ", -1))
              ], 64)) : f("", !0),
              h(d(ae), {
                class: c(["ml-1 icon-size-0-9", { "mr-1": r.value == -2 }])
              }, null, 8, ["class"]),
              S(p(r.value == -2 ? `• ${o.filteredCount}` : ""), 1)
            ], 10, Ct)) : f("", !0),
            o.useShare ? (t(), a("button", {
              key: 1,
              class: c(["button tag", { "has-text-grey": b == "dark" && r.value != -3, "is-white has-text-grey": b != "dark" && r.value != -3, "is-link": r.value == -3 }]),
              onClick: y[4] || (y[4] = (s) => n(-3)),
              title: l.$t("label.accounts_shared_with_me")
            }, [
              h(d(xe), {
                class: c(["icon-size-0-9", { "mr-1": r.value == -3 }])
              }, null, 8, ["class"]),
              S(p(r.value == -3 ? `• ${o.filteredCount}` : ""), 1)
            ], 10, Ot)) : f("", !0),
            i("button", {
              class: c(["button tag", { "has-text-grey": b == "dark" && r.value != -1, "is-white has-text-grey": b != "dark" && r.value != -1, "is-link": r.value == -1 }]),
              onClick: y[5] || (y[5] = (s) => n(-1)),
              title: l.$t("label.group_less_accounts")
            }, [
              h(d(ze), {
                class: c(["icon-size-1", { "mr-1": r.value == -1 }])
              }, null, 8, ["class"]),
              S(p(r.value == -1 ? `• ${o.filteredCount}` : ""), 1)
            ], 10, Mt)
          ], 64)) : f("", !0)
        ]),
        _: 1
      })
    ], 2));
  }
}, Tt = {
  key: 0,
  id: "groupSwitch"
}, At = { class: "columns is-centered m-0" }, xt = { class: "column is-half-tablet is-one-third-desktop is-one-quarter-widescreen is-one-quarter-fullhd" }, zt = { class: "columns is-multiline m-0" }, Pt = { class: "column is-full" }, Lt = {
  key: 0,
  class: "column is-full"
}, Bt = { class: "ml-2 button tag" }, It = {
  key: 1,
  class: "column is-full"
}, Gt = { class: "ml-2 button tag" }, Ft = {
  key: 2,
  class: "column is-full"
}, Dt = { class: "ml-2 button tag" }, Rt = {
  key: 3,
  class: "column has-text-centered"
}, Nt = {
  key: 0,
  class: "column is-full"
}, Ut = ["onClick"], qt = {
  key: 0,
  class: "columns is-centered mt-0"
}, Vt = { class: "column has-text-centered" }, _a = {
  __name: "GroupSwitch",
  props: /* @__PURE__ */ F({
    groups: Array,
    useShare: {
      type: Boolean,
      default: !1
    },
    useShareAllScope: {
      type: Boolean,
      default: !1
    }
  }, {
    activeGroup: {},
    activeGroupModifiers: {},
    isVisible: {},
    isVisibleModifiers: {}
  }),
  emits: /* @__PURE__ */ F(["active-group-changed"], ["update:activeGroup", "update:isVisible"]),
  setup(o, { emit: m }) {
    const r = G(o, "activeGroup"), v = G(o, "isVisible"), e = m;
    function k(g) {
      v.value = !1, r.value = g, e("active-group-changed", g);
    }
    return (g, n) => {
      const l = H("StackLayout");
      return v.value ? (t(), a("div", Tt, [
        h(l, { "should-grow": !1 }, {
          content: $(() => [
            i("div", At, [
              i("div", xt, [
                i("div", zt, [
                  h(d(Q), null, {
                    default: $(({ mode: y }) => [
                      i("div", Pt, [
                        i("button", {
                          type: "button",
                          class: c(["button is-fullwidth", { "is-dark has-text-light is-outlined": y == "dark" }]),
                          onClick: n[0] || (n[0] = (b) => k(0))
                        }, p(g.$t("label.all_accounts")), 3)
                      ]),
                      o.groups.length > 1 ? (t(), a("div", Lt, [
                        i("button", {
                          type: "button",
                          class: c(["button is-fullwidth", { "is-dark has-text-light is-outlined": y == "dark" }]),
                          onClick: n[1] || (n[1] = (b) => k(-1))
                        }, [
                          S(p(g.$t("label.group_less_accounts")), 1),
                          i("span", Bt, [
                            h(d(ze), { class: "icon-size-1 has-text-grey" })
                          ])
                        ], 2)
                      ])) : f("", !0),
                      o.useShare ? (t(), a("div", It, [
                        i("button", {
                          type: "button",
                          class: c(["button is-fullwidth", { "is-dark has-text-light is-outlined": y == "dark" }]),
                          onClick: n[2] || (n[2] = (b) => k(-2))
                        }, [
                          S(p(g.$t("label.accounts_I_m_sharing")), 1),
                          i("span", Gt, [
                            o.useShareAllScope ? (t(), a(A, { key: 0 }, [
                              h(d(oe), { class: "icon-size-1 mr-1 has-text-grey" }),
                              n[4] || (n[4] = S("| ", -1))
                            ], 64)) : f("", !0),
                            h(d(ae), {
                              class: c(["icon-size-1 has-text-grey", { "ml-1": o.useShareAllScope }])
                            }, null, 8, ["class"])
                          ])
                        ], 2)
                      ])) : f("", !0),
                      o.useShare ? (t(), a("div", Ft, [
                        i("button", {
                          type: "button",
                          class: c(["button is-fullwidth", { "is-dark has-text-light is-outlined": y == "dark" }]),
                          onClick: n[3] || (n[3] = (b) => k(-3))
                        }, [
                          S(p(g.$t("label.accounts_shared_with_me")), 1),
                          i("span", Dt, [
                            h(d(xe), { class: "icon-size-1 has-text-grey" })
                          ])
                        ], 2)
                      ])) : f("", !0),
                      o.groups.length > 1 ? (t(), a("div", Rt, p(g.$t("message.or_filter_by_group")), 1)) : f("", !0),
                      (t(!0), a(A, null, j(o.groups, (b) => (t(), a(A, {
                        key: b.id
                      }, [
                        b.id > 0 ? (t(), a("div", Nt, [
                          i("button", {
                            type: "button",
                            class: c(["button is-fullwidth", { "is-dark has-text-light is-outlined": y == "dark" }]),
                            onClick: (s) => k(b.id)
                          }, p(b.name), 11, Ut)
                        ])) : f("", !0)
                      ], 64))), 128))
                    ]),
                    _: 1
                  })
                ]),
                g.$slots.default ? (t(), a("div", qt, [
                  i("div", Vt, [
                    T(g.$slots, "default")
                  ])
                ])) : f("", !0)
              ])
            ])
          ]),
          _: 3
        })
      ])) : f("", !0);
    };
  }
}, Sa = {
  __name: "Kicker",
  props: {
    kickAfter: {
      type: Number,
      required: !0
    }
  },
  emits: ["kicked"],
  setup(o, { emit: m }) {
    const r = m, v = x(["mousedown", "scroll", "keypress"]), e = x(null), k = o;
    Ae(
      () => k.kickAfter,
      () => {
        l();
      }
    ), ne(() => {
      v.value.forEach(function(b) {
        window.addEventListener(b, l);
      }, this), g();
    }), he(() => {
      v.value.forEach(function(b) {
        window.removeEventListener(b, l);
      }, this), y();
    });
    function g() {
      e.value = setTimeout(n, k.kickAfter * 60 * 1e3);
    }
    async function n() {
      clearTimeout(e.value), r("kicked");
    }
    function l() {
      y(), g();
    }
    function y() {
      clearTimeout(e.value);
    }
    return () => {
    };
  }
}, Et = {
  __name: "LucideGenericIcon",
  props: {
    name: {
      type: String,
      required: !0
    },
    size: Number,
    color: String,
    strokeWidth: Number,
    defaultClass: String
  },
  setup(o) {
    const m = { Sun: at, Moon: ot, Grid3X3: st, List: tt, MonitorCheck: et, Slash: Ze, SlidersHorizontal: Ye, CircleUser: Je, KeySquare: Xe, ScanFace: Qe, Settings: He, UsersRound: je, ShieldUser: We, Info: Ke }, r = o, v = I(() => m[r.name]);
    return (e, k) => (t(), O(qe(v.value), {
      size: o.size,
      color: o.color,
      "stroke-width": o.strokeWidth,
      "default-class": o.defaultClass
    }, null, 8, ["size", "color", "stroke-width", "default-class"]));
  }
}, Be = () => {
  const { notify: o } = ft();
  return {
    info: (n) => {
      o({ type: "is-info", ...n });
    },
    success: (n) => {
      o({ type: "is-success", ...n });
    },
    warn: (n) => {
      o({ type: "is-warning", ...n });
    },
    alert: (n) => {
      o({ type: "is-danger", ...n });
    },
    action: (n) => {
      o({ type: "is-dark", ...n });
    },
    clear: () => {
      o({ clean: !0 });
    }
  };
}, Kt = {
  key: 0,
  class: "columns is-gapless mb-3"
}, Wt = { class: "column has-text-centered" }, jt = { class: "field is-grouped" }, Ht = { class: "content has-text-centered" }, Qt = {
  key: 0,
  class: "columns is-gapless"
}, Xt = { class: "column has-text-centered" }, Jt = ["inert"], Yt = {
  key: 1,
  class: "submenu content has-text-centered mb-4"
}, Zt = { class: "ml-0 mt-1" }, es = { class: "column" }, ts = {
  key: 0,
  class: "column"
}, ss = {
  key: 0,
  class: "release-flag"
}, os = {
  key: 1,
  class: "column"
}, as = { class: "content has-text-centered" }, ns = { key: 0 }, is = {
  key: 0,
  class: "has-text-weight-bold"
}, ls = {
  key: 1,
  class: ""
}, rs = { key: 1 }, us = { key: 1 }, cs = { key: 0 }, ds = {
  key: 0,
  class: "release-flag"
}, ps = { key: 1 }, fs = { key: 2 }, hs = { class: "mr-2 has-ellipsis" }, fe = {
  __name: "VueFooterContent",
  props: {
    showMenu: {},
    showMenuModifiers: {}
  },
  emits: ["update:showMenu"],
  setup(o) {
    const m = G(o, "showMenu");
    m.value = !1;
    const r = ee("appSettingsStore", {
      latestRelease: null,
      checkForUpdate: !0
    }), v = ee("userStore", {
      isAdmin: !1,
      isAuthenticated: !1,
      email: null,
      preferences: {
        showEmailInFooter: !0
      },
      logout: function() {
      }
    }), e = ee("2fauth", {
      context: "webapp",
      version: "x.y.z",
      config: {
        proxyAuth: !1,
        proxyLogoutUrl: null
      }
    }), k = I(() => r.latestRelease && r.checkForUpdate), g = I(() => !e.config.proxyAuth || e.config.proxyAuth && e.config.proxyLogoutUrl);
    function n(l) {
      confirm(l) && v.logout();
    }
    return (l, y) => {
      const b = H("router-link");
      return d(e).context == "webext" ? (t(), a(A, { key: 0 }, [
        l.$slots.default ? (t(), a("div", Kt, [
          i("div", Wt, [
            i("div", jt, [
              T(l.$slots, "default")
            ])
          ])
        ])) : f("", !0),
        i("div", Ht, [
          T(l.$slots, "subpart")
        ])
      ], 64)) : d(e).context == "webapp" ? (t(), a(A, { key: 1 }, [
        l.$slots.default ? (t(), a("div", Qt, [
          i("div", Xt, [
            i("div", {
              class: "field is-grouped",
              inert: m.value
            }, [
              T(l.$slots, "default")
            ], 8, Jt)
          ])
        ])) : f("", !0),
        m.value ? (t(), a("div", Yt, [
          T(l.$slots, "submenu", {}, () => [
            i("ul", Zt, [
              i("li", es, [
                h(b, {
                  id: "lnkSettings",
                  to: { name: "settings.options" },
                  class: "is-link"
                }, {
                  default: $(() => [
                    S(p(l.$t("link.settings")), 1)
                  ]),
                  _: 1
                })
              ]),
              d(v).isAdmin ? (t(), a("li", ts, [
                h(b, {
                  id: "lnkAdmin",
                  to: { name: "admin.appSetup" },
                  class: "is-link"
                }, {
                  default: $(() => [
                    k.value ? (t(), a("span", ss)) : f("", !0),
                    S(" " + p(l.$t("link.admin_panel")), 1)
                  ]),
                  _: 1
                })
              ])) : f("", !0),
              g.value ? (t(), a("li", os, [
                h(d(Q), null, {
                  default: $(({ mode: s }) => [
                    i("button", {
                      type: "button",
                      id: "lnkSignOut",
                      class: c(["button is-text is-like-text", s == "dark" ? "has-text-grey-lighter" : "has-text-grey-darker"]),
                      onClick: y[0] || (y[0] = (u) => n(l.$t("confirmation.logout")))
                    }, p(l.$t("label.sign_out")), 3)
                  ]),
                  _: 1
                })
              ])) : f("", !0)
            ])
          ])
        ])) : f("", !0),
        i("div", as, [
          T(l.$slots, "subpart", {}, () => [
            l.$route.meta.showAbout === !0 ? (t(), a("div", ns, [
              l.$route.name != "about" ? (t(), O(b, {
                key: 0,
                id: "lnkAbout",
                to: { name: "about" },
                class: "has-text-grey"
              }, {
                default: $(() => [
                  d(v).isAuthenticated && l.$route.meta.watchedByKicker ? (t(), a("span", is, "2FAuth – v" + p(d(e).version), 1)) : (t(), a("span", ls, p(l.$t("link.about")), 1))
                ]),
                _: 1
              })) : (t(), a("span", rs, " "))
            ])) : d(v).preferences.showEmailInFooter == !1 ? (t(), a("div", us, [
              h(b, {
                id: "lnkSettings",
                to: { name: "settings.options" },
                class: "has-text-grey"
              }, {
                default: $(() => [
                  S(p(l.$t("link.settings")), 1)
                ]),
                _: 1
              }),
              d(v).isAdmin ? (t(), a("span", cs, [
                y[3] || (y[3] = S(" - ", -1)),
                h(b, {
                  id: "lnkAdmin",
                  to: { name: "admin.appSetup" },
                  class: "has-text-grey"
                }, {
                  default: $(() => [
                    S(p(l.$t("link.admin_panel")), 1),
                    k.value ? (t(), a("span", ds)) : f("", !0)
                  ]),
                  _: 1
                })
              ])) : f("", !0),
              g.value ? (t(), a("span", ps, [
                y[4] || (y[4] = S(" - ", -1)),
                i("button", {
                  type: "button",
                  id: "lnkSignOut",
                  class: "button is-text is-like-text has-text-grey",
                  onClick: y[1] || (y[1] = (s) => n(l.$t("confirmation.logout")))
                }, p(l.$t("label.sign_out")), 1)
              ])) : f("", !0)
            ])) : (t(), a("div", fs, [
              i("button", {
                type: "button",
                id: "btnEmailMenu",
                onClick: y[2] || (y[2] = (s) => m.value = !m.value),
                class: "button is-text is-like-text has-text-grey",
                style: { width: "100%" }
              }, [
                i("span", hs, p(d(v).email), 1),
                m.value ? (t(), O(d(Pe), { key: 1 })) : (t(), O(d(ce), { key: 0 }))
              ])
            ]))
          ])
        ])
      ], 64)) : f("", !0);
    };
  }
}, vs = { class: "modal-card is-flex-grow-1" }, ys = { class: "modal-card-body modal-slot py-0 is-align-content-center has-text-centered" }, ms = { class: "modal-card-foot is-flex-direction-column main toto" }, ks = { key: 1 }, Ca = {
  __name: "Modal",
  props: /* @__PURE__ */ F({
    modelValue: Boolean,
    isFullHeight: {
      type: Boolean,
      default: !1
    }
  }, {
    isActive: {},
    isActiveModifiers: {},
    showFooterMenu: {},
    showFooterMenuModifiers: {}
  }),
  emits: ["update:isActive", "update:showFooterMenu"],
  setup(o) {
    const m = G(o, "isActive"), r = G(o, "showFooterMenu");
    function v(e) {
      Be().clear(), m.value = !1;
    }
    return (e, k) => {
      const g = H("router-link");
      return t(), a("div", {
        class: c(["modal modal-otp", { "is-active": m.value }])
      }, [
        i("div", {
          class: "modal-background",
          onClick: z(v, ["stop"])
        }),
        i("div", vs, [
          i("section", ys, [
            T(e.$slots, "default")
          ]),
          r.value == !0 ? (t(), a("div", {
            key: 0,
            onClick: k[0] || (k[0] = (n) => r.value = !1),
            class: "footer-overlay"
          })) : f("", !0),
          i("footer", ms, [
            h(d(fe), {
              "show-menu": r.value,
              "onUpdate:showMenu": k[1] || (k[1] = (n) => r.value = n)
            }, {
              default: $(() => [
                h(d(pt), {
                  action: "close",
                  useLinkTag: !1,
                  onClosed: v
                })
              ]),
              submenu: $(() => [
                T(e.$slots, "footer-submenu")
              ]),
              subpart: $(() => [
                T(e.$slots, "footer-subpart", {}, () => [
                  e.$route.name != "accounts" ? (t(), O(g, {
                    key: 0,
                    id: "lnkBackToHome",
                    to: { name: "accounts" },
                    class: "has-text-grey"
                  }, {
                    default: $(() => [
                      S(p(e.$t("link.back_to_home")), 1)
                    ]),
                    _: 1
                  })) : (t(), a("span", ks, " "))
                ])
              ]),
              _: 3
            }, 8, ["show-menu"])
          ])
        ])
      ], 2);
    };
  }
}, Ie = ht({
  legacy: !1,
  locale: "en",
  fallbackLocale: "en",
  globalInjection: !0
});
function V(o, m, r, v, e) {
  o || (o = "");
  var k = String(K(o));
  const g = () => {
    const l = K(r);
    if (k.length > 0) {
      const y = Math.ceil(l < 1 ? k.length * l : l), b = k.match(new RegExp(`.{1,${y}}`, "g"));
      b && (k = b.join(" "));
    }
  }, n = () => {
    k.length > 0 && !K(e) && (k = k.replace(/[0-9]/g, "●"));
  };
  return K(m) == !0 && g(), K(v) && n(), k;
}
const gs = { key: 0 }, bs = {
  key: 0,
  class: "spinner-container"
}, ws = { class: "spinner-wrapper" }, $s = {
  id: "icnSpinnerFull",
  class: "is-size-1 spinner"
}, _s = {
  key: 1,
  class: "spinner-overlay-container"
}, Ss = { class: "spinner-wrapper" }, Cs = {
  id: "icnSpinnerFull",
  class: "is-size-1 spinner"
}, Os = {
  key: 3,
  class: "has-text-centered mt-6"
}, Ms = { id: "icnSpinner" }, Ts = {
  __name: "Spinner",
  props: {
    isVisible: Boolean,
    type: {
      type: String,
      default: "raw",
      required: !0,
      validator(o, m) {
        return ["raw", "list-loading", "fullscreen", "fullscreen-overlay"].includes(o);
      }
    },
    message: {
      type: String,
      default: "[[awaiting_message]]"
    },
    rawSize: {
      type: Number,
      default: 24
    }
  },
  setup(o) {
    return (m, r) => o.isVisible ? (t(), a("div", gs, [
      o.type == "fullscreen" ? (t(), a("div", bs, [
        i("div", ws, [
          i("span", $s, [
            h(d(W), { class: "spinning icon-size-3" })
          ]),
          i("span", null, p(m.$t(o.message)), 1)
        ])
      ])) : o.type == "fullscreen-overlay" ? (t(), a("div", _s, [
        i("div", Ss, [
          i("span", Cs, [
            h(d(W), { class: "spinning icon-size-3" })
          ]),
          i("span", null, p(m.$t(o.message)), 1)
        ])
      ])) : o.type == "raw" ? (t(), O(d(W), {
        key: 2,
        class: "spinning lucide-default-size",
        size: o.rawSize
      }, null, 8, ["size"])) : o.type == "list-loading" ? (t(), a("div", Os, [
        i("span", Ms, [
          h(d(W), { class: "spinning icon-size-2" })
        ])
      ])) : f("", !0)
    ])) : f("", !0);
  }
}, As = ["src", "alt"], xs = ["title"], zs = ["title"], Ps = {
  key: 1,
  tabindex: "0",
  class: "otp is-size-1"
}, Ls = {
  key: 0,
  class: "mt-3 is-size-4"
}, Bs = ["title"], Is = { key: 1 }, Gs = {
  key: 1,
  class: "mt-3"
}, Oa = {
  __name: "OtpDisplay",
  props: {
    twofaccountService: {
      required: !0
    },
    preferences: {
      type: Object,
      required: !0
    },
    can_showNextOtp: {
      type: Boolean,
      default: !0
    },
    can_showFavorite: {
      type: Boolean,
      default: !0
    },
    can_autoCloseTimeout: {
      type: Boolean,
      default: !0
    },
    iconPathPrefix: String,
    accountParams: {
      type: Object,
      default(o) {
        return {
          otp_type: "",
          account: "",
          service: "",
          icon: "",
          secret: "",
          digits: null,
          algorithm: "",
          period: null,
          counter: null,
          image: "",
          is_favorite: null
        };
      }
    },
    uri: String
  },
  emits: [
    "please-close-me",
    "please-clear-search",
    "please-update-active-group",
    "please-toggle-favorite",
    "kickme",
    "increment-hotp",
    "error",
    "validation-error",
    "otp-copied-to-clipboard"
  ],
  setup(o, { expose: m, emit: r }) {
    const { t: v } = Ie.global, { copy: e, copied: k } = Le({ legacy: !0 }), g = r, n = o, l = n.twofaccountService, y = x(null), b = x(null), s = x({
      otp_type: "",
      account: "",
      service: "",
      icon: "",
      secret: "",
      digits: null,
      algorithm: "",
      period: null,
      counter: null,
      image: "",
      is_favorite: null
    }), u = x(!1), M = x(""), w = I(() => V(
      M,
      n.preferences.formatPassword,
      n.preferences.formatPasswordBy,
      n.preferences.showOtpAsDot,
      u
    )), L = x(""), N = I(() => V(
      L,
      n.preferences.formatPassword,
      n.preferences.formatPasswordBy,
      n.preferences.showOtpAsDot,
      u
    )), U = x(null), X = x(!1), J = x(!1), ve = x("0"), ye = x(null), me = te("dotsController"), ie = te("dots"), Ge = te("otpSpanTag");
    Ae(
      () => n.accountParams.icon,
      (C) => {
        C != null && (s.value.icon = C);
      }
    );
    const Fe = async (C) => {
      if (u.value = !1, s.value.otp_type = n.accountParams.otp_type, s.value.account = n.accountParams.account, s.value.service = n.accountParams.service, s.value.icon = n.accountParams.icon, s.value.secret = n.accountParams.secret, s.value.digits = n.accountParams.digits, s.value.algorithm = n.accountParams.algorithm, s.value.period = n.accountParams.period, s.value.counter = n.accountParams.counter, s.value.is_favorite = n.accountParams.is_favorite, ge(), C) {
        y.value = C;
        const { data: _ } = await l.get(y.value);
        s.value.service = _.service, s.value.account = _.account, s.value.icon = _.icon, s.value.otp_type = _.otp_type, Z(_.otp_type) && _.counter && (s.value.counter = _.counter);
      } else n.uri ? (b.value = n.uri, s.value.otp_type = n.uri.slice(0, 15).toLowerCase() === "otpauth://totp/" ? "totp" : "hotp") : (n.accountParams.secret ? !Y(s.value.otp_type) && !Z(s.value.otp_type) && g("error", new Error(v("error.not_a_supported_otp_type"))) : g("error", new Error(v("error.cannot_create_otp_without_secret"))), Y(s.value.otp_type) && (X.value = !0));
      try {
        await ke(), Re(), n.preferences.getOtpOnRequest && n.can_autoCloseTimeout && parseInt(n.preferences.autoCloseTimeout) > 0 && Ue();
      } catch {
        le();
      }
    };
    async function ke() {
      n.can_showNextOtp && L.value ? (M.value = L.value, L.value = "", ie.value.turnOff(), re(0)) : ge(), await De().then((C) => {
        let _ = C.data;
        M.value = _.password, L.value = n.can_showNextOtp && Object.prototype.hasOwnProperty.call(_, "next_password") ? _.next_password : "", n.preferences.copyOtpOnDisplay && E(_.password), Y(_.otp_type) ? (U.value = _.generated_at, s.value.period = _.period, X.value = !0, $e().then(() => {
          me.value.startStepping();
        })) : Z(_.otp_type) && (s.value.counter = _.counter, g("increment-hotp", { nextHotpCounter: _.counter, nextUri: _.uri }));
      }).catch((C) => {
        C.response.status === 422 && g("validation-error", C.response);
      }).finally(() => {
        J.value = !1;
      });
    }
    function ge() {
      J.value = !0, ie.value.turnOff();
    }
    function De() {
      return y.value ? l.getOtpById(y.value) : b.value ? l.getOtpByUri(b.value) : l.getOtpByParams(s.value);
    }
    function be() {
      g("please-close-me"), u.value = !1, le();
    }
    function le() {
      y.value = s.value.counter = U.value = null, s.value.service = s.value.account = s.value.icon = s.value.otp_type = s.value.secret = "", M.value = "... ...", L.value = "", X.value = !1, clearTimeout(ye.value), me.value?.reset();
    }
    function Re() {
      $e().then(() => {
        Ge.value?.focus();
      });
    }
    function E(C, _) {
      if (e(C.replace(/ /g, "")), k) {
        if (n.preferences.kickUserAfter == -1 && (_ || !1) === !0 ? g("kickme") : n.preferences.closeOtpOnCopy && (_ || !1) === !0 && be(), n.preferences.clearSearchOnCopy && g("please-clear-search"), n.preferences.viewDefaultGroupOnCopy) {
          const P = n.preferences.defaultGroup == -1 ? n.preferences.activeGroup : n.preferences.defaultGroup;
          g("please-update-active-group", P);
        }
        g("otp-copied-to-clipboard");
      }
    }
    function Y(C) {
      return C === "totp" || C === "steamtotp";
    }
    function Z(C) {
      return C === "hotp";
    }
    function re(C) {
      ie.value.turnOn(C), ve.value = "is-opacity-" + C;
    }
    m({
      show: Fe,
      clearOTP: le,
      setFavorite: Ne
    });
    function Ne(C) {
      s.value.is_favorite = C;
    }
    function Ue() {
      let C = parseInt(n.preferences.autoCloseTimeout);
      ye.value = setTimeout(function() {
        be();
      }, C * 60 * 1e3);
    }
    return (C, _) => (t(), a("div", null, [
      i("figure", {
        class: c(["image is-64x64", { "no-icon": !s.value.icon }]),
        style: { display: "inline-flex" }
      }, [
        s.value.icon ? (t(), a("img", {
          key: 0,
          src: o.iconPathPrefix + "/storage/icons/" + s.value.icon,
          alt: C.$t("alttext.icon_to_illustrate_the_account")
        }, null, 8, As)) : f("", !0)
      ], 2),
      h(d(Q), null, {
        default: $(({ mode: P }) => [
          i("p", {
            class: c(["is-size-4 has-ellipsis", P == "dark" ? "has-text-grey-light" : "has-text-grey"])
          }, [
            y.value && n.can_showFavorite && n.preferences.enableFavorites && s.value.is_favorite != null ? (t(), a("button", {
              key: 0,
              class: "p-0 button is-ghost favorite-icon",
              onClick: _[0] || (_[0] = z((we) => C.$emit("please-toggle-favorite", y.value), ["stop"])),
              title: C.$t("tooltip.remove_from_favorites")
            }, [
              s.value.is_favorite ? (t(), O(d(R), {
                key: 0,
                class: c(P == "dark" ? "has-text-warning-dark" : "has-text-warning-dark-invert"),
                strokeWidth: 1,
                fill: "#ffb400"
              }, null, 8, ["class"])) : (t(), O(d(R), {
                key: 1,
                class: c(P == "dark" ? "has-text-grey-dark" : "has-text-grey-light"),
                strokeWidth: 1,
                fill: P == "dark" ? "#111" : "#f5f5f5",
                title: C.$t("tooltip.set_as_favorite")
              }, null, 8, ["class", "fill", "title"]))
            ], 8, xs)) : f("", !0),
            S(" " + p(s.value.service), 1)
          ], 2),
          i("p", {
            class: c(["is-size-6 has-ellipsis", P == "dark" ? "has-text-grey" : "has-text-grey-light"])
          }, p(s.value.account), 3),
          i("p", null, [
            J.value ? (t(), a("span", Ps, [
              h(Ts, {
                isVisible: J.value,
                type: "raw"
              }, null, 8, ["isVisible"])
            ])) : (t(), a("span", {
              key: 0,
              id: "otp",
              role: "log",
              ref: "otpSpanTag",
              tabindex: "0",
              class: c(["otp is-size-1 is-clickable px-3", P == "dark" ? "has-text-white" : "has-text-grey-dark"]),
              onClick: _[1] || (_[1] = (we) => E(M.value, !0)),
              onKeyup: _[2] || (_[2] = B((we) => E(M.value, !0), ["enter"])),
              title: C.$t("tooltip.copy_to_clipboard")
            }, p(w.value), 43, zs))
          ])
        ]),
        _: 1
      }),
      D(h(yt, { ref: "dots" }, null, 512), [
        [se, Y(s.value.otp_type)]
      ]),
      D(i("p", null, p(C.$t("field.counter")) + ": " + p(s.value.counter), 513), [
        [se, Z(s.value.otp_type)]
      ]),
      n.can_showNextOtp && n.preferences.showNextOtp ? (t(), a("p", Ls, [
        L.value ? (t(), a("span", {
          key: 0,
          class: c(["is-clickable", ve.value]),
          onClick: _[3] || (_[3] = (P) => E(L.value, !0)),
          onKeyup: _[4] || (_[4] = B((P) => E(L.value, !0), ["enter"])),
          title: C.$t("tooltip.copy_next_password")
        }, p(N.value), 43, Bs)) : (t(), a("span", Is, " "))
      ])) : f("", !0),
      n.preferences.showOtpAsDot && n.preferences.revealDottedOTP ? (t(), a("p", Gs, [
        i("button", {
          type: "button",
          class: "button is-ghost has-text-grey-dark",
          onClick: _[5] || (_[5] = z((P) => u.value = !u.value, ["stop"]))
        }, [
          u.value ? (t(), O(d(de), { key: 0 })) : (t(), O(d(pe), { key: 1 }))
        ])
      ])) : f("", !0),
      X.value ? (t(), O(mt, {
        key: 2,
        period: s.value.period,
        generated_at: U.value,
        autostart: !1,
        onSteppingEnded: _[6] || (_[6] = (P) => ke()),
        onSteppingStarted: _[7] || (_[7] = (P) => re(P)),
        onSteppedUp: _[8] || (_[8] = (P) => re(P)),
        ref: "dotsController"
      }, null, 8, ["period", "generated_at"])) : f("", !0)
    ]));
  }
}, Fs = { class: "block" }, Ds = {
  key: 0,
  class: "block has-text-link"
}, Rs = {
  type: "button",
  class: "button is-link is-outlined is-rounded"
}, Ns = { class: "icon is-small" }, Ma = {
  __name: "QrContentDisplay",
  props: {
    qrContent: String,
    isCompact: {
      type: Boolean,
      default: !1
    }
  },
  setup(o) {
    const { copy: m } = Le({ legacy: !0 }), { t: r } = Ie.global, v = Be();
    function e(n) {
      var l = /^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/, y = new RegExp(l);
      return y.test(n);
    }
    function k(n) {
      let l;
      try {
        l = new URL(/^https?:\/\//i.test(n) ? n : "https://" + n);
      } catch {
        return;
      }
      l.protocol !== "http:" && l.protocol !== "https:" || window.open(l.href, "_blank", "noopener,noreferrer");
    }
    function g(n) {
      m(n), v.success({ text: r("notification.copied_to_clipboard") });
    }
    return (n, l) => (t(), a(A, null, [
      l[2] || (l[2] = i("div", { class: "too-bad" }, null, -1)),
      i("div", Fs, p(n.$t("error.data_of_qrcode_is_not_valid_URI")), 1),
      i("div", {
        class: c(["block light-or-darker", { "mb-6": !o.isCompact }])
      }, p(o.qrContent ? o.qrContent : "[" + n.$t("message.nothing") + "]"), 3),
      o.qrContent ? (t(), a("div", Ds, [
        i("button", {
          type: "button",
          class: "button is-link is-outlined is-rounded",
          onClick: l[0] || (l[0] = z((y) => g(o.qrContent), ["stop"]))
        }, p(n.$t("label.copy_to_clipboard")), 1)
      ])) : f("", !0),
      e(o.qrContent) ? (t(), a("div", {
        key: 1,
        class: "block has-text-link",
        onClick: l[1] || (l[1] = (y) => k(o.qrContent))
      }, [
        i("button", Rs, [
          i("span", null, p(n.$t("label.open_in_browser")), 1),
          i("span", Ns, [
            h(d(nt))
          ])
        ])
      ])) : f("", !0)
    ], 64));
  }
}, Us = {
  __name: "ResponsiveWidthWrapper",
  props: {
    isActive: {
      type: Boolean,
      default: !0
    },
    isCompact: {
      type: Boolean,
      default: !1
    }
  },
  setup(o) {
    return (m, r) => o.isActive ? (t(), a("div", {
      key: 0,
      class: c(["container", o.isCompact ? "pt-3" : "pt-6"])
    }, [
      T(m.$slots, "default")
    ], 2)) : T(m.$slots, "default", {}, void 0, void 0, 1);
  }
}, qs = {
  role: "search",
  class: "field"
}, Vs = { class: "control has-icons-right" }, Es = ["aria-label", "title", "placeholder"], Ks = { class: "icon is-small is-right" }, Ws = ["title"], Ta = {
  __name: "SearchBox",
  props: /* @__PURE__ */ F({
    hasNoBackground: {
      type: Boolean,
      default: !1
    },
    placeholder: String,
    isSmall: {
      type: Boolean,
      default: !1
    }
  }, {
    keyword: {},
    keywordModifiers: {}
  }),
  emits: /* @__PURE__ */ F(["cleared"], ["update:keyword"]),
  setup(o, { emit: m }) {
    const r = G(o, "keyword"), v = te("searchInput"), e = m;
    ne(() => {
      document.addEventListener("keydown", k), document.addEventListener("keypress", n);
    }), he(() => {
      document.removeEventListener("keydown", k), document.removeEventListener("keypress", n);
    });
    function k(l) {
      l.key === "f" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), v.value?.focus());
    }
    function g() {
      r.value = "", e("cleared");
    }
    function n(l) {
      l.key === "Enter" || l.code === "Space" || l.key === " " || (r.value = l.key, v.value?.setSelectionRange(1, 1), v.value?.focus(), l.preventDefault());
    }
    return (l, y) => (t(), a("div", qs, [
      i("div", Vs, [
        D(i("input", {
          "onUpdate:modelValue": y[0] || (y[0] = (b) => r.value = b),
          onKeyup: [
            y[1] || (y[1] = B(z((b) => {
              g(), b.target.blur();
            }, ["prevent"]), ["esc"])),
            y[2] || (y[2] = B(z((b) => b.target.blur(), ["prevent"]), ["enter"]))
          ],
          onKeypress: y[3] || (y[3] = z(() => {
          }, ["stop"])),
          ref: "searchInput",
          id: "txtSearch",
          type: "search",
          tabindex: "1",
          "aria-label": l.$t("label.search"),
          title: l.$t("tooltip.search"),
          placeholder: o.placeholder,
          class: c(["input is-rounded is-search", { "has-no-background": o.hasNoBackground, "is-small": o.isSmall }])
        }, null, 42, Es), [
          [Ve, r.value]
        ]),
        i("span", Ks, [
          r.value != "" ? (t(), a("button", {
            key: 0,
            type: "button",
            id: "btnClearSearch",
            tabindex: "1",
            title: l.$t("tooltip.clear_search"),
            class: "clear-selection delete",
            onClick: g
          }, null, 8, Ws)) : (t(), O(d(it), {
            key: 1,
            class: "mr-2 icon-size-1"
          }))
        ])
      ])
    ]));
  }
}, js = {
  key: 0,
  class: "stack-header"
}, Hs = { class: "stack-content" }, Qs = {
  key: 3,
  class: "stack-footer"
}, Aa = {
  __name: "StackLayout",
  props: {
    isVerticalCentered: {
      type: Boolean,
      default: !1
    },
    shouldGrow: {
      type: Boolean,
      default: !0
    },
    shouldShrinkSubheader: {
      type: Boolean,
      default: !1
    }
  },
  setup(o) {
    return (m, r) => (t(), a("div", {
      class: c(["stack is-flex is-flex-direction-column", { "is-max-height": o.shouldGrow }])
    }, [
      m.$slots.header ? (t(), a("div", js, [
        T(m.$slots, "header")
      ])) : f("", !0),
      m.$slots.subheader ? (t(), a("div", {
        key: 1,
        class: c(["stack-subheader", { "is-flex-shrink-0": o.shouldShrinkSubheader }])
      }, [
        T(m.$slots, "subheader")
      ], 2)) : f("", !0),
      m.$slots.content ? (t(), a("div", {
        key: 2,
        class: c(["stack-content-wrapper", { "is-align-content-center": o.isVerticalCentered, "is-flex-grow-1": o.shouldGrow }])
      }, [
        i("div", Hs, [
          T(m.$slots, "content")
        ])
      ], 2)) : f("", !0),
      m.$slots.footer ? (t(), a("div", Qs, [
        T(m.$slots, "footer")
      ])) : f("", !0)
    ], 2));
  }
}, Xs = { class: "options-header" }, Js = { class: "tabs is-centered is-fullwidth" }, Ys = { role: "menubar" }, Zs = ["id", "onClick"], eo = { class: "is-invisible-tablet" }, to = { class: "is-size-7-mobile" }, xa = {
  __name: "TabBar",
  props: {
    tabs: {
      type: Array
    },
    activeTab: {
      type: String,
      default: ""
    },
    isResponsive: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["tab-selected"],
  setup(o, { emit: m }) {
    const r = o, v = m;
    return (e, k) => (t(), a("div", Xs, [
      h(Us, {
        "is-active": o.isResponsive,
        "is-compact": !0
      }, {
        default: $(() => [
          i("nav", Js, [
            i("ul", Ys, [
              (t(!0), a(A, null, j(r.tabs, (g) => (t(), a("li", {
                key: g.view,
                class: c({ "is-active": g.view === r.activeTab })
              }, [
                i("a", {
                  id: g.id,
                  onClick: (n) => v("tab-selected", g.view),
                  class: "is-flex-direction-column"
                }, [
                  i("span", eo, [
                    h(d(Et), {
                      name: g.icon,
                      strokeWidth: 1
                    }, null, 8, ["name"])
                  ]),
                  i("span", to, p(e.$t(g.name)), 1)
                ], 8, Zs)
              ], 2))), 128))
            ])
          ])
        ]),
        _: 1
      }, 8, ["is-active"])
    ]));
  }
}, so = {
  key: 0,
  class: "table tfa-table is-fullwidth"
}, oo = { id: "dv" }, za = {
  __name: "TwoFAccountList",
  props: {
    useDesktopTableLayout: {
      type: Boolean,
      default: !1
    },
    isCentered: {
      type: Boolean,
      default: !1
    }
  },
  setup(o) {
    const m = o;
    return (r, v) => m.useDesktopTableLayout ? (t(), a("table", so, [
      i("tbody", oo, [
        T(r.$slots, "default")
      ])
    ])) : (t(), a("span", {
      key: 1,
      id: "dv",
      class: c(["columns is-multiline m-0", { "is-centered": o.isCentered === !0 }])
    }, [
      T(r.$slots, "default")
    ], 2));
  }
}, ao = { class: "tfa-container" }, no = {
  key: 0,
  class: "tfa-min-height is-size-4-mobile is-size-3"
}, io = { class: "tfa-checkradio" }, lo = ["id", "value", "name"], ro = ["for"], uo = {
  class: "is-block is-size-6 is-size-7-mobile",
  role: "button"
}, co = {
  key: 1,
  class: "tfa-cell tfa-checkbox"
}, po = { class: "field" }, fo = ["id", "value", "name"], ho = ["for"], vo = { class: "tfa-text has-ellipsis is-clickable" }, yo = ["src"], mo = ["src"], ko = { class: "is-block has-ellipsis is-family-primary is-size-6 is-size-7-mobile has-text-grey" }, go = ["title"], bo = ["title"], wo = ["title"], $o = {
  key: 0,
  class: "py-1"
}, _o = {
  key: 1,
  class: "py-1"
}, So = { class: "has-text-right" }, Co = ["title"], Oo = {
  key: 1,
  class: "has-nowrap pt-1",
  style: { "line-height": ".8rem" }
}, Mo = ["title"], To = ["title"], Ao = {
  key: 0,
  class: "tfa-cell tfa-edit has-text-grey"
}, xo = {
  key: 1,
  class: "tfa-cell tfa-edit has-text-grey"
}, zo = {
  key: 0,
  class: "drag-handle tfa-cell tfa-dots has-text-grey"
}, Po = {
  key: 1,
  class: "tfa-table"
}, Lo = { class: "is-narrow pr-0" }, Bo = { class: "tfa-checkradio" }, Io = ["id", "value", "name"], Go = ["for"], Fo = {
  key: 0,
  class: "is-narrow pr-0"
}, Do = { class: "button is-ghost px-0" }, Ro = ["src"], No = ["src"], Uo = ["title"], qo = { class: "has-ellipsis" }, Vo = {
  key: 0,
  class: "is-narrow"
}, Eo = { key: 1 }, Ko = {
  key: 2,
  class: "is-narrow"
}, Wo = ["title"], jo = {
  key: 0,
  class: "has-nowrap",
  style: { lineHeight: "1rem" }
}, Ho = ["title"], Qo = { key: 3 }, Xo = ["title"], Jo = {
  key: 4,
  class: "is-narrow has-text-grey is-size-7"
}, Yo = ["title"], Zo = { class: "is-narrow has-text-right" }, ea = ["title"], ta = {
  key: 1,
  class: "tfa-cell is-flex is-flex-direction-row"
}, sa = ["title"], oa = {
  key: 0,
  class: "shares-list is-size-7 pr-2"
}, aa = ["title"], na = ["title"], ia = { class: "tags tfa-cell is-flex-wrap-nowrap" }, la = { class: "is-narrow" }, ra = {
  key: 0,
  class: "tfa-cell tfa-edit"
}, ua = ["title"], ca = { class: "is-narrow" }, da = { class: "drag-handle tfa-cell tfa-dots has-text-grey" }, Pa = {
  __name: "TwoFAccountListItem",
  props: /* @__PURE__ */ F({
    useDesktopTableLayout: {
      type: Boolean,
      default: !1
    },
    isFetchingShares: {
      type: Boolean,
      default: !1
    },
    storageRootPath: {
      type: String,
      default: ""
    },
    colorScheme: {
      type: String,
      default: "dark"
    },
    inManagementMode: {
      type: Boolean,
      default: !0
    },
    enableSharing: {
      type: Boolean,
      default: !0
    },
    enableAllUsersSharingScope: {
      type: Boolean,
      default: !0
    },
    nextOtpOpacityClass: {
      type: String,
      default: "is-opacity-0"
    },
    preferences: {
      type: Object,
      default(o) {
        return {
          displayMode: "list",
          enableFavorites: !0,
          showAccountsIcons: !0,
          getOtpOnRequest: !0,
          showOtpAsDot: !1,
          revealDottedOTP: !1,
          showNextOtp: !0,
          formatPassword: !0,
          formatPasswordBy: 0.5,
          activeGroup: 0
        };
      }
    },
    account: {
      type: Object,
      default(o) {
        return {
          id: null,
          otp_type: "totp",
          service: "",
          account: "",
          period: null,
          is_favorite: !1,
          icon: "",
          is_borrowed: !1,
          borrowed_by: "",
          is_shared: !1,
          is_shared_with_all: !1,
          otp: {
            password: "",
            next_password: ""
          }
        };
      }
    }
  }, {
    selectedTwofaccountIds: {},
    selectedTwofaccountIdsModifiers: {},
    specificShares: {},
    specificSharesModifiers: {}
  }),
  emits: /* @__PURE__ */ F([
    "update:selected-twofaccount-ids",
    "show-or-copy",
    "get-and-copy-otp",
    "copy-to-clipboard",
    "toggle-is-favorite",
    "show-otp",
    "get-shares",
    "delete-account-clicked"
  ], ["update:selectedTwofaccountIds", "update:specificShares"]),
  setup(o, { emit: m }) {
    const r = G(o, "selectedTwofaccountIds"), v = G(o, "specificShares"), e = o, k = x(null), g = x(null), n = I(() => e.colorScheme == "dark" ? "is-dark" : "is-white"), l = I(() => e.colorScheme == "dark" ? "tag is-black is-opacity-4" : "tag is-light is-white"), y = m;
    function b(s) {
      v.value.length == 0 ? y("get-shares", s) : v.value = [];
    }
    return (s, u) => {
      const M = H("router-link");
      return o.useDesktopTableLayout ? (t(), a("tr", Po, [
        i("td", Lo, [
          i("span", Bo, [
            D(i("input", {
              class: c(["is-checkradio is-small", e.colorScheme == "dark" ? "is-white" : "is-info"]),
              id: "ckb_" + e.account.id,
              value: e.account.id,
              type: "checkbox",
              name: "ckb_" + e.account.id,
              "onUpdate:modelValue": u[18] || (u[18] = (w) => r.value = w)
            }, null, 10, Io), [
              [ue, r.value]
            ]),
            i("label", {
              tabindex: "0",
              class: "mr-0 pr-0",
              for: "ckb_" + e.account.id,
              onKeypress: u[19] || (u[19] = B(z((w) => s.selectAccount(o.account), ["prevent"]), ["space"]))
            }, null, 40, Go)
          ])
        ]),
        e.preferences.enableFavorites ? (t(), a("td", Fo, [
          i("button", Do, [
            e.account.is_favorite ? (t(), O(d(R), {
              key: 0,
              class: c(["is-clickable", e.colorScheme == "dark" ? "has-text-warning-dark" : "has-text-warning-dark-invert"]),
              onClick: u[20] || (u[20] = (w) => s.$emit("toggle-is-favorite", e.account.id)),
              strokeWidth: 1,
              fill: "#ffb400",
              title: s.$t("tooltip.remove_from_favorites")
            }, null, 8, ["class", "title"])) : (t(), O(d(R), {
              key: 1,
              class: c(["is-clickable", e.colorScheme == "dark" ? "has-text-grey-dark" : "has-text-grey-light"]),
              onClick: u[21] || (u[21] = (w) => s.$emit("toggle-is-favorite", e.account.id)),
              strokeWidth: 1,
              fill: o.colorScheme == "dark" ? "#111" : "#f5f5f5",
              title: s.$t("tooltip.set_as_favorite")
            }, null, 8, ["class", "fill", "title"]))
          ])
        ])) : f("", !0),
        i("td", {
          class: "is-size-4 is-narrow is-clickable",
          onClick: u[22] || (u[22] = z((w) => s.$emit("show-or-copy", o.account), ["exact"])),
          onKeyup: u[23] || (u[23] = B((w) => s.$emit("show-or-copy", o.account), ["enter"]))
        }, [
          e.account.icon && e.preferences.showAccountsIcons ? (t(), a("img", {
            key: 0,
            role: "presentation",
            class: "tfa-icon",
            src: o.storageRootPath + "/storage/icons/" + e.account.icon,
            alt: ""
          }, null, 8, Ro)) : e.account.icon == null && e.preferences.showAccountsIcons ? (t(), a("img", {
            key: 1,
            role: "presentation",
            class: "tfa-icon",
            src: o.storageRootPath + "/storage/noicon.svg",
            alt: ""
          }, null, 8, No)) : f("", !0),
          S(" " + p(e.account.service ? e.account.service : s.$t("message.no_service")), 1),
          e.account.account === s.$t("error.indecipherable") ? (t(), O(d(Se), {
            key: 2,
            class: "has-text-danger ml-2"
          })) : f("", !0),
          e.account.otp_type == "hotp" ? (t(), a("span", {
            key: 3,
            class: c(["ml-2", l.value]),
            title: s.$t("tooltip.current_counter")
          }, p(e.account.counter), 11, Uo)) : f("", !0)
        ], 32),
        i("td", {
          class: "is-family-primary is-size-6 has-text-grey is-clickable",
          onClick: u[24] || (u[24] = z((w) => s.$emit("show-or-copy", o.account), ["exact"])),
          onKeyup: u[25] || (u[25] = B((w) => s.$emit("show-or-copy", o.account), ["enter"]))
        }, [
          i("span", qo, p(e.account.account), 1)
        ], 32),
        e.preferences.getOtpOnRequest == !1 && e.preferences.showOtpAsDot && e.preferences.revealDottedOTP ? (t(), a(A, { key: 1 }, [
          e.account.otp_type.includes("totp") ? (t(), a("td", Vo, [
            k.value == e.account.id ? (t(), a("button", {
              key: 0,
              type: "button",
              class: "button p-1 is-ghost has-text-grey-dark",
              onClick: u[26] || (u[26] = z((w) => k.value = null, ["stop"]))
            }, [
              h(d(de))
            ])) : (t(), a("button", {
              key: 1,
              type: "button",
              class: "button p-1 is-ghost has-text-grey-dark",
              onClick: u[27] || (u[27] = z((w) => k.value = e.account.id, ["stop"]))
            }, [
              h(d(pe))
            ]))
          ])) : (t(), a("td", Eo))
        ], 64)) : f("", !0),
        e.preferences.getOtpOnRequest == !1 ? (t(), a("td", Ko, [
          e.account.otp != null ? (t(), a(A, { key: 0 }, [
            i("div", {
              class: "always-on-otp is-clickable has-nowrap is-size-5",
              onClick: u[28] || (u[28] = (w) => s.$emit("copy-to-clipboard", e.account.otp.password)),
              onKeyup: u[29] || (u[29] = B((w) => s.$emit("copy-to-clipboard", e.account.otp.password), ["enter"])),
              title: s.$t("tooltip.copy_to_clipboard")
            }, p(d(V)(
              e.account.otp.password,
              e.preferences.formatPassword,
              e.preferences.formatPasswordBy,
              e.preferences.showOtpAsDot,
              e.preferences.revealDottedOTP && k.value == e.account.id
            )), 41, Wo),
            e.account.otp_type.includes("totp") ? (t(), a("div", jo, [
              T(s.$slots, "dots")
            ])) : f("", !0)
          ], 64)) : (t(), a("div", {
            key: 1,
            class: c({ "mt-5": e.preferences.displayMode == "grid" })
          }, [
            i("button", {
              type: "button",
              class: c(["button tag", n.value]),
              onClick: u[30] || (u[30] = (w) => s.$emit("show-otp", o.account)),
              title: s.$t("tooltip.import_this_account")
            }, p(s.$t("label.generate")), 11, Ho)
          ], 2))
        ])) : (t(), a("td", Qo, [
          e.account.otp_type.includes("totp") ? (t(), a("button", {
            key: 0,
            type: "button",
            class: "button is-small is-rounded",
            onClick: u[31] || (u[31] = z((w) => s.$emit("get-and-copy-otp", o.account), ["stop"])),
            title: s.$t("tooltip.get_and_copy_in_a_click")
          }, p(s.$t("label.get_and_copy")), 9, Xo)) : f("", !0)
        ])),
        e.preferences.getOtpOnRequest == !1 && e.preferences.showNextOtp ? (t(), a("td", Jo, [
          e.account.otp != null ? (t(), a("span", {
            key: 0,
            class: c(["is-clickable has-nowrap", o.nextOtpOpacityClass]),
            onClick: u[32] || (u[32] = (w) => s.$emit("copy-to-clipboard", e.account.otp.next_password)),
            onKeyup: u[33] || (u[33] = B((w) => s.$emit("copy-to-clipboard", e.account.otp.next_password), ["enter"])),
            title: s.$t("tooltip.copy_next_password")
          }, p(d(V)(
            e.account.otp.next_password,
            e.preferences.formatPassword,
            e.preferences.formatPasswordBy,
            e.preferences.showOtpAsDot,
            e.preferences.revealDottedOTP && k.value == e.account.id
          )), 43, Yo)) : f("", !0)
        ])) : f("", !0),
        i("td", Zo, [
          e.enableSharing ? (t(), a(A, { key: 0 }, [
            e.account.is_borrowed ? (t(), a("span", {
              key: 0,
              title: s.$t("tooltip.this_account_is_shared_by_x_with_you", { username: e.account.borrowed_by }),
              class: c(["p-1 mr-1", l.value])
            }, " @" + p(e.account.borrowed_by), 11, ea)) : e.account.is_shared ? (t(), a("div", ta, [
              i("div", null, [
                i("span", {
                  title: s.$t("tooltip.this_account_is_shared_with_specific_users"),
                  class: c(l.value)
                }, [
                  h(d(ae), { class: "icon-size-0-75 mr-1" }),
                  S(" " + p(s.$t("label.share_with_specific_users")), 1)
                ], 10, sa),
                v.value ? (t(), a("ul", oa, [
                  (t(!0), a(A, null, j(v.value, (w) => (t(), a("li", {
                    key: w.id,
                    class: "my-1 is-block"
                  }, [
                    i("span", {
                      class: c(l.value)
                    }, p(w.name), 3)
                  ]))), 128))
                ])) : f("", !0)
              ]),
              i("div", null, [
                i("button", {
                  onClick: u[34] || (u[34] = (w) => b(o.account.id)),
                  class: c(["ml-1", l.value]),
                  title: s.$t("tooltip.share_with_new_users")
                }, [
                  e.isFetchingShares ? (t(), O(d(W), {
                    key: 0,
                    class: "spinning icon-size-0-75"
                  })) : v.value.length > 0 ? (t(), O(d(Pe), {
                    key: 1,
                    class: "icon-size-0-75"
                  })) : (t(), O(d(ut), {
                    key: 2,
                    class: "icon-size-0-75"
                  }))
                ], 10, aa)
              ])
            ])) : e.enableAllUsersSharingScope && e.account.is_shared_with_all ? (t(), a("span", {
              key: 2,
              title: s.$t("tooltip.this_account_is_shared_with_all"),
              class: c(["tag p-1 mr-1", [{ "is-black is-opacity-4": e.colorScheme == "dark" }]])
            }, [
              h(d(oe), { class: "icon-size-0-75 mr-1" }),
              S(p(s.$t("label.share_with_all")), 1)
            ], 10, na)) : f("", !0)
          ], 64)) : f("", !0)
        ]),
        i("td", null, [
          i("div", ia, [
            e.account.is_shared || e.account.is_shared_with_all ? (t(), O(M, {
              key: 0,
              to: { name: "accountSharing", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded", n.value]),
              title: s.$t("tooltip.edit_sharing")
            }, {
              default: $(() => [
                S(p(s.$t("link.manage_sharing")), 1)
              ]),
              _: 1
            }, 8, ["to", "class", "title"])) : (t(), O(M, {
              key: 1,
              to: { name: "accountSharing", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded", n.value]),
              title: s.$t("tooltip.share_this_account")
            }, {
              default: $(() => [
                S(p(s.$t("label.share")), 1)
              ]),
              _: 1
            }, 8, ["to", "class", "title"])),
            h(M, {
              id: "lnkTransferOwnership",
              to: { name: "transferOwnership", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded", n.value]),
              title: s.$t("link.transfer_ownership")
            }, {
              default: $(() => [
                S(p(s.$t("label.transfer")), 1)
              ]),
              _: 1
            }, 8, ["to", "class", "title"])
          ])
        ]),
        i("td", la, [
          !e.enableSharing || e.enableSharing && !e.account.is_borrowed ? (t(), a("div", ra, [
            h(M, {
              to: { name: "editAccount", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded mr-1", n.value]),
              title: s.$t("tooltip.edit_account")
            }, {
              default: $(() => [
                h(d(ct), { class: "icon-size-1" })
              ]),
              _: 1
            }, 8, ["to", "class", "title"]),
            h(M, {
              to: { name: "showQRcode", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded mr-1", n.value]),
              title: s.$t("tooltip.show_qrcode")
            }, {
              default: $(() => [
                h(d(Me), { class: "icon-size-1" })
              ]),
              _: 1
            }, 8, ["to", "class", "title"]),
            h(M, {
              to: { name: "otpLogs", params: { twofaccountId: e.account.id } },
              class: c(["tag is-rounded mr-1", n.value]),
              title: s.$t("link.otp_generation_log")
            }, {
              default: $(() => [
                h(d(Te), { class: "icon-size-1" })
              ]),
              _: 1
            }, 8, ["to", "class", "title"]),
            i("button", {
              onClick: u[35] || (u[35] = (w) => s.$emit("delete-account-clicked", e.account.id)),
              class: c(["tag is-rounded", n.value]),
              title: s.$t("tooltip.delete_account")
            }, [
              h(d(dt), { class: "icon-size-1" })
            ], 10, ua)
          ])) : f("", !0)
        ]),
        i("td", ca, [
          i("div", da, [
            h(d(ce))
          ])
        ])
      ])) : (t(), a("div", {
        key: 0,
        class: c([[e.preferences.displayMode === "grid" ? "tfa-grid" : "tfa-list"], "column is-narrow"])
      }, [
        i("div", ao, [
          h(q, { name: "slideCheckbox" }, {
            default: $(() => [
              e.preferences.enableFavorites && e.inManagementMode ? (t(), a("div", no, [
                i("span", io, [
                  D(i("input", {
                    class: c(["is-checkradio is-small", e.colorScheme == "dark" ? "is-white" : "is-info"]),
                    id: "ckb_" + e.account.id,
                    value: e.account.id,
                    type: "checkbox",
                    name: "ckb_" + e.account.id,
                    "onUpdate:modelValue": u[0] || (u[0] = (w) => r.value = w)
                  }, null, 10, lo), [
                    [ue, r.value]
                  ]),
                  i("label", {
                    tabindex: "0",
                    class: "",
                    for: "ckb_" + e.account.id,
                    onKeypress: u[1] || (u[1] = B(z((w) => s.selectAccount(o.account), ["prevent"]), ["space"]))
                  }, null, 40, ro)
                ]),
                i("span", uo, [
                  e.account.is_favorite ? (t(), O(d(R), {
                    key: 0,
                    class: c(["is-clickable", e.colorScheme == "dark" ? "has-text-warning-dark" : "has-text-warning-dark-invert"]),
                    onClick: u[2] || (u[2] = (w) => s.$emit("toggle-is-favorite", e.account.id)),
                    strokeWidth: 1,
                    fill: "#ffb400",
                    title: s.$t("tooltip.remove_from_favorites")
                  }, null, 8, ["class", "title"])) : (t(), O(d(R), {
                    key: 1,
                    class: c(["is-clickable", e.colorScheme == "dark" ? "has-text-grey-dark" : "has-text-grey-light"]),
                    onClick: u[3] || (u[3] = (w) => s.$emit("toggle-is-favorite", e.account.id)),
                    strokeWidth: 1,
                    fill: o.colorScheme == "dark" ? "#111" : "#f5f5f5",
                    title: s.$t("tooltip.set_as_favorite")
                  }, null, 8, ["class", "fill", "title"]))
                ])
              ])) : e.inManagementMode ? (t(), a("div", co, [
                i("div", po, [
                  D(i("input", {
                    class: c(["is-checkradio is-small", e.colorScheme == "dark" ? "is-white" : "is-info"]),
                    id: "ckb_" + e.account.id,
                    value: e.account.id,
                    type: "checkbox",
                    name: "ckb_" + e.account.id,
                    "onUpdate:modelValue": u[4] || (u[4] = (w) => r.value = w)
                  }, null, 10, fo), [
                    [ue, r.value]
                  ]),
                  i("label", {
                    tabindex: "0",
                    for: "ckb_" + e.account.id,
                    onKeypress: u[5] || (u[5] = B(z((w) => s.selectAccount(o.account), ["prevent"]), ["space"]))
                  }, null, 40, ho)
                ])
              ])) : f("", !0)
            ]),
            _: 1
          }),
          i("div", {
            tabindex: "0",
            class: "tfa-cell tfa-content is-size-3 is-size-4-mobile",
            onClick: [
              u[6] || (u[6] = z((w) => s.$emit("show-or-copy", o.account), ["exact"])),
              u[8] || (u[8] = z((w) => s.$emit("get-and-copy-otp", o.account), ["ctrl"]))
            ],
            onKeyup: u[7] || (u[7] = B((w) => s.$emit("show-or-copy", o.account), ["enter"])),
            role: "button"
          }, [
            i("div", vo, [
              e.account.icon && e.preferences.showAccountsIcons ? (t(), a("img", {
                key: 0,
                role: "presentation",
                class: "tfa-icon",
                src: o.storageRootPath + "/storage/icons/" + e.account.icon,
                alt: ""
              }, null, 8, yo)) : e.account.icon == null && e.preferences.showAccountsIcons ? (t(), a("img", {
                key: 1,
                role: "presentation",
                class: "tfa-icon",
                src: o.storageRootPath + "/storage/noicon.svg",
                alt: ""
              }, null, 8, mo)) : f("", !0),
              S(" " + p(e.account.service ? e.account.service : s.$t("message.no_service")), 1),
              e.account.account === s.$t("error.indecipherable") ? (t(), O(d(Se), {
                key: 2,
                class: "has-text-danger ml-2"
              })) : f("", !0),
              i("span", ko, [
                e.enableSharing && e.account.is_borrowed ? (t(), a("span", {
                  key: 0,
                  title: s.$t("tooltip.this_account_is_shared_by_x_with_you", { username: e.account.borrowed_by }),
                  class: c(["p-1 mr-1", l.value])
                }, " @" + p(e.inManagementMode ? e.account.borrowed_by : ""), 11, go)) : e.enableSharing && e.account.is_shared ? (t(), a("span", {
                  key: 1,
                  title: s.$t("tooltip.this_account_is_shared_with_specific_users"),
                  class: c(["p-1 mr-1", l.value])
                }, [
                  h(d(ae), { class: "icon-size-0-75" })
                ], 10, bo)) : e.enableSharing && e.enableAllUsersSharingScope && e.account.is_shared_with_all ? (t(), a("span", {
                  key: 2,
                  title: s.$t("tooltip.this_account_is_shared_with_all"),
                  class: c(["p-1 mr-1", l.value])
                }, [
                  h(d(oe), { class: "icon-size-0-75" })
                ], 10, wo)) : f("", !0),
                S(" " + p(e.account.account), 1)
              ])
            ])
          ], 32),
          e.enableSharing && e.preferences.getOtpOnRequest == !1 && !e.inManagementMode && g.value === e.account.id ? (t(), O(q, {
            key: 0,
            name: "popLater"
          }, {
            default: $(() => [
              e.inManagementMode ? f("", !0) : (t(), a("div", {
                key: 0,
                class: c(["has-text-grey action-container", { "mt-3": e.preferences.displayMode == "grid" }])
              }, [
                e.account.is_shared || e.account.is_shared_with_all ? (t(), a("div", $o, [
                  e.account.is_shared ? (t(), O(M, {
                    key: 0,
                    to: { name: "shareAccount", params: { twofaccountId: e.account.id } },
                    class: c(["tag is-rounded mr-1", n.value]),
                    title: s.$t("tooltip.share_with_new_users")
                  }, {
                    default: $(() => [
                      h(d(Ce), { class: "icon-size-1" })
                    ]),
                    _: 1
                  }, 8, ["to", "class", "title"])) : f("", !0),
                  h(M, {
                    to: { name: "accountSharing", params: { twofaccountId: e.account.id } },
                    class: c(["tag is-rounded", n.value]),
                    title: s.$t("tooltip.edit_sharing")
                  }, {
                    default: $(() => [
                      h(d(Oe), { class: "icon-size-1" })
                    ]),
                    _: 1
                  }, 8, ["to", "class", "title"])
                ])) : (t(), a("div", _o, [
                  h(M, {
                    to: { name: "accountSharing", params: { twofaccountId: e.account.id } },
                    class: c(["tag is-rounded mr-1", n.value]),
                    title: s.$t("tooltip.share_this_account")
                  }, {
                    default: $(() => [
                      S(p(s.$t("label.share")), 1)
                    ]),
                    _: 1
                  }, 8, ["to", "class", "title"])
                ])),
                i("div", null, [
                  h(M, {
                    id: "lnkTransferOwnership",
                    to: { name: "transferOwnership", params: { twofaccountId: e.account.id } },
                    class: c(["tag is-rounded", n.value]),
                    title: s.$t("link.transfer_ownership")
                  }, {
                    default: $(() => [
                      S(p(s.$t("label.transfer_ownership")), 1)
                    ]),
                    _: 1
                  }, 8, ["to", "class", "title"])
                ])
              ], 2))
            ]),
            _: 1
          })) : (t(), a(A, { key: 1 }, [
            e.account.otp_type.includes("totp") && e.preferences.showOtpAsDot && e.preferences.revealDottedOTP ? (t(), O(q, {
              key: 0,
              name: "popLater",
              persisted: ""
            }, {
              default: $(() => [
                D(i("div", So, [
                  k.value == e.account.id ? (t(), a("button", {
                    key: 0,
                    type: "button",
                    class: "pr-0 button is-ghost has-text-grey-dark",
                    onClick: u[9] || (u[9] = z((w) => k.value = null, ["stop"]))
                  }, [
                    h(d(de))
                  ])) : (t(), a("button", {
                    key: 1,
                    type: "button",
                    class: "pr-0 button is-ghost has-text-grey-dark",
                    onClick: u[10] || (u[10] = z((w) => k.value = e.account.id, ["stop"]))
                  }, [
                    h(d(pe))
                  ]))
                ], 512), [
                  [se, e.preferences.getOtpOnRequest == !1 && !e.inManagementMode]
                ])
              ]),
              _: 1
            })) : f("", !0),
            h(q, {
              name: "popLater",
              persisted: ""
            }, {
              default: $(() => [
                D(i("div", {
                  class: c({ "has-text-right": e.preferences.displayMode == "list" })
                }, [
                  e.account.otp != null ? (t(), a(A, { key: 0 }, [
                    i("div", {
                      class: c(["always-on-otp is-clickable has-nowrap has-text-grey is-size-5", { "mt-4": e.preferences.displayMode == "grid", "ml-4": e.preferences.displayMode != "grid", "pt-2": e.preferences.showNextOtp }]),
                      onClick: u[11] || (u[11] = (w) => s.$emit("copy-to-clipboard", e.account.otp.password)),
                      onKeyup: u[12] || (u[12] = B((w) => s.$emit("copy-to-clipboard", e.account.otp.password), ["enter"])),
                      style: _e({ lineHeight: e.preferences.showNextOtp ? "1rem" : "inherit" }),
                      title: s.$t("tooltip.copy_to_clipboard")
                    }, p(d(V)(
                      e.account.otp.password,
                      e.preferences.formatPassword,
                      e.preferences.formatPasswordBy,
                      e.preferences.showOtpAsDot,
                      e.preferences.revealDottedOTP && k.value == e.account.id
                    )), 47, Co),
                    e.account.otp_type.includes("totp") ? (t(), a("div", {
                      key: 0,
                      class: "has-nowrap",
                      style: _e({ lineHeight: e.preferences.showNextOtp ? "1rem" : "inherit" })
                    }, [
                      T(s.$slots, "dots")
                    ], 4)) : f("", !0),
                    e.preferences.showNextOtp ? (t(), a("div", Oo, [
                      i("span", {
                        class: c(["always-on-otp is-clickable has-nowrap has-text-grey is-size-7", o.nextOtpOpacityClass]),
                        onClick: u[13] || (u[13] = (w) => s.$emit("copy-to-clipboard", e.account.otp.next_password)),
                        onKeyup: u[14] || (u[14] = B((w) => s.$emit("copy-to-clipboard", e.account.otp.next_password), ["enter"])),
                        title: s.$t("tooltip.copy_next_password")
                      }, p(d(V)(
                        e.account.otp.next_password,
                        e.preferences.formatPassword,
                        e.preferences.formatPasswordBy,
                        e.preferences.showOtpAsDot,
                        e.preferences.revealDottedOTP && k.value == e.account.id
                      )), 43, Mo)
                    ])) : f("", !0)
                  ], 64)) : (t(), a("div", {
                    key: 1,
                    class: c({ "mt-5": e.preferences.displayMode == "grid" })
                  }, [
                    i("button", {
                      type: "button",
                      class: c(["button tag", n.value]),
                      onClick: u[15] || (u[15] = (w) => s.$emit("show-otp", o.account)),
                      title: s.$t("tooltip.import_this_account")
                    }, p(s.$t("label.generate")), 11, To)
                  ], 2))
                ], 2), [
                  [se, e.preferences.getOtpOnRequest == !1 && !e.inManagementMode]
                ])
              ]),
              _: 3
            })
          ], 64)),
          h(q, { name: "fadeInOut" }, {
            default: $(() => [
              e.inManagementMode && e.enableSharing && e.preferences.activeGroup == -2 ? (t(), a("div", Ao, [
                e.account.is_shared ? (t(), O(M, {
                  key: 0,
                  to: { name: "shareAccount", params: { twofaccountId: e.account.id } },
                  class: c(["tag is-rounded mr-1", n.value]),
                  title: s.$t("tooltip.share_with_new_users")
                }, {
                  default: $(() => [
                    h(d(Ce), { class: "icon-size-1" })
                  ]),
                  _: 1
                }, 8, ["to", "class", "title"])) : f("", !0),
                h(M, {
                  to: { name: "accountSharing", params: { twofaccountId: e.account.id } },
                  class: c(["tag is-rounded", n.value]),
                  title: s.$t("tooltip.edit_sharing")
                }, {
                  default: $(() => [
                    h(d(Oe), { class: "icon-size-1" })
                  ]),
                  _: 1
                }, 8, ["to", "class", "title"])
              ])) : e.inManagementMode && !e.account.is_borrowed ? (t(), a("div", xo, [
                h(M, {
                  to: { name: "editAccount", params: { twofaccountId: e.account.id } },
                  class: c(["tag is-rounded mr-1", n.value])
                }, {
                  default: $(() => [
                    S(p(s.$t("link.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["to", "class"]),
                h(M, {
                  to: { name: "showQRcode", params: { twofaccountId: e.account.id } },
                  class: c(["tag is-rounded mr-1", n.value]),
                  title: s.$t("tooltip.show_qrcode")
                }, {
                  default: $(() => [
                    h(d(Me), { class: "icon-size-1" })
                  ]),
                  _: 1
                }, 8, ["to", "class", "title"]),
                h(M, {
                  to: { name: "otpLogs", params: { twofaccountId: e.account.id } },
                  class: c(["tag is-rounded", n.value]),
                  title: s.$t("link.otp_generation_log")
                }, {
                  default: $(() => [
                    h(d(Te), { class: "icon-size-1" })
                  ]),
                  _: 1
                }, 8, ["to", "class", "title"])
              ])) : f("", !0)
            ]),
            _: 1
          }),
          h(q, { name: "fadeInOut" }, {
            default: $(() => [
              e.inManagementMode ? (t(), a("div", zo, [
                h(d(ce))
              ])) : f("", !0)
            ]),
            _: 1
          }),
          h(q, { name: "popLater" }, {
            default: $(() => [
              e.enableSharing && e.preferences.getOtpOnRequest == !1 && !e.inManagementMode && !e.account.is_borrowed ? (t(), a("div", {
                key: 0,
                class: c(["tfa-cell has-text-grey-dark is-clickable", e.preferences.displayMode == "grid" ? "mt-4" : "ml-4"]),
                style: { "min-width": "20px" }
              }, [
                g.value == null || g.value != e.account.id ? (t(), a("button", {
                  key: 0,
                  onClick: u[16] || (u[16] = (w) => g.value = e.account.id),
                  class: c(["button is-ghost p-0 has-text-grey-dark", e.colorScheme == "dark" ? "has-text-grey-dark" : "has-text-grey-light"])
                }, [
                  h(d(lt))
                ], 2)) : f("", !0),
                g.value == e.account.id ? (t(), a("button", {
                  key: 1,
                  onClick: u[17] || (u[17] = (w) => g.value = null),
                  class: c(["button is-ghost p-0", e.colorScheme == "dark" ? "has-text-grey-dark" : "has-text-grey-light"])
                }, [
                  h(d(rt))
                ], 2)) : f("", !0)
              ], 2)) : f("", !0)
            ]),
            _: 1
          })
        ])
      ], 2));
    };
  }
}, pa = {
  key: 1,
  class: "main"
}, La = {
  __name: "VueFooter",
  setup(o) {
    const m = ee("2fauth", {
      context: "webapp",
      version: "x.y.z",
      config: {
        proxyAuth: !1,
        proxyLogoutUrl: null
      }
    }), r = x(!1);
    return (v, e) => (t(), a(A, null, [
      r.value == !0 ? (t(), a("div", {
        key: 0,
        onClick: e[0] || (e[0] = (k) => r.value = !1),
        class: "footer-overlay"
      })) : f("", !0),
      d(m).context == "webext" ? (t(), a("footer", pa, [
        h(fe, null, {
          default: $(() => [
            T(v.$slots, "default")
          ]),
          submenu: $(() => [
            T(v.$slots, "submenu")
          ]),
          subpart: $(() => [
            T(v.$slots, "subpart")
          ]),
          _: 3
        })
      ])) : d(m).context == "webapp" ? (t(), a("footer", {
        key: 2,
        class: c(["main", { menu: r.value }])
      }, [
        h(fe, {
          "show-menu": r.value,
          "onUpdate:showMenu": e[1] || (e[1] = (k) => r.value = k)
        }, {
          default: $(() => [
            T(v.$slots, "default")
          ]),
          submenu: $(() => [
            T(v.$slots, "submenu")
          ]),
          subpart: $(() => [
            T(v.$slots, "subpart")
          ]),
          _: 3
        }, 8, ["show-menu"])
      ], 2)) : f("", !0)
    ], 64));
  }
};
export {
  yt as Dots,
  mt as DotsController,
  ba as FormWrapper,
  wa as GroupCallToSwitch,
  $a as GroupChips,
  _a as GroupSwitch,
  Sa as Kicker,
  Et as LucideGenericIcon,
  Ca as Modal,
  Oa as OtpDisplay,
  Ma as QrContentDisplay,
  Us as ResponsiveWidthWrapper,
  Ta as SearchBox,
  Ts as Spinner,
  Aa as StackLayout,
  xa as TabBar,
  za as TwoFAccountList,
  Pa as TwoFAccountListItem,
  La as VueFooter,
  fe as VueFooterContent,
  Be as useNotify,
  V as useVisiblePassword
};
