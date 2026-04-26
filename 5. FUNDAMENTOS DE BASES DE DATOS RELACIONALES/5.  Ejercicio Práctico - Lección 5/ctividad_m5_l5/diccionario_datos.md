# Diccionario de Datos

## Tabla: Departamento

| Campo | Tipo de Dato | Permite Nulos | Clave Primaria | Clave Foranea | Observaciones |
|---|---|---|---|---|---|
| id_departamento | SERIAL | No | Si | No | Identificador unico del departamento |
| nombre | VARCHAR(100) | No | No | No | Nombre del departamento |

## Tabla: Estudiante

| Campo | Tipo de Dato | Permite Nulos | Clave Primaria | Clave Foranea | Observaciones |
|---|---|---|---|---|---|
| rut | VARCHAR(10) | No | Si | No | Identificador del estudiante |
| nombre | VARCHAR(100) | No | No | No | Nombre completo del estudiante |
| correo | VARCHAR(100) | Si | No | No | Correo electronico del estudiante |

## Tabla: Docente

| Campo | Tipo de Dato | Permite Nulos | Clave Primaria | Clave Foranea | Observaciones |
|---|---|---|---|---|---|
| id_docente | SERIAL | No | Si | No | Identificador unico del docente |
| nombre | VARCHAR(100) | No | No | No | Nombre del docente |
| id_departamento | INTEGER | No | No | Si | Referencia a Departamento(id_departamento) |

## Tabla: Curso

| Campo | Tipo de Dato | Permite Nulos | Clave Primaria | Clave Foranea | Observaciones |
|---|---|---|---|---|---|
| id_curso | SERIAL | No | Si | No | Identificador unico del curso |
| nombre | VARCHAR(100) | No | No | No | Nombre del curso |
| id_docente | INTEGER | No | No | Si | Referencia a Docente(id_docente) |

## Tabla: Matricula

| Campo | Tipo de Dato | Permite Nulos | Clave Primaria | Clave Foranea | Observaciones |
|---|---|---|---|---|---|
| id_matricula | SERIAL | No | Si | No | Identificador unico de la matricula |
| fecha_inscripcion | DATE | No | No | No | Fecha de inscripcion del estudiante al curso |
| anio_academico | INTEGER | No | No | No | Anio academico de la matricula |
| semestre | INTEGER | No | No | No | Semestre academico |
| rut | VARCHAR(10) | No | No | Si | Referencia a Estudiante(rut) |
| id_curso | INTEGER | No | No | Si | Referencia a Curso(id_curso) |

## Reflexion

### Cual fue la mayor dificultad al transformar el modelo conceptual al relacional?

La mayor dificultad fue traducir correctamente las cardinalidades del diagrama (1:N) a claves foraneas y decidir en que campos aplicar NOT NULL. Tambien fue importante mantener coherencia en los tipos de datos (por ejemplo, el rut) para que las relaciones funcionaran sin errores.

### Que ventajas tiene normalizar una base de datos? Y cuando conviene desnormalizarla?

Normalizar ayuda a reducir redundancia, evitar inconsistencias y facilitar el mantenimiento de los datos. Al separar entidades y relaciones, las actualizaciones son mas seguras y el modelo queda mas claro.

Desnormalizar puede convenir cuando se prioriza rendimiento en consultas muy frecuentes o reportes complejos, especialmente en sistemas con alto volumen de lectura. Se usa de forma controlada para evitar duplicacion excesiva y problemas de consistencia.
