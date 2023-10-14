import React from "react";
import { Helmet } from "react-helmet-async";

const Seo = ({ title }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta
        name="description"
        content="Web site created using create-react-app"
      />
      <meta property="og:title" content="A very important title" />
    </Helmet>
  );
};

export default Seo;
