import assert from "node:assert/strict";
import { test } from "node:test";
import { ProjectCatalog, ProjectTagFilter } from "../src/lib/project-tags.mjs";

const projects = Object.freeze([
  Object.freeze({ id: 1, tag: "Flutter" }),
  Object.freeze({ id: 2, tag: "Android" }),
  Object.freeze({ id: 3, tag: " Flutter " }),
  Object.freeze({ id: 4, tag: "Flutter / Web" }),
  Object.freeze({ id: 5, tag: " " }),
]);

const createFilter = () => new ProjectTagFilter(new ProjectCatalog(projects));

test("태그를 중복 없이 표시하고 빈 태그를 선택지에서 제외한다", () => {
  const filter = createFilter();

  assert.deepEqual(filter.tags, ["Android", "Flutter", "Flutter / Web"]);
});

test("태그가 일치하는 프로젝트를 기존 순서대로 반환한다", () => {
  const initial = createFilter();
  const filtered = initial.select("Flutter");

  assert.deepEqual(filtered.projects.map(({ id }) => id), [1, 3]);
  assert.equal(filtered.selectedTag, "Flutter");
  assert.equal(initial.selectedTag, null);
  assert.deepEqual(initial.projects, projects);
});

test("전체 태그를 선택하면 원래 목록과 순서를 복원한다", () => {
  const filtered = createFilter().select("Flutter");
  const reset = filtered.select(null);

  assert.equal(reset.selectedTag, null);
  assert.deepEqual(reset.projects, projects);
  assert.equal(filtered.selectedTag, "Flutter");
});

test("등록되지 않은 태그 요청은 기존 선택과 결과를 보존한다", () => {
  const filtered = createFilter().select("Android");

  assert.equal(filtered.select("없는 태그"), filtered);
  assert.deepEqual(filtered.projects.map(({ id }) => id), [2]);
  assert.throws(() => new ProjectTagFilter(new ProjectCatalog(projects), "없는 태그"), RangeError);
});

test("빈 목록에서도 선택지와 표시 결과를 안전하게 반환한다", () => {
  const filter = new ProjectTagFilter(new ProjectCatalog([]));

  assert.deepEqual(filter.tags, []);
  assert.deepEqual(filter.projects, []);
  assert.equal(filter.select("Flutter"), filter);
});

test("반환된 배열을 수정해도 카탈로그의 목록과 선택지는 보존된다", () => {
  const filter = createFilter();

  filter.tags.pop();
  filter.projects.reverse();

  assert.deepEqual(filter.tags, ["Android", "Flutter", "Flutter / Web"]);
  assert.deepEqual(filter.projects, projects);
});

test("프로젝트를 추가하면 별도 태그 설정 없이 선택지에 반영한다", () => {
  const newProject = { id: 6, tag: "Swift" };
  const filter = new ProjectTagFilter(new ProjectCatalog([...projects, newProject]));

  assert.ok(filter.tags.includes("Swift"));
  assert.deepEqual(filter.select("Swift").projects, [newProject]);
});
