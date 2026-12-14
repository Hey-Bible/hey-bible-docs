<p align="center">
  <img alt="Hey Bible" src="static/img/og-image.png" width="1200" />
</p>

# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```
$ USE_SSH=true yarn deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

### Analytics

The site sends page views (including pages opened without a reload), page leaves and clicks to PostHog, in the "Hey Bible" project shared with heybible.org and the podcast site. The settings are in `src/analytics/config.mjs`, and `docusaurus.config.ts` loads `src/analytics/client.js` on every page. It is cookieless and anonymous: nothing is stored in the browser and no visitor is identified, so there is no consent banner. [heybible.org/privacy](https://heybible.org/privacy) describes it. Only `docs.heybible.app` sends events; `npm start`, `npm run serve` and other hosts don't even load posthog-js. GitHub Pages can't proxy requests, so events go straight to `us.i.posthog.com`.
