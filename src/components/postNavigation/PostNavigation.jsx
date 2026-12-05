import React, { Fragment } from "react";
import PropTypes from "prop-types";
import { Link } from "gatsby-plugin-react-i18next";

import * as styles from "./postNavigation.module.scss";

// Footer links of a details page (blog post, project...): newer entry · home · older entry.
// Paths are language-agnostic (e.g. "/posts/hola-mundo/"); the i18n <Link> adds the prefix.
// A link without a path (first/last entry) is left out, along with its separator.
const PostNavigation = ({ newerTo, olderTo, homeTo = "/", labels }) => {
  const items = [
    newerTo && {
      key: "newer",
      to: newerTo,
      rel: "prev",
      content: (
        <>
          <span aria-hidden="true">← </span>
          {labels.newer}
        </>
      ),
    },
    false && { key: "home", to: homeTo, content: labels.home },
    olderTo && {
      key: "older",
      to: olderTo,
      rel: "next",
      content: (
        <>
          {labels.older}
          <span aria-hidden="true"> →</span>
        </>
      ),
    },
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <nav
      className={styles.navigation}
      aria-label={labels.navigation}
    >
      {items.map((item, index) => (
        <Fragment key={item.key}>
          {index > 0 && (
            <span
              className={styles.separator}
              aria-hidden="true"
            >
              ▪
            </span>
          )}
          <Link
            to={item.to}
            rel={item.rel}
            className={styles.link}
          >
            {item.content}
          </Link>
        </Fragment>
      ))}
    </nav>
  );
};

PostNavigation.propTypes = {
  newerTo: PropTypes.string,
  olderTo: PropTypes.string,
  homeTo: PropTypes.string,
  labels: PropTypes.shape({
    navigation: PropTypes.string,
    newer: PropTypes.node.isRequired,
    home: PropTypes.node.isRequired,
    older: PropTypes.node.isRequired,
  }).isRequired,
};

export default PostNavigation;
