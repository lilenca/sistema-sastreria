-- Init SQL para Supabase (Postgres)

CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(255),
    talle_general VARCHAR(20),
    largo_pantalon VARCHAR(20),
    largo_mangas VARCHAR(20),
    fecha_registro TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS prendas (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
    tipo VARCHAR(100) NOT NULL,
    talle_medidas TEXT,
    color VARCHAR(50),
    tela VARCHAR(100),
    estado TEXT DEFAULT 'en proceso' CHECK (estado IN ('en proceso', 'terminado', 'entregado')),
    fecha_entrega DATE,
    detalles TEXT,
    precio NUMERIC(10,2)
);

-- Datos de prueba
INSERT INTO clientes (nombre, apellido, telefono, direccion) VALUES 
('Juan', 'Pérez', '555-1234', 'Calle Falsa 123'),
('María', 'Gómez', '555-5678', 'Avenida Siempreviva 742');

INSERT INTO prendas (cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio) VALUES 
(1, 'Traje a medida', 'Saco L, Pantalón 42', 'Negro', 'Casimir', 'en proceso', '2026-06-01', 'Corte italiano, forro dorado', 250.00),
(2, 'Vestido', 'M', 'Rojo', 'Seda', 'terminado', '2026-05-20', 'Con pedrería en escote', 180.00);
