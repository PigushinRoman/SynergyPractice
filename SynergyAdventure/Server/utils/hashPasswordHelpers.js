import bcrypt from "bcrypt";

const secretSalt = "synergy-library-secret";

export async function hashPassword(plainPassword) 
{
  const saltRounds = 10;
  const combinedPassword = plainPassword + secretSalt;
  const hash = await bcrypt.hash(combinedPassword, saltRounds);
  return hash;
}

export async function comparePassword(plainPassword, hashedPassword) 
{
  const combinedPassword = plainPassword + secretSalt;
  const match = await bcrypt.compare(combinedPassword, hashedPassword);
  return match;
}

