// routes/productImages.js
const express = require('express');
const { supabase } = require('../lib/supabaseClient');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: ProductImages
 *   description: Images for products
 */

/**
 * @swagger
 * /api/product-images:
 *   get:
 *     summary: List product images
 *     tags: [ProductImages]
 *     parameters:
 *       - in: query
 *         name: product_id
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of product images
 */
router.get('/', async (req, res) => {
  try {
    const { limit = 10, offset = 0, product_id } = req.query;
    let query = supabase.from('product_images').select('*');
    if (product_id) query = query.eq('product_id', product_id);
    const { data, error } = await query.range(
      Number(offset),
      Number(offset) + Number(limit) - 1
    );
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-images/{id}:
 *   get:
 *     summary: Get product image by ID
 *     tags: [ProductImages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Image found
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('product_images')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-images:
 *   post:
 *     summary: Create product image
 *     tags: [ProductImages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Created
 */
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const { data, error } = await supabase
      .from('product_images')
      .insert([payload])
      .select();
    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-images/{id}:
 *   put:
 *     summary: Update product image
 *     tags: [ProductImages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const { data, error } = await supabase
      .from('product_images')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-images/{id}:
 *   delete:
 *     summary: Delete product image
 *     tags: [ProductImages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('product_images')
      .delete()
      .eq('id', id);
    if (error) throw error;
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;


