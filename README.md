# Biao Chen

Academic website at [max-chenb.github.io](https://max-chenb.github.io/), built with Jekyll.

- Edit the introduction in `index.md` and contact information in `_config.yml`.
- Keep `_data/news.yml` in reverse chronological order. Home shows five entries and `/news/` shows all years.
- Update `_data/papers.yml` for publications, BibTeX and the CV. Set `selected_order` to a number starting at 1 to feature a paper on both homepages.
- Check each author name and its position against the final published byline. Populate `corresponding` and `equal` from the author notes for that specific version. For preprints use the latest public version.
- Experience and CV share `_includes/experience.html` and `_data/honors.yml`. The archived Projects page (`projects.md` and `_data/projects.yml`) is excluded from the site.
- Run `jekyll serve` with a local Jekyll installation. The site uses no custom plugins.

The build exclusions in `_config.yml` control the generated site only. Files committed to a public repository remain accessible through GitHub.

Originally based on [Hanlin Cai's website](https://github.com/GuangLun2000/GuangLun2000.github.io). See [LICENSE](LICENSE).

## 简体中文

The six pages under `zh/` mirror the English routes. The language switcher pairs paths by adding or removing `/zh`. Keep the navigation, metadata and sitemap in sync when adding pages. Edit interface labels in `_data/ui.yml`, and add a `zh` field to news and honors entries. The research and service sections use `_includes/experience.html` and `_includes/experience-zh.html`. Both languages share one publication list with original English titles, author order, venues and BibTeX.
