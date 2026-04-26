DROP TABLE IF EXISTS Matricula;
DROP TABLE IF EXISTS Curso;
DROP TABLE IF EXISTS Docente;
DROP TABLE IF EXISTS Estudiante;
DROP TABLE IF EXISTS Departamento;

-- 1. Tabla Departamento (No depende de ninguna otra tabla)
CREATE TABLE Departamento (
    id_departamento SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 2. Tabla Estudiante (No depende de ninguna otra tabla)
CREATE TABLE Estudiante (
    rut VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100)
);

-- 3. Tabla Docente (Depende de Departamento)
CREATE TABLE Docente (
    id_docente SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_departamento INTEGER NOT NULL,
    FOREIGN KEY (id_departamento) REFERENCES Departamento(id_departamento)
);

-- 4. Tabla Curso (Depende de Docente)
CREATE TABLE Curso (
    id_curso SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_docente INTEGER NOT NULL,
    FOREIGN KEY (id_docente) REFERENCES Docente(id_docente)
);

-- 5. Tabla Matricula (Depende de Estudiante y Curso)
CREATE TABLE Matricula (
    id_matricula SERIAL PRIMARY KEY,
    fecha_inscripcion DATE NOT NULL,
    anio_academico INTEGER NOT NULL,
    semestre INTEGER NOT NULL,
    rut VARCHAR(10) NOT NULL,
    id_curso INTEGER NOT NULL,
    FOREIGN KEY (rut) REFERENCES Estudiante(rut),
    FOREIGN KEY (id_curso) REFERENCES Curso(id_curso)
);