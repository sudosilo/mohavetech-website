/* One time cleanup: deletes five Vercel projects that now live on GitHub Pages, and retires nota-city on Railway. */
const V = process.env.VERCEL_TOKEN, S = process.env.VERCEL_SLUG, R = process.env.RAILWAY_TOKEN;
const MOVED = ["2026-11-25-ten-turn-machine", "2026-11-27-orange-whatareyou", "beewars", "cockpit-racer", "anthropic-percentage-pop-up-game"];
const gql = async (query, variables) => (await fetch("https://backboard.railway.com/graphql/v2", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + R }, body: JSON.stringify({ query, variables }) })).json();
(async () => {
  for (const r of MOVED) {
    const c = (await fetch("https://sudosilo.github.io/" + r + "/")).status;
    if (c !== 200) { console.log(r, "Pages answered", c, "so the Vercel copy is kept"); continue; }
    const p = await (await fetch("https://api.vercel.com/v9/projects?search=" + r + "&slug=" + S, { headers: { Authorization: "Bearer " + V } })).json();
    for (const x of (p.projects || []).filter(x => x.link && x.link.repo === r)) {
      const d = await fetch("https://api.vercel.com/v9/projects/" + x.id + "?slug=" + S, { method: "DELETE", headers: { Authorization: "Bearer " + V } });
      console.log("vercel delete", x.name, d.status);
    }
  }
  const me = await gql("query { me { workspaces { id } } }");
  for (const w of me.data.me.workspaces) {
    const pr = await gql("query P($w: String!) { projects(first: 500, workspaceId: $w) { edges { node { id name } } } }", { w: w.id });
    for (const e of pr.data.projects.edges.filter(e => e.node.name === "nota-city")) {
      console.log("railway delete nota-city", JSON.stringify(await gql("mutation D($id: String!) { projectDelete(id: $id) }", { id: e.node.id })));
    }
  }
})();
