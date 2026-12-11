import { useState } from "react";

// Reusable accessible tab bar + panel container.
export default function Tabs({ T, tabs, activeId, onChange, defaultId }) {
  const [internalId, setInternalId] = useState(defaultId || tabs[0]?.id || "");
  const currentId = activeId !== undefined ? activeId : internalId;

  const selectTab = (id) => {
    if (onChange) onChange(id);
    if (activeId === undefined) setInternalId(id);
  };

  const activeTab = tabs.find((t) => t.id === currentId) || tabs[0];

  return (
    <div>
      <div
        role="tablist"
        className="flex gap-2 overflow-x-auto pb-1 mb-4"
        style={{ borderBottom: `1px solid ${T.borderSoft}` }}
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectTab(tab.id)}
              style={{
                color: selected ? T.accent : T.textMid,
                borderBottom: selected ? `2px solid ${T.accent}` : "2px solid transparent",
                padding: "8px 14px",
                fontSize: 13,
                fontWeight: selected ? 600 : 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
              className="transition-colors hover:opacity-80"
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {activeTab && (
        <div role="tabpanel" aria-label={activeTab.label}>
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
