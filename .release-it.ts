import type { Config } from "release-it";
import { readFileSync } from "node:fs";

type BumpCommit = {
  type?: string | null;
  scope?: string | null;
  revert?: unknown;
  notes: { title: string }[];
};

// Every commit type is listed in the changelog, and the order here is the
// section order. Only the release commit stays out, and it must come before the
// general chore entry to match first. Keep this list the same as the one in
// AGENTS.md.
const types = [
  { type: "feat", section: "Features" },
  { type: "feature", section: "Features" },
  { type: "improve", section: "Improvements" },
  { type: "fix", section: "Bug Fixes" },
  { type: "perf", section: "Performance Improvements" },
  { type: "refactor", section: "Code Refactoring" },
  { type: "docs", section: "Documentation" },
  { type: "test", section: "Tests" },
  { type: "build", section: "Build System" },
  { type: "ci", section: "Continuous Integration" },
  { type: "style", section: "Styles" },
  { type: "chore", scope: "release", effect: "hidden" },
  { type: "chore", section: "Miscellaneous Chores" },
  { type: "revert", section: "Reverts" },
];

const typeNames = new Set(types.map(({ type }) => type));

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as {
  version: string;
};

const isBeforeOne = version.startsWith("0.");

// Levels are 0 for major, 1 for minor, and 2 for patch. Before 1.0 a breaking
// change bumps minor, so 1.0.0 is only released on purpose with
// `bun run release major`. The preset's own `preMajor` option is not used,
// because it would also turn a `feat` into a patch.
const whatBump = (commits: BumpCommit[]) => {
  const released = commits.filter(
    ({ type, scope }) => !(type === "chore" && scope === "release"),
  );

  if (released.some(({ notes }) => notes.length > 0)) {
    return { level: isBeforeOne ? 1 : 0, reason: "There are breaking changes" };
  }

  if (released.some(({ type }) => type === "feat" || type === "feature")) {
    return { level: 1, reason: "There are new features" };
  }

  if (
    released.some(({ type, revert }) => revert || (type && typeNames.has(type)))
  ) {
    return { level: 2, reason: "There are only fixes and other changes" };
  }

  return null;
};

// This only writes the version and the changelog on development. The workflow in
// `.github/workflows/release.yml` adds the tag and the GitHub release after the
// pull request to main is merged.
const config: Config = {
  git: {
    requireBranch: "development",
    requireCommits: true,
    commitMessage: "chore(release): v${version}",
    tag: false,
    tagName: "v${version}",
  },
  npm: {
    publish: false,
  },
  plugins: {
    "@release-it/conventional-changelog": {
      infile: "CHANGELOG.md",
      whatBump,
      preset: {
        name: "conventionalcommits",
        types,
      },
    },
  },
};

export default config;
