// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026, Tiny Tapeout B.V.

/**
 * Escapes text for any HTML context outside <script> and <style>: body text, <title>, and
 * attribute values in either quote style. Use it wherever a string is pasted into HTML by hand;
 * React output is already escaped.
 */
export function escapeHtml(text: string) {
  return text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
}
