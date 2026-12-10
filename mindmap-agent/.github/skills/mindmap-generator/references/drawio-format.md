# Especificación de generación draw.io

## 1. Formato de archivo

Genera un archivo XML no comprimido con extensión `.drawio`, compatible con diagrams.net.

Estructura mínima:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net" version="24.7.17">
  <diagram id="mindmap-page" name="Mapa mental">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10"
                  guides="1" tooltips="1" connect="1"
                  arrows="1" fold="1" page="1"
                  pageScale="1" pageWidth="1600" pageHeight="1200"
                  math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <!-- nodos y conectores -->
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

Puedes ajustar `pageWidth`, `pageHeight`, `dx` y `dy` al tamaño real del mapa.

## 2. Nodos

Cada nodo se representa mediante `mxCell` con `vertex="1"` y un `mxGeometry`:

```xml
<mxCell id="central" value="Tema central"
        style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1F4E78;fontColor=#FFFFFF;strokeColor=#163A5A;fontStyle=1;fontSize=18;spacing=10;"
        vertex="1" parent="1">
  <mxGeometry x="650" y="500" width="220" height="90" as="geometry"/>
</mxCell>
```

Reglas:

- Todos los IDs deben ser únicos dentro del diagrama.
- Los IDs deben ser simples y estables, por ejemplo `node_root`, `node_1`, `node_1_1`.
- `value` contiene el texto del nodo.
- Escapa `&` como `&amp;`, `<` como `&lt;` y `>` como `&gt;`. Usa una biblioteca XML cuando esté disponible para evitar errores.
- Define dimensiones explícitas.
- Usa `html=1` solo si el contenido requiere HTML; en tal caso, escapa el HTML correctamente dentro del atributo XML.

## 3. Conectores

Los conectores también son `mxCell`, con `edge="1"` y referencias a nodos existentes:

```xml
<mxCell id="edge_root_1"
        style="edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;strokeColor=#6C8EBF;strokeWidth=2;endArrow=none;"
        edge="1" parent="1" source="central" target="node_1">
  <mxGeometry relative="1" as="geometry"/>
</mxCell>
```

Reglas:

- Cada conector debe tener ID único.
- `source` y `target` deben coincidir con IDs de nodos existentes.
- Añade conectores jerárquicos para las relaciones padre-hijo.
- Añade conectores cruzados únicamente si el contenido justifica una relación entre ramas.
- Usa un estilo visual distinto para las relaciones cruzadas, por ejemplo línea discontinua.
- No generes conectores redundantes que repitan la jerarquía.

## 4. Orden de elementos

Coloca primero las celdas de nodos y después las celdas de conectores, de modo que las líneas queden detrás de los nodos en la representación. Si la herramienta de renderizado requiere otro orden, comprueba visualmente el resultado.

## 5. Estilos sugeridos

Usa una paleta sobria y consistente. Puedes asignar un color distinto a cada rama principal y reutilizar tonos relacionados en sus descendientes.

Ejemplos de propiedades:

- Nodo central: `rounded=1`, `fontStyle=1`, `fontSize=18`, fondo oscuro y texto claro.
- Rama principal: `rounded=1`, `fontStyle=1`, `fontSize=14`.
- Concepto secundario: `rounded=1`, `fontSize=12`.
- Conector: `strokeWidth=2`, `endArrow=none`.
- Relación transversal: `dashed=1`, `strokeWidth=1`.

No dependas únicamente del color para expresar significado; conserva etiquetas y jerarquía.

## 6. Geometría y distribución

- El nodo central debe estar en una zona central del lienzo.
- Distribuye las ramas principales en sectores alrededor del nodo central.
- Ubica descendientes progresivamente hacia fuera de su rama.
- Calcula posiciones para evitar solapamientos.
- Deja márgenes alrededor del contenido.
- Amplía el lienzo si es necesario.
- Evita que un nodo quede fuera de los límites de página.

Para un diseño radial simple, asigna a cada rama principal un ángulo diferente alrededor del centro. Coloca sus descendientes siguiendo aproximadamente el mismo vector radial y separándolos perpendicularmente cuando una rama tenga varios nodos. Ajusta posiciones según el ancho y alto de las etiquetas.

## 7. Validación XML

Antes de entregar:

1. Analiza el XML con un parser.
2. Comprueba que el documento tenga la jerarquía `mxfile > diagram > mxGraphModel > root`.
3. Comprueba unicidad de IDs.
4. Comprueba que cada conector apunte a nodos existentes.
5. Comprueba que cada nodo tenga geometría.
6. Comprueba que las etiquetas estén escapadas correctamente.
7. Comprueba que el archivo tenga extensión `.drawio` y esté en la carpeta de salida.

La validación sintáctica XML no garantiza por sí sola la calidad visual. Si hay previsualización disponible, inspecciona el diagrama y corrige solapamientos o cruces.