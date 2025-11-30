import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.restrictionLevel.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      region: "South Australia",
      levelName: "Level 2 – Moderate",
      maskRule: "Masks recommended indoors and on public transport.",
      gatheringRule: "Private gatherings up to 50 people; venues follow density limits.",
      travelRule: "Non-essential interstate travel discouraged; follow latest advisories.",
      isCurrent: true
    }
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
