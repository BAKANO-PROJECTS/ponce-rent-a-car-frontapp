<script setup lang="ts">
import { onMounted, ref } from 'vue'
import APIBase from '@/services/httpBase'
import { useUserStore } from '@/stores/user'
import type { ApiError } from '@/types'

interface Guide {
  codex: string
  claude: string
  prompt: string
  analysis: string
  sections: { title: string; steps: string[]; links: [string, string][] }[]
}

class GuideService extends APIBase {
  async load() {
    return (await this.get<Guide>('admin/guia')).data
  }
}

const user = useUserStore()
const guide = ref<Guide>()
const error = ref('')
const copied = ref('')
const client = ref<'codex' | 'claude'>('codex')
const service = new GuideService()

async function load() {
  error.value = ''
  try {
    guide.value = await service.load()
  } catch (e) {
    error.value = (e as ApiError).message || 'No se pudo abrir la guía.'
  }
}

async function copy(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = label + ' copiado.'
  } catch {
    copied.value = 'Selecciona el texto y cópialo manualmente.'
  }
}

onMounted(load)
</script>

<template>
  <div class="guide">
    <header>
      <RouterLink to="/admin/campanas">← Campañas</RouterLink>
      <span>Ponce’s Rent a Car</span>
    </header>
    <article>
      <h1>Guía de conexión y campañas</h1>
      <p v-if="error" role="alert">{{ error }}</p>
      <button v-if="error" class="btn btn--dark" @click="load">Reintentar</button>
      <p v-else-if="!guide" role="status">Cargando guía…</p>
      <template v-else>
        <p>Usa Chrome con un perfil temporal para revisar las páginas de Ponce. Las cuentas de Google y Meta se administran por separado.</p>
        <nav aria-label="Contenido de la guía">
          <a href="#conexion">Conectar el MCP</a>
          <a v-for="(section, i) in guide.sections" :key="section.title" :href="'#paso-' + i">{{ section.title }}</a>
        </nav>
        <section id="conexion">
          <h2>Conectar Chrome DevTools MCP</h2>
          <p>En tu computador, comprueba que tengas Chrome 149 o superior y Node.js 22.12 o superior. Ejecuta <code>node -v</code> y <code>npx -v</code> en la terminal. El servidor usa la versión 1.17.0.</p>
          <div class="options" role="group" aria-label="Aplicación">
            <button v-for="app in ['codex', 'claude'] as const" :key="app" :aria-pressed="client === app" @click="client = app">
              {{ app === 'codex' ? 'Codex' : 'Claude Desktop' }}
            </button>
          </div>
          <p v-if="client === 'codex'">En <code>~/.codex/config.toml</code> añade este bloque una sola vez. Si ya existe <code>ponce_chrome</code>, comprueba su configuración. Abre una sesión nueva y escribe <code>/mcp</code>.</p>
          <p v-else>En Claude Desktop, abre Ajustes → Desarrollador → Editar configuración. En <code>claude_desktop_config.json</code>, añade <code>ponce_chrome</code> a <code>mcpServers</code> conservando los otros servidores. Reinicia Claude y comprueba Conectores.</p>
          <p>Si la aplicación no encuentra <code>npx</code>, sustituye el comando por la ruta que devuelve <code>which npx</code> en macOS o <code>where npx</code> en Windows.</p>
          <button class="btn btn--dark" @click="copy(guide[client], 'Bloque de configuración')">Copiar configuración</button>
          <details>
            <summary>Ver configuración completa</summary>
            <pre>{{ guide[client] }}</pre>
          </details>
          <h3>Comprobar la conexión</h3>
          <blockquote>{{ guide.prompt }}</blockquote>
          <button class="btn btn--ghost" @click="copy(guide.prompt, 'Mensaje de prueba')">Copiar prueba</button>
          <p>Busca los destinos publicados. Si falla, comprueba la versión de Chrome, la ruta de npx y la configuración. El perfil se cierra tras cinco minutos de inactividad.</p>
          <p>El filtro permite los recursos públicos seleccionados y las rutas de Search Console, incluida <code>/u/4/search-console</code>. El perfil nuevo empieza sin sesión. Abre las cuentas con tu acceso autorizado, fuera del MCP. No copies cookies, tokens ni contraseñas.</p>
          <p>Para desconectar, ejecuta <code>codex mcp remove ponce_chrome</code> o elimina solo esa entrada de Claude Desktop y reinicia la aplicación.</p>
          <a href="https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md" target="_blank" rel="noopener noreferrer">Documentación oficial de Chrome</a>
        </section>
        <section v-for="(section, i) in guide.sections" :id="'paso-' + i" :key="section.title">
          <h2>{{ section.title }}</h2>
          <ol><li v-for="step in section.steps" :key="step">{{ step }}</li></ol>
          <div class="links">
            <a v-for="[title, url] in section.links" :key="url" :href="url" target="_blank" rel="noopener noreferrer">{{ title }} ↗</a>
          </div>
        </section>
        <h3>Instrucción para Claude</h3>
        <blockquote>{{ guide.analysis }}</blockquote>
        <button class="btn btn--dark" @click="copy(guide.analysis, 'Mensaje de análisis')">Copiar instrucción</button>
      </template>
      <p v-if="copied" class="notice" role="status">{{ copied }}</p>
    </article>
    <footer>
      <RouterLink to="/admin/campanas">Volver a Campañas</RouterLink>
      <RouterLink to="/admin/login" @click="user.clear()">Cerrar sesión</RouterLink>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.guide {
  background: $paper;
  color: $navy;
  min-height: 100dvh;
  overflow-wrap: anywhere;
  header, footer {
    @include flex(row, center, space-between, 1rem);
    flex-wrap: wrap;
    padding: 1.2rem max(1rem, calc((100% - 880px) / 2));
    background: $navy;
    color: $on-dark;
    font-weight: 700;
    a { color: $accent; }
  }
  article {
    max-width: 920px;
    margin: auto;
    padding: 2rem 1.25rem 4rem;
    line-height: 1.65;
  }
  h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
  h2 { margin-bottom: 1rem; font-size: clamp(1.45rem, 3vw, 2rem); }
  h3 { margin-top: 1.5rem; }
  p, li, blockquote { margin-block: 1rem; }
  ol { padding-left: 1.4rem; }
  section { border-top: 1px solid $line; padding-block: 2rem; }
  nav, .options, .links {
    @include flex(row, center, flex-start, 0.75rem);
    flex-wrap: wrap;
    margin-block: 1.25rem;
  }
  article a, summary { color: $blue; text-decoration: underline; font-weight: 700; }
  summary { cursor: pointer; padding-block: 1rem; }
  .options button {
    padding: 0.7rem 1rem;
    border-radius: $radius-sm;
    border: 1px solid $line;
    font-weight: 700;
    &[aria-pressed='true'] { background: $navy; color: $on-dark; }
  }
  pre, blockquote {
    padding: 1rem;
    background: $surface;
    border-left: 4px solid $accent;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .notice {
    position: fixed;
    bottom: 1rem;
    right: 1rem;
    left: 1rem;
    margin: 0 auto;
    max-width: 24rem;
    text-align: center;
    padding: 0.75rem;
    background: $navy;
    color: $on-dark;
    border-radius: $radius-sm;
    pointer-events: none;
  }
}
</style>
