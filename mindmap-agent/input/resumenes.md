# Resúmenes

En esta sección, se encuentran los resumenes de las 3 lecturas asignadas.

## AI-Driven Development Life Cycle: Reimagining Software Engineering

Con el crecimiento de la IA, en las organizaciones se tienen dos puntos de uso para el desarrollo de software:

- **Desarrollo asistido por IA:** La IA toma tareas específicas como documentación, completar código y testing.
- **Desarrollo autónomo de IA:** Se espera que la IA genera aplicaciones enteras, basadas en requisitos de usuario sin intervención humana. 

 ### ¿Por qué se requiere un acercamiento transformador a la IA en software?

Los tiempos de desarrollo se ven ralentizados al tener un desarrollo orientado a humanos. Esto limita las herramientas de IA a ser únicamente un asistente,por ejemplo, se gasta bastante tiempo teniendo en cuenta actividades de planeación, reuniones, y otras actividades del SDLC.

Por ello, se propone AI-DLC (AI-Driven Development Lifecycle), una metodología para poner a la IA como un colaborador central y "compañero" en provesos de desarrollo y utilidad en el ciclo de vida de desarrollo.

### ¿Qué es el AI-DLC?

Este acercamiento ao desarrollo de software se cerntra en dos puntos:

- **Ejecución potenciada por IA con supervisión humana:** La IA crea planes detallados, busca claridad y guía, dejando decisiones críticas a los humanos.
- **Colaboración de equipo dinámica:** Los equipos humanos se centran en resolver el problema, tomar decisiones creativas y y de forma rápida.

### ¿Cómo funciona?

El siguiente es un flujo circular del desarrollo de esta metodología:

1. La IA crea un plan.
2. Busca claridad sobre el contexto.
3. El humano provee esas clarificaciones.
4. La IA implementa el plan.
5. Se repite.

Además tiene 3 fases principales:

1. **Inception Phase:** Convierte el negocio a requisitos detallados. El equipo entero se encarga de validar preguntas y propuestas.
2. **Construction Phase:** Usando el contexto validado, la IA propone la arquitectura, decisiones de diseño, código y tests. El equipo provee clarificación sobre decisiones técnicas y de arquitectura.
3. **Operations Phase:** La IA aplica el contexto acumulado para desarrollar el IaC y despliegues.

### Cambios frente a otras metodologías

Algunos conceptos evolucionaron manteniendo el énfasis en CI/CD, como lo son:
- Sprints: Cambiaron a "bolts", ciclos de trabajo más cortos medido en horas o días y no semanas.
- Épicas: Cambiaron a "Units of Work"

### Beneficios

Algunos beneficios que ofrece esta metodología son: 

- **Velocidad:** La IA acelera el desarrollo, refina artefactos y demás requerimientos del ciclo de vida.
- **Innovación:** La IA permite explorar soluciones innovadoras.
- **Calidad:** La clarificación constante permite a la IA tomar contexto suficiente para responder de forma efectiva sobre los problemas y negocio.
- **Sensibilidad al mercado:** La agilidad permite responder a las necesidades del mercado.
- **Experiencia del desarrollador:** Permite al desarrollador enfocarse en el trabajo.

## AI-Driven Development Lifecycle (AI-DLC) Method Definition

### Principios clave

1. Reimaginar en lugar de adaptar: Es preferible diseñar una nueva metodología, en lugar de adaptar las existentes y agregar el uso de la IA a la fuerza. Se requiere validación continua en tiempo real y mecanismos de retroalimentación para cumplir con los ciclos ágiles.
2. Revertir la dirección de la conversación: La IA es la que inicia la conversación y dirige la conversación. El humano Los humanos se encargan de aprobar, validar y tomar decisiones críticas para el desarrollo.
3. Integración de las técnicas de diseño en el núcleo: Implementa técnicas como DDD (Domain Driven Design), BDD (Behavior Driven Design) o TDD (Test Driven Design). Con DDD, simplifica los sistemas a contextos independientes y suficientemente limitados para construir en paralelo.
4. Alinear el desarrollo con las capacidades de la IA: Aprovechar las capacidades actuales de la IA, reconociendo sus limitaciones para desarrollar soluciones de manera completamente autónoma. Adoptar un enfoque AI-Driven que equilibre la participación humana con la capacidad de ejecución de la IA, superando el modelo donde esta solo actúa como asistente. Mantener a los desarrolladores como responsables de la supervisión, validación y toma de decisiones críticas.
5. Orientado a la construcción de sistemas complejos: Enfocarse en sistemas que requieren alta complejidad arquitectónica, escalabilidad, integración y adaptación funcional continua. Facilitar la gestión de múltiples decisiones técnicas, compensaciones (trade-offs) y necesidades de personalización. Priorizar proyectos de gran escala o entornos organizacionales complejos, dejando las soluciones sencillas para enfoques low-code/no-code.
6. Conservar lo que fortalece la colaboración humana: Mantener artefactos que faciliten la comprensión compartida entre humanos e IA, como las historias de usuario. Conservar mecanismos de control y mitigación de riesgos, como los registros de riesgos (Risk Register). Optimizar estos elementos para validaciones en tiempo real e iteraciones rápidas, sin comprometer la seguridad ni la alineación del desarrollo.
7. Facilitar la transición mediante la familiaridad: Diseñar una metodología fácil de adoptar, que permita a profesionales familiarizados con otros enfoques comenzar a utilizarla en poco tiempo. Conservar las relaciones y conceptos conocidos de metodologías anteriores, introduciendo terminología modernizada. Transformar los ciclos tradicionales de desarrollo (Sprints) en ciclos más cortos y continuos, denominados Bolts, con una duración de horas o días.
8. Simplificar responsabilidades para mejorar la eficiencia: Aprovechar la IA para reducir la fragmentación de responsabilidades entre especialidades como infraestructura, frontend, backend, DevOps y seguridad. Mantener los roles de Product Owner y desarrollador como responsables de la supervisión, validación y decisiones estratégicas. Establecer una estructura mínima de roles, incorporando responsabilidades adicionales únicamente cuando sean indispensables.
9. Minimizar etapas y maximizar el flujo: Reducir las transferencias de trabajo y las transiciones entre etapas mediante la automatización y la convergencia de responsabilidades. Establecer fases mínimas de validación humana en los puntos críticos de decisión para garantizar la calidad y adaptabilidad del desarrollo. Identificar y corregir errores o esfuerzos innecesarios anticipadamente, evitando que las decisiones iniciales de la IA limiten futuras iteraciones.
10. Evitar flujos de trabajo rígidos y predefinidos: Evitar imponer procesos específicos para cada tipo de desarrollo, permitiendo que la metodología se adapte a las características de cada proyecto. Delegar en la IA la generación de planes de trabajo jerárquicos, desde la planificación general hasta las subtareas y su ejecución. Mantener la intervención humana mediante el diálogo, la revisión y la validación de los planes y resultados, garantizando flexibilidad y control.

### Core Framework

**Artefactos**

| Artefacto | Característica clave |
|---|---|
| **Intent** | Define el propósito u objetivo general del desarrollo y constituye el punto de partida para que la IA genere un plan de trabajo. |
| **Unit** | Representa un bloque de trabajo autónomo y cohesivo, derivado de un Intent, que entrega valor medible y permite desarrollo y despliegue independientes. |
| **Bolt** | Es la unidad mínima de iteración, enfocada en ejecutar tareas de una Unit mediante ciclos rápidos de construcción y validación de horas o días. |
| **Domain Design** | Modela la lógica central del negocio de forma independiente de la infraestructura, utilizando principios de Domain-Driven Design (DDD). |
| **Logical Design** | Traduce el modelo de dominio en una arquitectura técnica que incorpora requisitos no funcionales, patrones de diseño y decisiones arquitectónicas. |
| **Deployment Units** | Agrupan el código ejecutable, las configuraciones y la infraestructura necesaria, junto con las pruebas que garantizan su seguridad, funcionalidad y preparación para el despliegue. |

**Fases y Rituales**

| Fase / Ritual | Característica clave |
|---|---|
| **Inception Phase** | Define los objetivos (Intents) y los descompone en Units, historias de usuario, criterios de aceptación y requisitos mediante la colaboración entre IA y participantes. |
| **Mob Elaboration** | Ritual colaborativo en el que la IA propone la estructura inicial de requerimientos y los participantes la revisan, ajustan y validan conjuntamente. |
| **Construction Phase** | Transforma las Units en componentes funcionales y probados, pasando por el diseño del dominio, diseño lógico, generación de código y pruebas automatizadas. |
| **Mob Construction** | Ritual de construcción colaborativa donde los equipos trabajan coordinadamente, intercambian especificaciones de integración, toman decisiones y ejecutan los Bolts con apoyo de la IA. |
| **Operations Phase** | Gestiona el despliegue, monitoreo y mantenimiento del sistema mediante IA para analizar telemetría, detectar anomalías y proponer acciones correctivas bajo supervisión humana. |

**Workflow**

| Elemento | Característica clave |
|---|---|
| **Level 1 Plan** | La IA genera un plan inicial de alto nivel para implementar el Intent, que posteriormente es revisado y validado por los humanos. |
| **Descomposición jerárquica de tareas** | La IA descompone progresivamente cada actividad en subtareas ejecutables, incorporando la supervisión humana en cada nivel. |
| **Validación humana** | Los desarrolladores y responsables revisan los resultados en cada etapa para corregir errores anticipadamente y evitar que se propaguen. |
| **Context Memory** | Conserva los artefactos generados durante el ciclo de vida para proporcionar a la IA contexto persistente y coherente en las siguientes actividades. |
| **Trazabilidad bidireccional** | Mantiene relaciones entre los artefactos para facilitar el seguimiento de los requisitos, diseños, implementaciones y pruebas. |
| **Iteración continua** | Permite refinar y adaptar progresivamente los artefactos y resultados durante todo el ciclo de desarrollo. |
| **Distribución de responsabilidades** | La IA asume la planificación, descomposición y generación de artefactos, mientras los humanos conservan la supervisión, validación y toma de decisiones. |

### Escenario: Green-Field Development

Es el desarrollo de un producto que inicia desde cero. Sin restricciones heredadas, por lo que da libertad de elección para su resolución, sin embargo, lleva un mayor esfuerzo inicial de configuración y de sobreingeniería.

**Inception Phase:** La IA clarifica el propósito del nuevo sistema mediante preguntas y genera historias de usuario, requisitos no funcionales, riesgos y Units. El Product Owner y los desarrolladores revisan y validan estos artefactos para garantizar su alineación con los objetivos del negocio.

**Construction Phase:** La IA modela la lógica del negocio mediante DDD, genera los diseños arquitectónicos, el código y las pruebas automatizadas. Los desarrolladores validan los modelos, decisiones técnicas y resultados de las pruebas, aprobando ajustes para garantizar la calidad y el cumplimiento de los requisitos.

**Operations Phase:** La IA empaqueta los componentes para su despliegue, analiza métricas, registros y trazas, detecta anomalías y propone acciones correctivas. Los desarrolladores validan las configuraciones y recomendaciones, autorizan los despliegues y supervisan las acciones para garantizar la estabilidad operativa.

### Escenario: Brown-Field Development

Consiste en el desarrollo de modificación, amplicación o modernización de algo ya existente. Esto lo hace más restrictivo, y teniendo que ajustarse a código heredado y la obligación de no romper producción. Así mismo aprovecha lo que ya funciona y tiene referencia de procesos reales. 

**Inception Phase:** Sigue el mismo proceso de Green-Field, donde la IA clarifica los objetivos y genera historias de usuario, requisitos, riesgos y Units. Los responsables revisan y validan los artefactos para definir el alcance de los cambios sobre el sistema existente.

**Construction Phase:** La IA analiza el código existente y genera modelos estáticos y dinámicos que representan sus componentes, responsabilidades, relaciones e interacciones. Los desarrolladores y Product Owners validan estos modelos; posteriormente, se continúa con el diseño, generación de código y pruebas como en Green-Field.

**Operations Phase:** Mantiene el mismo proceso de Green-Field: la IA prepara los componentes para el despliegue, monitorea el comportamiento del sistema, identifica anomalías y recomienda acciones correctivas. Los desarrolladores supervisan y autorizan las intervenciones para garantizar la estabilidad y el cumplimiento operativo.

### Adoptar la metodología

1. **Aprender mediante la práctica:** Adoptar la metodología mediante la ejecución grupal de sus rituales en escenarios reales de desarrollo, en lugar de recurrir principalmente a documentación o capacitaciones tradicionales. Esto permite que los equipos aprendan y asimilen AI-DLC a través de la experiencia práctica.

2. **Integración en herramientas de desarrollo:** Incorporar AI-DLC en plataformas de herramientas y orquestación que unifiquen las actividades del ciclo de vida del software (SDLC). Esto facilita su adopción progresiva y natural dentro del flujo de trabajo habitual de los desarrolladores, reduciendo la necesidad de iniciativas de capacitación adicionales.

## TDD → BDD → SDD

### Comparativas

|Técnicas|Lenguaje|Interpretación|
|:--|:--|:--|
|TDD|En código|Un test por función. No se interpreta nada más|
|BDD|Casi natural. La máquina requiere sintaxis.|Modelo Given/When/Then|
|SDD|Natural. Un agente interpreta intención|Specs. Intensión en prosa. El agente interpreta, decide, crea. El humano revisa el resultado. Se corrige en los specs.|

### Elementos

|Elemento|Definición|Comando|
|:--|:--|:--|
|**Constitution**|Reglas que la IA no puede romper. No describe qué construye, solo lo limita.|`/speckit.constitution`| 
|**Spec**| Las especificaciones habla de qué es lo que se requiere y por qué se quiere, mas no el cómo realizarlo.|`/speckit.specify`|
|**Clarify**| La IA pregunta sobre las decisiones no consideradas previamente.|`/speckit.clarify`|
|**Plan**| Define cómo se construirá lo definido.|`/speckit.plan`|
|**Tasks**| Divide el plan actual en pequeños pasos.|`/speckit.tasks`|
|**Analyze**| Realiza la comparación del spec, plan, tareas y constitution entre sí buscando contradicciones|`/speckit.analyze`|
|**Implement**| La IA comienza el desarrollo de todo lo planeado| `/speckit.implement`|