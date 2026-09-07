.PHONY: serve
serve:
	python3 -m http.server 8000

.PHONY: clean
clean:
	@echo "Nothing to clean for a static HTML/CSS site."
