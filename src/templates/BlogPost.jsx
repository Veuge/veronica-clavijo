import React, { useRef } from "react";
import { graphql } from "gatsby";
import { MDXProvider } from "@mdx-js/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";

import Layout from "../components/layout/Layout";
import Seo from "../components/seo/Seo";
import Tag from "../components/tag/Tag";
import CodeBlock from "../components/Code";
import PostLink from "../components/PostLink";
import TableOfContents from "../components/tableOfContents/TableOfContents";
import ImageLightbox from "../components/imageLightbox/ImageLightbox";
import PostNavigation from "../components/postNavigation/PostNavigation";
import { POSTS } from "../helpers";
import * as styles from "../styles/blogpost.module.scss";

const components = {
  pre: CodeBlock,
  a: PostLink,
};

const BlogPost = ({ data, children, pageContext }) => {
  const { t } = useTranslation();
  const {
    mdx: { frontmatter, tableOfContents },
  } = data;
  // The lightbox listens to image clicks inside the post body.
  const postRef = useRef(null);

  return (
    <Layout section={POSTS}>
      <article className={styles.blogPostContainer}>
        <div
          className={styles.post}
          ref={postRef}
        >
          <h1 className={styles.postTitle}>{frontmatter.title}</h1>
          <div className={styles.metaInfoContainer}>
            <span>{frontmatter.date}</span>
            {frontmatter.tags?.length > 0 && (
              <>
                <FontAwesomeIcon
                  icon={faEllipsisV}
                  className={styles.separatorIcon}
                />
                {frontmatter.tags.map((tag) => (
                  <Tag
                    key={tag}
                    tag={tag}
                    linked
                  />
                ))}
              </>
            )}
          </div>
          <TableOfContents toc={tableOfContents} />
          <MDXProvider components={components}>{children}</MDXProvider>
          <PostNavigation
            newerTo={pageContext.newerPath}
            olderTo={pageContext.olderPath}
            labels={{
              navigation: t("entry_navigation"),
              newer: t("newer_post"),
              home: t("home"),
              older: t("older_post"),
            }}
          />
        </div>
        <ImageLightbox containerRef={postRef} />
      </article>
    </Layout>
  );
};

export default BlogPost;

export const Head = (props) => {
  const { frontmatter } = props.data.mdx;

  return (
    <Seo
      {...props}
      section={POSTS}
      title={frontmatter.title}
      description={frontmatter.description}
      type="article"
      publishedTime={frontmatter.isoDate}
    />
  );
};

export const query = graphql`
  query PostByIdAndLanguage($id: String!, $language: String!) {
    mdx(id: { eq: $id }) {
      tableOfContents(maxDepth: 3)
      frontmatter {
        date(formatString: "D MMMM YYYY", locale: $language)
        isoDate: date(formatString: "YYYY-MM-DD")
        title
        description
        tags
      }
    }
    locales: allLocale(filter: { language: { eq: $language } }) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`;
