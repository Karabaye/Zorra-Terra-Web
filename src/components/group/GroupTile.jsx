import React from "react";
import { Link } from "react-router-dom";
import { groupPhotoProps } from "./groupPhotos";

/** A large photo tile for a group experience (photo and title only); opens the experience's page. */
export default function GroupTile({ item, sizes = "(min-width: 768px) 560px, 100vw" }) {
  return (
    <Link to={`/group-trips/${item.slug}`} className="gt-tile">
      <img {...groupPhotoProps(item.photo, sizes)} alt="" loading="lazy" decoding="async" />
      <span className="gt-tile__shade" aria-hidden="true" />
      <span className="gt-tile__body">
        <span className="gt-tile__title">{item.title}</span>
        <span className="gt-tile__link">
          View Experience
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
