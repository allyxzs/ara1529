.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1529 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1529 demo
grafico:
	./bin/ara1529 grafico > assets/grafico.svg
serve:
	./bin/ara1529 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1529 grafico > /tmp/ara1529-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1529-grafico-check.svg
	./bin/ara1529 demo > /dev/null
	./bin/ara1529 guide exemplo/procuracao.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
