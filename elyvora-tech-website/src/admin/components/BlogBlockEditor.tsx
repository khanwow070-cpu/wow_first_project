import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Heading2, Image as ImageIcon, List, Pilcrow, Quote, Trash2 } from "lucide-react";
import { adminInputCls, adminLabelCls } from "./fieldStyles";
import { ImageUploadField } from "./ImageUploadField";

export type EditorBlock = {
  id: string;
  type: "heading" | "paragraph" | "quote" | "list" | "image";
  text: string;
  level: 2 | 3;
  items: string[];
  src: string;
  caption: string;
};

let counter = 0;
const newId = () => `block-${Date.now()}-${counter++}`;

function parseBlocks(value: string): EditorBlock[] {
  try {
    const parsed = value ? JSON.parse(value) : [];
    if (Array.isArray(parsed) && parsed.length) {
      return parsed.map((b, i) => ({
        id: String(b.id || `block-${i}`),
        type: ["heading", "paragraph", "quote", "list", "image"].includes(b.type) ? b.type : "paragraph",
        text: String(b.text || ""),
        level: b.level === 3 ? 3 : 2,
        items: Array.isArray(b.items) ? b.items.map(String) : [],
        src: String(b.src || ""),
        caption: String(b.caption || ""),
      }));
    }
  } catch { /* start fresh below */ }
  return [{ id: newId(), type: "paragraph", text: "", level: 2, items: [], src: "", caption: "" }];
}

const toolBtn = "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-charcoal transition hover:border-brand hover:text-brand sm:flex-none";
const iconBtn = "flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-muted transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40";

export function BlogBlockEditor({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => parseBlocks(value));
  const lastEmitted = useRef(value);

  function emit(next: EditorBlock[]) {
    setBlocks(next);
    const json = JSON.stringify(next);
    lastEmitted.current = json;
    onChange(json);
  }
  function update(id: string, patch: Partial<EditorBlock>) {
    emit(blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }
  function add(type: EditorBlock["type"]) {
    emit([...blocks, { id: newId(), type, text: "", level: 2, items: type === "list" ? [""] : [], src: "", caption: "" }]);
  }
  function move(index: number, dir: -1 | 1) {
    const next = [...blocks];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    emit(next);
  }
  function remove(id: string) {
    emit(blocks.length > 1 ? blocks.filter((b) => b.id !== id) : blocks);
  }

  const labels: Record<EditorBlock["type"], string> = {
    heading: "Heading", paragraph: "Paragraph", quote: "Quote", list: "List", image: "Image",
  };

  return (
    <div>
      <p className={adminLabelCls}>Article Content<span className="text-brand" aria-hidden="true"> *</span></p>
      <p className="mb-3 text-xs leading-relaxed text-muted-2">
        Build the article block by block, in the order it shows on article page. Heading shows as a heading, Paragraph shows as article text, Quote shows as a highlighted quote, List shows as ticked list items and Image shows as a picture with its caption below it. Add as many blocks as you want, in any order and any length.
      </p>
      <div className="space-y-3">
        {blocks.map((block, index) => (
          <div key={block.id} className="rounded-2xl border border-line bg-paper/60 p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="rounded-md bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                {index + 1}. {labels[block.type]}
              </span>
              <span className="flex gap-1.5">
                <button type="button" aria-label={`Move block ${index + 1} up`} disabled={index === 0} onClick={() => move(index, -1)} className={iconBtn}><ArrowUp className="h-4 w-4" /></button>
                <button type="button" aria-label={`Move block ${index + 1} down`} disabled={index === blocks.length - 1} onClick={() => move(index, 1)} className={iconBtn}><ArrowDown className="h-4 w-4" /></button>
                <button type="button" aria-label={`Delete block ${index + 1}`} disabled={blocks.length === 1} onClick={() => remove(block.id)} className={`${iconBtn} hover:border-red-300 hover:text-red-600`}><Trash2 className="h-4 w-4" /></button>
              </span>
            </div>
            {block.type === "heading" && (
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  aria-label="Heading text"
                  className={`${adminInputCls} min-w-0 flex-1 font-bold`}
                  placeholder="Write your heading"
                  value={block.text}
                  onChange={(e) => update(block.id, { text: e.target.value })}
                />
                <select
                  aria-label="Heading size"
                  className={`${adminInputCls} w-full shrink-0 sm:w-44`}
                  value={block.level}
                  onChange={(e) => update(block.id, { level: Number(e.target.value) === 3 ? 3 : 2 })}
                >
                  <option value={2}>Large heading (main section)</option>
                  <option value={3}>Small heading (smaller section)</option>
                </select>
              </div>
            )}
            {block.type === "paragraph" && (
              <textarea
                aria-label="Paragraph text"
                rows={5}
                className={`${adminInputCls} min-h-[44px] resize-y leading-relaxed`}
                placeholder="Write this paragraph. It can be as long as you want."
                value={block.text}
                onChange={(e) => update(block.id, { text: e.target.value })}
              />
            )}
            {block.type === "quote" && (
              <textarea
                aria-label="Quote text"
                rows={3}
                className={`${adminInputCls} min-h-[44px] resize-y italic leading-relaxed`}
                placeholder="Write the quote"
                value={block.text}
                onChange={(e) => update(block.id, { text: e.target.value })}
              />
            )}
            {block.type === "list" && (
              <div>
                <textarea
                  aria-label="List items, one per line"
                  rows={4}
                  className={`${adminInputCls} min-h-[44px] resize-y leading-relaxed`}
                  placeholder={"One item per line\nSecond item\nThird item"}
                  value={block.items.join("\n")}
                  onChange={(e) => update(block.id, { items: e.target.value.split("\n") })}
                />
                <p className="mt-1.5 text-xs text-muted-2">One item per line. Each line shows as a ticked list item on article page.</p>
              </div>
            )}
            {block.type === "image" && (
              <div className="space-y-2.5">
                <ImageUploadField label="Image" value={block.src} onChange={(v) => update(block.id, { src: v })} />
                <input
                  aria-label="Image caption"
                  className={adminInputCls}
                  placeholder="Image caption (optional)"
                  value={block.caption}
                  onChange={(e) => update(block.id, { caption: e.target.value })}
                />
                <p className="text-xs text-muted-2">Image caption shows below the image on article page. Leave it empty for no caption.</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => add("heading")} className={toolBtn}><Heading2 className="h-4 w-4 text-brand" /> Add Heading</button>
        <button type="button" onClick={() => add("paragraph")} className={toolBtn}><Pilcrow className="h-4 w-4 text-brand" /> Add Paragraph</button>
        <button type="button" onClick={() => add("quote")} className={toolBtn}><Quote className="h-4 w-4 text-brand" /> Add Quote</button>
        <button type="button" onClick={() => add("list")} className={toolBtn}><List className="h-4 w-4 text-brand" /> Add List</button>
        <button type="button" onClick={() => add("image")} className={toolBtn}><ImageIcon className="h-4 w-4 text-brand" /> Add Image</button>
      </div>
      {error && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
