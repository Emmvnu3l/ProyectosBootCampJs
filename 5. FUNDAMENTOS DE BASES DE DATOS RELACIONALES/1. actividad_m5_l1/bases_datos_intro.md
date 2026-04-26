# Introducción a Bases de Datos

## 1. El rol de una base de datos

### 1.1 Explica con tus palabras cuál es el rol de una base de datos relacional dentro de una empresa u organización

Una base de datos relacional dentro de una empresa cumple el rol de actuar como un almacén de datos centralizado, de manera estructurada y segura, el cual contiene información vital de la organización. En ella se refleja la lógica de negocio mediante relaciones, garantizando información precisa, consistente y fácil de acceder cuando sea requerido.

### 1.2 Menciona 3 ejemplos concretos de uso (por ejemplo: sistema de ventas, gestión de usuarios, inventario)

Ejemplos concretos de uso:

1. Base de datos bancaria.
2. Base de datos con información de personas, por ejemplo la del Registro Civil.
3. Sistema para registrar asistencias.

## 2. Características de un RDBMS

### 2.1 Define qué es un RDBMS y nombra al menos 3 características que lo diferencian de otros tipos de sistemas de almacenamiento

Un RDBMS es un software diseñado para crear, mantener, administrar y consultar bases de datos relacionales. Se basa en principios ACID, integridad referencial y uso de SQL.

### 2.2 Menciona 3 RDBMS ampliamente usados en la industria y en qué contextos se suelen utilizar

Algunos RDBMS ampliamente usados son:

1. MySQL: open source, rápido y confiable; muy utilizado en desarrollo web y proyectos de microservicios.
2. Oracle: entorno seguro con enfoque empresarial.
3. SQLite: usado en aplicaciones Android; por su simpleza, bajo tamaño y compatibilidad es ideal para proyectos offline.

Nota: también se menciona MariaDB para proyectos simples de baja complejidad, y durante este curso se utilizará PostgreSQL.

## 3. Herramientas y objetos

### 3.1 ¿Qué herramientas gráficas y de línea de comandos se pueden usar para consultar bases de datos? Menciona al menos dos

He utilizado:

- MySQL Workbench
- DBeaver
- Cliente MySQL por línea de comandos

### 3.2 Describe brevemente qué función cumple cada uno de estos objetos dentro de una base de datos

- Tabla: estructura fundamental donde se almacena la información de la base de datos, organizando los datos en filas y columnas.
- Vista: tabla virtual que se crea a partir de una consulta SQL. No almacena datos por sí sola, pero permite mostrar información de forma dinámica, reutilizar consultas y restringir datos sensibles.
- Índice: estructura que ayuda a acelerar consultas dentro de la base de datos. Debe usarse con cuidado, ya que según el contexto puede mejorar o perjudicar el rendimiento.
- Llave primaria: identificador único para cada registro de una tabla; evita duplicidad y facilita la identificación de datos.
- Llave foránea: columna (o conjunto de columnas) que hace referencia a la llave primaria de otra tabla. Su función es establecer relaciones y mantener la integridad referencial.

