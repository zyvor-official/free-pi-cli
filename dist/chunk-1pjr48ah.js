#!/usr/bin/env node
import {
  CLI_VERSION
} from "./chunk-dg2fw67h.js";

// src/self-update.ts
import { homedir as homedir2 } from "node:os";
import { spawn as nodeSpawn } from "node:child_process";
import { mkdirSync, readFileSync, realpathSync as realpathSync2, rmSync, writeFileSync } from "node:fs";
import { join as join2, posix as posix2, win32 as win322 } from "node:path";

// node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string2 = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number2 = /^-?\d+(?:\.\d+)?$/;
var boolean2 = /^(?:true|false)$/i;
var _null2 = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string2(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number2;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean2;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null2;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazy(inst._zod, "propValues", () => {
    const propValues = {};
    for (const option of def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
      for (const [k, v] of Object.entries(pv)) {
        if (!propValues[k])
          propValues[k] = new Set;
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    return propValues;
  });
  const disc = cached(() => {
    const opts = def.options;
    const map = new Map;
    for (const o of opts) {
      const values = o._zod.propValues?.[def.discriminator];
      if (!values || values.size === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(o)}"`);
      for (const v of values) {
        if (map.has(v)) {
          throw new Error(`Duplicate discriminator value "${String(v)}"`);
        }
        map.set(v, o);
      }
    }
    return map;
  });
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const opt = disc.value.get(input?.[def.discriminator]);
    if (opt) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number2.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null3(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process2(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process2(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process2(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process2(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process2(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process2(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process2(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process2(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null(params) {
  return _null3(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// src/vendor/shared/signup-src.ts
var SIGNUP_SRC_MAX = 64;
var SIGNUP_SRC_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
function parseSignupSrc(raw) {
  if (typeof raw !== "string")
    return;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > SIGNUP_SRC_MAX)
    return;
  return SIGNUP_SRC_PATTERN.test(trimmed) ? trimmed : undefined;
}
var ASKED_SIGNUP_SRCS = ["asked-youtube", "asked-search", "asked-x", "asked-reddit", "asked-friend", "asked-other"];
// src/vendor/shared/referral-code.ts
var REFERRAL_CODE_MAX = 32;
var REFERRAL_CODE_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{3,31}$/;
function parseReferralCode(raw) {
  if (typeof raw !== "string")
    return;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > REFERRAL_CODE_MAX)
    return;
  return REFERRAL_CODE_PATTERN.test(trimmed) ? trimmed.toLowerCase() : undefined;
}

// src/vendor/shared/api.ts
var ChatMessageSchema = object({
  role: string(),
  content: unknown().optional()
}).passthrough();
var ChatCompletionRequestSchema = object({
  model: string().optional(),
  messages: array(ChatMessageSchema).min(1),
  stream: boolean().optional(),
  max_tokens: number().optional(),
  temperature: number().optional(),
  tools: array(unknown()).optional()
}).passthrough();
var GithubDeviceRequestSchema = object({
  poll_secret: literal(true).optional()
});
var GithubDeviceResponseSchema = object({
  session_id: string(),
  user_code: string(),
  verification_uri: string(),
  interval: number(),
  expires_in: number().optional(),
  verification_uri_complete: string().optional(),
  poll_secret: string().optional()
});
var DeviceReportShape = { timezone: unknown().optional(), locale: unknown().optional() };
var AuthTokenRequestSchema = object({
  session_id: string().uuid(),
  poll_secret: string().optional(),
  ...DeviceReportShape
});
var AuthTokenPendingSchema = object({
  status: literal("pending"),
  retry_after: number().optional(),
  opened: boolean().optional()
});
var AuthTokenIssuedSchema = object({
  token: string(),
  guest_bonus_credits_granted: number().int().optional()
});
var AuthTokenConsentRequiredSchema = object({
  code: literal("consent_required"),
  message: string()
});
var AuthTokenResponseSchema = union([
  AuthTokenPendingSchema,
  AuthTokenIssuedSchema,
  AuthTokenConsentRequiredSchema
]);
var AuthConsentRequestSchema = object({
  session_id: string().uuid(),
  consent_version: string().min(1).max(32),
  signup_src: string().optional(),
  referral_code: string().optional()
});
var AuthConsentResponseSchema = object({ ok: literal(true) });
var MeConsentResponseSchema = object({ ok: literal(true) });
var ConnectStartRequestSchema = object({
  consent_version: string().min(1).max(32),
  signup_src: string().optional(),
  referral_code: string().optional(),
  client: object({ os: string().max(64).optional(), cli_version: string().max(64).optional() }).optional()
});
var SigninExperimentsSchema = object({
  signin_copy: _enum(["control", "steps"]).optional(),
  signin_nudge: _enum(["control", "help"]).optional()
});
var ConnectStartResponseSchema = object({
  session_id: string().uuid(),
  poll_secret: string(),
  token: string(),
  confirm_code: string(),
  connect_url: string(),
  expires_in: number(),
  interval: number(),
  experiments: SigninExperimentsSchema.optional()
});
var GuestStartRequestSchema = object({
  consent_version: string().min(1).max(32),
  signup_src: string().optional(),
  referral_code: string().optional(),
  client: object({ os: string().max(64).optional(), cli_version: string().max(64).optional() }).optional(),
  ...DeviceReportShape
});
var ExperimentVariantSchema = _enum(["control", "treatment"]);
var ExperimentAssignmentSchema = object({
  guest_handoff: ExperimentVariantSchema.optional(),
  first_task: ExperimentVariantSchema.optional()
});
var GuestStartResponseSchema = object({
  token: string(),
  guest: literal(true),
  allowance_usd: string(),
  remaining_usd: string(),
  experiments: ExperimentAssignmentSchema.optional(),
  claim_code: string().optional(),
  github_bonus_credits: number().int().optional()
});
var GuestUnavailableResponseSchema = object({
  code: literal("guest_unavailable"),
  message: string(),
  reason: _enum(["disabled", "global_budget", "ip_sessions", "ip_allowance"])
});
var FunnelEventNameSchema = _enum([
  "device_code_shown",
  "browser_opened",
  "device_code_reminted",
  "device_code_expired",
  "device_poll_slow_down",
  "browser_open_failed",
  "nudge_shown",
  "device_key_pressed",
  "signin_exited"
]);
var FunnelEventRequestSchema = object({
  event: FunnelEventNameSchema,
  session_id: string().uuid().optional()
});
var ReturnBonusTelemetrySchema = object({
  type: _enum(["card_shown", "credits_back"])
});
var ExperimentExposureSchema = object({
  experiment: _enum([
    "resume_on_launch",
    "retain.first_task",
    "first_session_starter",
    "update_resume_on_426",
    "switch_in",
    "no_serving_recovery",
    "auto_compact_on_prompt_cap"
  ]),
  event: _enum([
    "offer_shown",
    "offer_accepted",
    "offer_declined",
    "starter_shown",
    "starter_picked",
    "upgrade_required_prompt",
    "upgrade_required_accepted",
    "relaunch_attempted",
    "relaunch_fallback",
    "session_resumed",
    "relaunch_abort",
    "relaunch_error",
    "relaunch_crash",
    "retry_succeeded",
    "paid_model_auto_switch",
    "prompt_cap_hit",
    "overflow_hit",
    "compact_attempted",
    "compact_succeeded",
    "compact_failed",
    "retry_attempted",
    "retry_failed",
    "skipped"
  ]),
  reason: _enum(["auto_update_off", "npm_unhealthy", "loop_guard", "non_tty", "spawn_error", "already_used", "compact_in_progress", "no_user_text", "extension_input"]).optional(),
  trigger: _enum(["prompt_cap", "overflow"]).optional(),
  latency_ms: number().int().nonnegative().max(600000).optional()
});
var YearRecapStatsSchema = object({
  active_days: number().int(),
  sessions: number().int(),
  longest_streak: number().int(),
  favorite_model: string().nullable(),
  tokens: number().int()
});
var YearRecapCardSchema = object({
  title: string(),
  lines: array(string()),
  share_text: string(),
  share_url: string(),
  dismiss_hint: string()
});
var YearRecapResponseSchema = object({
  show: boolean(),
  variant: ExperimentVariantSchema.optional(),
  card: YearRecapCardSchema.optional(),
  stats: YearRecapStatsSchema.optional()
});
var YearRecapEventRequestSchema = object({
  event: _enum(["shown", "dismissed", "quit", "launch"]),
  session_id: string().min(1).max(128).optional()
});
var YearRecapEventResponseSchema = object({ ok: literal(true) });
var ReturnBonusSurfaceSchema = object({
  show_card: boolean(),
  credits_back: boolean(),
  day2_granted: boolean(),
  day7_granted: boolean()
});
var StreakSurfaceSchema = object({
  days: number().int(),
  next_milestone_day: number().int().nullable(),
  next_reward_credits: number().int().nullable(),
  eligible: boolean(),
  message: string().optional(),
  badge: string().optional(),
  next_badge: string().optional(),
  status_label: string().optional()
});
var AccountTierSchema = _enum(["new", "young", "established"]);
var UsageLaneSchema = _enum(["standard", "fallback", "wait"]);
var EarnRewardSurfaceSchema = object({
  label: string(),
  model_id: string(),
  model_name: string(),
  ends_at: string().optional(),
  expires_at: string(),
  remaining_micros: string(),
  tokens_about: number().optional()
});
var SlowTierSurfaceSchema = object({ until: string(), line: string() });
var SubscriptionSurfaceSchema = object({
  plan_id: _enum(["verified", "mini", "pro", "max", "api"]),
  plan_name: string(),
  source: _enum(["stripe_sub", "prepaid_pass", "admin_comp"]),
  period_end: string(),
  cancel_at_period_end: boolean(),
  has_portal: boolean(),
  ad_free: boolean().optional()
});
var MeResponseSchema = object({
  user_id: string(),
  handle: string(),
  email: string().nullable().optional(),
  remaining_usd_today: number(),
  cap_usd_today: number(),
  tier: AccountTierSchema,
  credit_usd: number(),
  consent_version: string().nullable().optional(),
  owner_unlimited: boolean().optional(),
  notice: string().optional(),
  buy_url: string().optional(),
  allowance_credits: number().optional(),
  remaining_credits_today: number().optional(),
  refill_at: string().optional(),
  lane: UsageLaneSchema.optional(),
  bonus_credits: number().optional(),
  model_credits: array(object({ model_id: string(), model_name: string(), credits: number(), expires_at: string().nullable() })).optional(),
  bonus_wallet_credits: number().optional(),
  premium_credits: number().optional(),
  premium_bought_credits: number().optional(),
  premium_gifted_credits: number().optional(),
  premium_expiring_credits: number().optional(),
  regular_wallet_credits: number().optional(),
  premium_expires_at: string().optional(),
  credit_tiers: boolean().optional(),
  premium_get_line: string().optional(),
  use_bonus: string().optional(),
  guest: boolean().optional(),
  guest_prompt_login: boolean().optional(),
  guest_requests_remaining: number().int().optional(),
  guest_near_wall: boolean().optional(),
  experiments: ExperimentAssignmentSchema.optional(),
  return_bonus: ReturnBonusSurfaceSchema.optional(),
  streak: StreakSurfaceSchema.optional(),
  visible_allowance: boolean().optional(),
  choice_prompts_arm: _enum(["control", "treatment"]).optional(),
  earn_reward: EarnRewardSurfaceSchema.nullable().optional(),
  active_perks: array(object({ kind: string(), models: array(string()), ends_at: string() })).optional(),
  slow_tier: SlowTierSurfaceSchema.optional(),
  subscription: SubscriptionSurfaceSchema.optional()
});
var MeStatsResponseSchema = object({
  model_credits: array(object({ model_id: string(), model_name: string(), credits: number(), expires_at: string().nullable() })).optional(),
  user_id: string(),
  handle: string(),
  email: string().nullable().optional(),
  github_provider_id: string().nullable().optional(),
  tier: AccountTierSchema,
  cap_usd_today: number(),
  spent_usd_today: number(),
  remaining_usd_today: number(),
  credit_usd: number(),
  credit_credits: number(),
  buy_url: string().optional(),
  allowance_credits: number(),
  remaining_credits_today: number(),
  refill_at: string(),
  lane: UsageLaneSchema,
  bonus_credits: number(),
  bonus_wallet_credits: number().optional(),
  premium_credits: number().optional(),
  premium_bought_credits: number().optional(),
  premium_gifted_credits: number().optional(),
  premium_expiring_credits: number().optional(),
  regular_wallet_credits: number().optional(),
  premium_expires_at: string().optional(),
  credit_tiers: boolean().optional(),
  premium_get_line: string().optional(),
  use_bonus: string().optional(),
  slow_tier: SlowTierSurfaceSchema.optional(),
  request_count_today: number(),
  prompt_tokens_today: number(),
  completion_tokens_today: number(),
  lifetime: object({
    spent_usd: number(),
    prompt_tokens: number(),
    completion_tokens: number(),
    request_count: number()
  }),
  guest: boolean().optional(),
  guest_prompt_login: boolean().optional(),
  guest_requests_remaining: number().int().optional(),
  guest_near_wall: boolean().optional(),
  experiments: ExperimentAssignmentSchema.optional(),
  return_bonus: ReturnBonusSurfaceSchema.optional(),
  streak: StreakSurfaceSchema.optional(),
  subscription: SubscriptionSurfaceSchema.optional()
});
var AdSlotSchema = _enum(["banner", "inline"]);
var AdCreativeSchema = object({
  headline: string(),
  body: string(),
  cta: string(),
  accent: string()
});
var AdNextCreativeSchema = AdCreativeSchema.extend({
  icon_url: string().optional(),
  image_url: string().optional(),
  brand_name: string().optional()
});
var AdNextQuerySchema = object({
  slot: AdSlotSchema,
  own_only: _enum(["1"]).optional()
});
var AdNextResponseSchema = object({
  ad_id: string(),
  click_token: string(),
  creative: AdNextCreativeSchema,
  click_url: string(),
  source: _enum(["gravity", "own"]).optional(),
  imp_url: string().optional()
});
var GRAVITY_CONTEXT_HEADER = "x-gravity-context";
var AD_TOKEN_HEADER = "x-freepi-ad-token";
var GRAVITY_CONTEXT_MAX_BYTES = 8192;
var AD_CONTEXT_HEADER = "x-ad-context";
var AD_CONTEXT_MAX_CHARS = 1000;
var AD_CONTEXT_OPT_OUT = "none";
var AdImpressionRequestSchema = object({
  ad_id: string(),
  click_token: string(),
  imp_fired: boolean().optional(),
  clicked: boolean().optional()
});
var AdImpressionResponseSchema = object({ ok: literal(true) });
var COST_ARMS = ["control", "compact100", "efficiency"];
var ClientVersionResponseSchema = object({
  min: string(),
  latest: string(),
  model: string().optional(),
  default_model: string().optional(),
  notice: string().optional(),
  models: array(object({
    id: string(),
    name: string(),
    section: string().optional(),
    tier: _enum(["regular", "premium"]).optional(),
    input_credits_per_mtok: number().int().nonnegative().optional(),
    output_credits_per_mtok: number().int().nonnegative().optional(),
    display_name: string().optional(),
    free: boolean().optional(),
    access: _enum(["free_unlimited", "free", "premium_only"]).optional(),
    promo_until: string().optional(),
    promo_then: _enum(["free_unlimited", "free", "premium_only"]).optional(),
    maker: string().optional(),
    intelligence: number().optional(),
    usage_x: string().nullable().optional(),
    note: string().nullable().optional(),
    unavailable: boolean().optional(),
    healthy: boolean().optional(),
    vision: boolean().optional(),
    checkpoint: string().optional(),
    stats_id: string().optional(),
    max_output_tokens: number().int().positive().optional(),
    context_window: number().int().positive().optional(),
    prompt_cache: object({
      supported: boolean(),
      short: number().int().positive().optional(),
      long: number().int().positive().optional(),
      supports_long_retention: boolean().optional(),
      refreshes_on_hit: boolean().nullable().optional()
    }).optional(),
    timp_enclave_url: string().optional(),
    timp_expected_mrtd: array(string()).optional(),
    timp_expected_rtmr3: array(string()).optional(),
    timp_stream_supported: boolean().optional()
  })).optional(),
  fusion: object({ planner: string(), executor: string() }).optional(),
  experiments: record(string(), object({ variant: _enum(["control", "treatment"]), recent_hours: number().optional() }).passthrough()).optional(),
  cost_experiment: object({ arm: _enum(COST_ARMS) }).optional(),
  min_desktop_version: string().optional(),
  latest_desktop_version: string().optional(),
  min_web_version: string().optional(),
  latest_web_version: string().optional(),
  min_dsh_plugin_version: string().optional(),
  latest_dsh_plugin_version: string().optional(),
  desktop_download_url: string().optional(),
  whats_new: array(object({ version: string(), highlights: array(string()) })).optional()
});
var SessionResetResponseSchema = object({
  released: boolean()
});
var BugReportRequestSchema = object({
  description: string().trim().min(1).max(4000),
  session_id: string().max(128).optional(),
  cli_version: string().max(32).optional(),
  model: string().max(128).optional(),
  client: _enum(["cli", "desktop"]).optional()
});
var BugReportResponseSchema = object({ id: string() });
var MeReferralResponseSchema = object({
  code: string(),
  share_url: string(),
  share_line: string(),
  leaderboard_opt_in: boolean()
});
var ReferralOptInResponseSchema = object({ ok: literal(true), opt_in: boolean() });
var ReferralStatusResponseSchema = object({
  signups: number(),
  qualified: number(),
  active_bonuses: number(),
  active_bonus_credits_per_day: number(),
  latest_bonus_ends_at: string().nullable(),
  own_bonus: object({ credits_per_day: number(), ends_at: string() }).nullable()
});
var ReferralLeaderboardResponseSchema = object({
  entries: array(object({ rank: number(), qualified_count: number(), handle: string().nullable() }))
});
var HealthResponseSchema = object({ ok: literal(true), sha: string() });
var HealthDeepResponseSchema = object({
  ok: boolean(),
  db: _enum(["ok", "timeout", "error"]),
  sha: string(),
  last_db_ok_at: string().nullable()
});
var RedeemResponseSchema = object({
  ok: literal(true),
  credits_added: number().int(),
  message: string().optional(),
  balance: number().int()
});
var LoginFunnelResponseSchema = union([
  object({ attempt_id: string() }),
  object({ ok: literal(true) })
]);
var TelemetryOkResponseSchema = object({ ok: literal(true) });
var BlogPostsResponseSchema = object({
  posts: array(object({
    slug: string(),
    title: string(),
    category: string(),
    description: string().nullable(),
    author: string().nullable(),
    published: string(),
    revised: string().nullable(),
    updated_at: string(),
    body: string()
  }))
});
var ToolWebSearchResponseSchema = object({
  results: array(object({
    title: string(),
    url: string(),
    published_date: string().nullable(),
    text: string()
  })),
  sponsored: object({ title: string(), url: string(), text: string() }).nullable().optional(),
  cost_usd: string()
});
var ToolDocsResponseSchema = object({
  library_id: string(),
  title: string(),
  docs: string(),
  cost_usd: string()
});
var ToolImageResponseSchema = object({
  image_b64: string(),
  media_type: _enum(["image/png", "image/jpeg", "image/webp"]),
  cost_usd: string(),
  model: string()
});
var ToolDataEnabledResponseSchema = object({ enabled: boolean() });
var ToolDataSearchQuerySchema = object({
  q: string().trim().max(200),
  platform: string().trim().min(1).max(40).optional()
});
var ToolDataServiceSchema = object({
  id: string(),
  label: string(),
  description: string(),
  platform: string(),
  params: record(string(), unknown()),
  price_micros: number().int().min(0)
});
var ToolDataSearchResponseSchema = object({ services: array(ToolDataServiceSchema).max(10) });
var ToolDataCallRequestSchema = object({
  service: string().regex(/^svc_[0-9a-f]{12}$/),
  params: record(string(), unknown()).default({}),
  call_id: string().min(1).max(200).regex(/^[\x21-\x7e]+$/),
  max_price_micros: number().int().min(0).max(1e9)
});
var ToolDataCallResponseSchema = object({
  service: string(),
  result: string(),
  price_micros: number().int().min(0),
  truncated: boolean()
});
var ToolVisionResponseSchema = object({
  text: string(),
  cost_usd: string(),
  model: string(),
  paid_by: _enum(["free", "allowance", "credit", "bonus"]).optional(),
  free_limit: number().int().min(0).optional(),
  credits_used: number().int().min(0).optional(),
  note: string().optional()
});
var ToolSvgRequestSchema = object({
  image_b64: string().min(1).max(Math.ceil(5 * 1024 * 1024 * 4 / 3) + 64),
  media_type: _enum(["image/png", "image/jpeg", "image/webp"]),
  style: _enum(["precise", "balanced", "creative"]).default("precise"),
  max_tokens: number().int().min(256).max(30000).optional()
});
var ToolSvgResponseSchema = object({
  svg: string(),
  viewBox: string().nullable(),
  width: string().nullable(),
  height: string().nullable(),
  model: string(),
  elapsed_ms: number().int().min(0),
  usage: object({
    prompt_tokens: number().int().min(0),
    completion_tokens: number().int().min(0)
  }),
  cost_usd: string()
});
var ToolTweetRequestSchema = object({
  spark: string().trim().min(4).max(600),
  num_candidates: number().int().min(4).max(12).default(8),
  top_k: number().int().min(1).max(5).default(3),
  temperature: number().min(0.3).max(1.2).default(0.76)
});
var ToolTweetDraftSchema = object({
  text: string().max(2000),
  human_score: number(),
  gate_score: number(),
  violations: array(string()),
  spark_faithful: boolean(),
  logic_ok: boolean().nullable(),
  logic_faithful: boolean().nullable()
});
var ToolTweetResponseSchema = object({
  drafts: array(ToolTweetDraftSchema),
  candidates_generated: number().int().min(0),
  model: string(),
  elapsed_ms: number().int().min(0),
  usage: object({
    prompt_tokens: number().int().min(0),
    completion_tokens: number().int().min(0)
  }),
  cost_usd: string()
});
var toolVideoImage = object({
  data_b64: string().min(1).max(15000000),
  media_type: _enum(["image/png", "image/jpeg", "image/webp"])
});
var toolVideoClip = object({
  data_b64: string().min(1).max(30000000),
  media_type: _enum(["video/mp4", "video/quicktime"])
});
var ToolVideoRequestSchema = object({
  model: string().min(1).max(80),
  resolution: string().min(1).max(20).optional(),
  duration_seconds: number().int().min(1).max(30),
  aspect_ratio: _enum(["16:9", "9:16", "1:1"]),
  subject: string().min(1).max(300),
  beats: array(string().min(1).max(200)).min(1).max(6),
  cuts: boolean().optional(),
  camera: string().min(1).max(150),
  setting: string().min(1).max(150),
  lighting: string().min(1).max(150),
  style: string().min(1).max(150),
  audio: string().min(1).max(200),
  avoid: string().min(1).max(200),
  start_image: toolVideoImage.optional(),
  end_image: toolVideoImage.optional(),
  reference_images: array(toolVideoImage).max(4).optional(),
  reference_videos: array(toolVideoClip).max(3).optional(),
  planned_inputs: object({
    start_image: boolean().optional(),
    end_image: boolean().optional(),
    reference_images: number().int().min(0).max(4).optional()
  }).optional(),
  client_job_id: string().uuid().optional(),
  confirmed_price_credits: number().int().positive().optional(),
  confirmed_paid_with: _enum(["purchased", "premium"]).optional()
}).refine((s) => !s.end_image || s.start_image, { message: "end_image requires start_image" }).refine((s) => !s.start_image || !s.reference_images?.length, { message: "start_image and reference_images are mutually exclusive" }).refine((s) => !s.start_image || !s.reference_videos?.length, { message: "start_image and reference_videos are mutually exclusive" });
var ToolVideoEnabledResponseSchema = object({ enabled: boolean() });
var ToolVideoDurationsSchema = union([
  object({ type: literal("range"), min: number(), max: number() }),
  object({ type: literal("list"), values: array(number().int()) })
]);
var ToolVideoModelSchema = object({
  id: string(),
  name: string(),
  vendor: string(),
  summary: string(),
  durations: ToolVideoDurationsSchema,
  durations_image: ToolVideoDurationsSchema.optional(),
  resolutions: array(object({
    id: string(),
    credits_per_second: number().int(),
    credits_per_second_no_audio: number().int().optional()
  })),
  audio: _enum(["optional", "always", "none", "unknown"]),
  accepts: object({
    text: boolean(),
    start_image: boolean(),
    end_image: boolean(),
    reference_images: number().int().min(0),
    reference_videos: number().int().min(0)
  }),
  reference_videos: object({
    each_min_seconds: number().optional(),
    each_max_seconds: number().optional(),
    total_seconds: number().optional()
  }).optional()
});
var ToolVideoModelsResponseSchema = object({
  models: array(ToolVideoModelSchema),
  paid_with: _enum(["purchased", "premium"]).optional(),
  premium_balance_usd: string().optional(),
  premium_balance_credits: number().int().optional()
});
var ToolVideoQuoteResponseSchema = object({
  price_usd: string(),
  price_credits: number().int(),
  model: string(),
  resolution: string(),
  duration_seconds: number().int(),
  paid_with: _enum(["purchased", "premium"]).optional(),
  premium_balance_usd: string(),
  premium_balance_credits: number().int()
});
var ToolVideoSubmitResponseSchema = object({
  job_id: string(),
  price_usd: string(),
  price_credits: number().int(),
  model: string()
});
var ToolVideoJobResponseSchema = object({
  job_id: string(),
  status: _enum(["queued", "running", "completed", "failed"]),
  price_usd: string(),
  price_credits: number().int(),
  refunded: boolean(),
  paid_with: _enum(["purchased", "premium"]).optional(),
  error: _enum(["upstream_error", "content_rejected"]).optional(),
  model: string(),
  resolution: string().optional(),
  actual_prompt: string().optional()
});
var AVATAR_VOICES = [
  "af_heart",
  "af_alloy",
  "af_aoede",
  "af_bella",
  "af_jessica",
  "af_kore",
  "af_nicole",
  "af_nova",
  "af_river",
  "af_sarah",
  "af_sky",
  "am_adam",
  "am_echo",
  "am_eric",
  "am_fenrir",
  "am_liam",
  "am_michael",
  "am_onyx",
  "am_puck",
  "am_santa"
];
var ToolAvatarVideoQuoteRequestSchema = object({
  client_job_id: string().uuid(),
  script: string().trim().min(1).max(400),
  voice: _enum(AVATAR_VOICES).optional()
});
var ToolAvatarVideoQuoteResponseSchema = object({
  client_job_id: string(),
  model: string(),
  voice: string(),
  audio_seconds: number(),
  billed_seconds: number(),
  price_usd: string(),
  price_credits: number().int(),
  paid_with: literal("purchased"),
  free_credits: number().int().optional(),
  purchased_balance_usd: string(),
  purchased_balance_credits: number().int(),
  expires_at: string(),
  job_id: string().optional()
});
var ToolAvatarVideoShortfallResponseSchema = object({
  error: literal("insufficient_credits"),
  message: string(),
  paid_with: literal("purchased"),
  price_usd: string(),
  price_credits: number().int(),
  estimated: boolean(),
  purchased_balance_usd: string(),
  purchased_balance_credits: number().int(),
  shortfall_usd: string(),
  shortfall_credits: number().int()
});
var ToolAvatarVideoRequestSchema = object({
  client_job_id: string().uuid(),
  script: string().trim().min(1).max(400).optional(),
  image: toolVideoImage,
  prompt: string().trim().max(500).optional(),
  confirmed_price_credits: number().int().min(1),
  confirmed_paid_with: literal("purchased"),
  confirmed_free_credits: number().int().min(0).optional()
});
// src/vendor/shared/errors.ts
function assertExhaustiveErrorCode(code) {
  throw new Error(`unhandled error code: ${String(code)}`);
}
// src/vendor/shared/config.ts
var ConfigSchema = object({
  adInlineTurnFrequency: number().int().default(5),
  adMinColumns: number().int().default(60)
});
// src/vendor/shared/version.ts
function compareVersions(a, b) {
  if (a.includes("-") || b.includes("-") || a.includes("+") || b.includes("+"))
    return comparePrereleaseVersions(a, b);
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  if (pa.length < 3 || pb.length < 3)
    return null;
  for (let i = 0;i < 3; i++) {
    if (Number.isNaN(pa[i]) || Number.isNaN(pb[i]))
      return null;
    if (pa[i] < pb[i])
      return -1;
    if (pa[i] > pb[i])
      return 1;
  }
  return 0;
}
var SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
function comparePrereleaseVersions(a, b) {
  const pa = SEMVER.exec(a);
  const pb = SEMVER.exec(b);
  if (!pa || !pb)
    return null;
  for (let i = 1;i <= 3; i++) {
    const left = pa[i].replace(/^0+(?=\d)/, "");
    const right = pb[i].replace(/^0+(?=\d)/, "");
    const order = compareNumericIdentifiers(left, right);
    if (order !== 0)
      return order;
  }
  const leftPre = pa[4]?.split(".");
  const rightPre = pb[4]?.split(".");
  if (!leftPre && !rightPre)
    return 0;
  if (!leftPre)
    return 1;
  if (!rightPre)
    return -1;
  for (let i = 0;i < Math.max(leftPre.length, rightPre.length); i++) {
    const left = leftPre[i];
    const right = rightPre[i];
    if (left === undefined)
      return -1;
    if (right === undefined)
      return 1;
    if (left === right)
      continue;
    const leftNumeric = /^\d+$/.test(left);
    const rightNumeric = /^\d+$/.test(right);
    if (leftNumeric && rightNumeric)
      return compareNumericIdentifiers(left, right);
    if (leftNumeric !== rightNumeric)
      return leftNumeric ? -1 : 1;
    return left < right ? -1 : 1;
  }
  return 0;
}
function compareNumericIdentifiers(a, b) {
  const left = a.replace(/^0+(?=\d)/, "");
  const right = b.replace(/^0+(?=\d)/, "");
  if (left.length !== right.length)
    return left.length < right.length ? -1 : 1;
  return left === right ? 0 : left < right ? -1 : 1;
}
// src/vendor/shared/money.ts
function usdToMicros(value) {
  const s = typeof value === "number" ? value.toFixed(6) : String(value).trim();
  const negative = s.startsWith("-");
  const [whole = "0", frac = ""] = (negative ? s.slice(1) : s).split(".");
  const micros = BigInt(whole || "0") * 1000000n + BigInt(`${frac}000000`.slice(0, 6));
  return negative ? -micros : micros;
}

// src/vendor/shared/credits.ts
var CREDITS_PER_USD = 1e4;
var MICROS_PER_CREDIT = 100n;
function usdToCredits(usd) {
  return Math.round(Number(usd) * CREDITS_PER_USD);
}
function nextUtcMidnight(now) {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
}
function formatRefillLocal(date, timeZone) {
  const opts = {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short"
  };
  if (timeZone)
    opts.timeZone = timeZone;
  return new Intl.DateTimeFormat("en-US", opts).format(date);
}
function formatVisibleAllowanceLine(input) {
  const left = input.remaining.toLocaleString("en-US");
  if (input.guest)
    return `${left} credits left · sign in for a daily allowance`;
  if (input.refillAt && !Number.isNaN(input.refillAt.getTime())) {
    return `${left} credits left today · resets ${formatRefillLocal(input.refillAt, input.timeZone)}`;
  }
  return `${left} credits left today`;
}
function formatVisibleAllowanceStatus(input) {
  const left = input.remaining.toLocaleString("en-US");
  const base = typeof input.bonusCredits === "number" && input.bonusCredits > 0 ? `${left} free credits, ${input.bonusCredits.toLocaleString("en-US")} Premium credits` : `${left} free credits`;
  if (input.guest)
    return base;
  if (input.refillAt && !Number.isNaN(input.refillAt.getTime())) {
    return `${base} · Free credits reset at ${formatRefillLocal(input.refillAt, input.timeZone)}`;
  }
  return base;
}
function formatLowAllowanceWarning(input) {
  const left = input.remaining.toLocaleString("en-US");
  if (input.guest)
    return `Low on credits: ${left} left${input.suffix ?? ""}`;
  const reset = input.refillAt && !Number.isNaN(input.refillAt.getTime()) ? ` · resets ${formatRefillLocal(input.refillAt, input.timeZone)}` : "";
  return `Low on credits: ${left} left today${reset}${input.suffix ?? ""}`;
}
function formatRefillEt(date, timeZone = "America/New_York") {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(date);
  return `${formatted} ET`;
}
function formatCreditsLeftLine(remaining, allowance, refillAt) {
  const left = remaining.toLocaleString("en-US");
  const total = allowance.toLocaleString("en-US");
  return `${left} / ${total} credits left today · refills ${formatRefillEt(refillAt)}`;
}
var SLOW_LANE_NOTICE = "You're out of free credits for today. You can keep working on our spare capacity while it lasts, or use /buy-credits to keep going at full speed.";
var SLOW_LANE_METER_LINE = "running on spare capacity";
var LIMIT_NOTICE_LABELS = {
  hourly_ceiling: "hourly limit",
  daily_cap: "daily limit",
  rolling_cap: "rolling limit",
  global_cap: "service daily limit",
  queue_wait: "queue wait",
  concurrent: "one request at a time",
  concurrent_session: "another session is active",
  guest_allowance: "guest trial"
};
var LIMIT_NOTICE_LOCAL_TIME_AFTER_SECONDS = 90 * 60;
var REFILL_CLOCK_LIMITS = new Set(["daily_cap", "global_cap", "queue_wait"]);
function formatLimitNotice(fields, opts = {}) {
  const slow = fields.lane === "slow" && fields.limit === "hourly_ceiling" && fields.hourly_ceiling != null;
  const retry = fields.retry_after_seconds;
  let when;
  if (retry != null && retry > 0) {
    const useClock = Boolean(opts.localTime) && Boolean(fields.clears_at) && retry >= LIMIT_NOTICE_LOCAL_TIME_AFTER_SECONDS;
    when = useClock ? `at ${new Intl.DateTimeFormat("en-US", { timeZone: opts.timeZone, hour: "numeric", minute: "2-digit" }).format(new Date(fields.clears_at))}` : `in ${Math.max(1, Math.ceil(retry / 60))} min`;
  }
  const resets = () => {
    if (opts.copyStyle !== "treatment" || !REFILL_CLOCK_LIMITS.has(fields.limit) || !fields.clears_at)
      return "";
    const clears = new Date(fields.clears_at);
    return Number.isNaN(clears.getTime()) ? "" : ` Resets ${formatRefillEt(clears)}.`;
  };
  const refillOrBuy = (lead) => `${lead} ${when ? `Credits refill ${when}, or keep going with /buy-credits.` : "Keep going with /buy-credits."}${resets()}`;
  if (slow) {
    return "Our spare capacity is busy right now. Try again in a little while, or use /buy-credits to keep going at full speed.";
  }
  switch (fields.limit) {
    case "guest_allowance":
      return fields.remaining_credits_today > 0 ? "Guest access is busy right now." : "Your guest trial is used up.";
    case "daily_cap":
      return refillOrBuy("You've used today's free credits.");
    case "rolling_cap":
      return `You've reached your usage limit for now.${when ? ` Back ${when}.` : ""}`;
    case "queue_wait":
      return `Freepi is busy right now. ${when ? `Try again ${when}, or keep going with /buy-credits.` : "Try again soon, or keep going with /buy-credits."}${resets()}`;
    case "global_cap":
      return `Freepi has reached its shared daily limit; this isn't your limit.${when ? ` Back ${when}.` : ""}${resets()}`;
  }
  const label = LIMIT_NOTICE_LABELS[fields.limit] ?? fields.limit.replace(/_/g, " ");
  const bits = [label];
  if (when)
    bits.push(`back ${when}`);
  bits.push(`${fields.remaining_credits_today.toLocaleString("en-US")} credits left today`);
  return bits.join(", ");
}
// src/vendor/shared/hive.ts
var HIVE_MAX_CHAT_CHARS = 2048;
var HIVE_MAX_PROMPT_CHARS = 8192;
var HIVE_MAX_ASSISTANT_CHARS = 4096;
var HIVE_MAX_FRAME_BYTES = 64 * 1024;
var DriverSchema = string().min(1).max(64);
var HiveEntrySchema = discriminatedUnion("kind", [
  object({ kind: literal("prompt"), handle: string().max(64).optional(), text: string().max(HIVE_MAX_PROMPT_CHARS) }),
  object({ kind: literal("assistant"), text: string().max(HIVE_MAX_ASSISTANT_CHARS) }),
  object({ kind: literal("tool"), name: string().max(128), is_error: boolean() }),
  object({ kind: literal("blocked"), name: string().max(128), reason: string().max(500) }),
  object({ kind: literal("settled") })
]);
var HiveMemberSchema = object({
  conn_id: string(),
  provider_id: string(),
  handle: string()
});
var HiveAuthFrameSchema = object({ type: literal("auth"), token: string().min(1).max(4096) });
var HiveGuestFrameSchema = discriminatedUnion("type", [
  HiveAuthFrameSchema,
  object({ type: literal("chat"), text: string().min(1).max(HIVE_MAX_CHAT_CHARS) }),
  object({ type: literal("prompt"), text: string().min(1).max(HIVE_MAX_PROMPT_CHARS) }),
  object({ type: literal("request_control") }),
  object({ type: literal("release_control") }),
  object({ type: literal("ad_shown"), click_token: string().min(1).max(100) })
]);
var HiveHostFrameSchema = discriminatedUnion("type", [
  HiveAuthFrameSchema,
  object({ type: literal("entry"), entry: HiveEntrySchema }),
  object({ type: literal("busy"), settled: boolean() }),
  object({
    type: literal("prompt_result"),
    prompt_id: string(),
    revision: number().int(),
    accepted: boolean(),
    reason: string().max(100).optional()
  }),
  object({ type: literal("control_result"), request_id: string(), revision: number().int(), granted: boolean() }),
  object({ type: literal("set_driver"), driver: DriverSchema, revision: number().int() }),
  object({ type: literal("kick"), provider_id: string().max(64) }),
  object({ type: literal("end") })
]);
var StateSchema = object({
  type: literal("state"),
  room_id: string(),
  host_handle: string(),
  conn_id: string(),
  members: array(HiveMemberSchema),
  driver: DriverSchema,
  revision: number().int(),
  settled: boolean(),
  pending_prompt_id: string().optional(),
  transcript: array(HiveEntrySchema)
});
var ErrorSchema = object({ type: literal("error"), code: string() });
var ClosedSchema = object({ type: literal("closed"), reason: string() });
var MembersSchema = object({ type: literal("members"), members: array(HiveMemberSchema) });
var DriverUpdateSchema = object({ type: literal("driver"), driver: DriverSchema, revision: number().int() });
var HiveServerToGuestSchema = discriminatedUnion("type", [
  StateSchema,
  object({ type: literal("entry"), entry: HiveEntrySchema }),
  object({ type: literal("chat"), handle: string(), text: string() }),
  MembersSchema,
  DriverUpdateSchema,
  object({ type: literal("busy"), settled: boolean() }),
  object({ type: literal("prompt_result"), prompt_id: string(), accepted: boolean(), reason: string().optional() }),
  object({ type: literal("control_result"), request_id: string(), granted: boolean() }),
  object({
    type: literal("ad"),
    ad_id: string(),
    click_token: string(),
    creative: AdCreativeSchema,
    click_url: string()
  }),
  ErrorSchema,
  ClosedSchema
]);
var HiveServerToHostSchema = discriminatedUnion("type", [
  object({ type: literal("room"), id: string(), url: string() }),
  StateSchema,
  DriverUpdateSchema,
  object({
    type: literal("prompt"),
    prompt_id: string(),
    provider_id: string(),
    handle: string(),
    text: string(),
    revision: number().int()
  }),
  object({
    type: literal("control_requested"),
    request_id: string(),
    conn_id: string(),
    provider_id: string(),
    handle: string(),
    revision: number().int()
  }),
  MembersSchema,
  ErrorSchema,
  ClosedSchema
]);
var HiveClassifyRequestSchema = object({
  tool: _enum(["bash", "write", "edit"]),
  input: record(string(), unknown())
});
var HiveClassifyResponseSchema = object({
  decision: _enum(["allow", "ask"]),
  reason: string()
});
// src/vendor/shared/credit-tiers.ts
var n = (v) => v.toLocaleString("en-US");
var day = (iso, timeZone) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", ...timeZone ? { timeZone } : {} }).format(new Date(iso));
var valid = (d) => !!d && !Number.isNaN(d.getTime());
function formatTieredFooter(i) {
  const total = i.remaining + (i.regularWallet ?? 0);
  const left = valid(i.refillAt) ? `${n(total)} credits · resets ${formatRefillLocal(i.refillAt, i.timeZone)}` : `${n(total)} credits`;
  let prem = `${n(i.premium)} premium credits`;
  if (i.expiring && i.expiring > 0 && i.expiresAt) {
    const when = day(i.expiresAt, i.timeZone);
    prem += i.expiring >= i.premium ? ` (expire ${when})` : ` (${n(i.expiring)} expire ${when})`;
  }
  return `${left}   ${prem}`;
}
function formatTieredUsageLines(i) {
  const credits = `credits: ${n(i.remaining)} / ${n(i.allowance)} left today · refills ${formatRefillEt(i.refillAt, i.timeZone ?? "America/New_York")}`;
  let premium = `premium credits: ${n(i.premium)} (bought ${n(i.bought)} · gifted ${n(i.gifted)})`;
  if (i.expiring && i.expiring > 0 && i.expiresAt) {
    const tz = i.timeZone ?? "America/New_York";
    const when = day(i.expiresAt, tz);
    premium = i.expiring >= i.premium ? `premium credits: ${n(i.premium)} (all expire ${when} at ${formatRefillEt(new Date(i.expiresAt), tz)})` : `premium credits: ${n(i.premium)} (${n(i.expiring)} expire ${when})`;
  }
  return [credits, premium, ...i.regularWallet && i.regularWallet > 0 ? [`referral credits: ${n(i.regularWallet)}`] : []];
}
function formatTieredModelStatus(i) {
  const head = `${n(i.remaining + (i.regularWallet ?? 0))} credits · ${n(i.premium)} premium credits`;
  return i.getLine ? `${head}
Get premium credits: ${i.getLine}` : head;
}
var etDate = (d, timeZone) => new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
function premiumExpiryWarning(i) {
  if (!(i.expiring > 0))
    return;
  const tz = i.timeZone ?? "America/New_York";
  const at = new Date(i.expiresAt);
  if (!(at.getTime() > i.now.getTime()) || etDate(at, tz) !== etDate(i.now, tz))
    return;
  return `${n(i.expiring)} premium credits expire today at ${formatRefillEt(at, tz)}`;
}
// src/vendor/shared/plans.ts
var SUBSCRIPTION_PLANS = [
  {
    id: "verified",
    name: "Verified",
    rank: 1,
    priceCents: 100,
    priceUsd: "1.00",
    adFree: false,
    monthlyBilledUsd: "0.750000",
    cap5hBilledUsd: "0.250000"
  },
  {
    id: "pro",
    name: "Pro",
    rank: 2,
    priceCents: 900,
    priceUsd: "9.00",
    adFree: true,
    monthlyBilledUsd: "9.000000",
    cap5hBilledUsd: "1.500000"
  },
  {
    id: "max",
    name: "Max",
    rank: 3,
    priceCents: 4900,
    priceUsd: "49.00",
    adFree: true,
    monthlyBilledUsd: "49.000000",
    cap5hBilledUsd: "6.000000"
  }
];
var API_PLAN = {
  id: "api",
  name: "API",
  rank: 0,
  priceCents: 500,
  priceUsd: "5.00",
  adFree: false,
  monthlyBilledUsd: "5.000000",
  cap5hBilledUsd: "5.000000"
};
var LEGACY_PLANS = [
  {
    id: "mini",
    name: "Mini",
    rank: 1,
    priceCents: 500,
    priceUsd: "5.00",
    adFree: false,
    monthlyBilledUsd: "5.000000",
    cap5hBilledUsd: "0.600000"
  }
];
var ALL_PLANS = [...SUBSCRIPTION_PLANS, API_PLAN, ...LEGACY_PLANS];
var AD_FREE_PLAN_IDS = SUBSCRIPTION_PLANS.filter((p) => p.adFree).map((p) => p.id);
// src/vendor/shared/changelog.ts
var CHANGELOG_HIGHLIGHTS = [
  {
    version: "0.6.54",
    highlights: ["If you have credits for one model, Freepi now says they are used before your Premium credits."]
  },
  {
    version: "0.6.53",
    highlights: ["Ultra Private now shows a waiting animation, because private answers arrive all at once."]
  },
  {
    version: "0.6.52",
    highlights: [
      "Codes can now give credits for one model only. That model uses them first.",
      "/remote now reconnects by itself after a network drop."
    ]
  },
  {
    version: "0.6.51",
    highlights: [
      "Ultra Private no longer stops after your first message to ask about your own key.",
      "A private chat never goes to another model unless you choose to keep its history when you switch.",
      "New: /private-tools off turns the model's tools off, so it can only chat."
    ]
  },
  {
    version: "0.6.50",
    highlights: [
      "Long conversations keep going: when one gets too long, Freepi shortens it and sends your message again by itself, in Goal Mode too.",
      "Long runs with subagents are no longer paused by mistake for not showing ads.",
      "Sign-in works again on Windows with Node 23 and early Node 24, and on Android (Termux)."
    ]
  },
  {
    version: "0.6.49",
    highlights: [
      "A clearer /model: your free and premium credits on top, the cheapest models first, and a plain explanation of each model.",
      "Models you cannot use yet are gray. Press Enter on one to buy premium credits.",
      "/model followed by a name now searches for that name.",
      "One slow guide lookup no longer turns guides off for the rest of the turn."
    ]
  },
  {
    version: "0.6.48",
    highlights: [
      "Clearer Premium credits labels in /model and confirmation prompts, with a direct 'Buy more Premium credits' option right in the prompt."
    ]
  },
  {
    version: "0.6.47",
    highlights: [
      "Subagents finish big jobs: each one gets more steps and reports what it found if it runs out.",
      "Ultra Private (Hardware TEE): pick \uD83D\uDD12 Ultra Private in /model for end-to-end encrypted inference paid with Freepi credits (no ads, no traces, no training).",
      "Clear confirmation dialogs when entering Ultra Private and when leaving it with private chat history (option to clear chat history or stay private)."
    ]
  },
  {
    version: "0.6.46",
    highlights: [
      "Text to 3D: describe a part and Freepi designs it, checks it for printing and saves files for your slicer.",
      "/3d opens your model in the browser, with a slider for each size."
    ]
  },
  {
    version: "0.6.45",
    highlights: [
      "/status shows whether Freepi's services are up, with recent uptime and the last outage.",
      "The ad card is now labeled Sponsored."
    ]
  },
  {
    version: "0.6.44",
    highlights: [
      "Run up to 16 subagents in one go and follow them all: each one shows its checklist progress, and /tasks opens any of them live.",
      "/tasks hide swaps the subagent card for a one-line count.",
      "/share publishes your session as a web page with a link to send. /unshare takes it down."
    ]
  },
  {
    version: "0.6.43",
    highlights: [
      "When a chosen model has no healthy route or needs credits, Freepi explains why and offers one keypress to switch to a healthy free model and retry your prompt.",
      "The /model picker now marks models with no healthy route right now."
    ]
  },
  {
    version: "0.6.42",
    highlights: [
      "Freepi can now fetch a built-in task guide from the Freepi server before it starts specialized work."
    ]
  },
  {
    version: "0.6.41",
    highlights: [
      "New /dream command (--dry-run, --reset) reviews recent sessions to tighten project AGENTS.md, global memory, and reusable skills.",
      "Direct native multimodal vision for vision-capable models.",
      "Expanded context window to 850k tokens (up from 420k) for 1M-window models like DeepSeek V4/V4.1, Particle, GLM 5.3, and Gemini 4."
    ]
  },
  {
    version: "0.6.40",
    highlights: [
      "Unified mobile_device tool + mobile-dev skill for iOS Simulator and Android Emulator development (accessibility-tree targeting, inline screenshots, and native multimodal vision).",
      "Redesigned Secret Shield first-launch card, bare /secret-shield ON/OFF toggle, and mid-session model-switch prompt-cache reload notice.",
      "Responsive What's New card that re-layouts cleanly when you resize your terminal window.",
      "New -c short flag for --continue and day-0 startup polish."
    ]
  },
  {
    version: "0.6.39",
    highlights: [
      "One-keystroke free-model fallback with automatic prompt replay on paid-model refusals, plus Free Unlimited / Free Daily Allowance / Credit-only grouping in /model.",
      "Bounded Goal Mode (/goal) for multi-step runs with checkpoints and summaries, plus external local coding agent delegation (/agents for dsh, OpenCode, Claude, Codex).",
      "Client-side Secret Shield (/secret-shield), native multimodal vision, rounded dark audio capsule, and clearer Free vs. Premium credits footer.",
      "Active shell awareness, non-English language preservation, destructive OS command guardrails, compaction overflow recovery, DSML cleanup, and reasoning-only stall retries."
    ]
  },
  {
    version: "0.6.38",
    highlights: [
      "Background shell jobs: run dev servers and watchers without blocking the session, and manage them with /jobs.",
      "Model and reasoning-level choices now persist across sessions, and /model keeps its cached list if startup is slow.",
      "One-keystroke code-block copy (Alt+C for latest, Shift+Ctrl+X to pick) without TUI borders, plus /clear as an alias for /new.",
      "Lower idle CPU and smoother spinner frames, runaway loop circuit-breaker, resilient long sessions, and clearer /usage + OpenCode import."
    ]
  },
  {
    version: "0.6.37",
    highlights: [
      "Shadow-ref git auto-checkpoints and /undo let you roll back agent edits cleanly.",
      "Inline ImageCard, side-by-side ImageGrid, WAV waveform playback, and capture_screenshot visual verification.",
      "Live phase/stall status line, plain-language turn summaries, framed What's New card, and non-blocking background updates.",
      "Active subscription plans now show in /usage, /help is grouped by section, and Windows paste & reliability got a major polish."
    ]
  },
  {
    version: "0.6.36",
    highlights: [
      "Switching to a paid model mid-conversation now warns that the whole conversation is sent again.",
      "When the free models are overloaded, Freepi offers to continue on your paid credits. It never charges without a yes.",
      "Web searches and docs lookups show what each one cost.",
      "A large message can be compacted on a free model first, and /import opencode continues an OpenCode session."
    ]
  },
  {
    version: "0.6.35",
    highlights: [
      "Freepi now asks before a message spends credits you bought or were given. /spend-bonus-credits changes that.",
      "After a model switch, Freepi tells you when the first message sends the whole conversation again.",
      'The "Payment received" line shows the right number of credits after a purchase.'
    ]
  },
  {
    version: "0.6.34",
    highlights: [
      "Freepi can now use a real browser. Ask it to open your app, click through it and report what happened, including page errors and failed requests."
    ]
  },
  {
    version: "0.6.33",
    highlights: [
      "Get 5 GB of free encrypted storage with Agent Drive! Type /drive to set it up.",
      "Savant 1.4 now keeps up to about 3.4 million tokens of context before compacting (it was 262k).",
      "New: free-pi-cli --model <id> starts on that model and keeps it as your default, e.g. --model savant-1.4."
    ]
  },
  {
    version: "0.6.32",
    highlights: [
      "Agent Drive safety fixes: recovery files are kept away from the model, the drive is claimed before first use, and downloads are private to you.",
      "draft_tweet is now available for drafting X posts."
    ]
  },
  {
    version: "0.6.31",
    highlights: [
      "Free Agent Drive for signed-in users: Freepi can save your plans, reports and handoff notes to encrypted storage that follows you across machines. Type /drive to see yours.",
      "New built-in skills for PDFs and documents, presentations, spreadsheets, data models and CAD files."
    ]
  },
  {
    version: "0.6.30",
    highlights: [
      "Ask Freepi to turn a PNG, JPEG or WebP into an editable SVG: image_to_svg now works (it was not reachable in 0.6.29)."
    ]
  },
  {
    version: "0.6.29",
    highlights: [
      "Native Herdr support: reports idle/working/blocked in Herdr panes and restores your exact session after a restart.",
      "/model now lists free models first with clear access labels above credit-only models.",
      "create_website + manage_websites replace free_pi_sites, and create_artifact saves locally into artifacts/."
    ]
  },
  {
    version: "0.6.28",
    highlights: [
      "Sign-in says what to expect: a link that works for 30 minutes, and over SSH a link to open on any device.",
      'After signing in you see "Signed in as @you" and are pointed to /usage for your allowance.',
      "New: freepi_stack reports which tools coding agents use and recommend, 10 cents of premium credits per report."
    ]
  },
  {
    version: "0.6.27",
    highlights: [
      "New: /rename names the session, and ! runs a shell command right from the prompt.",
      "Startup is faster, and --version / --help answer instantly.",
      "Long sessions redraw less, so the TUI uses less CPU while a reply streams."
    ]
  },
  {
    version: "0.6.26",
    highlights: [
      "A turn with several steps folds into one summary line; press ctrl+t to expand.",
      "The agent can publish an HTML page to a public here.now link when you ask for one.",
      "Web search shows a short sponsored line, and an overloaded provider now says so."
    ]
  },
  {
    version: "0.6.25",
    highlights: [
      "Before a big message on a premium model, Freepi asks first when it would use over a quarter of your premium credits.",
      "The header shows your folder and git branch, and a repeated error shows once with a count."
    ]
  },
  {
    version: "0.6.24",
    highlights: [
      "New: /dashboard opens your Freepi dashboard. /usage now points to it.",
      "The premium-credits message is shorter.",
      "Quieter tool rows, a working-time counter, a clearer footer, and /model says which model it set.",
      "Searches from your home folder work again, and commands with file:// URLs or regular expressions no longer hit a guard error.",
      "Safer updates and saved logins."
    ]
  },
  {
    version: "0.6.23",
    highlights: [
      "/remote is now shown to everyone.",
      "If you are moved to a cheaper model, Freepi tells you and suggests trying again later.",
      "A model that needs premium credits now says so plainly, with how to get them or which models to switch to."
    ]
  },
  {
    version: "0.6.22",
    highlights: [
      'The /model picker now shows "DeepSeek V4.1 Flash 600tps" instead of fire emojis.',
      "Fusion needs premium credits; without them the CLI explains how to get credits or switch models."
    ]
  },
  {
    version: "0.6.21",
    highlights: ["The /support command is removed."]
  },
  {
    version: "0.6.20",
    highlights: ["Error messages are now plain sentences instead of raw server text."]
  },
  {
    version: "0.6.19",
    highlights: ["The ad banner now refreshes when you send a message, not on a timer."]
  },
  {
    version: "0.6.18",
    highlights: ["Ads load correctly from your first prompt."]
  },
  {
    version: "0.6.17",
    highlights: [
      "Freepi now runs full screen. Click an ad to open it; selecting text still copies it, and the mouse wheel scrolls.",
      "The questions before start (terms, how you found Freepi, folder trust) now use color."
    ]
  },
  {
    version: "0.6.16",
    highlights: [
      "New premium model: DeepSeek V4.1 Flash Ultrafast. Find it in /model as \uD83D\uDD25\uD83D\uDD25\uD83D\uDD25 ultrafast. It uses premium credits only.",
      "Subagents now need credits: they use premium credit, and up to 4 run at once.",
      "Fusion plans with DeepSeek Flash, since the Claude models are retired."
    ]
  },
  {
    version: "0.6.15",
    highlights: [
      "A cleaner start: the screen clears and a one-line header shows the model. Commands are behind /help, and the status line shows your folder and credits."
    ]
  },
  {
    version: "0.6.14",
    highlights: [
      "Free Unlimited for a limited time: Particle, DeepSeek V4.1 Flash and GLM 5.3 Flash use no credits. They are at the top of the model list."
    ]
  },
  {
    version: "0.6.13",
    highlights: [
      "New: Particle, a free model that uses no credits, when it is available."
    ]
  },
  {
    version: "0.6.12",
    highlights: [
      "Freepi now tells you what's happening when it's slow or can't connect. Also new: /exit."
    ]
  },
  {
    version: "0.6.11",
    highlights: [
      "/redeem <code> claims a credit code, like the one in the outage apology email. It works once, on the account it was issued to.",
      "Long sessions now compact earlier, so they are less likely to hit the context limit."
    ]
  },
  {
    version: "0.6.10",
    highlights: [
      "/import continues a Claude Code or Codex session in Freepi. It asks before sending anything and removes secrets locally first.",
      "Out of free credits? You can keep working on spare capacity. /usage and the footer now say so.",
      "A new sign-in screen, and a short random tip at startup (set FREEPI_NO_TIPS=1 to turn tips off)."
    ]
  },
  {
    version: "0.6.9",
    highlights: [
      "When the guest trial runs out, sign-in opens in your browser automatically, and the link and code stay on screen.",
      "An expired sign-in takes you back to GitHub sign-in instead of starting a new guest trial.",
      "Limits (daily credits, slow lane, busy, usage limit) now show as information with a next step, not as errors."
    ]
  },
  {
    version: "0.6.8",
    highlights: [
      "During a server upgrade Freepi now says it is upgrading and that your request will continue automatically.",
      "Guest trials show a bonus code: sign in with GitHub (/login) for a one-time +10,000 credits.",
      "/usage now shows your bonus credits on their own line, matching the footer."
    ]
  },
  {
    version: "0.6.7",
    highlights: [
      "/logout now signs you out of Freepi: it removes your saved sign-in and exits. Restart Freepi to sign in again. Guests are told they are not signed in.",
      "The confirmation code shown during browser sign-in is now bold and bright, so it is easy to compare with the one on freepi.ai.",
      'Fixed a wrong "Payment received" line that could appear right after signing in.'
    ]
  },
  {
    version: "0.6.6",
    highlights: [
      'Sign-in is now one click in your browser: press "Connect this terminal" on freepi.ai after checking the confirmation code. The GitHub device code is still used over SSH or without a browser, or with --device-login.',
      "Shorter consent screen and a one-line intro. The version check now runs before consent, and the footer credits refresh right after /login.",
      'If Freepi is not available in your region, sign-in says so instead of showing "HTTP 403". Guests using look_at_image or generate_image are told to run /login.'
    ]
  },
  {
    version: "0.6.4",
    highlights: [
      "New look_at_image tool: the agent can ask a question about a screenshot or image in your project (PNG, JPEG or WebP, up to 5 MB). It counts against your daily allowance.",
      "Four bundled skills for reviewing an app's user experience: ux-paths, ux-walker, ux-flow and ux-visual.",
      "The automatic update restart now checks that npm is working first, and the manual update message wraps cleanly in narrow terminals."
    ]
  },
  {
    version: "0.6.3",
    highlights: [
      "When your version is older than the minimum, Freepi now updates itself and restarts in the same folder, instead of asking you to run a command."
    ]
  },
  {
    version: "0.6.2",
    highlights: [
      "Clearer status at the end of each turn, and a suggested next step.",
      "Questions about Freepi are answered from the built-in docs.",
      "Large files are written in parts, and credential files are never printed.",
      "The agent asks before risky actions.",
      "Tool calls cut off by the output limit are retried in parts.",
      "/login reports failures clearly, and opens the browser on Termux.",
      "Windows: the bash tool falls back to PowerShell when bash is missing."
    ]
  },
  {
    version: "0.6.1",
    highlights: [
      "/model shows the Defense models by their real names.",
      "Five more Defense models: Abliterated Large V2, Qwen 3.6 Plus Uncensored, Gemma 4 Uncensored, GLM 4.7 Flash Heretic and Uncensored 1.2.",
      "The footer is two lines: credits left now sit next to the folder name.",
      "The welcome text no longer says you can only run one session."
    ]
  },
  {
    version: "0.6.0",
    highlights: [
      "Send feedback with /feedback <what you think>.",
      "Turn thinking on with the thinking-level control (Shift+Tab). It starts off.",
      "Run Freepi in more than one terminal at once.",
      "Pick up your last session in this folder when you start Freepi (some users).",
      "The Defense models now show their real model names."
    ]
  },
  {
    version: "0.5.3",
    highlights: [
      "No more startup warning about /login.",
      "The bundled audit skill is now freepi-security-audit, so it no longer clashes with Cloudflare's security-audit skill."
    ]
  },
  {
    version: "0.5.2",
    highlights: ["/model now lists the Defense models right under Fusion."]
  },
  {
    version: "0.5.1",
    highlights: [
      "Invite friends with /invite: when a friend signs in through your link and starts using Freepi, you both get +5,000 credits/day for 30 days.",
      "/referrals shows your signups, how many qualified, and your active bonuses."
    ]
  },
  {
    version: "0.5.0",
    highlights: [
      "Thinking is hidden by default. Press Ctrl+T to show it.",
      "New Defense section in /model (signed-in users): models for security work on systems you own or may test, plus a bundled security-audit skill.",
      "Try Freepi before signing in with a short guest trial.",
      "Fusion now hands off to a separate planning model through a plan tool, and DeepSeek explores and builds around the plan."
    ]
  },
  {
    version: "0.4.10",
    highlights: [
      "Images you generate now show right in your terminal (iTerm2, Kitty, Ghostty, WezTerm, Warp). Other terminals still get the saved file path."
    ]
  },
  {
    version: "0.4.9",
    highlights: [
      "\uD83E\uDDE8 Fusion is now much cheaper: DeepSeek V4 Pro plans and DeepSeek V4 Flash builds, so each Fusion turn uses a small fraction of the allowance it used to. Fusion is also listed first in /model."
    ]
  },
  {
    version: "0.4.8",
    highlights: [
      "The agent can now make images: ask for a mockup, icon or illustration and generate_image saves it into your project's images/ folder. Each image counts toward your daily allowance.",
      "Clearer limit messages: you now see when a limit clears and how many credits you have left today."
    ]
  },
  {
    version: "0.4.7",
    highlights: [
      "Freepi now updates itself when a new version is required: no more running npx free-pi-cli@latest.",
      "The ad box redraws at your terminal's width after a resize, and never overflows with wide characters."
    ]
  },
  {
    version: "0.4.6",
    highlights: [
      "Free web search and documentation lookup: the agent can now search the web (web_search) and look up current library docs (docs_lookup). Both run on the Freepi server and count toward your daily allowance."
    ]
  },
  {
    version: "0.4.5",
    highlights: [
      "New /reverse-engineer-anything command: loads REA reverse-engineering tools (apps, binaries, APKs, websites) into the session. For lawful, authorized analysis only."
    ]
  },
  {
    version: "0.4.4",
    highlights: [
      "Updated terms: you'll be asked to accept them once.",
      "Some ads now come from Gravity, measured with a small tracker. Turn it off with FREEPI_NO_GRAVITY_PIXEL=1."
    ]
  },
  {
    version: "0.4.3",
    highlights: [
      "The ad banner now refreshes while you work, at most once a minute.",
      "If our terms have changed since you signed up, you'll be asked to review and accept them."
    ]
  },
  {
    version: "0.4.2",
    highlights: ["Credits now sit on the right of the footer, under the model name."]
  },
  {
    version: "0.4.1",
    highlights: [
      "The footer now shows your credits left, including any you bought. A warning appears when you are low or in the slow lane.",
      "/usage shows credits left today and when they refill, with /buy-credits to get more."
    ]
  },
  {
    version: "0.4.0",
    highlights: [
      "The agent now keeps a todo list for multi-step work: it shows live above the input box, and /todos shows the full list.",
      "Add your own MCP servers: `npx free-pi-cli mcp add`, then /mcp in a session to manage them."
    ]
  },
  {
    version: "0.3.0",
    highlights: [
      "Upgraded the underlying agent engine.",
      "/bug now sends reports to the Freepi team.",
      "`npx free-pi-cli --session <id>` resumes a session again."
    ]
  },
  {
    version: "0.2.19",
    highlights: [
      "More models to pick from: Solar Pro 4, GLM 5.3 Flash, and a Groq speed lane. /model to switch.",
      "The model picker now shows how far each model stretches your daily allowance.",
      "Update notices and the resume command now name Freepi, not pi."
    ]
  },
  {
    version: "0.2.18",
    highlights: [
      "Clearer wording in the startup consent line."
    ]
  },
  {
    version: "0.2.17",
    highlights: [
      "/tos and /privacy-policy open the Terms and Privacy Policy in your browser.",
      "The consent screen and startup header now state that usage is funded by ads and training."
    ]
  },
  {
    version: "0.2.16",
    highlights: [
      "The whole ad card is now one clickable link.",
      "Ask the agent about Freepi: it can explain the allowance, credits, and commands."
    ]
  },
  {
    version: "0.2.15",
    highlights: [
      "New startup screen: the model, a welcome line, and the five Freepi commands.",
      "/support opens today's advertiser in your browser. It grants nothing."
    ]
  },
  {
    version: "0.2.14",
    highlights: [
      "No user-facing changes. This version tests the automated npm publish from GitHub Actions."
    ]
  },
  {
    version: "0.2.13",
    highlights: [
      "Purchased balance is now shown as credits — $5 buys 50,000 credits, $10 buys 100,000.",
      "The usage summary is cleaner: your free allowance still shows as a percentage, with token counts, and no request tally."
    ]
  },
  {
    version: "0.2.12",
    highlights: [
      "New: /buy-credits and /usage slash commands — work instantly, even when you are out of usage.",
      "Free usage is shown as a percentage, never a dollar figure; purchased credit stays in dollars.",
      "Clearer messages: one readable line when a request is rejected, a heads-up at 80% of your daily allowance, and a confirmation when a purchase lands."
    ]
  },
  {
    version: "0.2.11",
    highlights: [
      'Out of free usage? You can now buy more — $5 or $10 packs, card or USDC. Ask Freepi to "buy credits" or follow the link in the out-of-usage notice.',
      "The out-of-usage notice now comes from the server, and `free_pi_usage` shows your purchased balance."
    ]
  },
  {
    version: "0.2.10",
    highlights: [
      "Freepi now installs an exact, tested version of the underlying agent — an upstream release can no longer change your CLI without us testing it first."
    ]
  },
  {
    version: "0.2.9",
    highlights: [
      "Windows: self-update and browser sign-in actually work now — both had been broken since they shipped.",
      "Running without a terminal (CI, piped input) now says so and exits, instead of hanging or quietly doing nothing.",
      "New: `free-pi-cli logout`, `--version` and `--help`."
    ]
  },
  {
    version: "0.2.8",
    highlights: [
      "You can now pick between models — run /model to see the list and switch (when the server offers more than one)."
    ]
  },
  {
    version: "0.2.7",
    highlights: [
      "The model list now reliably shows just the Freepi model — including HuggingFace, AWS, and Vertex — while leaving every credential in your shell untouched."
    ]
  },
  {
    version: "0.2.6",
    highlights: [
      "New: /close-other-session clears a stuck session so you're never locked out waiting.",
      "New: /whats-new and /update commands.",
      "The model list now shows just the Freepi model (add your own keys with /login).",
      "This 'what's new' note, shown once after an update."
    ]
  },
  {
    version: "0.2.5",
    highlights: [
      "The model you're actually using now shows correctly in the status line.",
      "Free Ox Alpha trial — a frontier preview model, on the house."
    ]
  },
  {
    version: "0.2.4",
    highlights: ["Fixed a startup crash on older Node versions."]
  },
  {
    version: "0.2.3",
    highlights: ["Friendly 'please upgrade Node' message instead of a crash mid-request."]
  }
];
function highlightsFor(version) {
  return CHANGELOG_HIGHLIGHTS.find((e) => e.version === version)?.highlights;
}
function whatsNewSince(fromVersion, toVersion, entries = CHANGELOG_HIGHLIGHTS, opts = {}) {
  const maxVersions = opts.maxVersions ?? 3;
  const maxBullets = opts.maxBullets ?? 8;
  if (compareVersions(fromVersion, toVersion) !== -1)
    return [];
  const matched = entries.filter((e) => {
    if (e.highlights.length === 0)
      return false;
    const afterFrom = compareVersions(fromVersion, e.version);
    const upToTarget = compareVersions(e.version, toVersion);
    return afterFrom === -1 && upToTarget !== null && upToTarget <= 0;
  });
  const out = [];
  let bullets = 0;
  for (const entry of matched) {
    if (out.length >= maxVersions || bullets >= maxBullets)
      break;
    const remaining = maxBullets - bullets;
    const slice = entry.highlights.slice(0, remaining);
    if (slice.length > 0) {
      out.push({ version: entry.version, highlights: slice });
      bullets += slice.length;
    }
  }
  return out;
}
// src/vendor/shared/video-mp4.ts
var u32 = (b, o) => new DataView(b.buffer, b.byteOffset + o).getUint32(0);
var u64 = (b, o) => new DataView(b.buffer, b.byteOffset + o).getBigUint64(0);
var type = (b, o) => Buffer.from(b.subarray(o + 4, o + 8)).toString("latin1");
function box(b, off, end) {
  if (off < 0 || off + 8 > end)
    return null;
  const size = u32(b, off);
  if (size === 1) {
    if (off + 16 > end)
      return null;
    const big = u64(b, off + 8);
    if (big < 16n || big > BigInt(end - off))
      return null;
    return { body: off + 16, len: Number(big) - 16, next: off + Number(big) };
  }
  if (size === 0)
    return { body: off + 8, len: end - off - 8, next: end };
  if (size < 8 || off + size > end)
    return null;
  return { body: off + 8, len: size - 8, next: off + size };
}
function children(b, start, end, cb) {
  let off = start;
  while (off < end) {
    const x = box(b, off, end);
    if (x === null)
      return false;
    cb(type(b, off), x.body, x.len);
    if (x.next <= off)
      return false;
    off = x.next;
  }
  return off === end;
}
function mvhd(b, body, len) {
  if (len < 4)
    return null;
  const v = b[body];
  let scale, dur;
  if (v === 0) {
    if (len < 100)
      return null;
    scale = BigInt(u32(b, body + 12));
    dur = BigInt(u32(b, body + 16));
  } else if (v === 1) {
    if (len < 112)
      return null;
    scale = BigInt(u32(b, body + 20));
    dur = u64(b, body + 24);
  } else
    return null;
  if (scale === 0n)
    return null;
  return { num: dur, den: scale };
}
function mdhd(b, body, len) {
  if (len < 4)
    return null;
  const v = b[body];
  let scale, dur;
  if (v === 0) {
    if (len < 24)
      return null;
    scale = BigInt(u32(b, body + 12));
    dur = BigInt(u32(b, body + 16));
  } else if (v === 1) {
    if (len < 36)
      return null;
    scale = BigInt(u32(b, body + 20));
    dur = u64(b, body + 24);
  } else
    return null;
  if (scale === 0n)
    return null;
  return { num: dur, den: scale };
}
function hdlr(b, body, len) {
  if (len < 12)
    return null;
  return Buffer.from(b.subarray(body + 8, body + 12)).toString("latin1");
}
var gcd = (a, c) => c === 0n ? a : gcd(c, a % c);
function mp4DurationSeconds(buf) {
  let moovBody = -1;
  let moovLen = 0;
  if (!children(buf, 0, buf.length, (t, body, len) => {
    if (t === "moov" && moovBody < 0) {
      moovBody = body;
      moovLen = len;
    }
  }))
    return null;
  if (moovBody < 0)
    return null;
  const found = [];
  const keep = (d) => {
    if (d === null)
      return false;
    found.push(d);
    return true;
  };
  let bad = false;
  let videoTracks = 0;
  const ok = children(buf, moovBody, moovBody + moovLen, (t, body, len) => {
    if (t === "mvhd") {
      if (!keep(mvhd(buf, body, len)))
        bad = true;
    } else if (t === "trak") {
      let handler = null;
      let track = null;
      let mdiaSeen = false;
      const mdiaOk = children(buf, body, body + len, (tt, bbody, blen) => {
        if (tt !== "mdia")
          return;
        mdiaSeen = true;
        const inMdia = children(buf, bbody, bbody + blen, (t3, b3, l3) => {
          if (t3 === "hdlr" && handler === null)
            handler = hdlr(buf, b3, l3);
          if (t3 === "mdhd" && track === null)
            track = mdhd(buf, b3, l3);
        });
        if (!inMdia)
          bad = true;
      });
      if (!mdiaOk || !mdiaSeen || handler === null || track === null) {
        bad = true;
        return;
      }
      if (handler === "vide")
        videoTracks++;
      if (!keep(track))
        bad = true;
    }
  });
  if (!ok || bad || videoTracks === 0 || found.length === 0)
    return null;
  const best = found.reduce((a, c) => c.num * a.den > a.num * c.den ? c : a);
  if (best.num === 0n)
    return null;
  const g = gcd(best.num, best.den);
  return { num: best.num / g, den: best.den / g };
}
// src/vendor/shared/tweet-drafts.ts
function formatTweetDraftsText(drafts) {
  return drafts.map((d, i) => {
    const pct = Math.round(d.human_score * 100);
    const gate = d.gate_score >= 1 ? "clean" : `warn(${d.violations.join(", ") || "soft"})`;
    const logic = d.logic_ok === null ? "unchecked" : d.logic_ok && d.logic_faithful ? "ok" : "flagged";
    return `Option ${i + 1} (human: ${pct}%, gate: ${gate}, logic: ${logic}):
${d.text}`;
  }).join(`

---

`);
}
// src/npm-cli.ts
import { existsSync, realpathSync } from "node:fs";
import { posix, win32 } from "node:path";
function resolveNpmCliPath(cli, deps) {
  const exists = deps.exists ?? existsSync;
  const win = deps.platform === "win32";
  const { dirname, join } = win ? win32 : posix;
  const nodeDir = dirname(deps.execPath);
  const bundled = win ? join(nodeDir, "node_modules", "npm", "bin", cli) : join(dirname(nodeDir), "lib", "node_modules", "npm", "bin", cli);
  let cliPath = bundled;
  if (!exists(cliPath)) {
    const distro = join("/usr/share/nodejs", "npm", "bin", cli);
    if (deps.platform !== "linux" || deps.execPath !== "/usr/bin/node" || !exists(distro))
      return;
    cliPath = distro;
  }
  const root = join(dirname(cliPath), "..");
  if (!exists(join(root, "package.json")) || !exists(join(root, "lib", "cli.js")))
    return;
  return cliPath;
}
function canonicalPath(p, platform) {
  const path = platform === "win32" ? win32 : posix;
  let r;
  try {
    r = process.platform === "win32" === (platform === "win32") ? realpathSync.native(p) : path.resolve(p);
  } catch {
    r = path.resolve(p);
  }
  return platform === "win32" ? r.toLowerCase() : r;
}
function hasNodeModulesBin(entry) {
  const parts = entry.split(/[\\/]+/).map((x) => x.toLowerCase());
  return parts.some((x, i) => x === "node_modules" && parts[i + 1] === ".bin");
}
var EXACT_SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
function npmChildEnv(env, execPath, project, home, platform) {
  const win = platform === "win32";
  const { delimiter, dirname, isAbsolute, sep } = win ? win32 : posix;
  const proj = canonicalPath(project, platform);
  const broad = proj === canonicalPath(home, platform) || dirname(proj) === proj;
  const projectPrefix = proj.endsWith(sep) ? proj : proj + sep;
  const out = {};
  let pathKey = "PATH";
  let oldPath = "";
  for (const [k, v] of Object.entries(env)) {
    const lk = k.toLowerCase();
    if (lk.startsWith("npm_") || lk === "node_options" || lk === "node_path")
      continue;
    if (lk === "path") {
      pathKey = k;
      oldPath = v ?? "";
      continue;
    }
    if (win && lk === "comspec")
      continue;
    out[k] = v;
  }
  if (win) {
    const sysRoot = Object.entries(env).find(([k]) => k.toLowerCase() === "systemroot")?.[1];
    const root = sysRoot && win32.isAbsolute(sysRoot) ? sysRoot : "C:\\Windows";
    const comKey = Object.keys(env).find((k) => k.toLowerCase() === "comspec") ?? "ComSpec";
    out[comKey] = win32.join(root, "System32", "cmd.exe");
  }
  const kept = oldPath.split(delimiter).filter((entry) => {
    if (!entry || !isAbsolute(entry) || hasNodeModulesBin(entry))
      return false;
    const target = canonicalPath(entry, platform);
    return !hasNodeModulesBin(target) && (broad || target !== proj && !target.startsWith(projectPrefix));
  });
  out[pathKey] = [dirname(execPath), ...kept].join(delimiter);
  return out;
}

// src/paths.ts
import { homedir } from "node:os";
import { join } from "node:path";
var FREE_PI_DIR_NAME = ".free-pi";
function getFreePiAgentDir() {
  return join(homedir(), FREE_PI_DIR_NAME, "agent");
}
function getCredentialsPath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "credentials.json");
}
function getLastSeenVersionPath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "last-seen-version");
}
function getLastSeenUpdateOfferPath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "last-seen-update-offer");
}
function getLastTipPath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "last-tip");
}
function getConfigPath() {
  return join(homedir(), FREE_PI_DIR_NAME, "config.json");
}
function getToolModePath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "tools-mode");
}
function getSecretVaultPath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "secret-vault.json");
}
function getDreamStatePath(agentDir = getFreePiAgentDir()) {
  return join(agentDir, "dream-state.json");
}

// src/self-update.ts
var NPM_ROOT_TIMEOUT_MS = 1e4;
var NPM_INSTALL_TIMEOUT_MS = 60000;
var SELF_UPDATE_BACKOFF_MS = 24 * 60 * 60 * 1000;
function selfUpdateFailurePath(stateDir) {
  return join2(stateDir, "self-update-failed.json");
}
function recordSelfUpdateFailure(stateDir, version, at = Date.now()) {
  try {
    mkdirSync(stateDir, { recursive: true });
    writeFileSync(selfUpdateFailurePath(stateDir), JSON.stringify({ version, at }));
  } catch {}
}
function selfUpdateBackedOff(stateDir, version, now) {
  try {
    const rec = JSON.parse(readFileSync(selfUpdateFailurePath(stateDir), "utf8"));
    return rec.version === version && typeof rec.at === "number" && rec.at <= now && now - rec.at < SELF_UPDATE_BACKOFF_MS;
  } catch {
    return false;
  }
}
function clearSelfUpdateFailure(stateDir) {
  try {
    rmSync(selfUpdateFailurePath(stateDir), { force: true });
  } catch {}
}
function canonicalizePath(p, platform, realpathFn = (path) => realpathSync2.native(path)) {
  const pathImpl = platform === "win32" ? win322 : posix2;
  let resolved;
  try {
    resolved = realpathFn(p);
  } catch {
    resolved = pathImpl.resolve(p);
  }
  const parsedRoot = pathImpl.parse(resolved).root;
  if (resolved.length > parsedRoot.length) {
    resolved = resolved.replace(platform === "win32" ? /[\\/]+$/ : /\/+$/, "");
  }
  return platform === "win32" ? resolved.toLowerCase() : resolved;
}
function isInsideGlobalRoot(cliRealpath, globalRoot, platform, realpathFn) {
  if (!cliRealpath || !globalRoot)
    return false;
  const normCli = canonicalizePath(cliRealpath, platform, realpathFn);
  const normRoot = canonicalizePath(globalRoot, platform, realpathFn);
  const { sep } = platform === "win32" ? win322 : posix2;
  const prefix = normRoot.endsWith(sep) ? normRoot : normRoot + sep;
  return normCli === normRoot || normCli.startsWith(prefix);
}
function isNpxCachePath(cliRealpath) {
  return /(?:^|[\\/])_npx(?:[\\/]|$)/i.test(cliRealpath);
}
function isNpxRun(env, cliRealpath) {
  return Boolean(env.npm_config_user_agent || env.npm_lifecycle_event === "npx" || env.npm_command === "exec" || isNpxCachePath(cliRealpath));
}
async function maybeSelfUpdate(action, latest, deps) {
  const fallback = () => action === "notice" ? "notice" : "blocked";
  try {
    if ("FREEPI_NO_AUTO_UPDATE" in deps.env || !deps.autoUpdateEnabled())
      return fallback();
    if (isNpxRun(deps.env, deps.cliRealpath))
      return fallback();
    if (!latest || !EXACT_SEMVER.test(latest))
      return fallback();
    const target = latest;
    if (compareVersions(target, deps.cliVersion ?? CLI_VERSION) !== 1)
      return fallback();
    const stateDir = deps.stateDir ?? getFreePiAgentDir();
    if (selfUpdateBackedOff(stateDir, target, Date.now()))
      return action === "block" ? "backed-off" : fallback();
    const execPath = deps.execPath ?? process.execPath;
    const platform = deps.platform ?? process.platform;
    const npmCli = resolveNpmCliPath("npm-cli.js", {
      execPath,
      platform,
      exists: deps.exists
    });
    if (!npmCli)
      return fallback();
    const cwd = homedir2();
    const env = npmChildEnv(deps.env, execPath, process.cwd(), cwd, platform);
    deps.log(`Updating Freepi to ${target}…`);
    const root = deps.spawn(execPath, [npmCli, "root", "-g"], { timeout: NPM_ROOT_TIMEOUT_MS, cwd, env });
    if (root.error || root.status !== 0) {
      recordSelfUpdateFailure(stateDir, target);
      return fallback();
    }
    const globalRoot = root.stdout.trim();
    const isGlobalInstall = isInsideGlobalRoot(deps.cliRealpath, globalRoot, platform, deps.realpath);
    if (!isGlobalInstall)
      return fallback();
    const install = deps.spawn(execPath, [npmCli, "install", "-g", `free-pi-cli@${target}`], {
      timeout: NPM_INSTALL_TIMEOUT_MS,
      cwd,
      env
    });
    if (install.error || install.status !== 0) {
      recordSelfUpdateFailure(stateDir, target);
      return fallback();
    }
    clearSelfUpdateFailure(stateDir);
    if (action === "notice") {
      deps.log(`updated to ${target}; applies next launch`);
      return "updated-continue";
    }
    deps.log(`updated to ${target}`);
    return "updated-exit";
  } catch {
    return fallback();
  }
}
var globalInstallChain = Promise.resolve();
function withGlobalInstallLock(fn) {
  const prev = globalInstallChain;
  let release;
  globalInstallChain = new Promise((resolve) => {
    release = resolve;
  });
  return prev.then(fn).finally(() => release());
}
function readInstalledGlobalVersion(globalRoot, platform = process.platform, readFile = (p) => readFileSync(p, "utf8")) {
  try {
    const pathImpl = platform === "win32" ? win322 : posix2;
    const pkgPath = pathImpl.join(globalRoot, "free-pi-cli", "package.json");
    const parsed = JSON.parse(readFile(pkgPath));
    return typeof parsed.version === "string" && EXACT_SEMVER.test(parsed.version) ? parsed.version : undefined;
  } catch {
    return;
  }
}
function killTimedOutChild(child, platform, spawnTaskkill) {
  if (platform === "win32" && typeof child.pid === "number" && child.pid > 0) {
    try {
      const runKill = spawnTaskkill ?? ((cmd, args, opts) => nodeSpawn(cmd, args, opts));
      const killer = runKill("taskkill", ["/T", "/F", "/PID", String(child.pid)], {
        stdio: "ignore",
        windowsHide: true
      });
      killer?.on?.("error", () => {
        try {
          child.kill?.();
        } catch {}
      });
      killer?.unref?.();
      return;
    } catch {}
  }
  try {
    child.kill?.();
  } catch {}
}
function runAsyncCommand(spawnAsync, cmd, args, opts) {
  return new Promise((resolve) => {
    let settled = false;
    let stdout = "";
    let child;
    try {
      child = spawnAsync(cmd, args, {
        cwd: opts.cwd,
        env: opts.env,
        stdio: ["ignore", "pipe", "ignore"],
        shell: false,
        windowsHide: true
      });
    } catch (err) {
      resolve({ status: null, stdout: "", error: err instanceof Error ? err : new Error(String(err)) });
      return;
    }
    const timer = setTimeout(() => {
      if (settled)
        return;
      settled = true;
      killTimedOutChild(child, opts.platform, opts.spawnTaskkill);
      resolve({ status: null, stdout, error: new Error("timeout") });
    }, opts.timeout);
    timer.unref?.();
    child.stdout?.on("data", (chunk) => {
      if (stdout.length < 64000)
        stdout += String(chunk);
    });
    child.on("error", (err) => {
      if (settled)
        return;
      settled = true;
      clearTimeout(timer);
      resolve({ status: null, stdout, error: err });
    });
    child.on("close", (code) => {
      if (settled)
        return;
      settled = true;
      clearTimeout(timer);
      resolve({ status: code, stdout });
    });
  });
}
async function startBackgroundSelfUpdate(latest, deps) {
  try {
    if ("FREEPI_NO_AUTO_UPDATE" in deps.env || !deps.autoUpdateEnabled())
      return "skipped";
    if (isNpxRun(deps.env, deps.cliRealpath))
      return "skipped";
    if (!latest || !EXACT_SEMVER.test(latest))
      return "skipped";
    if (compareVersions(latest, deps.cliVersion ?? CLI_VERSION) !== 1)
      return "skipped";
    const stateDir = deps.stateDir ?? getFreePiAgentDir();
    if (selfUpdateBackedOff(stateDir, latest, Date.now()))
      return "skipped";
    const execPath = deps.execPath ?? process.execPath;
    const platform = deps.platform ?? process.platform;
    const npmCli = resolveNpmCliPath("npm-cli.js", { execPath, platform, exists: deps.exists });
    if (!npmCli)
      return "skipped";
    const cwd = homedir2();
    const env = npmChildEnv(deps.env, execPath, process.cwd(), cwd, platform);
    const spawnAsync = deps.spawnAsync ?? ((cmd, args, opts) => nodeSpawn(cmd, args, opts));
    const root = await runAsyncCommand(spawnAsync, execPath, [npmCli, "root", "-g"], {
      cwd,
      env,
      timeout: deps.rootTimeoutMs ?? NPM_ROOT_TIMEOUT_MS,
      platform,
      spawnTaskkill: deps.spawnTaskkill
    });
    if (root.error || root.status !== 0) {
      recordSelfUpdateFailure(stateDir, latest);
      return "failed";
    }
    const globalRoot = root.stdout.trim();
    const isGlobalInstall = isInsideGlobalRoot(deps.cliRealpath, globalRoot, platform, deps.realpath);
    if (!isGlobalInstall)
      return "skipped";
    return await withGlobalInstallLock(async () => {
      const onDisk = readInstalledGlobalVersion(globalRoot, platform, deps.readFile);
      if (onDisk && compareVersions(latest, onDisk) !== 1)
        return "skipped";
      const install = await runAsyncCommand(spawnAsync, execPath, [npmCli, "install", "-g", `free-pi-cli@${latest}`], {
        cwd,
        env,
        timeout: deps.installTimeoutMs ?? NPM_INSTALL_TIMEOUT_MS,
        platform,
        spawnTaskkill: deps.spawnTaskkill
      });
      if (install.error || install.status !== 0) {
        recordSelfUpdateFailure(stateDir, latest);
        return "failed";
      }
      clearSelfUpdateFailure(stateDir);
      return "updated";
    });
  } catch {
    return "failed";
  }
}

// src/update-message.ts
var PACKAGE_DIR_PATH = /([\\/]lib[\\/]node_modules|[\\/]npm[\\/]node_modules|[\\/]nodejs[\\/]node_modules|[\\/]nvm[\\/]v[^\\/]+[\\/]node_modules|[\\/]\.bun[\\/]install[\\/]global[\\/]node_modules)[\\/]free-pi-cli([\\/]|$)/i;
function detectInstallMethod(env, cliRealpath) {
  if (env.npm_command === "exec" || env.npm_lifecycle_event === "npx" || isNpxCachePath(cliRealpath))
    return "npx";
  if (PACKAGE_DIR_PATH.test(cliRealpath))
    return "global";
  return "unknown";
}
function cacheClearUpdateLines(method, platform = process.platform) {
  if (method === "global") {
    return [
      "If it still fails, clear the npm cache and reinstall:",
      "  npm cache clean --force && npm i -g free-pi-cli@latest"
    ];
  }
  if (platform === "win32") {
    return [
      "If it still starts an old version, clear the npx cache and run it again:",
      '  cmd:        npm cache clean --force && rmdir /s /q "%LocalAppData%\\npm-cache\\_npx" 2>nul && npx --yes free-pi-cli@latest',
      '  PowerShell: npm cache clean --force; Remove-Item -Recurse -Force "$env:LOCALAPPDATA\\npm-cache\\_npx" -ErrorAction SilentlyContinue; npx --yes free-pi-cli@latest'
    ];
  }
  return [
    "If it still starts an old version, clear the npx cache and run it again:",
    "  rm -rf ~/.npm/_npx && npm cache clean --force && npx --yes free-pi-cli@latest"
  ];
}
function brokenInstallMessage(detail, method, platform = process.platform) {
  const cdHint = platform === "win32" ? "cd %USERPROFILE%" : "cd ~";
  const head = `Freepi's installation looks incomplete (${detail}). ` + `This usually happens when an npx or npm install was interrupted or partially cached.`;
  if (method === "global") {
    return [
      head,
      `From a trusted folder (for example: ${cdHint}), reinstall:`,
      "  npm i -g free-pi-cli@latest",
      ...cacheClearUpdateLines("global", platform)
    ].join(`
`);
  }
  const lines = [
    head,
    `From a trusted folder (for example: ${cdHint}), clear the cache and re-run:`,
    ...cacheClearUpdateLines("npx", platform).slice(1)
  ];
  if (method === "unknown") {
    lines.push("or, for a global install: npm cache clean --force && npm i -g free-pi-cli@latest");
  }
  return lines.join(`
`);
}
function blockUpdateMessage(info) {
  const required = info.required ?? info.latest;
  const platform = info.platform ?? process.platform;
  const cdHint = platform === "win32" ? "cd %USERPROFILE%" : "cd ~";
  const head = `free-pi-cli ${info.running} is below the required minimum${required ? ` (${required})` : ""}.` + (info.autoUpdatedTo ? ` The automatic update to ${info.autoUpdatedTo} did not take.` : "") + ` From a trusted folder (for example: ${cdHint}), run:`;
  if (info.method === "global") {
    if (info.autoUpdatedTo) {
      return `${head}
  npm i -g free-pi-cli@latest
${cacheClearUpdateLines("global", platform).join(`
`)}`;
    }
    return `${head}
  npm i -g free-pi-cli@latest`;
  }
  if (info.method === "npx") {
    return `${head}
  npx --yes free-pi-cli@latest
${cacheClearUpdateLines("npx", platform).join(`
`)}`;
  }
  return `${head}
  npx --yes free-pi-cli@latest
or, for a global install: npm i -g free-pi-cli@latest
${cacheClearUpdateLines("npx", platform).join(`
`)}`;
}

export { string, number, boolean, _null, array, object, strictObject, union, discriminatedUnion, record, _enum, literal, parseSignupSrc, ASKED_SIGNUP_SRCS, parseReferralCode, GithubDeviceResponseSchema, AuthTokenResponseSchema, ConnectStartResponseSchema, GuestStartResponseSchema, GRAVITY_CONTEXT_HEADER, AD_TOKEN_HEADER, GRAVITY_CONTEXT_MAX_BYTES, AD_CONTEXT_HEADER, AD_CONTEXT_MAX_CHARS, AD_CONTEXT_OPT_OUT, ClientVersionResponseSchema, SessionResetResponseSchema, BugReportResponseSchema, MeReferralResponseSchema, ReferralStatusResponseSchema, ToolVideoModelsResponseSchema, assertExhaustiveErrorCode, compareVersions, usdToMicros, CREDITS_PER_USD, MICROS_PER_CREDIT, usdToCredits, nextUtcMidnight, formatRefillLocal, formatVisibleAllowanceLine, formatVisibleAllowanceStatus, formatLowAllowanceWarning, formatCreditsLeftLine, SLOW_LANE_NOTICE, SLOW_LANE_METER_LINE, formatLimitNotice, HIVE_MAX_PROMPT_CHARS, HIVE_MAX_ASSISTANT_CHARS, HiveEntrySchema, HiveAuthFrameSchema, HiveServerToHostSchema, HiveClassifyResponseSchema, formatTieredFooter, formatTieredUsageLines, formatTieredModelStatus, premiumExpiryWarning, CHANGELOG_HIGHLIGHTS, highlightsFor, whatsNewSince, mp4DurationSeconds, formatTweetDraftsText, resolveNpmCliPath, EXACT_SEMVER, npmChildEnv, getFreePiAgentDir, getCredentialsPath, getLastSeenVersionPath, getLastSeenUpdateOfferPath, getLastTipPath, getConfigPath, getToolModePath, getSecretVaultPath, getDreamStatePath, maybeSelfUpdate, withGlobalInstallLock, startBackgroundSelfUpdate, detectInstallMethod, brokenInstallMessage, blockUpdateMessage };
