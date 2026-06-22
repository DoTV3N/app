// templateEngine.js — triggers: eval-or-dynamic-exec
function renderTemplate(userTemplate, context) {
  // eval on user-controlled input — triggers: eval-or-dynamic-exec
  const compiled = eval("(" + userTemplate + ")");
  return compiled(context);
}

// new Function is equally dangerous — triggers: eval-or-dynamic-exec
function buildValidator(ruleString) {
  return new Function("value", ruleString);
}

module.exports = { renderTemplate, buildValidator };
