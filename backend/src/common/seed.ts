import { DataSource } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { Brand } from '../entities/brand.entity';
import { Perfume } from '../entities/perfume.entity';

export async function seedDatabase(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);
  const brandRepo = dataSource.getRepository(Brand);
  const perfumeRepo = dataSource.getRepository(Perfume);

  const userCount = await userRepo.count();
  if (userCount > 0) {
    console.log('✅ Veritabanında veri var, seed atlanıyor...');
    return;
  }

  console.log('🌱 Veritabanı başlatılıyor...');

  const admin = userRepo.create({
    email: 'admin@test.com',
    password: 'admin123',
    fullName: 'Admin Kullanıcı',
    role: UserRole.ADMIN,
  });

  const customer = userRepo.create({
    email: 'customer@test.com',
    password: 'customer123',
    fullName: 'Müşteri Kullanıcı',
    role: UserRole.CUSTOMER,
  });

  await userRepo.save([admin, customer]);
  console.log('✅ Kullanıcılar oluşturuldu');

  const brands = [
    {
      name: 'Chanel',
      description: 'Fransız lüks moda ve parfüm markası',
      country: 'Fransa',
    },
    {
      name: 'Dior',
      description: 'Fransız lüks moda ve kozmetik markası',
      country: 'Fransa',
    },
    {
      name: 'Tom Ford',
      description: 'Amerikan lüks moda ve parfüm markası',
      country: 'ABD',
    },
    {
      name: 'Armani',
      description: 'İtalyan lüks moda ve parfüm markası',
      country: 'İtalya',
    },
  ];

  const savedBrands = await brandRepo.save(
    brands.map((b) => brandRepo.create(b))
  );
  console.log('✅ Markalar oluşturuldu');

  const perfumes = [
    {
      name: 'Bleu de Chanel',
      description: 'Woody aromatic fragrance',
      price: 2850,
      size: '100ml',
      stock: 25,
      category: 'Erkek',
      brand: savedBrands[0],
    },
    {
      name: 'Coco Mademoiselle',
      description: 'Fresh oriental fragrance',
      price: 3200,
      size: '100ml',
      stock: 30,
      category: 'Kadın',
      brand: savedBrands[0],
    },
    {
      name: 'Sauvage',
      description: 'Fresh spicy fragrance',
      price: 2650,
      size: '100ml',
      stock: 40,
      category: 'Erkek',
      brand: savedBrands[1],
    },
    {
      name: 'Miss Dior',
      description: 'Floral fragrance',
      price: 3100,
      size: '100ml',
      stock: 20,
      category: 'Kadın',
      brand: savedBrands[1],
    },
    {
      name: 'Tom Ford Noir',
      description: 'Oriental spicy fragrance',
      price: 4200,
      size: '100ml',
      stock: 15,
      category: 'Erkek',
      brand: savedBrands[2],
    },
    {
      name: 'Black Orchid',
      description: 'Oriental floral fragrance',
      price: 4500,
      size: '100ml',
      stock: 18,
      category: 'Unisex',
      brand: savedBrands[2],
    },
    {
      name: 'Acqua di Gio',
      description: 'Aquatic aromatic fragrance',
      price: 2400,
      size: '100ml',
      stock: 35,
      category: 'Erkek',
      brand: savedBrands[3],
    },
    {
      name: 'Si',
      description: 'Chypre fruity fragrance',
      price: 2800,
      size: '100ml',
      stock: 28,
      category: 'Kadın',
      brand: savedBrands[3],
    },
  ];

  await perfumeRepo.save(perfumes.map((p) => perfumeRepo.create(p)));
  console.log('✅ Parfümler oluşturuldu');

  console.log('🎉 Veritabanı başlatma tamamlandı!');
  console.log('\n📝 Test Hesapları:');
  console.log('   Admin: admin@test.com / admin123');
  console.log('   Müşteri: customer@test.com / customer123\n');
}