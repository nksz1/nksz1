import fs from "node:fs";
const { login } = JSON.parse(fs.readFileSync("profile/config.json", "utf8"));
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.log("No GITHUB_TOKEN. Keeping the last generated statistics.");
  process.exit(0);
}
const query = fs.readFileSync("profile/query.graphql", "utf8");
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: "Bearer " + token,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ query, variables: { login } }),
  signal: AbortSignal.timeout(30000),
});
if (!res.ok) throw Error("GitHub API returned " + res.status);
const { data, errors } = await res.json();
if (
  errors?.length ||
  !data?.user?.contributionsCollection?.contributionCalendar?.weeks?.length
)
  throw Error(
    "Incomplete GitHub data. Existing cards preserved. " +
      (errors?.[0]?.message ?? ""),
  );
fs.mkdirSync("profile/data", { recursive: true });
fs.writeFileSync("profile/data/github.json", JSON.stringify(data.user));
