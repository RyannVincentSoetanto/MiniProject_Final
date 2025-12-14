const prisma = require('../../utils/prismaClient');

exports.create = async (req, res) => {
  try {
    const { name, price, categoryId } = req.body;
    const product = await prisma.product.create({
      data: { 
        name, 
        price: parseFloat(price), 
        categoryId: parseInt(categoryId), 
        image: req.file ? req.file.path : null 
      }
    });
    res.status(201).json({ data: product });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.getAll = async (req, res) => {
  const products = await prisma.product.findMany({ include: { category: true } });
  res.json({ data: products });
};

exports.getById = async (req, res) => {
  const product = await prisma.product.findUnique({ 
    where: { id: parseInt(req.params.id) }, 
    include: { category: true } 
  });
  product ? res.json({ data: product }) : res.status(404).json({ message: 'Not found' });
};

exports.update = async (req, res) => {
  try {
    const { name, price } = req.body;
    const data = { name, price: parseFloat(price) };
    if (req.file) data.image = req.file.path;

    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data
    });
    res.json({ message: 'Updated', data: product });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.delete = async (req, res) => {
  await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: 'Deleted' });
};