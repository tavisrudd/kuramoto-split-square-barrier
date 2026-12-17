SHELL := /bin/bash
export SOURCE_DATE_EPOCH := 1797379200
.PHONY: check update
check update:
	@set -eu; out=$$(mktemp -d); trap 'rm -rf "$$out"' EXIT; \
	mkdir -p "$$out/visual_proof/pages"; \
	for doc in main visual_proof/guide; do \
	  latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir="$$out/$$(dirname $$doc)" "$$doc.tex"; \
	  if grep -Em 4 'Overfull|Missing character|LaTeX Warning|undefined references' "$$out/$$doc.log" | head -4 | grep -q .; then exit 1; fi; \
	done; \
	pdftoppm -png -r 180 "$$out/visual_proof/guide.pdf" "$$out/visual_proof/pages/page"; \
	if [[ "$@" == update ]]; then mkdir -p visual_proof/pages; \
	  cp "$$out/main.pdf" .; cp "$$out/visual_proof/guide.pdf" visual_proof/; \
	  cp "$$out"/visual_proof/pages/page-*.png visual_proof/pages/; fi; \
	cmp main.pdf "$$out/main.pdf"; cmp visual_proof/guide.pdf "$$out/visual_proof/guide.pdf"; \
	diff -qr visual_proof/pages "$$out/visual_proof/pages"
