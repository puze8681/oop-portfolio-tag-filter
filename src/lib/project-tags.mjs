// @ts-check

/**
 * @template {{ tag: string }} Project
 */
export class ProjectCatalog {
  #entries;
  #tags;

  /**
   * @param {readonly Project[]} projects
   * @param {string} [language]
   */
  constructor(projects, language = "ko") {
    this.#entries = projects.map((project) => ({
      project,
      tag: project.tag.trim(),
    }));
    const tags = new Set(this.#entries.map(({ tag }) => tag));
    tags.delete("");

    const { compare } = new Intl.Collator(language);
    this.#tags = [...tags].sort(compare);
  }

  get tags() {
    return [...this.#tags];
  }

  /** @param {string} tag */
  hasTag(tag) {
    return this.#tags.includes(tag);
  }

  /** @param {string | null} tag */
  matchingProjects(tag) {
    const entries = tag === null
      ? this.#entries
      : this.#entries.filter((entry) => entry.tag === tag);

    return entries.map(({ project }) => project);
  }
}

/**
 * @template {{ tag: string }} Project
 */
export class ProjectTagFilter {
  #catalog;
  #selectedTag;

  /**
   * @param {ProjectCatalog<Project>} catalog
   * @param {string | null} [selectedTag]
   */
  constructor(catalog, selectedTag = null) {
    if (selectedTag !== null && !catalog.hasTag(selectedTag)) {
      throw new RangeError("등록된 프로젝트 태그만 선택할 수 있습니다.");
    }
    this.#catalog = catalog;
    this.#selectedTag = selectedTag;
  }

  get tags() {
    return this.#catalog.tags;
  }

  get selectedTag() {
    return this.#selectedTag;
  }

  get projects() {
    return this.#catalog.matchingProjects(this.#selectedTag);
  }

  /** @param {string | null} tag */
  select(tag) {
    if (tag === this.#selectedTag || (tag !== null && !this.#catalog.hasTag(tag))) {
      return this;
    }

    return new ProjectTagFilter(this.#catalog, tag);
  }
}
