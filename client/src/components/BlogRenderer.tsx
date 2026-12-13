type BlogSection =
  | {
      type: "text";
      heading: string;
      content: string;
    }
  | {
      type: "image";
      images: string[];
    };

type StructuredPost = {
  sections: BlogSection[];
};

export function BlogRenderer({ post }: { post: StructuredPost }) {
  return (
    <article className="space-y-8">
      {post.sections.map((section, index) => {
        if (section.type === "text") {
          return (
            <div key={index} className="space-y-4">
              <h2 className="text-2xl font-semibold mb-2">
                {section.heading}
              </h2>
              <div className="space-y-4 text-gray-700 leading-8">
                {section.content.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          );
        }

        if (section.type === "image") {
          return (
            <div key={index} className={`grid gap-4 ${section.images.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {section.images.map((img, imageIndex) => (
                <img
                  key={imageIndex}
                  src={img}
                  loading="lazy"
                  decoding="async"
                  alt={({
                    "rosee-home-meal.webp": "A home-cooked meal with vegetables",
                    "garden-peppers.jpg": "Vegetables growing in the garden",
                    "muhammad-dishes-3.jpg": "A tray of purple and green vegetables",
                    "collards-in-small-raised-bed.jpg": "Collards in a raised garden bed",
                  } as Record<string, string>)[img.split("/").pop() || ""] || "AskDoGood kitchen"}
                  className="rounded-xl w-full object-cover"
                />
              ))}
            </div>
          );
        }

        return null;
      })}
    </article>
  );
}