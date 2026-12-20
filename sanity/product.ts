/**
 * Sanity schema for KORVEN products.
 *
 * Drop this into the `schemaTypes` folder of a Sanity Studio (sanity.io/docs/create-a-studio)
 * and register it:   export const schemaTypes = [product]
 *
 * It is a plain object so the website has no dependency on the `sanity` package.
 * Works on Sanity's free plan — no custom roles, no paid features.
 */
const stringList = (name: string, title: string) => ({ name, title, type: "array", of: [{ type: "string" }] });

export const product = {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "name", title: "Product name", type: "string", validation: (r: { required: () => unknown }) => r.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name", maxLength: 96 }, validation: (r: { required: () => unknown }) => r.required() },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Oversized T-shirts", value: "oversized-tshirts" },
          { title: "Hoodies", value: "hoodies" },
          { title: "Sweatshirts", value: "sweatshirts" },
          { title: "Joggers", value: "joggers" },
          { title: "Custom Garments", value: "custom-garments" },
        ],
      },
    },
    {
      name: "garment",
      title: "Opens in configurator as",
      type: "string",
      description: "Leave empty for open-brief garments.",
      options: {
        list: [
          { title: "Oversized T-shirt", value: "tshirt" },
          { title: "Pullover Hoodie", value: "hoodie" },
          { title: "Crewneck Sweatshirt", value: "sweatshirt" },
          { title: "Joggers", value: "joggers" },
        ],
      },
    },
    { name: "colour", title: "Technical flat colour (configurator colour id)", type: "string", description: "black, charcoal, grey, bone, sand, brown, olive, burgundy, navy" },
    { name: "order", title: "Sort order", type: "number" },
    { name: "summary", title: "Short description", type: "text", rows: 2 },
    { name: "overview", title: "Overview", type: "text", rows: 4 },
    { name: "storyHeadline", title: "Story headline", type: "string" },
    { name: "storyBody", title: "Story text", type: "text", rows: 4 },
    {
      name: "layout",
      title: "Page layout",
      type: "string",
      options: { list: ["immersive", "split", "editorial"] },
    },
    {
      name: "images",
      title: "Product photographs",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alt text", type: "string" }] }],
    },
    {
      name: "detailImages",
      title: "Detail photographs",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alt text", type: "string" }] }],
    },
    {
      name: "fabric",
      title: "Fabric information",
      type: "object",
      fields: [
        { name: "composition", type: "string" },
        { name: "weight", type: "string" },
        { name: "finish", type: "string" },
        { name: "notes", type: "text", rows: 3 },
      ],
    },
    {
      name: "fit",
      title: "Fit information",
      type: "object",
      fields: [
        { name: "silhouette", type: "string" },
        stringList("notes", "Fit notes"),
        { name: "sizeRange", type: "string" },
        { name: "scale", title: "Oversize scale (0 regular – 1 oversized)", type: "number" },
      ],
    },
    stringList("construction", "Construction details (order matches the diagram callouts)"),
    {
      name: "customisation",
      title: "Customisation options",
      type: "object",
      fields: [stringList("printing", "Printing"), stringList("embroidery", "Embroidery"), stringList("labels", "Labels"), stringList("other", "Other")],
    },
  ],
};
