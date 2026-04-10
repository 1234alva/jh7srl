-- Crear extensiones
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'ALMACEN', 'TECNICO', 'CALIDAD')),
  cuadrillaId UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla cuadrillas
CREATE TABLE cuadrillas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(100) NOT NULL
);

-- Tabla materiales
CREATE TABLE materiales (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  cantidad INTEGER NOT NULL DEFAULT 0,
  tipo VARCHAR(50),
  cuadrillaId UUID REFERENCES cuadrillas(id)
);

-- Tabla equipos
CREATE TABLE equipos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  modelo VARCHAR(50) NOT NULL,
  nombre VARCHAR(100),
  codigo_repuesto VARCHAR(50),
  codigo_barra VARCHAR(50),
  numero_serie VARCHAR(100) UNIQUE,
  estado VARCHAR(20) DEFAULT 'DISPONIBLE' CHECK (estado IN ('DISPONIBLE', 'ASIGNADO', 'EN_MANTENIMIENTO')),
  cuadrillaId UUID REFERENCES cuadrillas(id)
);

-- Tabla instalaciones
CREATE TABLE instalaciones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  direccion TEXT NOT NULL,
  cliente VARCHAR(100) NOT NULL,
  estado VARCHAR(20) DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE', 'INSTALADA', 'CANCELADA')),
  fotoURL TEXT,
  cuadrillaId UUID REFERENCES cuadrillas(id),
  equipoId UUID REFERENCES equipos(id),
  tecnicoId UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos iniciales CUADRILLAS
INSERT INTO cuadrillas (nombre) VALUES 
('Cuadrilla Norte'), ('Cuadrilla Sur'), ('Cuadrilla Este'), 
('Cuadrilla Oeste'), ('Cuadrilla Centro'), ('Cuadrilla Rio');

-- Datos iniciales USERS
INSERT INTO users (name, email, password, role) VALUES 
('Henry Eulate', 'henry@jh7.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN'),
('Marcelo Manzaneda', 'marcelo@jh7.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ALMACEN'),
('Aron Quispe', 'aron@jh7.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'CALIDAD');

-- Técnicos ejemplo
INSERT INTO users (name, email, password, role, cuadrillaId) VALUES 
('Juan Perez', 'juan.perez@jh7.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'TECNICO', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('Maria Gomez', 'maria.gomez@jh7.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'TECNICO', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur'));

-- Materiales FTTH Simple
INSERT INTO materiales (nombre, descripcion, cantidad, tipo, cuadrillaId) VALUES 
('Cable Drop', 'Cable FTTH Drop 1 fibra', 500, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('Tensores', 'Tensor metálico FTTH', 300, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('PASH SC', 'PASH SC/APC', 200, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('PASH UTP', 'PASH UTP Cat6', 150, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('Conectores SC', 'Conector SC/APC', 1000, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('Rosetas SC', 'Roseta óptica SC', 80, 'FTTH_SIMPLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte'));

-- Materiales Telecable
INSERT INTO materiales (nombre, descripcion, cantidad, tipo, cuadrillaId) VALUES 
('IPTV', 'STB IPTV Entel', 50, 'TELECADLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur')),
('Cable UTP', 'Cable UTP Cat6', 300, 'TELECADLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur')),
('Conectores RJ45', 'Conector RJ45 Cat6', 500, 'TELECADLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur'));

-- Equipos ONT
INSERT INTO equipos (modelo, nombre, codigo_repuesto, codigo_barra, numero_serie, estado, cuadrillaId) VALUES 
('HG8145V5', 'ONT HG8145V5 #001', 'REP-001', 'BAR-001', 'HG8145V5-001', 'DISPONIBLE', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte')),
('HG8145V5', 'ONT HG8145V5 #002', 'REP-002', 'BAR-002', 'HG8145V5-002', 'ASIGNADO', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur'));

-- Instalaciones ejemplo Oruro
INSERT INTO instalaciones (direccion, cliente, estado, fotoURL, cuadrillaId, equipoId, tecnicoId) VALUES 
('Av. 6 de Agosto #123, Oruro', 'Juan Morales', 'INSTALADA', '/uploads/casa1.jpg', (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Norte'), (SELECT id FROM equipos WHERE numero_serie='HG8145V5-001'), (SELECT id FROM users WHERE email='juan.perez@jh7.com')),
('Calle Bolivar #456, Oruro', 'Maria Lopez', 'PENDIENTE', NULL, (SELECT id FROM cuadrillas WHERE nombre='Cuadrilla Sur'), NULL, (SELECT id FROM users WHERE email='maria.gomez@jh7.com'));