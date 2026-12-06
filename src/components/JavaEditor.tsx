"use client";

import React from "react";
import CodeMirror from "@uiw/react-codemirror";
import { java } from "@codemirror/lang-java";
import { oneDark } from "@codemirror/theme-one-dark";

interface JavaEditorProps {
  value: string;
  onChange: (val: string) => void;
  height?: string;
  readOnly?: boolean;
  onRunShortcut?: () => void;
}

/**
 * Always renders in a dark coding interface regardless of the main application theme.
 */
export function JavaEditor({
  value,
  onChange,
  height = "360px",
  readOnly = false,
  onRunShortcut,
}: JavaEditorProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && onRunShortcut) {
      e.preventDefault();
      onRunShortcut();
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className="rounded-xl overflow-hidden border border-[#242938] bg-[#0d1117] shadow-sm"
    >
      <CodeMirror
        value={value}
        height={height}
        extensions={[java()]}
        theme={oneDark}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          foldGutter: true,
          autocompletion: true,
          bracketMatching: true,
          indentOnInput: true,
          tabSize: 4,
        }}
        className="text-sm font-mono"
      />
    </div>
  );
}
