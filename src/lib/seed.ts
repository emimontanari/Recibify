import { db } from '@/lib/db';

async function seed() {
  try {
    // Crear categorías por defecto
    const categories = [
      { name: 'Alquiler', description: 'Pagos de alquiler de propiedades', color: '#3B82F6' },
      { name: 'Servicios', description: 'Servicios profesionales y consultoría', color: '#10B981' },
      { name: 'Productos', description: 'Venta de productos y mercancía', color: '#F59E0B' },
      { name: 'Honorarios', description: 'Honorarios profesionales', color: '#8B5CF6' },
      { name: 'Préstamos', description: 'Préstamos personales y financieros', color: '#EF4444' },
      { name: 'Reembolsos', description: 'Reembolsos de gastos', color: '#06B6D4' },
      { name: 'Donaciones', description: 'Donaciones y contribuciones', color: '#EC4899' },
      { name: 'Otros', description: 'Otros tipos de pagos', color: '#6B7280' }
    ];

    console.log('Creando categorías...');
    for (const category of categories) {
      await db.category.upsert({
        where: { name: category.name },
        update: category,
        create: category
      });
    }

    console.log('Categorías creadas exitosamente');
  } catch (error) {
    console.error('Error al crear categorías:', error);
    throw error;
  }
}

export { seed };