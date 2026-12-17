.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1321 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1321 demo
grafico:
	./bin/ara1321 grafico assets/grafico.svg
serve:
	./bin/ara1321 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1321 grafico /tmp/ara1321-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1321-grafico-check.svg
	./bin/ara1321 demo > /dev/null
	./bin/ara1321 route exemplo/roteiro.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
