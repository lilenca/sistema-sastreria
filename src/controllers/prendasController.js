const db = require('../config/db');
const supabase = require('../config/supabase');

exports.getPrendas = async (req, res) => {
    try {
        const estado = req.query.estado;
        // Si Supabase está configurado, usarlo
        if (supabase) {
            let q = supabase.from('prendas').select('*, clientes(id, nombre, apellido)');
            if (estado) q = q.eq('estado', estado);
            q = q.order('fecha_entrega', { ascending: true });
            const { data, error } = await q;
            if (error) return res.status(500).json({ error: 'Error obteniendo prendas (supabase)' });
            // Mapear para mantener compatibilidad con el frontend
            const rows = data.map(p => ({ ...p, cliente_nombre: p.clientes ? p.clientes.nombre : null, cliente_apellido: p.clientes ? p.clientes.apellido : null }));
            return res.json(rows);
        }

        let query = `
            SELECT p.*, c.nombre as cliente_nombre, c.apellido as cliente_apellido 
            FROM prendas p 
            JOIN clientes c ON p.cliente_id = c.id 
        `;
        const params = [];
        if (estado) {
            query += ' WHERE p.estado = ?';
            params.push(estado);
        }
        query += ' ORDER BY p.fecha_entrega ASC';

        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo prendas' });
    }
};

exports.getPrendaById = async (req, res) => {
    try {
        if (supabase) {
            const { data, error } = await supabase.from('prendas').select('*, clientes(id, nombre, apellido)').eq('id', req.params.id).limit(1).single();
            if (error) return res.status(500).json({ error: 'Error obteniendo la prenda (supabase)' });
            const p = data;
            p.cliente_nombre = p.clientes ? p.clientes.nombre : null;
            p.cliente_apellido = p.clientes ? p.clientes.apellido : null;
            return res.json(p);
        }
        const [rows] = await db.query(`
            SELECT p.*, c.nombre as cliente_nombre, c.apellido as cliente_apellido 
            FROM prendas p 
            JOIN clientes c ON p.cliente_id = c.id 
            WHERE p.id = ?`, [req.params.id]
        );
        if (rows.length === 0) return res.status(404).json({ message: 'Prenda no encontrada' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo la prenda' });
    }
};

exports.createPrenda = async (req, res) => {
    const { cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio } = req.body;
    try {
        if (supabase) {
            const { data, error } = await supabase.from('prendas').insert([{ cliente_id, tipo, talle_medidas, color, tela, estado: estado || 'en proceso', fecha_entrega, detalles, precio }]).select().single();
            if (error) return res.status(500).json({ error: 'Error creando prenda (supabase)' });
            return res.status(201).json({ id: data.id, message: 'Prenda registrada exitosamente' });
        }
        const [result] = await db.query(
            'INSERT INTO prendas (cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [cliente_id, tipo, talle_medidas, color, tela, estado || 'en proceso', fecha_entrega, detalles, precio]
        );
        res.status(201).json({ id: result.insertId, message: 'Prenda registrada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error creando prenda' });
    }
};

exports.updatePrenda = async (req, res) => {
    const { tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio } = req.body;
    try {
        if (supabase) {
            const { error } = await supabase.from('prendas').update({ tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio }).eq('id', req.params.id);
            if (error) return res.status(500).json({ error: 'Error actualizando prenda (supabase)' });
            return res.json({ message: 'Prenda actualizada' });
        }
        await db.query(
            'UPDATE prendas SET tipo = ?, talle_medidas = ?, color = ?, tela = ?, estado = ?, fecha_entrega = ?, detalles = ?, precio = ? WHERE id = ?',
            [tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio, req.params.id]
        );
        res.json({ message: 'Prenda actualizada' });
    } catch (error) {
        res.status(500).json({ error: 'Error actualizando prenda' });
    }
};

exports.deletePrenda = async (req, res) => {
    try {
        if (supabase) {
            const { error } = await supabase.from('prendas').delete().eq('id', req.params.id);
            if (error) return res.status(500).json({ error: 'Error eliminando prenda (supabase)' });
            return res.json({ message: 'Prenda eliminada' });
        }
        await db.query('DELETE FROM prendas WHERE id = ?', [req.params.id]);
        res.json({ message: 'Prenda eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error eliminando prenda' });
    }
};
