import { AppDataSource } from '../data-source';
import { Shelter } from '../../entities/shelter.entity';
import { Pet, Species, Gender, AdoptionStatus } from '../../entities/pet.entity';
import { AdoptionApplication } from '../../entities/adoption-application.entity';

async function seed() {
  try {
    // Initialize the data source
    await AppDataSource.initialize();
    console.log('✅ Data source initialized');

    const shelterRepo = AppDataSource.getRepository(Shelter);
    const petRepo = AppDataSource.getRepository(Pet);
    const applicationRepo = AppDataSource.getRepository(AdoptionApplication);

    // Clear existing data using raw SQL with CASCADE to handle foreign keys
    await AppDataSource.query('TRUNCATE TABLE "adoption_applications", "pets", "shelters" RESTART IDENTITY CASCADE');
    console.log('🧹 Cleared existing data');

    // Create shelters
    const shelter1 = await shelterRepo.save({
      name: 'Happy Paws Rescue Center',
      location: '123 Main Street, San Francisco, CA',
      capacity: 50,
      phone: '(415) 555-0100',
      email: 'contact@happypaws.org',
      is_active: true,
    });

    const shelter2 = await shelterRepo.save({
      name: 'Furry Friends Sanctuary',
      location: '456 Oak Avenue, Portland, OR',
      capacity: 30,
      phone: '(503) 555-0200',
      email: 'info@furryfriends.org',
      is_active: true,
    });

    const shelter3 = await shelterRepo.save({
      name: 'Whiskers & Tails Haven',
      location: '789 Pine Road, Seattle, WA',
      capacity: 40,
      phone: '(206) 555-0300',
      email: 'hello@whiskerstails.org',
      is_active: true,
    });

    console.log('✅ Created 3 shelters');

    // Create pets
    const pets = [
      {
        name: 'Max',
        species: Species.DOG,
        breed: 'Golden Retriever',
        age: 3,
        gender: Gender.MALE,
        description: 'Friendly and energetic golden retriever who loves to play fetch.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-01-15'),
        shelter_id: shelter1.id,
      },
      {
        name: 'Luna',
        species: Species.CAT,
        breed: 'Siamese',
        age: 2,
        gender: Gender.FEMALE,
        description: 'Elegant and vocal cat who enjoys sunny spots and gentle pets.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-02-20'),
        shelter_id: shelter1.id,
      },
      {
        name: 'Charlie',
        species: Species.DOG,
        breed: 'Beagle',
        age: 5,
        gender: Gender.MALE,
        description: 'Sweet and gentle beagle with a great nose for treats.',
        adoption_status: AdoptionStatus.PENDING,
        rescue_date: new Date('2024-03-10'),
        shelter_id: shelter2.id,
      },
      {
        name: 'Bella',
        species: Species.CAT,
        breed: 'Maine Coon',
        age: 4,
        gender: Gender.FEMALE,
        description: 'Large, fluffy cat with a calm temperament and soft purr.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-04-05'),
        shelter_id: shelter2.id,
      },
      {
        name: 'Rocky',
        species: Species.DOG,
        breed: 'German Shepherd',
        age: 6,
        gender: Gender.MALE,
        description: 'Loyal and intelligent dog, great for active families.',
        adoption_status: AdoptionStatus.ADOPTED,
        rescue_date: new Date('2023-12-01'),
        adoption_date: new Date('2024-05-15'),
        shelter_id: shelter3.id,
      },
      {
        name: 'Whiskers',
        species: Species.CAT,
        breed: 'Tabby',
        age: 1,
        gender: Gender.MALE,
        description: 'Playful kitten full of energy and curiosity.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-05-20'),
        shelter_id: shelter3.id,
      },
      {
        name: 'Daisy',
        species: Species.DOG,
        breed: 'Labrador',
        age: 2,
        gender: Gender.FEMALE,
        description: 'Loving lab who adores water and swimming.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-06-01'),
        shelter_id: shelter1.id,
      },
      {
        name: 'Thumper',
        species: Species.RABBIT,
        breed: 'Holland Lop',
        age: 1,
        gender: Gender.MALE,
        description: 'Adorable bunny with floppy ears and a gentle nature.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-06-15'),
        shelter_id: shelter2.id,
      },
      {
        name: 'Tweety',
        species: Species.BIRD,
        breed: 'Parakeet',
        age: 2,
        gender: Gender.UNKNOWN,
        description: 'Colorful and chatty parakeet who loves to sing.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-07-01'),
        shelter_id: shelter3.id,
      },
      {
        name: 'Buddy',
        species: Species.DOG,
        breed: 'Mixed Breed',
        age: 7,
        gender: Gender.MALE,
        description: 'Senior dog with lots of love to give, perfect lap companion.',
        adoption_status: AdoptionStatus.AVAILABLE,
        rescue_date: new Date('2024-07-10'),
        shelter_id: shelter1.id,
      },
    ];

    await petRepo.save(pets);
    console.log('✅ Created 10 pets');

    console.log('\n🎉 Seeding completed successfully!');
    console.log('\nSummary:');
    console.log(`- Shelters: ${await shelterRepo.count()}`);
    console.log(`- Pets: ${await petRepo.count()}`);

    await AppDataSource.destroy();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();

