"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { uploadImageAction } from "../(panel)/content/actions";

type Props = {
  initialHtml: string;
  onChange: (html: string) => void;
  labelledBy: string;
  describedBy?: string;
  invalid?: boolean;
};

export default function RichTextEditor({ initialHtml, onChange, labelledBy, describedBy, invalid }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: "noopener noreferrer" } },
      }),
      Image.configure({ allowBase64: false }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelledBy,
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(invalid ? { "aria-invalid": "true" } : {}),
        class: "prose",
      },
    },
    onUpdate: ({ editor: current }) => onChange(current.isEmpty ? "" : current.getHTML()),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e?.isActive("bold") ?? false,
      italic: e?.isActive("italic") ?? false,
      h2: e?.isActive("heading", { level: 2 }) ?? false,
      h3: e?.isActive("heading", { level: 3 }) ?? false,
      bullet: e?.isActive("bulletList") ?? false,
      ordered: e?.isActive("orderedList") ?? false,
      quote: e?.isActive("blockquote") ?? false,
      link: e?.isActive("link") ?? false,
      canUndo: e?.can().undo() ?? false,
      canRedo: e?.can().redo() ?? false,
    }),
  });

  const [panel, setPanel] = useState<"link" | "image" | null>(null);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkError, setLinkError] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [imageStatus, setImageStatus] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const active = state ?? {
    bold: false,
    italic: false,
    h2: false,
    h3: false,
    bullet: false,
    ordered: false,
    quote: false,
    link: false,
    canUndo: false,
    canRedo: false,
  };

  if (!editor) return <div className="admin-editor" aria-busy="true" style={{ minHeight: 200 }} />;

  const button = (label: string, text: string, pressed: boolean | undefined, run: () => void, disabled = false) => (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={run}
    >
      {text}
    </button>
  );

  function openLink() {
    setLinkUrl(editor?.getAttributes("link").href ?? "");
    setLinkError("");
    setPanel("link");
  }

  function applyLink() {
    const value = linkUrl.trim();
    if (!/^(https?:\/\/|mailto:)/i.test(value)) {
      setLinkError("Enter a full address starting with https://, http:// or mailto:");
      return;
    }
    editor?.chain().focus().extendMarkRange("link").setLink({ href: value }).run();
    setPanel(null);
  }

  async function chooseImage(file: File | undefined) {
    if (!file) return;
    setImageStatus("Uploading…");
    const body = new FormData();
    body.set("file", file);
    const result = await uploadImageAction(body);
    if (result.url) {
      setImageUrl(result.url);
      setImageStatus("Uploaded. Describe the image, then insert it.");
    } else {
      setImageUrl("");
      setImageStatus(result.error ?? "The upload failed.");
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function insertImage() {
    if (!imageUrl) return;
    editor?.chain().focus().setImage({ src: imageUrl, alt: imageAlt.trim() }).run();
    setPanel(null);
    setImageUrl("");
    setImageAlt("");
    setImageStatus("");
  }

  return (
    <div className="admin-editor">
      <div className="admin-editor-toolbar" role="toolbar" aria-label="Formatting">
        {button("Bold", "B", active.bold, () => editor.chain().focus().toggleBold().run())}
        {button("Italic", "I", active.italic, () => editor.chain().focus().toggleItalic().run())}
        {button("Heading", "H2", active.h2, () => editor.chain().focus().toggleHeading({ level: 2 }).run())}
        {button("Subheading", "H3", active.h3, () => editor.chain().focus().toggleHeading({ level: 3 }).run())}
        {button("Bulleted list", "• List", active.bullet, () => editor.chain().focus().toggleBulletList().run())}
        {button("Numbered list", "1. List", active.ordered, () => editor.chain().focus().toggleOrderedList().run())}
        {button("Quote", "Quote", active.quote, () => editor.chain().focus().toggleBlockquote().run())}
        {button("Link", "Link", active.link, openLink)}
        {button("Insert image", "Image", false, () => setPanel("image"))}
        {button("Undo", "Undo", undefined, () => editor.chain().focus().undo().run(), !active.canUndo)}
        {button("Redo", "Redo", undefined, () => editor.chain().focus().redo().run(), !active.canRedo)}
      </div>

      {panel === "link" && (
        <div className="admin-editor-panel">
          <label htmlFor="editor-link-url">Link address</label>
          <input
            id="editor-link-url"
            type="url"
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            placeholder="https://"
            aria-invalid={Boolean(linkError)}
            autoFocus
          />
          {linkError && <p className="admin-field-error">{linkError}</p>}
          <div className="admin-form-actions">
            <button type="button" className="admin-btn admin-btn-primary admin-btn-small" onClick={applyLink}>
              Apply link
            </button>
            {active.link && (
              <button
                type="button"
                className="admin-btn admin-btn-secondary admin-btn-small"
                onClick={() => {
                  editor.chain().focus().extendMarkRange("link").unsetLink().run();
                  setPanel(null);
                }}
              >
                Remove link
              </button>
            )}
            <button type="button" className="admin-btn admin-btn-secondary admin-btn-small" onClick={() => setPanel(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {panel === "image" && (
        <div className="admin-editor-panel">
          <label htmlFor="editor-image-file">Image file (PNG, JPEG, WebP or GIF, up to 4 MB)</label>
          <input
            ref={fileRef}
            id="editor-image-file"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(event) => chooseImage(event.target.files?.[0])}
          />
          <p className="admin-help" role="status">{imageStatus}</p>
          {imageUrl && (
            <>
              <label htmlFor="editor-image-alt">Describe the image for people who can’t see it</label>
              <input
                id="editor-image-alt"
                type="text"
                value={imageAlt}
                onChange={(event) => setImageAlt(event.target.value)}
                placeholder="For example: Chart showing monthly payments growth"
              />
              <p className="admin-help">Leave empty only if the image is purely decorative.</p>
            </>
          )}
          <div className="admin-form-actions">
            <button type="button" className="admin-btn admin-btn-primary admin-btn-small" onClick={insertImage} disabled={!imageUrl}>
              Insert image
            </button>
            <button type="button" className="admin-btn admin-btn-secondary admin-btn-small" onClick={() => setPanel(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <EditorContent editor={editor} className="admin-editor-area" />
    </div>
  );
}
