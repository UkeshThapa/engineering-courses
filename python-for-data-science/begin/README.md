## Enviroments 

### uv 

Install UV
```text
brew install uv
```

Check the version
```cmd
uv --version

```

Initialize the project
```cmd
uv init --bare
```

Configure the Python version

```cmd
uv python install 3.13
uv python pin 3.13
```

Create the virtual environment

```cmd
uv sync
```
<hr>

Add Ruff for teaching PEP 8

```cmd
uv add --dev ruff
```

Check code quality:
```cmd
uv add --dev ruff
```

Format code::
```cmd
uv run ruff format .
```

Automatically fix supported lint issUES:
```cmd
uv run ruff check --fix .
```
