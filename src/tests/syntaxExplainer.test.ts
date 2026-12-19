import { describe, it, expect } from 'vitest';
import { explainPythonError } from '../services/codeRunner/syntaxExplainer';

describe('explainPythonError', () => {
  it('explains missing colon SyntaxError', () => {
    const hint = explainPythonError("SyntaxError: expected ':' (line 2)");
    expect(hint).toContain('colon');
  });

  it('explains IndentationError', () => {
    const hint = explainPythonError('IndentationError: expected an indented block');
    expect(hint).toContain('indentation');
  });

  it('explains NameError and IndexError', () => {
    expect(explainPythonError("NameError: name 'foo' is not defined")).toContain('defined');
    expect(explainPythonError('IndexError: list index out of range')).toContain('position');
  });

  it('explains RecursionError', () => {
    expect(explainPythonError('RecursionError: maximum recursion depth exceeded')).toContain('base case');
  });
});
