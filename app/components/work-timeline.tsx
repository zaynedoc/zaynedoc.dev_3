"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { TimelineItem } from "../data/work";
import { ProjectCarousel } from "./project-carousel";
import { FadeVideo } from "./fade-video";

type WorkTimelineProps = {
  headingLevel?: 2 | 3;
  initiallyExpanded?: boolean;
  items: TimelineItem[];
  projects?: boolean;
};

export function WorkTimeline({
  headingLevel = 2,
  initiallyExpanded = false,
  items,
  projects: areProjects = false,
}: WorkTimelineProps) {
  const timelineId = useId();
  const ItemHeading = headingLevel === 3 ? "h3" : "h2";
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    () =>
      new Set(
        initiallyExpanded
          ? items.filter((item) => item.details).map((item) => item.title)
          : [],
      ),
  );

  const toggleItem = (title: string) => {
    setExpandedItems((currentItems) => {
      const nextItems = new Set(currentItems);

      if (nextItems.has(title)) {
        nextItems.delete(title);
      } else {
        nextItems.add(title);
      }

      return nextItems;
    });
  };

  return (
    <div className="timeline-list">
      {items.map((item, index) => {
        const detailsId = `${timelineId}-details-${index}`;
        const isExpanded = expandedItems.has(item.title);
        const visibleRoles =
          areProjects && item.details && !isExpanded
            ? item.roles.slice(0, 1)
            : item.roles;
        const actionLinkClassName = `timeline-role__detail project-action-link${item.action?.mobileDisabled ? " project-action-link--desktop-only" : ""}`;

        return (
          <article
            className={`timeline-item${areProjects && isExpanded ? " timeline-item--expanded" : ""}`}
            key={item.title}
          >
            <div className="timeline-item__readables">
              <ItemHeading
                className={
                  areProjects
                    ? "timeline-item__title timeline-item__title--project"
                    : "timeline-item__title"
                }
              >
                {item.url && item.urlExternal === false ? (
                  <Link className="timeline-item__title-link" href={item.url}>
                    {item.title}
                  </Link>
                ) : item.url ? (
                  <a
                    className="timeline-item__title-link"
                    href={item.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </ItemHeading>
              <div className="timeline-roles">
                {visibleRoles.map((role) => (
                  <div className="timeline-role" key={role.label}>
                    <p className="timeline-role__label">{role.label}</p>
                    <p className="timeline-role__detail">{role.detail}</p>
                  </div>
                ))}
              </div>
              {item.action ? (
                <>
                  {item.action.disabled || !item.action.href ? (
                    <button
                      aria-disabled="true"
                      className="timeline-role__detail project-action-link"
                      disabled
                      type="button"
                    >
                      {item.action.label}
                    </button>
                  ) : item.action.external ? (
                    <a
                      className={actionLinkClassName}
                      href={item.action.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.action.label}
                    </a>
                  ) : (
                    <Link
                      className={actionLinkClassName}
                      href={item.action.href}
                    >
                      {item.action.label}
                    </Link>
                  )}
                  {item.action.mobileDisabled && !item.action.disabled && item.action.href ? (
                    <button
                      aria-disabled="true"
                      className="timeline-role__detail project-action-link project-action-link--mobile-only"
                      disabled
                      type="button"
                    >
                      {item.action.mobileDisabledLabel ?? "Desktop/tablet only"}
                    </button>
                  ) : null}
                </>
              ) : null}
              {areProjects && item.details ? (
                <button
                  aria-controls={detailsId}
                  aria-expanded={isExpanded}
                  className="timeline-role__detail project-read-more"
                  onClick={() => toggleItem(item.title)}
                  type="button"
                >
                  {isExpanded ? "Read less" : "Read more"}
                </button>
              ) : null}
            </div>
            {areProjects && item.details && isExpanded ? (
              <div className="project-details" id={detailsId}>
                {item.details.carousel ? (
                  <ProjectCarousel
                    intervalMs={item.details.carousel.intervalMs}
                    label={item.details.carousel.label}
                    slides={item.details.carousel.slides}
                  />
                ) : item.details.videoSrc ? (
                  <FadeVideo
                    aria-label={`${item.title} project demonstration`}
                    autoPlay
                    className="project-details__video"
                    controls
                    loop
                    playsInline
                    preload="metadata"
                    src={item.details.videoSrc}
                  />
                ) : item.details.thumbnail ? (
                  <Image
                    alt={item.details.thumbnail.alt}
                    className="project-details__thumbnail"
                    height={900}
                    sizes="(max-width: 900px) 100vw, 60vw"
                    src={item.details.thumbnail.src}
                    width={1600}
                  />
                ) : (
                  <div
                    className="timeline-role__detail project-details__video-placeholder"
                    role="status"
                  >
                    Video coming soon.
                  </div>
                )}
                <p className="timeline-role__detail project-details__description">
                  {item.details.description}
                </p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
