MODE ?= offer
.PHONY: build test run compare
build:
	cargo build --offline --locked
test:
	cargo test --offline --locked
	node swimming.test.mjs
	node koi-crowd.test.mjs
	node island-batch.test.mjs
	node island-save.test.mjs
	node village.test.mjs
	node paths.test.mjs
	node streets.test.mjs
	node street-walk.test.mjs
	node pedestrian-spacing.test.mjs
	node lane-yield.test.mjs
	node cleanup.test.mjs
	node district-post.test.mjs
	node doorstep.test.mjs
	node house-call.test.mjs
	node street-grade.test.mjs
	node beaches.test.mjs
	node residents.test.mjs
	node stable.test.mjs
	node riding.test.mjs
	node walks.test.mjs
	node oval.test.mjs
	node pace.test.mjs
	node lake.test.mjs
	node mount.test.mjs
	node care.test.mjs
	node inspection.test.mjs
	node inventory.test.mjs
	node grazing.test.mjs
	node runoff.test.mjs
	node freight.test.mjs
	node mountain-freight.test.mjs
	node mountain-access.test.mjs
	node mountain-dispatch.test.mjs
	node mountain-staging.test.mjs
	node crossing.test.mjs
	node shared-crossing.test.mjs
	node freight-crossing.test.mjs
	node foundry-orders.test.mjs
	node ranch-jobs.test.mjs
	node ranch-board.test.mjs
	node south.test.mjs
	node delivery-skills.test.mjs
	node stair-foundation.test.mjs
	node traffic.test.mjs
	node terrain.test.mjs
	node harbor.test.mjs
	node gardens.test.mjs
	node waterfront.test.mjs
	node crater.test.mjs
	node river.test.mjs
	node paddies.test.mjs
	node irrigation.test.mjs
	node drainage.test.mjs
	node spring.test.mjs
	node season.test.mjs
run: build
	@target/debug/runnethover $(MODE)
compare: build
	@for mode in wait offer take; do target/debug/runnethover $$mode || exit 1; done

.PHONY: play web pages check-pages
check-pages:
	node tools/check-pages.mjs
NPM_CACHE ?= target/npm
node_modules/.ready: package-lock.json package.json
	npm ci --cache "$(NPM_CACHE)" --no-audit --no-fund
	touch $@
web: node_modules/.ready
	sh wasm.sh
	node_modules/.bin/vite build
# A copy that runs from any subpath, kept in the repository for GitHub Pages.
pages: node_modules/.ready
	sh wasm.sh
	node_modules/.bin/vite build --base=./ --outDir pages --emptyOutDir
	touch pages/.nojekyll
play: web
	node_modules/.bin/vite preview --host 127.0.0.1 --open

.PHONY: orchard-parity
orchard-parity: build
	sh wasm.sh
	node orchard.test.mjs
