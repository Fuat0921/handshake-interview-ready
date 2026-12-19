/// <reference lib="webworker" />

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (name: string, value: unknown) => void;
    delete: (name: string) => void;
  };
}

interface WorkerRequest {
  id: string;
  type: 'init' | 'run';
  payload?: {
    userCode: string;
    functionName: string;
    tests: Array<{
      id: string;
      label: string;
      args: unknown[];
      expected: unknown;
      isHidden: boolean;
      isBoundary: boolean;
      displayInput: string;
      displayExpected: string;
    }>;
    comparisonMode: string;
    pythonSetupCode?: string;
    pythonInvokeTemplate?: string;
  };
}

const PYODIDE_CDN_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';

let pyodidePromise: Promise<PyodideInstance> | null = null;

async function ensurePyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      self.postMessage({ type: 'status', status: 'loading', message: 'Loading Python runtime (Pyodide WebAssembly)...' });
      const mod = (await import(/* @vite-ignore */ `${PYODIDE_CDN_URL}pyodide.mjs`)) as {
        loadPyodide: (config: { indexURL: string }) => Promise<PyodideInstance>;
      };
      const py = await mod.loadPyodide({ indexURL: PYODIDE_CDN_URL });
      self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 runtime ready' });
      return py;
    })().catch((err: unknown) => {
      pyodidePromise = null;
      throw err;
    });
  }
  return pyodidePromise;
}

const HARNESS_PYTHON = `
import json, sys, io, time, traceback, copy, math

def __hs_compare(actual, expected, mode):
    if mode == "float_tol":
        if isinstance(actual, list) and isinstance(expected, list):
            if len(actual) != len(expected):
                return False
            return all(__hs_compare(a, e, mode) for a, e in zip(actual, expected))
        if isinstance(actual, (int, float)) and isinstance(expected, (int, float)):
            if isinstance(actual, bool) or isinstance(expected, bool):
                return False
            return math.isfinite(actual) and math.isclose(float(actual), float(expected), rel_tol=1e-4, abs_tol=1e-4)
        return False
    if mode == "unordered_string_lists":
        if not isinstance(actual, list) or not isinstance(expected, list):
            return False
        try:
            norm_a = sorted([sorted(x) if isinstance(x, list) else x for x in actual])
            norm_e = sorted([sorted(x) if isinstance(x, list) else x for x in expected])
            return norm_a == norm_e
        except Exception:
            return False
    if mode == "unordered_ints":
        if not isinstance(actual, list) or not isinstance(expected, list):
            return False
        try:
            return sorted(actual) == sorted(expected)
        except Exception:
            return False
    if mode == "exact" or mode == "matrix_exact":
        # Avoid True == 1 and False == 0 false positives
        if isinstance(expected, bool):
            return isinstance(actual, bool) and actual == expected
        if isinstance(actual, bool):
            return False
        if isinstance(expected, list) and isinstance(actual, list):
            if len(expected) != len(actual):
                return False
            return all(__hs_compare(a, e, mode) for a, e in zip(actual, expected))
        if isinstance(expected, dict) and isinstance(actual, dict):
            if set(expected.keys()) != set(actual.keys()):
                return False
            return all(__hs_compare(actual[k], expected[k], mode) for k in expected)
        return actual == expected
    return actual == expected

def __hs_format(val):
    try:
        text = json.dumps(val)
    except Exception:
        text = repr(val)
    if len(text) > 500:
        return text[:497] + "..."
    return text

def __hs_execute(payload_json):
    payload = json.loads(payload_json)
    user_code = payload["userCode"]
    fn_name = payload["functionName"]
    tests = payload["tests"]
    comp_mode = payload.get("comparisonMode", "exact")
    setup_code = payload.get("pythonSetupCode", "") or ""
    invoke_tpl = payload.get("pythonInvokeTemplate", "") or ""

    stdout_buf = io.StringIO()
    old_stdout = sys.stdout
    sys.stdout = stdout_buf

    namespace = {"__name__": "__main__"}
    t_start = time.perf_counter()

    try:
        if setup_code.strip():
            exec(compile(setup_code, "<harness_setup>", "exec"), namespace)
        compiled = compile(user_code, "<student_solution>", "exec")
    except SyntaxError as exc:
        sys.stdout = old_stdout
        tb = traceback.format_exception_only(type(exc), exc)
        msg = f"{type(exc).__name__}: {exc.msg} (line {exc.lineno})"
        return json.dumps({
            "status": "syntax_error",
            "results": [],
            "stdout": stdout_buf.getvalue(),
            "errorMessage": msg + "\\n" + "".join(tb).strip(),
            "totalRuntimeMs": round((time.perf_counter() - t_start) * 1000, 2)
        })
    except Exception as exc:
        sys.stdout = old_stdout
        return json.dumps({
            "status": "runtime_error",
            "results": [],
            "stdout": stdout_buf.getvalue(),
            "errorMessage": traceback.format_exc(limit=4),
            "totalRuntimeMs": round((time.perf_counter() - t_start) * 1000, 2)
        })

    try:
        exec(compiled, namespace)
    except Exception as exc:
        sys.stdout = old_stdout
        return json.dumps({
            "status": "runtime_error",
            "results": [],
            "stdout": stdout_buf.getvalue(),
            "errorMessage": f"{type(exc).__name__}: {exc}\\n" + traceback.format_exc(limit=4),
            "totalRuntimeMs": round((time.perf_counter() - t_start) * 1000, 2)
        })

    if fn_name not in namespace or not callable(namespace[fn_name]):
        sys.stdout = old_stdout
        return json.dumps({
            "status": "validation_error",
            "results": [],
            "stdout": stdout_buf.getvalue(),
            "errorMessage": f"Expected a callable function or class named '{fn_name}', but it was not found. Keep the starter signature intact.",
            "totalRuntimeMs": round((time.perf_counter() - t_start) * 1000, 2)
        })

    results = []
    for t in tests:
        case_start = time.perf_counter()
        args_copy = copy.deepcopy(t["args"])
        expected = t["expected"]
        try:
            if invoke_tpl.strip():
                namespace["__hs_args"] = args_copy
                namespace["__hs_result"] = None
                exec(compile(invoke_tpl, "<harness_invoke>", "exec"), namespace)
                actual = namespace["__hs_result"]
            else:
                actual = namespace[fn_name](*args_copy)
            passed = bool(__hs_compare(actual, expected, comp_mode))
            results.append({
                "testId": t["id"],
                "label": t["label"],
                "isHidden": bool(t["isHidden"]),
                "isBoundary": bool(t["isBoundary"]),
                "passed": passed,
                "inputDisplay": t["displayInput"],
                "expectedDisplay": t["displayExpected"],
                "actualDisplay": __hs_format(actual),
                "runtimeMs": round((time.perf_counter() - case_start) * 1000, 2)
            })
        except Exception as exc:
            results.append({
                "testId": t["id"],
                "label": t["label"],
                "isHidden": bool(t["isHidden"]),
                "isBoundary": bool(t["isBoundary"]),
                "passed": False,
                "inputDisplay": t["displayInput"],
                "expectedDisplay": t["displayExpected"],
                "actualDisplay": "Error",
                "error": f"{type(exc).__name__}: {exc}",
                "runtimeMs": round((time.perf_counter() - case_start) * 1000, 2)
            })

    sys.stdout = old_stdout
    out_text = stdout_buf.getvalue()
    if len(out_text) > 4000:
        out_text = out_text[:3997] + "..."
    return json.dumps({
        "status": "ok",
        "results": results,
        "stdout": out_text,
        "totalRuntimeMs": round((time.perf_counter() - t_start) * 1000, 2)
    })
`;

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  try {
    const py = await ensurePyodide();
    if (req.type === 'init') {
      self.postMessage({ id: req.id, type: 'init_ok' });
      return;
    }

    if (req.type === 'run' && req.payload) {
      await py.runPythonAsync(HARNESS_PYTHON);
      py.globals.set('__hs_payload_json', JSON.stringify(req.payload));
      const rawJson = (await py.runPythonAsync('__hs_execute(__hs_payload_json)')) as string;
      py.globals.delete('__hs_payload_json');
      const parsed = JSON.parse(rawJson) as Record<string, unknown>;
      self.postMessage({ id: req.id, type: 'run_ok', result: parsed });
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    self.postMessage({
      id: req.id,
      type: 'error',
      error: msg,
    });
  }
});
