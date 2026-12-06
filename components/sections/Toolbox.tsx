"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronRight, Search, X } from "lucide-react";
import { TOOLBOX_SECTION, TOOLBOX_TREE, type ToolNode } from "@/content/toolbox";
import { Reveal } from "@/components/motion/Reveal";

function getInitialExpanded(): Set<string> {
  const ids = new Set<string>([TOOLBOX_TREE.id]);
  TOOLBOX_TREE.children?.forEach((child) => ids.add(child.id));
  return ids;
}

function nodeMatchesQuery(node: ToolNode, query: string): boolean {
  if (!query) return true;
  if (node.label.toLowerCase().includes(query)) return true;
  return Boolean(node.children?.some((c) => nodeMatchesQuery(c, query)));
}

function getVisibleIds(
  node: ToolNode,
  expanded: Set<string>,
  query: string
): string[] {
  const list = [node.id];
  const isExpanded = query ? nodeMatchesQuery(node, query) : expanded.has(node.id);
  if (node.children && isExpanded) {
    for (const child of node.children) {
      list.push(...getVisibleIds(child, expanded, query));
    }
  }
  return list;
}

function findParentId(
  current: ToolNode,
  targetId: string,
  parentId: string | null = null
): string | null {
  if (current.id === targetId) return parentId;
  if (!current.children) return null;
  for (const child of current.children) {
    const found = findParentId(child, targetId, current.id);
    if (found) return found;
  }
  return null;
}

export function Toolbox() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(getInitialExpanded);
  const [focusedId, setFocusedId] = useState<string>(TOOLBOX_TREE.id);
  const [search, setSearch] = useState("");
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const query = search.trim().toLowerCase();

  const visibleIds = useMemo(
    () => getVisibleIds(TOOLBOX_TREE, expandedIds, query),
    [expandedIds, query]
  );

  const toggleNode = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const focusNode = (id: string) => {
    setFocusedId(id);
    requestAnimationFrame(() => {
      itemRefs.current.get(id)?.focus();
    });
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    node: ToolNode
  ) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = expandedIds.has(node.id);
    const currentIndex = visibleIds.indexOf(node.id);

    switch (e.key) {
      case "ArrowDown": {
        e.preventDefault();
        const nextId = visibleIds[currentIndex + 1];
        if (nextId) focusNode(nextId);
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        const prevId = visibleIds[currentIndex - 1];
        if (prevId) focusNode(prevId);
        break;
      }
      case "ArrowRight": {
        e.preventDefault();
        if (hasChildren && !isExpanded) {
          toggleNode(node.id);
        } else if (hasChildren && node.children?.[0]) {
          focusNode(node.children[0].id);
        }
        break;
      }
      case "ArrowLeft": {
        e.preventDefault();
        if (hasChildren && isExpanded) {
          toggleNode(node.id);
        } else {
          const parentId = findParentId(TOOLBOX_TREE, node.id);
          if (parentId) focusNode(parentId);
        }
        break;
      }
      case "Home": {
        e.preventDefault();
        if (visibleIds[0]) focusNode(visibleIds[0]);
        break;
      }
      case "End": {
        e.preventDefault();
        const last = visibleIds[visibleIds.length - 1];
        if (last) focusNode(last);
        break;
      }
      case "Enter":
      case " ": {
        e.preventDefault();
        if (hasChildren) toggleNode(node.id);
        break;
      }
    }
  };

  const renderNode = (node: ToolNode, level: number) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = query
      ? nodeMatchesQuery(node, query)
      : expandedIds.has(node.id);
    const directMatch = query
      ? node.label.toLowerCase().includes(query)
      : false;
    const branchHasMatch = query ? nodeMatchesQuery(node, query) : true;

    return (
      <div key={node.id} role="none" className={level > 1 ? "ml-5 md:ml-7" : ""}>
        <div
          ref={(el) => {
            if (el) itemRefs.current.set(node.id, el);
            else itemRefs.current.delete(node.id);
          }}
          role="treeitem"
          aria-level={level}
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-selected={focusedId === node.id}
          tabIndex={focusedId === node.id ? 0 : -1}
          onFocus={() => setFocusedId(node.id)}
          onKeyDown={(e) => handleKeyDown(e, node)}
          onClick={() => {
            setFocusedId(node.id);
            if (hasChildren) toggleNode(node.id);
          }}
          className={`flex items-center gap-2.5 border-l border-dashed border-ink/35 py-2 pl-4 pr-3 transition-opacity duration-200 cursor-pointer ${
            query && !branchHasMatch ? "opacity-35" : "opacity-100"
          } ${
            focusedId === node.id ? "bg-surface" : "hover:bg-surface/60"
          }`}
        >
          {hasChildren ? (
            <ChevronRight
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-ink transition-transform duration-200 ${
                isExpanded ? "rotate-90" : "rotate-0"
              }`}
              strokeWidth={1.5}
            />
          ) : (
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full border border-ink bg-accent"
            />
          )}

          <span
            className={`${
              level === 1
                ? "font-display text-xl text-ink"
                : hasChildren
                  ? "font-label text-ink"
                  : "text-sm text-ink-soft"
            } ${
              directMatch
                ? "bg-accent px-1.5 py-0.5 text-[#1B2A4A]"
                : ""
            }`}
          >
            {node.label}
          </span>
        </div>

        {hasChildren && node.children && (
          <div
            role="group"
            className="grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out"
            style={{
              gridTemplateRows: isExpanded ? "1fr" : "0fr",
              opacity: isExpanded ? 1 : 0,
            }}
          >
            <div className="overflow-hidden">
              {node.children.map((child) => renderNode(child, level + 1))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="toolbox"
      data-stitch="toolbox"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-label text-ink-soft">
              {TOOLBOX_SECTION.eyebrow}
            </p>
            <h2 className="text-h2 mt-3 text-ink">{TOOLBOX_SECTION.heading}</h2>

            {/* Search chip filter */}
            <div className="mt-8 relative max-w-sm">
              <label htmlFor="toolbox-search" className="sr-only">
                Filter technologies in the widget tree
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                strokeWidth={1.5}
              />
              <input
                id="toolbox-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={TOOLBOX_SECTION.searchPlaceholder}
                className="h-11 w-full rounded-full border border-ink bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-ink-soft"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear filter"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div
              role="tree"
              aria-label="Technology widget tree"
              className="border border-ink bg-bg p-5 md:p-7"
            >
              {renderNode(TOOLBOX_TREE, 1)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
