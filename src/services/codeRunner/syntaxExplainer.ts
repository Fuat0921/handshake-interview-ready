export function explainPythonError(errorMessage: string): string | undefined {
  if (!errorMessage) return undefined;

  if (errorMessage.includes('SyntaxError')) {
    if (errorMessage.includes('expected \':\'') || errorMessage.includes("expected ':'")) {
      return 'Check for a missing colon (:) at the end of a def, if, elif, else, for, or while statement.';
    }
    if (errorMessage.includes('was never closed') || errorMessage.includes('unexpected EOF')) {
      return 'Looks like a parenthesis (, bracket [, brace {, or quote is missing its closing match.';
    }
    return 'Python could not parse your code. Double-check punctuation, colons, parentheses, and matching quotes near the highlighted line.';
  }

  if (errorMessage.includes('IndentationError') || errorMessage.includes('TabError')) {
    return 'Python uses indentation to group code blocks. Keep indentation consistent (4 spaces per level) and avoid mixing tabs and spaces.';
  }

  if (errorMessage.includes('NameError')) {
    return 'A variable or function name was used before being defined. Check spelling, capitalization, and whether it is defined inside the function scope.';
  }

  if (errorMessage.includes('TypeError')) {
    return 'An operation received an unexpected data type (for example, adding a string to an int, indexing None, or passing the wrong number of arguments).';
  }

  if (errorMessage.includes('IndexError')) {
    return 'Your code tried to access a list or string position that does not exist. Check empty-input handling and loop bounds (< len(...)).';
  }

  if (errorMessage.includes('KeyError')) {
    return 'You looked up a dictionary key that does not exist yet. Consider using .get(key, default) or checking `if key in d:` first.';
  }

  if (errorMessage.includes('ZeroDivisionError')) {
    return 'Your code attempted to divide by zero. Guard denominators before dividing (especially for empty or zero-valued inputs).';
  }

  if (errorMessage.includes('RecursionError')) {
    return 'Maximum recursion depth exceeded. Verify your base case stops recursion cleanly for every valid input.';
  }

  if (errorMessage.includes('AttributeError')) {
    return 'An object does not have that method or attribute (often because a variable is None instead of a list, node, or dict).';
  }

  return undefined;
}
