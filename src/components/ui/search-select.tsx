"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

import { FieldError, labelClass } from "@/components/ui/field";
import {
  SearchSelectCaret,
  SearchSelectFace,
  searchSelectButtonClass,
  type SearchSelectProps,
} from "@/components/ui/search-select-button";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";
import { cn } from "@/lib/utils";

export type { SearchSelectItem, SearchSelectSection } from "@/components/ui/search-select-button";

type Control = ComponentType<SearchSelectProps & { defaultOpen: boolean }>;

/** Kept after the first download, so later pickers start with the full control. */
let downloaded: Control | null = null;

async function loadControl(): Promise<Control> {
  const { SearchSelectControl } = await import("@/components/ui/search-select-control");
  return (downloaded = SearchSelectControl);
}

/**
 * A button that opens a searchable list. The page starts with a plain button
 * that looks the same; the full control (about 100 KB) replaces it when the
 * visitor comes near, keeping focus, and opens if they already pressed it.
 */
export function SearchSelect(props: SearchSelectProps) {
  const [Control, setControl] = useState<Control | null>(() => downloaded);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = useState(false);
  const hadFocus = useRef(false);

  const load = useCallback(() => {
    loadControl().then(
      (control) => {
        hadFocus.current = wrapperRef.current?.contains(document.activeElement) ?? false;
        setControl(() => control);
      },
      // Offline: the plain button stays, and pressing it tries again.
      () => setPressed(false),
    );
  }, []);
  useNearViewport(wrapperRef, load);

  useEffect(() => {
    if (!Control || !hadFocus.current) return;
    hadFocus.current = false;
    if (!pressed) wrapperRef.current?.querySelector("button")?.focus();
  }, [Control, pressed]);

  function press() {
    setPressed(true);
    load();
  }

  return (
    <div ref={wrapperRef} id={props.id} className={props.className}>
      {Control ? (
        <Control {...props} defaultOpen={pressed} />
      ) : (
        <PlainButton {...props} onPress={press} />
      )}
    </div>
  );
}

/** What the server sends: the same label, hint, button and error line. */
function PlainButton(props: SearchSelectProps & { onPress: () => void }) {
  const { id, label, hideLabel, hint, error } = props;
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ");
  return (
    <>
      <span id={labelId} className={hideLabel ? "sr-only" : labelClass}>
        {label}
      </span>
      {hint && (
        <span id={hintId} className="-mt-0.5 mb-2 block text-sm leading-normal text-muted">
          {hint}
        </span>
      )}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={false}
        aria-labelledby={`${valueId} ${labelId}`}
        aria-describedby={describedBy || undefined}
        data-invalid={error ? true : undefined}
        onClick={props.onPress}
        className={cn(searchSelectButtonClass, props.buttonClassName)}
      >
        <span id={valueId} className="min-w-0 flex-1">
          <SearchSelectFace {...props} />
        </span>
        <SearchSelectCaret />
      </button>
      <FieldError id={errorId} message={error} />
    </>
  );
}
