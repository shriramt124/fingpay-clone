"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { savePostAction, type PostSaveState } from "../(panel)/blog/actions";
import ImageField from "./ImageField";
import RichTextEditor from "./RichTextEditor";

type Props = {
  post?: {
    id: string;
    title: string;
    excerpt: string;
    coverUrl: string;
    bodyHtml: string;
    author: string;
    slug: string;
    status: "draft" | "published";
  };
};

export default function PostForm({ post }: Props) {
  const [state, action, pending] = useActionState<PostSaveState, FormData>(savePostAction, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [coverUrl, setCoverUrl] = useState(post?.coverUrl ?? "");
  const [author, setAuthor] = useState(post?.author ?? "Fingpay");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [bodyHtml, setBodyHtml] = useState(post?.bodyHtml ?? "");
  const summaryRef = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};
  const errorList = Object.entries(errors);

  useEffect(() => {
    if (state.message) summaryRef.current?.focus();
  }, [state]);

  const published = post?.status === "published";

  return (
    <form action={action} className="admin-card" noValidate>
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="bodyHtml" value={bodyHtml} />

      {state.message && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="admin-alert admin-alert-error">
          <strong>{state.message}</strong>
          {errorList.length > 0 && (
            <ul>
              {errorList.map(([field, message]) => (
                <li key={field}>
                  <a href={`#post-${field}`}>{message}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="admin-field">
        <label htmlFor="post-title">
          Title<span className="admin-required" aria-hidden="true"> *</span>
          <span className="sr-only"> (required)</span>
        </label>
        <input
          id="post-title"
          name="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "post-title-error" : undefined}
        />
        {errors.title && <p className="admin-field-error" id="post-title-error">{errors.title}</p>}
      </div>

      <div className="admin-field">
        <label htmlFor="post-excerpt">Summary</label>
        <p className="admin-help" id="post-excerpt-help">One or two sentences shown on the blog list and in search results.</p>
        <textarea
          id="post-excerpt"
          name="excerpt"
          style={{ minHeight: 90 }}
          value={excerpt}
          onChange={(event) => setExcerpt(event.target.value)}
          aria-describedby={`post-excerpt-help${errors.excerpt ? " post-excerpt-error" : ""}`}
          aria-invalid={Boolean(errors.excerpt)}
        />
        {errors.excerpt && <p className="admin-field-error" id="post-excerpt-error">{errors.excerpt}</p>}
      </div>

      <ImageField
        name="coverUrl"
        label="Cover image"
        value={coverUrl}
        onChange={setCoverUrl}
        help="Optional. Shown at the top of the post and on the blog list."
        error={errors.coverUrl}
      />

      <div className="admin-field">
        <span className="admin-label" id="post-body-label">
          Post<span className="admin-required" aria-hidden="true"> *</span>
          <span className="sr-only"> (required to publish)</span>
        </span>
        <RichTextEditor
          initialHtml={post?.bodyHtml ?? ""}
          onChange={setBodyHtml}
          labelledBy="post-body-label"
          describedBy={errors.bodyHtml ? "post-bodyHtml-error" : undefined}
          invalid={Boolean(errors.bodyHtml)}
        />
        {errors.bodyHtml && <p className="admin-field-error" id="post-bodyHtml-error">{errors.bodyHtml}</p>}
      </div>

      <div className="admin-field">
        <label htmlFor="post-author">Author name</label>
        <input id="post-author" name="author" type="text" value={author} onChange={(event) => setAuthor(event.target.value)} aria-invalid={Boolean(errors.author)} />
        {errors.author && <p className="admin-field-error">{errors.author}</p>}
      </div>

      {post && (
        <div className="admin-field">
          <label htmlFor="post-slug">Web address</label>
          <p className="admin-help" id="post-slug-help">The post lives at /blog/ followed by this. Change it only if you must: old links will stop working.</p>
          <input
            id="post-slug"
            name="slug"
            type="text"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            aria-describedby={`post-slug-help${errors.slug ? " post-slug-error" : ""}`}
            aria-invalid={Boolean(errors.slug)}
          />
          {errors.slug && <p className="admin-field-error" id="post-slug-error">{errors.slug}</p>}
        </div>
      )}

      <div className="admin-form-actions">
        {published ? (
          <>
            <button type="submit" name="intent" value="publish" className="admin-btn admin-btn-primary" disabled={pending}>
              {pending ? "Saving…" : "Save changes"}
            </button>
            <button type="submit" name="intent" value="draft" className="admin-btn admin-btn-secondary" disabled={pending}>
              Unpublish (back to draft)
            </button>
          </>
        ) : (
          <>
            <button type="submit" name="intent" value="publish" className="admin-btn admin-btn-primary" disabled={pending}>
              {pending ? "Saving…" : "Publish"}
            </button>
            <button type="submit" name="intent" value="draft" className="admin-btn admin-btn-secondary" disabled={pending}>
              Save draft
            </button>
          </>
        )}
        <Link href="/admin/blog" className="admin-btn admin-btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
