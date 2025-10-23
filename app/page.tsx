import { Suspense } from "react";
import { Metadata } from "next";
import { generateDailyPost } from "@/lib/generatePost";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const post = await generateDailyPost();
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: "https://agentic-af47c596.vercel.app",
      type: "article"
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription
    }
  };
}

const PublishTimestamp = ({
  cycleDate,
  generatedAt,
  isLive
}: {
  cycleDate: string;
  generatedAt: string;
  isLive: boolean;
}) => {
  const generated = new Date(generatedAt).toLocaleString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  const publishLabel = isLive ? "Today at 10:00" : "Next release 10:00";

  return (
    <div style={{ fontSize: "0.95rem", color: "#3a4660" }}>
      <strong>{publishLabel}</strong> • Cycle date: {cycleDate} • Generated{" "}
      {generated}
    </div>
  );
};

const DailyPostView = async () => {
  const post = await generateDailyPost();
  return (
    <article>
      <header style={{ marginBottom: "2.5rem" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.4rem 0.75rem",
            background: "#eef3ff",
            borderRadius: "999px",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#213768"
          }}
        >
          🌞 AI for Humans Daily
        </div>
        <h1 style={{ fontSize: "2.6rem", lineHeight: 1.2, marginBottom: "0.4rem" }}>
          {post.title}
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#374d7a", marginTop: 0 }}>
          {post.subtitle}
        </p>
        <PublishTimestamp
          cycleDate={post.cycleDate}
          generatedAt={post.generatedAt}
          isLive={post.isLive}
        />
      </header>

      <section
        style={{
          padding: "1.25rem 1.5rem",
          borderRadius: "18px",
          background:
            "linear-gradient(120deg, rgba(84,112,255,0.14) 0%, rgba(33,56,130,0.1) 100%)",
          marginBottom: "2rem"
        }}
      >
        <h2 style={{ fontSize: "1.35rem" }}>Explain Like I&apos;m Five 🤖</h2>
        <p style={{ fontStyle: "italic", color: "#1f2c4c" }}>
          Today&apos;s story feels {post.kidAnalogy}.
        </p>
        {post.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <section
        style={{
          padding: "1.5rem",
          borderRadius: "18px",
          background: "#f9f6ff",
          border: "1px solid rgba(101, 74, 255, 0.18)",
          marginBottom: "2rem"
        }}
      >
        <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>
          What this means for humans 💡
        </h2>
        <ul style={{ listStyle: "disc" }}>
          {post.whatItMeans.map((item, index) => (
            <li key={index} style={{ marginBottom: "0.6rem" }}>
              {item}
            </li>
          ))}
        </ul>
        <p style={{ fontSize: "0.95rem", color: "#4a3f6c" }}>{post.funFact}</p>
      </section>

      <section
        style={{
          padding: "1rem 1.2rem",
          borderRadius: "18px",
          border: "1px dashed rgba(41,61,122,0.3)",
          background: "rgba(244,248,255,0.75)"
        }}
      >
        <h3 style={{ marginBottom: "0.8rem", fontSize: "1.15rem" }}>
          Nerdy breadcrumb trail
        </h3>
        <p style={{ marginBottom: "0.5rem" }}>
          Source:{" "}
          <a href={post.sourceLink} target="_blank" rel="noreferrer">
            {post.sourceName}
          </a>
        </p>
        <p style={{ marginBottom: "0.5rem" }}>Word count: {post.wordCount}</p>
        <p style={{ marginBottom: "0.5rem" }}>
          SEO Tags: <em>{post.keywords.join(", ")}</em>
        </p>
        <p style={{ fontSize: "0.9rem", color: "#5b688f" }}>
          Meta title: {post.metaTitle}
          <br />
          Meta description: {post.metaDescription}
        </p>
      </section>
    </article>
  );
};

const LoadingState = () => (
  <div style={{ textAlign: "center", color: "#213768" }}>
    Brewing today&apos;s AI bedtime story...
  </div>
);

export default function Home() {
  return (
    <main>
      <Suspense fallback={<LoadingState />}>
        <DailyPostView />
      </Suspense>
    </main>
  );
}
