const BasePage = require("./pages/base.page");
const HomePage = require("./pages/home.page");
const DocsPage = require("./pages/docs.page");
const BlogPage = require("./pages/blog.page");
const HeaderComponent = require("./components/header.component");
const SearchComponent = require("./components/search.component");

const pages = {
  home: new HomePage(),
  docs: new DocsPage(),
  blog: new BlogPage(),
};

/**
 * @param {"home"|"docs"|"blog"} name
 * @returns {HomePage|DocsPage|BlogPage}
 */
function page(name) {
  const instance = pages[name.toLowerCase()];
  if (!instance) {
    throw new Error(`Unknown page "${name}". Available: ${Object.keys(pages).join(", ")}`);
  }
  return instance;
}

module.exports = {
  page,
  BasePage,
  HomePage,
  DocsPage,
  BlogPage,
  HeaderComponent,
  SearchComponent,
};
