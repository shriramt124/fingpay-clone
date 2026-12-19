// Pure definitions (no server imports): the admin forms and the validation both read these.

export type FieldKind = "text" | "textarea" | "image" | "url" | "select";

export type Field = {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  help?: string;
  options?: { value: string; label: string }[];
};

export type ContentType = {
  label: string;
  singular: string;
  description: string;
  singleton: boolean;
  /** Field shown as the item's name in lists. */
  titleField: string;
  fields: Field[];
};

export const CONTENT_TYPES = {
  testimonials: {
    label: "Testimonials",
    singular: "testimonial",
    description: "Partner quotes shown in the “What our Partners say” cards.",
    singleton: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Name", kind: "text", required: true },
      { name: "role", label: "Role and company", kind: "text", required: true, help: "For example: CEO, Share India Fincap Pvt. Ltd." },
      { name: "quote", label: "Quote", kind: "textarea", required: true },
      { name: "avatar", label: "Photo", kind: "image", help: "Optional. Without a photo the card shows the person’s initials." },
    ],
  },
  featured: {
    label: "Featured testimonial",
    singular: "featured testimonial",
    description: "The large video testimonial at the top of the partners section.",
    singleton: true,
    titleField: "name",
    fields: [
      { name: "quote", label: "Quote", kind: "textarea", required: true },
      { name: "name", label: "Name", kind: "text", required: true },
      { name: "role", label: "Role", kind: "text", required: true },
      { name: "org", label: "Company", kind: "text", required: true },
      { name: "photo", label: "Photo", kind: "image", required: true },
      { name: "videoId", label: "YouTube video ID", kind: "text", help: "The part after v= in the YouTube link. Leave empty for no video." },
    ],
  },
  media: {
    label: "Media posts",
    singular: "media post",
    description: "Photo cards in the “Media Insights” grid.",
    singleton: false,
    titleField: "title",
    fields: [
      { name: "title", label: "Title", kind: "text", required: true },
      { name: "image", label: "Image", kind: "image", required: true },
    ],
  },
  leaders: {
    label: "Leadership team",
    singular: "team member",
    description: "People shown under “Meet The Minds Behind Fingpay”.",
    singleton: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Name", kind: "text", required: true },
      { name: "role", label: "Role", kind: "text", required: true },
      { name: "line", label: "Highlights", kind: "text", required: true, help: "One short line of background." },
      { name: "photo", label: "Photo", kind: "image", required: true },
      { name: "linkedin", label: "LinkedIn link", kind: "url" },
    ],
  },
  clientLogos: {
    label: "Client logos",
    singular: "client logo",
    description: "Scrolling logos under the home page headline.",
    singleton: false,
    titleField: "image",
    fields: [{ name: "image", label: "Logo image", kind: "image", required: true }],
  },
  bankLogos: {
    label: "Banking partners",
    singular: "banking partner",
    description: "Logos under “Our Banking Partners”.",
    singleton: false,
    titleField: "alt",
    fields: [
      { name: "alt", label: "Bank name", kind: "text", required: true, help: "Also read aloud by screen readers." },
      { name: "image", label: "Logo image", kind: "image", required: true },
    ],
  },
  stats: {
    label: "Impact numbers",
    singular: "impact number",
    description: "The four big numbers strip.",
    singleton: false,
    titleField: "label",
    fields: [
      { name: "value", label: "Number", kind: "text", required: true, help: "For example: 2.5M+" },
      { name: "label", label: "Label", kind: "text", required: true },
      {
        name: "icon",
        label: "Icon",
        kind: "select",
        required: true,
        options: [
          { value: "store", label: "Store" },
          { value: "coins", label: "Coins" },
          { value: "building", label: "Building" },
          { value: "pin", label: "Map pin" },
        ],
      },
    ],
  },
  jobs: {
    label: "Open jobs",
    singular: "job",
    description: "Openings listed under “Join the Fingpay Ecosystem”.",
    singleton: false,
    titleField: "title",
    fields: [
      { name: "title", label: "Job title", kind: "text", required: true },
      { name: "location", label: "Location", kind: "text", required: true },
      { name: "mode", label: "Work mode", kind: "text", required: true, help: "For example: On-site" },
      { name: "type", label: "Job type", kind: "text", required: true, help: "For example: Permanent" },
      { name: "experience", label: "Experience", kind: "text", required: true, help: "For example: 3-5 Years" },
      { name: "url", label: "Application link", kind: "url", required: true },
    ],
  },
} as const satisfies Record<string, ContentType>;

export type ContentKey = keyof typeof CONTENT_TYPES;
export const CONTENT_KEYS = Object.keys(CONTENT_TYPES) as ContentKey[];

export function isContentKey(value: string): value is ContentKey {
  return Object.hasOwn(CONTENT_TYPES, value);
}

export type ContentData = Record<string, string>;
export type ParseResult =
  | { ok: true; data: ContentData }
  | { ok: false; errors: Record<string, string> };

const MAX_LENGTH: Record<FieldKind, number> = {
  text: 200,
  textarea: 4000,
  image: 500,
  url: 500,
  select: 50,
};

function isHttpUrl(value: string, httpsOnly: boolean): boolean {
  try {
    const url = new URL(value);
    return httpsOnly ? url.protocol === "https:" : url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** A site-relative path, or an https address. Rejects protocol-relative, data: and javascript: values. */
export function isAllowedImage(value: string): boolean {
  const sitePath = value.startsWith("/") && !value.startsWith("//") && !value.includes("\\");
  return sitePath || isHttpUrl(value, true);
}

function checkField(field: Field, value: string): string | null {
  if (!value) return field.required ? `Enter ${field.label.toLowerCase()}.` : null;
  if (value.length > MAX_LENGTH[field.kind]) {
    return `${field.label} must be ${MAX_LENGTH[field.kind]} characters or fewer.`;
  }
  switch (field.kind) {
    case "url":
      return isHttpUrl(value, false) ? null : `${field.label} must start with http:// or https://.`;
    case "image":
      return isAllowedImage(value) ? null : `${field.label} must be an uploaded image or an https link.`;
    case "select":
      return field.options?.some((option) => option.value === value) ? null : `Choose a ${field.label.toLowerCase()}.`;
    default:
      return null;
  }
}

/** Validates raw form input for a content type. Unknown keys are dropped; values are trimmed. */
export function parseContent(key: ContentKey, input: unknown): ParseResult {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data: ContentData = {};
  const errors: Record<string, string> = {};
  for (const field of CONTENT_TYPES[key].fields as readonly Field[]) {
    const raw = source[field.name];
    const value = typeof raw === "string" ? raw.trim() : "";
    const error = checkField(field, value);
    if (error) errors[field.name] = error;
    data[field.name] = value;
  }
  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}
