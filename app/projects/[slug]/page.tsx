import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects-data";
import { ArrowUpRight, CircleCheckFill, TriangleLeftFill } from "@gravity-ui/icons";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Not found" };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.description,
      type: "website",
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const {
    name,
    company,
    year,
    description,
    role,
    whatIDid,
    screenshots,
    liveUrl,
    repoUrl,
    results,
    image,
  } = project;

  const hasLinks = Boolean(liveUrl) || Boolean(repoUrl);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const metaCellClass = "flex flex-col gap-3 p-5 md:p-8";
  const metaLabelClass =
    "text-xs font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400";
  const metaValueClass =
    "text-lg md:text-xl text-zinc-800 dark:text-zinc-200";

  return (
    <article className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10">
      <Link
        href="/#work"
        className="mb-10 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.15em] text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-300"
      >
        <TriangleLeftFill />
        Back to projects
      </Link>

      <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
        <span>{company}</span>
        <span aria-hidden="true">·</span>
        <span>{year}</span>
      </div>

      <h1 className="mb-4 text-3xl font-semibold text-neutral-900 dark:text-neutral-100 md:text-6xl">
        {name}
      </h1>

      <p className="mb-10 max-w-2xl text-base text-neutral-600 dark:text-neutral-400">
        {description}
      </p>

      <div className="my-4 grid w-full grid-cols-2 overflow-hidden rounded-[2.5rem] border-none border-zinc-300 ring-1 ring-zinc-300 md:grid-cols-4 dark:border-zinc-800 dark:ring-zinc-800">
        <div
          className={`${metaCellClass} border-r border-b border-zinc-300 md:border-b-0 dark:border-zinc-800`}
        >
          <p className={metaLabelClass}>Role</p>
          <h3 className={metaValueClass}>{role || "Developer"}</h3>
        </div>
        <div
          className={`${metaCellClass} border-b border-zinc-300 md:border-r md:border-b-0 dark:border-zinc-800`}
        >
          <p className={metaLabelClass}>Client</p>
          <h3 className={metaValueClass}>{company}</h3>
        </div>
        <div
          className={`${metaCellClass} border-r border-zinc-300 dark:border-zinc-800`}
        >
          <p className={metaLabelClass}>Year</p>
          <h3 className={metaValueClass}>{year}</h3>
        </div>
        <div className={metaCellClass}>
          <p className={metaLabelClass}>Live</p>
          <h3 className={metaValueClass}>
            {liveUrl ? (
              <Link
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${name} live site`}
                className="inline-block text-amber-600 transition-transform duration-300 hover:scale-110"
              >
                <ArrowUpRight className="h-6 w-6" />
              </Link>
            ) : (
              <span className="inline-block text-neutral-400 dark:text-neutral-600">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            )}
          </h3>
        </div>
      </div>

      <div className="relative mb-10 mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-transparent">
        <Image
          src={image}
          alt={`${name} cover`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1280px"
          className="object-contain rounded-2xl"
        />
      </div>

      {whatIDid.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl md:text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            What I did
          </h2>
          <ul className="space-y-3">
            {whatIDid.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-neutral-600 dark:text-neutral-400"
              >
                <CircleCheckFill className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {results.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl md:text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            Results
          </h2>
          <ul className="list-disc space-y-2  text-neutral-600 dark:text-neutral-400">
            {results.map((result) => (
               <li
                key={result}
                className="flex items-start gap-2 text-neutral-600 dark:text-neutral-400"
              >
                <CircleCheckFill className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {screenshots.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            Screenshots
          </h2>
          <div className="flex flex-col items-center gap-6">
            {screenshots.map((src) => (
              // Intrinsic size: never stretched, never cropped. Only shrinks
              // if the screenshot is wider than the page.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt={`${name} screenshot`}
                className="h-auto max-w-full rounded-2xl"
              />
            ))}
          </div>
        </section>
      )}

      {/* {hasLinks && (
        <div className="flex flex-wrap gap-3">
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-amber-600 px-5 py-2.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              Live site
            </Link>
          )}
          {repoUrl && (
            <Link
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-300 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Repository
            </Link>
          )}
        </div>
      )} */}
         {/* <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Next project
        </p> */}
      <section className="mt-16 rounded-3xl ring-1 ring-zinc-300 dark:ring-zinc-800">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex items-center gap-4 p-3 sm:gap-6 sm:p-4"
        >
          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800 sm:h-24 sm:w-36">
            <Image
              src={nextProject.image}
              alt={`${nextProject.name} preview`}
              fill
              sizes="(max-width: 640px) 112px, 144px"
              className="object-contain "
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-semibold text-neutral-900 transition-colors duration-300 group-hover:text-amber-600 sm:text-2xl md:text-3xl dark:text-neutral-100 dark:group-hover:text-amber-400">
              {nextProject.name}
            </h2>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              {nextProject.company} · {nextProject.year}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg shadow-black/20 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-black"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </section>
    </article>
  );
}
