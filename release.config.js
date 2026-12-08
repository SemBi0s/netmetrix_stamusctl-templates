const github = [
  "@semantic-release/github",
  {
    assets: [],
  },
];

/**
 * @type {import('semantic-release').GlobalConfig}
 */
module.exports = {
  tagFormat: "${version}",
  branches: ["main", { name: "next", prerelease: true }],
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        preset: "conventionalcommits",
      },
    ],
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/git",
      {
        message:
          "ci(release): release ${nextRelease.version}\n\n${nextRelease.notes}",
      },
    ],
    github,
  ],
};
