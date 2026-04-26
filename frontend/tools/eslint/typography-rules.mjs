const forbiddenTags = new Set([
  'p',
  'span',
  'label',
  'small',
  'strong',
  'em',
  'a',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
]);

function isTypographyElement(node) {
  if (!node || node.type !== 'JSXElement') {
    return false;
  }
  const nameNode = node.openingElement?.name;
  return nameNode?.type === 'JSXIdentifier' && nameNode.name === 'Typography';
}

function hasTypographyAncestor(ancestors) {
  for (let i = ancestors.length - 1; i >= 0; i -= 1) {
    const ancestor = ancestors[i];
    if (isTypographyElement(ancestor)) {
      return true;
    }
  }
  return false;
}

function isTranslationCall(node) {
  if (!node) {
    return false;
  }
  if (node.type === 'CallExpression') {
    if (node.callee?.type === 'Identifier' && node.callee.name === 't') {
      return true;
    }
    if (node.callee?.type === 'MemberExpression') {
      const prop = node.callee.property;
      if (prop?.type === 'Identifier' && prop.name === 't') {
        return true;
      }
    }
  }
  return false;
}

function isStringLiteralExpression(node) {
  if (!node) {
    return false;
  }
  if (node.type === 'Literal' && typeof node.value === 'string') {
    return node.value.trim().length > 0;
  }
  if (node.type === 'TemplateLiteral') {
    if (node.expressions.length > 0) {
      return false;
    }
    return node.quasis.some((quasi) => quasi.value.cooked.trim().length > 0);
  }
  return false;
}

const colorLiteralRegex = /#([0-9a-fA-F]{3,8})\b|rgba?\(|hsla?\(/;
const tailwindColorPrefixes = new Set([
  'bg',
  'text',
  'border',
  'from',
  'via',
  'to',
  'ring',
  'stroke',
  'fill',
]);
const tailwindColorNames = new Set([
  'black',
  'white',
  'red',
  'green',
  'blue',
  'yellow',
  'orange',
  'purple',
  'pink',
  'emerald',
  'sky',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'lime',
  'teal',
  'cyan',
  'indigo',
  'violet',
  'fuchsia',
  'rose',
  'amber',
]);

function hasTailwindColorClass(value) {
  if (!value) {
    return false;
  }
  const tokens = value.split(/\s+/);
  for (const token of tokens) {
    if (!token) {
      continue;
    }
    const withoutVariants = token.split(':').pop() ?? token;
    const stripped = withoutVariants.startsWith('!')
      ? withoutVariants.slice(1)
      : withoutVariants;
    const parts = stripped.split('-');
    const prefix = parts[0];
    if (!tailwindColorPrefixes.has(prefix)) {
      continue;
    }
    const suffix = stripped.slice(prefix.length + 1);
    if (!suffix) {
      continue;
    }
    if (suffix.startsWith('[')) {
      return true;
    }
    if (tailwindColorNames.has(suffix)) {
      return true;
    }
    if (/^[a-z]+-\d{1,3}$/.test(suffix)) {
      return true;
    }
  }
  return false;
}

export const rules = {
  'typography-only-text': {
    meta: {
      type: 'problem',
      docs: {
        description:
          'Require all text nodes to live under the Typography component and disallow raw text elements.',
      },
      messages: {
        noRawText:
          'Wrap text nodes in the Typography component (no raw text outside Typography).',
        noRawTextElement:
          'Use the Typography component instead of raw text elements ({{tag}}).',
        noStringExpression:
          'Wrap string literals in the Typography component (no raw text outside Typography).',
      },
      schema: [],
    },
    create(context) {
      const sourceCode = context.getSourceCode();
      const getAncestors = (node) => sourceCode.getAncestors(node);
      return {
        JSXText(node) {
          if (!node.value || node.value.trim().length === 0) {
            return;
          }
          const ancestors = getAncestors(node);
          if (!hasTypographyAncestor(ancestors)) {
            context.report({ node, messageId: 'noRawText' });
          }
        },
        JSXExpressionContainer(node) {
          const ancestors = getAncestors(node);
          if (hasTypographyAncestor(ancestors)) {
            return;
          }
          if (isStringLiteralExpression(node.expression)) {
            context.report({ node, messageId: 'noStringExpression' });
          }
        },
        JSXElement(node) {
          const nameNode = node.openingElement?.name;
          if (nameNode?.type !== 'JSXIdentifier') {
            return;
          }
          const tagName = nameNode.name;
          if (forbiddenTags.has(tagName)) {
            context.report({
              node: nameNode,
              messageId: 'noRawTextElement',
              data: { tag: tagName },
            });
          }
        },
      };
    },
  },
  'no-raw-color-literals': {
    meta: {
      type: 'problem',
      docs: {
        description: 'Disallow raw color literals in code; use tokens instead.',
      },
      messages: {
        noRawColor:
          'Use design tokens for colors (no raw hex/rgb/hsl literals).',
      },
      schema: [],
    },
    create(context) {
      const filename = context.getFilename();
      const normalized = filename.replace(/\\/g, '/');
      if (normalized.includes('/libs/ui/src/lib/tokens/design.ts')) {
        return {};
      }
      return {
        Literal(node) {
          if (typeof node.value !== 'string') {
            return;
          }
          if (colorLiteralRegex.test(node.value)) {
            context.report({ node, messageId: 'noRawColor' });
          }
        },
        TemplateLiteral(node) {
          if (node.expressions.length > 0) {
            return;
          }
          const combined = node.quasis.map((q) => q.value.cooked).join('');
          if (colorLiteralRegex.test(combined)) {
            context.report({ node, messageId: 'noRawColor' });
          }
        },
        JSXAttribute(node) {
          if (node.name?.name !== 'className') {
            return;
          }
          const value = node.value;
          if (!value) {
            return;
          }
          if (value.type === 'Literal' && typeof value.value === 'string') {
            if (hasTailwindColorClass(value.value)) {
              context.report({ node: value, messageId: 'noRawColor' });
            }
            return;
          }
          if (value.type === 'JSXExpressionContainer') {
            const expr = value.expression;
            if (expr.type === 'Literal' && typeof expr.value === 'string') {
              if (hasTailwindColorClass(expr.value)) {
                context.report({ node: value, messageId: 'noRawColor' });
              }
            }
            if (
              expr.type === 'TemplateLiteral' &&
              expr.expressions.length === 0
            ) {
              const combined = expr.quasis.map((q) => q.value.cooked).join('');
              if (hasTailwindColorClass(combined)) {
                context.report({ node: value, messageId: 'noRawColor' });
              }
            }
          }
        },
      };
    },
  },
  'component-max-lines': {
    meta: {
      type: 'problem',
      docs: {
        description:
          'Enforce a 200-line maximum for React component files. Split into a same-named folder when exceeded.',
      },
      messages: {
        tooLong:
          'React component files must be 200 lines or fewer. Split this component into a same-named folder and refactor (current: {{count}} lines).',
      },
      schema: [],
    },
    create(context) {
      const sourceCode = context.getSourceCode();
      let hasJSX = false;
      return {
        JSXElement() {
          hasJSX = true;
        },
        'Program:exit'(node) {
          if (!hasJSX) {
            return;
          }
          const lineCount = sourceCode.lines.length;
          if (lineCount > 200) {
            context.report({
              node,
              messageId: 'tooLong',
              data: { count: lineCount },
            });
          }
        },
      };
    },
  },
  'no-inline-api-paths': {
    meta: {
      type: 'problem',
      docs: {
        description:
          'Disallow inline API path strings in api folders; use path.ts constants instead.',
      },
      messages: {
        noInlinePath:
          'Do not use inline API path strings in api files. Use path.ts constants instead.',
      },
      schema: [],
    },
    create(context) {
      const filename = context.getFilename();
      const normalized = filename.replace(/\\/g, '/');
      const isApiFile =
        normalized.includes('/api/') && normalized.endsWith('.ts');
      const isPathFile =
        normalized.endsWith('/api/path.ts') ||
        normalized.endsWith('/libs/api/src/path.ts');
      const isSharedApiIndex = normalized.endsWith('/libs/api/src/index.ts');
      const isBaseApiFile = normalized.endsWith('/libs/api/src/base-api.ts');
      if (!isApiFile || isPathFile || isSharedApiIndex || isBaseApiFile) {
        return {};
      }
      return {
        Literal(node) {
          if (typeof node.value !== 'string') {
            return;
          }
          if (node.value.startsWith('/') || node.value.startsWith('http')) {
            context.report({ node, messageId: 'noInlinePath' });
          }
        },
        TemplateLiteral(node) {
          if (node.expressions.length > 0) {
            return;
          }
          const combined = node.quasis.map((q) => q.value.cooked).join('');
          if (combined.startsWith('/') || combined.startsWith('http')) {
            context.report({ node, messageId: 'noInlinePath' });
          }
        },
      };
    },
  },
  'interfaces-require-dts': {
    meta: {
      type: 'problem',
      docs: {
        description: 'Interfaces folders must contain .d.ts files only.',
      },
      messages: {
        requireDts: 'Interfaces files must use the .d.ts extension.',
      },
      schema: [],
    },
    create(context) {
      const filename = context.getFilename();
      const normalized = filename.replace(/\\/g, '/');
      if (!normalized.includes('/interfaces/')) {
        return {};
      }
      if (normalized.endsWith('.d.ts')) {
        return {};
      }
      return {
        Program(node) {
          context.report({ node, messageId: 'requireDts' });
        },
      };
    },
  },
  'require-permission-guard': {
    meta: {
      type: 'problem',
      docs: {
        description:
          'Routes and navigation must use permission guards or checks.',
      },
      messages: {
        requireGuard:
          'Add PermissionGate or usePermissionChecker when defining routes or nav links.',
      },
      schema: [],
    },
    create(context) {
      const filename = context.getFilename();
      const normalized = filename.replace(/\\/g, '/');
      const isAppFile =
        normalized.endsWith('/app.tsx') || normalized.endsWith('/app-nav.tsx');
      if (!isAppFile) {
        return {};
      }

      let usesNavOrRoutes = false;
      let hasPermissionImport = false;

      return {
        ImportDeclaration(node) {
          const sourceValue = node.source?.value;
          if (sourceValue === 'react-router-dom') {
            for (const spec of node.specifiers ?? []) {
              if (spec.type !== 'ImportSpecifier') continue;
              const name = spec.imported?.name;
              if (name === 'NavLink' || name === 'Route' || name === 'Routes') {
                usesNavOrRoutes = true;
              }
            }
          }
          if (sourceValue === '@frontend-nx2/store') {
            for (const spec of node.specifiers ?? []) {
              if (spec.type !== 'ImportSpecifier') continue;
              if (
                spec.imported?.name === 'usePermissionChecker' ||
                spec.imported?.name === 'PermissionGate'
              ) {
                hasPermissionImport = true;
              }
            }
          }
        },
        'Program:exit'(node) {
          if (!usesNavOrRoutes) return;
          if (!hasPermissionImport) {
            context.report({ node, messageId: 'requireGuard' });
          }
        },
      };
    },
  },
  'i18n-require-t': {
    meta: {
      type: 'problem',
      docs: {
        description:
          'Require translated strings inside Typography (use t() or Trans).',
      },
      messages: {
        requireT:
          'Use the i18n t() function (or Trans) for text content inside Typography.',
      },
      schema: [],
    },
    create(context) {
      const sourceCode = context.getSourceCode();
      const getAncestors = (node) => sourceCode.getAncestors(node);
      return {
        JSXText(node) {
          if (!node.value || node.value.trim().length === 0) {
            return;
          }
          const ancestors = getAncestors(node);
          if (hasTypographyAncestor(ancestors)) {
            context.report({ node, messageId: 'requireT' });
          }
        },
        JSXExpressionContainer(node) {
          const ancestors = getAncestors(node);
          if (!hasTypographyAncestor(ancestors)) {
            return;
          }
          const expr = node.expression;
          if (isStringLiteralExpression(expr)) {
            context.report({ node, messageId: 'requireT' });
            return;
          }
          if (expr.type === 'JSXElement') {
            return;
          }
          if (!isTranslationCall(expr)) {
            return;
          }
        },
      };
    },
  },
};
