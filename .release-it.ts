import type { Config } from "release-it";
import { execFileSync } from "node:child_process";

type BumpCommit = {
  type?: string | null;
  revert?: unknown;
  notes: { title: string }[];
};

// Every commit type is listed in the changelog, and the order here is the
// section order. Keep this list the same as the one in AGENTS.md.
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
  { type: "chore", section: "Miscellaneous Chores" },
  { type: "revert", section: "Reverts" },
];

const typeNames = new Set(types.map(({ type }) => type));

const isBeforeOne =
  execFileSync("git", ["tag", "--list", "v[1-9]*"], {
    encoding: "utf8",
  }).trim() === "";

// Levels are 0 for major, 1 for minor, and 2 for patch. Before 1.0 a breaking
// change bumps minor, so 1.0.0 is only released on purpose, with the `major`
// label on the pull request. The preset's own `preMajor` option is not used,
// because it would also turn a `feat` into a patch.
const whatBump = (commits: BumpCommit[]) => {
  if (commits.some(({ notes }) => notes.length > 0)) {
    return { level: isBeforeOne ? 1 : 0, reason: "There are breaking changes" };
  }

  if (commits.some(({ type }) => type === "feat" || type === "feature")) {
    return { level: 1, reason: "There are new features" };
  }

  if (
    commits.some(({ type, revert }) => revert || (type && typeNames.has(type)))
  ) {
    return { level: 2, reason: "There are only fixes and other changes" };
  }

  return null;
};

// Runs in `.github/workflows/release.yml` after a pull request is merged into
// main. It only adds a tag and a GitHub release. The version comes from the last
// tag, so nothing is written to `package.json` or to a changelog file.
const config: Config = {
  git: {
    requireBranch: "main",
    requireCommits: true,
    commit: false,
    tagName: "v${version}",
    tagAnnotation: "v${version}",
  },
  npm: false,
  github: {
    release: true,
    releaseName: "v${version}",
  },
  plugins: {
    "@release-it/conventional-changelog": {
      whatBump,
      preset: {
        name: "conventionalcommits",
        types,
      },
    },
  },
};

export default config;
