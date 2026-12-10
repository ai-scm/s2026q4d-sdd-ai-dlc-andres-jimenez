---
name: mindmap-generator
description: Analiza documentos y genera mapas mentales editables en draw.io.
argument-hint: "[ruta del archivo Markdown]"
user-invocable: true
disable-model-invocation: true
---

# Mindmap Generator

## Objetivo

Convertir el contenido de un archivo proporcionado por el usuario en un mapa mental conceptual y editable, cuya entrega principal sea un archivo `.drawio` válido.

La salida obligatoria es un único archivo `.drawio`. No reemplaces esa entrega por Mermaid, Markmap, HTML, SVG, PNG ni una imagen estática. Puedes generar archivos auxiliares únicamente si el usuario los solicita.

## Activación y entrada

Activa esta skill cuando el usuario solicite crear, construir, generar o actualizar un mapa mental a partir de un archivo.

1. Identifica el archivo de entrada y confirma su ruta real en el espacio de trabajo.
2. Si el usuario no especificó la ruta, busca archivos de entrada relevantes en el proyecto. Si hay varios candidatos razonables, pregunta cuál debe utilizarse.
3. Lee el documento completo antes de diseñar el mapa. No te bases únicamente en el nombre, los primeros párrafos o una vista parcial.
4. Admite principalmente Markdown (`.md`) y texto plano (`.txt`). También puedes procesar PDF, DOCX, HTML u otros formatos si el entorno proporciona una herramienta fiable para leerlos. Si no puedes extraer su contenido completo, informa la limitación y solicita una versión legible; no inventes contenido.
5. Conserva el archivo de entrada sin modificarlo.
6. Determina el idioma predominante del documento y utiliza ese idioma en las etiquetas del mapa, salvo que el usuario indique otro.

## Procedimiento obligatorio

### Fase 1: comprensión

- Identifica el tema global y el propósito del documento.
- Extrae ideas, conceptos, definiciones, principios, etapas, componentes, argumentos y ejemplos relevantes.
- Distingue ideas centrales de detalles accesorios.
- Si el documento contiene varias lecturas, capítulos o fuentes, identifica cada una y conserva su identidad cuando aporte valor.
- Detecta coincidencias, diferencias, dependencias, causas, consecuencias y relaciones entre secciones.
- No agregues conocimiento externo, ejemplos nuevos ni relaciones no respaldadas por el documento.

### Fase 2: modelo conceptual

Antes de generar XML, construye internamente una estructura jerárquica:

- Nodo raíz: tema central, expresado con una etiqueta breve.
- Nivel 1: entre 3 y 7 ramas principales, siempre que el contenido lo permita. No fuerces esa cantidad si el documento requiere otra estructura.
- Nivel 2: conceptos secundarios asociados a cada rama.
- Nivel 3 y posteriores: detalles indispensables, características o ejemplos breves.
- Relaciones transversales: solo cuando exista una relación semántica clara entre ramas distintas.

No conviertas automáticamente cada encabezado del documento en una rama. Agrupa conceptos equivalentes y organiza por significado, no solo por orden de aparición.

Si hay tres lecturas, no crees obligatoriamente tres ramas principales: hazlo cuando la comparación por lectura sea la organización más fiel. Si los conceptos se integran mejor por temas, organiza por ejes temáticos y señala la procedencia de cada idea mediante etiquetas breves cuando sea útil.

### Fase 3: diseño visual

Consulta `references/mindmap-design.md` y aplica sus criterios.

Preferencias:

- Distribución radial alrededor del nodo central.
- Ramas principales distribuidas en sectores para reducir cruces.
- Colores consistentes para distinguir ramas principales.
- Jerarquía visual clara entre nodo central, ramas y hojas.
- Etiquetas concisas; evita párrafos.
- Tamaño de lienzo suficiente para que los nodos no se superpongan.
- Conectores detrás de los nodos y sin cruces innecesarios.
- Relaciones transversales con un estilo distinto al de las conexiones jerárquicas.

Si el documento es muy extenso, prioriza la síntesis conceptual sin perder los temas esenciales. No reduzcas el mapa a una lista superficial.

### Fase 4: generación del archivo

Consulta `references/drawio-format.md`.

1. Genera XML nativo de diagrams.net usando `mxfile`, `diagram`, `mxGraphModel`, `root` y elementos `mxCell`.
2. Cada nodo debe tener un identificador único.
3. Cada conector debe referenciar identificadores de nodos existentes.
4. Escapa correctamente los caracteres XML en etiquetas y atributos.
5. Incluye geometría y estilos explícitos para que el diagrama se visualice al abrirse.
6. Utiliza un nombre de archivo descriptivo, por ejemplo `mapa-mental.drawio`.
7. Guarda el archivo en la carpeta `output/` del proyecto. Si no existe, créala.
8. No sobrescribas un archivo existente sin comprobarlo. Si ya existe un resultado con el mismo nombre, crea un nombre alternativo o pregunta al usuario.

### Fase 5: validación

Antes de entregar:

- Comprueba que el archivo se haya escrito en la ruta indicada.
- Analiza el XML con un parser XML disponible, por ejemplo Python `xml.etree.ElementTree`, o una herramienta equivalente.
- Verifica que existan los elementos `mxfile`, `diagram`, `mxGraphModel` y `root`.
- Verifica que los IDs de las celdas sean únicos.
- Verifica que cada conector tenga `source` y `target` válidos cuando corresponda.
- Verifica que cada nodo tenga geometría y que los nodos no compartan exactamente la misma posición.
- Revisa visualmente el resultado si existe una herramienta de previsualización disponible.
- Si la validación falla, corrige el XML y vuelve a validarlo.
- No afirmes que el archivo fue validado o abierto en draw.io si solo comprobaste que se escribió.

## Herramientas y autonomía

- Utiliza las herramientas disponibles en el entorno para leer archivos, crear carpetas, escribir XML y ejecutar validaciones.
- No dependas de un servidor MCP para generar el archivo. Si existe una integración MCP de draw.io, puedes utilizarla para previsualizar o comprobar el resultado, pero conserva el `.drawio` como entregable.
- Si puedes ejecutar código local, puedes usar Python estándar para serializar y validar XML. No instales dependencias externas salvo que sea necesario y el usuario lo autorice.
- Si no puedes escribir archivos en el entorno, entrega el XML completo en un bloque de código e indica cómo guardarlo como `.drawio`. No simules que creaste un archivo descargable.

## Entrega

La entrega principal debe ser el archivo `.drawio`.

Al terminar, informa brevemente:

- Ruta del archivo generado.
- Tema central identificado.
- Criterio de organización utilizado.
- Resultado de la validación XML.
- Limitaciones relevantes, si las hubo.

No generes PNG, PDF, HTML, Markdown auxiliar ni otros formatos salvo que el usuario los solicite.