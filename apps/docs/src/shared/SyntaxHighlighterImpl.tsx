import { Fragment, useEffect, useState, type CSSProperties } from "react";
import {
  createCssVariablesTheme,
  createHighlighterCore,
  type ThemedToken,
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { Box } from "velune/react";
import type {
  CodeLanguage,
  SyntaxHighlighterProps,
} from "./SyntaxHighlighter";

const syntaxThemeName = "velune-css-variables";
const syntaxTheme = createCssVariablesTheme({
  name: syntaxThemeName,
  variablePrefix: "--syntax-",
  variableDefaults: {
    background: "var(--color-surface-mist)",
    foreground: "var(--color-text-primary)",
    "token-comment": "var(--color-text-secondary)",
    "token-string": "var(--color-text-primary)",
    "token-constant": "var(--color-text-primary)",
    "token-keyword": "var(--color-text-primary)",
    "token-parameter": "var(--color-text-primary)",
    "token-function": "var(--color-text-primary)",
    "token-string-expression": "var(--color-text-primary)",
    "token-punctuation": "var(--color-text-secondary)",
    "token-link": "var(--color-text-primary)",
    "token-inserted": "var(--color-text-primary)",
    "token-deleted": "var(--color-text-primary)",
    "token-changed": "var(--color-text-primary)",
  },
});

const highlighterPromise = createHighlighterCore({
  themes: [syntaxTheme],
  langs: [],
  engine: createJavaScriptRegexEngine(),
});

const languageLoaders = {
  bash: () => import("shiki/langs/bash.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  ts: () => import("shiki/langs/typescript.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
} satisfies Record<CodeLanguage, () => Promise<{ default: unknown }>>;

const languageLoadPromises = new Map<CodeLanguage, Promise<void>>();
const tokenCache = new Map<string, ThemedToken[][]>();

function ensureLanguage(language: CodeLanguage) {
  const existing = languageLoadPromises.get(language);
  if (existing) return existing;

  const pending = Promise.all([highlighterPromise, languageLoaders[language]()]).then(
    async ([highlighter, module]) => {
      await highlighter.loadLanguage(...module.default);
    },
  );
  languageLoadPromises.set(language, pending);
  return pending;
}

export async function highlightCode(code: string, language: CodeLanguage) {
  const key = tokenCacheKey(code, language);
  const cached = tokenCache.get(key);
  if (cached) return cached;

  const [highlighter] = await Promise.all([
    highlighterPromise,
    ensureLanguage(language),
  ]);
  const tokens = highlighter.codeToTokens(code, {
    lang: language,
    theme: syntaxThemeName,
  }).tokens;
  tokenCache.set(key, tokens);
  return tokens;
}

function tokenCacheKey(code: string, language: CodeLanguage) {
  return `${language}\0${code}`;
}

function useHighlightedTokens(code: string, language: CodeLanguage) {
  const key = tokenCacheKey(code, language);
  const [state, setState] = useState<{
    key: string;
    tokens: ThemedToken[][] | undefined;
  }>(() => ({ key, tokens: tokenCache.get(key) }));
  const tokens = state.key === key ? state.tokens : tokenCache.get(key);

  useEffect(() => {
    const cached = tokenCache.get(key);
    if (cached) {
      setState({ key, tokens: cached });
      return;
    }

    let active = true;
    void highlightCode(code, language).then((highlighted) => {
      if (active) setState({ key, tokens: highlighted });
    });

    return () => {
      active = false;
    };
  }, [code, key, language]);

  return tokens;
}

function tokenStyle(token: ThemedToken): CSSProperties {
  const fontStyle = token.fontStyle ?? 0;
  return {
    color: token.color,
    fontStyle: fontStyle & 1 ? "italic" : undefined,
    fontWeight: fontStyle & 2 ? "var(--font-weight-semibold)" : undefined,
    textDecoration: fontStyle & 4 ? "underline" : undefined,
  };
}

function TokenLines({
  code,
  language,
}: {
  code: string;
  language: CodeLanguage;
}) {
  const tokens = useHighlightedTokens(code, language);
  if (!tokens) return code;

  return tokens.map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {line.map((token, tokenIndex) => (
        <Box
          as="span"
          key={`${token.offset}-${tokenIndex}`}
          className="shiki-token"
          style={tokenStyle(token)}
        >
          {token.content}
        </Box>
      ))}
      {lineIndex < tokens.length - 1 ? "\n" : null}
    </Fragment>
  ));
}

export function SyntaxHighlighterImpl({
  code,
  language = "tsx",
  className = "",
  ariaLabel,
}: SyntaxHighlighterProps) {
  return (
    <Box
      as="pre"
      tabIndex={0}
      aria-label={ariaLabel}
      className={`shiki language-${language} m-gs-0 overflow-auto rounded-gs-sm border border-gs-border-default bg-gs-surface-mist text-gs-sm ${className}`}
    >
      <Box as="code">
        <TokenLines code={code} language={language} />
      </Box>
    </Box>
  );
}

export function InlineSyntaxHighlighterImpl({
  code,
  language = "tsx",
  className = "",
}: SyntaxHighlighterProps) {
  return (
    <Box as="code" className={`shiki font-gs-mono text-gs-sm ${className}`}>
      <TokenLines code={code} language={language} />
    </Box>
  );
}
