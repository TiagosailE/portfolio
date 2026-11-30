import { getLocale, getTranslations } from "next-intl/server";
import { contact } from "@/content/profile";
import { commitSnapshot, getGithubActivity } from "@/lib/github";
import { SectionHeading } from "./section-heading";

export async function GithubActivity() {
  const [t, locale, activity] = await Promise.all([getTranslations("github"), getLocale(), getGithubActivity()]);
  const language = locale === "pt" ? "pt-BR" : "en-US";
  const number = new Intl.NumberFormat(language);
  const date = new Intl.DateTimeFormat(language, { dateStyle: "medium", timeZone: "UTC" });
  const stats = [
    {
      value: number.format(commitSnapshot.total),
      label: t("commits"),
      details: [
        t("commitsSnapshot", { date: date.format(new Date(commitSnapshot.date)) }),
        ...(activity ? [t("publicCommits", { count: number.format(activity.publicCommitsLastYear) })] : []),
      ],
    },
    ...(activity ? [
      { value: number.format(activity.mergedPulls), label: t("prs") },
      { value: number.format(activity.publicRepos), label: t("repos") },
    ] : []),
  ];

  return (
    <section aria-labelledby="github-titulo" className="shell py-20 lg:py-28">
      <SectionHeading id="github-titulo" eyebrow={t("eyebrow")} title={t("title")} />

      <dl className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t-2 border-ink pt-4">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="display text-[clamp(2.4rem,5vw,3.6rem)]">{stat.value}</dd>
            <dd aria-hidden="true" className="mt-2 text-sm text-stone">{stat.label}</dd>
            {stat.details?.map((detail) => <dd key={detail} className="mt-2 text-xs text-stone">{detail}</dd>)}
          </div>
        ))}
      </dl>

      {!activity && <p className="mt-6 text-sm text-stone">{t("unavailable")}</p>}

      <a
        href={contact.github}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-block text-sm font-medium link-underline hover:text-river"
      >
        {t("profile")} @{contact.githubUser} ↗
      </a>
    </section>
  );
}
