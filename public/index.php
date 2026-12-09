<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="ProjeQuality Search. Una nueva forma de explorar Internet.">
<title>ProjeQuality Search</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <div class="brand">ProjeQuality</div>
    <nav>
        <a href="https://projequality.com">Sitio oficial</a>
        <button id="theme" aria-label="Cambiar tema">◐</button>
    </nav>
</header>

<main>
    <section class="search-container">

        <div class="logo">PQ</div>

        <h1>ProjeQuality<span> Search</span></h1>

        <p class="subtitle">
            Explora. Descubre. Transforma.
        </p>

        <form id="search-form">
            <div class="search-box">
                <input id="query"
                    type="search"
                    placeholder="Buscar en Internet..."
                    autocomplete="off"
                    aria-label="Buscar en Internet"
                    required>
                <button type="submit">Buscar</button>
            </div>

            <select id="engine" aria-label="Proveedor de búsqueda">
                <option value="google">Google</option>
                <option value="bing">Bing</option>
                <option value="duckduckgo">DuckDuckGo</option>
            </select>
        </form>

        <div class="shortcuts" id="shortcuts"></div>

        <button class="add-shortcut" id="add-shortcut">
            + Añadir acceso directo
        </button>

    </section>
</main>

<footer>
    <span>© 2026 ProjeQuality</span>
    <span>Prototype · 1.0.0 RC1</span>
</footer>

<script src="app.js"></script>
</body>
</html>
