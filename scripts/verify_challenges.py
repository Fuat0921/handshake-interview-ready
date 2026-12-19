#!/usr/bin/env python3
"""
Verifies every single coding challenge in src/data/challenges/*.ts by loading
them via Vite/esbuild or Node and executing EVERY reference solution against
ALL visible + hidden test cases in real Python 3.
Also verifies:
- Starter code parses cleanly (no SyntaxError)
- Every challenge has >= 3 visible tests and >= 5 hidden tests
- Incorrect solution fails properly
- Syntax errors are caught
"""
import copy
import json
import math
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def compare(actual, expected, mode):
    if mode == "float_tol":
        if isinstance(actual, list) and isinstance(expected, list):
            return len(actual) == len(expected) and all(
                compare(a, e, mode) for a, e in zip(actual, expected)
            )
        if isinstance(actual, (int, float)) and isinstance(expected, (int, float)):
            if isinstance(actual, bool) or isinstance(expected, bool):
                return False
            return math.isfinite(actual) and math.isclose(
                float(actual), float(expected), rel_tol=1e-4, abs_tol=1e-4
            )
        return False
    if mode == "unordered_string_lists":
        if not isinstance(actual, list) or not isinstance(expected, list):
            return False
        norm_a = sorted([sorted(x) if isinstance(x, list) else x for x in actual])
        norm_e = sorted([sorted(x) if isinstance(x, list) else x for x in expected])
        return norm_a == norm_e
    if mode == "unordered_ints":
        if not isinstance(actual, list) or not isinstance(expected, list):
            return False
        return sorted(actual) == sorted(expected)
    if isinstance(expected, bool):
        return isinstance(actual, bool) and actual == expected
    if isinstance(actual, bool):
        return False
    if isinstance(expected, list) and isinstance(actual, list):
        return len(expected) == len(actual) and all(
            compare(a, e, mode) for a, e in zip(actual, expected)
        )
    if isinstance(expected, dict) and isinstance(actual, dict):
        return set(expected.keys()) == set(actual.keys()) and all(
            compare(actual[k], expected[k], mode) for k in expected
        )
    return actual == expected


def export_challenges_json():
    # Use esbuild (bundled inside vite/node_modules) to bundle index.ts and dump JSON
    script = """
import { ALL_CHALLENGES } from './src/data/challenges/index.ts';
console.log(JSON.stringify(ALL_CHALLENGES));
"""
    with tempfile.NamedTemporaryFile("w", suffix=".mjs", dir=ROOT, delete=False) as tf:
        tf.write(script)
        entry = Path(tf.name)
    out_file = ROOT / ".verify_bundle.mjs"
    try:
        subprocess.run(
            [
                str(ROOT / "node_modules/.bin/esbuild"),
                str(entry),
                "--bundle",
                "--platform=node",
                "--format=esm",
                f"--outfile={out_file}",
            ],
            check=True,
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        res = subprocess.run(
            ["node", str(out_file)],
            check=True,
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        return json.loads(res.stdout)
    finally:
        entry.unlink(missing_ok=True)
        out_file.unlink(missing_ok=True)


def main():
    challenges = export_challenges_json()
    print(f"Loaded {len(challenges)} challenges across companies.")
    total_tests = 0
    failures = []
    by_company = {}

    for ch in challenges:
        cid = ch["id"]
        company = ch["companyId"]
        by_company[company] = by_company.get(company, 0) + 1
        fn_name = ch["functionName"]
        mode = ch.get("comparisonMode", "exact")
        visible = ch["visibleTests"]
        hidden = ch["hiddenTests"]

        if len(visible) < 3:
            failures.append(f"{cid}: expected >= 3 visible tests, got {len(visible)}")
        if len(hidden) < 5:
            failures.append(f"{cid}: expected >= 5 hidden tests, got {len(hidden)}")
        if len(ch["hints"]) != 3:
            failures.append(f"{cid}: expected 3 hints, got {len(ch['hints'])}")

        # 1. Starter code must parse cleanly
        try:
            compile(ch["starterCode"], f"<{cid}:starter>", "exec")
        except SyntaxError as exc:
            failures.append(f"{cid}: starter code SyntaxError: {exc}")

        # 2. Reference solution must parse and pass ALL tests
        ns = {}
        try:
            exec(compile(ch["referenceSolution"], f"<{cid}:ref>", "exec"), ns)
        except Exception as exc:
            failures.append(f"{cid}: reference solution failed to load: {exc}")
            continue

        fn = ns.get(fn_name)
        if not callable(fn):
            failures.append(f"{cid}: function '{fn_name}' not found in reference solution")
            continue

        for label, group in (("visible", visible), ("hidden", hidden)):
            for t in group:
                total_tests += 1
                args_copy = copy.deepcopy(t["args"])
                try:
                    actual = fn(*args_copy)
                except Exception as exc:
                    failures.append(f"{cid} [{label}:{t['id']}] exception: {exc}")
                    continue
                if not compare(actual, t["expected"], mode):
                    failures.append(
                        f"{cid} [{label}:{t['id']}] mismatch: got {actual!r}, expected {t['expected']!r}"
                    )

        # 3. Verify a dummy incorrect solution does NOT falsely pass all tests
        wrong_code = f"def {fn_name}(*args, **kwargs):\n    return '__WRONG_SENTINEL__'\n"
        wrong_ns = {}
        exec(wrong_code, wrong_ns)
        wrong_fn = wrong_ns[fn_name]
        wrong_passed = all(
            compare(wrong_fn(*copy.deepcopy(t["args"])), t["expected"], mode)
            for t in (visible + hidden)
        )
        if wrong_passed:
            failures.append(f"{cid}: sentinel wrong solution passed all tests!")

    print("Challenges per company:", json.dumps(by_company, sort_keys=True))
    print(f"Executed {total_tests} test cases (visible + hidden).")
    if failures:
        print(f"FAILED ({len(failures)} issues):")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print("ALL CHALLENGES & TEST CASES PASSED!")


if __name__ == "__main__":
    main()
